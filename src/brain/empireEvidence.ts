import type { Evidence } from './archiveType.ts'

export const empireEvidence: Evidence[] = [
  {
    id: 'evidence-atlantic-slavery',
    title: 'Where did British industry turn as Caribbean trade shifted?',
    kind: 'Historical study',
    author: 'Tâmis Parron',
    year: '2025',
    url: 'https://doi.org/10.1017/S0165115325100053',
    locator: 'Itinerario 49(2), 2025, pp. 316–335, discussion around note 41.',
    finding:
      'Parron traces changing trade routes as British industrial demand expanded. Cuban sugar exports rose from 16,000 tons in 1790 to 500,000 in 1850 as slavery expanded beyond the British West Indies.',
    limit:
      'These are Cuban exports to all destinations. They cannot establish how much British growth required slave labor.',
    notes: ['historical-comparison', 'exploitation'],
  },
  {
    id: 'contrast-atlantic-slavery',
    title: 'Was sugar unusually important to other British industries?',
    kind: 'Historical study',
    author: 'David Eltis and Stanley L. Engerman',
    year: '2000',
    url: 'https://doi.org/10.1017/S0022050700024670',
    locator: 'Journal of Economic History 60(1), 2000, pp. 123–144, abstract.',
    finding:
      'Including the British Caribbean in the domestic economy, Eltis and Engerman find no exceptionally large contribution from sugar cultivation or slave trading by value added or links to other industries.',
    limit:
      'Industry shares cannot reveal what would happen to a town whose only source of new finance disappeared.',
    notes: ['historical-comparison', 'exploitation'],
  },
  {
    id: 'evidence-congo-concessions',
    title: 'Did old rubber boundaries leave lasting differences?',
    kind: 'Paper',
    author: 'Sara Lowes and Eduardo Montero',
    year: '2021',
    url: 'https://ideas.repec.org/a/oup/qjecon/v136y2021i4p2047-2091..html',
    locator: 'Quarterly Journal of Economics 136(4), 2021, pp. 2047–2091, abstract.',
    finding:
      'A boundary study finds worse schooling, health and wealth inside former concessions. Separate survey and experimental evidence points to less accountable chiefs alongside greater trust and support for sharing.',
    limit:
      'The comparison requires similar underlying conditions near the boundary. It cannot separate commercial ownership from the power to enforce quotas.',
    notes: ['warlords', 'protection-cartel', 'historical-comparison', 'monopoly'],
  },
  {
    id: 'contrast-congo-concessions',
    title: 'Why did compulsory rubber collection break down at Abir?',
    kind: 'Historical study',
    author: 'Robert Harms',
    year: '1975',
    url: 'https://doi.org/10.1017/S0021853700014110',
    locator: 'Journal of African History 16(1), 1975, pp. 73–88, published extract.',
    finding:
      'Harms traces how depleted areas merged and production fell. He places the breakdown by 1906, before European pressure for reform could fully account for it.',
    limit:
      'Timing at one concession does not establish how much reform campaigns changed enforcement elsewhere.',
    notes: ['warlords', 'historical-comparison', 'resource-depletion'],
  },
  {
    id: 'evidence-india-industry',
    title: 'When did Indian manufacturing start losing ground?',
    kind: 'Historical study',
    author: 'David Clingingsmith and Jeffrey G. Williamson',
    year: '2008',
    url: 'https://ideas.repec.org/a/eee/exehis/v45y2008i3p209-234.html',
    locator: 'Explorations in Economic History 45(3), 2008, pp. 209–234, abstract.',
    finding:
      'A three-sector model and reconstructed relative prices point to local supply pressures as early as 1700. The authors place the sharpest deindustrialization around 1750–1860.',
    limit:
      'A shift in grain prices relative to cloth can reflect several shocks. The timing cannot establish what an independent Indian government would have done.',
    notes: ['trade-shock', 'tariffs', 'infant-industries', 'historical-comparison'],
  },
  {
    id: 'contrast-india-industry',
    title: 'How did expensive British labor become competitive?',
    kind: 'Historical study',
    author: 'Stephen Broadberry and Bishnupriya Gupta',
    year: '2009',
    url: 'https://ideas.repec.org/a/bla/ehsrev/v62y2009i2p279-305.html',
    locator: 'Economic History Review 62(2), 2009, pp. 279–305, abstract.',
    finding:
      'Early eighteenth-century British wages exceeded four times those in India. Broadberry and Gupta argue this encouraged mechanization, while rising cotton costs delayed the full competitive shift until after the Napoleonic Wars.',
    limit:
      'The cost comparison cannot tell us whether displaced spinners found equally attractive work or who captured the savings on cloth.',
    notes: ['trade-shock', 'factory-wages', 'automation'],
  },
  {
    id: 'evidence-unequal-exchange',
    title: 'How much Southern work serves Northern demand?',
    kind: 'Paper',
    author: 'Jason Hickel, Morena Hanbury Lemos and Felix Barbour',
    year: '2024',
    url: 'https://www.nature.com/articles/s41467-024-49687-y',
    locator:
      'Nature Communications 15, 2024, article 6298, figures 3–4 and 6, methods on EXIOBASE.',
    finding:
      'The authors estimate that in 2021 the North imported a net 826 billion hours of Southern labor through goods and services. Paying Northern wages by skill for those hours would cost €16.9 trillion.',
    limit:
      'Later years use projections. The value at Northern wages cannot tell us what workers would earn with more bargaining power.',
    notes: ['exploitation', 'trade-shock', 'inequality', 'factory-wages'],
  },
  {
    id: 'contrast-unequal-exchange',
    title: 'Did Egyptian rug makers benefit from export orders?',
    kind: 'Paper',
    author: 'David Atkin, Amit K. Khandelwal and Adam Osman',
    year: '2017',
    url: 'https://ideas.repec.org/a/oup/qjecon/v132y2017i2p551-615..html',
    locator:
      'Quarterly Journal of Economics 132(2), 2017, pp. 551–615, abstract and standardized rug test.',
    finding:
      'Randomly offered access to foreign orders raised reported profits by 16–26 percent relative to controls. Producers made fewer units per hour overall but achieved higher quality on an identical task in similar time.',
    limit:
      'Firm profits need not pass through to employees. The experiment compares access with no offer, leaving a bargain with more rival buyers untested.',
    notes: ['exploitation', 'trade-shock', 'inequality', 'factory-wages'],
  },
  {
    id: 'evidence-poverty-counts',
    title: 'Could a historical daily wage support a family?',
    kind: 'Historical study',
    author: 'Dylan Sullivan and Jason Hickel',
    year: '2023',
    url: 'https://ideas.repec.org/a/eee/wdevel/v161y2023ics0305750x22002169.html',
    locator: 'World Development 161, 2023, article 106026, abstract, conclusions 1–3.',
    finding:
      'Reviewing five regions, Sullivan and Hickel question the claim that 90 percent lived in extreme poverty before the nineteenth century. They report lower wages, shorter stature and higher premature mortality around integration into the capitalist world economy.',
    limit:
      'The urban wage comparison assumes work for 250 days a year to support four people. It cannot recover every household’s actual income or separate market access from colonial seizure.',
    notes: ['poverty', 'welfare-comparisons', 'historical-comparison'],
  },
  {
    id: 'contrast-poverty-counts',
    title: 'How much did survey-based poverty fall from 1981 to 2005?',
    kind: 'Paper',
    author: 'Shaohua Chen and Martin Ravallion',
    year: '2010',
    url: 'https://ideas.repec.org/a/oup/qjecon/v125y2010i4p1577-1625..html',
    locator: 'Quarterly Journal of Economics 125(4), 2010, pp. 1577–1625, abstract.',
    finding:
      'Combining nearly 700 household surveys with new prices and national poverty lines, Chen and Ravallion estimate a fall from 52 to 25 percent in the developing world. Regional progress varied widely.',
    limit:
      'Both endpoints use the study’s own poverty standard. The estimates cannot identify which changes in markets, public services or technology caused the decline.',
    notes: ['poverty', 'welfare-comparisons', 'historical-comparison'],
    series: {
      unit: 'Developing world below the study’s poverty line, percent',
      values: [
        ['1981', 52],
        ['2005', 25],
      ],
    },
  },
]
