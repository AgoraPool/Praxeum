import type { CaseId } from './caseIndex.ts'
type CaseText = {
  title: string
  intro: string
  labels: string[]
  presets: [string, number[]][]
  results: string[]
  explain: [string, string, string]
  method: string
  limit: string
}

export const caseText: Record<CaseId, CaseText> = {
  'coin-sale': {
    title: 'Which coin would you spend?',
    intro:
      'One gold coin settles a bill of 15 silver coins. You could sell it to a dealer instead. Does the quote survive both fees?',
    labels: ['Dealer bid', 'Exchange fee', 'Travel cost'],
    presets: [
      ['Nearby', [17, 1, 0]],
      ['At par', [17, 1, 1]],
      ['Far away', [17, 1, 3]],
    ],
    results: ['Net sale', 'Bill value', 'Selling advantage', 'Total fees'],
    explain: [
      'Spend the gold. Selling it leaves a shortfall.',
      'Both routes cover exactly the bill.',
      'Sell the gold and keep the silver left over.',
    ],
    method:
      'All values are in silver coins. Selling leaves a surplus exactly when the bid exceeds 15 plus both costs. The dealer and the shop must both honor their quotes.',
    limit:
      'A fixed payment ratio creates the opportunity. With floating shop prices, exchange risk or a limited bid, the same comparison need not persist across trades.',
  },
  'first-receipt': {
    title: 'Does the first recipient win?',
    intro:
      'A builder spends new money early but has a fixed-price contract. A later recipient owes a fixed debt. Compare their real gains as input prices change.',
    labels: ['Extra input costs', 'Early purchase saving', 'Real debt relief'],
    presets: [
      ['Cost squeeze', [5, 7, 4]],
      ['Early gain', [1, 7, 4]],
      ['Loss', [8, 5, 2]],
    ],
    results: ['Builder', 'Debtor', 'Builder’s lead', 'Combined change'],
    explain: [
      'The debtor gains more despite receiving money later.',
      'Their real gains coincide.',
      'The early purchase advantage survives the cost increase.',
    ],
    method:
      'Amounts are in baskets of goods relative to unchanged prices. The builder gains the purchase saving less the unhedged cost increase. The debtor’s gain measures the drop in the purchasing power of the amount owed.',
    limit:
      'These are two positions in a larger economy. Their sum excludes lenders, suppliers and other buyers. Receipt order alone cannot identify the distribution of gains.',
  },
  'grain-carry': {
    title: 'Will the grain reach winter?',
    intro:
      'A merchant pays 40 Kč for ten units of grain and 5 Kč to carry the lot to winter. How much can spoil before storage loses money?',
    labels: ['Winter price per unit', 'Units lost per ten', 'Lots stored'],
    presets: [
      ['Surplus', [7, 2, 6]],
      ['Spoilage', [5, 3, 6]],
      ['No storage', [7, 2, 0]],
    ],
    results: ['Winter sales', 'Cost of carry and grain', 'Trading profit', 'Units delivered'],
    explain: [
      'Some grain reaches winter despite a trading loss.',
      'Receipts and outlays balance.',
      'The winter sale covers purchase and storage costs.',
    ],
    method:
      'For a positive number of lots, compare the price times the surviving units per lot with 45 Kč. Scaling up multiplies both sides equally. With no stock both are zero.',
    limit:
      'All surviving grain is offered. A warehouse owner who can raise the price by withholding inventory faces a different problem. This model leaves prices and the value of consumption at harvest open.',
  },
  'basin-budget': {
    title: 'Can efficient irrigation drain a basin?',
    intro:
      'Ten plots once drew ten units of water each. A new system saves water per plot, but the farmer can irrigate more land. Compare annual changes in the aquifer.',
    labels: ['Extra plots', 'Saving per plot', 'Annual recharge'],
    presets: [
      ['Expansion', [6, 3, 100]],
      ['Conservation', [2, 3, 100]],
      ['Drought', [1, 3, 60]],
    ],
    results: ['With upgrade', 'Old system', 'Change in balance', 'Water drawn'],
    explain: [
      'Expansion uses more than the original plots save.',
      'Extra land absorbs exactly the water saved.',
      'The upgrade improves the balance. Check whether it is still negative.',
    ],
    method:
      'Each line shows recharge minus withdrawals. A negative balance depletes the aquifer. Expansion erases the original saving when the new plots use at least ten times the saving per plot.',
    limit:
      'Both cases face the same recharge and fixed return flows. A real comparison needs measured consumptive use and responses to water rights, energy prices and crop choices.',
  },
  'orchard-sale': {
    title: 'Would a departing owner plant trees?',
    intro:
      'The harvest comes after the farm is sold. A buyer may pay more for planted land. How much future value must show up in the sale price?',
    labels: ['Share reflected in price', 'Discounted harvest', 'Planting cost'],
    presets: [
      ['Short lease', [40, 140, 80]],
      ['Full title', [100, 140, 80]],
      ['Poor soil', [100, 60, 80]],
    ],
    results: ['Sale premium', 'Planting cost', 'Seller’s net gain', 'Total net value'],
    explain: [
      'The seller would lose money. Check the net value to both parties.',
      'The seller breaks even at this price.',
      'The price premium pays for planting before harvest.',
    ],
    method:
      'All figures are present values in thousands of Kč. Multiply the harvest value by the transferable share, then subtract planting cost. At full capitalization the seller captures the entire net gain.',
    limit:
      'The model assumes an informed buyer and takes the discount rate as given. Insecure title, uncertain yields and unpriced benefits to neighbors can all change the valuation.',
  },
  'learning-cost': {
    title: 'Does learning pay for protection?',
    intro:
      'A factory makes an initial loss. Some of its know-how spreads to rivals. Compare the supported project with no factory and check whether it needed help.',
    labels: ['Benefit to other firms', 'Future private rents', 'Start-up loss'],
    presets: [
      ['Spillovers', [9, 6, 10]],
      ['Private case', [4, 12, 10]],
      ['Weak learning', [3, 6, 10]],
    ],
    results: ['Supported net value', 'No factory', 'Net benefit', 'Private return without aid'],
    explain: [
      'The gains fall short of start-up and policy costs.',
      'The supported project breaks even.',
      'The factory beats no production. Would it open anyway?',
    ],
    method:
      'All amounts are discounted millions of Kč. Support costs three in real resources beyond the start-up loss. The narrow case for intervention requires a private loss smaller than the spillover after those three are deducted.',
    limit:
      'A transfer cancels in the sum. A tariff can also affect buyers, trading partners and the incentive to lobby. Compare a voluntary training pool and targeted support before choosing a policy.',
  },
  'hiring-cost': {
    title: 'Why leave a productive job vacant?',
    intro:
      'An employer pays each incumbent 10 Kč per unit of time. A recruit asks for more. A uniform wage means everyone gets the new rate.',
    labels: ['Recruit’s wage', 'Existing staff', 'Recruit’s output value'],
    presets: [
      ['One vacancy', [14, 1, 17]],
      ['Scarce skill', [14, 1, 21]],
      ['Larger team', [14, 4, 21]],
    ],
    results: ['Output value', 'Added payroll', 'Net gain from hiring', 'Gain with separate offers'],
    explain: [
      'The uniform raise makes hiring costly. Check whether a separate offer would pay.',
      'The employer is indifferent at this wage.',
      'Output pays for the recruit and every incumbent raise.',
    ],
    method:
      'Added payroll equals the recruit’s wage plus the raise for each incumbent. A vacancy can persist despite a positive individual margin exactly when that margin falls short of all the raises combined.',
    limit:
      'One employer can set a common offer. Productivity, retention and rival offers stay fixed. Identifying monopsony in a real market requires evidence about workers’ alternatives and responses to wages.',
  },
  'job-openings': {
    title: 'Fewer hires, more jobs?',
    intro:
      'A workplace with 100 workers normally replaces ten departures. A new agreement keeps some people, adds positions and may cap entry. Track both hires and headcount.',
    labels: ['Departures prevented', 'New positions', 'Hiring cap'],
    presets: [
      ['Retention', [6, 3, 20]],
      ['Entry limit', [3, 6, 4]],
      ['Growth', [2, 6, 20]],
    ],
    results: ['Actual hires', 'Usual hires', 'Change in hiring', 'Workers at year end'],
    explain: [
      'Hiring falls. Compare the final workforce with the original 100.',
      'Hiring stays at ten. Retention determines the change in jobs.',
      'The employer recruits more than usual.',
    ],
    method:
      'Desired hires equal ten minus prevented departures plus new positions. The cap binds if it falls below that total. The workforce grows with fewer hires when replacement needs are below actual hires and actual hires are below ten.',
    limit:
      'The sliders describe separate terms of the agreement. An observed decline in hiring cannot tell us whether workers were excluded or stayed longer. No wage response is estimated here.',
  },
  'wage-bargain': {
    title: 'Who bears the profit tax?',
    intro:
      'A worker and firm divide 200 Kč. The worker can earn 100 elsewhere before the tax. Vary bargaining power, the levy and any decline in outside pay.',
    labels: ['Worker’s surplus share', 'Tax per match', 'Outside wage drop'],
    presets: [
      ['Fixed fallback', [50, 60, 0]],
      ['Spillover', [30, 30, 50]],
      ['Full worker share', [100, 70, 20]],
    ],
    results: ['Wage reduction', 'Tax paid', 'Wage loss above tax', 'Owner’s loss'],
    explain: [
      'The wage falls by less than the tax. The owner absorbs the rest.',
      'The wage reduction equals the entire levy.',
      'The outside option falls far enough that the owner gains.',
    ],
    method:
      'The worker gets the outside wage plus a fixed share of what remains after that wage and tax. Wage loss is the weighted average of the levy and the decline in outside pay. A negative owner loss is a gain.',
    limit:
      'The levy is a fixed charge on this relationship. Output and employment stay fixed. The slider assumes a change in other jobs and cannot establish whether the tax caused it.',
  },
  'pension-gap': {
    title: 'Who pays the first pension?',
    intro:
      'A retiree is owed 60. Each worker contributes 20. Redirect part of that contribution into individual accounts and test whether reserves bridge the gap.',
    labels: ['Diverted per worker', 'Contributors', 'Reserve draw'],
    presets: [
      ['Switch', [8, 3, 0]],
      ['Reserve buffer', [8, 3, 25]],
      ['Smaller cohort', [0, 2, 0]],
    ],
    results: ['Available funds', 'Pension due', 'Cash balance', 'Unfunded payment'],
    explain: [
      'The current payment needs another source of cash.',
      'The pension is covered exactly.',
      'A cash buffer remains after this payment.',
    ],
    method:
      'Multiply the number of workers by the amount each still pays into the common fund, then add the reserve draw. If the fund was already short, each redirected unit increases the immediate shortfall by one.',
    limit:
      'The model covers one period in common monetary units. It leaves future claims, account returns and borrowing costs open. A cash shortfall alone establishes neither fraud nor lifetime insolvency.',
  },
  'gallery-gifts': {
    title: 'Does a grant replace gifts?',
    intro:
      'A gallery normally attracts 100 thousand Kč. A grant may displace existing donations and signal quality to new patrons. Track the two effects separately.',
    labels: ['Grant size', 'Displaced per grant crown', 'New gifts'],
    presets: [
      ['Partial offset', [60, 70, 10]],
      ['Full offset', [60, 100, 0]],
      ['New patrons', [60, 20, 30]],
    ],
    results: ['Total funding', 'Original gifts', 'Extra funding', 'Private gifts now'],
    explain: [
      'Funding falls below its initial level.',
      'The grant adds nothing to the initial budget.',
      'Funding rises. Compare private gifts with the original 100.',
    ],
    method:
      'Figures are in thousands of Kč. Deduct displaced donations from the original gifts, add new gifts, then add the grant. Private giving can shrink while the total grows. Here displacement cannot exceed the grant.',
    limit:
      'More money at this gallery does not value the art, measure costs to taxpayers or count gifts diverted from other galleries. The two donor responses are assumptions.',
  },
  'award-limit': {
    title: 'Can a larger award deter more?',
    intro:
      'A wrong brings 100 Kč. If detected, the offender pays at most the award or the available assets, whichever is lower. Where does a higher award stop helping?',
    labels: ['Chance of recovery', 'Award ordered', 'Collectible assets'],
    presets: [
      ['Limited assets', [60, 240, 120]],
      ['Full recovery', [60, 240, 260]],
      ['At threshold', [50, 200, 300]],
    ],
    results: ['Expected payment', 'Illicit gain', 'Payment less gain', 'Collectible award'],
    explain: [
      'A positive expected monetary gain remains.',
      'The expected payment exactly offsets the gain.',
      'Expected payment exceeds the gain under risk neutrality.',
    ],
    method:
      'Multiply the recovery probability by the smaller of assets and award. Both the probability-weighted award and the probability-weighted assets must reach 100 Kč for the expected gain to be nonpositive.',
    limit:
      'The payment includes all monetary recovery. No other sanctions enter. A deterrence threshold does not establish a victim’s entitlement or justify forced labor. Errors and risk preferences can change behavior.',
  },
  'policy-trends': {
    title: 'Did the policy change the trend?',
    intro:
      'Two equal populations recorded 50 and 40 deaths from all methods of suicide before a firearm policy change in the first region. Vary the later counts and the trend assumption.',
    labels: ['Untreated trend difference', 'Policy region after', 'Comparison region after'],
    presets: [
      ['Parallel trends', [0, 46, 40]],
      ['Faster decline', [-8, 46, 40]],
      ['No effect', [-4, 46, 40]],
    ],
    results: [
      'Observed deaths',
      'Without policy',
      'Implied change in deaths',
      'Parallel-trend estimate',
    ],
    explain: [
      'The observed count is lower than the assumed alternative.',
      'The assumed trend explains the entire difference.',
      'The observed count is higher than the assumed alternative.',
    ],
    method:
      'Add the comparison region’s change to 50. Then add the trend difference you think would have occurred without the policy. Subtract this counterfactual from the observed count. The first slider can reverse the sign without changing either observation.',
    limit:
      'All counts are invented. The comparison assumes equal observation time and stable measurement. Pre-trends, migration and simultaneous reforms matter. The model omits defensive use and other outcomes.',
  },
  'invited-route': {
    title: 'Does an invitation open the road?',
    intro:
      'A tenant invites a guest. One private lane leads to the apartment. Test the landlord’s access agreement separately from a public border veto.',
    labels: [
      'Guest is invited',
      'Road owner agrees',
      'Guest easement exists',
      'Public veto applies',
    ],
    presets: [
      ['Invited', [1, 0, 0, 0]],
      ['Easement', [1, 0, 1, 0]],
      ['Border veto', [1, 1, 0, 1]],
    ],
    results: ['Right to use the lane', 'All private permissions', 'Visit can proceed'],
    explain: [
      'A private permission is missing.',
      'Private access is complete. Only the public veto blocks the visit.',
      'The guest has a permitted route.',
    ],
    method:
      'Permission or an enforceable easement opens the lane. The invite is still required. A public veto changes the modeled result exactly when both private requirements are satisfied and the veto is active.',
    limit:
      'This is a single route with settled title. It leaves disputed roads, easements of necessity, external effects and the justification for a public veto to the legal argument.',
  },
  'repair-invoice': {
    title: 'Failure, breach or deception?',
    intro:
      'A repair shop always invoices a new battery. It also guarantees the device will work. Change the facts and see which of three claims survives.',
    labels: [
      'New battery installed',
      'Shop knows what was installed',
      'Buyer relied on invoice',
      'Device fails under warranty',
    ],
    presets: [
      ['Bad part', [1, 0, 1, 1]],
      ['False bill', [0, 1, 1, 0]],
      ['Mistake', [0, 0, 1, 1]],
    ],
    results: [
      'Replacement promise broken',
      'Deliberate deception with reliance',
      'Warranty claim triggered',
    ],
    explain: [
      'The stipulated deception test fails.',
      'A failure alone can trigger the warranty.',
      'The invoice passes the narrow deception test.',
    ],
    method:
      'An uninstalled battery breaks the promise. The narrow deception rule additionally requires knowledge and reliance. Later failure independently triggers the stipulated warranty. With an installed battery, the knowledge switch is irrelevant.',
    limit:
      'Other legal elements are assumed. These switches express findings of fact, not evidence that a court has those facts. Applicable law, damages and the standard of proof require separate analysis.',
  },
  'moral-patients': {
    title: 'Who can be wronged?',
    intro:
      'Compare three proposed grounds for protection from cruelty. Can an individual qualify for protection without being able to accept a duty?',
    labels: ['Can suffer', 'Can undertake duties', 'Belongs to the human species'],
    presets: [
      ['Sentient animal', [1, 0, 0]],
      ['Human infant', [1, 0, 1]],
      ['Adult agent', [1, 1, 1]],
    ],
    results: [
      'Sentience rule',
      'Individual agency rule',
      'Human membership rule',
      'Any of the three suffices',
    ],
    explain: [
      'None of these proposed grounds applies.',
      'The inclusive rule grants protection without requiring duties.',
      'This profile qualifies even under the agency rule.',
    ],
    method:
      'The final rule accepts any one of the first three criteria. For a being unable to undertake duties, it grants protection exactly when sentience or human membership holds. This supplies a counterexample to a logical implication under that rule.',
    limit:
      'The profiles stipulate capacities. Adopting a criterion needs a moral argument, and attributing suffering requires evidence. Protection from cruelty leaves other claims open.',
  },
  'reading-rights': {
    title: 'Can everyone’s choices fit one ranking?',
    intro:
      'Ada prefers nobody reading to reading herself, and herself to Ben. Ben prefers Ada reading to himself, and himself to nobody. Can a single strict ranking respect both liberties and their shared preference?',
    labels: [
      'Ada decides for herself',
      'Ben decides for himself',
      'Respect their unanimous comparison',
    ],
    presets: [
      ['All three', [1, 1, 1]],
      ['Liberties only', [1, 1, 0]],
      ['Unanimity only', [0, 0, 1]],
    ],
    results: ['Nobody', 'Ada', 'Ben', 'Compatible rankings'],
    explain: [
      'The three arrows form a cycle. No strict ranking works.',
      'Exactly one ranking survives.',
      'Several rankings satisfy the active comparisons.',
    ],
    method:
      'Arrows run from preferred to less preferred. Ada requires nobody over Ada. Ben requires Ben over nobody. Both prefer Ada over Ben. Lean filters all six orders and proves the full cycle impossible even with arbitrary natural number scores.',
    limit:
      'Rights here mean authority over a pairwise social comparison. Treating them as choices over feasible actions instead changes the problem. No sum of pleasures is assumed.',
  },
}
