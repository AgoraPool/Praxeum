// The same associations drive question pages, article links, the catalogue,
// reserved Nostr slugs and the audit. Keep this manifest small for the entrance.
const cases = [
  ['exchange-rates', 'currency-networks', 'coin-sale', 'calculation', 'Allocation.coin_band'],
  ['cantillon', 'money-recipients', 'first-receipt', 'cycle', 'Allocation.timing_reversal'],
  ['speculation', 'storage-prices', 'grain-carry', 'walmart', 'Allocation.carry_threshold'],
  ['resource-depletion', 'scarcity-rents', 'basin-budget', 'pollution', 'Allocation.water_rebound'],
  ['long-horizons', 'patient-investment', 'orchard-sale', 'ownership', 'Allocation.horizon_wedge'],
  [
    'infant-industries',
    'learning-tariffs',
    'learning-cost',
    'cybersyn',
    'Allocation.learning_window',
  ],
  ['monopsony', 'vacancy-wages', 'hiring-cost', 'calculation', 'Bargaining.vacancy_gap'],
  ['unions', 'union-bargaining', 'job-openings', 'consent', 'Bargaining.union_fewer_hires'],
  ['tax-incidence', 'tax-and-pay', 'wage-bargain', 'taxation', 'Bargaining.tax_overshift'],
  [
    'social-security',
    'pension-promises',
    'pension-gap',
    'public-goods',
    'Bargaining.pension_buffer',
  ],
  ['art-funding', 'arts-patronage', 'gallery-gifts', 'ip', 'Bargaining.art_crowding'],
  ['immigration', 'invited-migrants', 'invited-route', 'roads', 'Standing.route_veto'],
  ['punishment', 'victims-remedies', 'award-limit', 'restitution', 'Standing.remedy_threshold'],
  ['fraud', 'misleading-sales', 'repair-invoice', 'courts', 'Standing.invoice_test'],
  ['guns', 'defense-evidence', 'policy-trends', 'evidence', 'Standing.trend_ambiguity'],
  ['animal-rights', 'animal-standing', 'moral-patients', 'nap', 'Standing.standing_separation'],
  ['utility', 'liberty-pareto', 'reading-rights', 'argumentation', 'Standing.liberty_orders'],
] as const
export type CaseId = (typeof cases)[number][2]
export const caseIndex = cases.map(([note, article, id, cover, proof]) => ({
  note,
  article,
  id,
  cover,
  proof,
  module: proof.split('.')[0],
  prefix: proof.slice(0, proof.indexOf('_') + 1),
}))
export const caseIds = caseIndex.map((c) => c.id)
export function caseLink(note: string) {
  const item = caseIndex.find((c) => c.note === note)
  return item ? { simulator: item.id, proof: item.proof } : {}
}
