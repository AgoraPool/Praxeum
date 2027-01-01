import { extractionEvidence } from './extractionEvidence.ts'
import { transitionsEvidence } from './transitionsEvidence.ts'
import { livelihoodsEvidence } from './livelihoodsEvidence.ts'
import { institutionsEvidence } from './institutionsEvidence.ts'
import { cyclesEvidence } from './cyclesEvidence.ts'
import { tenureEvidence } from './tenureEvidence.ts'
import { mobilizationEvidence } from './mobilizationEvidence.ts'
import { bargainingEvidence } from './bargainingEvidence.ts'
import { welfareEvidence } from './welfareEvidence.ts'
import { structureEvidence } from './structureEvidence.ts'
import { regimesEvidence } from './regimesEvidence.ts'
import { allocationEvidence } from './allocationEvidence.ts'
import { careEvidence } from './careEvidence.ts'
import { leviesEvidence } from './leviesEvidence.ts'
import { cutsEvidence } from './cutsEvidence.ts'
import { incidenceEvidence } from './incidenceEvidence.ts'
import { empireEvidence } from './empireEvidence.ts'
import { hungerEvidence } from './hungerEvidence.ts'
import { crisesEvidence } from './crisesEvidence.ts'
import { historyEvidence } from './historyEvidence.ts'
import { reformEvidence } from './reformEvidence.ts'
import { stateEvidence } from './stateEvidence.ts'
import { marxEvidence } from './marxEvidence.ts'
import { sovietEvidence } from './sovietEvidence.ts'
import { marketsEvidence as marketCaseEvidence } from './marketsEvidence.ts'
import { laborEvidence } from './laborEvidence.ts'
import { ethicsEvidence } from './ethicsEvidence.ts'
import { discoveryEvidence } from './discoveryEvidence.ts'
import { exitEvidence } from './exitEvidence.ts'
import { rightsEvidence } from './rightsEvidence.ts'
import { housingNotes } from './housing.ts'
import { housingEvidence } from './housingEvidence.ts'
import { fieldworkNotes, fieldworkEvidence } from './fieldwork.ts'
import { moneyNotes, moneyEvidence } from './money.ts'
import { marketsNotes, marketsEvidence } from './markets.ts'
import { libertiesNotes, libertiesEvidence } from './liberties.ts'
import { ideasNotes, ideasEvidence } from './ideas.ts'
import { critiqueEvidence } from './critiqueEvidence.ts'
import { competitionNotes, competitionEvidence } from './competition.ts'
import { boundaryNotes } from './boundaries.ts'
import { methodNotes } from './method.ts'
import { securityNotes } from './security.ts'
import { provisionEvidence, provisionNotes } from './provision.ts'
import { rightsNotes } from './rights.ts'
import { planning } from './planning.ts'
import { institutionNotes } from './institutions.ts'
import { historyNotes } from './history.ts'
import { empirical } from './empirical.ts'
import { cospaia } from './cospaia.ts'
import { iceland } from './iceland.ts'
import type { ArticleQuestion } from '../library/types.ts'
import type { Note } from './types.ts'

// Paths from the original questions to the book-led investigations.
const connections: Record<string, string[]> = {
  calculation: ['math-models'],
  ownership: ['private-zoning'],
  externalities: ['housing-supply'],
  knowledge: ['uncertainty'],
  recession: ['stimulus', 'deflation'],
  expectations: ['bank-runs', 'cantillon'],
  profits: ['time-preference', 'speculation'],
  insurance: ['deposit-insurance', 'fire-service'],
  'opportunity-cost': ['money-origins', 'inflation'],
  monopoly: ['free-banking', 'monopsony'],
  workers: ['unions', 'minimum-wage'],
  exploitation: ['factory-wages', 'automation'],
  'work-or-starve': ['unemployment-insurance', 'poverty'],
  charity: ['foreign-aid', 'social-security'],
  inequality: ['trade-shock', 'welfare-comparisons', 'czech-housing', 'rent-control'],
  walmart: ['tariffs'],
  commons: ['water', 'resource-depletion'],
  exclusion: ['immigration', 'discrimination'],
  'self-ownership': ['voluntary-slavery', 'drug-prohibition'],
  courts: ['arbitration-blacklist'],
  restitution: ['punishment', 'fraud', 'informal-settlement'],
  defense: ['crime-displacement', 'conscription', 'civilian-immunity', 'guns'],
  'road-access': ['public-square', 'privatization'],
  argumentation: ['natural-law', 'free-speech'],
  nap: ['animal-rights', 'utility'],
  consent: ['secession', 'voter-incentives'],
  'public-goods': ['art-funding', 'research-grants'],
  roads: ['service-quality', 'public-audits'],
  taxation: ['tax-capacity', 'public-debt', 'tax-incidence'],
  neglect: ['school-choice', 'school-freedom'],
  iceland: ['historical-comparison'],
  ancap: ['transition'],
}
const additions = [
  ...housingNotes,
  ...fieldworkNotes,
  ...moneyNotes,
  ...marketsNotes,
  ...libertiesNotes,
  ...ideasNotes,
]
function extend<T extends Note>(n: T): T {
  if (!connections[n.id]) return n
  return {
    ...n,
    next: [
      ...n.next,
      ...connections[n.id].map((id) => {
        const target = additions.find((q) => q.id === id)!
        return [id, target.title] as [string, string]
      }),
    ],
  }
}
export const critiqueTopics = [
  { title: 'Private justice', art: 'courts', items: securityNotes.map(extend) },
  { title: 'Austrian economics', art: 'cycle', items: methodNotes.map(extend) },
  { title: 'Rights & duties', art: 'ownership', items: boundaryNotes.map(extend) },
  { title: 'Markets & welfare', art: 'walmart', items: competitionNotes.map(extend) },
  { title: 'Money & banking', art: 'cycle', items: moneyNotes },
  { title: 'Labor & trade', art: 'calculation', items: marketsNotes },
  { title: 'Civil liberties', art: 'nap', items: libertiesNotes },
  { title: 'Public institutions', art: 'public-goods', items: ideasNotes },
]
export const critiques = critiqueTopics.flatMap((group) => group.items)
export const critiqueById = new Map(critiques.map((c) => [c.id, c]))

const first = [
  'calculation',
  'exploitation',
  'roads',
  'ancap',
  'walmart',
  'courts',
  'cybersyn',
  'market-socialism',
  'ip',
  'iceland',
  'cospaia',
]
const priority = (n: Note) => (first.includes(n.id) ? first.indexOf(n.id) : first.length)
export const builtinNotes = [
  ...planning.map(extend),
  ...rightsNotes.map(extend),
  ...institutionNotes.map(extend),
  ...provisionNotes.map(extend),
  ...historyNotes.map(extend),
  ...critiques,
  ...fieldworkNotes,
  ...housingNotes,
].sort((a, b) => priority(a) - priority(b))
// Keep static nodes immutable. Signed questions live in their own namespace so a
// new article can add links to the graph without replacing an editorial note.
export const notes: Note[] = [...builtinNotes]
export function syncArticleNotes(articles: ArticleQuestion[]) {
  const added: Note[] = []
  for (const a of articles) {
    if (!a.brain) continue
    const next: Note['next'] = []
    for (const id of new Set(a.notes)) {
      const target = builtinNotes.find((n) => n.id === id)
      if (target) next.push([target.id, target.title])
    }
    if (!next.length) continue
    added.push({
      ...a.brain,
      id: 'article-' + a.id,
      article: a.id,
      topic: a.topic,
      level: a.level,
      tags: a.tags.length ? a.tags : [a.topic],
      readings: [a.id],
      next,
    })
  }
  notes.splice(0, notes.length, ...added, ...builtinNotes)
}
export const evidence = [
  ...fieldworkEvidence,
  ...housingEvidence,
  ...discoveryEvidence,
  ...exitEvidence,
  ...rightsEvidence,
  ...marketCaseEvidence,
  ...laborEvidence,
  ...ethicsEvidence,
  ...extractionEvidence,
  ...transitionsEvidence,
  ...livelihoodsEvidence,
  ...institutionsEvidence,
  ...cyclesEvidence,
  ...tenureEvidence,
  ...mobilizationEvidence,
  ...bargainingEvidence,
  ...welfareEvidence,
  ...structureEvidence,
  ...regimesEvidence,
  ...allocationEvidence,
  ...careEvidence,
  ...leviesEvidence,
  ...cutsEvidence,
  ...incidenceEvidence,
  ...empireEvidence,
  ...hungerEvidence,
  ...crisesEvidence,
  ...historyEvidence,
  ...reformEvidence,
  ...stateEvidence,
  ...marxEvidence,
  ...sovietEvidence,
  ...empirical,
  ...provisionEvidence,
  ...cospaia,
  ...iceland,
  ...competitionEvidence,
  ...critiqueEvidence,
  ...moneyEvidence,
  ...marketsEvidence,
  ...libertiesEvidence,
  ...ideasEvidence,
]
export const findNote = (id: string) => notes.find((n) => n.id === id)
export const noteFields = (n: Note) => [n.claim, n.objection, n.reply, n.limit]
export function outgoing(n: Note) {
  const links = new Set(n.next.map(([id]) => id))
  if (!n.article)
    for (const match of noteFields(n)
      .join(' ')
      .matchAll(/\[\[([a-z-]+)\|/g))
      links.add(match[1])
  return [...links].map(findNote).filter((n): n is Note => !!n)
}
export const incoming = (n: Note) => notes.filter((other) => outgoing(other).includes(n))
