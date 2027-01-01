import { buildEdition, editions, english, enEditions } from './base.ts'
import manuscripts from '../art/web/articlesCs.json' with { type: 'json' }
export { companionIds, compiledArticles, origins, enEditions } from './base.ts'
import { translateCzech } from '../translation/czech.ts'
import localized from '../art/web/parallel.json' with { type: 'json' }
import type { Article } from './types.ts'

const translations: Record<string, string[]> = localized
const translate = (s: string) => translateCzech(s.trim().replace(/\s+/g, ' ')) ?? s
function prose(value: string) {
  const match = value.match(/^([ABC]\. )?(.*?)( \[\d+(?:,\s*\d+)*\])?$/s)
  return match ? (match[1] ?? '') + translate(match[2]) + (match[3] ?? '') : translate(value)
}
// Materialize an independently signable article per language. Use the actual
// file's fields first, even if an English phrase occurs in several arguments.
function czech(a: Article): Article {
  const fields = translations[a.id]
  const title = fields?.[0] ?? translate(a.title)
  const answer =
    fields?.[1] !== undefined
      ? fields[1] + (a.id.startsWith('evidence-') ? ' [1]' : '')
      : prose(a.answer)
  const sections = a.sections.map(({ heading, paragraphs }, i) => ({
    heading: a.sources.some((s) => s.title === heading) ? heading : translate(heading),
    paragraphs: paragraphs.map((p, j) => (j === 0 && fields?.[i + 2] ? fields[i + 2] : prose(p))),
  }))
  return {
    ...a,
    title,
    answer,
    sections,
    summary: fields?.[1] ?? prose(a.summary),
    sources: a.sources.map((s) => ({ ...s, note: translate(s.note) })),
  }
}

export const czechArticles = manuscripts as Article[]
export const csEditions = buildEdition([...czechArticles, ...editions.map(czech)], 'cs')
export const repositoryEditions = (lang: 'en' | 'cs') => (lang === 'en' ? enEditions : csEditions)
export const repositoryMaps = { en: english, cs: new Map(csEditions.map((a) => [a.id, a])) }
