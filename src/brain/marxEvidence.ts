import type { Evidence } from './archiveType.ts'

export const marxEvidence: Evidence[] = [
  {
    id: 'lange-price-spirals',
    title: 'Can decentralized prices move away from equilibrium?',
    kind: 'Paper',
    author: 'Benjamin J. Gillen, Masayoshi Hirota, Ming Hsu, Charles R. Plott and Brian W. Rogers',
    year: '2021',
    url: 'https://link.springer.com/article/10.1007/s00199-020-01265-1',
    locator:
      'Gillen and colleagues, Economic Theory 71, pp. 1033–1084. Abstract on continuous double auctions in environments based on Scarf and Hirota.',
    finding:
      'The experimenters report prices spiraling outward from interior equilibrium and links between excess demand in one market and price changes in another. A decentralized trading rule can leave a well-defined equilibrium unstable.',
    limit:
      'The laboratory setting was chosen to challenge convergence. It gives no frequency of instability in ordinary markets and does not directly test Lange’s planning board or the two workshops in our example.',
    notes: ['market-socialism', 'calculation', 'math-models'],
  },
  {
    id: 'marx-profit-trend',
    title: 'Did the US profit rate trend downward?',
    kind: 'Paper',
    author: 'Deepankar Basu and Panayiotis T. Manolakos',
    year: '2013',
    url: 'https://ideas.repec.org/a/sae/reorpe/v45y2013i1p76-95.html',
    locator:
      'Basu and Manolakos, Review of Radical Political Economics 45(1), pp. 76–95. Published abstract, US general profit rate from 1948 through 2007.',
    finding:
      'The authors examine the time-series properties of the profit rate and explicitly model countertendencies. They report evidence suggesting nonstationarity and weak evidence for a long-run decline.',
    limit:
      'Weak trend evidence is compatible with substantial uncertainty over the direction of long-run change. The abstract reports no date of collapse or universal result across countries, technologies and wage arrangements.',
    notes: ['profits', 'recession', 'math-models'],
  },
  {
    id: 'marx-hawaii-cession',
    title: 'What did the Hawaii apology leave open?',
    kind: 'Historical document',
    author: 'United States Congress',
    year: '1993',
    url: 'https://www.govinfo.gov/content/pkg/STATUTE-107/pdf/STATUTE-107-Pg1510.pdf',
    locator:
      'Public Law 103-150, 107 Stat. 1512–1514. Recital concerning 1,800,000 acres, section 1(3) on the overthrow and section 3 on claims.',
    finding:
      'Congress described the cession of crown, government and public lands without Native Hawaiian consent or compensation. It apologized for American involvement in the overthrow and expressly disclaimed a settlement of claims against the United States.',
    limit:
      'The recital records what Congress acknowledged a century after the overthrow. It neither identifies the rightful holder of each parcel nor sets compensation. The later Supreme Court ruling addresses the legal reach of the resolution.',
    notes: ['exclusion', 'ownership', 'restitution'],
  },
  {
    id: 'marx-prices-panel',
    title: 'Do prices track labor across years?',
    kind: 'Paper',
    author: 'Andrea Vaona',
    year: '2014',
    url: 'https://link.springer.com/article/10.1007/s00181-013-0733-2',
    locator:
      'Vaona, Empirical Economics 47, pp. 21–34. Abstract on tests of Ricardo’s “93% theory of value” in ten OECD countries.',
    finding:
      'Vaona uses panel methods for stationary and nonstationary data over different periods. He reports no empirical support for the Ricardian approximation under test. The design asks more of the data than a ranking of industries in one year.',
    limit:
      'The result concerns a particular price hypothesis. It cannot settle every Marxian theory of production prices or tell us whether a wage contract transferred valid title. The publisher limits access to the full article.',
    notes: ['exploitation', 'math-models'],
  },
  {
    id: 'marx-chinese-sectors',
    title: 'How close were Chinese prices to labor values?',
    kind: 'Paper',
    author: 'Han Cheng and Minqi Li',
    year: '2020',
    url: 'https://ideas.repec.org/a/sae/reorpe/v52y2020i1p115-136.html',
    locator:
      'Cheng and Li, Review of Radical Political Economics 52(1), pp. 115–136. Abstract on Chinese input-output tables covering 1990–2012.',
    finding:
      'The authors report average cross-sectional deviations of 17–18% between direct and market prices. In a separate comparison over time they find that relative direct prices explain about 70% of variation in relative market prices. Production prices computed using Marxian or Sraffian methods show smaller deviations.',
    limit:
      'A statistical fit is compatible with several cost mechanisms. The percentages describe different comparisons and cannot be added or interpreted as labor’s rightful share of sales. The link gives the published abstract.',
    notes: ['exploitation', 'profits', 'math-models'],
  },
]
