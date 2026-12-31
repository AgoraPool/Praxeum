import type { Evidence } from './archiveType.ts'

export const laborEvidence: Evidence[] = [
  {
    id: 'evidence-vacancy-wages',
    title: 'How much did nurses respond to higher pay at one hospital?',
    kind: 'Paper',
    author: 'Douglas O. Staiger, Joanne Spetz and Ciaran S. Phibbs',
    year: '2010',
    url: 'https://ideas.repec.org/a/ucp/jlabec/v28y2010i2p211-236.html',
    locator:
      'Journal of Labor Economics 28(2), pp. 211–236. Abstract on a natural experiment in US veterans’ hospitals.',
    finding:
      'A wage change at veterans’ hospitals let the researchers estimate how much nursing labor an individual hospital attracts when it raises pay. Short-run supply elasticity was about 0.1. Other hospitals also changed their wages.',
    limit:
      'This estimate covers the short run at individual hospitals. Training new nurses takes time. The study also leaves open whether every shift at a given hospital carries a uniform wage.',
    notes: ['monopsony', 'workers'],
  },
  {
    id: 'evidence-union-bargaining',
    title: 'What changes after a close vote for a union?',
    kind: 'Paper',
    author: 'Aaron Sojourner and Jooyoung Yang',
    year: '2022',
    url: 'https://ideas.repec.org/a/sae/ilrrev/v75y2022i2p373-401.html',
    locator:
      'ILR Review 75(2), pp. 373–401. Abstract on matching US labor board elections with workplace inspection data since 1985.',
    finding:
      'The authors compare establishments just above and below the voting threshold for union certification. Union recognition increased workplace safety inspections, the presence of union representatives during inspections, violations cited and penalties assessed.',
    limit:
      'The comparison requires workplaces near the threshold to be otherwise similar. A recorded violation requires detection, so changes in enforcement can obscure changes in underlying safety.',
    notes: ['unions', 'workers', 'public-audits'],
  },
  {
    id: 'evidence-tax-and-pay',
    title: 'How much of a company tax shows up in payroll?',
    kind: 'Paper',
    author: 'Wiji Arulampalam, Michael P. Devereux and Giorgia Maffini',
    year: '2012',
    url: 'https://ideas.repec.org/a/eee/eecrev/v56y2012i6p1038-1054.html',
    locator:
      'European Economic Review 56(6), pp. 1038–1054. Abstract on 55,082 companies in nine European countries, 1996–2003.',
    finding:
      'The authors model wage bargaining and use differences in tax liabilities across companies, conditional on value added per employee. At the sample mean their long-run estimate implies that a dollar of additional tax reduces the wage bill by 49 cents.',
    limit:
      'The estimate depends on the bargaining model and the sources of tax variation. It concerns a firm’s wage bill. It cannot say which individual worker would lose a bonus or whether another tax would have the same effect.',
    notes: ['tax-incidence', 'unions', 'workers'],
  },
  {
    id: 'evidence-pension-promises',
    title: 'How much of a retirement deposit is new saving?',
    kind: 'Paper',
    author:
      'Raj Chetty, John N. Friedman, Søren Leth-Petersen, Torben Heien Nielsen and Tore Olsen',
    year: '2014',
    url: 'https://ideas.repec.org/a/oup/qjecon/v129y2014i3p1141-1219.html',
    locator:
      'The Quarterly Journal of Economics 129(3), pp. 1141–1219. Abstract reporting 41 million Danish saving observations.',
    finding:
      'The authors distinguish transfers between taxable and retirement accounts from growth in total saving. They estimate that each dollar of spending on tax subsidies generated only one cent of additional saving. Automatic contributions produced substantial gains in wealth.',
    limit:
      'The estimate concerns Danish responses to specific incentives. It does not compare the lifetime value of public pensions with personal accounts or deduct the debts needed to finance a transition.',
    notes: ['social-security', 'time-preference', 'tax-incidence'],
  },
  {
    id: 'evidence-arts-patronage',
    title: 'How much of a lost arts grant came back?',
    kind: 'Paper',
    author: 'Jane K. Dokko',
    year: '2009',
    url: 'https://ideas.repec.org/a/ntj/journl/v62y2009i1p57-75.html',
    locator:
      'National Tax Journal 62(1), pp. 57–75. Published abstract on US arts organizations during the funding cut of the mid-1990s.',
    finding:
      'Dokko used a major reduction in federal arts funding to examine private giving. She estimates 50 to 60 cents in extra donations per dollar lost. Fundraising expenses rose by about 25 cents per dollar lost during the same change.',
    limit:
      'The comparison concerns a particular US funding cut. Extra gifts may come from other recipients, and fundraising costs could change for several reasons. The figures do not measure artistic value or access.',
    notes: ['art-funding', 'charity', 'funding-gap'],
  },
  {
    id: 'evidence-invited-migrants',
    title: 'Who gained when Swiss employers could hire across the border?',
    kind: 'Paper',
    author: 'Andreas Beerli, Jan Ruffner, Michael Siegenthaler and Giovanni Peri',
    year: '2021',
    url: 'https://ideas.repec.org/a/aea/aecrev/v111y2021i3p976-1012.html',
    locator:
      'American Economic Review 111(3), pp. 976–1012. Abstract on a reform affecting regions differently depending on distance to the border.',
    finding:
      'Foreign employment rose after access expanded for European cross-border workers. Wages also rose for highly educated native workers. The authors report expansion and productivity gains among skill-intensive firms, especially those previously reporting shortages.',
    limit:
      'The comparison depends on what would have happened near and far from the border without the reform. Commuting can affect demand for local housing differently from permanent settlement. Wage effects alone settle no rights of passage.',
    notes: ['immigration', 'workers', 'knowledge'],
  },
]
