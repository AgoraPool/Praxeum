import type { Evidence } from './archiveType.ts'

export const historyEvidence: Evidence[] = [
  {
    id: 'evidence-business-hitler',
    title: 'The value of connections in Berlin',
    kind: 'Historical study',
    author: 'Thomas Ferguson and Hans-Joachim Voth',
    year: '2008',
    url: 'https://ideas.repec.org/a/oup/qjecon/v123y2008i1p101-137..html',
    locator:
      'Quarterly Journal of Economics 123 (2008), pp. 101–137, abstract. January–March 1933.',
    finding:
      'About one firm in seven in the sample had substantive Nazi links. Connected shares outperformed unconnected ones by 5–8% between January and March 1933. Adjusting for industry mix did not erase the difference.',
    limit:
      'Investors could anticipate favors after an appointment they did nothing to secure. The premium cannot identify the political effect of a donation.',
    notes: ['historical-comparison', 'monopoly'],
  },
  {
    id: 'contrast-business-hitler',
    title: 'What changed when the broadcasts changed?',
    kind: 'Historical study',
    author:
      'Maja Adena, Ruben Enikolopov, Maria Petrova, Veronica Santarosa and Ekaterina Zhuravskaya',
    year: '2015',
    url: 'https://ideas.repec.org/a/oup/qjecon/v130y2015i4p1885-1939.html',
    locator:
      'Quarterly Journal of Economics 130 (2015), pp. 1885–1939, abstract on radio access and elections.',
    finding:
      'Where listeners could receive pro-government news under Weimar, Nazi popularity rose more slowly. When broadcasts switched sides after Hitler’s appointment, the electoral effect reversed.',
    limit:
      'This tests persuasion through a particular medium. It cannot apportion responsibility for the appointment among donors, voters and political elites.',
    notes: ['historical-comparison', 'monopoly'],
  },
  {
    id: 'evidence-capital-coups',
    title: 'Share prices at secret decisions',
    kind: 'Historical study',
    author: 'Arindrajit Dube, Ethan Kaplan and Suresh Naidu',
    year: '2011',
    url: 'https://ideas.repec.org/a/oup/qjecon/v126y2011i3p1375-1409.html',
    locator:
      'Quarterly Journal of Economics 126 (2011), pp. 1375–1409, abstract on authorizations.',
    finding:
      'Around secret coup authorizations the authors estimate a 9% abnormal return over four days for a fully nationalized firm, rising above 13% over sixteen days.',
    limit:
      'These overlapping windows measure investor expectations across cases. Gains can reveal advance information without showing that firms ordered an operation.',
    notes: ['historical-comparison', 'monopoly'],
  },
  {
    id: 'contrast-capital-coups',
    title: 'Who won the orders after intervention?',
    kind: 'Historical study',
    author: 'Daniel Berger, William Easterly, Nathan Nunn and Shanker Satyanath',
    year: '2013',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.103.2.863',
    locator:
      'American Economic Review 103 (2013), pp. 863–896, abstract on bilateral trade and procurement.',
    finding:
      'After CIA interventions affected countries imported more US goods, particularly where US producers had a comparative disadvantage. Exports to America showed no similar increase.',
    limit:
      'Government purchasing helps explain the pattern. Evidence of preferential trade after intervention leaves open why a specific government was targeted.',
    notes: ['historical-comparison', 'monopoly'],
  },
  {
    id: 'evidence-redlining',
    title: 'How appraisers assigned the worst grade',
    kind: 'Historical study',
    author: 'Price V. Fishback, Jessica LaVoice, Allison Shertzer and Randall P. Walsh',
    year: '2023',
    url: 'https://doi.org/10.1017/S0022050723000475',
    locator:
      'Journal of Economic History 83 (2023), pp. 1019–1056, abstract and counterfactual grades.',
    finding:
      'Across specifications the authors attribute at most 4–20% of the observed concentration of Black residents in D zones to direct racial bias in HOLC grading.',
    limit:
      'Earlier exclusion could shape income, housing quality and location before appraisers arrived. The estimate puts no ceiling on discrimination in housing as a whole.',
    notes: ['discrimination', 'housing-supply'],
  },
  {
    id: 'contrast-redlining',
    title: 'What happened across a grade boundary?',
    kind: 'Historical study',
    author: 'Daniel Aaronson, Daniel Hartley and Bhashkar Mazumder',
    year: '2021',
    url: 'https://www.aeaweb.org/articles?id=10.1257/pol.20190414',
    locator: 'AEJ: Economic Policy 13 (2021), pp. 355–392, abstract on boundaries and city size.',
    finding:
      'Comparisons near HOLC boundaries point to lower subsequent homeownership, house values and rents and greater segregation on the lower-graded side.',
    limit:
      'Other differences can coincide with a line. Even a causal neighborhood effect would leave the national wealth gap and the identity of each lender to be explained.',
    notes: ['discrimination', 'housing-supply'],
  },
  {
    id: 'evidence-wealth-dynasties',
    title: 'Wealth relative to yearly income',
    kind: 'Historical study',
    author: 'Thomas Piketty and Gabriel Zucman',
    year: '2014',
    url: 'https://gabriel-zucman.eu/files/PikettyZucman2014QJE.pdf',
    locator: 'Quarterly Journal of Economics 129 (2014), p. 1255, eight developed economies.',
    finding:
      'Across the eight economies, wealth rose from roughly two to three years of income around 1970 to four to six around 2010. The authors highlight asset prices and slower growth.',
    limit:
      'The ratio can rise even if each household keeps exactly the same percentage of total wealth. It cannot identify who inherited what.',
    notes: ['inequality', 'profits'],
  },
  {
    id: 'contrast-wealth-dynasties',
    title: 'Who owned US wealth in 2016?',
    kind: 'Historical study',
    author: 'Matthew Smith, Owen Zidar and Eric Zwick',
    year: '2023',
    url: 'https://ideas.repec.org/a/oup/qjecon/v138y2023i1p515-573..html',
    locator:
      'Quarterly Journal of Economics 138 (2023), pp. 515–573, abstract on estimates for 1989–2016.',
    finding:
      'Allowing for different investment yields, the authors estimate that the US top 1% share rose 6.6 percentage points to 33.7%. The share of the top 0.1% reached 15.7%.',
    limit:
      'The groups overlap. Turning taxable flows into property values requires estimates of yields. The shares do not track which heirs retained their rank.',
    notes: ['inequality', 'profits'],
    series: {
      unit: 'Share of US wealth in 2016 (%)',
      values: [
        ['Top 1%', 33.7],
        ['Top 0.1%', 15.7],
        ['Top 0.01%', 7.1],
      ],
    },
  },
]
