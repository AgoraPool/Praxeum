export const libertiesExamples: Record<string, string> = {
  'Liberties.surplus_rescue':
    'A clinic has 30 blankets and must keep 18 for its patients. Lending 12 leaves exactly 18. Lending 13 leaves only 17. Adding the requested loan to the reserve gives the same cutoff. Whether anyone is entitled to borrow a blanket is a separate question.',
  'Liberties.contested_split':
    'A carpenter can make a desk for $80. A buyer values it at $140. At $100 the carpenter gains $20 and the buyer saves $40 against that valuation. At $125 their gains are $45 and $15. The same $60 total leaves plenty of room to disagree about price.',
  'Liberties.draft_incidence':
    'A mechanic earns $800 a week in civilian life. A voluntary service contract would pay $950, a gain of $150. A compulsory posting pays $500, a loss of $300. The agency saves $450 compared with hiring voluntarily. The mechanic’s position worsens by exactly that amount.',
  'Liberties.sanction_ceiling':
    'Suppose an offense yields $40 and has a one-in-ten chance of detection. Ten attempts bring in $400 before penalties. Even if every detection costs the maximum $300, the expected balance is still $100 over ten attempts. Actual detections could be more or less frequent in any one run.',
  'Liberties.entry_cost':
    'A new hire could add $240 in daily revenue and asks for $210 in wages. A $25 daily transport allowance leaves the employer $5 ahead. Raise that cost to $30 and the gain disappears. This calculation assumes the extra revenue stays fixed.',
  'Liberties.hidden_action':
    'Two couriers submit identical delivery slips. One delivered the parcel and the other kept it. A clerk following a fixed rule based only on the slip must issue the same verdict twice, so at least one verdict will be wrong. Independent confirmation from the recipient could distinguish the cases.',
  'Liberties.route_veto':
    'A visitor has permission to cross a farm and enter a guesthouse. The only path between them passes over a footbridge whose owner refuses entry. Two approvals cannot complete the trip. Building another path would change which permissions are necessary.',
  'Liberties.tax_margin':
    'An orchard earns $400 as it stands or $470 with irrigation. A fixed $60 site charge leaves $340 and $410, so irrigation still pays. A further $80 charge on the improvement cuts the second figure to $330. The comparison assumes the owner keeps the land either way.',
  'Liberties.waiting_threshold':
    'A worker has $72 and must pay $120 before a second job interview. An advance of $47 leaves the worker one dollar short. An advance of $48 covers the bill exactly. This establishes how much cash makes waiting possible, without predicting whether the interview will lead to an offer.',
  'Liberties.spending_break_even':
    'At $3 each, 16 purchases cost $48. When the price falls to $2, seven extra purchases bring spending to $46. Eight extra bring it back to $48. Spending falls only if the additional quantity stays below half the original quantity.',
  'Liberties.unpaid_balance':
    'Two people each owe $900 in compensation. One has $1,100 and can settle in full. The other pays all $250 available and still owes $650. The award was identical. How long the remaining debt will last depends on future income and repayment terms.',
  'Liberties.nested_majorities':
    'A district votes 12 to 20 against leaving. The rest of the region votes 45 to 30 in favor. That outside majority of 15 outweighs the district’s opposing majority of eight. Combining the ballots gives 57 to 50 for leaving. Which boundary should govern the decision remains open.',
  'Liberties.substitution_threshold':
    'A town counts 40 incidents of one kind and 30 of another, with every incident counted once. Suppose the first count falls by nine and the second rises by six. The new total is 31 plus 36, or 67. A rise of nine instead would erase the whole reduction.',
  'Liberties.double_booking':
    'A medical service has 14 available staff. One event requires eight and a second requires seven at the same time. Sending eight to the first leaves at most six for the second. Sending seven to each leaves the first short. Both promises require at least 15 distinct people.',
  'Liberties.last_gate':
    'Number five checkpoints from zero through four. Every gate with a number below four admits a traveler. Gate four refuses. Saying that every earlier gate admitted the traveler is true, yet extending that statement to the whole route fails at the final checkpoint. More compliant gates before it would leave the obstacle intact.',
  'Liberties.emergency_exception':
    'Leo owns a spring and Kim asks for water. One rule admits only the owner. Another also admits a stranger in an emergency. Swap Leo’s and Kim’s roles and each rule gives the same answers as before. Both treat names equally, yet they disagree about the emergency.',
  'Liberties.rights_cycle':
    'Ada would rather nobody read than read the book herself. Ben would rather read than have nobody read. Both prefer Ada reading to Ben reading. Respecting all three comparisons puts nobody ahead of Ada, Ada ahead of Ben, and Ben ahead of nobody. A consistent strict ranking cannot close that loop.',
  'Liberties.dependent_claim':
    'Imagine a tiny legal system with a keeper and a dependent animal. Its sole rule says the keeper owes the animal care. Only the keeper can understand duties. Every duty bearer is capable, yet the beneficiary is not. This illustrates logical compatibility while leaving the case for adopting the rule open.',
  'Liberties.cleaning_transfer':
    'Two families each gain $8 from clearing a drain. One family spends $14 doing the work and receives $7 from the other. Each finishes $1 ahead. If cleaning cost $15, there would be just $1 to share. With whole dollars, no payment could leave both strictly better off.',
  'Liberties.reporting_bound':
    'Last month there were 15 reported injuries and two unreported ones. This month 12 were reported. If at most four went unreported, the total cannot exceed 16, so injuries fell. If five might be missing, a tie at 17 is possible. The conclusion depends on a credible upper bound.',
  'Liberties.entertainment_threshold':
    'A $10 ticket has ten equally likely outcomes. One pays $60 and nine pay nothing, so the average payout is $6. A buyer who counts enjoyment like cash breaks even at $4 of enjoyment per ticket. At $5 the average gain is $1. The buyer’s actual enjoyment remains unknown.',
  'Liberties.school_stability':
    'Eight families want places at a school that opens with five signatures. Only signers get seats, and failure costs nothing. At three signatures, a fourth family cannot open it alone. At four, a fifth family gains a seat by signing. Once open, every remaining family wants to join.',
  'Liberties.pumping_dilemma':
    'Two farmers start with no pumping. Each extra unit earns the pumper $3 and costs each farmer $2 in water damage. Either farmer pumping alone gains $1. When both pump one unit, each earns $3 and suffers $4 of damage. Both end up $1 behind their starting positions.',
  'Liberties.loss_interval':
    'A store loses $950 during a campaign. Peaceful persuasion accounts for somewhere between $300 and $500. Suppose obstruction caused all remaining losses and no loss belongs to both causes. Subtracting the two possible extremes puts the loss from obstruction between $450 and $650. The total alone cannot narrow that range.',
  'Liberties.audience_threshold':
    'A leaflet reaches 70 people and a broadcast reaches 90. If 25 people see both, the combined audience is 70 plus 90 minus 25, or 135. That beats a meeting reaching 130. At 30 people in common the alternatives tie, and any larger overlap puts the meeting ahead.',
  'Liberties.rival_standards':
    'Two courts each earn eight points for matching rules and two extra for omitting a support duty. If both require support, switching alone cuts a court’s score from eight to two. If both omit it, switching alone cuts ten to zero. Either agreement can persist even though both courts prefer the second.',
}
