import type { Evidence } from './archiveType'

export const empirical: Evidence[] = [
  {
    id: 'florida-giving',
    title: 'What happened when donors saw a head start?',
    kind: 'Statistics',
    author: 'John A. List and David Lucking-Reiley',
    year: '2002',
    url: 'https://www.davidreiley.com/papers/SeedMoney.pdf',
    locator:
      'The Effects of Seed Money and Refunds on Charitable Giving, table 1, p. 24 of the 2001 author manuscript. Groups without refunds.',
    finding:
      'Researchers randomly varied letters asking 3,000 Florida households to help buy university computers. In the three groups without refunds, more people donated when the letter said a larger share of the $3,000 goal was already funded. Each group received 500 letters.',
    limit:
      'An early pledge helped recruit donors for this purchase. The experiment leaves open whether pledges can cover recurring bills for services such as flood protection.',
    notes: ['public-goods', 'externalities', 'taxation', 'charity', 'funding-gap'],
    series: {
      unit: 'Share of households donating (%)',
      values: [
        ['10% funded', 3.4],
        ['33% funded', 6.6],
        ['67% funded', 8.4],
      ],
    },
  },
  {
    id: 'turnpike-investment',
    title: 'Private investment in early American toll roads',
    kind: 'Statistics',
    author: 'Daniel B. Klein and John Majewski',
    year: '2008',
    url: 'https://eh.net/encyclopedia/turnpikes-and-toll-roads-in-nineteenth-century-america/',
    locator:
      'Turnpikes and Toll Roads in Nineteenth-Century America, table 3. Cumulative private investment from 1800 to 1830 divided by the 1830 population.',
    finding:
      'The authors estimate that private investors put $24.47 million into turnpikes across these ten states. Local merchants and landowners could gain from better access to markets even when shares paid little in dividends.',
    limit:
      'The estimates generally exclude work financed with loans or toll revenue. State charters, subsidies in some states and land acquisition powers shaped these projects. Spending per resident says little about the quality of access.',
    notes: ['roads', 'public-goods', 'profits'],
    series: {
      unit: 'Private investment per resident (historical US dollars)',
      values: [
        ['Maine', 0.09],
        ['New Hampshire', 2.14],
        ['Vermont', 1.72],
        ['Massachusetts', 6.88],
        ['Rhode Island', 1.44],
        ['Connecticut', 3.48],
        ['New Jersey', 3.43],
        ['New York', 4.69],
        ['Pennsylvania', 4.75],
        ['Maryland', 3.36],
      ],
    },
  },
  {
    id: 'generic-competition',
    title: 'Drug prices as more generic producers enter',
    kind: 'Statistics',
    author: 'Ryan Conrad and Randall Lutter, US Food and Drug Administration',
    year: '2019',
    url: 'https://www.fda.gov/media/133509/download',
    locator:
      'Generic Competition and Drug Prices, technical appendix, pp. 5–6 and 9. Median manufacturer price ratios converted to percentages.',
    finding:
      'The FDA studied 181 drugs that first faced generic competition in 2015–2017. For each month and product it compared the generic manufacturer price with the brand price in the three months before entry. The median ratio was 61.4% with one generic producer and 21.2% with four.',
    limit:
      'Products attracting more competitors may differ from those attracting few. The observed association cannot isolate the effect of one extra entrant or predict what patients pay at the pharmacy.',
    notes: ['monopoly', 'ip', 'profits'],
    series: {
      unit: 'Median generic price as a share of the earlier brand price (%)',
      values: [
        ['1 producer', 61.4],
        ['2 producers', 46.5],
        ['3 producers', 32.2],
        ['4 producers', 21.2],
        ['5 producers', 14.4],
        ['6 producers', 6.1],
        ['7 producers', 4],
        ['8 producers', 4.9],
        ['9 producers', 1.2],
        ['10 or more', 1],
      ],
    },
  },
  {
    id: 'nepal-irrigation',
    title: 'Farmers governing their own irrigation systems',
    kind: 'Paper',
    author: 'Elinor Ostrom',
    year: '2009',
    url: 'https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf',
    locator:
      'Beyond Markets and States, Nobel lecture, pp. 426–427. Comparison of farmer-managed and government-managed irrigation systems in Nepal.',
    finding:
      'Farmer-governed systems performed better on maintenance, water reaching farms at the far end of canals and agricultural productivity after researchers adjusted for environmental differences. A later comparison covering 229 systems supported the earlier findings.',
    limit:
      'Farmers made rules, appointed monitors and sanctioned violations. Researchers observed existing arrangements, so other differences between communities could also explain part of the gap.',
    notes: ['commons', 'participation', 'knowledge', 'ownership'],
  },
  {
    id: 'auction-experiments',
    title: 'Can traders find a price with partial information?',
    kind: 'Paper',
    author: 'Vernon L. Smith',
    year: '2002',
    url: 'https://www.nobelprize.org/uploads/2017/05/vernon-smith-lecture.pdf',
    locator:
      'Constructivist and Ecological Rationality in Economics, Nobel lecture, pp. 516–517, especially footnote 30 and the discussion of double auctions.',
    finding:
      'In laboratory markets where buyers and sellers could both submit offers, prices often approached competitive levels even though traders lacked the full demand and supply schedules. The result supports Hayek’s idea that exchange can coordinate people who each know only part of the picture.',
    limit:
      'The trading rules do substantial work. Smith also describes price bubbles in experiments linking trades across time. Results for one standardized good cannot settle how well investors discover entirely new goods.',
    notes: ['knowledge', 'calculation', 'opportunity-cost', 'market-socialism'],
  },
  {
    id: 'labor-time-planning',
    title: 'The computational case for socialist planning',
    kind: 'Paper',
    author: 'Allin Cottrell and W. Paul Cockshott',
    year: '1993',
    url: 'https://users.wfu.edu/cottrell/socialism_book/calculation_debate.pdf',
    locator:
      'Calculation, Complexity and Planning, author PDF, pp. 14 and 22–25. Innovation funds, sparse production networks and consumer feedback.',
    finding:
      'Most products directly use a small fraction of all possible inputs. Recording only those links reduces the work of estimating labor requirements. The authors propose revising output using consumer purchases and funding new ideas through several agencies.',
    limit:
      'This is a computational proposal. The speed estimate assumes a particular network and number of updates. It leaves the cost of obtaining timely, accurate production data and choosing between rival investments unresolved.',
    notes: ['computation', 'market-socialism', 'calculation', 'participation'],
  },
  {
    id: 'arbitration-repeat-parties',
    title: 'Who comes back to the same arbitration forum?',
    kind: 'Paper',
    author: 'US Consumer Financial Protection Bureau',
    year: '2015',
    url: 'https://files.consumerfinance.gov/f/201503_cfpb_arbitration-study-report-to-congress-2015.pdf',
    locator:
      'Arbitration Study, section 5, table 1 on p. 20 and figure 16 on pp. 60–61. American Arbitration Association filings from 2010 to 2012.',
    finding:
      'Across six consumer finance markets the bureau identified 1,847 disputes. In more than 90% of filings involving disputed debts, the company appeared in multiple cases in the sample. That raises a question about whose future business matters most to a private tribunal.',
    limit:
      'Repeated appearances alone cannot establish bias. Comparing awards would require accounting for the strength of the claims, representation and which cases reached a decision. Public courts also remained available to enforce awards.',
    notes: ['courts', 'consent', 'monopoly', 'rich-clients'],
  },
  {
    id: 'marx-surplus-value',
    title: 'How can paying the full wage still yield surplus value?',
    kind: 'Paper',
    author: 'Karl Marx',
    year: '1867',
    url: 'https://www.marxists.org/archive/marx/works/1867-c1/ch07.htm#S2',
    locator:
      'Book excerpt from Capital, volume I, chapter 7, §2, The Production of Surplus-Value. Follow the spinner’s working day from six to twelve hours.',
    finding:
      'Marx distinguishes the capacity to work, which the employer buys, from the value created by using it. In his example, six hours of spinning replace the three shillings paid for a day’s labor power. The next six add three shillings of surplus value for the owner. The worker can consent and receive the full value of labor power while the owner appropriates that surplus.',
    limit:
      'The example depends on Marx’s labor theory of value. A firm’s accounts alone cannot establish that theory. Whether workers have meaningful alternatives and who should control the surplus are further questions.',
    notes: ['exploitation', 'workers', 'profits', 'consent'],
  },
  {
    id: 'bohm-bawerk-wages',
    title: 'Why does waiting matter for wages and profits?',
    kind: 'Paper',
    author: 'Eugen von Böhm-Bawerk',
    year: '1888',
    url: 'https://www.econlib.org/library/BohmBawerk/bbPTC.html?chapter_num=39#book-reader',
    locator:
      'Book excerpt from The Positive Theory of Capital, book VI, chapter II, translated by William A. Smart (1891). See the grain example and note 13.',
    finding:
      'Böhm-Bawerk asks what a harvest worth £100 next year is worth today. Suppose buyers value it at £95 now. A producer who pays £95 for labor and other inputs today waits a year for the £100. The £5 difference can arise from the timing of payment. He distinguishes this return on capital from extra profit obtained by exploiting a worker’s weak bargaining position.',
    limit:
      'The discount is an assumption. Explaining a return for waiting establishes neither that the initial ownership was just nor that a worker had a fair choice of contracts. A cooperative financing its own harvest would also face the wait.',
    notes: ['profits', 'workers', 'exploitation', 'ownership'],
  },
]
