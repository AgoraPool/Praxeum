import { importDebateArticle } from '../brain/debateSync.ts'
import { articleBody, parseBody, splitManuscript } from '../nostr/article.ts'
import { companionIds, origins, repositoryMaps } from './repository.ts'
import type { Article } from './types.ts'

type Language = 'en' | 'cs'
const folders: Record<string, string> = {
  question: 'questions',
  study: 'studies',
  evidence: 'evidence',
  debate: 'debates',
  claim: 'debates',
  guide: 'guides',
  example: 'examples',
  book: 'books',
  reference: 'references',
  work: 'works',
}
const structured = (id: string) => origins.has(id) || companionIds.has(id)

export function repositoryPath(id: string, lang: Language) {
  const folder = structured(id) ? folders[id.split('-')[0]] : 'articles'
  return 'content/' + (lang === 'cs' ? 'cs/' : '') + folder + '/' + id + '.md'
}

// The file's kind, proof IDs, section codes and graph edges describe the
// interactive view. Use its already compiled article to supply those links
// and shared references. Only prose and article metadata enter a NIP-23 event.
export function importStructuredArticle(
  id: string,
  markdown: string,
  lang: Language,
): Article | undefined {
  if (!structured(id)) return
  const original = repositoryMaps[lang].get(id)
  if (!original) return
  const { metadata, body } = splitManuscript(markdown)
  // Studio downloads contain the complete standalone article, including an
  // explicit sources list. Reimport them with the ordinary article parser.
  if (Object.hasOwn(metadata, 'sources')) return
  const type = id.split('-')[0]
  if (['claim', 'debate', 'guide'].includes(type))
    return importDebateArticle(id, markdown, lang, original)

  const title = metadata.title as string
  const sources = original.sources.map((s) => ({ ...s }))
  const source = sources[0]
  if (source && ['work', 'reference', 'evidence'].includes(type)) {
    for (const key of ['author', 'url', 'year'] as const) {
      if (metadata[key] !== undefined) source[key] = metadata[key] as string
    }
    if (lang === 'en') source.title = title
    const note = type === 'work' ? metadata.publisher : metadata.locator
    if (note !== undefined) source.note = note as string
  }
  const text = type === 'question' ? body.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1') : body
  const parsed = parseBody(id, { ...original, title, sources }, text)
  // Studies attach their worked example and reading notes at compile time.
  const hasPrompt = type === 'question' && original.sections.length === 5
  const count = type === 'study' ? 3 : hasPrompt ? 4 : original.sections.length
  if (parsed.sections.length !== count || parsed.sections.some((s) => s.paragraphs.length !== 1))
    throw new Error('Keep the original section count and one paragraph per argument field.')
  const sections = original.sections.map((s, i) => ({
    heading: s.heading,
    paragraphs:
      hasPrompt && i === 4 && typeof metadata.prompt === 'string'
        ? [metadata.prompt]
        : (parsed.sections[i]?.paragraphs ?? s.paragraphs),
  }))
  const summary = parsed.answer
  const answer = type === 'evidence' && !summary.endsWith(' [1]') ? summary + ' [1]' : summary
  return parseBody(id, { ...parsed, summary }, articleBody({ ...parsed, answer, sections }))
}
