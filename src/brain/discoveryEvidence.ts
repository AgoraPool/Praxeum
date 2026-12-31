import type { Evidence } from './archiveType.ts'

export const discoveryEvidence: Evidence[] = [
  {
    id: 'ambiguity-lotteries',
    title: 'Would you rather know the odds?',
    kind: 'Paper',
    author: 'Yoram Halevy',
    year: '2007',
    url: 'https://ideas.repec.org/a/ecm/emetrp/v75y2007i2p503-536.html',
    locator:
      'Halevy’s extension of the Ellsberg experiment. Econometrica 75(2), pp. 503–536, abstract on choices involving two successive lotteries.',
    finding:
      'Participants faced unknown odds and also lotteries with known probabilities in two stages. How they treated unknown odds was closely associated with whether they treated the two stages like a single draw with the same overall odds. One group treated the stages as equivalent to a single draw and was neutral toward ambiguity.',
    limit:
      'The association leaves several explanations for a choice between urns. A laboratory preference alone cannot tell an entrepreneur which probability to assign to an unfamiliar political event.',
    notes: ['uncertainty', 'rationality', 'math-models'],
  },
  {
    id: 'dutch-grant-cutoff',
    title: 'Does an early grant change who applies again?',
    kind: 'Statistics',
    author: 'Thijs Bol, Mathijs de Vaan and Arnout van de Rijt',
    year: '2018',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5948972/',
    locator:
      'Dutch Veni and Vidi competitions. Proceedings of the National Academy of Sciences 115(19), pp. 4887–4890, figure 1, right panel.',
    finding:
      'The authors compared young researchers ranked just above and below the early funding cutoff. The share applying in the later competition differed by 19 percentage points. Part of the subsequent difference in awards arose before reviewers saw the next proposals.',
    limit:
      'These are application rates among the original contenders. The comparison depends on near ties representing similar applicants. It says little about applicants far from the cutoff or whether a particular rejection was deserved.',
    notes: ['research-grants', 'inequality', 'expectations'],
    series: {
      unit: 'Applied for the midcareer grant (%)',
      values: [
        ['Just below the early cutoff', 40],
        ['Just above the early cutoff', 59],
      ],
    },
  },
]
