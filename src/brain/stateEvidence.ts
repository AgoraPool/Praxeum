import type { Evidence } from './archiveType.ts'

export const stateEvidence: Evidence[] = [
  {
    id: 'evidence-prague-reform',
    title: 'Fixed prices during Šik’s reform',
    kind: 'Historical study',
    author: 'Tomáš Nikodym',
    year: '2013',
    url: 'https://cep.slu.cz/pdfs/cep/2013/01/05.pdf',
    locator: 'Page 47, paragraph ending at footnote 36',
    finding:
      'Nikodym reports that 87% of retail prices and over 94% of wholesale prices remained fixed. Enterprises could choose among several pricing regimes.',
    limit:
      'The shares describe the reach of a rule. They measure neither the value of goods sold at these prices nor the performance of a fully implemented reform.',
    notes: ['market-socialism', 'calculation'],
  },
  {
    id: 'evidence-swedish-funds',
    title: 'What Sweden’s five funds owned',
    kind: 'Historical study',
    author: 'Rikard Westerberg',
    year: '2022',
    url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A3EA6060B9A66F27C32D1CEDC065CC04/S1467222722000234a.pdf/div-class-title-from-marxist-venture-to-venture-capitalists-the-swedish-wage-earner-funds-and-the-market-turn-1983-1994-div.pdf',
    locator: 'Page 1024 and table 2, 31 December 1991',
    finding:
      'Together the funds held 2.6% of Stockholm’s stock exchange value. Engineering accounted for 35% of their listed portfolio against 28% for the exchange.',
    limit:
      'The chart compares portfolio weights. A 35% weight in engineering tells us nothing directly about the funds’ voting share at an engineering firm.',
    notes: ['inequality', 'workers'],
    series: {
      unit: 'Engineering as % of listed holdings',
      values: [
        ['Five funds together', 35],
        ['Stockholm exchange', 28],
      ],
    },
  },
  {
    id: 'evidence-ujamaa-villages',
    title: 'From resettlement to land claims in Tanzania',
    kind: 'Historical study',
    author: 'Elisa Greco',
    year: '2016',
    url: 'https://eprints.whiterose.ac.uk/id/eprint/108064/3/AAM%20Greco%20Village%20Politics.pdf',
    locator:
      'Accepted manuscript, opening chronology and section on collective land claims in Tanga',
    finding:
      'Greco dates the forced phase to 1973–75. By the 1980s village assemblies in Tanga were pursuing claims on plantation land. Her Tanga research included 123 interviews and 50 archival documents.',
    limit:
      'The fieldwork traces institutions over time. It cannot establish the national income effect of relocation or validate every claim made by a village.',
    notes: ['commons', 'restitution'],
  },
  {
    id: 'evidence-merchant-law',
    title: 'Two uses of public force at the Champagne fairs',
    kind: 'Historical study',
    author: 'Jeremy Edwards and Sheilagh Ogilvie',
    year: '2012',
    url: 'https://sheilaghogilvie.com/wp-content/uploads/publications/Edwards-Ogilvie-2012-Champagne-Fairs.pdf',
    locator: 'Pages 133–134 on wardens and p. 139 on Lagny, 2 January 1297',
    finding:
      'By the 1260s fair wardens could fine and imprison. In 1297 French royal officials seized Flemish goods. Some merchants then faced exclusion for debts they could no longer pay.',
    limit:
      'These were different authorities at different dates. The documents rule out a purely private history of the fairs. They cannot establish that a monopoly was indispensable.',
    notes: ['courts', 'arbitration-blacklist'],
  },
  {
    id: 'evidence-real-socialism',
    title: 'Two classes of property under Stalin',
    kind: 'Historical study',
    author: 'Yoram Gorlizki',
    year: '2016',
    url: 'https://pure.manchester.ac.uk/ws/files/25976103/POST-PEER-REVIEW-NON-PUBLISHERS.PDF',
    locator:
      'Accepted manuscript, p. 21, note 75. January 1946–June 1947 versus July 1947–December 1952.',
    finding:
      'After the decrees of 4 June 1947 the average sentence for theft of socialist property rose from 3.2 to 8.7 years. For personal property it rose from 1.3 to 6.2 years.',
    limit:
      'These are average sentences imposed. Changes in prosecutions can change which cases enter the average. The figures do not measure time served or worker control.',
    notes: ['historical-comparison', 'workers'],
    series: {
      unit: 'Average sentence in years',
      values: [
        ['Socialist property, before', 3.2],
        ['Socialist property, after', 8.7],
        ['Personal property, before', 1.3],
        ['Personal property, after', 6.2],
      ],
    },
  },
]
