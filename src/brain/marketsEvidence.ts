import type { Evidence } from './archiveType.ts'

export const marketsEvidence: Evidence[] = [
  {
    id: 'invoicing-prices',
    title: 'How much of a currency move reaches the importer?',
    kind: 'Paper',
    author: 'Gita Gopinath, Oleg Itskhoki and Roberto Rigobon',
    year: '2010',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.100.1.304',
    locator: 'American Economic Review 100(1), pp. 304–336, published abstract.',
    finding:
      'Using US import price and currency data, the authors compare goods whose prices changed. Average exchange rate pass-through is 25% for dollar pricing and 95% for other currencies. The difference also appears within narrowly defined sectors.',
    limit:
      'Firms choose the currency. A seller expecting little need to adjust its dollar price may be especially likely to quote in dollars.',
    notes: ['exchange-rates'],
  },
  {
    id: 'denmark-easing',
    title: 'Whose income rises more when Danish rates fall?',
    kind: 'Paper',
    author: 'Asger Lau Andersen, Niels Johannesen, Mia Jørgensen and José-Luis Peydró',
    year: '2023',
    url: 'https://ideas.repec.org/a/bla/jfinan/v78y2023i5p2945-2989.html',
    locator:
      'Journal of Finance 78(5), pp. 2945–2989, abstract on Danish household records for 1987–2014.',
    finding:
      'The authors use Denmark’s exchange rate commitment to identify monetary policy changes. Estimated gains in income, wealth and consumption from easier policy rise with initial income. Borrowing and holdings of risky assets help explain the gradient.',
    limit:
      'Foreign economic conditions can affect domestic households through other routes. The study ranks households by earlier income, without observing the order in which they received new money.',
    notes: ['cantillon', 'exchange-rates'],
  },
  {
    id: 'kenya-grain',
    title: 'Can a loan change the price of stored grain?',
    kind: 'Paper',
    author: 'Marshall Burke, Lauren Falcao Bergquist and Edward Miguel',
    year: '2019',
    url: 'https://ideas.repec.org/a/oup/qjecon/v134y2019i2p785-842..html',
    locator:
      'Quarterly Journal of Economics 134(2), pp. 785–842, abstract on the Kenyan field experiment.',
    finding:
      'Timely credit helped farmers buy at lower prices and sell at higher ones. The authors report a 29% return on investment. Varying how densely loans were offered across locations revealed effects on seasonal prices and individual profitability.',
    limit:
      'The experiment varied credit access. It cannot measure the gains from giving one trader exclusive control over a town’s grain stocks.',
    notes: ['speculation'],
  },
  {
    id: 'catch-share-stability',
    title: 'Do catch shares rebuild fish stocks or stabilize harvests?',
    kind: 'Paper',
    author: 'Timothy E. Essington',
    year: '2010',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2818897/',
    locator: 'PNAS 107(2), pp. 754–759, Methods and Figure 2.',
    finding:
      'Essington studied 15 North American programs using comparisons over time and, where possible, with reference fisheries. Several indicators varied less across years. Of the average outcomes, only the discard rate changed significantly, falling under catch shares.',
    limit:
      'The programs were not assigned at random. More predictable landings can coexist with an unhealthy stock if the total catch limit is too high.',
    notes: ['resource-depletion', 'commons'],
  },
  {
    id: 'leasehold-century',
    title: 'What do buyers pay for the years after a century?',
    kind: 'Paper',
    author: 'Stefano Giglio, Matteo Maggiori and Johannes Stroebel',
    year: '2015',
    url: 'https://ideas.repec.org/a/oup/qjecon/v130y2015i1p1-53.html',
    locator:
      'Quarterly Journal of Economics 130(1), pp. 1–53, published abstract on UK and Singapore transactions.',
    finding:
      'The authors compare residential transaction prices while adjusting for property characteristics. Rights lasting 100 years are worth over 10% less than comparable perpetual ownership, implying discount rates below 2.6% for 100-year claims in their model.',
    limit:
      'Interpretation depends on comparability and what the buyer expects at expiry. Private residential prices cannot establish a social discount rate for public safety or climate policy.',
    notes: ['long-horizons', 'time-preference'],
  },
  {
    id: 'tinplate-entry',
    title: 'Did a decade of earlier production pay for the tariff?',
    kind: 'Paper',
    author: 'Douglas A. Irwin',
    year: '2000',
    url: 'https://ideas.repec.org/a/cup/jechis/v60y2000i02p335-360_02.html',
    locator:
      'Journal of Economic History 60(2), pp. 335–360, published abstract on the 1890 McKinley duties.',
    finding:
      'Irwin estimates a model of US tinplate producers entering and leaving the market. Without protection, production would have started about a decade later as iron and steel prices converged with British prices. His welfare calculation puts costs above benefits.',
    limit:
      'The date without the tariff is simulated. A different path for input prices or large unmeasured benefits to other firms could change the comparison.',
    notes: ['infant-industries', 'tariffs'],
  },
]
