import { libertiesExamples } from './libertiesExamples.ts'
import { marketsExamples } from './marketsExamples.ts'
import { moneyExamples } from './moneyExamples.ts'

// These are editorial illustrations of the Lean statements. Shared theorems
// have one example even when several studies use the same result.
export const examples: Record<string, string> = {
  ...libertiesExamples,
  ...marketsExamples,
  ...moneyExamples,
  'Reasoning.missing_outcomes':
    'The funded district scores 70 and the unfunded one scores 60. Suppose the first would have scored 65 without funding and the second would score 60 either way. The total effect is +5. Keep the observations but change 65 to 75. Now the effect is −5.',
  'Reasoning.unseen_regime':
    'Two forecasts match every weekly sale through December. One predicts 80 sales on the first week of January, the other 81. Even perfect agreement with a finite record cannot select between unrestricted forecasts. A seasonal model adds restrictions that may favor one prediction.',
  'Reasoning.hidden_quality':
    'A contractor can reduce a 100 bill by 20 and pay a penalty of 8. Its own cost falls to 88. If the shortcut damages property worth 35, the combined resource cost rises to 115. Count the compensation only once since it changes hands.',
  'Reasoning.compensation_gap':
    'A change earns one party 90, costs another 70 and uses 12 in administration. A payment of 70 leaves the first party 8 ahead. At an administrative cost of 20 the strict surplus disappears. Feasible compensation still needs to be paid.',
  'Reasoning.sunk_cost':
    'A builder has already spent 80. Finishing costs 30 more and will bring 65. Selling the unfinished project brings 20. Both routes lose money overall, but finishing leaves a loss of 45 against 60. The same 80 enters both accounts.',
  'Reasoning.majority_cycle':
    'Ann ranks A above B above C. Ben ranks B above C above A. Claire ranks C above A above B. Ann and Claire prefer A to B, Ann and Ben prefer B to C, and Ben and Claire prefer C to A. Every voter has a consistent order.',
  'Reasoning.vote_trade':
    'Two districts each get a project worth 9 locally. All three districts pay 4 per project. The two beneficiaries each gain 1 after paying 8. The third district pays 8 and gets nothing. A winning coalition can form even with a negative sum in this accounting unit.',
  'Reasoning.missing_pledges':
    'Twelve households can each pledge 10 for a service costing 95. Full enrollment would leave 25 to spare. Two missing pledges consume 20 of that margin, leaving 5. A third would leave the service 5 short. No one can increase their pledge here.',
  'Reasoning.informed_vote':
    'A voter has one chance in 100 of deciding an outcome worth 80. Perfect information worth money only in that event yields an expected 0.8 against a cost of 2. Add 2 units of satisfaction from being informed and the total return rises to 2.8.',
  'Reasoning.dispatch_coordination':
    'Each of two insurers avoids 70 in expected losses if a crew goes out. Dispatch costs 110. Paying alone leaves either insurer 40 worse off. Splitting the bill at 55 each leaves both 15 ahead. The proof allows other splits and leaves enforcement open.',
  'Reasoning.common_rule':
    'A road operator gains 90 from a local driving rule. Each crossing between incompatible roads costs it 3. At 30 crossings the cost cancels the gain. At every higher volume the switch is unprofitable. Costs borne only by drivers do not enter this decision.',
  'Reasoning.resale_wedge':
    'Planting a shelterbelt costs 60 and yields future benefits worth 100 today. If only two fifths show up in the sale price, the seller can recover 40. Counting all benefits favors the investment, while a seller who captures only the resale premium would decline.',
  'Reasoning.common_quote':
    'A seller will take 7 and a buyer will pay 12. The next seller wants 10 and the next buyer offers 8. A quote of 9 supports one trade and leaves the other pair out. Any quote from 8 through 10 works if indifferent traders can abstain.',
  'Reasoning.profitable_but_unfunded':
    'An order requires 40 for labor and 15 for materials today. Delivery brings 65 tomorrow. A workshop with 30 on hand and no borrowing or prepayment option cannot cover 55 up front, even though the completed order would generate a surplus of 10.',
  'Reasoning.proxy_reversal':
    'A service completes 70 repairs while a rival completes 75. The first records eight duplicate claims and the second records one. Reported totals are 78 and 76. The difference in reporting errors, seven, exceeds the real gap of five and reverses the ranking.',
  'Reasoning.retained_exit':
    'The existing service scores 8. An optional trial scores 5. With free return to the existing service the best available score stays at 8. A trial worth 10 would raise it to 10. Irreversible loss of the original service breaks the first comparison.',
  'Reasoning.robust_comparison':
    'Plan A loses between 2 and 5, plan B between 6 and 9. Even A’s worst loss beats B’s best. Lower B’s minimum to 4 and the pair 5 and 4 defeats the guarantee, assuming those two losses can occur together.',
  'Reasoning.capital_upkeep':
    'A workshop starts with 60 units of productive equipment. Retirement removes 4 each year. Replacing 4 keeps the stock at 60 every year. Replacing only 3 leaves 57 after three years. This accounting example holds wear and the quality of replacement units fixed.',
  'Reasoning.coordination_trap':
    'Each network earns zero by staying put. Adopting alone costs 3, while joint adoption pays 5 to each. Neither wishes to switch first and neither wants to abandon a successful joint switch. The incentives support both outcomes without telling us which one will emerge.',
  'Reasoning.reflexive_forecast':
    'A trader reads a public prediction and commits to buying if it predicts no purchase and abstaining if it predicts a purchase. Either announcement is wrong. The contradiction depends on this response rule. It leaves room for private or probabilistic forecasts.',
  'Capital.presentValue_strict':
    'At a fixed annual discount rate of 10%, a payment of 121 in one year has a present value of 110. In two years it has a present value of 100. This comparison assumes the same positive payment and the same rate at both dates.',
  'Institutions.bridge_reversal':
    'At a wage of 10 per hour and a steel price of 6 per beam, the four-beam design costs 54 against 62 for the two-beam design. Raise steel to 14 and the figures become 86 and 78. The engineering requirements stayed fixed.',
  'Institutions.bridge_comparison':
    'Design A uses four beams and three hours. B uses two beams and five hours. If both inputs cost 8 per unit, each design costs 56. A one-unit rise in the hourly wage adds 3 to A and 5 to B, making A cheaper by 2.',
  'Calculation.indistinguishable_reports':
    'The same report arrives whether the ideal rail allocation is two or six lots out of eight. Sending four to rail loses eight score units in either case. Moving toward one target makes the other loss worse. A report that distinguishes the states would change the problem.',
  'Feedback.distance_bound':
    'Start by assigning four of eight lots to rail. Suppose the ideal is eight and capacity permits it. The rule moves one lot each round, reaching six after two rounds. The proven bound then allows an error of at most two lots. This case attains it.',
  'Feedback.convergence':
    'With room for eight lots and a target of one rail lot, the board starts at four and moves to three, two and one. It stays there on round four. The four-round guarantee uses fixed schedules and accurate comparisons between neighboring allocations.',
  'Debate.enrollment':
    'One hundred high-risk members pay 600 each and expect claims of 900 each. The 30,000 shortfall takes 60 lower-risk members to cover because each contributes 600 and expects claims of 100. The calculation excludes administrative costs and reserves.',
  'Debate.ordinal_conflict':
    'Compare a gain scored 2 with a loss scored 1. Adding signed scores favors the change. Triple only the second person’s scale. The loss is now 3, and the sum opposes the change. Both people still rank the options exactly as before.',
  'Debate.patience':
    'Cooperation pays 6 each round. A deviation pays 10 now and 2 forever after. At a continuation weight of 25%, the normalized value of deviating is 8. At 75% it is 4. Both choices tie at 50%, assuming certain detection and permanent punishment.',
  'Ceiling.binding_shortage':
    'At a clearing price of 10, both sides trade 10 units. A cap of 7 raises desired purchases to 13 and cuts offers to 7, leaving a gap of 6. The factor of two follows from the equal and opposite slopes of these two schedules.',
}
