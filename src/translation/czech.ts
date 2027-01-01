import translations from '../art/web/translations.json' with { type: 'json' }
import readingLabels from '../art/web/readingLabels.json' with { type: 'json' }
import linked from '../art/web/linked.json' with { type: 'json' }
import labels from './labels.json' with { type: 'json' }
import { modelCs, modelTextCs } from './modelCs.ts'
import { coreCs } from './coreCs.ts'
import { caseCs } from './caseCs.ts'
import { decisionCs } from './decisionCs.ts'
import { reviewLabels } from '../brain/review.ts'

export const linkedSegments = new Map<string, string>(Object.entries(linked))
// Interface labels are independent of signed edits. Manuscripts provide the
// paired text used by search, the interactive views and print companions.
const edited: Record<string, string> = Object.assign(
  Object.create(null),
  labels,
  modelCs,
  reviewLabels,
  readingLabels,
  translations,
  decisionCs,
  caseCs,
  coreCs,
  { 'Common objection': 'Častá námitka', Takeaways: 'Závěry', Examination: 'Rozbor' },
)
const lookup = (s: string) => edited[s]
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
