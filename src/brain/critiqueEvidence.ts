import type { Evidence } from './archiveType.ts'

export const critiqueEvidence: Evidence[] = [
  {
    id: 'english-enclosures',
    title: 'What changed when Parliament enclosed land?',
    kind: 'Historical study',
    author: 'Leander Heldring, James A. Robinson and Sebastian Vollmer',
    year: '2022',
    url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4039491',
    locator:
      'The Economic Effects of the English Parliamentary Enclosures. NBER Working Paper 29772, abstract on the English acts of 1750–1830.',
    finding:
      'The authors use variation in the parliamentary process to study the effects of enclosure. They report higher crop yields alongside greater inequality of landholding. Higher output per acre and greater concentration can coexist.',
    limit:
      'These acts changed existing rights. The estimates cannot establish first ownership of unused land, tell us who received adequate compensation or show how much choice any individual laborer had.',
    notes: ['exclusion', 'work-or-starve', 'ownership', 'commons'],
  },
  {
    id: 'tenant-counsel',
    title: 'Tenants with and without legal representation',
    kind: 'Statistics',
    author: 'Carroll Seron, Gregg Van Ryzin and Martin Frankel',
    year: '2001',
    url: 'https://doi.org/10.2307/3185408',
    locator:
      'The Impact of Legal Counsel on Outcomes for Poor Tenants in New York City’s Housing Court, Law & Society Review 35(2), pp. 419–434. Abstract, comparison by representation.',
    finding:
      'In this randomized study of legal assistance for low-income tenants, the reported share facing a final judgment against them was 29 percentage points lower among those represented. The authors also report that cases took more days to reach final judgment.',
    limit:
      'These figures group people by representation. Estimating the effect of assigning an offer requires information about take-up. A final judgment differs from an eviction order. The court was a public one.',
    notes: ['nonmembers', 'rich-clients', 'courts'],
    series: {
      unit: 'Tenants with a final judgment against them (%)',
      values: [
        ['Represented', 22],
        ['Unrepresented', 51],
      ],
    },
  },
  {
    id: 'medellin-governance',
    title: 'Why do gangs settle local disputes?',
    kind: 'Paper',
    author: 'Christopher Blattman, Gustavo Duncan, Benjamin Lessing and Santiago Tobón',
    year: '2025',
    url: 'https://ideas.repec.org/a/oup/restud/v92y2025i3p1497-1531..html',
    locator:
      'Gang Rule, Review of Economic Studies 92(3), pp. 1497–1531. Abstract on the change in administrative borders in Medellín.',
    finding:
      'A border change moved some blocks closer to state security services. Over time, gangs governed more in those blocks, especially where drug revenues were at stake. Interviewed leaders described maintaining order as a way to protect those revenues.',
    limit:
      'A service can benefit residents and help an armed group protect its rents. The comparison concerns gangs operating alongside a state and leaves the behavior of competing contractual patrols open.',
    notes: ['warlords', 'protection-cartel', 'defense'],
  },
  {
    id: 'retirement-defaults',
    title: 'What did a change to automatic enrollment reveal?',
    kind: 'Paper',
    author: 'Brigitte C. Madrian and Dennis F. Shea',
    year: '2000',
    url: 'https://ideas.repec.org/p/nbr/nberwo/7682.html',
    locator:
      'The Power of Suggestion. NBER Working Paper 7682, abstract. Published in the Quarterly Journal of Economics in 2001.',
    finding:
      'At a large US employer, 401(k) participation was higher after enrollment became automatic. Many employees kept the default contribution and allocation. The authors report unchanged economic features of the plan.',
    limit:
      'A before-and-after comparison at one employer cannot establish what each worker preferred. Taking the default as advice and delaying a decision can produce the same recorded choice.',
    notes: ['rationality', 'falsifiability', 'consent'],
  },
  {
    id: 'job-search-liquidity',
    title: 'Why might an insured worker search longer?',
    kind: 'Paper',
    author: 'Raj Chetty',
    year: '2008',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v116y2008i2p173-234.html',
    locator:
      'Moral Hazard versus Liquidity and Optimal Unemployment Insurance. Journal of Political Economy 116(2), pp. 173–234. Abstract on severance payments and constrained households.',
    finding:
      'The author attributes about 60% of the estimated increase in unemployment duration due to benefits to easier access to cash. Lump-sum severance payments also lengthened unemployment spells among workers with little liquidity.',
    limit:
      'The denominator is the change in duration due to benefits. It says nothing directly about the percentage of people who behave responsibly or about the merits of the jobs they accepted.',
    notes: ['falsifiability', 'charity', 'workers', 'unemployment-insurance', 'poverty'],
  },
  {
    id: 'vacancy-mismatch',
    title: 'Could job mismatch explain the whole rise in unemployment?',
    kind: 'Paper',
    author: 'Ayşegül Şahin, Joseph Song, Giorgio Topa and Giovanni L. Violante',
    year: '2014',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.104.11.3529',
    locator:
      'Mismatch Unemployment, American Economic Review 104(11), pp. 3529–3564. Abstract on JOLTS and HWOL vacancy data.',
    finding:
      'Within the researchers’ framework, industrial and occupational mismatch accounted for at most a third of the increase in US unemployment studied. A job seeker in one sector may struggle to fill a vacancy in another.',
    limit:
      'This bound depends on the way vacancies and workers are grouped. An investment boom can also affect the total number of vacancies. The study does not identify what caused the boom.',
    notes: ['recession', 'expectations', 'knowledge'],
  },
  {
    id: 'placement-margin',
    title: 'What happens near the threshold for foster care?',
    kind: 'Paper',
    author: 'Joseph J. Doyle Jr.',
    year: '2007',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.97.5.1583',
    locator:
      'Child Protection and Child Outcomes, American Economic Review 97(5), pp. 1583–1610. Abstract on rotating assignment to investigators in Illinois.',
    finding:
      'Investigators differed in how often they recommended placement. Using rotating assignment, Doyle found evidence that children near the placement threshold, especially older children, tended to do better at home on longer-run outcomes.',
    limit:
      'The author cautions about the size of the estimates. The comparison concerns cases in which the investigator could change the decision. It cannot settle an immediate emergency or establish the scope of a caregiver’s duty.',
    notes: ['child-rescue', 'neglect'],
  },
]
