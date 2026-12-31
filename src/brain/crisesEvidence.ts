import type { Evidence } from './archiveType.ts'

export const crisesEvidence: Evidence[] = [
  {
    id: 'evidence-chile-reforms',
    title: 'Did Chilean plants improve as imports rose?',
    kind: 'Paper',
    author: 'Nina Pavcnik',
    year: '2002',
    url: 'https://ideas.repec.org/a/oup/restud/v69y2002i1p245-276.html',
    locator:
      'The Review of Economic Studies 69(1), 2002, pp. 245–276. Abstract on Chilean manufacturing, plant exit and comparisons between sectors.',
    finding:
      'Pavcnik accounts for plant exit in estimating productivity. She finds improvements within plants facing import competition as well as shifts of output and resources toward more efficient producers.',
    limit:
      'A manufacturing productivity measure leaves out much of household welfare. It cannot establish that dictatorship was necessary for trade reform.',
    notes: ['privatization', 'tariffs'],
  },
  {
    id: 'contrast-chile-reforms',
    title: 'How did Chile fare against a weighted comparison?',
    kind: 'Paper',
    author: 'Edwar E. Escalante',
    year: '2022',
    url: 'https://doi.org/10.1017/lar.2022.54',
    locator:
      'Latin American Research Review 57(4), 2022, pp. 831–847. “Results analysis” and the expansion of the donor pool and pretreatment period.',
    finding:
      'Escalante combines other economies to approximate Chile’s earlier path. Income per capita lagged the synthetic comparison for at least the first fifteen years of military rule. The broad result survives alternative comparison sets.',
    limit:
      'The comparison combines many simultaneous changes. Inherited instability and the banking crisis complicate attribution to particular policies.',
    notes: ['privatization', 'transition', 'inequality'],
  },
  {
    id: 'evidence-depression-slump',
    title: 'Which purchases stopped after the crash?',
    kind: 'Paper',
    author: 'Christina D. Romer',
    year: '1990',
    url: 'https://ideas.repec.org/a/oup/qjecon/v105y1990i3p597-624..html',
    locator:
      'The Quarterly Journal of Economics 105(3), 1990, pp. 597–624. Abstract on late 1929 spending and prewar volatility.',
    finding:
      'Spending on consumer durables fell sharply while spending on perishables rose slightly. Romer also finds an inverse prewar relationship between stock market volatility and durable goods production.',
    limit:
      'The evidence supports postponement under uncertainty. It cannot explain the entire contraction through 1933 or establish that a general glut is inevitable.',
    notes: ['recession', 'expectations'],
  },
  {
    id: 'contrast-depression-slump',
    title: 'Did faster emergency loans matter in Mississippi?',
    kind: 'Paper',
    author: 'Gary Richardson and William Troost',
    year: '2009',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v117y2009i6p1031-1073.html',
    locator:
      'Journal of Political Economy 117(6), 2009, pp. 1031–1073. Abstract comparing the two Federal Reserve districts in Mississippi during the 1930 panic.',
    finding:
      'Atlanta expedited emergency lending while St. Louis held back. On the Atlanta side more banks survived, credit held up better and commerce contracted less.',
    limit:
      'The boundary helps compare responses within one state. It cannot isolate every local difference or measure the long-run incentives of a standing rescue commitment.',
    notes: ['recession', 'bank-runs'],
  },
  {
    id: 'evidence-mortgage-crisis',
    title: 'Did easier mortgage sales predict more defaults?',
    kind: 'Paper',
    author: 'Benjamin J. Keys, Tanmoy Mukherjee, Amit Seru and Vikrant Vig',
    year: '2010',
    url: 'https://ideas.repec.org/a/oup/qjecon/v125y2010i1p307-362..html',
    locator:
      'The Quarterly Journal of Economics 125(1), 2010, pp. 307–362. Abstract on a lending threshold within securitized US subprime mortgages.',
    finding:
      'Near the threshold, the authors report about 10–25% more defaults in the group easier to securitize at similar risk. The difference appears where screening can uncover information hard to quantify.',
    limit:
      'This is a relative comparison conditional on securitization. A cutoff also used by lenders to change their own screening can undermine the causal inference.',
    notes: ['recession', 'fraud'],
  },
  {
    id: 'contrast-mortgage-crisis',
    title: 'What else changed at the credit score cutoff?',
    kind: 'Paper',
    author: 'Ryan Bubb and Alex Kaufman',
    year: '2014',
    url: 'https://ideas.repec.org/a/eee/moneco/v63y2014icp1-18.html',
    locator:
      'Journal of Monetary Economics 63, 2014, pp. 1–18. Abstract on the origins of credit score rules and loan-level evidence.',
    finding:
      'Bubb and Kaufman trace cutoffs to lenders’ own underwriting guidelines. Screening changed at some cutoffs without a change in the probability of securitization.',
    limit:
      'This weakens the case for using score cutoffs to identify the effect of loan sales. It leaves open whether a seller with less money at stake neglects checks elsewhere.',
    notes: ['recession', 'fraud'],
  },
  {
    id: 'evidence-russian-privatization',
    title: 'Did men face higher mortality in fast-privatizing towns?',
    kind: 'Paper',
    author: 'Aytalina Azarova and colleagues',
    year: '2017',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5459934/',
    locator:
      'The Lancet Public Health 2(5), 2017, pp. e231–e238. Table 2, model 3, men aged 20–69 in 1992–1998.',
    finding:
      'Family interviews in ten pairs of towns suggest 13% higher male mortality with rapid privatization after adjustment for measured differences including drinking and deprivation. The 95% confidence interval runs from 1% to 26% higher.',
    limit:
      'Migration and retrospective reporting can affect the comparison. The study estimates a local association and cannot assign all excess Russian deaths to privatization.',
    notes: ['transition', 'privatization'],
  },
  {
    id: 'contrast-russian-privatization',
    title: 'Why did mortality rebound unevenly across Russia?',
    kind: 'Paper',
    author: 'Jay Bhattacharya, Christina Gathmann and Grant Miller',
    year: '2013',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3818525/',
    locator:
      'American Economic Journal: Applied Economics 5(2), 2013, pp. 232–260. Figure 2 and table 3 compare regions by drinking before the campaign.',
    finding:
      'Regions with higher prior alcohol consumption experienced larger mortality declines during the Soviet anti-alcohol campaign and larger increases in 1990–1994. The authors argue that the campaign’s end helps explain the reversal.',
    limit:
      'Prior consumption is a proxy for exposure. Regional evidence cannot rule out harm from specific local sales, job losses or interruptions to services.',
    notes: ['transition', 'privatization', 'drug-prohibition'],
  },
]
