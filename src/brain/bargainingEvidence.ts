import type { Evidence } from './archiveType.ts'

export const bargainingEvidence: Evidence[] = [
  {
    id: 'review-safety-net',
    title: 'Do corporate gifts follow political interests?',
    kind: 'Paper',
    author: 'Marianne Bertrand, Matilde Bombardini, Raymond Fisman and Francesco Trebbi',
    year: '2020',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20180615',
    notes: ['charity', 'inequality'],
    locator:
      'American Economic Review 110(7), 2020, pp. 2065–2102. Published abstract on US corporate giving and political influence.',
    finding:
      'Evidence from foundations associated with large companies suggests a political motive for some gifts. The authors estimate that 6.3% of corporate giving may reflect such motives.',
    limit:
      'Strategic choice of a recipient organization leaves open how it treats individuals. This estimate cannot tell us whether a striker lost food aid.',
  },
  {
    id: 'reply-safety-net',
    title: 'Could strikers find help beyond the coalfield?',
    kind: 'Paper',
    author: 'Diarmaid Kelliher',
    year: '2014',
    url: 'https://eprints.gla.ac.uk/155165/',
    notes: ['charity', 'unions'],
    locator:
      'History Workshop Journal 77(1), 2014, pp. 240–262. Accepted manuscript, p. 2, The Practice of Solidarity and note x.',
    finding:
      'The London group Lesbians and Gays Support the Miners collected around £20,000. Its members estimated that they met a quarter of the Dulais community’s bills during the 1984–85 dispute.',
    limit:
      'The organizers supplied that fraction. The history of a particularly successful alliance leaves open who went without help in other towns.',
  },
  {
    id: 'review-factory-childhood',
    title: 'Which adults could replace a child at work?',
    kind: 'Paper',
    author: 'Charles Diamond and Tammy Fayed',
    year: '1998',
    url: 'https://ideas.repec.org/a/taf/jdevst/v34y1998i3p62-70.html',
    notes: ['factory-wages', 'neglect'],
    locator:
      'Journal of Development Studies 34(3), 1998, pp. 62–70. Abstract on substitution and complementarity in Egyptian production.',
    finding:
      'The authors fitted a production function to Egyptian data. Their estimates suggest women’s work could substitute for children’s while men’s work complemented it.',
    limit:
      'Simulations gave inconclusive results for adult employment under a ban. They provide no estimate of the wage a particular parent would earn after an inspection.',
  },
  {
    id: 'reply-factory-childhood',
    title: 'What happened to siblings after India’s restrictions?',
    kind: 'Paper',
    author: 'Prashant Bharadwaj, Leah K. Lakdawala and Nicholas Li',
    year: '2020',
    url: 'https://ideas.repec.org/a/oup/jeurec/v18y2020i3p1158-1195..html',
    notes: ['neglect', 'school-choice', 'factory-wages'],
    locator:
      'Journal of the European Economic Association 18(3), 2020, pp. 1158–1195. Published abstract on employment surveys around the 1986 law.',
    finding:
      'Comparisons by siblings’ eligibility suggest a relative rise in child work, especially in poorer households. Children’s pay fell relative to adult pay.',
    limit:
      'Changes in a wage ratio cannot establish whether adults earned enough to support the family. The law targeted selected activities, leaving room for work to shift elsewhere.',
  },
  {
    id: 'review-care-penalty',
    title: 'How far did income fall when spouses separated?',
    kind: 'Paper',
    author: 'Thomas Leopold',
    year: '2018',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5992251/',
    notes: ['discrimination', 'work-or-starve'],
    locator:
      'Demography 55(3), 2018, pp. 769–797. Figures 1a and 1b, West German panel, income adjusted for household size and poverty risk.',
    finding:
      'Relative to three to five years before separation, adjusted household income in the separation year fell roughly 40% for women and rose about 5% for men. Women’s poverty risk remained above 25% several years later.',
    limit:
      'The sample includes marriages without children. The estimates capture many simultaneous changes in income and living arrangements, so the loss attributable to caregiving remains unknown.',
  },
  {
    id: 'reply-care-penalty',
    title: 'Does half the pension cover a career interruption?',
    kind: 'Paper',
    author: 'Gaëlle Aeby, Michelle Cottier, Eric D. Widmer and Bindu Sahdeva',
    year: '2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11996061/',
    notes: ['discrimination', 'exploitation', 'social-security'],
    locator:
      'Journal of Social Welfare and Family Law 46(4), 2024, pp. 513–533. Figure 1 and the scenario on division of pension assets.',
    finding:
      'In a Swiss survey, 43% and 28% chose two different reasons for dividing the pension equally. Another 24% favored a two-thirds share for the mother in view of her interrupted career and future care duties.',
    limit:
      'The lawyers assessed a hypothetical family with some financial room. Their answers cannot predict a court award or the effects of changing the law.',
  },
  {
    id: 'review-austerity-inequality',
    title: 'Can an extra search period lead to a better employer?',
    kind: 'Paper',
    author: 'Arash Nekoei and Andrea Weber',
    year: '2017',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20150528',
    notes: ['workers', 'inequality', 'unemployment-insurance'],
    locator:
      'American Economic Review 107(2), 2017, pp. 527–561. Published abstract on the age threshold for Austrian unemployment insurance.',
    finding:
      'Workers qualifying for longer benefits near the Austrian threshold earned more on reemployment. The authors link the gain to finding better firms and avoiding some of the wage loss after unemployment.',
    limit:
      'The design depends on other influences varying smoothly with age at the cutoff. Higher wages leave the number of guaranteed shifts and the benefit to owners unsettled.',
  },
  {
    id: 'reply-austerity-inequality',
    title: 'What happens to offers during a longer search?',
    kind: 'Paper',
    author: 'Johannes F. Schmieder, Till von Wachter and Stefan Bender',
    year: '2016',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20141566',
    notes: ['workers', 'unemployment-insurance'],
    locator:
      'American Economic Review 106(3), 2016, pp. 739–777. Published abstract on age discontinuities in German unemployment insurance.',
    finding:
      'Using sharp age cutoffs, the authors estimated lower wages on reemployment after benefit extensions. They attributed most of the decline to the effect of spending longer without work on wage offers.',
    limit:
      'Separating the offers received from the minimum pay workers accept requires assumptions about wage setting. German extensions cannot establish what British benefit cuts did to the same worker’s prospects.',
  },
]
