import type { Evidence } from './archiveType.ts'

export const extractionEvidence: Evidence[] = [
  {
    id: 'review-marx-history',
    title: 'Did a bad harvest put more land on the market?',
    kind: 'Paper',
    author: 'Klaus Deininger, Songqing Jin and Hari K. Nagarajan',
    year: '2009',
    url: 'https://ideas.repec.org/a/eee/wdevel/v37y2009i2p410-421.html',
    locator: 'World Development 37(2), 2009, pp. 410–421, abstract.',
    finding:
      'India’s land market became more active during rainfall shocks, especially where banks were absent. Many buyers had previously been landless.',
    limit:
      'Bank locations may reflect local prosperity. Transactions include more than foreclosures.',
    notes: ['exclusion', 'ownership', 'commons'],
  },
  {
    id: 'reply-marx-history',
    title: 'Did secure rights pay for more equipment?',
    kind: 'Paper',
    author: 'Michael R. Carter and Pedro Olinto',
    year: '2003',
    url: 'https://ideas.repec.org/a/oup/ajagec/v85y2003i1p173-186.html',
    locator: 'American Journal of Agricultural Economics 85(1), 2003, pp. 173–186, abstract.',
    finding:
      'Paraguayan producers facing credit constraints increased demand for investments tied to land while cutting demand for movable capital.',
    limit: 'This investment comparison cannot measure land lost to lenders during a drought.',
    notes: ['exclusion', 'ownership', 'commons'],
  },
  {
    id: 'review-atlantic-slavery',
    title: 'Could machinery make a different cotton more valuable?',
    kind: 'Paper',
    author: 'W. Walker Hanlon',
    year: '2015',
    url: 'https://ideas.repec.org/a/wly/emetrp/v83y2015ip67-100.html',
    locator: 'Econometrica 83(1), 2015, pp. 67–100, abstract.',
    finding:
      'British innovations helped mills use Indian cotton during the US Civil War. Its price relative to American cotton recovered despite greater relative supply.',
    limit:
      'The response of mature mills cannot establish how fast the first generation of spinners could have switched.',
    notes: ['historical-comparison', 'restitution', 'exploitation'],
  },
  {
    id: 'reply-atlantic-slavery',
    title: 'Did cotton towns catch up?',
    kind: 'Paper',
    author: 'W. Walker Hanlon',
    year: '2017',
    url: 'https://ideas.repec.org/a/tpr/restat/v99y2017i1p67-79.html',
    locator: 'Review of Economics and Statistics 99(1), 2017, pp. 67–79, abstract.',
    finding:
      'The US Civil War temporarily slowed population growth in English cotton towns relative to other towns. The gap in population levels persisted.',
    limit:
      'A worker moving elsewhere can reduce a town’s population without reducing national production by the same proportion.',
    notes: ['historical-comparison', 'restitution', 'exploitation'],
  },
  {
    id: 'review-congo-concessions',
    title: 'Does a more valuable mine attract fighting?',
    kind: 'Paper',
    author: 'Nicolas Berman, Mathieu Couttenier, Dominic Rohner and Mathias Thoenig',
    year: '2017',
    url: 'https://ideas.repec.org/a/aea/aecrev/v107y2017i6p1564-1610.html',
    locator: 'American Economic Review 107(6), 2017, pp. 1564–1610, abstract.',
    finding:
      'Matching extraction of fourteen minerals to conflict events across Africa, the authors find that higher world prices increased conflict near the relevant mines in 1997–2010.',
    limit:
      'A local price incentive cannot tell us whether any specific importer instructed guards to use force.',
    notes: ['warlords', 'protection-cartel', 'historical-comparison'],
  },
  {
    id: 'reply-congo-concessions',
    title: 'What happens when buyers pull back?',
    kind: 'Paper',
    author: 'Dominic P. Parker and Bryan Vadheim',
    year: '2017',
    url: 'https://ideas.repec.org/a/ucp/jaerec/doi10.1086-689865.html',
    locator:
      'Journal of the Association of Environmental and Resource Economists 4(1), 2017, pp. 1–49, abstract.',
    finding:
      'Using the locations of violent events, Parker and Vadheim find more looting of civilians and a shift in militia battles toward gold districts in eastern Congo after the 2010 US rules.',
    limit:
      'A reporting rule that discourages purchases differs from protecting witnesses while keeping lawful trade open. Neither intervention was tested at Abir.',
    notes: ['warlords', 'protection-cartel', 'historical-comparison'],
  },
  {
    id: 'review-hut-tax',
    title: 'How far apart are peak and low food prices?',
    kind: 'Paper',
    author: 'Christopher L. Gilbert, Luc Christiaensen and Jonathan Kaminski',
    year: '2017',
    url: 'https://ideas.repec.org/a/eee/jfpoli/v67y2017icp119-132.html',
    locator: 'Food Policy 67, 2017, pp. 119–132, abstract.',
    finding:
      'Across 193 African markets the authors estimate average seasonal gaps of 33% for maize and 16.5% for rice. Some common methods overstate the gaps.',
    limit: 'The comparison identifies neither a tax deadline nor a trader’s net profit.',
    notes: ['work-or-starve', 'tax-incidence', 'taxation'],
  },
  {
    id: 'reply-hut-tax',
    title: 'Did a better bag let farmers wait?',
    kind: 'Paper',
    author: 'Betelhem M. Negede, Hugo De Groote, Bart Minten and Maarten Voors',
    year: '2024',
    url: 'https://ideas.repec.org/a/bla/jageco/v75y2024i1p137-152.html',
    locator: 'Journal of Agricultural Economics 75(1), 2024, pp. 137–152, abstract.',
    finding:
      'In western Ethiopia the experiment extended storage of maize intended for sale by about two weeks. Researchers found no measurable welfare gains.',
    limit:
      'Farmers already had ways to control insects. A storage experiment leaves the effect of an urgent cash bill unresolved.',
    notes: ['work-or-starve', 'tax-incidence', 'taxation'],
  },
  {
    id: 'review-java-sugar',
    title: 'Do firms gain from nearby specialists?',
    kind: 'Paper',
    author: 'Wahyu Widodo, Ruhul Salim and Harry Bloch',
    year: '2014',
    url: 'https://ideas.repec.org/a/bla/ecorec/v90y2014ip41-58.html',
    locator: 'Economic Record 90(S1), 2014, pp. 41–58, abstract.',
    finding:
      'A study of Indonesian manufacturers links local specialization to faster productivity growth. The association with competition varies across industries.',
    limit:
      'Firms choose where to operate. Modern productivity patterns cannot establish what nineteenth-century growers gained.',
    notes: ['historical-comparison', 'welfare-comparisons', 'exploitation'],
  },
  {
    id: 'reply-java-sugar',
    title: 'Did a regional industrial gain survive a national comparison?',
    kind: 'Paper',
    author: 'Patrick Kline and Enrico Moretti',
    year: '2014',
    url: 'https://ideas.repec.org/a/oup/qjecon/v129y2014i1p275-331.html',
    locator: 'Quarterly Journal of Economics 129(1), 2014, pp. 275–331, abstract.',
    finding:
      'In the Tennessee Valley study, direct investment raised modeled national manufacturing productivity. Clustering gains in the valley were offset by losses elsewhere.',
    limit:
      'The separation of effects relies on a model of US regions. It supplies no estimate for Java.',
    notes: ['historical-comparison', 'welfare-comparisons', 'exploitation'],
  },
  {
    id: 'review-andean-mita',
    title: 'Could a conscript work for his own account?',
    kind: 'Paper',
    author: 'Rossana Barragán Romano',
    year: '2016',
    url: 'https://doi.org/10.1017/s0020859016000511',
    locator: 'International Review of Social History 61(S24), 2016, pp. 99, 109 and 114.',
    finding:
      'Some miners combined compulsory work, paid shifts and independent extraction. Small mill operators accounted for 16% of the value of silver sales recorded by the San Carlos Bank in 1762.',
    limit:
      'The bank recorded sellers. It did not divide net income among miners and their families.',
    notes: ['exploitation', 'historical-comparison', 'restitution'],
  },
  {
    id: 'reply-andean-mita',
    title: 'What drew workers to a mine without the Potosí draft?',
    kind: 'Paper',
    author: 'Raquel Gil Montero',
    year: '2011',
    url: 'https://doi.org/10.1017/s0020859011000472',
    locator: 'International Review of Social History 56(S19), 2011, pp. 310–312 and 316.',
    finding:
      'Royal inspections show that migrants to San Antonio del Nuevo Mundo earned money for food, clothes and obligations including tribute.',
    limit:
      'Migrants’ testimony reveals pressure outside the mine. Differences between settlements limit direct wage comparisons.',
    notes: ['exploitation', 'historical-comparison', 'restitution'],
  },
  {
    id: 'review-convict-leasing',
    title: 'Who wanted Georgia’s prisoners leased out?',
    kind: 'Paper',
    author: 'Susanne Schwarz',
    year: '2023',
    url: 'https://doi.org/10.1017/s0898588x22000281',
    locator:
      'Studies in American Political Development 37(2), 2023, pp. 181–182 and conclusion.',
    finding:
      'Schwarz uses Georgia archives to trace early bipartisan support for a cheaper alternative to overcrowded prisons. Later profits helped entrench leasing.',
    limit:
      'The political history of leasing cannot tell us how often planters paid fines to keep workers out of jail.',
    notes: ['punishment', 'exploitation', 'workers'],
  },
  {
    id: 'reply-convict-leasing',
    title: 'When was a broken employment contract prosecuted?',
    kind: 'Paper',
    author: 'Suresh Naidu and Noam Yuchtman',
    year: '2013',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.103.1.107',
    locator: 'American Economic Review 103(1), 2013, pp. 107–144, abstract.',
    finding:
      'In British textile, iron and coal districts, rising labor demand increased prosecutions. After repeal, wages rose relatively more where prosecutions had been frequent.',
    limit:
      'British labor law illustrates restrictions on quitting. It gives no count of Alabama surety agreements or Georgia fine payments.',
    notes: ['punishment', 'exploitation', 'workers'],
  },
]
