import type { Evidence } from './archiveType.ts'

export const structureEvidence: Evidence[] = [
  {
    id: 'review-merchant-law',
    title: 'Who gets hired from a random list of arbitrators?',
    kind: 'Paper',
    author: 'Mark Egan, Gregor Matvos and Amit Seru',
    year: '2025',
    url: 'https://ideas.repec.org/a/oup/restud/v92y2025i6p3888-3923..html',
    locator: 'Review of Economic Studies 92(6), 2025, pp. 3888–3923, abstract.',
    finding:
      'Using securities disputes, the authors model selection without party input. Average consumer awards rise by $60,000 in the model, with 40% of that increase coming from a change in the pool of arbitrators.',
    limit:
      'The initial lists were random. The change in appointment rules is simulated, and award size alone cannot establish accuracy.',
    notes: ['courts', 'arbitration-blacklist', 'rich-clients'],
  },
  {
    id: 'reply-merchant-law',
    title: 'Do panels split the difference?',
    kind: 'Paper',
    author: 'Naomi Gershoni',
    year: '2021',
    url: 'https://ideas.repec.org/a/eee/pubeco/v201y2021ics0047272721001158.html',
    locator:
      'Journal of Public Economics 201, 2021, abstract on the change in FINRA panel size.',
    finding:
      'A rule moved some cases from three arbitrators to one. Panels made more all-or-nothing awards, even comparing the same arbitrators in both settings.',
    limit:
      'Either side can win outright. This comparison cannot measure a repeat customer’s advantage in selecting the judges.',
    notes: ['courts', 'arbitration-blacklist', 'rich-clients'],
  },
  {
    id: 'review-market-power',
    title: 'Did savings offset the price effect of concentration?',
    kind: 'Paper',
    author: 'Orley C. Ashenfelter, Daniel S. Hosken and Matthew C. Weinberg',
    year: '2015',
    url: 'https://ideas.repec.org/a/bla/randje/v46y2015i2p328-361.html',
    locator: 'RAND Journal of Economics 46(2), 2015, pp. 328–361, abstract.',
    finding:
      'The authors compare local retail prices after Miller and Coors combined operations. At the mean, estimated efficiencies nearly offset a 2% price increase attributed to the predicted rise in concentration.',
    limit:
      'Local contrasts can miss changes shared by every market. The average can also conceal price rises where savings are small.',
    notes: ['predation', 'cartels', 'monopoly'],
  },
  {
    id: 'reply-market-power',
    title: 'What would independent pricing have looked like after the deal?',
    kind: 'Paper',
    author: 'Nathan H. Miller and Matthew C. Weinberg',
    year: '2017',
    url: 'https://ideas.repec.org/a/wly/emetrp/v85y2017i6p1763-1791.html',
    locator: 'Econometrica 85(6), 2017, pp. 1763–1791, abstract.',
    finding:
      'MillerCoors and Anheuser-Busch retail prices rose abruptly. Simulations put prices after the deal 6–8% above prices under independent profit maximization with the new ownership structure.',
    limit:
      'The comparison depends on modeled costs and substitution. The percentage measures a gap from a simulated alternative, rather than growth from the previous year.',
    notes: ['predation', 'cartels', 'monopoly'],
  },
  {
    id: 'review-redlining',
    title: 'Which lender did the applicant reach?',
    kind: 'Paper',
    author: 'Patrick Bayer, Fernando Ferreira and Stephen L. Ross',
    year: '2018',
    url: 'https://ideas.repec.org/a/oup/rfinst/v31y2018i1p175-205..html',
    locator: 'Review of Financial Studies 31(1), 2018, pp. 175–205, abstract.',
    finding:
      'Across seven US metropolitan areas in 2004–07, differences in which lenders served different groups accounted for 55–65% of the estimated racial and ethnic gaps in high-cost home purchase lending.',
    limit:
      'The comparison cannot distinguish a referral from a preference for a quick closing or an unobserved barrier at another lender.',
    notes: ['discrimination', 'housing-supply', 'ownership'],
  },
  {
    id: 'reply-redlining',
    title: 'Does online mortgage lending close the interest rate gap?',
    kind: 'Paper',
    author: 'Robert Bartlett, Adair Morse, Richard Stanton and Nancy Wallace',
    year: '2022',
    url: 'https://ideas.repec.org/a/eee/jfinec/v143y2022i1p30-56.html',
    locator: 'Journal of Financial Economics 143(1), 2022, pp. 30–56, published abstract.',
    finding:
      'Among comparable borrowers, gaps in rates paid by Black and Latino borrowers were similar for online and conventional lenders on mortgages securitized by government-sponsored enterprises. Online gaps were smaller for some federally insured loans.',
    limit:
      'The risk comparison relies on underwriting criteria. Rates on completed loans leave out people who never secured a mortgage.',
    notes: ['discrimination', 'housing-supply', 'ownership'],
  },
  {
    id: 'review-mortgage-crisis',
    title: 'Did mortgage buyers pay less for unreliable disclosures?',
    kind: 'Paper',
    author: 'Tomasz Piskorski, Amit Seru and James Witkin',
    year: '2015',
    url: 'https://ideas.repec.org/a/bla/jfinan/v70y2015i6p2635-2678.html',
    locator: 'Journal of Finance 70(6), 2015, pp. 2635–2678, abstract.',
    finding:
      'Disclosures misstated housing equity on 7–14% of loans. The default rate on affected loans was 70% higher than on similar loans, yet the authors found no discount for affected pools at issuance.',
    limit:
      'The comparison does not establish intent in individual cases or rule out investors discounting the whole market.',
    notes: ['recession', 'fraud', 'bank-runs'],
  },
  {
    id: 'reply-mortgage-crisis',
    title: 'Do lenders report second liens when they keep the loan?',
    kind: 'Paper',
    author: 'Abdullah Yavas and Shuang Zhu',
    year: '2024',
    url: 'https://ideas.repec.org/a/bla/reesec/v52y2024i1p73-109.html',
    locator: 'Real Estate Economics 52(1), 2024, pp. 73–109, abstract.',
    finding:
      'Over 40% of second liens went unreported in lenders’ own portfolios. Among mortgages with limited documentation, privately securitized loans had a 47% lower relative misreporting rate than comparable retained loans.',
    limit:
      'The first percentage counts second liens. The second compares loans selected into different channels, which can differ even after adjusting for observed characteristics.',
    notes: ['recession', 'fraud', 'bank-runs'],
  },
]
