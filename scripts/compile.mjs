import { readFileSync, readdirSync } from 'node:fs'
import './definitions.mjs'
import { debateTranslations } from './debates.mjs'
import { save } from './content.mjs'
import { steps } from '../src/library/path.ts'

// Load the readers only after all of the generated inputs exist on a fresh checkout.
const { readManuscript } = await import('../src/library/includes.ts')
const { validSlug } = await import('../src/nostr/events.ts')
function articles(lang) {
  const path = lang === 'cs' ? 'content/cs/articles/' : 'content/articles/'
  const dir = new URL('../' + path, import.meta.url)
  return readdirSync(dir)
    .filter((name) => name.endsWith('.md'))
    .sort()
    .map((name) => {
      const id = name.slice(0, -3)
      try {
        if (!validSlug(id)) throw Error('Reserved or invalid filename')
        return readManuscript(id, readFileSync(new URL(name, dir), 'utf8'), lang)
      } catch (e) {
        throw new Error(path + name + ' — ' + e.message)
      }
    })
}
const en = articles('en')
const cs = articles('cs')
save('articles', en)
save('articlesCs', cs)
const originals = new Set(en.map((a) => a.id))
save(
  'csOnly',
  cs.filter((a) => !originals.has(a.id)),
)
const premiseTitles = (rows) =>
  Object.fromEntries(
    steps.map((id) => {
      const article = rows.find((a) => a.id === id)
      if (!article) throw new Error('Missing debate article ' + id)
      return [id, article.title]
    }),
  )
save('premises', { en: premiseTitles(en), cs: premiseTitles(cs) })
const csById = new Map(cs.map((a) => [a.id, a]))
const labels = Object.create(null)
const norm = (s) => s.trim().replace(/\s+/g, ' ')
// Search and print companions use paired fragments. The actual reader uses the
// complete chosen manuscript, even if its paragraphs differ from the other edition.
function pair(a, b) {
  if (!a || !b) return
  const parts = (s) => s.split(/\[\d+(?:,\s*\d+)*\]/g).map(norm)
  const first = parts(a)
  const second = parts(b)
  if (first.length === second.length)
    first.forEach((s, i) => {
      if (s && second[i]) labels[s] = second[i]
    })
}
for (const a of en) {
  const other = csById.get(a.id)
  if (!other) continue
  pair(a.title, other.title)
  pair(a.summary, other.summary)
  pair(a.answer, other.answer)
  a.sections.forEach((s, i) => {
    const section = other.sections[i]
    if (!section) return
    pair(s.heading, section.heading)
    s.paragraphs.forEach((p, j) => pair(p, section.paragraphs[j]))
  })
  a.sources.forEach((s) => pair(s.note, other.sources.find((r) => r.url === s.url)?.note))
}
save('readingLabels', { ...labels, ...debateTranslations })
console.log('Compiled', en.length, 'English and', cs.length, 'Czech articles.')
