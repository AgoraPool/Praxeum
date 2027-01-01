import { extractionResearch } from './extractionResearch.ts'
import { transitionsResearch } from './transitionsResearch.ts'
import { livelihoodsResearch } from './livelihoodsResearch.ts'
import { institutionsResearch } from './institutionsResearch.ts'
import { cyclesResearch } from './cyclesResearch.ts'
import { tenureResearch } from './tenureResearch.ts'
import { mobilizationResearch } from './mobilizationResearch.ts'
import { bargainingResearch } from './bargainingResearch.ts'
import { welfareResearch } from './welfareResearch.ts'
import { structureResearch } from './structureResearch.ts'
import { regimesResearch } from './regimesResearch.ts'
import { allocationResearch } from './allocationResearch.ts'
import { careResearch } from './careResearch.ts'
import { leviesResearch } from './leviesResearch.ts'
import { cutsResearch } from './cutsResearch.ts'
import { incidenceResearch } from './incidenceResearch.ts'
import { empireResearch } from './empireResearch.ts'
import { hungerResearch } from './hungerResearch.ts'
import { crisesResearch } from './crisesResearch.ts'
import { historyResearch } from './historyResearch.ts'
import { reformResearch } from './reformResearch.ts'
import { stateResearch } from './stateResearch.ts'
import { marxResearch } from './marxResearch.ts'
import { sovietResearch } from './sovietResearch.ts'
import { marketsResearch } from './marketsResearch.ts'
import { laborResearch } from './laborResearch.ts'
import { ethicsResearch } from './ethicsResearch.ts'
import { uncertaintyCs } from './uncertaintyCs.ts'
import { discoveryResearch } from './discoveryResearch.ts'
import { exitResearch } from './exitResearch.ts'
import { rightsResearch } from './rightsResearch.ts'
import { rentControl } from './rentControl.ts'
import { housingSupply } from './housingSupply.ts'
import { privateZoning } from './privateZoning.ts'
import { czechHousing } from './czechHousing.ts'
import { textsFurther } from './textsFurther.ts'
import { empiricalFurther } from './empiricalFurther.ts'
import { czechFurther } from './czechFurther.ts'
import { economy } from './economy.ts'
import { institutions } from './institutions.ts'
import { czech } from './czech.ts'
import { classics } from './classics.ts'
import { history } from './history.ts'
import { research } from './research.ts'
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
export const collection: Work[] = [
  ...additionalStudies,
  ...czech,
  ...classics,
  ...history,
  ...research,
  ...institutions,
  ...economy,
  ...textsFurther,
  ...rentControl,
  ...housingSupply,
  ...privateZoning,
  ...czechHousing,
  ...discoveryResearch,
  ...uncertaintyCs,
  ...exitResearch,
  ...rightsResearch,
  ...marketsResearch,
  ...laborResearch,
  ...ethicsResearch,
  ...extractionResearch,
  ...transitionsResearch,
  ...livelihoodsResearch,
  ...institutionsResearch,
  ...cyclesResearch,
  ...tenureResearch,
  ...mobilizationResearch,
  ...bargainingResearch,
  ...welfareResearch,
  ...structureResearch,
  ...regimesResearch,
  ...allocationResearch,
  ...careResearch,
  ...leviesResearch,
  ...cutsResearch,
  ...incidenceResearch,
  ...empireResearch,
  ...hungerResearch,
  ...crisesResearch,
  ...historyResearch,
  ...reformResearch,
  ...stateResearch,
  ...marxResearch,
  ...sovietResearch,
  ...empiricalFurther,
  ...czechFurther,
].sort(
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
