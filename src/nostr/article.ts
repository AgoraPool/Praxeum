import { parseDocument, stringify } from 'yaml'
import titles from '../art/web/noteTitles.json' with { type: 'json' }
import { formats, levels, topics, type Article, type Source } from '../library/types.ts'

// The filename (or NIP-23 d tag) supplies the ID. Only a title is required
// in the frontmatter. Extra fields from remote events never enter an Article.
export interface ArticleMetadata {
  title: string
  topic?: string
  level?: string
  kind?: string
  summary?: string
  tags?: string[]
  related?: string[]
  sources?: Source[]
  notes?: string[]
  challenges?: Article['challenges']
  brain?: Article['brain']
}

export const brainFields = ['title', 'claim', 'objection', 'reply', 'limit'] as const
const questionIds = new Set(Object.keys(titles))

export function isArticleId(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.length <= 80 &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) &&
    !/^(?:con|nul|prn|aux|com[1-9]|lpt[1-9]|constructor|prototype)$/.test(value)
  )
}

function slug(value: unknown): string {
  if (!isArticleId(value)) throw new Error('Expected a lowercase article or link ID')
  return value
}

function record(value: unknown, field: string): Record<string, unknown> {
  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(value))
  ) {
    throw new Error('Expected an object for ' + field)
  }
  return value as Record<string, unknown>
}

// The reader displays escaped text with numeric references. No Markdown
// renderer, embedded HTML, or executable link syntax is needed here.
function plain(value: unknown, field: string): string {
  if (
    typeof value !== 'string' ||
    !value.trim() ||
    /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)
  ) {
    throw new Error('Expected nonempty text for ' + field)
  }
  if (/<(?:[!?]|\/?[a-z][a-z0-9:-]*(?:\s[^<>]*)?\/?[>])/i.test(value)) {
    throw new Error('Embedded HTML is unsupported in ' + field)
  }
  return value.trim()
}

function choice<T extends string>(value: unknown, options: readonly T[], field: string): T {
  const match = options.find((option) => option === value)
  if (!match) throw new Error('Unknown article ' + field)
  return match
}

function list<T>(value: unknown, field: string, validate: (item: unknown) => T): T[] {
  if (value === undefined) return []
  if (!Array.isArray(value)) throw new Error('Expected a list for ' + field)
  return Array.from(value, validate)
}

// Authors supply text only. Links come exclusively from the built-in IDs in notes.
export function parseBrain(value: unknown, notes?: string[]): NonNullable<Article['brain']> {
  const raw = record(value, 'Brain question')
  if (!notes?.length)
    throw new Error('Link the new Brain question to at least one existing question.')
  if (notes.some((id) => !questionIds.has(id)))
    throw new Error('Choose a built-in Brain question for each linked ID.')
  if (new Set(notes).size !== notes.length)
    throw new Error('Each linked Brain question ID should appear only once.')
  const result = {} as NonNullable<Article['brain']>
  for (const key of brainFields) {
    const text = plain(raw[key], 'Brain ' + key).replace(/\s+/gu, ' ')
    const max = key === 'title' ? 160 : 600
    if (Array.from(text).length > max)
      throw new Error(`Keep the Brain ${key} to ${max} characters or fewer.`)
    if (/\[\[|\]\]|\]\s*\(|`|\*\*|__|^#{1,6} |[\u202a-\u202e\u2066-\u2069]/u.test(text))
      throw new Error(`Use plain text in the Brain ${key}. Add links with the question picker.`)
    result[key] = text
  }
  return result
}

function source(value: unknown): Source {
  const item = record(value, 'source')
  const url = plain(item.url, 'source URL')
  // URL() by itself accepts malformed inputs such as https:example.com.
  if (
    !/^https:\/\/[^/?#]/i.test(url) ||
    /[\s"'<>\\`]/.test(url) ||
    /%(?![\da-f]{2})/i.test(url) ||
    /^https:\/\/[^/?#]*@/i.test(url) ||
    !URL.canParse(url)
  ) {
    throw new Error('Expected an absolute HTTPS source URL without credentials')
  }
  // An unquoted year such as 1949 is a number under the YAML core schema.
  const year = Number.isSafeInteger(item.year) ? String(item.year) : item.year
  return {
    author: plain(item.author, 'source author'),
    title: plain(item.title, 'source title'),
    year: plain(year, 'source year'),
    url,
    note: plain(item.note, 'source note'),
  }
}

function bodyParts(body: string, sourceCount: number): Pick<Article, 'answer' | 'sections'> {
  if (typeof body !== 'string' || body.length > 500_000) throw new Error('Invalid article body')
  const sections: Article['sections'] = []
  let answer = ''
  let lines: string[] = []
  function flush() {
    if (!lines.length) return
    const paragraph = plain(lines.join('\n'), 'paragraph')
    lines = []
    for (const [, refs] of paragraph.matchAll(/\[(\d+(?:,\s*\d+)*)\]/g)) {
      for (const ref of refs.split(',').map(Number)) {
        if (ref < 1 || ref > sourceCount) throw new Error('Missing source for citation ' + ref)
      }
    }
    if (!answer) answer = paragraph
    else {
      if (!sections.length) sections.push({ heading: 'Discussion', paragraphs: [] })
      sections.at(-1)!.paragraphs.push(paragraph)
    }
  }
  for (const line of body.replace(/\r\n?/g, '\n').split('\n')) {
    if (!line.trim()) flush()
    else if (/^\s*##(?:\s|$)/.test(line)) {
      flush()
      if (!answer) throw new Error('Start the article with a lead paragraph')
      sections.push({
        heading: plain(line.trimStart().slice(2), 'section heading'),
        paragraphs: [],
      })
    } else lines.push(line)
  }
  flush()
  if (!answer) throw new Error('The article needs a lead paragraph')
  if (sections.some((section) => !section.paragraphs.length)) {
    throw new Error('Each section needs a paragraph')
  }
  return { answer, sections }
}

// The same ordered links are used by Markdown, Studio and signed NIP-23 editions.
// Each target is a reader ID, never a URL supplied by a publisher.
function challenges(id: string, value: unknown): NonNullable<Article['challenges']> {
  const entries = Object.entries(record(value, 'challenges'))
  if (!entries.length || entries.length > 16) throw Error('Provide between 1 and 16 challenges.')
  return Object.fromEntries(
    entries.map(([target, raw]) => {
      if (slug(target) === id) throw Error('A challenge cannot link to its own article.')
      const text = plain(raw, 'challenge').replace(/\s+/gu, ' ')
      if (text.length > 240) throw Error('Keep each challenge to 240 characters or fewer.')
      return [target, text]
    }),
  )
}

export function parseBody(id: string, metadata: ArticleMetadata, body: string): Article {
  slug(id)
  const data = record(metadata, 'article metadata')
  const title = plain(data.title, 'title')
  const sources = list(data.sources, 'sources', source)
  const { answer, sections } = bodyParts(body, sources.length)
  const lead = answer.replace(/\s+/g, ' ')
  const summary =
    data.summary === undefined
      ? lead.length > 160
        ? lead
            .slice(0, 159)
            .replace(/[\uD800-\uDBFF]$/, '')
            .trimEnd() + '…'
        : lead
      : plain(data.summary, 'summary')
  const kind = choice(data.kind === undefined ? 'Explainer' : data.kind, formats, 'kind')
  if (kind === 'Simulator') throw new Error('A simulator is not an article')
  const related = list(data.related, 'related', slug)
  if (related.includes(id)) throw new Error('An article cannot link to itself')
  const notes = list(data.notes, 'notes', slug)
  return {
    id,
    title,
    topic: choice(data.topic === undefined ? 'Economics' : data.topic, topics, 'topic'),
    level: choice(data.level === undefined ? 'Beginner' : data.level, levels, 'level'),
    kind,
    summary,
    tags: list(data.tags, 'tags', (tag) => plain(tag, 'tag')),
    related,
    sources,
    ...(data.notes === undefined ? {} : { notes }),
    ...(data.challenges === undefined ? {} : { challenges: challenges(id, data.challenges) }),
    ...(data.brain === undefined ? {} : { brain: parseBrain(data.brain, notes) }),
    answer,
    sections,
  }
}

export function splitManuscript(markdown: string) {
  if (typeof markdown !== 'string') throw new Error('Expected a Markdown article')
  const text = markdown.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const header = /^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)/m.exec(text)
  if (!header || header.index !== 0 || header[1].length > 100_000) {
    throw new Error('Expected YAML frontmatter between two --- lines')
  }
  const doc = parseDocument(header[1], { resolveKnownTags: false, merge: false })
  const issue = doc.errors[0] ?? doc.warnings[0]
  if (issue) throw new Error('Invalid YAML frontmatter. ' + issue.message)
  const metadata = record(doc.toJS({ maxAliasCount: 0 }), 'article metadata')
  return { metadata, body: text.slice(header[0].length) }
}

export function parseArticle(id: string, markdown: string): Article {
  const { metadata, body } = splitManuscript(markdown)
  return parseBody(id, { ...metadata, title: metadata.title as string }, body)
}

/** NIP-23 content is the prose alone. Metadata travels separately. */
export function articleBody(article: Article): string {
  const parts = [article.answer]
  for (const section of article.sections) {
    parts.push('## ' + section.heading, ...section.paragraphs)
  }
  return parts.join('\n\n')
}

export function formatArticle(article: Article): string {
  const { title, topic, level, kind, summary, tags, related, sources, notes, challenges, brain } =
    article
  const metadata = {
    title,
    topic,
    level,
    kind,
    summary,
    tags,
    related,
    sources,
    notes,
    challenges,
    brain,
  }
  return (
    '---\n' +
    stringify(metadata, { lineWidth: 0, aliasDuplicateObjects: false }) +
    '---\n\n' +
    articleBody(article) +
    '\n'
  )
}
