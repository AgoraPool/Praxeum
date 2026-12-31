import type { Note } from './types.ts'

export interface DebateCase {
  note: string
  label: string
  situation: string
  question: string
  options: [string, string][]
  best: number
  source?: string
  reading?: string
  proof?: string
  model?: string
  scenario?: string
}
export interface Debate {
  id: string
  title: string
  art: string
  level: Note['level']
  summary: string
  cases: DebateCase[]
  finding: string
  open: string
}

// Each option has its own explanation. "best" selects the inference justified
// by this case, not an opinion the reader is expected to adopt.
export const debates: Debate[] = [
  {
    id: 'roads',
    title: 'Who builds the roads?',
    art: 'roads',
    level: 'Beginner',
    summary:
      'Decide whether to pay for a repair, then face a neighbor who controls the only way out.',
    cases: [
      {
        note: 'roads',
        label: 'Covering the bill',
        situation:
          'A bridge costs $60,000 a year to maintain. A private operator proposes a $2 toll with no collection costs. She counts 35,000 annual crossings while the bridge is free.',
        question: 'What must she establish before counting on the toll?',
        options: [
          [
            'At least 30,000 trips happen before the toll.',
            'Those trips cost drivers nothing at the gate. Raising the price could divert drivers to another crossing.',
          ],
          [
            'At least 30,000 trips will pay the toll.',
            'At $2 per trip, 30,000 paid crossings cover exactly $60,000. The harder question is how much traffic remains at that price.',
          ],
          [
            'Thirty thousand different people use the bridge.',
            'A commuter can cross hundreds of times a year. What matters for this bill is the number of paid trips.',
          ],
        ],
        best: 1,
        proof: 'Institutions.toll_break_even',
        source: 'turnpike-investment',
        reading: 'roads',
      },
      {
        note: 'pivotal-pledge',
        label: 'The last pledge',
        situation:
          'A road repair costs $800. Seven neighbors have pledged $100 each. You move last and value the repair at $150. Everyone gets a refund if the target is missed.',
        question: 'What does your $100 pledge change for you?',
        options: [
          [
            'I gain $50 compared with passing.',
            'You bring the total to $800. The repair is worth $150 to you and you pay $100. Passing would leave the road unrepaired and your gain at zero.',
          ],
          [
            'I gain $150 because my pledge is refundable.',
            'Refunds apply only if the project falls short. Your pledge reaches the target, so the organizer collects it.',
          ],
          [
            'I can pass and get the repair for free.',
            'That would work if eight neighbors had pledged. With seven, your choice determines whether the repair happens.',
          ],
        ],
        best: 0,
        model: 'road-funding',
        scenario: '7-0-150-1',
        proof: 'Roads.pivotal_gain',
        reading: 'assurance-contracts',
      },
      {
        note: 'free-rider',
        label: 'When someone else pays',
        situation:
          'Neighbors have already pledged the full $800 for a road repair. Your optional pledge would cost $100. A surplus would go into a reserve that you place no value on. You will have access to the road either way.',
        question: 'How do your incentives change?',
        options: [
          [
            'The refund clause protects an extra pledge.',
            'Crossing the threshold activates every pledge. Only an unsuccessful project triggers refunds.',
          ],
          [
            'The repair must now be worth less to me.',
            'Your value for the repair can stay at $150. The change is whether your payment affects provision.',
          ],
          [
            'Passing saves me $100 and the repair still happens.',
            'Your contribution buys no extra benefit under these assumptions. Repeated dealings, reciprocity or a valuable reserve could change that incentive.',
          ],
        ],
        best: 2,
        proof: 'Roads.free_rider',
        model: 'road-funding',
        scenario: '8-0-150-0',
        source: 'dominant-assurance',
      },
      {
        note: 'public-goods',
        label: 'A stalled campaign',
        situation:
          'Ten households decide at once. Each values the repair at $150. Six have chosen to pledge $100 each. The repair needs eight pledges, and nobody pays if it falls short.',
        question: 'Could this standstill be a Nash equilibrium?',
        options: [
          [
            'No. All ten would benefit from a repaired road.',
            'A better outcome for everyone can exist even when nobody can reach it by changing just their own decision.',
          ],
          [
            'Yes. No one can improve their payoff by switching alone.',
            'A seventh pledge still leaves a shortfall. Withdrawing one of the six costs nothing either. Everyone gets zero, so the equilibrium is weak. Eight pledges would give a strict equilibrium instead.',
          ],
          [
            'Yes. Each household would lose money by switching.',
            'Nobody loses money while the threshold remains out of reach. Each player is indifferent, which rules out strict equilibrium.',
          ],
        ],
        best: 1,
        proof: 'Roads.nash_iff',
        model: 'road-funding',
        scenario: '6-0-150-0',
        reading: 'assurance-contracts',
      },
      {
        note: 'road-access',
        label: 'The only route',
        situation:
          'A developer sells the last house on a private road. The road is later sold to someone else. The buyer worries that the new owner could deny access.',
        question: 'Which term most directly addresses that risk?',
        options: [
          [
            'A forecast that a second road will become profitable.',
            'Potential entry matters only if a second route can actually be assembled and financed.',
          ],
          [
            'An enforceable right of passage attached to the lot.',
            'If the right binds future owners, the resident has a claim even after a sale. Its scope, enforcement and maintenance terms still matter.',
          ],
          [
            'A promise that this year’s repair fund is fully subscribed.',
            'Funding today’s work leaves tomorrow’s right to pass unsettled. The two problems require different arrangements.',
          ],
        ],
        best: 1,
        reading: 'roads',
      },
    ],
    finding:
      'User charges and conditional pledges can fund a road under identifiable conditions. A refund protects contributors when the project fails. People who expect success without them still have a reason to hold back.',
    open: 'Who secures access for residents without a prior agreement, and how should a route be assembled when the final landowner refuses to sell?',
  },
  {
    id: 'planning',
    title: 'Can we plan without prices?',
    art: 'cybersyn',
    level: 'Advanced',
    summary:
      'Compare Walmart, Project Cybersyn and a planning board that learns from its mistakes.',
    cases: [
      {
        note: 'calculation',
        label: 'Two identical reports',
        situation:
          'A planner sees the same eight lots of steel and the same two engineering plans in two towns. With local priorities included, the best split puts two lots into rail in one town and six in the other. The reports omit those priorities.',
        question: 'What can a rule using only the reports guarantee?',
        options: [
          [
            'A faster computer can always identify the urgent town.',
            'Faster search can help solve a known problem. It cannot make identical inputs distinguish the towns.',
          ],
          [
            'Every possible central plan must waste steel.',
            'A fixed rule might succeed in one town, and a board allowed to seek more information faces a different problem.',
          ],
          [
            'A feasible split, with no guarantee of the best split in both towns.',
            'The same inputs give a deterministic rule the same choice. When the best allocations differ, one choice cannot be optimal in both. The eight-lot model puts a lower bound on the loss.',
          ],
        ],
        best: 2,
        model: 'ecp',
        proof: 'Calculation.indistinguishable_reports',
        reading: 'calculation',
      },
      {
        note: 'walmart',
        label: 'Inside a large firm',
        situation:
          'A retailer directs warehouses by internal orders. It also buys fuel, rents buildings and loses business if shoppers prefer another store.',
        question: 'Which comparison would best test the Walmart analogy?',
        options: [
          [
            'Compare a current external quote with a fixed, outdated quote.',
            'The firm can use market prices even when branches never trade with one another. A model that freezes the outside quote helps isolate how much that information contributes.',
          ],
          [
            'Count the decisions made by managers each day.',
            'A large count shows that extensive planning occurs. It leaves open where managers get the information needed to compare investments.',
          ],
          [
            'Count how often internal shipments involve a money transfer.',
            'A zero internal payment can coexist with a very informative external replacement price.',
          ],
        ],
        best: 0,
        proof: 'Feedback.external_quote',
        model: 'ecp',
        reading: 'walmart',
      },
      {
        note: 'cybersyn',
        label: 'An emergency in Chile',
        situation:
          'Suppose dispatchers use a telex network to identify a blocked route and redirect available trucks. A critic of Mises points to this kind of coordination in Chile’s Project Cybersyn.',
        question: 'Which claim does this example support most directly?',
        options: [
          [
            'The planners knew the best long-term mix of railways and roads.',
            'Rerouting existing trucks and ranking investments over decades involve different comparisons. The example supplies no long-term ranking.',
          ],
          [
            'A reporting network can help coordinate responses to disruption.',
            'Reports can reveal a bottleneck quickly. To answer the investment question, ask what information the system used to compare rival uses of capital.',
          ],
          [
            'A network can only help when each dispatch has a market price.',
            'A blocked road can justify rerouting even without a new price. The information needed depends on the decision.',
          ],
        ],
        best: 1,
        reading: 'cybersyn',
        model: 'ecp',
      },
      {
        note: 'market-socialism',
        label: 'The strongest reply',
        situation:
          'A public board can test one-lot transfers and learn whether each raises a specified objective. Successive gains diminish and the board stops when neither neighboring split improves the result.',
        question: 'What does convergence in this model settle?',
        options: [
          [
            'It establishes a unique, politically neutral social objective.',
            'The objective was supplied to the board. The algorithm cannot settle whose interests should receive which weights.',
          ],
          [
            'It makes trial pricing impossible because the board already knows the answer.',
            'A comparison can reveal only which direction improves the outcome. It need not reveal the final allocation in advance.',
          ],
          [
            'Local feedback can solve this allocation problem if the comparisons are reliable.',
            'This is a genuine counterexample to a blanket impossibility claim. Mises and Hayek’s institutional challenge remains relevant to how comparisons arise, how errors are exposed and which projects get proposed.',
          ],
        ],
        best: 2,
        source: 'labor-time-planning',
        proof: 'Feedback.convergence',
        reading: 'calculation-debate',
        model: 'ecp',
      },
    ],
    finding:
      'The information in a report determines what a planner can infer. Reliable feedback can make a board effective on a specified problem. Real firms and historical networks show different ways of obtaining some of that feedback.',
    open: 'How would rival arrangements discover untried investments, elicit honest comparisons and shut down costly mistakes when the objective itself is disputed?',
  },
  {
    id: 'authority',
    title: 'Did we consent to the state?',
    art: 'consent',
    level: 'Beginner',
    summary: 'Follow a disputed vote from an apartment building to the tax office and the courts.',
    cases: [
      {
        note: 'consent',
        label: 'A defensive vote',
        situation:
          'A town votes on demolishing your home. You deny the town has this power and cast a ballot against demolition. The majority votes in favor.',
        question: 'What can an observer infer from your ballot alone?',
        options: [
          [
            'I authorized the winner to act on my behalf.',
            'A promise to obey and an attempt to prevent a loss can produce exactly the same ballot. The ballot cannot distinguish the two.',
          ],
          [
            'I took part while opposing demolition.',
            'Defensive participation is compatible with rejecting the town’s authority. A separate promise or theory of political obligation would be needed.',
          ],
          [
            'I am exempt from every obligation to my neighbors.',
            'A missing promise establishes little about independent duties, such as a duty to repair damage you caused.',
          ],
        ],
        best: 1,
        reading: 'consent',
      },
      {
        note: 'commons',
        label: 'A different majority',
        situation:
          'Members of a housing cooperative explicitly authorize a majority to allocate a shared repair fund. One member votes against using the fund for a new roof.',
        question: 'What makes this vote different from the town vote?',
        options: [
          [
            'Shared ownership makes dissent irrelevant.',
            'Members can disagree and may still challenge a decision outside the agreed rules. Collective ownership by itself does not specify those rules.',
          ],
          [
            'Paying into any fund implies consent to every project.',
            'A payment may be compulsory or earmarked. You still need to know what decisions the payer authorized.',
          ],
          [
            'The member agreed in advance to a specified decision rule.',
            'That delegation gives a reason to accept a loss within its scope. The next question is whether a comparable agreement exists for residents of a territory.',
          ],
        ],
        best: 2,
        reading: 'consent',
      },
      {
        note: 'taxation',
        label: 'The fair-share argument',
        situation:
          'A resident benefits from flood defenses, did not request them and cannot opt out of protection. The town argues that refusing to pay shifts the cost to neighbors.',
        question: 'Which additional premise does the town need?',
        options: [
          [
            'Receiving benefits from a fair scheme can create a duty to contribute.',
            'This fair-play premise can ground an argument for payment without an explicit promise. Its scope, the fairness of the scheme and the amount due all require defense.',
          ],
          [
            'The defenses cost money to maintain.',
            'That establishes a funding problem. It does not show who owes the bill or who may collect it by force.',
          ],
          [
            'Every resident signed an agreement by staying dry.',
            'An unavoidable benefit can reach a person who has expressly refused the offer. Calling it a signature assumes the disputed point.',
          ],
        ],
        best: 0,
        reading: 'taxation',
      },
      {
        note: 'ancap',
        label: 'The alternative',
        situation:
          'Two insurers agree to use an independent arbitrator for collisions involving their customers. A pedestrian injured in a crash has no policy with either insurer.',
        question: 'Which problem does the injured outsider still face?',
        options: [
          [
            'Whether two insurers can ever agree in advance.',
            'This example supplies an agreement. A critic can still ask whether its incentives survive real disputes.',
          ],
          [
            'How the pedestrian can contest the forum and enforce a claim.',
            'The agreement coordinates the insurers. A case for a competitive legal order must also explain the standing and protection of people outside their contracts.',
          ],
          [
            'Which forum the insurers chose for their own disputes.',
            'The insurers settled that point in their contract. The pedestrian did not sign it.',
          ],
        ],
        best: 1,
        reading: 'courts',
      },
    ],
    finding:
      'A ballot can express a preference without granting authority. Explicit delegation can bind dissenters within agreed limits. The fair-share argument offers another possible ground for obligation.',
    open: 'When is an unrequested benefit enough to justify coercion, and what safeguards could give outsiders a meaningful hearing in a voluntary system?',
  },
  {
    id: 'work',
    title: 'Is wage labor exploitation?',
    art: 'cycle',
    level: 'Intermediate',
    summary:
      'Put Marx and Böhm-Bawerk in the same workshop. What does the gap between a wage and a sale tell us?',
    cases: [
      {
        note: 'exploitation',
        label: 'The spinner’s day',
        situation:
          'In Marx’s example a spinner earns three shillings for a day. Six hours replace the value of the wage. The next six add three more shillings of value for the owner.',
        question: 'Which objection actually engages Marx’s argument?',
        options: [
          [
            'The spinner signed the contract voluntarily.',
            'Marx allows a voluntary sale of labor power. His claim concerns the value created when that capacity is put to work.',
          ],
          [
            'The employer paid every shilling promised.',
            'The example already assumes full payment. A theory of surplus value can accept that premise.',
          ],
          [
            'Why measure the new value by socially necessary labor time?',
            'This challenges the account of value doing the work in the example. An Austrian reply asks how the expected value of the finished good shapes what firms bid for inputs.',
          ],
        ],
        best: 2,
        source: 'marx-surplus-value',
        reading: 'ownership',
      },
      {
        note: 'profits',
        label: 'A year of waiting',
        situation:
          'A crop will sell for £100 in a year. In Böhm-Bawerk’s illustration people would pay £95 for that future crop today. A producer advances £95 today for all the inputs.',
        question: 'What does the £5 gap establish in this example?',
        options: [
          [
            'A return can arise from the timing of payment.',
            'The example assumes a lower present valuation of future goods. A cooperative financing the same harvest would also have to bridge that year.',
          ],
          [
            'Five pounds is the fair wage for every year of waiting.',
            'The two valuations describe one tradeoff. They imply neither a universal rate nor a moral rule.',
          ],
          [
            'The sale shows that the producer took unusually large risks.',
            'Both values can differ even if the harvest is certain. Uncertainty could add another reason for a discount.',
          ],
        ],
        best: 0,
        source: 'bohm-bawerk-wages',
        model: 'bohm-bawerk',
      },
      {
        note: 'workers',
        label: 'The only employer',
        situation:
          'A mine is the only employer in town. A worker prefers its offer to unemployment. Relocating would require money the worker does not have.',
        question: 'What does accepting the job reveal?',
        options: [
          [
            'The worker receives the wage a rival firm would offer.',
            'A missing competitor is exactly what keeps you from observing that bid. A single buyer may have substantial bargaining power.',
          ],
          [
            'The worker prefers this offer to the available alternative.',
            'Conditional on this choice set, that preference can explain acceptance. You still need evidence about entry barriers, mobility and control of resources to judge the terms.',
          ],
          [
            'The mine creates no value for the worker.',
            'A bad alternative can make even an unfair offer valuable. A gain from trade and a dispute about its division can coexist.',
          ],
        ],
        best: 1,
        source: 'bohm-bawerk-wages',
        model: 'mises',
      },
      {
        note: 'ownership',
        label: 'The title behind the contract',
        situation:
          'Now suppose the mine was acquired through a documented seizure from local families. The current manager offers competitive wages.',
        question: 'Which issue remains under a libertarian account of property?',
        options: [
          [
            'Whether the families have a claim to restitution.',
            'A fair current offer need not repair an earlier seizure. The chain of title, identifiable victims and appropriate remedy require separate investigation.',
          ],
          [
            'Whether every worker received less than the going wage.',
            'We already know the manager offers competitive wages. Paying for labor and compensating owners for a confiscated asset discharge different claims.',
          ],
          [
            'Whether every employer in the industry seized its assets.',
            'One documented history warrants a claim about this mine. Generalizing it requires evidence about the other firms.',
          ],
        ],
        best: 0,
        reading: 'restitution',
      },
    ],
    finding:
      'A signed contract alone leaves Marx’s account of surplus value intact. Time preference offers a different account of a return on advanced funds. Bargaining power and rightful ownership need their own evidence.',
    open: 'What would the same workers choose with access to credit, rival employers and a realistic option to run the mine themselves?',
  },
  {
    id: 'ideas',
    title: 'Can you own an idea?',
    art: 'ip',
    level: 'Advanced',
    summary:
      'Test a patent argument against independent invention, confidentiality and the cost of the next discovery.',
    cases: [
      {
        note: 'ip',
        label: 'The second inventor',
        situation:
          'Ben promises a designer to keep a pump blueprint secret. Li develops the same mechanism independently. The only rule supplied says that everyone who promises secrecy must comply.',
        question: 'Whose duty follows from the rule?',
        options: [
          [
            'Ben and Li, because their pumps have the same design.',
            'Identical designs tell us nothing about whether Li has made a promise. A patent statute might supply a separate rule.',
          ],
          [
            'Ben’s. Li’s duty would need another premise.',
            'One interpretation has a real signer bound by a promise and a second person who remains free. That counterexample is enough to disprove the proposed inference.',
          ],
          [
            'Neither, because ideas can be copied without loss.',
            'Even if copying leaves the original intact, Ben has made a promise. The stated rule applies to him.',
          ],
        ],
        best: 1,
        proof: 'Institutions.contract_counterexample',
        reading: 'ip',
      },
      {
        note: 'public-goods',
        label: 'Paying for research',
        situation:
          'Designing a pump costs $90,000. Thirty farms each commit $3,000 if the prototype meets an agreed test. A lender will advance the research costs against these contracts.',
        question: 'Which obstacle remains if the prototype fails?',
        options: [
          [
            'Every farm must still pay $3,000.',
            'Success is an explicit condition in the contracts. Financing the project does not remove that condition.',
          ],
          [
            'The presence of a lender removes the cost of failure.',
            'The lender advances resources that could have gone elsewhere. Someone still bears the loss.',
          ],
          [
            'Someone must bear the cost of the failed research.',
            'The orders solve a revenue problem in the success case. The financing agreement needs to allocate the downside, which can make speculative projects harder to fund.',
          ],
        ],
        best: 2,
        reading: 'ip',
      },
      {
        note: 'monopoly',
        label: 'The price of entry',
        situation:
          'In the FDA study linked here, the median generic price was 61.4% of the earlier brand price with one generic producer and 21.2% with four.',
        question: 'What can we infer from those figures alone?',
        options: [
          [
            'Lower price ratios occurred in the group with four producers.',
            'This is a descriptive comparison. Drugs with more entrants can differ in demand, costs and other characteristics.',
          ],
          [
            'A fourth entrant caused a 40.2 percentage point drop.',
            'The difference compares one producer with four. Even a comparison with three would need a credible way to isolate the effect of entry.',
          ],
          [
            'Every patient’s pharmacy bill fell by that proportion.',
            'These are medians of manufacturer price ratios. Insurance and the terms of a prescription affect what an individual pays.',
          ],
        ],
        best: 0,
        source: 'generic-competition',
        reading: 'ip',
      },
      {
        note: 'externalities',
        label: 'The next invention',
        situation:
          'A patent raises the price of an existing device. Its defender says the prospect of exclusivity was necessary for the research to happen at all.',
        question: 'Which evidence most directly tests that defense?',
        options: [
          [
            'How much profit the current patent holder earns.',
            'A large reward after success is consistent with both an essential incentive and a windfall on work that would have happened anyway.',
          ],
          [
            'How research changes when comparable projects face different protection.',
            'A credible comparison needs variation in protection independent of expected research quality. Track access and follow-on discoveries too, since the research response is only part of the tradeoff.',
          ],
          [
            'Whether users like the device once it exists.',
            'A popular device shows demand. It leaves the financing alternatives and the incentive to develop it unresolved.',
          ],
        ],
        best: 1,
        reading: 'ip',
      },
    ],
    finding:
      'Promises can bind individual signers. A legal restriction on independent inventors needs a further justification. The innovation argument also needs a comparison with realistic ways of financing research.',
    open: 'Which projects would actually disappear under a different rule, and which discoveries would become possible when others could build on prior work?',
  },
  {
    id: 'private-law',
    title: 'Who can challenge a private police force?',
    art: 'courts',
    level: 'Intermediate',
    summary:
      'Follow a port patrol from the end of its contract to a hearing where a courier needs a bicycle back.',
    cases: [
      {
        note: 'warlords',
        label: 'The last day on duty',
        situation:
          'A patrol guards a port. Theft has fallen, shipping has grown and merchants have paid every invoice. The merchants now vote to replace the patrol with a cheaper competitor.',
        question: 'Which observation would best distinguish a hired patrol from a protection racket?',
        options: [
          [
            'The patrol hands over the gates and stops charging merchants.',
            'A disputed handover tests whether customers can actually end the arrangement. A group collecting tribute can also keep a port safe and productive.',
          ],
          [
            'The patrol can document a further decline in theft.',
            'An armed group that collects a fee on every shipment has a reason to protect commerce even if it takes the fees by force.',
          ],
          [
            'The patrol never had to sue a merchant for payment.',
            'Prompt payment is compatible with satisfaction or fear. The merchants’ first refusal tells us more.',
          ],
        ],
        best: 0,
        reading: 'warlords',
      },
      {
        note: 'protection-cartel',
        label: 'A new provider',
        situation:
          'The patrol leaves. Its replacement joins a network of insurers that share an appeals panel. A smaller insurer outside the network offers identical procedural safeguards. The panel refuses to admit it.',
        question: 'What further fact would most strongly support the claim that the network governs the port?',
        options: [
          [
            'Every member follows the same procedure for appeals.',
            'Competitors can agree on how to settle disputes while leaving outsiders free to use other procedures.',
          ],
          [
            'Most merchants prefer a provider inside the network.',
            'A large network can be convenient. Customer preference alone leaves the smaller insurer’s freedom to operate unsettled.',
          ],
          [
            'The network forcibly blocks the outsider from serving willing merchants.',
            'The network now decides who may operate even outside its own agreements. Nozick’s further question is whether protecting clients from risky procedures could justify such restrictions.',
          ],
        ],
        best: 2,
        reading: 'warlords',
      },
      {
        note: 'rich-clients',
        label: 'Five names',
        situation:
          'A warehouse guard takes a courier’s bicycle. A hearing service draws five names at random. Each party can strike two. Only the warehouse lawyer knows which judges accept a photograph as proof of ownership.',
        question: 'What advantage could the warehouse have even if every judge is honest?',
        options: [
          [
            'The warehouse must have influenced the initial draw.',
            'A random list can still favor an informed participant at the next stage. Nothing in the case shows interference with the draw.',
          ],
          [
            'The lawyer can use the vetoes to remove judges likely to accept the photo.',
            'Identical rights to strike names can have different practical value. Research on securities arbitration examines how knowledge of past decisions can affect who gets picked.',
          ],
          [
            'The lawyer can guarantee that the courier loses.',
            'The list might contain five judges who accept photographs. An information advantage changes the odds in some cases without determining every outcome.',
          ],
        ],
        best: 1,
        source: 'arbitration-repeat-parties',
        reading: 'equal-justice',
      },
      {
        note: 'nonmembers',
        label: 'Paying for a hearing',
        situation:
          'An advocate would spend $300 on the courier’s case and receive one third of any money collected. There is an 80% chance of collecting $900 and a 20% chance of collecting nothing. The advocate cares only about expected net earnings.',
        question: 'Would this arrangement pay for the advocate’s work on average?',
        options: [
          [
            'Yes. One third of the award covers the $300 cost.',
            'The fee covers the cost only on success. The advocate also spends $300 on cases where the courier collects nothing.',
          ],
          [
            'Yes. The expected recovery exceeds the cost by $420.',
            'The total expected recovery is $720, but the advocate receives only a third of it. The courier keeps the rest.',
          ],
          [
            'No. The expected fee falls $60 short of the cost.',
            'The advocate expects 80% of $300, or $240. A legal aid fund could cover the difference. Getting the bicycle back without a cash award would leave an even larger funding gap.',
          ],
        ],
        best: 2,
        reading: 'equal-justice',
      },
    ],
    finding:
      'Customers can discipline a patrol only while they can replace it. A common appeals process can help competitors cooperate, yet veto power and unequal information can put outsiders at a disadvantage. A share of an award finances only some claims.',
    open: 'Who would fund an independent hearing when someone with no money needs an immediate remedy against the port’s largest customer?',
  },
  {
    id: 'history',
    title: 'Did stateless societies work?',
    art: 'restitution',
    level: 'Intermediate',
    summary:
      'Read records from Cospaia and medieval Iceland. Separate the institutions they describe from the claims made about them.',
    cases: [
      {
        note: 'cospaia',
        label: 'A village doctor',
        situation:
          'In 1892 Filippo Natali described household heads in Cospaia dividing the expense of a doctor according to means and family size. Some contributed goods.',
        question: 'What does his account give us?',
        options: [
          [
            'An independent audit of every family’s contribution.',
            'The historian relied in part on recollections. His description cannot give a complete household ledger.',
          ],
          [
            'Proof that nobody felt pressure to pay.',
            'The account describes a meeting and contributions. Social pressure is hard to measure from that description.',
          ],
          [
            'Evidence of a local agreement to share a particular expense.',
            'The record describes how a community could coordinate payment for one service. Its retrospective character and local scale limit broader conclusions.',
          ],
        ],
        best: 2,
        source: 'cospaia-services',
      },
      {
        note: 'roads',
        label: 'Across the border',
        situation:
          'Natali reports that local residents repaired side roads in Cospaia while neighboring authorities maintained the through road. A petition answered in 1825 sought continued access to outside schools and hospitals.',
        question: 'Which assumption does the outside support challenge?',
        options: [
          [
            'That the village financed every service it used internally.',
            'A community can organize some services while relying on others for major infrastructure. A fair comparison must include those outside resources.',
          ],
          [
            'That residents ever coordinated local work.',
            'The side-road arrangement is evidence for local action. The existence of a through road does not erase it.',
          ],
          [
            'That anyone could benefit from trade across a border.',
            'Cross-border dependence is consistent with gains from trade. The records raise a question about who covered the costs.',
          ],
        ],
        best: 0,
        source: 'cospaia-petition',
        reading: 'roads',
      },
      {
        note: 'iceland',
        label: 'Changing chieftains',
        situation:
          'The Icelandic legal excerpts in Grágás describe a free farmer changing allegiance at the Alþing. Under the quoted procedure, the farmer had to join another chieftain that day.',
        question: 'Which freedom does the passage document?',
        options: [
          [
            'An unrestricted right to leave the legal order.',
            'The same-day requirement limits what exit meant. Changing representatives is different from abandoning membership.',
          ],
          [
            'A conditional choice among willing chieftains.',
            'The farmer could change allegiance without selling the farm. Family ties, distance and wealth could still constrain the practical choice.',
          ],
          [
            'A guarantee that every resident could choose any judge.',
            'The passage concerns a particular status and allegiance procedure. It gives no universal choice of judge.',
          ],
        ],
        best: 1,
        source: 'iceland-gragas',
      },
      {
        note: 'courts',
        label: 'When hearings break down',
        situation:
          'Ari’s account describes fighting disrupting two hearings over a fatal burning. It connects the dispute to changes in the organization of courts and the Law Council.',
        question: 'What would you need to estimate how often cases ended violently?',
        options: [
          [
            'The exact date of this dispute.',
            'A date can clarify the chronology of reform, but one case still supplies no frequency estimate.',
          ],
          [
            'An additional translation of the same account.',
            'A better translation might alter our reading of the incident. It does not expand the sample of disputes.',
          ],
          [
            'A wider set of cases, including ordinary peaceful resolutions.',
            'A memorable failure may be unusually likely to survive in a narrative. Estimating a rate requires a denominator and attention to which cases were recorded.',
          ],
        ],
        best: 2,
        source: 'iceland-ari',
        reading: 'courts',
      },
    ],
    finding:
      'The records describe local finance, cross-border dependence, conditional exit and disputes that sometimes overwhelmed legal procedures. Each example tests a narrower claim than the label “stateless” suggests.',
    open: 'How often did these institutions protect people with few resources, and what would comparable communities under another legal order have achieved?',
  },
]
