import { reviews, reviewCs, type Review } from './reviewData.ts'
import { evidence } from './data.ts'
import { fullTexts, reviewIntro } from './fullText.ts'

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
  label: 'Third round',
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
  'The earlier source notes identify any use of abstracts. We then checked one full journal article or accepted manuscript for each objection. Some revisit an earlier source. Each verdict concerns the specific question above it.',
  'A direct test examines the disputed mechanism in the relevant setting. A partial test checks one link in the argument. An analogy transfers a result from another setting or a model. Even a direct test may leave causation unresolved.',
]

export const reviewLabels: Record<string, string> = {
  Counterarguments: 'Protiargumenty',
  'All objections': 'Všechny námitky',
  'New evidence': 'Nové důkazy',
  'Third round': 'Třetí kolo',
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
  [reviewIntro]:
    'Ke každé z 56 debat si můžete přečíst celou studii. Skóre se vztahuje k původním rozborům.',
  'Partial test': 'Dílčí ověření',
  Analogy: 'Analogie',
  'All study types': 'Všechny typy ověření',
  'Relevance to the objection': 'Vztah k námitce',
  'Abstract cited earlier': 'Dříve citován abstrakt',
  'Abstract cited earlier, full text checked here': 'Dříve citován abstrakt, nyní ověřen plný text',
  'Published article': 'Publikovaný článek',
  'Accepted manuscript': 'Přijatý rukopis',
  'Full study': 'Celá studie',
  'Check the comparison': 'Prověřit srovnání',
  'What the study measured': 'Co studie zkoumala',
  'What remains open': 'Co zůstává otevřené',
  'Read this passage in context': 'Přečíst si pasáž v souvislostech',
  [rubric[0]]:
    'Každý původní rozbor hodnotíme vzhledem k jedné konkrétní námitce. První skóre měří, nakolik by mohla změnit závěr. Druhé měří mezeru v důkazech.',
  [rubric[1]]:
    'Rozšířili jsme nejprve 16 rozborů se čtyřmi body, poté 13 se třemi a nakonec 27 se dvěma či méně body. Vyšší skóre znamenalo, že původní odpověď potřebovala více práce. Neříká, která strana má pravdu.',
  [rubric[2]]:
    'Původní poznámky ke zdrojům uvádějí použití abstraktů. Ke každé námitce jsme pak prověřili jeden celý odborný článek nebo přijatý rukopis. V některých případech se vracíme k dříve citované práci. Každý závěr se týká konkrétní otázky uvedené nad ním.',
  [rubric[3]]:
    'Přímé ověření zkoumá sporný mechanismus v daném prostředí. Dílčí ověření se týká jednoho článku argumentu. Analogie přenáší výsledek z jiného prostředí nebo modelu. I při přímém ověření může příčina zůstat nejasná.',
}

export function reviewTerms(id: string) {
  const r = reviewById.get(id)
  const s = fullTexts[id]
  return r
    ? [r.title, r.objection, r.diagnosis, r.test, r.reply]
        .flatMap((s) => [s, reviewCs[s]])
        .concat(reviewRecords(r).map((e) => e.author))
        .concat(s.author, s.title, s.doi, s.journal, s.heading, s.verdict)
        .join(' ')
    : ''
}
