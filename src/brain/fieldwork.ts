import type { Note } from './types.ts'
import type { Evidence } from './archiveType.ts'

export const fieldworkNotes: Note[] = [
  {
    id: 'arbitration-blacklist',
    title: 'Can one lost arbitration shut a trader out of an entire industry?',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Fieldwork', 'Private ordering', 'Arbitration', 'Blacklists', 'Cotton trade'],
    claim:
      'Losing a case and refusing to honor the award are different events. A trade association can make the second costly by alerting other traders. The same network can spread a mistake.',
    objection:
      'I paid the award on Friday. On Monday a rival circulated last week’s list of defaulters. Three exchanges turned me away before anyone checked the date. How does my freedom to leave the association help?',
    reply:
      'Require a dated notice, a chance to challenge it and a correction sent to everyone who received the original. A registry that guarantees compensation for a false listing has a reason to check before publication. Test how quickly [[nonmembers|a trader outside the association]] can get a correction.',
    limit:
      'Those safeguards are proposals. In the cotton trade, several associations could act on the same default. An independent appeal means little if buyers keep using stale lists.',
    next: [
      ['rich-clients', 'Who picks the judges if my biggest rival pays their fees?'],
      ['protection-cartel', 'When does mutual enforcement become a cartel?'],
      ['informal-settlement', 'Could the threat of exclusion make me accept an unfair deal?'],
    ],
    readings: ['equal-justice', 'courts', 'restitution'],
  },
  {
    id: 'informal-settlement',
    title: 'If land disputes turn less violent, is the settlement fairer?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Fieldwork', 'Liberia', 'Land disputes', 'Mediation', 'Bargaining power'],
    claim:
      'A mediator can help neighbors agree on a boundary without a fight. A farmer who gives up a strip of land for fear of retaliation also produces a peaceful outcome. Count both violence and the security of each side’s claim.',
    objection:
      'The village elder’s relatives cultivate the disputed field. I signed the settlement because they control the only path to my farm. Why should a signature settle what I own?',
    reply:
      'Record the disputed boundary before talks begin. Offer each side confidential advice, preserve [[road-access|existing access rights]] while the case is heard and let either side seek independent review. Follow up with people who withdrew claims as well as those who signed.',
    limit:
      'A Liberian training experiment found less violence among respondents reporting land disputes. Evidence that political connections shaped whose rights felt safer was more tentative. The experiment did not test these specific safeguards.',
    next: [
      ['ownership', 'What if nobody can show a valid original title?'],
      ['nonmembers', 'How could I afford an independent hearing?'],
      ['arbitration-blacklist', 'Could I lose customers just for challenging an award?'],
    ],
    readings: ['equal-justice', 'ownership', 'courts'],
  },
  {
    id: 'crime-displacement',
    title: 'Does hiring guards just move theft to the next street?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Fieldwork',
      'Private policing',
      'Crime displacement',
      'Spillovers',
      'Neighborhood security',
    ],
    claim:
      'A patrol can deter theft or redirect it. An insurer covering both streets gains from fewer claims across the area and has less reason to reward a patrol that merely moves the losses.',
    objection:
      'Our shops lost four fewer bicycles this month. Across the crossing, a poorer block lost four more. The guard gets a bonus and the other block gets the bill.',
    reply:
      'Compare thefts inside and outside the patrol area with trends on similar streets elsewhere. Ask residents about losses they never reported. A shared contract could tie bonuses to the wider result and give [[nonmembers|uninsured neighbors]] a voice in the review.',
    limit:
      'Matching counts alone cannot show where the thieves went. Guards may also change reporting. Evidence from public patrols can inform the comparison, while the incentives of a private firm depend on its actual contract.',
    next: [
      ['externalities', 'Who counts the harm to my block when the contract is signed?'],
      ['free-rider', 'Why pay if next door’s patrol protects my shop too?'],
      ['warlords', 'What if the patrol refuses to leave?'],
    ],
    readings: ['warlords', 'public-goods', 'service-contracts'],
  },
  {
    id: 'tax-capacity',
    title: 'Can a city collect more by cutting a tax?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Fieldwork',
      'Tax compliance',
      'State capacity',
      'Property tax',
      'Laffer curve',
      'Kananga',
    ],
    claim:
      'Yes, if enough people start paying. When a fixed bill falls from $30 to $20, collections rise only if the number of payers grows by more than half, assuming full payment and unchanged collection costs.',
    objection:
      'Suppose ten households used to pay. Now fifteen pay. The city still gets $300. Why should the next household suddenly start paying?',
    reply:
      'A family with $24 available can now pay in full. A sixteenth payment brings receipts to $320. A randomized property tax experiment in Kananga found that lower bills drew in enough new payers to raise revenue at some rates. Stronger enforcement can change the result.',
    limit:
      'This comparison fixes the tax base and allows no partial payment. Finding the rate that maximizes receipts settles neither the [[taxation|right to collect]] nor how much the service is worth.',
    next: [
      ['taxation', 'Even if the city can collect more, what gives it the right?'],
      ['public-audits', 'How do I know the collector passed on my payment?'],
    ],
    readings: ['taxation', 'service-contracts'],
  },
]

export const fieldworkEvidence: Evidence[] = [
  {
    id: 'cotton-expulsion-survey',
    title: 'Would a cotton mill trade with an expelled merchant?',
    kind: 'Statistics',
    author: 'Lisa Bernstein',
    year: '2001',
    url: 'https://chicagounbound.uchicago.edu/cgi/viewcontent.cgi?article=10107&context=journal_articles',
    locator:
      'Private Commercial Law in the Cotton Industry, Michigan Law Review 99, p. 1767, especially notes 175 and 178. The chart groups the two responses that gave no general domestic answer.',
    finding:
      'Twelve of thirteen mills were willing to deal with an ordinary nonmember. Asked about an expelled merchant, six refused and three were reluctant. Three of four regional shippers’ associations treated willful refusal to honor another association’s award as grounds for suspension or expulsion.',
    limit:
      'These are stated intentions in a small survey. One mill did not answer and one commented only on Liverpool. The responses do not tell us how often expulsion followed a mistaken ruling.',
    notes: ['arbitration-blacklist', 'nonmembers', 'courts'],
    series: {
      unit: 'mills',
      values: [
        ['Would refuse', 6],
        ['Unlikely', 3],
        ['Depends on reason', 2],
        ['No domestic answer', 2],
      ],
    },
  },
  {
    id: 'liberia-land-disputes',
    title: 'Violence and unresolved claims after mediation training',
    kind: 'Paper',
    author: 'Alexandra C. Hartman, Robert A. Blair and Christopher Blattman',
    year: '2021',
    url: 'https://chrisblattman.com/documents/research/2020.ADR_JP.pdf',
    locator:
      'Engineering Informal Institutions, The Journal of Politics 83(1), 381–389. Table 1 and Results, “Land disputes” and “Security of property rights”.',
    finding:
      'After one year, the share reporting an unresolved land dispute was 2 percentage points lower in communities offered training. That difference faded. At three years, among people reporting a land dispute, the share reporting threats, property destruction or violence was 19 percentage points lower.',
    limit:
      'The 19-point comparison concerns a subgroup defined after treatment. Effects across all respondents were less robust after adjustment for multiple tests. Differences by political connections were exploratory.',
    notes: ['informal-settlement', 'rich-clients', 'courts'],
  },
  {
    id: 'la-business-patrols',
    title: 'Robbery trends inside and outside Los Angeles business districts',
    kind: 'Paper',
    author: 'John MacDonald and colleagues',
    year: '2009',
    url: 'https://www.rand.org/content/dam/rand/pubs/technical_reports/2009/RAND_TR622.pdf',
    locator:
      'Neighborhood Effects on Crime and Youth Violence, RAND TR-622-CDC, chapter 5, “Descriptive Trends”, pp. 80–81 and table 5.1.',
    finding:
      'Over 1994–2005, reported robberies fell by an average of 1.9 per year in police reporting districts exposed to business improvement districts, compared with 1.2 elsewhere. The authors compare 179 exposed reporting districts with 893 others.',
    limit:
      'These are descriptive trends from different starting levels. The city collected assessments and districts funded several services. The comparison cannot isolate private guards or detect every move to a neighboring street.',
    notes: ['crime-displacement', 'defense', 'public-goods'],
  },
  {
    id: 'bogota-patrol-experiment',
    title: 'Did reported crime shift to streets near Bogotá patrols?',
    kind: 'Paper',
    author: 'Christopher Blattman, Donald P. Green, Daniel Ortega and Santiago Tobón',
    year: '2021',
    url: 'https://chrisblattman.com/documents/research/2022.PlaceBasedInterventionsAtScale.pdf',
    locator:
      'Place-Based Interventions at Scale, Journal of the European Economic Association 19(4), pp. 2022 and 2025–2026. Eight-month estimates for treated and nearby streets.',
    finding:
      'The experiment assigned 1,919 streets to doubled police patrols, expanded city services, both or neither. Across the interventions the authors estimated about 100 fewer reported crimes on treated streets and about 800 more on the much larger set of nearby streets.',
    limit:
      'Both estimates are imprecise. The 90% confidence interval for the nearby effect includes zero. The interventions involved public agencies, so the estimate cannot be read as a measured effect of private guards.',
    notes: ['crime-displacement', 'externalities'],
  },
  {
    id: 'kananga-tax-bills',
    title: 'Who paid after a property tax cut in Kananga?',
    kind: 'Statistics',
    author: 'Augustin Bergeron, Gabriel Tourek and Jonathan L. Weigel',
    year: '2024',
    url: 'https://jonathanweigel.com/s/bergeron-et-al_state-capacity-ceiling_ecma_2023.pdf',
    locator:
      'The State Capacity Ceiling on Tax Rates, Econometrica 92(4), p. 1173 and table I, columns 1 and 5. Section 6.3 compares estimates of the revenue-maximizing rate.',
    finding:
      'The researchers randomly varied property tax bills for 38,028 owners in the Democratic Republic of the Congo. In 2018, 5.6% paid the regular bill. With a 50% reduction, 13% paid. Revenue rose significantly for the 33% and 50% reductions.',
    limit:
      'The chart shows payment rates. The revenue change for a 17% cut was inconclusive. The tax was a flat fee within each property band and partial payment was unavailable.',
    notes: ['tax-capacity', 'taxation', 'public-audits'],
    series: {
      unit: '% paying',
      values: [
        ['No cut', 5.6],
        ['17% cut', 6.7],
        ['33% cut', 10],
        ['50% cut', 13],
      ],
    },
  },
]
