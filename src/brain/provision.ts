import type { Evidence } from './archiveType'
import type { Note } from './types'

export const provisionNotes: Note[] = [
  {
    id: 'pivotal-pledge',
    title: 'Why risk my money on a road nobody else will fund?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Assurance contracts', 'Road repairs', 'Refunds'],
    claim:
      'Make a binding pledge that the organizer can collect only when there is enough to hire the crew. An assurance contract lets you say yes to a finished job while refusing to finance a false start.',
    objection:
      'The crew wants $800. I can put up $100, but the road will still be full of potholes if the others put up only $600.',
    reply:
      'With $600 promised, your $100 stays in your pocket. With $700 promised, you decide the outcome. If smoother travel saves you $150, signing leaves you $50 ahead. At $800 already promised, [[free-rider|the arithmetic flips again]].',
    limit:
      'The threshold protects against a shortfall. Someone still has to check the bids, hold the funds safely and make the contractor deliver.',
    next: [
      ['free-rider', 'Why wouldn’t I wait for eight other people to sign?'],
      ['funding-gap', 'What if nobody on my street has $100 to spare?'],
      ['refund-bonus', 'Could I earn something even if the drive fails?'],
    ],
    readings: ['assurance-contracts', 'public-goods'],
    simulator: 'road-funding',
    proof: 'Roads.pivotal_gain',
  },
  {
    id: 'free-rider',
    title: 'Why pay once my neighbors have covered the bill?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Free riders', 'Public goods', 'Coordination'],
    claim:
      'You can rationally pass and the road can still get built. A voluntary scheme needs enough willing payers. It can accommodate some people riding free.',
    objection:
      'All ten households reason that way. Even if each values the repair at $150, everyone could wait forever for someone else to put up the first $100.',
    reply:
      'Consider simultaneous decisions. With exactly eight pledges covering $800, each signer would lose $50 by withdrawing and each passer would lose $100 by joining. Nobody wants to switch. A ninth contribution would just sit in a reserve assumed to have no extra value.',
    limit:
      'Anywhere from zero to six pledges can also be an equilibrium. One more signer cannot start the repair, so nobody gains by moving alone. A [[refund-bonus|bonus for a failed attempt]] changes that incentive.',
    next: [
      ['refund-bonus', 'Could a better contract make signing my best move every time?'],
      ['taxation', 'Why should I let my neighbors escape their fair share?'],
      ['road-access', 'Can I already owe money under an access agreement?'],
    ],
    readings: ['assurance-contracts', 'public-goods', 'taxation'],
    simulator: 'road-funding',
    proof: 'Roads.free_rider',
  },
  {
    id: 'funding-gap',
    title: 'Does a poor street need a road any less?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Liquidity', 'Seed money', 'Welfare', 'Ability to pay'],
    claim:
      'A delivery firm that saves on vehicle repairs has a reason to help pay. With six $100 pledges fixed, a $200 commitment from the firm covers the rest of the $800 bill.',
    objection:
      'Our street has no large customer. Ten households could each save $150 over a year and still lack the cash to pledge today. A richer street gets paved first.',
    reply:
      'A lender could advance the price against enforceable installments. The $700 difference between total savings and repair cost leaves room for financing expenses if the savings are reliable. Households facing income shocks may find even that offer unaffordable.',
    limit:
      'With other pledges fixed, a larger seed grant cannot put the project below its target. In practice, people may [[free-rider|offer less]] in response. A failed drive settles neither social value nor [[road-access|entitlement to passage]].',
    next: [
      ['inequality', 'How could my small budget ever compete with a wealthy district?'],
      ['pivotal-pledge', 'When would my own pledge decide the outcome?'],
      ['road-access', 'What if I need that route to get home?'],
    ],
    readings: ['assurance-contracts', 'roads', 'public-goods'],
    simulator: 'road-funding',
    proof: 'Roads.seed_monotone',
  },
  {
    id: 'refund-bonus',
    title: 'Can a private contract really make contributing strictly dominant?',
    topic: 'Economics',
    level: 'Academic',
    tags: ['Dominant assurance contracts', 'Game theory', 'Alexander Tabarrok'],
    claim:
      'Yes, under demanding terms. Require all ten signatures at $80 each. A sponsor promises every signer $5 if the $800 drive fails. Each household values success at $150.',
    objection:
      'With a [[pivotal-pledge|plain refund]], a pessimist can stay out at no cost. If the others already cover the bill, a free rider does even better.',
    reply:
      'Fix any choices by the other nine. If all nine sign, joining earns $70 instead of zero. If any decline, joining earns $5 instead of zero. Signing strictly beats refusal in every case. The sponsor must be able to pay up to $45 on failure.',
    limit:
      'Let eight signatures suffice at $100 each and the argument breaks. Once eight others sign, joining costs $100 and earns no bonus. Experiments on early bonuses also allow variable pledges, a different game.',
    next: [
      ['free-rider', 'Can a project still succeed if I can profit by sitting out?'],
      ['funding-gap', 'What if I value the project but cannot sign?'],
      ['holdout', 'Could I reward landowners for accepting a conditional offer?'],
    ],
    readings: ['assurance-contracts', 'public-goods'],
  },
  {
    id: 'holdout',
    title: 'Can one owner block a road that thousands need?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Land assembly', 'Eminent domain', 'Purchase options', 'Holdouts'],
    claim:
      'Yes, if the owner has valid title and owes no [[road-access|right of passage]]. A developer can reduce that risk by buying options on competing routes before committing to one.',
    objection:
      'Both routes need my strip beside the only safe river crossing. Once you buy the approaches, I can demand almost all the surplus. Negotiations could fail even when a deal would benefit us both.',
    reply:
      'Make purchases contingent on securing the whole corridor. That protects against paying for stranded land. A high asking price could also reflect losing a family home. The developer has no direct measure of that loss.',
    limit:
      'Conditional offers cannot create a second crossing. Experiments where three of four sellers suffice leave the indispensable owner’s veto unresolved. Defending that veto requires a separate [[ownership|argument about title]].',
    next: [
      ['road-access', 'What if my family has used this path for years?'],
      ['ownership', 'Why should I accept the owner’s original claim?'],
      ['refund-bonus', 'Would a bonus help me get reluctant sellers to agree?'],
    ],
    readings: ['assurance-contracts', 'roads', 'ownership'],
  },
  {
    id: 'road-access',
    title: 'Can a road owner lock me out of my home?',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Easements', 'Access', 'Maintenance', 'Private roads'],
    claim:
      'A recorded easement can give your lot a continuing right of passage across someone else’s road. A buyer of the road takes it subject to that right. A separate clause can divide upkeep by use.',
    objection:
      'My family has walked this path for decades. The deed is silent, and the new owner wants a fee we cannot afford. How could a contract signed today protect us yesterday?',
    reply:
      'A tribunal could examine old conveyances, maps and testimony about use. A rule recognizing access by necessity or long use might sustain the claim. A [[pivotal-pledge|fundraising drive]] cannot decide which rule governs.',
    limit:
      'The contractual answer works best before purchase. Without an established right, the case turns on disputed rules of title and the ability to reach a [[courts|tribunal]] that can enforce its ruling.',
    next: [
      ['holdout', 'Can I demand a new route across an unwilling owner’s land?'],
      ['courts', 'What if the owner refuses to recognize my tribunal?'],
      ['funding-gap', 'How could I pay for upkeep on a very low income?'],
    ],
    readings: ['roads', 'assurance-contracts', 'courts'],
  },
]

export const provisionEvidence: Evidence[] = [
  {
    id: 'dominant-assurance',
    title: 'When a failure bonus makes signing the best response',
    kind: 'Paper',
    author: 'Alexander Tabarrok',
    year: '1998',
    url: 'https://mason.gmu.edu/~atabarro/PrivateProvision.pdf',
    locator:
      'The Private Provision of Public Goods via Dominant Assurance Contracts, Public Choice 96, pp. 347–350, especially tables 3 and 4.',
    finding:
      'The entrepreneur pays signers if the project fails. If everyone must sign and each gains from success at the offered price, signing pays more whether the others accept or refuse. An ordinary refund alone leaves a signer indifferent when failure is certain.',
    limit:
      'This is a game-theoretic result. If the project can succeed without a particular person, that person may benefit from refusing. The sponsor also needs the means to honor the promised bonus.',
    notes: ['refund-bonus', 'pivotal-pledge', 'free-rider', 'public-goods'],
  },
  {
    id: 'early-bonuses',
    title: 'Which crowdfunding campaigns reached the target?',
    kind: 'Statistics',
    author: 'Timothy N. Cason, Alex Tabarrok and Robertas Zubrickas',
    year: '2021',
    url: 'https://business.purdue.edu/research/working-papers-series/2021/1326.pdf',
    locator:
      'Early Refund Bonuses Increase Successful Crowdfunding, Purdue working paper 1326, pp. 11–14. Table 1, Funding Frequency, rows Baseline, P20 and PE20.',
    finding:
      'Groups of ten students could back two projects over repeated rounds. Failed projects refunded contributions. Some added 20% on pledges made at any time or only in the first of two minutes. In the order shown, 74 of 170, 133 of 220 and 154 of 230 project opportunities reached the target.',
    limit:
      'These are repeated laboratory decisions. Both bonus conditions beat the baseline in the authors’ group-level tests. The difference between the two bonus conditions was inconclusive (p = 0.120). The study did not compare road maintenance systems.',
    notes: ['refund-bonus', 'free-rider', 'pivotal-pledge', 'public-goods'],
    series: {
      unit: 'Project opportunities funded (%)',
      values: [
        ['Refund only', 43.5],
        ['Bonus throughout', 60.5],
        ['Early bonus only', 67],
      ],
    },
  },
  {
    id: 'parcel-premium',
    title: 'How much more did land for assembly fetch in Los Angeles?',
    kind: 'Paper',
    author: 'Leah Brooks and Byron Lutz',
    year: '2016',
    url: 'https://www.aeaweb.org/articles?id=10.1257/pol.20130399',
    locator:
      'From Today’s City to Tomorrow’s City: An Empirical Investigation of Urban Land Assembly, American Economic Journal: Economic Policy 8(3), abstract, p. 69.',
    finding:
      'Land sold for assembly into larger parcels in Los Angeles traded at an estimated premium of 15 to 40 percent over land sold for other uses. The authors interpret this as evidence of frictions in combining parcels.',
    limit:
      'The range describes estimated premiums. A higher price alone cannot identify a seller’s motives or tell us how much welfare a particular road would create. Urban redevelopment differs from assembling a continuous strip for a road.',
    notes: ['holdout', 'roads', 'ownership'],
  },
  {
    id: 'assembly-experiment',
    title: 'Can a failure bonus help a buyer assemble land?',
    kind: 'Paper',
    author: 'Timothy N. Cason, Alex Tabarrok and Robertas Zubrickas',
    year: '2026',
    url: 'https://web.ics.purdue.edu/~cason/Holdout_bonuses.pdf',
    locator:
      'Breaking Ground: Can Refund Bonuses Solve the Holdout Problem? March 2026 working paper, pp. 11–12 and 17–18, result 3 and figure 4.',
    finding:
      'A laboratory buyer needed three of four owners to accept. An owner who refused could earn more when three others accepted. Paying willing sellers a bonus when the deal failed raised the average frequency of reaching the threshold in each of 12 sessions.',
    limit:
      'The experiment assigns values and allows one owner to decline. Actual routes can require every parcel, and the buyer may know little about owners’ personal costs of moving.',
    notes: ['holdout', 'refund-bonus', 'roads'],
  },
]
