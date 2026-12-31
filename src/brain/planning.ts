import type { Note } from './types'

export const planning: Note[] = [
  {
    id: 'calculation',
    title: 'Can we plan without market prices?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['ECP', 'Economic calculation', 'Socialism', 'Mises', 'Prices', 'Planning'],
    claim:
      'Yes, for some tasks. Mises’s challenge is how a single owner of all productive assets would discover the [[opportunity-cost|cost of passing up rival investments]] once independent buyers can no longer bid for those assets.',
    objection:
      'Give a planning board the steel inventory, the capacity of every plant and a list of needed repairs. Engineers can draw up a feasible plan.',
    reply:
      'In the steel example, identical physical reports fit two situations. Rail should get two lots in one and six in the other. Any fixed choice based on that report alone loses at least $8 of bid value in one situation.',
    limit:
      'The proof covers that information gap. A board that learns which repairs matter most can escape it.',
    next: [
      ['falsifiability', 'Could anyone disprove this argument?'],
      ['opportunity-cost', 'Why should I measure what we give up in money?'],
      ['market-socialism', 'What if I let public firms use prices?'],
      ['computation', 'Could I give a computer enough information?'],
    ],
    readings: ['calculation', 'calculation-debate'],
    simulator: 'ecp',
    proof: 'Calculation.indistinguishable_reports',
  },
  {
    id: 'opportunity-cost',
    title: 'Why can’t we count materials and hours?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Opportunity cost', 'Labor', 'Steel', 'Scarcity', 'Prices'],
    claim:
      'Counting tells you what a project uses. Competing bids give you a way to estimate what other producers would sacrifice for the same resources.',
    objection:
      'I can read a bill of materials. Why involve a market if my engineers know how to build a bridge safely?',
    reply:
      'One safe design saves two hours by using two extra beams. At $20 an hour and $10 per beam, it saves $20. If a railway bids beams up to $30 each, that design now costs $20 more. The railway’s [[knowledge|local need]] has reached your engineers through a supplier’s quote.',
    limit:
      'Both designs must deliver equal service. The quote can miss needs that people cannot afford to express.',
    next: [
      ['rationality', 'Does choice reveal a consistent preference?'],
      ['knowledge', 'Can’t I just ask the railway what it needs?'],
      ['inequality', 'Why should I count a rich buyer’s bid more heavily?'],
      ['shadow-prices', 'Could I calculate the value of a beam myself?'],
    ],
    readings: ['calculation'],
    proof: 'Institutions.bridge_reversal',
  },
  {
    id: 'knowledge',
    title: 'Couldn’t we put all that knowledge online?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Hayek', 'Dispersed knowledge', 'Discovery', 'Prices', 'Decentralization'],
    claim:
      'Hayek’s strongest point is that people discover useful options while trying to solve local problems. Independent control of resources lets them try an idea before convincing a central office of its worth.',
    objection:
      'A shared inventory can reveal an idle truck to hundreds of workshops at once. Private owners might keep that information secret.',
    reply:
      'The inventory helps. A mechanic then realizes the truck could tow a stranded generator with a homemade hitch. The next question is who can authorize the detour, promise compensation and accept responsibility if the hitch fails.',
    limit:
      'A [[participation|worker council]] with discretion over its vehicles could act just as quickly. The relevant comparison is how much authority people actually have.',
    next: [
      ['expectations', 'Why would investors fall for an artificial boom?'],
      ['cybersyn', 'Didn’t Chile show how I could coordinate this publicly?'],
      ['participation', 'Why can’t I give workers that discretion?'],
      ['walmart', 'How do I explain the scale of Walmart’s planning?'],
    ],
    readings: ['calculation', 'cybersyn', 'calculation-debate'],
  },
  {
    id: 'market-socialism',
    title: 'Why can’t public firms use market prices?',
    topic: 'Economics',
    level: 'Advanced',
    tags: ['Market socialism', 'Lange', 'Lerner', 'Trial and error', 'Capital markets'],
    claim:
      'They can. The Austrian objection concerns who gets to risk capital on a competing forecast when the public investment authority turns it down.',
    objection:
      'Lange’s board raises accounting prices during shortages and lowers them during surpluses. Managers can substitute cheaper inputs while the public retains ownership.',
    reply:
      'In the steel model a board with accurate comparisons reaches the best split within four revisions. Now imagine an inventor proposing a rail joint that halves steel use. No shortage report tells the board how promising the unbuilt joint is. [[profits|Independent backers]] can disagree and finance competing trials.',
    limit:
      'Several autonomous public investment funds could also sponsor experiments. Their independence matters most when a politically popular project starts losing money.',
    next: [
      ['profits', 'Why should I trust investors chasing profits?'],
      ['shadow-prices', 'What if I use the values from an optimal plan?'],
      ['participation', 'Could I let competing worker councils run trials?'],
    ],
    readings: ['calculation-debate', 'calculation'],
    simulator: 'ecp',
    proof: 'Feedback.convergence',
  },
  {
    id: 'shadow-prices',
    title: 'Can’t an optimizer discover prices?',
    topic: 'Economics',
    level: 'Academic',
    tags: ['Kantorovich', 'Shadow prices', 'Optimization', 'Marginal value', 'Linear programming'],
    claim:
      'Yes. A shadow price measures the gain from relaxing a constraint at the margin. An Austrian asks how the planner discovered the alternatives and chose the objective that give the number its meaning.',
    objection:
      'If my repair plan shows how many additional homes one more electrician could reconnect, I already have a useful scarcity value.',
    reply:
      'Suppose the plan counts homes reconnected. A hospital needing the same electrician might score zero. You can add hospital service to the objective, but the original shadow price offers no reason to choose one weight over another.',
    limit:
      'A market bid can also omit [[externalities|benefits to others]]. Neither method supplies an impartial ranking of human needs.',
    next: [
      ['externalities', 'Why should I trust prices that ignore public benefits?'],
      ['computation', 'What if I keep updating the objective and the data?'],
    ],
    readings: ['calculation-debate', 'calculation'],
  },
  {
    id: 'computation',
    title: 'Could AI solve the calculation problem?',
    topic: 'Economics',
    level: 'Advanced',
    tags: ['AI', 'Computation', 'Cockshott', 'Cottrell', 'Labor time', 'Socialist planning'],
    claim:
      'Faster computation makes detailed planning more practical. It still needs a way to discover [[opportunity-cost|competing uses]] that nobody has entered into the system.',
    objection:
      'Cockshott and Cottrell trace direct and indirect labor through production networks, use consumer purchases to revise output and propose separate budgets for innovation. A modern system could test many designs.',
    reply:
      'Two designs take equal labor, but one uses scarce copper. A planner can add a copper constraint. Now a small workshop claims it can substitute aluminum. Somebody must release materials for a trial and decide when the evidence warrants scaling up.',
    limit:
      'A public fund could finance that trial. Compare how often competing funding systems find useful ideas and stop unsuccessful ones.',
    next: [
      ['knowledge', 'Which facts would my software struggle to learn?'],
      ['participation', 'Could I have workers propose the alternatives?'],
      ['calculation', 'What can I prove about the missing information?'],
    ],
    readings: ['calculation-debate', 'cybersyn'],
    simulator: 'ecp',
  },
  {
    id: 'cybersyn',
    title: 'Didn’t Chile’s Cybersyn make planning work?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Cybersyn', 'Chile', 'Stafford Beer', 'Cybernetics', 'Allende', 'History'],
    claim:
      'Cybersyn helped Chile coordinate emergency transport. The [[calculation|calculation problem]] goes further by asking how to compare long-term investments when productive assets have no independent buyers.',
    objection:
      'During the 1972 truck owners’ strike, officials used telex reports to redirect fuel and transport. A shortage alert can be more useful to a dispatcher than a price spike.',
    reply:
      'If a hospital needs fuel tonight, a dispatcher can send the nearest available truck. Deciding whether to buy a fleet, build a rail spur or expand local fuel storage requires forecasts about years of competing uses. The emergency reports leave much of that comparison open.',
    limit:
      'The 1973 coup ended the project. Its interruption tells us little about how a mature system would have performed.',
    next: [
      ['participation', 'What if I add local priorities to the reports?'],
      ['walmart', 'Can I find a mature example in modern retail?'],
      ['market-socialism', 'Could I combine the network with accounting prices?'],
    ],
    readings: ['cybersyn', 'calculation-debate'],
    simulator: 'ecp',
  },
  {
    id: 'walmart',
    title: 'If Walmart can plan, why can’t society?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Walmart', 'Coase', 'Corporate planning', 'Supply chains', 'Transfer prices'],
    claim:
      'Walmart can issue internal instructions while buying from outside suppliers and observing customer purchases. Bringing all production under one owner would remove some of those independent comparisons.',
    objection:
      'Millions of deliveries happen without stores bidding against one another for every pallet. Why couldn’t a democratic organization use the same logistics tools?',
    reply:
      'It could. Walmart’s U.S. business uses its own trucks for most dry groceries and hires outside carriers for most perishables. A carrier’s quote helps a dispatcher decide when an extra trip is worth doing internally. Absorb every carrier and the dispatcher needs another way to estimate that [[opportunity-cost|cost]].',
    limit:
      'The mix of contracts and ownership shows several arrangements can coexist. It cannot tell us the ideal size of a firm.',
    next: [
      ['monopoly', 'What if I end up with one private supplier anyway?'],
      ['calculation', 'Can I see what changes when the outside quote disappears?'],
      ['shadow-prices', 'Why can’t I value truck time from the dispatch plan?'],
    ],
    readings: ['walmart', 'calculation-debate'],
    simulator: 'ecp',
    proof: 'Feedback.external_quote',
  },
  {
    id: 'participation',
    title: 'Why can’t workers plan production together?',
    topic: 'Economics',
    level: 'Advanced',
    tags: ['Participatory planning', 'Worker councils', 'Hahnel', 'Democracy', 'Incentives'],
    claim:
      'Workers can own and plan a firm together under anarcho-capitalism. The dispute begins when a council’s decision binds everyone who might want to fund an alternative.',
    objection:
      'Worker and neighborhood councils could submit proposals, revise them against indicative prices and agree on a feasible plan. Residents could speak for a clinic that lacks money to bid.',
    reply:
      'Suppose two clinics ask for the last generator. Both have reasons to overstate their need if claiming it costs them nothing. A council could charge each request against a budget. Then it must justify those budgets and give a rejected clinic some way to appeal or seek another supplier.',
    limit:
      'Bidding can favor the richer clinic. [[workers|Worker control]] and independent sources of finance can coexist.',
    next: [
      ['workers', 'Could I organize an economy of cooperatives?'],
      ['ownership', 'Why should I accept an owner’s right to refuse?'],
      ['market-socialism', 'What if I let councils trade with each other?'],
    ],
    readings: ['calculation-debate', 'ancap'],
  },
  {
    id: 'externalities',
    title: 'What if a project benefits people who never pay?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Externalities', 'Public benefits', 'Market failure', 'Pigou', 'Free rider'],
    claim:
      'Private bids can undervalue a project with benefits that spill over to neighbors. An anarcho-capitalist would first try to organize those beneficiaries into a voluntary funding agreement.',
    objection:
      'A railway takes noisy trucks off a residential street. Each household would prefer its neighbors to pay, so a valuable upgrade could go unfunded.',
    reply:
      'Set rail demand to 3 with room for at least four lots. A fourth rail lot earns $22 and displaces $24 of bridge work. If residents gain $4, the move adds $2 overall. A neighborhood association could pledge $3 conditional on the upgrade, making it worthwhile for the railway while leaving residents a collective gain.',
    limit:
      'This assumes the association can collect the pledge. Scattered beneficiaries make the [[public-goods|free-rider problem]] harder.',
    next: [
      ['public-goods', 'Why would I contribute if I benefit for free?'],
      ['pollution', 'What if a factory imposes costs on me instead?'],
      ['participation', 'Could I give the neighborhood a vote over funding?'],
    ],
    readings: ['public-goods', 'calculation-debate', 'pollution'],
    simulator: 'ecp',
    proof: 'Feedback.omitted_benefit',
  },
]
