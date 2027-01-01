import { reviews, reviewCs, type Review } from './reviewData.ts'

export const reviewById = new Map(reviews.map((r) => [r.id, r]))
export const priority = (r: Review) => r.gap + r.evidence
export function reviewRecords(r: Review, c: { record: string; comparison?: { record: string } }) {
  if (r.reply) return ['review-' + r.id, 'reply-' + r.id]
  return c.comparison ? [c.record, c.comparison.record] : [c.record]
}
export const rankedReviews = [...reviews].sort((a, b) => priority(b) - priority(a))
export const reviewModes = [
  { id: 'review', label: 'All objections', includes: (_r: Review) => true },
  { id: 'expanded', label: 'New evidence', includes: (r: Review) => !!r.reply },
  { id: 'next', label: 'Next to investigate', includes: (r: Review) => priority(r) === 3 },
  { id: 'follow-up', label: 'Further questions', includes: (r: Review) => priority(r) < 3 },
]
export type ReviewMode = (typeof reviewModes)[number]
export const impactLabels = ['Further application', 'Important qualification', 'Rival explanation']
export const supportLabels = ['Direct test', 'Indirect evidence', 'No relevant test']
export const rubric = [
  'The audit scores each earlier reading against one specific objection. The first score measures how much the objection could change the conclusion. The second measures the gap in the evidence.',
  'We added the two scores and expanded every case that scored four. Cases scoring three come next. This editorial ranking measures how well we covered the objection. It leaves the merits of each position open.',
  'These are reconstructions of arguments. Some findings come from journal abstracts or earlier manuscripts. Open each source to see its scope.',
]

export const reviewLabels: Record<string, string> = {
  Counterarguments: 'Protiargumenty',
  'All objections': 'Všechny námitky',
  'New evidence': 'Nové důkazy',
  'Next to investigate': 'K dalšímu výzkumu',
  'Further questions': 'Další otázky',
  'Debate guide': 'Průvodce debatou',
  'The objection': 'Námitka',
  'What the earlier reading missed': 'Co v původním rozboru chybělo',
  'What the earlier reading covered': 'Co už původní rozbor pokrýval',
  'Revised answer': 'Upravená odpověď',
  'What would help decide?': 'Co by pomohlo rozhodnout?',
  'Earlier evidence': 'Dosavadní důkazy',
  'How we chose the cases': 'Jak jsme vybírali případy',
  'Impact on the argument': 'Dopad na argument',
  'Gap in the evidence': 'Mezera v důkazech',
  'Further application': 'Další použití',
  'Important qualification': 'Důležitá výhrada',
  'Rival explanation': 'Konkurenční vysvětlení',
  'Direct test': 'Přímé ověření',
  'Indirect evidence': 'Nepřímé důkazy',
  'No relevant test': 'Chybí relevantní ověření',
  'What could change the answer? Explore the questions in order of research priority.':
    'Co by mohlo změnit odpověď? Projděte si otázky podle priority výzkumu.',
  [rubric[0]]:
    'Každý původní rozbor hodnotíme vzhledem k jedné konkrétní námitce. První skóre měří, nakolik by mohla změnit závěr. Druhé měří mezeru v důkazech.',
  [rubric[1]]:
    'Součet obou skóre určuje pořadí četby. Rozšířili jsme všechny případy se čtyřmi body. Tři body označují další priority výzkumu. Skóre vyjadřuje redakční úsudek o pokrytí otázky, nikoli míru jistoty o správnosti některého stanoviska.',
  [rubric[2]]:
    'Argumenty formulujeme vlastními slovy. Některá zjištění vycházejí z abstraktů článků nebo dřívějších rukopisů. Rozsah každého zdroje najdete v jeho záznamu.',
}

export function reviewTerms(id: string) {
  const r = reviewById.get(id)
  return r
    ? [r.title, r.objection, r.diagnosis, r.test, r.reply ?? '']
        .flatMap((s) => [s, reviewCs[s]])
        .join(' ')
    : ''
}
