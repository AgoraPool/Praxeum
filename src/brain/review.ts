import { reviews, reviewCs, type Review } from './reviewData.ts'
import { evidence } from './data.ts'

export const reviewById = new Map(reviews.map((r) => [r.id, r]))
export const priority = (r: Review) => r.gap + r.evidence
const evidenceById = new Map(evidence.map((e) => [e.id, e]))
export function reviewRecords(r: Review) {
  return ['review-' + r.id, 'reply-' + r.id].map((id) => evidenceById.get(id)!)
}
export const rankedReviews = [...reviews].sort((a, b) => priority(b) - priority(a))
// Preserve shared links and the original audit scores across all three research rounds.
export const latestReview = {
  id: 'follow-up',
  label: 'Latest research',
  includes: (r: Review) => priority(r) < 3,
}
export const reviewModes = [
  { id: 'review', label: 'All objections', includes: (_r: Review) => true },
  latestReview,
  { id: 'next', label: 'Second round', includes: (r: Review) => priority(r) === 3 },
  { id: 'expanded', label: 'First round', includes: (r: Review) => priority(r) === 4 },
]
export type ReviewMode = (typeof reviewModes)[number]
export const impactLabels = ['Further application', 'Important qualification', 'Rival explanation']
export const supportLabels = ['Direct test', 'Indirect evidence', 'No relevant test']
export const rubric = [
  'The audit scores each earlier reading against one specific objection. The first score measures how much the objection could change the conclusion. The second measures the gap in the evidence.',
  'We revised 16 readings that scored four, then 13 that scored three and finally 27 that scored two or less. A higher score meant the original answer needed more work. It tells you nothing about which side is right.',
  'These are reconstructions of arguments. Some findings come from journal abstracts or earlier manuscripts. Open each source to see its scope.',
]

export const reviewLabels: Record<string, string> = {
  Counterarguments: 'Protiargumenty',
  'All objections': 'Všechny námitky',
  'New evidence': 'Nové důkazy',
  'Latest research': 'Nové rozbory',
  'First round': 'První kolo',
  'Jump to the new section': 'Přejít k nové části',
  'Second round': 'Druhé kolo',
  'Debate guide': 'Průvodce debatou',
  'The objection': 'Námitka',
  'What the earlier reading missed': 'Co v původním rozboru chybělo',
  'What the earlier reading covered': 'Co už původní rozbor pokrýval',
  'Revised answer': 'Upravená odpověď',
  'What would help decide?': 'Co by pomohlo rozhodnout?',
  'How we chose the cases': 'Jak jsme vybírali případy',
  'Impact on the argument': 'Dopad na argument',
  'Gap in the evidence': 'Mezera v důkazech',
  'Further application': 'Další použití',
  'Important qualification': 'Důležitá výhrada',
  'Rival explanation': 'Konkurenční vysvětlení',
  'Direct test': 'Přímé ověření',
  'Indirect evidence': 'Nepřímé důkazy',
  'No relevant test': 'Chybí relevantní ověření',
  'All 56 answers have been revised. Scores show gaps in the original readings.':
    'Rozšířili jsme všech 56 odpovědí. Skóre označuje mezery v původních rozborech.',
  [rubric[0]]:
    'Každý původní rozbor hodnotíme vzhledem k jedné konkrétní námitce. První skóre měří, nakolik by mohla změnit závěr. Druhé měří mezeru v důkazech.',
  [rubric[1]]:
    'Rozšířili jsme nejprve 16 rozborů se čtyřmi body, poté 13 se třemi a nakonec 27 se dvěma či méně body. Vyšší skóre znamenalo, že původní odpověď potřebovala více práce. Neříká, která strana má pravdu.',
  [rubric[2]]:
    'Argumenty formulujeme vlastními slovy. Některá zjištění vycházejí z abstraktů článků nebo dřívějších rukopisů. Rozsah každého zdroje najdete v jeho záznamu.',
}

export function reviewTerms(id: string) {
  const r = reviewById.get(id)
  return r
    ? [r.title, r.objection, r.diagnosis, r.test, r.reply]
        .flatMap((s) => [s, reviewCs[s]])
        .concat(reviewRecords(r).map((e) => e.author))
        .join(' ')
    : ''
}
