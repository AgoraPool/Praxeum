import type { Evidence } from './archiveType.ts'

export const transitionsEvidence: Evidence[] = [
  {
    id: 'review-bengal-famine',
    title: 'Which workers had access to subsidized supplies?',
    kind: 'Historical study',
    author: 'Senjuti Mallik',
    year: '2023',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9735018/',
    locator:
      'GeoJournal 88 (2023), pp. 3205–3221. Discussion of the Bengal Chamber of Commerce Foodstuffs Scheme and its introduction in August 1942.',
    finding:
      'Mallik identifies workers in high-priority war industries as principal beneficiaries of a scheme distributing supplies through employers. She interprets the arrangement as a means of keeping workers in those jobs.',
    limit:
      'This historical interpretation cannot establish how much each worker received or where an extra ton would otherwise have gone.',
    notes: ['historical-comparison', 'poverty'],
  },
  {
    id: 'reply-bengal-famine',
    title: 'Could a relief kitchen also serve a party?',
    kind: 'Historical study',
    author: 'Abhijit Sarkar',
    year: '2020',
    url: 'https://doi.org/10.1017/s0026749x19000192',
    locator:
      'Modern Asian Studies 54 (2020), pp. 2022–2086. Cambridge abstract on the Hindu Mahasabha and famine relief in 1943–44.',
    finding:
      'Using primary sources, Sarkar identifies class and caste bias in private relief and describes how the Hindu Mahasabha used famine activism to advance its political cause.',
    limit:
      'Partisan accusations about other groups require separate evidence. One organization cannot stand for every voluntary provider.',
    notes: ['poverty', 'historical-comparison', 'speculation'],
  },
  {
    id: 'review-cuba-health',
    title: 'Who was missing from the hypertension register?',
    kind: 'Paper',
    author: 'Nurys Armas Rojas and colleagues',
    year: '2019',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6365887/',
    locator:
      'The Lancet Public Health 4 (2019), pp. e107–e115. Table 2, overall row, 136,111 participants aged 35–79 at baseline.',
    finding:
      'Across five Cuban areas, 66.5% of participants with hypertension had a diagnosis. Pressure was controlled in 35.5% of treated participants and 17.9% of all those with hypertension.',
    limit:
      'The 1996–2002 baseline predates the training intervention. It does not show whether a loss of income caused any missed diagnosis.',
    notes: ['historical-comparison', 'service-quality'],
  },
  {
    id: 'reply-cuba-health',
    title: 'Can insurance narrow the spread of medical bills?',
    kind: 'Paper',
    author: 'Grant Miller, Diana Pinto and Marcos Vera-Hernández',
    year: '2013',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4208673/',
    locator:
      'American Economic Journal: Applied Economics 5 (2013), pp. 61–91. Tables 3 and 4, estimates near Colombian eligibility cutoffs.',
    finding:
      'The authors estimate less variation in out-of-pocket inpatient spending and a 29 percentage point increase in the probability of a preventive physician visit over the previous year under subsidized coverage.',
    limit:
      'Enrollment was imperfectly predicted by reconstructed eligibility. The study compares access to one program and cannot isolate the effect of public ownership of hospitals.',
    notes: ['service-quality', 'historical-comparison'],
  },
  {
    id: 'review-grain-famine',
    title: 'Which Ukrainian regions received early food aid?',
    kind: 'Historical study',
    author: 'Oleh Wolowyna and colleagues',
    year: '2016',
    url: 'https://doi.org/10.25336/P6KC7Q',
    locator:
      'Canadian Studies in Population 43 (2016), pp. 193–194. Regional allocations of food, mainly grain, February–July 1933.',
    finding:
      'Recorded aid per rural resident amounted to 22.3 kg in Odesa region and 3.9 kg in Kyiv region. Assistance reached Odesa earlier and the region had a lower June peak in rural excess mortality.',
    limit:
      'Aid depended partly on the ability to work. A regional average is a poor guide to a starving child’s ration and cannot isolate a causal effect.',
    notes: ['historical-comparison', 'work-or-starve'],
  },
  {
    id: 'reply-grain-famine',
    title: 'Did procurement rank regions by mortality?',
    kind: 'Historical study',
    author: 'Nataliia Levchuk and colleagues',
    year: '2020',
    url: 'https://doi.org/10.1017/nps.2019.55',
    locator:
      'Nationalities Papers 48 (2020), table 4 and p. 507. Grain from collective and independent farms in 1932 and rural excess deaths in 1932–34.',
    finding:
      'The Lower Volga had higher grain procurement per rural resident than Soviet Ukraine but fewer excess deaths per thousand rural residents. The authors question why a supply argument specific to Kyiv should explain losses in Kharkiv too.',
    limit:
      'Large regions differed in yields, alternative foods, reserves and relief. Procurement per person cannot measure the food a household retained.',
    notes: ['historical-comparison', 'taxation', 'knowledge'],
  },
  {
    id: 'review-lenin-retreat',
    title: 'Could a worker rely on the official ration?',
    kind: 'Historical study',
    author: 'Mikhail Khodyakov',
    year: '2021',
    url: 'https://openalex.org/W3152415785',
    locator:
      'Quaestio Rossica 9 (2021), pp. 169–187. English abstract on records of the Russian State Archive of the Economy.',
    finding:
      'Khodyakov describes a commission drawing up monthly factory lists and reserving supplies for workers. Even the official norms fell short of needs and distribution sometimes fell short of the norms.',
    limit:
      'An administrative shortfall says little about what households could obtain by barter or from relatives.',
    notes: ['transition', 'historical-comparison'],
  },
  {
    id: 'reply-lenin-retreat',
    title: 'Payment for work or protection against hunger?',
    kind: 'Historical study',
    author: 'Ryu Han-su (류한수)',
    year: '2012',
    url: 'https://doi.org/10.22414/rusins.2012.22.2.235',
    locator:
      'Russian Studies 22 (2012), pp. 235–258. Korea Citation Index, English abstract on Petrograd in 1918–21.',
    finding:
      'Ryu finds that workers excluded from higher rations challenged the ranking of trades. Some demanded equal rations as a matter of social protection.',
    limit:
      'Claims made by organized workers cannot establish the incidence of hunger among their dependants or among households outside factories.',
    notes: ['transition', 'historical-comparison'],
  },
  {
    id: 'review-mao-leap',
    title: 'Which officials had local roots?',
    kind: 'Historical study',
    author: 'Mingxing Liu, Victor Shih and Dong Zhang',
    year: '2023',
    url: 'https://openalex.org/W4294716480',
    locator:
      'Political Research Quarterly 76 (2023), pp. 1058–1073. Abstract via OpenAlex, provincial comparison during the Great Famine.',
    finding:
      'Using over 400 biographies and a generalized difference-in-differences design, Liu and colleagues associate stronger local representation with lower mortality and stronger ties to the centre with higher mortality.',
    limit:
      'The comparison relies on provinces having comparable underlying mortality trends. Earlier regional conflicts could have shaped both appointments and vulnerability.',
    notes: ['knowledge', 'historical-comparison'],
  },
  {
    id: 'reply-mao-leap',
    title: 'Where did grain go on its return journey?',
    kind: 'Historical study',
    author: 'James Kai-sing Kung and Titi Zhou',
    year: '2021',
    url: 'https://ideas.repec.org/a/eee/jcecon/v49y2021i1p22-37.html',
    locator:
      'Journal of Comparative Economics 49 (2021), pp. 22–37. RePEc abstract on the home regions of 181 Central Committee members.',
    finding:
      'The authors associate an additional committee member from a prefecture with fewer excess deaths there. The estimated link was stronger where the official worked in grain transfers. Counties with more such political connections tended to receive more grain for resale.',
    limit:
      'The comparison cannot establish whether a favored shipment drew on reserves or displaced another community’s delivery.',
    notes: ['knowledge', 'calculation', 'historical-comparison'],
  },
  {
    id: 'review-real-socialism',
    title: 'Can users and workers share a board?',
    kind: 'Paper',
    author: 'Catherine Leviten-Reid and Brett Fairbairn',
    year: '2011',
    url: 'https://library.uniteddiversity.coop/Cooperatives/Multi-Stakeholder_Co-ops/Multi-stakeholder_Governance_in_Cooperative_Organizations.pdf',
    locator:
      'Canadian Journal of Nonprofit and Social Economy Research 2 (2011), pp. 30–31. Review of four Québec cases.',
    finding:
      'Three of four boards had little reported conflict between groups. In two organizations worker members participated disproportionately at general meetings.',
    limit:
      'The case reports reveal little about excluded users, forgone investments or how a federation would handle compulsory transfers.',
    notes: ['workers', 'market-socialism'],
  },
  {
    id: 'reply-real-socialism',
    title: 'Did more worker control raise sales across Eroski?',
    kind: 'Paper',
    author: 'Saioa Arando, Monica Gago, Derek C. Jones and Takao Kato',
    year: '2015',
    url: 'https://ideas.repec.org/a/sae/ilrrev/v68y2015i2p398-425.html',
    locator:
      'ILR Review 68 (2015), pp. 398–425. RePEc abstract, 9,800 supermarket and 2,150 hypermarket monthly observations.',
    finding:
      'Cooperative hypermarkets had faster sales growth than those with more limited employee ownership. Across supermarkets as a whole the study found no significant performance difference between ownership types.',
    limit:
      'Differences in training and incentives accompany the different ownership forms. Sales growth alone cannot reveal who benefited from new investment.',
    notes: ['workers', 'market-socialism', 'calculation'],
  },
  {
    id: 'review-russian-privatization',
    title: 'When income falls, who cuts back on spirits?',
    kind: 'Paper',
    author: 'Francesca J. A. Perlman',
    year: '2010',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2997093/',
    locator:
      'BMC Public Health 10 (2010), 691. Table 3, Russian monitoring survey, men interviewed in 1996 and 1998.',
    finding:
      'Men who lost work were more likely to leave the frequent heavy drinking category. Drinking home-distilled spirits grew more common over the longer survey period.',
    limit:
      'The two interviews do not establish which changed first within the interval. The 1998 financial crisis differs from a local factory sale.',
    notes: ['transition', 'privatization'],
  },
  {
    id: 'reply-russian-privatization',
    title: 'Did drinking precede job loss?',
    kind: 'Paper',
    author: 'Sarah Cook, Bianca DeStavola, Lyudmila Saburova and David A. Leon',
    year: '2014',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3992905/',
    locator: 'Addiction 109 (2014), pp. 44–54. Table 3, model 3, 1,143 working men in Izhevsk.',
    finding:
      'For drinkers with a reported spell of continuous drunkenness lasting at least two days, the adjusted odds of later being without regular paid work were 3.08 times those for other drinkers.',
    limit:
      'Employment at the second interview cannot distinguish dismissal from retirement. Odds ratios differ from ratios of probabilities.',
    notes: ['privatization', 'transition'],
  },
]
