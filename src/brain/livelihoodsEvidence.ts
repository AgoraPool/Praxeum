import type { Evidence } from './archiveType.ts'

export const livelihoodsEvidence: Evidence[] = [
  {
    id: 'review-warlords',
    title: 'Could calling the police cost a tenant her home?',
    kind: 'Paper',
    author: 'Matthew Desmond and Nicol Valdez',
    year: '2013',
    url: 'https://openalex.org/works/W2147113541',
    notes: ['warlords', 'protection-cartel'],
    locator:
      'American Sociological Review 78(1), 2013, pp. 117–141. Abstract, two years of Milwaukee nuisance citations.',
    finding:
      'Domestic violence prompted nearly a third of citations. Many owners responded by evicting abused women. Landlords also discouraged emergency calls.',
    limit:
      'The city threatened the penalties. These cases reveal how landlords reacted to that threat and leave open how private guards would treat residents organizing on their own.',
  },
  {
    id: 'reply-warlords',
    title: 'Did tenants with lawyers keep their homes more often?',
    kind: 'Paper',
    author: 'Mike Cassidy and Janet Currie',
    year: '2023',
    url: 'https://ideas.repec.org/a/eee/pubeco/v222y2023ics0047272723000269.html',
    notes: ['warlords', 'protection-cartel'],
    locator:
      'Journal of Public Economics 222, 2023, article 104844. Abstract, address-level court data for 2016–19.',
    finding:
      'As New York City expanded free legal representation, tenants who gained counsel faced smaller monetary judgments and a lower risk of eviction.',
    limit:
      'The comparison depends on separating the rollout from other local changes. Defending a lease leaves the separate question of enforcing a claim against a guard.',
  },
  {
    id: 'review-wage-floor',
    title: 'Can hiring fall while employment holds steady?',
    kind: 'Paper',
    author: 'Arindrajit Dube, T. William Lester and Michael Reich',
    year: '2016',
    url: 'https://ideas.repec.org/a/ucp/jlabec/doi10.1086-685449.html',
    notes: ['minimum-wage', 'monopsony', 'unions'],
    locator:
      'Journal of Labor Economics 34(3), 2016, pp. 663–704. Abstract, US state boundary comparisons.',
    finding:
      'Where minimum wages rose, hires and separations among affected workers fell, especially for workers with short tenure. The authors detected little change in total employment.',
    limit:
      'The data reveal no change in time without a job around measured transitions. Someone who never entered the workplace could still have faced a different set of vacancies.',
  },
  {
    id: 'reply-wage-floor',
    title: 'Does paying for travel change the jobs people find?',
    kind: 'Paper',
    author: 'Simon Franklin',
    year: '2018',
    url: 'https://ideas.repec.org/a/wly/econjl/v128y2018i614p2353-2379.html',
    notes: ['minimum-wage', 'monopsony'],
    locator:
      'The Economic Journal 128(614), 2018, pp. 2353–2379. Abstract, transport experiment in urban Ethiopia.',
    finding:
      'Young unemployed people assigned travel subsidies searched harder and were more likely to find permanent work. Temporary work fell in the short run.',
    limit:
      'This experiment varied the cost of looking for work. Whether a stronger alternative for an employed worker changes the effect of a wage floor remains open.',
  },
  {
    id: 'review-industrial-wages',
    title: 'How much of London’s property value depended on rail?',
    kind: 'Paper',
    author: 'Stephan Heblich, Stephen J. Redding and Daniel M. Sturm',
    year: '2020',
    url: 'https://ideas.repec.org/a/oup/qjecon/v135y2020i4p2059-2133..html',
    notes: ['factory-wages', 'inequality', 'exploitation'],
    locator:
      'The Quarterly Journal of Economics 135(4), 2020, pp. 2059–2133. Abstract, data for 1801–1921 and railway simulations.',
    finding:
      'Removing the railway network in the authors’ model lowers London’s population by up to 51.5% and the value of its land and buildings by up to 53.3%.',
    limit:
      'The whole city changes in this exercise. Those percentages cannot tell a tenant how much of her raise the landlord collected for the same room.',
  },
  {
    id: 'reply-industrial-wages',
    title: 'Where did a rise in earnings push house prices up most?',
    kind: 'Paper',
    author: 'Christian A. L. Hilber and Wouter Vermeulen',
    year: '2016',
    url: 'https://ideas.repec.org/a/wly/econjl/v126y2016i591p358-405.html',
    notes: ['factory-wages', 'inequality'],
    locator:
      'The Economic Journal 126(591), 2016, pp. 358–405. Abstract, 353 English planning authorities in 1974–2008.',
    finding:
      'Tighter regulatory constraints increased the response of house prices to earnings. A scarcity of buildable land mattered mostly in heavily urbanized areas.',
    limit:
      'Policy changes, voting patterns and historical density help distinguish constraints. Modern sale prices leave nineteenth-century room rents and crowding unmeasured.',
  },
  {
    id: 'review-unequal-exchange',
    title: 'Who gained from pressure on Indonesian exporters?',
    kind: 'Paper',
    author: 'Ann Harrison and Jason Scorse',
    year: '2010',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.100.1.247',
    notes: ['exploitation', 'trade-shock', 'inequality', 'factory-wages'],
    locator:
      'American Economic Review 100(1), 2010, pp. 247–273. Abstract, wage growth before and after the campaigns of the 1990s.',
    finding:
      'Real wages rose in targeted enterprises. The authors found no statistically significant effect on overall employment but did find falling profits and a higher risk of closure for smaller plants.',
    limit:
      'Export demand could have changed differently across sectors. Factory outcomes alone cannot reveal which orders moved after workers organized.',
  },
  {
    id: 'reply-unequal-exchange',
    title: 'Can a buyer make a supplier’s factory safer?',
    kind: 'Paper',
    author: 'Laura Boudreau',
    year: '2024',
    url: 'https://www.econometricsociety.org/publications/econometrica/2024/07/01/Multinational-Enforcement-of-Labor-Law-Experimental-Evidence-on-Strengthening-Occupational-Safety-and-Health-Committees',
    notes: ['exploitation', 'trade-shock', 'factory-wages'],
    locator:
      'Econometrica 92(4), 2024, pp. 1269–1308. Abstract, 29 buyers and 84 supplier factories.',
    finding:
      'Buyers enforced the safety committee requirement at a randomly selected half of the suppliers. Objective measures improved modestly, with gains concentrated in better managed plants.',
    limit:
      'The experiment varied enforcement of an existing law. It leaves open how independent organizing would fare if suppliers had more buyers to choose from.',
  },
  {
    id: 'review-poverty-counts',
    title: 'Did Mexican families face fewer catastrophic bills?',
    kind: 'Paper',
    author: 'Gary King and colleagues',
    year: '2009',
    url: 'https://europepmc.org/article/MED/19359034',
    notes: ['poverty', 'welfare-comparisons', 'historical-comparison'],
    locator:
      'The Lancet 373(9673), 2009, pp. 1447–1454. Abstract, ten-month follow-up of 50 matched pairs of areas.',
    finding:
      'Random assignment to the insurance expansion reduced the risk of catastrophic health spending by an estimated 1.9 percentage points overall and 3 points among poor households.',
    limit:
      'The program combined enrollment efforts with improvements to facilities. The researchers detected no change in health or service use over this short period.',
  },
  {
    id: 'reply-poverty-counts',
    title: 'What price would patients put on insurance?',
    kind: 'Paper',
    author: 'Amy Finkelstein, Nathaniel Hendren and Erzo F. P. Luttmer',
    year: '2019',
    url: 'https://ideas.repec.org/a/ucp/jpolec/doi10.1086-702238.html',
    notes: ['poverty', 'welfare-comparisons'],
    locator:
      'Journal of Political Economy 127(6), 2019, pp. 2836–2874. Abstract, alternative valuations of Oregon Medicaid coverage.',
    finding:
      'Different methods put uninsured adults’ willingness to pay at $0.50 to $1.20 per dollar of resources used to provide insurance. Estimates varied especially for protection against risk.',
    limit:
      'A household’s budget limits its willingness to pay. These estimates give no single price for adding a public service to the incomes of families elsewhere.',
  },
  {
    id: 'review-care-services',
    title: 'Who values a workplace nursery?',
    kind: 'Paper',
    author: 'Rachel Connelly, Deborah S. DeGraff and Rachel A. Willis',
    year: '2004',
    url: 'https://openalex.org/works/W2083393684',
    notes: ['service-quality', 'poverty', 'school-choice'],
    locator:
      'Industrial Relations 43(4), 2004, pp. 759–792. Abstract, contingent valuation at three firms.',
    finding:
      'Even employees without young children appeared to value the presence of a child care center. Recent hires valued it more than longer-serving workers.',
    limit:
      'Survey answers leave open what people would actually pay and whether losing access to care would stop them from taking a different job.',
  },
  {
    id: 'reply-care-services',
    title: 'Did losing insurance deter job changes?',
    kind: 'Paper',
    author: 'Brigitte C. Madrian',
    year: '1994',
    url: 'https://ideas.repec.org/a/oup/qjecon/v109y1994i1p27-54..html',
    notes: ['service-quality', 'poverty'],
    locator:
      'The Quarterly Journal of Economics 109(1), 1994, pp. 27–54. Abstract, 1987 National Medical Expenditure Survey.',
    finding:
      'Comparing workers with different medical expenses and insurance arrangements, Madrian estimated that the risk of losing coverage cut annual voluntary turnover among covered employees from 16% to 12%.',
    limit:
      'Medical costs may affect mobility directly. Rules for preexisting health conditions differ from waiting lists for child care, so the estimate cannot be carried across.',
  },
  {
    id: 'review-czech-leave',
    title: 'Did job protection help mothers return to the same firm?',
    kind: 'Paper',
    author: 'Michael Baker and Kevin Milligan',
    year: '2008',
    url: 'https://ideas.repec.org/a/ucp/jlabec/v26y2008i4p655-691.html',
    notes: ['discrimination', 'workers', 'school-choice', 'inequality'],
    locator:
      'Journal of Labor Economics 26(4), 2008, pp. 655–691. Abstract, introduction and extension of Canadian maternity leave rights.',
    finding:
      'Entitlements of 17–18 weeks barely changed time away from work. Longer entitlements increased it. All the provisions examined improved continuity with the previous employer.',
    limit:
      'The study concerns returns to employment in Canada. A fourth protected year in Czechia could involve quite different staffing costs and alternatives for care.',
  },
  {
    id: 'reply-czech-leave',
    title: 'How do payments and job protection work together?',
    kind: 'Paper',
    author: 'Rafael Lalive, Analía Schlosser, Andreas Steinhauer and Josef Zweimüller',
    year: '2014',
    url: 'https://ideas.repec.org/a/oup/restud/v81y2014i1p219-265.html',
    notes: ['discrimination', 'workers', 'school-choice', 'inequality'],
    locator:
      'The Review of Economic Studies 81(1), 2014, pp. 219–265. Abstract, Austrian return patterns and a model of job search.',
    finding:
      'Longer benefits delayed returns especially while jobs were protected. The researchers found little evidence that the extra time away harmed mothers’ medium-term labor market outcomes.',
    limit:
      'The ranking of alternative policy combinations depends on the model. A return to the same employer also leaves the child’s later schooling unmeasured.',
  },
]
