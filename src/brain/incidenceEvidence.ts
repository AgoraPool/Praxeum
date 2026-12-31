import type { Evidence } from './archiveType.ts'

export const incidenceEvidence: Evidence[] = [
  {
    id: 'evidence-andean-mita',
    title: 'What happened to the communities that supplied miners?',
    kind: 'Historical study',
    author: 'Melissa Dell',
    year: '2010',
    url: 'https://dell.scholars.harvard.edu/sites/g/files/omnuum7696/files/dell/files/ecta8121_0.pdf',
    locator:
      'Econometrica 78 (2010), p. 1863 and the boundary estimates. Consumption comes from the 2001 survey.',
    finding:
      'Near the former draft boundary in Peru, Dell estimates about 25% lower household consumption and roughly six percentage points more stunting among schoolchildren on the obligated side.',
    limit:
      'The estimate concerns places near the boundary and depends on how similar their trajectories otherwise would have been. The consumption sample is small. Neither outcome measures profits in Europe.',
    notes: ['exploitation', 'historical-comparison'],
  },
  {
    id: 'contrast-andean-mita',
    title: 'Who controlled ore and its processing?',
    kind: 'Historical study',
    author: 'Rossana Barragán',
    year: '2017',
    url: 'https://doi.org/10.1215/00182168-3824041',
    locator:
      'Hispanic American Historical Review 97 (2017), pp. 193–222, abstract on Potosí through the eighteenth century.',
    finding:
      'Barragán describes how independent miners and small mills challenged Spanish owners’ control over production. Women refined and traded ore. Hired and coerced labor operated alongside one another.',
    limit:
      'Evidence that workers won control over part of production cannot tell us whether the original draft was voluntary or how much the sending villages lost.',
    notes: ['exploitation', 'historical-comparison'],
  },
  {
    id: 'evidence-convict-leasing',
    title: 'Where did Georgia imprison more Black men?',
    kind: 'Historical study',
    author: 'Christopher Muller',
    year: '2018',
    url: 'https://escholarship.org/content/qt0w11j3sq/qt0w11j3sq.pdf',
    locator: 'American Journal of Sociology 124 (2018), Table 3, 1880 census and prison records.',
    finding:
      'Comparing counties at the 90th and 10th percentiles of Black land value per person, Muller estimates over 50% higher probability of imprisonment for property crime among Black men in the higher group.',
    limit:
      'This is a county association. It cannot show that the particular men imprisoned owned land, how many were innocent or which stage of enforcement produced the gap.',
    notes: ['punishment', 'exploitation'],
  },
  {
    id: 'contrast-convict-leasing',
    title: 'What changed when the cotton pest arrived?',
    kind: 'Historical study',
    author: 'Christopher Muller and Daniel Schrage',
    year: '2021',
    url: 'https://escholarship.org/content/qt5jb7286v/qt5jb7286v.pdf?download=1',
    locator: 'American Journal of Sociology 127 (2021), Figure 2, Georgia, 1910–1925.',
    finding:
      'As the boll weevil spread across Georgia, the estimated rate of prison admissions of Black people for property crimes rose 36%. The authors find no statistically significant corresponding change for homicide.',
    limit:
      'Leasing had ended. The pest changed livelihoods as well as employers’ demand for labor. Counts of admissions alone cannot distinguish changes in offenses from selective enforcement.',
    notes: ['punishment', 'exploitation'],
  },
  {
    id: 'evidence-greek-bonds',
    title: 'How much debt relief did Greece obtain?',
    kind: 'Historical study',
    author: 'Jeromin Zettelmeyer, Christoph Trebesch and Mitu Gulati',
    year: '2013',
    url: 'https://ideas.repec.org/a/oup/ecpoli/v28y2013i75p513-563..html',
    locator:
      'Economic Policy 28 (2013), pp. 513–563, published abstract. See also working paper 13-8, p. 10.',
    finding:
      'The authors estimate debt relief exceeding half of Greek GDP in 2012. They also conclude that the timing and design limited the relief and put European taxpayers at risk.',
    limit:
      'GDP scales the authors’ estimate of relief. The 53.5% principal reduction uses a different denominator. Neither number gives the eventual cost to any household.',
    notes: ['public-debt', 'bank-runs'],
  },
  {
    id: 'contrast-greek-bonds',
    title: 'When did debt relief precede recovery?',
    kind: 'Historical study',
    author: 'Carmen M. Reinhart and Christoph Trebesch',
    year: '2016',
    url: 'https://ideas.repec.org/a/bla/jeurec/v14y2016i1p215-251.html',
    locator:
      'Journal of the European Economic Association 14 (2016), pp. 215–251, abstract. Samples cover 1920–1939 and 1978–2010.',
    finding:
      'Across the episodes studied, outright debt write-offs were followed by improved conditions. Maturity extensions or lower interest rates generally lacked the same pattern for growth and credit ratings.',
    limit:
      'The last sample ends before the Greek exchange. The papers share a coauthor. Recovery after a write-off tells us little about the distribution of losses within a country.',
    notes: ['public-debt', 'bank-runs'],
  },
  {
    id: 'evidence-czech-leave',
    title: 'Did mothers stay out of paid work permanently?',
    kind: 'Historical study',
    author: 'Alena Bičáková and Klára Kalíšková',
    year: '2019',
    url: 'https://ideas.repec.org/a/eee/labeco/v61y2019ics0927537119300739.html',
    locator:
      'Labour Economics 61 (2019), 101747. Result checked in the same authors’ 2024 article, introduction and §4.4, and their 2016 working paper.',
    finding:
      'Extending the allowance encouraged mothers to stay home past the third birthday. The difference in labor market attachment faded by school entry. Most had returned to the labor force by the time the youngest child was seven.',
    limit:
      'Returning to the labor force includes looking for work. It does not show that mothers recovered their previous jobs, pay or prospects for promotion.',
    notes: ['discrimination', 'workers'],
  },
  {
    id: 'contrast-czech-leave',
    title: 'What changed for the children as adults?',
    kind: 'Historical study',
    author: 'Alena Bičáková and Klára Kalíšková',
    year: '2024',
    url: 'https://link.springer.com/article/10.1007/s00148-024-01010-1',
    locator:
      'Journal of Population Economics 37 (2024), article 36, abstract and sections 4.2–4.3. The comparison is by eligibility.',
    finding:
      'The authors estimate a six percentage point drop in university enrollment at ages 21–22 among affected children and an eight point drop in completion by age 27. The effects were concentrated among children of less educated mothers.',
    limit:
      'The two studies share authors and a policy change. Families also delayed kindergarten entry. The estimate cannot isolate the value of an additional hour of parental attention.',
    notes: ['discrimination', 'workers'],
  },
]
