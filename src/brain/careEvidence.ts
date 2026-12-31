import type { Evidence } from './archiveType.ts'

export const careEvidence: Evidence[] = [
  {
    id: 'evidence-unpaid-care',
    title: 'What would household services add to the accounts?',
    kind: 'Paper',
    author: 'J. Steven Landefeld, Barbara M. Fraumeni and Cindy M. Vojtech',
    year: '2009',
    url: 'https://www.roiw.org/2009/2009-9.pdf',
    locator: 'Review of Income and Wealth 55(2), 2009, pp. 205–225. Section 4.2, p. 214.',
    finding:
      'The authors valued nonmarket household services at the equivalent of 31% of conventional US GDP in 1965 and 19% in 2004 using time surveys and wage estimates.',
    limit:
      'The estimates include cooking and cleaning as well as care. Valuing these services does not establish who should pay for them.',
    notes: ['exploitation', 'opportunity-cost', 'welfare-comparisons'],
  },
  {
    id: 'contrast-unpaid-care',
    title: 'Do mothers with higher wages spend less time on care?',
    kind: 'Paper',
    author: 'Jean Kimmel and Rachel Connelly',
    year: '2007',
    url: 'https://ideas.repec.org/a/uwp/jhriss/v42y2007i3p643-681.html',
    locator:
      'Journal of Human Resources 42(3), 2007, pp. 643–681. Abstract on US time surveys in 2003 and 2004.',
    finding:
      'In the authors’ joint model, higher wages go with more child caregiving time and less time for other household production and leisure.',
    limit:
      'These survey relationships cannot show how a particular mother would change her schedule after a raise.',
    notes: ['exploitation', 'opportunity-cost'],
  },
  {
    id: 'evidence-care-penalty',
    title: 'When did Danish parents’ earnings diverge?',
    kind: 'Paper',
    author: 'Henrik Kleven, Camille Landais and Jakob Egholt Søgaard',
    year: '2019',
    url: 'https://researchonline.lse.ac.uk/id/eprint/102364/1/app.20180010.pdf',
    locator:
      'American Economic Journal: Applied Economics 11(4), 2019, pp. 181–209. Figure 1A, p. 190.',
    finding:
      'Ten years after first childbirth, the estimated earnings penalty for women relative to men was 19.4%. Employment, hours and wage rates all contributed.',
    limit:
      'The estimate includes subsequent children. It cannot separate discrimination in equal jobs from every change in work, family decisions and constraints.',
    notes: ['discrimination', 'work-or-starve'],
  },
  {
    id: 'contrast-care-penalty',
    title: 'Does it matter who receives child benefit?',
    kind: 'Paper',
    author: 'Shelly J. Lundberg, Robert A. Pollak and Terence J. Wales',
    year: '1997',
    url: 'https://ideas.repec.org/a/uwp/jhriss/v32y1997i3p463-480.html',
    locator:
      'Journal of Human Resources 32(3), 1997, pp. 463–480. Abstract on the UK Family Expenditure Survey.',
    finding:
      'The shift of income toward wives coincided with increased spending on women’s and children’s clothing relative to men’s clothing.',
    limit:
      'Relative clothing purchases test a prediction of complete income pooling. They do not measure each family member’s well-being directly.',
    notes: ['discrimination', 'welfare-comparisons'],
  },
  {
    id: 'evidence-care-services',
    title: 'Norwegian preschool and later schooling',
    kind: 'Paper',
    author: 'Tarjei Havnes and Magne Mogstad',
    year: '2011',
    url: 'https://www.aeaweb.org/articles?id=10.1257/pol.3.2.97',
    locator:
      'American Economic Journal: Economic Policy 3(2), 2011, pp. 97–129. Publisher abstract on children’s long-run outcomes.',
    finding:
      'Comparing changes across municipalities, the authors estimated gains in education and later employment participation. Girls and children of less educated mothers appeared to benefit most.',
    limit:
      'The comparison relies on similar underlying trends. Results for Norway’s expansion do not guarantee benefits for every child or program.',
    notes: ['service-quality', 'school-choice', 'poverty'],
  },
  {
    id: 'contrast-care-services',
    title: 'Quebec’s child care expansion and family well-being',
    kind: 'Paper',
    author: 'Michael Baker, Jonathan Gruber and Kevin Milligan',
    year: '2008',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v116y2008i4p709-745.html',
    locator:
      'Journal of Political Economy 116(4), 2008, pp. 709–745. Abstract on maternal labor supply and child outcomes.',
    finding:
      'Use of child care and maternal labor supply rose. Several measures of child and family well-being deteriorated, including aggression and illness among children.',
    limit:
      'Concurrent policy changes and differences in earlier employment trends complicate attribution. The reform did not replace the same type of care in every household.',
    notes: ['service-quality', 'poverty'],
  },
]
