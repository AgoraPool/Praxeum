import type { Critique } from './types.ts'

export const securityNotes: Critique[] = [
  {
    id: 'warlords',
    title: 'What stops a security firm from becoming a warlord?',
    prompt: 'If I fire the people with the guns, who makes them leave?',
    kind: 'Institutional',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Warlords', 'Private police', 'Protection racket', 'Organized crime', 'Mancur Olson'],
    claim:
      'A town can split control of its gates, patrols and emergency funds among independent groups. A patrol that tries to stay after dismissal then risks losing its deposit and facing a replacement it cannot easily block.',
    objection:
      'The patrol can profit by keeping order and charging everyone, including people who canceled. A quiet town might be paying tribute.',
    reply:
      'Merchants could require a deposit held outside town. A patrol expecting $200,000 from a takeover would lose money if an independent custodian paid its $300,000 deposit to the merchants.',
    limit:
      'The officers might pocket the money while shareholders lose the deposit. Or the rival patrols might [[protection-cartel|agree to divide the territory]].',
    test: 'Follow disputed handovers. Can a merchant who refused to renew bring goods through the gate without paying the old patrol?',
    next: [
      ['protection-cartel', 'What if the patrols agree to keep everyone else out?'],
      ['defense', 'Who could defend my town against a larger force?'],
      ['nonmembers', 'Who helps me if I never bought a protection plan?'],
    ],
    readings: ['warlords', 'courts'],
    sourceNumbers: [1, 2, 3, 4],
  },
  {
    id: 'protection-cartel',
    title: 'Would competing protection agencies recreate the state?',
    prompt: 'If every insurer has to join one network, haven’t we just reinvented government?',
    kind: 'Logical',
    topic: 'Philosophy',
    level: 'Advanced',
    tags: [
      'Protection cartel',
      'Minimal state',
      'Robert Nozick',
      'State formation',
      'Monopoly of force',
    ],
    claim:
      'Independent agencies can recognize one another’s judgments while retaining the freedom to leave. A common appeals procedure alone gives no agency the last word over outsiders.',
    objection:
      'Nozick argues that clients may resist unreliable proceedings. The dominant network could end up deciding which rivals are safe and compensating people whose own enforcement options it blocks.',
    reply:
      'Two networks could submit objections to a third panel chosen for each dispute. Either could change partners, and neither could forbid a rival to serve willing clients. That is a counterexample to the claim that cooperation necessarily creates a state.',
    limit:
      'An armed veto over qualified entrants would give the network powers that a [[monopoly|high market share]] alone cannot explain.',
    test: 'Give an outsider the same procedural safeguards as the incumbents. Can it enforce a valid award against a member without the network’s permission?',
    next: [
      ['warlords', 'Why would an armed network ever let me leave?'],
      ['rich-clients', 'Could large clients shape the network’s rules?'],
      ['consent', 'Does staying in the area mean I consent to its rules?'],
    ],
    readings: ['warlords', 'courts'],
    sourceNumbers: [3, 6, 7, 8],
  },
  {
    id: 'rich-clients',
    title: 'Can a wealthy client tilt a hearing without bribing anyone?',
    prompt: 'We each get two vetoes, but their lawyers know every judge. How is that fair?',
    kind: 'Empirical',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Rich clients', 'Repeat players', 'Arbitrator selection', 'Bias', 'Private justice'],
    claim:
      'Yes. A repeat client can use knowledge of prior decisions to steer cases toward sympathetic judges. A private forum could remove party vetoes and draw from an independently reviewed pool.',
    objection:
      'The pool itself may already favor firms. If arbitrators earn money only when chosen, those who often rule against repeat clients may get too little work to stay.',
    reply:
      'Paying for a fixed term and reviewing a random sample of decisions could reward accuracy even when a judge disappoints a big customer. Consumer associations could share the appointment power with businesses.',
    limit:
      'Someone still chooses the reviewers and the rules. Even perfect selection leaves [[nonmembers|the cost of getting a hearing]] unresolved.',
    test: 'Compare otherwise similar cases under random assignment and party selection. Have independent reviewers score errors without seeing party names. Larger awards alone cannot establish fairness.',
    next: [
      ['nonmembers', 'What if I cannot pay for a lawyer in the first place?'],
      ['courts', 'If my judge disagrees with theirs, whose ruling counts?'],
      ['protection-cartel', 'Could one club decide which courts count?'],
    ],
    readings: ['equal-justice', 'courts'],
    sourceNumbers: [1, 2, 3, 6],
  },
  {
    id: 'nonmembers',
    title: 'Who represents someone with no money or membership?',
    prompt: 'I’m broke and uninsured. Who takes my case if winning pays nothing?',
    kind: 'Institutional',
    topic: 'Law',
    level: 'Beginner',
    tags: ['Access to justice', 'Legal aid', 'Indigent defense', 'Nonmembers', 'Contingency fees'],
    claim:
      'A representative might take part of a future cash award instead of charging up front. Someone defending an accusation needs another source of support, such as a legal aid fund.',
    objection:
      'A guard confiscates my bicycle. I need it back today, the guard’s employer pays the court and I never bought a policy. Returning the bicycle leaves no money to split.',
    reply:
      'A warehouse insurer could pay an independent advocate to review every disputed seizure, including complaints from strangers. Correcting mistakes quickly could prevent larger claims for lost wages.',
    limit:
      'If injured people cannot pursue [[restitution|compensation]], the insurer may save more by ignoring them. A voluntary fund can also run out.',
    test: 'Start with every recorded seizure, including cases nobody filed. Compare time to recover property and access to counsel for members and outsiders with equally strong evidence.',
    next: [
      ['rich-clients', 'Can the warehouse influence the judge without a bribe?'],
      ['restitution', 'How could I collect if the guard has no money?'],
      ['iceland', 'Did private enforcement ever work for ordinary people?'],
    ],
    readings: ['equal-justice', 'courts'],
    sourceNumbers: [4, 5, 6, 7],
  },
]
