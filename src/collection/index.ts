import works from '../art/web/works.json' with { type: 'json' }
import type { Work } from './types.ts'
import { textByWork } from '../brain/fullText.ts'

// Separate edition records preserve translators, dates, locators and independent
// annotations. A matching edition can include supplementary material.
export const pairs = [
  ['cycles-credit-cs', 'cycles-credit'],
  ['cz-long-namitky', 'en-long-objections'],
  ['cz-hoppe-monarchie', 'en-hoppe-monarchy'],
  ['cz-hazlitt-selhani', 'en-failure-new-economics'],
  ['cz-mises-liberalismus', 'en-liberalism'],
  ['cz-menger-zasady', 'en-principles'],
  ['cz-mises-jednani', 'en-human-action'],
  ['cz-mises-byrokracie', 'en-bureaucracy'],
  ['cz-hayek-penize', 'en-denationalisation'],
  ['cz-soto-krize', 'en-bank-credit'],
  ['cz-rothbard-penize', 'en-government-money'],
  ['cz-rothbard-manifest', 'en-new-liberty'],
  ['cz-rothbard-anatomie', 'en-anatomy'],
  ['cz-rothbard-ovzdusi', 'en-air-pollution'],
  ['cz-kinsella-vlastnictvi', 'en-kinsella-ip'],
  ['cz-bastiat-petice', 'en-economic-sophisms'],
  ['cz-leoni-svoboda', 'en-freedom-law'],
  ['cz-rothbard-etika', 'en-ethics-liberty'],
  ['cz-mises-politika', 'en-economic-policy'],
  ['cz-mises-historie', 'en-historical-setting'],
  ['cz-kirzner-trhy', 'en-how-markets-work'],
  ['cz-huemer-dialogy', 'en-ethical-vegetarianism'],
  ['cz-rothbard-zasahy', 'en-power-market'],
]
const featured = [
  'cz-urza-anarchokapitalismus',
  'en-human-action',
  'cz-komrska-cyklus',
  'en-use-knowledge',
  'cz-havlicek-censura',
  'research-somalia',
  'en-calculation',
  'cz-sima-pravo',
  'en-new-liberty',
  'cz-tetek-komunity',
  'research-mafia',
  'en-roads',
]
const rank = (id: string) => (featured.includes(id) ? featured.indexOf(id) : featured.length)
// For journals already cataloged, attach the checked edition to the existing
// record. Only add an entry when this is a new work in the EN/CS collection.
const additionalStudies: Work[] = []
for (const [id, s] of textByWork) {
  if (!s.notes || (s.lang !== 'en' && s.lang !== 'cs')) continue
  additionalStudies.push({
    id,
    title: s.title,
    author: s.author,
    year: s.year,
    publisher: s.journal,
    lang: s.lang,
    kind: 'study',
    url: s.url,
    access: s.format,
    notes: s.notes,
    en: s.finding[0],
    cs: s.finding[1],
  })
}
export const collection: Work[] = [...additionalStudies, ...(works as Work[])].sort(
  (a, b) =>
    rank(a.id) - rank(b.id) ||
    a.author.localeCompare(b.author, 'cs') ||
    a.title.localeCompare(b.title, 'cs'),
)
export const editions = new Map(collection.map((w) => [w.id, w]))
// Match by edition identity even when a repository hosts the accepted text
// at a different URL from the original journal record.
export const textBySource = new Map(
  Array.from(textByWork, ([id, study]) => [editions.get(id)!.url, study]),
)
const parallel = new Map<string, Work>()
for (const [cs, en] of pairs) {
  parallel.set(cs, editions.get(en)!)
  parallel.set(en, editions.get(cs)!)
}
export const counterpart = (w: Work) => parallel.get(w.id)
export const byNote = new Map<string, Work[]>()
for (const work of collection) {
  for (const id of work.notes) {
    if (!byNote.has(id)) byNote.set(id, [])
    byNote.get(id)!.push(work)
  }
}
