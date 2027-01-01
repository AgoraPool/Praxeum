import { caseIds } from '../simulators/caseIndex.ts'
import { compareEvents, validateEvent, verifyEvent } from 'nostr-tools/pure'
import type { Event, EventTemplate } from 'nostr-tools/pure'
import { articleBody, brainFields, isArticleId, parseBody } from './article.ts'
import type { Article } from '../library/types.ts'
import { SITE, seconds } from './constants.ts'
import { WIKI, asWiki } from './wiki.ts'
export { SITE, seconds }

export const ARTICLE = 30023
export const LEGACY_COMMENT = 1088
export const COMMENT = 1111
export const DELETE = 5
const reserved = new Set([
  'ecp',
  'cycle',
  'road-funding',
  'rental-access',
  'uncertain-choice',
  'exit-ledger',
  ...caseIds,
  'menger',
  'bohm-bawerk',
  'mises',
  'hayek',
  'rothbard',
])
export function validSlug(s: string) {
  return isArticleId(s) && !reserved.has(s)
}
export const tag = (event: Event, name: string) => event.tags.find((t) => t[0] === name)?.[1]
const values = (event: Event, name: string) =>
  event.tags.filter((t) => t[0] === name && t[1]).map((t) => t[1])
export const address = (event: Event) => event.kind + ':' + event.pubkey + ':' + tag(event, 'd')

// Keep existing English NIP-23 addresses. A language tag alone cannot
// distinguish replaceable events, so the Czech edition also has a distinct d.
export type EditionLanguage = 'en' | 'cs'
export const articleIdentifier = (id: string, lang: EditionLanguage) =>
  lang === 'cs' ? 'cs:' + id : id
function articleIdentity(event: Event) {
  const d = tag(event, 'd')
  if (!d || event.tags.filter(([key]) => key === 'd').length !== 1) return
  const lang = d.startsWith('cs:') ? 'cs' : 'en'
  const id = lang === 'cs' ? d.slice(3) : d
  const labels = event.tags.filter(([key]) => key === 'lang')
  if (!validSlug(id) || labels.length > 1 || (labels.length && labels[0][1] !== lang)) return
  return { id, lang }
}
// Signed URL tags cannot be renamed. Write the current name and read both.
const roots = ['Praxeum', 'AncapBrain'].map((name) => ({
  file: `https://github.com/AgoraPool/${name}/blob/main/content/articles/`,
  page: `https://agorapool.github.io/${name}/?article=`,
}))
// Retain the original web IDs of the argument editions. NIP-73 strips
// fragments, so #read/<id> would merge them into one thread.
function articleLink(slug: string, root: (typeof roots)[number]) {
  return /^(?:question|study|evidence|debate|book|reference|example|guide|claim|work)-/.test(slug)
    ? root.page + slug
    : root.file + slug + '.md'
}
export const permalink = (slug: string) => articleLink(slug, roots[0])
export const threadUrls = (slug: string) => roots.map((root) => articleLink(slug, root))

function isArticleUrl(url: string, legacy = false) {
  return roots.some((root) => {
    if (url.startsWith(root.page)) {
      const slug = url.slice(root.page.length)
      return validSlug(slug) && url === articleLink(slug, root)
    }
    if (!url.startsWith(root.file) || !url.endsWith('.md')) return false
    const slug = url.slice(root.file.length, -3)
    // Older kind 1088 clients also used file URLs for generated editions.
    return validSlug(slug) && (legacy || url === articleLink(slug, root))
  })
}
export type Publication = { event: Event; article: Article }

// Always verify a fresh wire object. Neither an extension's object nor a cached
// event may supply a previously computed verification flag to nostr-tools.
export function checked(raw: unknown): Event | undefined {
  try {
    if (!validateEvent(raw)) return
    const { id, sig, pubkey, kind, created_at, tags, content } = raw as Event
    if (
      ![LEGACY_COMMENT, COMMENT, ARTICLE, WIKI, DELETE].includes(kind) ||
      !Number.isSafeInteger(created_at) ||
      created_at < 0 ||
      created_at > seconds() + 600 ||
      typeof id !== 'string' ||
      !/^[0-9a-f]{64}$/.test(id) ||
      typeof sig !== 'string' ||
      !/^[0-9a-f]{128}$/.test(sig) ||
      tags.length > 512 ||
      tags.some((t) => !t.length || t.length > 16 || t.some((s) => typeof s !== 'string')) ||
      content.length > (kind === COMMENT || kind === LEGACY_COMMENT ? 8000 : 128000)
    )
      return
    const event = { id, sig, pubkey, kind, created_at, tags: tags.map((t) => t.slice()), content }
    if (JSON.stringify(event).length > 260000 || !verifyEvent(event)) return
    return event
  } catch {
    return
  }
}

export function asArticle(event: Event): Article | undefined {
  const id = articleIdentity(event)?.id
  if (event.kind !== ARTICLE || !id || !values(event, 't').includes(SITE)) return
  const sources = event.tags
    .filter((t) => t[0] === 'source')
    .map(([, url, title, author, year, note]) => ({ url, title, author, year, note }))
  const notes = values(event, 'question')
  const links = event.tags.filter(([key]) => key === 'challenge')
  if (links.some((t) => t.length !== 3) || new Set(links.map((t) => t[1])).size !== links.length)
    return
  const questions = event.tags.filter(([key]) => key === 'brain')
  if (questions.length > 1 || (questions.length && questions[0].length !== 6)) return
  const [, title, claim, objection, reply, limit] = questions[0] ?? []
  return parseBody(
    id,
    {
      title: tag(event, 'title') || '',
      summary: tag(event, 'summary') || undefined,
      topic: tag(event, 'topic') || 'Economics',
      level: tag(event, 'level') || 'Beginner',
      kind: tag(event, 'format') || 'Explainer',
      tags: values(event, 't').filter((s) => s !== SITE),
      related: values(event, 'related'),
      sources,
      ...(notes.length ? { notes } : {}),
      ...(links.length
        ? { challenges: Object.fromEntries(links.map(([, target, text]) => [target, text])) }
        : {}),
      ...(questions.length ? { brain: { title, claim, objection, reply, limit } } : {}),
    },
    event.content,
  )
}

// A caller supplying a previous version without a signer is exporting a revision
// for that author. Interactive publishing always supplies the actual signer.
export function articleTemplate(
  a: Article,
  previous?: Event,
  now = seconds(),
  signer = previous?.pubkey,
  lang: EditionLanguage = 'en',
): EventTemplate {
  if (!validSlug(a.id)) throw new Error('Choose a unique article slug, such as private-roads.')
  const d = articleIdentifier(a.id, lang)
  const prior =
    previous?.kind === ARTICLE && previous.pubkey === signer && tag(previous, 'd') === d
      ? previous
      : undefined
  const first = prior && tag(prior, 'published_at')
  const created_at = prior ? Math.max(now, prior.created_at + 1) : now
  const published =
    prior && first && /^\d+$/.test(first) && Number(first) <= prior.created_at
      ? first
      : String(prior?.created_at ?? created_at)
  // Validate outgoing prose and metadata, including exports constructed outside
  // Studio. The site supports paragraphs and ## headings, never embedded HTML.
  const parsed = parseBody(a.id, a, articleBody(a))
  const brain = parsed.brain
  const content = articleBody(parsed)
    .split('\n\n')
    .map((part) =>
      part
        .split('\n')
        .map((line) => line.trim())
        .join(' '),
    )
    .join('\n\n')
  return {
    kind: ARTICLE,
    created_at,
    content,
    tags: [
      ['d', d],
      ['lang', lang],
      ['title', a.title],
      ['summary', a.summary],
      ['published_at', published],
      ['t', SITE],
      ['topic', a.topic],
      ['level', a.level],
      ['format', a.kind],
      ...[...new Set(parsed.tags)].filter((t) => t !== SITE).map((t) => ['t', t]),
      ...a.related.map((r) => ['related', r]),
      ...(a.notes ?? []).map((n) => ['question', n]),
      ...Object.entries(parsed.challenges ?? {}).map(([target, text]) => [
        'challenge',
        target,
        text,
      ]),
      ...(brain ? [['brain', ...brainFields.map((field) => brain[field])]] : []),
      ...a.sources.map((s) => ['source', s.url, s.title, s.author, s.year, s.note]),
    ],
  }
}

export function commentTemplate(
  slug: string,
  text: string,
  root?: Event,
  now = seconds(),
  kind: typeof COMMENT | typeof LEGACY_COMMENT = COMMENT,
): EventTemplate {
  const content = text.trim()
  if (!content || Array.from(content).length > 2000 || !validSlug(slug))
    throw new Error('Write a comment of up to 2,000 characters.')
  if (kind === COMMENT) {
    if (!root) {
      const url = permalink(slug)
      return {
        kind,
        created_at: now,
        content,
        tags: [
          ['I', url],
          ['K', 'web'],
          ['i', url],
          ['k', 'web'],
          ['t', SITE],
        ],
      }
    }
    if (root.kind !== ARTICLE || articleIdentity(root)?.id !== slug || !checked(root))
      throw new Error('A signed article is required for a NIP-22 comment.')
    return {
      kind,
      created_at: now,
      content,
      tags: [
        ['A', address(root)],
        ['K', String(ARTICLE)],
        ['P', root.pubkey],
        ['a', address(root)],
        ['e', root.id, '', root.pubkey],
        ['k', String(ARTICLE)],
        ['p', root.pubkey],
        ['t', SITE],
      ],
    }
  }
  return {
    kind: LEGACY_COMMENT,
    created_at: now,
    content,
    tags: [
      ...(root
        ? [
            ['a', address(root), '', 'root'],
            ['e', root.id, '', 'root', root.pubkey],
            ['p', root.pubkey],
          ]
        : []),
      ['r', permalink(slug)],
      ['t', SITE],
    ],
  }
}

const addressKey = (key: string) => /^30023:[0-9a-f]{64}:(?:cs:)?[a-z0-9-]{1,80}$/.test(key)
const hexKey = (value: string) => /^[0-9a-f]{64}$/.test(value)

// Only top-level article replies belong in this flat list. Additional p tags
// can be mentions, but there must be a single unambiguous root and parent.
function articleReply(event: Event) {
  const refs = new Map<string, string>()
  for (const [name, value, , author] of event.tags) {
    if (!['A', 'a', 'E', 'e', 'P', 'K', 'k', 'I', 'i'].includes(name)) continue
    if (!value || refs.has(name)) return false
    if (
      (name === 'E' || name === 'e') &&
      (!hexKey(value) || (author && author !== tag(event, 'P')))
    )
      return false
    refs.set(name, value)
  }
  if (refs.has('I') || refs.has('i')) {
    const url = refs.get('I')
    return (
      !!url &&
      url === refs.get('i') &&
      isArticleUrl(url) &&
      refs.get('K') === 'web' &&
      refs.get('k') === 'web' &&
      refs.size === 4
    )
  }
  const owner = refs.get('P')
  if (!owner || !hexKey(owner) || !values(event, 'p').includes(owner)) return false
  if (refs.get('K') !== String(ARTICLE) || refs.get('k') !== String(ARTICLE)) return false
  const A = refs.get('A'),
    a = refs.get('a'),
    E = refs.get('E'),
    e = refs.get('e')
  if ((!A && !E) || (!a && !e) || (A && a && A !== a) || (E && e && E !== e)) return false
  const key = A ?? a
  return !key || (addressKey(key) && key.startsWith(ARTICLE + ':' + owner + ':'))
}

function matchesReply(event: Event, root: Event) {
  if (tag(event, 'P') !== root.pubkey) return false
  const parent = tag(event, 'a')
  const key = tag(event, 'A') ?? parent
  if (key && key !== address(root)) return false
  // With A+a the lower-case e records which revision was read. An explicit
  // E root or a parent identified only by e pins the reply to that edition.
  const revision = tag(event, 'E') ?? (!parent && tag(event, 'e'))
  return !revision || revision === root.id
}
export type Change = 'articles' | 'comments'
export class Feed {
  private latest = new Map<string, Publication>()
  private wiki = new Map<string, Event>()
  private verifiedRevisions = new Set<string>()
  private messages = new Map<string, Event>()
  private removals = new Map<string, Event>()
  private deleted(e: Event) {
    return (
      this.removals.has(e.pubkey + '/' + e.id) ||
      ((e.kind === ARTICLE || e.kind === WIKI) &&
        (this.removals.get(address(e))?.created_at ?? -1) >= e.created_at)
    )
  }
  accept(raw: unknown): Change | undefined {
    // Same-second backfill pages overlap. Drop only IDs we have already
    // verified and retained, never an ID merely observed on the wire.
    if (
      raw &&
      typeof raw === 'object' &&
      'id' in raw &&
      typeof raw.id === 'string' &&
      this.verifiedRevisions.has(raw.id)
    )
      return
    const event = checked(raw)
    if (!event) return
    if (event.kind === WIKI) {
      const key = address(event)
      const prev = this.wiki.get(key)
      if (prev && compareEvents(prev, event) <= 0) return
      if (!asWiki(event)) return
      if (prev) this.verifiedRevisions.delete(prev.id)
      this.verifiedRevisions.add(event.id)
      this.wiki.set(key, event)
      return 'articles'
    }
    if (event.kind === ARTICLE) {
      const key = address(event)
      const prev = this.latest.get(key)
      // NIP-01 replaceable events use the lowest event id for equal timestamps.
      if (prev && compareEvents(prev.event, event) <= 0) return
      try {
        const article = asArticle(event)
        if (!article) return
        if (prev) this.verifiedRevisions.delete(prev.event.id)
        this.verifiedRevisions.add(event.id)
        this.latest.set(key, { event, article })
        return 'articles'
      } catch {
        return
      }
    }
    if (event.kind === LEGACY_COMMENT || event.kind === COMMENT) {
      if (
        this.messages.has(event.id) ||
        this.deleted(event) ||
        !event.content.trim() ||
        Array.from(event.content).length > 2000
      )
        return
      if (
        event.kind === COMMENT
          ? !articleReply(event)
          : !event.tags.some(
              ([k, v]) =>
                v &&
                ((k === 'a' && addressKey(v)) ||
                  (k === 'e' && /^[a-f0-9]{64}$/.test(v)) ||
                  (k === 'r' && isArticleUrl(v, true))),
            )
      )
        return
      this.messages.set(event.id, event)
      if (this.messages.size > 4000)
        this.messages.delete([...this.messages.values()].sort(compareEvents).at(-1)!.id)
      return 'comments'
    }
    let changed = false
    const keys = [
      ...values(event, 'a').filter(
        (a) =>
          (addressKey(a) && a.startsWith(ARTICLE + ':' + event.pubkey + ':')) ||
          a.startsWith(WIKI + ':' + event.pubkey + ':'),
      ),
      ...values(event, 'e')
        .filter((id) => /^[0-9a-f]{64}$/.test(id))
        .map((id) => event.pubkey + '/' + id),
    ]
    for (const key of keys) {
      const prev = this.removals.get(key)
      if (prev && compareEvents(prev, event) <= 0) continue
      this.removals.set(key, event)
      changed = true
    }
    if (changed) return 'articles'
  }
  // A reissue shortly after a withdrawal must be newer than the timestamp
  // covered by the signed address deletion, even within the same second.
  nextPublicationTime(identifier: string, now = seconds(), signer?: string, kind = ARTICLE) {
    for (const [key, e] of this.removals) {
      if ((!signer || e.pubkey === signer) && key === kind + ':' + e.pubkey + ':' + identifier)
        now = Math.max(now, e.created_at + 1)
    }
    return now
  }
  previousEdition(slug: string, signer: string) {
    const e = this.latest.get(ARTICLE + ':' + signer + ':' + slug)?.event
    return e && !this.deleted(e) ? e : undefined
  }
  wikiPublications() {
    const live = new Map<string, Event>()
    for (const event of [...this.wiki.values()].sort(compareEvents)) {
      const d = tag(event, 'd')!
      if (!this.deleted(event) && !live.has(d)) live.set(d, event)
    }
    return live
  }
  publications(lang: EditionLanguage = 'en') {
    // Different author addresses remain independent. Project the most recent
    // accepted version of a slug into this single-site catalog.
    const live = new Map<string, Publication>()
    for (const item of [...this.latest.values()].sort((a, b) => compareEvents(a.event, b.event))) {
      const { id } = item.article
      if (tag(item.event, 'd') !== articleIdentifier(id, lang)) continue
      if (!this.deleted(item.event) && !live.has(id)) live.set(id, item)
    }
    return live
  }
  threadRoots(slug: string) {
    return (['en', 'cs'] as const)
      .map((lang) => this.publications(lang).get(slug)?.event)
      .filter((e) => e !== undefined)
  }
  comments(slug: string) {
    const signed = this.threadRoots(slug)
    const urls = threadUrls(slug)
    const files = roots.map((root) => root.file + slug + '.md')
    return [...this.messages.values()]
      .filter((e) => {
        if (this.deleted(e)) return false
        if (e.kind === COMMENT) {
          const web = tag(e, 'I')
          return web ? urls.includes(web) : signed.some((root) => matchesReply(e, root))
        }
        const a = e.tags.find((t) => t[0] === 'a' && t[3] === 'root')?.[1] ?? tag(e, 'a')
        if (a) return signed.some((root) => a === address(root))
        const id = e.tags.find((t) => t[0] === 'e' && t[3] === 'root')?.[1] ?? tag(e, 'e')
        if (id) return signed.some((root) => id === root.id)
        const link = tag(e, 'r')
        return !!link && (urls.includes(link) || files.includes(link))
      })
      .sort(compareEvents)
  }
  snapshot() {
    return [
      ...new Set(this.removals.values()),
      ...this.wiki.values(),
      ...[...this.latest.values()].map((item) => item.event),
      ...[...this.messages.values()].sort(compareEvents).slice(0, 350),
    ]
  }
}
