import type { Evidence } from './archiveType.ts'

export const rightsEvidence: Evidence[] = [
  {
    id: 'protocol-civilian-review',
    title: 'Who can ask for an inquiry into harm to civilians?',
    kind: 'Historical document',
    author:
      'Diplomatic Conference on the Reaffirmation and Development of International Humanitarian Law Applicable in Armed Conflicts',
    year: '1977',
    url: 'https://www.ohchr.org/en/instruments-mechanisms/instruments/protocol-additional-geneva-conventions-12-august-1949-and',
    locator:
      'Additional Protocol I of 1977, article 90(2)(a) and (c)–(d). Compare article 91 on liability with the earlier rules in articles 51 and 57.',
    finding:
      'The International Fact-Finding Commission can inquire into alleged grave breaches and other serious violations. Parties can accept its competence in advance in relation to others accepting the same obligation. For other inquiries under paragraph 2(d), a request by a party requires consent from the other party or parties concerned.',
    limit:
      'This provision gives no individual family an unconditional right to start a commission inquiry. It concerns a specific treaty mechanism. It cannot settle which remedies are available in domestic courts or whether a particular family will receive compensation.',
    notes: ['civilian-immunity', 'restitution', 'nonmembers'],
  },
  {
    id: 'local-peacekeeping',
    title: 'Does local protection depend on who threatens civilians?',
    kind: 'Paper',
    author: 'Hanne Fjelde, Lisa Hultman and Desirée Nilsson',
    year: '2019',
    url: 'https://doi.org/10.1017/S0020818318000346',
    locator:
      'Protection Through Presence, International Organization 73(1), 2019, pp. 103–131. The publisher’s abstract describes the monthly geographic comparison and the proposed role of government consent.',
    finding:
      'The authors linked monthly locations of UN peacekeepers to the timing and location of civilian killings in Africa. They found stronger evidence for protection from rebel groups than from government forces. One proposed explanation is that access to civilians depends on the government whose conduct may need scrutiny.',
    limit:
      'Local presence is not randomly assigned. The abstract does not establish that consent alone accounts for the difference. Even a reduction in deaths cannot determine what level of risk an individual bystander has a duty to bear.',
    notes: ['civilian-immunity', 'defense'],
  },
  {
    id: 'exit-exam-earnings',
    title: 'Does the diploma itself raise earnings?',
    kind: 'Paper',
    author: 'Damon Clark and Paco Martorell',
    year: '2014',
    url: 'https://ideas.repec.org/a/ucp/jpolec/doi10.1086-675238.html',
    locator:
      'The Signaling Value of a High School Diploma, Journal of Political Economy 122(2), 2014, pp. 282–318. See the journal abstract on RePEc for the regression discontinuity design.',
    finding:
      'Clark and Martorell compared earnings among workers who narrowly passed or narrowly failed high school exit examinations. Near that boundary they found little evidence of a separate earnings advantage from the diploma as a signal to employers.',
    limit:
      'The interpretation relies on otherwise comparable candidates near the threshold and on what else changes when someone passes. The estimate cannot rule out a large gain from learning to read well or from a credential required in a particular occupation.',
    notes: ['curriculum', 'school-choice'],
  },
  {
    id: 'school-autonomy-panel',
    title: 'Where does school autonomy go with better results?',
    kind: 'Paper',
    author: 'Eric A. Hanushek, Susanne Link and Ludger Woessmann',
    year: '2013',
    url: 'https://ideas.repec.org/a/eee/deveco/v104y2013icp212-232.html',
    locator:
      'Does school autonomy make sense everywhere? Journal of Development Economics 104, 2013, pp. 212–232. See the abstract on RePEc for the sample and country fixed effects.',
    finding:
      'Across four PISA waves in 2000–2009, the researchers studied more than a million pupils in 42 countries. They tracked changes within each country in the share of schools making key decisions. Greater autonomy went with better achievement in developed, high-performing systems and worse achievement in developing, low-performing ones.',
    limit:
      'Country fixed effects account for stable differences between countries. Reforms introduced together can still be hard to separate. School discretion over operations differs from a pupil’s freedom to challenge the political views of a teacher.',
    notes: ['curriculum', 'school-freedom'],
  },
]
