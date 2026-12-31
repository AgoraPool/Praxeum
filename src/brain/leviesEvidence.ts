import type { Evidence } from './archiveType.ts'

export const leviesEvidence: Evidence[] = [
  {
    id: 'evidence-hut-tax',
    title: 'Did colonial officials steer people toward particular jobs?',
    kind: 'Historical study',
    author: 'Peter Chaula and Hezron Kangalawe',
    year: '2024',
    url: 'https://www.scienceopen.com/document_file/f57acf8b-5901-45d5-822f-4baa06de5f2e/ScienceOpen/RA+-+Chaula_Kangalawe+2024+I2.pdf',
    locator: 'Zamani 1(2), 2024, pp. 268 and 282, notes 47 and 107.',
    finding:
      'In 1939 a provincial commissioner refused to cut a head tax from ten shillings to eight and recommended farm work in Uwemba. Earlier district records describe people moving to pay a lower rate.',
    limit:
      'The correspondence shows official pressure. It gives no count of workers who accepted a job solely to pay the tax.',
    notes: ['work-or-starve', 'taxation', 'exploitation', 'tax-incidence'],
  },
  {
    id: 'contrast-hut-tax',
    title: 'Could a family pay by expanding its own farm?',
    kind: 'Historical study',
    author: 'John Lonsdale and Bruce Berman',
    year: '1979',
    url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/0CDD1A5175A8455539DE02093930B0B7/S0021853700017503a.pdf/div-class-title-coping-with-the-contradictions-the-development-of-the-colonial-state-in-kenya-1895-1914-div.pdf',
    locator: 'Journal of African History 20(4), 1979, pp. 497 and 501–502.',
    finding:
      'Using early Kenyan administrative and labor commission evidence, Lonsdale and Berman trace both sales from household farms and wage work. Land, livestock and access to buyers shaped the response.',
    limit:
      'The records distinguish several ways to raise money without identifying how many workers would have sought wages in the absence of the tax.',
    notes: ['work-or-starve', 'taxation', 'historical-comparison'],
  },
  {
    id: 'evidence-labor-tax',
    title: 'How much revenue did forced work conceal?',
    kind: 'Historical study',
    author: 'Marlous van Waijenburg',
    year: '2018',
    url: 'https://doi.org/10.1017/S0022050718000049',
    locator: 'Journal of Economic History 78(1), 2018, pp. 40–80, abstract on corvée estimates.',
    finding:
      'Van Waijenburg estimates a lower bound on the resources supplied in labor across French Africa. In most places these contributions were the largest component of early colonial budgets.',
    limit:
      'Imputed revenue measures what the administration obtained. A household’s loss depends on the season, travel and work it had to abandon.',
    notes: ['tax-incidence', 'taxation', 'tax-capacity', 'roads'],
  },
  {
    id: 'contrast-labor-tax',
    title: 'Did districts that received early investment keep an advantage?',
    kind: 'Paper',
    author: 'Elise Huillery',
    year: '2009',
    url: 'https://www.aeaweb.org/articles?id=10.1257/app.1.2.176',
    locator: 'American Economic Journal: Applied Economics 1(2), 2009, pp. 176–215, abstract.',
    finding:
      'Spatial comparisons in French West Africa link early investments to lasting gains in corresponding sectors. Continued investment in already favored places explains part of that persistence.',
    limit:
      'The comparison concerns the location of spending. It does not compare the same project built by paid workers and by conscripts.',
    notes: ['tax-incidence', 'public-goods', 'tax-capacity'],
  },
  {
    id: 'evidence-java-sugar',
    title: 'How did compulsory cultivation affect death rates?',
    kind: 'Historical study',
    author: 'Pim de Zwart, Daniel Gallardo-Albarrán and Auke Rijpma',
    year: '2022',
    url: 'https://doi.org/10.1017/S0022050721000577',
    locator: 'Journal of Economic History 82(1), 2022, pp. 211–249, Tables 5–6 and p. 245.',
    finding:
      'Using Amsterdam crop prices to predict labor demands, the authors estimate that keeping 1830s and 1840s pressure would have raised crude death rates by about 10–30 percent in the late 1870s.',
    limit:
      'The comparison covers several crops. For a causal reading, price shocks must affect mortality only through the demands on workers.',
    notes: ['historical-comparison', 'exploitation', 'welfare-comparisons', 'ownership'],
  },
  {
    id: 'contrast-java-sugar',
    title: 'What remained near the old sugar factories?',
    kind: 'Paper',
    author: 'Melissa Dell and Benjamin A. Olken',
    year: '2020',
    url: 'https://ideas.repec.org/a/oup/restud/v87y2020i1p164-203..html',
    locator:
      'Review of Economic Studies 87(1), 2020, pp. 164–203, abstract on factory sites and village boundaries.',
    finding:
      'Actual factory areas later had more industry and wealth than similar potential sites. Across supply boundaries, villages obliged to grow cane had more village land, more schools and higher educational attainment.',
    limit:
      'A local advantage today cannot establish a net gain for the original workers or the necessity of coerced supply.',
    notes: ['historical-comparison', 'welfare-comparisons', 'long-horizons'],
  },
]
