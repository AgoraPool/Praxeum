import type { Critique } from './types.ts'
import type { Evidence } from './archiveType.ts'

export const competitionNotes: Critique[] = [
  {
    id: 'predation',
    title: 'Can selling below cost pay off?',
    prompt: 'Can’t a giant just sell at a loss until everyone else goes broke?',
    kind: 'Institutional',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Predatory pricing', 'Dumping', 'Big business', 'Monopoly', 'Antitrust'],
    claim:
      'A deep pocket can finance a price war. The firm still needs a way to earn back the sacrifice once its rival leaves. Fast [[monopoly|re-entry]] can spoil the plan.',
    objection:
      'Banks see an entrant losing money and cut its credit. The incumbent may use one costly victory to scare off borrowers and lenders in several other towns.',
    reply:
      'Customers can promise future purchases to keep a challenger bankable. For storable goods, traders can buy cheap inventory and resell it when the incumbent raises prices. Both strategies reduce the time available to recover losses. Neither works automatically. Try storing an unused ferry seat.',
    limit:
      'A rival losing money does not reveal the incumbent’s cost. A price decline today can coexist with higher prices than customers would otherwise have paid tomorrow.',
    test: 'Look for a credit cutoff, a price cut concentrated on the contested route, exit and a sustained markup. Would an efficient entrant with committed financing survive the same cut?',
    next: [
      ['cartels', 'What if the firms agree to keep prices high?'],
      ['monopoly', 'What if there is only one possible route?'],
    ],
    readings: ['market-power', 'ip'],
    proof: 'Debate.recoupment',
    sourceNumbers: [1, 4, 5],
  },
  {
    id: 'cartels',
    title: 'Does self-interest always break a cartel?',
    prompt: 'Why cheat on a cartel if we can keep getting rich together?',
    topic: 'Economics',
    level: 'Advanced',
    kind: 'Logical',
    tags: ['Cartel', 'Collusion', 'Price fixing', 'Repeated games', 'Rothbard', 'Urza'],
    claim:
      'The same profit motive can support either secret discounts or continued collusion. It depends on how much future business is at stake. Even a stable agreement faces [[monopoly|outside competition]].',
    objection:
      'Suppose I could make $10 instead of $6 by quietly stealing customers. Every firm has that incentive. Who would stick to the cartel without a state enforcing it?',
    reply:
      'If others observe the cut and resume competition, the firm may get only $2 each period afterward. Giving up $4 in every later round can outweigh the $4 gain today. Secret discounts and customers financing new suppliers weaken that threat.',
    limit:
      'This example assumes immediate detection and a credible return to competition. It compares two strategies. It cannot tell us how often agreements form or whether a particular antitrust remedy improves outcomes.',
    test: 'Try a discount factor just above half. Then suppose rivals never learn of the cut and keep charging the agreed price. Why would a patient seller now take the extra $4?',
    next: [
      ['predation', 'Could incumbents keep entrants out?'],
      ['protection-cartel', 'What if the sellers control armed force?'],
    ],
    readings: ['market-power', 'warlords'],
    proof: 'Debate.patience',
    sourceNumbers: [2, 3, 6],
  },
  {
    id: 'charity',
    title: 'Could voluntary aid replace welfare?',
    prompt: 'Who feeds the poor if charity runs out?',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Empirical',
    tags: ['Poverty', 'Welfare', 'Mutual aid', 'Charity', 'Safety net', 'Crowding out'],
    claim:
      'Voluntary groups can help people in need. To replace a particular benefit, they must also reach the people who would lose it, at the time they need it.',
    objection:
      'A factory closes. Workers need groceries just as their neighbors lose the wages they donated from. A [[free-rider|donor who waits]] for somebody else to help can make matters worse.',
    reply:
      'Member dues and reserves can fund promises in advance. Funds across towns can share risks. Local volunteers may know who needs a delivery today. Yet a new arrival without dues or a distant sponsor still needs a donor. In one New Deal study the estimated drop in church charity was only about 3% of public spending, even though it was large for churches.',
    limit:
      'The study covered six denominations in one period. The size of a spending response to an expansion need not equal the response to a cut. Expenditure alone misses quality and timing.',
    test: 'After a cut, count extra private help net of gifts lost elsewhere. Compare food insecurity, wait times and denials for every previously eligible household, including those outside the clubs.',
    next: [
      ['insurance', 'Can a mutual fund cover people who are already ill?'],
      ['free-rider', 'Can a pledge depend on others giving too?'],
      ['taxation', 'Does a need justify collecting taxes?'],
    ],
    readings: ['safety-net', 'assurance-contracts'],
    proof: 'Debate.replacement',
    sourceNumbers: [1, 2, 4],
  },
  {
    id: 'insurance',
    title: 'Who gets covered when healthy people leave?',
    prompt: 'What happens if I’m already sick and no insurer will take me?',
    kind: 'Institutional',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Healthcare',
      'Health care',
      'Pre-existing conditions',
      'Adverse selection',
      'Insurance',
      'Disability',
    ],
    claim:
      'Buying protection before an illness and paying for care after diagnosis are different problems. A contract signed early can guarantee renewal. Someone already sick and unable to pay needs an additional source of funds.',
    objection:
      'If all members pay one premium, healthy people can leave for a cheaper plan. If prices track expected cost instead, the sickest people may be priced out.',
    reply:
      'A mutual society can bundle risks, arrange long contracts or have sponsors fund higher premiums. A [[charity|relief fund]] can admit people without previous coverage. Each proposal must name who absorbs the extra cost. Buyers who take more precautions may also be more willing to insure, so an exit spiral is possible but contingent.',
    limit:
      'A pool covering expected claims could still run out of cash during an epidemic. It also needs reserves, administration and a plan for people who never enrolled.',
    test: 'When premiums rise, do the people who leave have lower expected claims than those who stay? Separately, count how many high-cost patients lose access even when the insurer breaks even.',
    next: [
      ['charity', 'Would donors pay the difference?'],
      ['inequality', 'How much does the distribution of resources matter?'],
    ],
    readings: ['safety-net', 'public-goods'],
    proof: 'Debate.enrollment',
    sourceNumbers: [3, 5, 6],
  },
]

export const competitionEvidence: Evidence[] = [
  {
    id: 'cartel-duration',
    kind: 'Paper',
    title: 'What Determines Cartel Success?',
    author: 'Margaret C. Levenstein and Valerie Y. Suslow',
    year: '2006',
    url: 'https://www.aeaweb.org/articles?id=10.1257/002205106776162681',
    locator: 'Journal of Economic Literature 44(1), pp. 43–95. Abstract on duration and breakup.',
    finding:
      'Across studies the average duration was about five years. Many agreements failed in under a year. Others survived five to ten years, and some for decades.',
    limit:
      'Survival among studied cartels leaves undetected agreements out. Neither the size of an overcharge nor the effect of removing legal barriers follows from duration alone.',
    notes: ['cartels', 'monopoly', 'predation'],
  },
  {
    id: 'church-relief',
    kind: 'Historical study',
    title: 'Church charity and New Deal relief',
    author: 'Jonathan Gruber and Daniel M. Hungerman',
    year: '2007',
    url: 'https://ideas.repec.org/a/eee/pubeco/v91y2007i5-6p1043-1069.html',
    locator:
      'Faith-based charity and crowd-out during the Great Depression. Journal of Public Economics 91, pp. 1043–1069, abstract.',
    finding:
      'Using six Christian denominations and variation in local relief spending, the authors estimated crowding out equivalent to about 30% of church spending and 3% of New Deal spending. The same change looks different with each denominator.',
    limit:
      'The causal reading needs the instruments to shift church charity only through public relief. The estimates leave the response of other donors and the long-run effect of withdrawing aid unresolved.',
    notes: ['charity', 'free-rider', 'taxation'],
  },
  {
    id: 'oregon-lottery',
    kind: 'Paper',
    title: 'Oregon’s Medicaid lottery and financial hardship',
    author: 'Katherine Baicker and colleagues',
    year: '2013',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3701298/',
    locator:
      'The Oregon Experiment — Effects of Medicaid on Clinical Outcomes. Tables 2 and 4, especially catastrophic expenditures and the definition in the table footnote.',
    finding:
      'Using the lottery for a chance to apply, the authors estimated that gaining Medicaid reduced the chance of out-of-pocket medical expenses above 30% of household income by 4.48 percentage points (95% interval for the reduction, 0.69 to 8.26). Several physical measures showed no statistically significant change.',
    limit:
      'This estimate concerns people whose coverage responded to the lottery, over roughly two years. Their alternatives were those available in Oregon. The experiment did not compare Medicaid with a fully developed voluntary federation.',
    notes: ['insurance', 'charity', 'inequality'],
  },
]
