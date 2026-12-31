import type { Evidence } from './archiveType.ts'

export const ethicsEvidence: Evidence[] = [
  {
    id: 'bumblebee-alternatives',
    title: 'What does a bumblebee give up to avoid discomfort?',
    kind: 'Paper',
    author: 'Matilda Gibbons, Elisabetta Versace, Andrew Crump, Bartosz Baran and Lars Chittka',
    year: '2022',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9351458/',
    locator:
      'Motivational trade-offs and modulation of nociception in bumblebees, PNAS 119(31), e2205821119. See figure 1B and the discussion of learned cues.',
    finding:
      'In an experiment on feeding choices, bumblebees avoided a hot feeding site less often when the alternative offered less sugar. The researchers also found that bees used learned color cues. The quality of the alternative influenced the response to discomfort.',
    limit:
      'The results challenge a purely reflexive explanation. They do not measure conscious pain directly, establish a legal right or identify the best representative for an animal in court.',
    notes: ['animal-rights', 'falsifiability'],
  },
  {
    id: 'happy-elephant-hearing',
    title: 'Could a court hear a petition on Happy’s behalf?',
    kind: 'Historical document',
    author: 'New York Court of Appeals',
    year: '2022',
    url: 'https://www.nycourts.gov/reporter/3dseries/2022/2022_03859.htm',
    locator:
      'Matter of Nonhuman Rights Project, Inc. v Breheny, 38 NY3d 555 (2022), majority at pp. 565–566 and Judge Wilson’s dissent.',
    finding:
      'New York’s highest court held that the writ of habeas corpus protected human liberty and was unavailable to an elephant. Judge Wilson would have sent the case back for a hearing to weigh the disputed evidence before deciding Happy’s fate.',
    limit:
      'Rejecting this legal procedure did not show that the present enclosure was best for Happy. Nor would allowing a hearing have required moving her. The decision concerns a particular remedy under New York law.',
    notes: ['animal-rights', 'courts'],
  },
  {
    id: 'state-waiting-periods',
    title: 'Did waiting periods change different causes of death alike?',
    kind: 'Paper',
    author: 'Michael Luca, Deepak Malhotra and Christopher Poliquin',
    year: '2017',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5699026/',
    locator:
      'Handgun waiting periods reduce gun deaths, PNAS 114(46), tables 1 and 2. Compare the discussion of state-specific trends with supplementary table S3.',
    finding:
      'The authors compared US states over 1970–2014 and separately examined states affected by a temporary federal rule. They estimate about 17% fewer firearm homicides under waiting periods. Allowing a different underlying trend for each state weakened the result for suicide.',
    limit:
      'States may change other policies as they introduce a delay. A comparison of mortality rates cannot measure every successful defense, every nonfatal injury or the distribution of risk inside a household.',
    notes: ['guns', 'falsifiability'],
  },
  {
    id: 'authority-delegation',
    title: 'Who keeps control when delegation would pay?',
    kind: 'Paper',
    author: 'Ernst Fehr, Holger Herz and Tom Wilkening',
    year: '2013',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.103.4.1325',
    locator:
      'The Lure of Authority, American Economic Review 103(4), 2013, pp. 1325–1359. The publisher’s abstract reports choices in the delegation game and effort by each side.',
    finding:
      'Participants often kept control when delegation was in their material interest. The experiment also found that controlling participants exerted more effort than their financial incentives warranted, while many subordinates exerted less.',
    limit:
      'A preference for control in an experiment cannot tell us whether someone may exercise power over an unwilling stranger. Nor can an experiment overturn a logical result about all possible rankings.',
    notes: ['utility', 'workers', 'consent'],
  },
  {
    id: 'athens-taxi-bills',
    title: 'Who faces a detour and who gets a false bill?',
    kind: 'Paper',
    author: 'Loukas Balafoutas, Adrian Beck, Rudolf Kerschbamer and Matthias Sutter',
    year: '2013',
    url: 'https://ideas.repec.org/a/oup/restud/v80y2013i3p876-891.html',
    locator:
      'What Drives Taxi Drivers? The Review of Economic Studies 80(3), pp. 876–891. The journal abstract on RePEc separates route information, tariff knowledge and perceived income.',
    finding:
      'In an Athens field experiment, taxi passengers with less knowledge about routes experienced longer detours. Limited knowledge of local fares raised the likelihood of a manipulated bill by about fifteen percentage points. The authors found no comparable effect of perceived income.',
    limit:
      'A group difference cannot establish why one driver chose a longer route. Local traffic conditions, the agreed terms and evidence that a bill was altered still matter in an individual dispute.',
    notes: ['fraud', 'knowledge'],
  },
  {
    id: 'oklahoma-court-debt',
    title: 'When court debt leads to another warrant',
    kind: 'Paper',
    author: 'Devah Pager, Rebecca Goldstein, Helen Ho and Bruce Western',
    year: '2022',
    url: 'https://escholarship.org/content/qt90d7t4rv/qt90d7t4rv.pdf',
    locator:
      'Criminalizing Poverty, American Sociological Review 87(3). See figures 1 and 2, then table 3, Control Group Mean and 12-Month Treatment Effects.',
    finding:
      'Of 606 misdemeanor defendants in Oklahoma County, 295 were randomly assigned court debt relief and 311 to the control group. A new warrant was issued for 49.5% of controls within a year. Relief reduced that share by an estimated 12.9 percentage points. The study found no significant twelve-month difference in new criminal charges.',
    limit:
      'These were court obligations. Forgiving a victim’s claim would also change that victim’s finances. The study does not measure that loss, and a warrant alone cannot identify a new offense.',
    notes: ['punishment', 'restitution', 'poverty'],
  },
]
