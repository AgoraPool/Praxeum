import { extractionResearchCs } from './extractionResearchCs.ts'
import { transitionsResearchCs } from './transitionsResearchCs.ts'
import { livelihoodsResearchCs } from './livelihoodsResearchCs.ts'
import { institutionsResearchCs } from './institutionsResearchCs.ts'
import { cyclesResearchCs } from './cyclesResearchCs.ts'
import { tenureResearchCs } from './tenureResearchCs.ts'
import { mobilizationResearchCs } from './mobilizationResearchCs.ts'
import { bargainingResearchCs } from './bargainingResearchCs.ts'
import { welfareResearchCs } from './welfareResearchCs.ts'
import { structureResearchCs } from './structureResearchCs.ts'
import { regimesResearchCs } from './regimesResearchCs.ts'
import { allocationResearchCs } from './allocationResearchCs.ts'
import { careResearchCs } from './careResearchCs.ts'
import { leviesResearchCs } from './leviesResearchCs.ts'
import { cutsResearchCs } from './cutsResearchCs.ts'
import { incidenceResearchCs } from './incidenceResearchCs.ts'
import { empireResearchCs } from './empireResearchCs.ts'
import { hungerResearchCs } from './hungerResearchCs.ts'
import { crisesResearchCs } from './crisesResearchCs.ts'
import { historyResearchCs } from './historyResearchCs.ts'
import { reformResearchCs } from './reformResearchCs.ts'
import { stateResearchCs } from './stateResearchCs.ts'
import { marxResearchCs } from './marxResearchCs.ts'
import { sovietResearchCs } from './sovietResearchCs.ts'
import { claimCs } from '../brain/claimData.ts'
import { reviewCs } from '../brain/reviewData.ts'
import { reviewLabels } from '../brain/review.ts'
import { fullTextCs } from '../brain/fullText.ts'
import { articleLocators } from './articleLocators.ts'
import { articleMarkets } from './articleMarkets.ts'
import { articleArguments } from './articleArguments.ts'
import { marketsResearchCs } from './marketsResearchCs.ts'
import { laborResearchCs } from './laborResearchCs.ts'
import { ethicsResearchCs } from './ethicsResearchCs.ts'
import { caseCs } from './caseCs.ts'
import { discoveryResearchCs } from './discoveryResearchCs.ts'
import { exitResearchCs } from './exitResearchCs.ts'
import { rightsResearchCs } from './rightsResearchCs.ts'
import { decisionCs } from './decisionCs.ts'
import { brainCs } from './brainCs.ts'
export { linkedSegments } from './brainCs.ts'
import { libraryCs } from './libraryCs.ts'
import { modelCs, modelTextCs } from './modelCs.ts'
import { studyTitles } from './studyTitles.ts'
import { tagsCs } from './tagsCs.ts'
import { topicsCs } from './topicsCs.ts'
import { rentControlCs } from './rentControlCs.ts'
import { housingSupplyCs } from './housingSupplyCs.ts'
import { privateZoningCs } from './privateZoningCs.ts'
import { czechHousingCs } from './czechHousingCs.ts'
import { housingEvidenceCs } from './housingEvidenceCs.ts'
import { rentalAccessCs } from './rentalAccessCs.ts'
import machine from './passages.json' with { type: 'json' }
import { coreCs } from './coreCs.ts'

// Editorial terminology and live numerical labels take priority over the
// machine-generated corpus. Only an exact source match can reuse a passage.
const edited: Record<string, string> = Object.assign(
  Object.create(null),
  libraryCs,
  brainCs,
  topicsCs,
  modelCs,
  rentControlCs,
  housingSupplyCs,
  privateZoningCs,
  czechHousingCs,
  housingEvidenceCs,
  rentalAccessCs,
  discoveryResearchCs,
  exitResearchCs,
  rightsResearchCs,
  decisionCs,
  caseCs,
  marketsResearchCs,
  laborResearchCs,
  ethicsResearchCs,
  extractionResearchCs,
  transitionsResearchCs,
  livelihoodsResearchCs,
  institutionsResearchCs,
  cyclesResearchCs,
  tenureResearchCs,
  mobilizationResearchCs,
  bargainingResearchCs,
  welfareResearchCs,
  structureResearchCs,
  regimesResearchCs,
  allocationResearchCs,
  careResearchCs,
  leviesResearchCs,
  cutsResearchCs,
  incidenceResearchCs,
  empireResearchCs,
  hungerResearchCs,
  crisesResearchCs,
  historyResearchCs,
  reformResearchCs,
  stateResearchCs,
  marxResearchCs,
  sovietResearchCs,
  claimCs,
  reviewLabels,
  reviewCs,
  fullTextCs,
  articleLocators,
  articleArguments,
  articleMarkets,
  {
    'Read as article': 'Číst jako článek',
    'Hover over a dotted underline or focus the term with Tab for a short definition. Follow the link for examples and related arguments. Press G then W to open Definitions.':
      'Najeďte na tečkovaně podtržený pojem nebo na něj přejděte tabulátorem a zobrazí se krátká definice. Po kliknutí najdete příklady a související argumenty. Slovník otevřete klávesami G a poté W.',
    'Download unsigned article · NIP-23': 'Stáhnout nepodepsaný článek · NIP-23',
    'Download unsigned definitions · NIP-54': 'Stáhnout nepodepsaná hesla · NIP-54',
    Readings: 'Články',
    Featured: 'Výběr',
    'Show more articles': 'Zobrazit další články',
    'Article collections': 'Sbírky článků',
    'All articles': 'Všechny články',
    'Definitions →': 'Slovník →',
    'All definitions': 'Všechna hesla',
    Definition: 'Definice',
    Subject: 'Téma',
    Alphabet: 'Abeceda',
    'Find a term': 'Vyhledat pojem',
    'Find a term in English or Czech…': 'Vyhledat pojem česky nebo anglicky…',
    'No matching terms.': 'Žádné odpovídající pojmy.',
    'In the articles': 'V článcích',
    'Related definitions': 'Související pojmy',
    'Terms in this article': 'Pojmy v článku',
    'Open study': 'Otevřít rozbor',
    'Open question': 'Otevřít otázku',
  },
  tagsCs,
  studyTitles,
  coreCs,
)
const passages: Record<string, string> = machine
const lookup = (s: string) => edited[s] ?? (Object.hasOwn(passages, s) ? passages[s] : undefined)
const counts: Record<string, string> = {
  record: 'Záznamy',
  records: 'Záznamy',
  result: 'Výsledky',
  results: 'Výsledky',
  section: 'Oddíly',
  sections: 'Oddíly',
  study: 'Studie',
  studies: 'Studie',
  questions: 'Otázky',
  sources: 'Zdroje',
  source: 'Zdroje',
  case: 'Případy',
  cases: 'Případy',
  words: 'Slova',
  word: 'Slova',
  critiques: 'Námitky',
  critique: 'Námitky',
  items: 'Položky',
  item: 'Položky',
  'more studies': 'Další studie',
  'more sources': 'Další zdroje',
}
function numbered(s: string) {
  let m = s.match(/^(· )?([\d,]+) ([a-z ]+)$/)
  if (m && Object.hasOwn(counts, m[3])) return (m[1] || '') + counts[m[3]] + ' · ' + m[2]
  m = s.match(/^(\d+) results? in articles and simulators$/)
  if (m) return 'Výsledky v článcích a simulátorech · ' + m[1]
  m = s.match(/^(\d+) min read$/)
  if (m) return m[1] + ' min čtení'
  m = s.match(/^(\d+) of (\d+)( explored)?$/)
  if (m) return (m[3] ? 'Probráno · ' : '') + m[1] + ' z ' + m[2]
  m = s.match(/^Resume · (\d+) of (\d+) explored$/)
  if (m) return 'Pokračovat · ' + m[1] + ' z ' + m[2]
  m = s.match(/^(.+) \((\d+)\)$/)
  if (m && edited[m[1]]) return edited[m[1]] + ' (' + m[2] + ')'
  m = s.match(
    /^Browse (\d+) linked sources, from original texts to empirical research and competing views\.$/,
  )
  if (m)
    return (
      'Projděte si ' + m[1] + ' odkazů na původní texty, empirické studie i protichůdné názory.'
    )
}
export function translateCzech(s: string): string | undefined {
  if (edited[s]) return edited[s]
  if (s.startsWith('— ')) return s === '— none' ? '— žádné' : s
  const model = modelTextCs(s)
  if (model) return model
  if (/\d/.test(s)) {
    const value = numbered(s)
    if (value) return value
  }
  if (s.startsWith('/ ')) return '/ ' + (lookup(s.slice(2)) ?? s.slice(2))
  if (s.startsWith('In depth · ')) return 'Podrobně · ' + (lookup(s.slice(11)) ?? s.slice(11))
  if (s.startsWith('Reading guide · ')) return 'Průvodce četbou · ' + s.slice(16)
  if (s.startsWith('for ') && s.endsWith(' (opens in a new tab)'))
    return 'pro ' + s.slice(4, -21) + ' (otevře se na nové kartě)'
  if (s.includes(' · ')) {
    const parts = s.split(' · ')
    const translated = parts.map((part) => edited[part] ?? numbered(part) ?? part)
    if (parts.some((p, i) => p !== translated[i])) return translated.join(' · ')
  }
  return lookup(s)
}
