import type { Evidence } from './archiveType.ts'

export const reformEvidence: Evidence[] = [
  {
    id: 'evidence-cuba-health',
    title: 'Blood pressure control in Cuban family practices',
    kind: 'Paper',
    author: 'Esteban Londoño Agudelo et al.',
    year: '2023',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9840256/',
    locator: 'BMC Primary Care 24, 10. Figure 1 and Table 2, Cárdenas and Santiago, 2012–14.',
    finding:
      'In repeated patient surveys, blood pressure control improved in the group whose providers received workshops alone. The usual care group showed little change.',
    limit:
      'The intervention went to areas with worse initial control. All participants were treated within one health system, so the comparison cannot identify the effect of public ownership.',
    notes: ['historical-comparison', 'service-quality'],
    series: {
      unit: 'Patients with blood pressure under control (%)',
      values: [
        ['Clinician training, before', 48.7],
        ['Clinician training, after', 67.6],
        ['Usual care, before', 62.5],
        ['Usual care, after', 60.5],
      ],
    },
  },
  {
    id: 'evidence-cuba-embargo',
    title: 'Two trade barriers in one Cuban import model',
    kind: 'Paper',
    author: 'United States International Trade Commission',
    year: '2016',
    url: 'https://www.usitc.gov/publications/332/pub4597.pdf',
    locator:
      'USITC publication 4597, chapter 8, tables 8.3 and 8.5. Nine agricultural sectors, 2010–13 baseline.',
    finding:
      'Average US exports to Cuba in the selected sectors were $312.8 million. The model projects $797.1 million after US restrictions are removed and $886.2 million with lower Cuban import barriers too.',
    limit:
      'These are simulated trade flows including tourism effects. Substitution for other suppliers and spending by visitors complicate inference about Cuban household incomes.',
    notes: ['tariffs', 'historical-comparison'],
  },
  {
    id: 'evidence-mao-leap',
    title: 'How grain deliveries could reverse a harvest advantage',
    kind: 'Historical study',
    author: 'Xin Meng, Nancy Qian and Pierre Yared',
    year: '2015',
    url: 'https://ideas.repec.org/a/oup/restud/v82y2015i4p1568-1611..html',
    locator:
      'Review of Economic Studies 82(4), 1568–1611. Abstract on rural mortality and output per person, 1959–61.',
    finding:
      'During the famine, rural areas with higher output per person tended to have higher mortality. The authors connect this reversal to inflexible deliveries based on expected productivity.',
    limit:
      'The comparison does not assign individual deaths to particular decisions. Differences in local enforcement and access to stocks still matter.',
    notes: ['knowledge', 'calculation', 'historical-comparison'],
  },
  {
    id: 'evidence-china-poverty',
    title: 'Farm contracts and early agricultural growth in China',
    kind: 'Paper',
    author: 'Justin Yifu Lin',
    year: '1992',
    url: 'https://ideas.repec.org/a/aea/aecrev/v82y1992i1p34-51.html',
    locator:
      'American Economic Review 82(1), 34–51. Abstract on provincial panel data and agricultural output growth in 1978–84.',
    finding:
      'Lin attributes about half of agricultural output growth in this period to decollectivization. Changes in procurement prices also stimulated output through the use of inputs.',
    limit:
      'This is an estimate for one sector in an early reform period. It cannot divide the subsequent national decline in poverty between markets and government.',
    notes: ['poverty', 'market-socialism'],
  },
]
