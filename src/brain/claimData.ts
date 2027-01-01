import compiled from '../art/web/claims.json' with { type: 'json' }
import type { Article } from '../library/types.ts'
import { normalize, tokens } from '../shared/normalize.ts'
import { reviewTerms } from './review.ts'

// These are common positions reconstructed for debate, never quotations.
// The article slug also gives each position a permanent link.
export const claimCs: Record<string, string> = {
  ...compiled.claimCs,
  'Related question': 'Související otázka',
  'Debate claims': 'Tvrzení v debatě',
  'Browse claims': 'Procházet tvrzení',
  'Find a claim': 'Najít tvrzení',
  'Search claims or names…': 'Hledat tvrzení či jména…',
  'All claims': 'Všechna tvrzení',
  'The strongest case': 'Nejsilnější obhajoba',
  'Where it falls short': 'Co tvrzení nedokládá',
  'A question to press': 'Na co se dál zeptat',
  'Read the full argument': 'Přečíst celý rozbor',
  'Check the evidence': 'Prověřit důkazy',
  'Copy case link': 'Kopírovat odkaz na tvrzení',
  'Case link copied': 'Odkaz na tvrzení zkopírován',
  'Previous claim': 'Předchozí tvrzení',
  'Next claim': 'Další tvrzení',
  'No matching claims.': 'Žádné tvrzení neodpovídá hledání.',
  'Clear filters': 'Zrušit filtry',
  'Claims are paraphrases. Follow each argument to the original sources.':
    'Tvrzení jsou parafráze. U každého rozboru najdete původní prameny.',
  'See the debate guide': 'Otevřít průvodce debatou',
  'Explore claims about socialism and the state': 'Prozkoumat tvrzení o socialismu a státu',
  'Compare two studies': 'Porovnat dvě studie',
  'Who bears the costs of care, forced labor and austerity?':
    'Kdo nese náklady péče, nucené práce a rozpočtových škrtů?',
  'What the evidence shows': 'Co ukazují důkazy',
  'Peer-reviewed studies of historical claims about capitalism':
    'Recenzované studie k historickým tvrzením o kapitalismu',
  'Source and limitations': 'Zdroj a meze důkazu',
}
function tr(en: string, cs: string) {
  claimCs[en] = cs
  return en
}
export const historyGroup = tr('Capitalism in history', 'Dějiny kapitalismu')
export const costGroup = tr('Who pays?', 'Kdo platí?')
export const costTopics = [
  { id: 'care', label: tr('Care work', 'Péče') },
  { id: 'forced-labor', label: tr('Forced labor', 'Nucená práce') },
  { id: 'austerity', label: tr('Austerity', 'Škrty') },
] as const
export type CostTopic = (typeof costTopics)[number]['id']
export const groups = [
  tr('Marx’s theory', 'Marxova teorie'),
  tr('Soviet history', 'Sovětské dějiny'),
  tr('Cuba & China', 'Kuba a Čína'),
  tr('Planning', 'Plánování'),
  tr('State power', 'Státní moc'),
  tr('Work & income', 'Práce a příjmy'),
  historyGroup,
  costGroup,
]

export interface Claim {
  id: string
  group: string
  topic?: CostTopic
  cover: string
  subject: string
  title: string
  defense: string
  question: string
  aliases: string
  record: string
  comparison?: { record: string; guide: string }
  featured: boolean
  reply?: string
}
const source = compiled.claims as Claim[]
export const claims = source.map((c) => ({ ...c }))

// Reuse the reading's lead unless the brief supplies its own reply.
// Keep original editions independent of the live interactive views.
export function claimArticles(readings: Article[]): Article[] {
  const bases = new Map(readings.map((a) => [a.id, a]))
  return source.map((c) => {
    const a = bases.get(c.id)!
    const reply = c.reply ?? a.answer
    return {
      id: 'claim-' + c.id,
      title: c.title,
      topic: a.topic,
      level: a.level,
      kind: 'Argument',
      tags: [c.group, c.subject],
      summary: c.defense,
      answer: c.defense,
      sections: [
        {
          heading: c.comparison ? 'What the evidence shows' : 'Where it falls short',
          paragraphs: [reply],
        },
        { heading: 'A question to press', paragraphs: [c.question] },
        ...(c.comparison
          ? [{ heading: 'Compare two studies', paragraphs: [c.comparison.guide] }]
          : []),
      ],
      sources: /\[\d/.test(reply) ? a.sources : [],
      related: [c.id],
      ...(a.notes ? { notes: a.notes } : {}),
    }
  })
}
export const claimById = new Map(claims.map((c) => [c.id, c]))
export function claimKeywords(c: Claim) {
  const topic = costTopics.find((t) => t.id === c.topic)?.label
  return [
    topic,
    topic && claimCs[topic],
    c.aliases,
    c.title,
    c.group,
    c.subject,
    claimCs[c.title],
    claimCs[c.group],
    claimCs[c.subject],
  ].join(' ')
}

function searchIndex() {
  return new Map(
    claims.map((c) => [
      c,
      normalize(
        [
          claimKeywords(c),
          c.defense,
          claimCs[c.defense],
          c.question,
          claimCs[c.question],
          reviewTerms(c.id),
        ].join(' '),
      ),
    ]),
  )
}
let search = searchIndex()
export function refreshClaimSearch() {
  search = searchIndex()
}
export function filterClaims(group: string, query: string, topic?: CostTopic) {
  const words = tokens(query)
  return claims.filter(
    (c) =>
      (!group || c.group === group) &&
      (!topic || c.topic === topic) &&
      words.every((w) => search.get(c)!.includes(w)),
  )
}
