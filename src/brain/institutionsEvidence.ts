import type { Evidence } from './archiveType.ts'

export const institutionsEvidence: Evidence[] = [
  {
    id: 'review-lange-prices',
    title: 'Can a budget work without cash?',
    kind: 'Paper',
    author: 'Eric Budish, Gérard P. Cachon, Judd B. Kessler and Abraham Othman',
    year: '2017',
    url: 'https://doi.org/10.1287/opre.2016.1544',
    locator: 'Published abstract, two semesters at Wharton',
    finding:
      'The school assigned bundles of courses using artificial budgets and approximate clearing prices. The authors report improvements in satisfaction and perceived fairness.',
    limit:
      'The school supplied a menu of courses. This trial leaves the financing and choice of new capacity open.',
    notes: ['market-socialism', 'calculation'],
  },
  {
    id: 'reply-lange-prices',
    title: 'Who risks winning only half a kit?',
    kind: 'Paper',
    author: 'Anthony M. Kwasnica, John O. Ledyard, David Porter and Christine DeMartini',
    year: '2005',
    url: 'https://doi.org/10.1287/mnsc.1040.0334',
    locator: 'Journal abstract and Caltech working paper 1054, §7',
    finding:
      'The RAD auction let participants bid on combinations. The laboratory comparison found higher efficiency and faster clearing than the simultaneous multiple-round design.',
    limit:
      'The rules differed in several respects. The experiment cannot isolate the effect of forfeiting a deposit after a cancelled order.',
    notes: ['market-socialism', 'calculation'],
  },
  {
    id: 'review-tito-enterprises',
    title: 'Which risk did the cooperative absorb?',
    kind: 'Paper',
    author: 'John Pencavel, Luigi Pistaferri and Fabiano Schivardi',
    year: '2006',
    url: 'https://ideas.repec.org/a/sae/ilrrev/v60y2006i1p23-44.html',
    locator: 'Italian employer and worker data for 1982–94, journal abstract and IZA 2188',
    finding:
      'Cooperatives had less volatile employment and more volatile wages. Wages averaged 14% less than at conventional firms in the comparison.',
    limit:
      'The wage difference could reflect who joined or what firms produced. It cannot be read as a premium each worker agreed to pay.',
    notes: ['market-socialism', 'workers'],
  },
  {
    id: 'reply-tito-enterprises',
    title: 'Did survival protect earnings?',
    kind: 'Paper',
    author: 'Andrés Dean',
    year: '2024',
    url: 'https://doi.org/10.1017/S1744137424000080',
    locator: 'Published abstract, Uruguayan social security records',
    finding:
      'Firms rescued by employees survived longer than the two comparison groups. Their workers earned less than peers in both groups.',
    limit:
      'A worker taking over a failed firm may otherwise have been unemployed. Comparisons among operating businesses leave that alternative unresolved.',
    notes: ['market-socialism', 'workers'],
  },
  {
    id: 'review-prague-reform',
    title: 'Who rallied to the councils?',
    kind: 'Historical study',
    author: 'Alex Pravda',
    year: '1977',
    url: 'https://doi.org/10.1080/00085006.1977.11091495',
    locator: 'French-language abstract, participation before and after August 1968',
    finding:
      'Pravda describes early support among managers and technical staff, then growing worker backing and strong union support as councils became symbols of reform.',
    limit:
      'The invasion changed what supporting a council meant. Participation can express political resistance alongside a preference for a particular management system.',
    notes: ['market-socialism', 'calculation'],
  },
  {
    id: 'reply-prague-reform',
    title: 'Who took over at Škoda in October?',
    kind: 'Historical study',
    author: 'Jakub Šlouf',
    year: '2020',
    url: 'https://sd.usd.cas.cz/pdfs/sod/2020/01/01.pdf',
    locator: 'Šlouf, pp. 36–40 and 54, especially notes 142, 150–155, 162 and 227',
    finding:
      'The council removed Václav Klail from management in March. In October 1969 he took over from the general director the council had chosen.',
    limit:
      'The reversal documents political vulnerability. It cannot show how a council protected from removal would have allocated investment.',
    notes: ['market-socialism', 'calculation'],
  },
  {
    id: 'review-swedish-funds',
    title: 'When might stronger minorities object less often?',
    kind: 'Paper',
    author: 'Thomas Poulsen, Therese Strand and Steen Thomsen',
    year: '2010',
    url: 'https://doi.org/10.1111/j.1467-8683.2010.00811.x',
    locator: 'Journal abstract, Swedish shareholder meetings and nomination committees',
    finding:
      'Where small investors could exert more influence, nomination committees put forward more proposals. Other shareholders made fewer proposals and fewer proposals met opposition.',
    limit:
      'Prior accommodation fits this association. The study does not identify a concession to a Swedish wage-earner fund.',
    notes: ['inequality', 'workers'],
  },
  {
    id: 'reply-swedish-funds',
    title: 'What can a public vote miss?',
    kind: 'Paper',
    author: 'Marco Becht, Julian Franks, Colin Mayer and Stefano Rossi',
    year: '2009',
    url: 'https://ideas.repec.org/a/oup/rfinst/v22y2009i8p3093-3129.html',
    locator: 'Published abstract, confidential records of the Hermes UK Focus Fund',
    finding:
      'The authors obtained records of contact with target firms. Most interventions by this pension scheme’s fund manager took place privately.',
    limit:
      'A British fund seeking investment returns could use its influence quite differently from a union trying to preserve employment.',
    notes: ['inequality', 'workers'],
  },
  {
    id: 'review-carbon-growth',
    title: 'Who changes consumption at a common price?',
    kind: 'Paper',
    author:
      'Yannick Oswald, Joel Millward-Hopkins, Julia K. Steinberger, Anne Owen and Diana Ivanova',
    year: '2023',
    url: 'https://eprints.whiterose.ac.uk/id/eprint/202098/1/PIIS2590332223002610.pdf',
    locator:
      'Oswald and colleagues, static comparison around Figure 3 and demand elasticities in the methods',
    finding:
      'With no revenue recycling, both designs cut modeled global household emissions by about 6% against no policy. Differentiated rates generally narrowed within-country emissions inequality further.',
    limit:
      'Demand responses are modeled. The comparison cannot tell us whether a ban would keep more homes warm than a uniform levy with rebates.',
    notes: ['pollution', 'externalities'],
  },
  {
    id: 'reply-carbon-growth',
    title: 'Did drivers respond to a fuel tax?',
    kind: 'Paper',
    author: 'Julius J. Andersson',
    year: '2019',
    url: 'https://www.aeaweb.org/articles?id=10.1257/pol.20170144',
    locator: 'Published abstract, synthetic comparison of transport emissions',
    finding:
      'The combined fuel taxes reduced Swedish transport CO₂ by an estimated 11% after rounding, relative to a weighted group of OECD countries. Andersson attributes the larger part to the carbon tax.',
    limit:
      'The estimate depends on how closely the comparison tracks Sweden without those taxes. Aggregate fuel use cannot identify forgone essential trips.',
    notes: ['pollution', 'externalities'],
  },
  {
    id: 'review-greek-bonds',
    title: 'Can workers influence a loan agreement?',
    kind: 'Paper',
    author: 'Teri L. Caraway, Stephanie J. Rickard and Mark S. Anner',
    year: '2012',
    url: 'https://doi.org/10.1017/S0020818311000348',
    locator: 'IMF programme documents from 1980 to 2000, statistical analysis and conclusion',
    finding:
      'Democratic borrowers with politically stronger labour movements tended to face less intrusive conditions on employment, pay and benefits.',
    limit:
      'These earlier negotiations differ from Greece’s joint programme. The association cannot identify who first proposed a particular Greek clause.',
    notes: ['public-debt', 'bank-runs'],
  },
  {
    id: 'reply-greek-bonds',
    title: 'Did a lower youth rate lead to more hiring?',
    kind: 'Paper',
    author: 'Andreas Georgiadis, Ioannis Kaplanis and Vassilis Monastiriotis',
    year: '2020',
    url: 'https://ideas.repec.org/a/eee/ecolet/v193y2020ics0165176520301750.html',
    locator:
      'Published abstract, employer and employee records and comparison of changes across firms',
    finding:
      'Firms employing a higher share of young people saw smaller gains or declines in youth employment and larger gains for older workers relative to other firms. Hiring accounted for most differences.',
    limit:
      'Comparisons depend on how the firms would have evolved without reform. Relative changes do not estimate the national effect of refusing the loan.',
    notes: ['public-debt', 'bank-runs'],
  },
]
