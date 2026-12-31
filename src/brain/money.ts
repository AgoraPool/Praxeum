import { caseLink } from '../simulators/caseIndex.ts'
import type { BookEntry, Critique } from './types.ts'
import type { Evidence } from './archiveType.ts'

export const moneyIndex: BookEntry[] = [
  [
    'R9',
    'N',
    'exchange-rates',
    'Rothbard rejects keeping money at home as a goal. Gold outflows once constrained banks that expanded credit faster than their peers.',
    'A factory importing a machine on credit runs a deficit today. The machine may pay for itself, but a short foreign-currency loan can still force a sale before the first shipment.',
  ],
  [
    'R10',
    'P',
    'fractional-reserves',
    'A loan can create a spendable deposit. Rothbard would separate lending saved funds from storing cash, insist on full backing for the latter and let failing banks close.',
    'A customer may knowingly buy a callable debt. That defeats the warehouse analogy for this account, while the bank still owes cash when the customer asks.',
  ],
  [
    'R13',
    'N',
    'exchange-rates',
    'A legal gold–silver ratio encourages payment in the overvalued metal and export or hoarding of the undervalued one.',
    'A narrow spread might leave both coins circulating. The metal must fetch enough elsewhere to cover melting, transport and the risk of losing a shipment.',
  ],
  [
    'R14',
    'P',
    'time-preference',
    'Rothbard praises Böhm-Bawerk for finding interest in wage advances and challenging Marx on uniform profit rates. He objects that deriving interest from discounted capital values assumes the rate.',
    'A miller can measure extra flour per sack without valuing the mill. A joint theory can use that physical yield and willingness to wait without starting from a discounted price.',
  ],
  [
    'R17',
    'E',
    'recession',
    'Rothbard argues that credit expansion misleads many firms together, especially in distant stages of production. Capital goods suffer most when continued finance fails.',
    'A common export ban can strand many sound investments. To distinguish a credit cycle, look for earlier mispricing of finance and disproportionate starts in exposed projects.',
  ],
  [
    'R19',
    'P',
    'cantillon',
    'Rothbard traces monetary expansion through successive purchases. Early recipients can buy at old prices while workers with slow wage adjustments face higher bills.',
    'A contractor may receive the first check after steel prices have already jumped. Compare the dates of sales, wages and input contracts before assigning the gain.',
  ],
  [
    'R20',
    'N',
    'cantillon',
    'Rothbard credits Cantillon with explaining how entrepreneurs coordinate uncertain markets, how lenders and borrowers set rates and how new money travels in stages.',
    'A miner buys tools locally but sends wages abroad. Knowing the injection point suggests where to investigate, while invoices and remittances reveal which prices can move first.',
  ],
  [
    'R21',
    'P',
    'time-preference',
    'Capital goods embody past labor, natural resources and time. Saving can finance longer processes that raise labor productivity, and future rents inform what buyers will pay for equipment.',
    'Better scheduling can raise output with the same machines and a shorter wait. A gain in productivity alone cannot establish that the production process lengthened.',
  ],
  [
    'R26',
    'P',
    'free-banking',
    'Rothbard sees centralized note issue and reserve injections as a way banks can expand together without losing reserves to competitors. He proposes freezing the Fed before abolishing it.',
    'Settlement loans against sound collateral can keep payrolls moving during a run. Check whether emergency loans finance withdrawals or support fresh lending against bad assets.',
  ],
  [
    'R44',
    'N',
    'fractional-reserves',
    'Rothbard compares uncovered receipts and official money creation to counterfeiting. An issuer can buy resources before others notice the dilution.',
    'A forged vault ticket lies about its origin. A clearly labeled unsecured bank promise may affect prices too, but a fraud charge requires identifying the false representation.',
  ],
  [
    'R45',
    'N',
    'fractional-reserves',
    'Rothbard distinguishes custody on demand from surrendering a present good for future repayment. Compulsory debt cancellation can override the lender’s claim.',
    'A loan can expressly let the creditor call it tomorrow, or limit recovery to pledged collateral. Read the title and default clauses before classifying a loss as theft.',
  ],
  [
    'R46',
    'E',
    'expectations',
    'Rothbard argues that new bank deposits lent to businesses can imitate extra saving, misdirecting investment toward early production stages even if consumer prices stay flat.',
    'A project financed for its full term may survive a rate reversal. Evidence of too many starts needs a comparison with funding costs, resource scarcity and expected renewals.',
  ],
  [
    'R47',
    'P',
    'cantillon',
    'Inflation can cheapen debts in real terms. Rothbard warns against treating debtor and creditor as permanent social classes.',
    'A homeowner owes a fixed mortgage and owns a bond fund. Surprise inflation cuts the real value of both. The net exposure depends on the balances and maturity dates.',
  ],
  [
    'R49',
    'N',
    'public-debt',
    'Rothbard distinguishes deficits funded by new money from bonds sold to savers. He fears displaced private investment in the second case and favors spending cuts over tax increases.',
    'Bond buyers might otherwise hold idle deposits. To show crowding out, find the loan or real input a business loses. Opposition to taxation is a separate premise.',
  ],
  [
    'R50',
    'N',
    'deflation',
    'Rothbard expects rising productivity to spread gains through gently falling prices and identifies surprise declines as particularly costly for firms that already committed to high costs.',
    'A cheaper harvest benefits buyers. A forced sale to service a fixed loan can depress neighboring collateral values and trigger another sale. The same index decline fits either story.',
  ],
  [
    'R53',
    'N',
    'deposit-insurance',
    'Rothbard argues that deposit guarantees remove a brake on lending and that a scheme cannot pool an entire industry’s simultaneous redemption shortfall.',
    'A guarantee can avert the rush that would force sales at a loss. If every bank instead owns defaulted loans, the losses remain and someone must fund the guarantee.',
  ],
  [
    'R60',
    'P',
    'time-preference',
    'Lower time preference can finance capital accumulation and higher real wages. Rothbard asks whose ends a compulsory growth target serves.',
    'A village might prefer fewer workdays to extra output. Compare the gain from a new machine with the leisure or current consumption its buyers surrender.',
  ],
  [
    'R75',
    'N',
    'exchange-rates',
    'Rothbard prefers common commodity money. Given separate fiat currencies he favors floating rates over forced parities and expects arbitrage toward equal purchasing power.',
    'A haircut cannot be shipped across an ocean. Tradable goods can anchor exchange rates while rents and local services sustain large basket-price differences.',
  ],
  [
    'R76',
    'E',
    'expectations',
    'Entrepreneurs bid for inputs according to expected future consumer sales. Rothbard distinguishes the advantage anticipated at purchase from the return actually realized.',
    'A builder may lose despite correctly estimating a one-in-four risk. Compare forecasts with repeated outcomes before treating each loss as evidence of poor judgment.',
  ],
  [
    'R79',
    'N',
    'time-preference',
    'Rothbard credits Fetter with treating each period of machine service as rent and explaining the price of the whole machine by discounting those rents.',
    'Two identical machines with different breakdown warranties can trade at different prices. Discounting works only after specifying the expected repairs and who pays for risk.',
  ],
  [
    'R80',
    'N',
    'money-origins',
    'Rothbard argues that a state can preserve a familiar unit after severing gold redemption, using legal privileges and public confidence to keep its notes circulating.',
    'A shop may keep quoting dollars after a mandate ends because its suppliers still demand them. Switching costs can sustain a currency independently of its legal origins.',
  ],
  [
    'R81',
    'P',
    'time-preference',
    'Expected discounted rents guide asset prices. Rothbard treats shareholders and productive lenders alike as suppliers of capital who bear uncertainty about future returns.',
    'A secured creditor may recover everything while equity holders lose everything. Both fund production, yet priority and voting rights change which risks they will accept.',
  ],
  [
    'R82',
    'N',
    'inflation',
    'Rothbard challenges Fisher’s price stability ideal. Keeping a price index constant during productivity growth can mask credit expansion and changes in relative prices.',
    'A fixed basket can still anchor a pension. Test how well it covers pensioners’ actual purchases and separately track any distortions in investment.',
  ],
  [
    'R86',
    'N',
    'fractional-reserves',
    'Rothbard treats demand deposits as property held in custody. Issuing more receipts than cash on hand then violates title, so he would enforce full reserves through fraud law.',
    'Two titles to the same stored coin conflict. Two disclosed debt claims on a bank’s whole portfolio need no such duplicate title. Their liquidity can still fail together.',
  ],
  [
    'R88',
    'N',
    'free-banking',
    'Rothbard expects competitors, redemption demands and immediate closure upon default to push free banks toward high reserves, even if fractional backing remains legal.',
    'A clearing association can pool reserves and lend to members. That improves survival under isolated withdrawals while allowing lower individual reserve ratios.',
  ],
  [
    'R95',
    'P',
    'deflation',
    'Rothbard challenges Friedman’s emphasis on predictive success and his account of monetary contraction during the Depression. Rothbard puts more weight on the preceding credit boom.',
    'A boom could leave banks fragile and a later monetary contraction could deepen losses. Compare districts with similar early booms and different emergency lending before choosing between remedies.',
  ],
  [
    'R98',
    'N',
    'gold-standard',
    'Rothbard favors private ownership of gold, money priced by weight and the holder’s right to demand coin as checks on official issuance.',
    'A gram fixes metal content. A mine discovery or a surge in demand for jewelry can still alter how much bread that gram buys.',
  ],
  [
    'R99',
    'N',
    'gold-standard',
    'Direct redemption at a fixed weight restrains issuers more tightly than a system in which banks hold another country’s redeemable paper as reserves.',
    'A reserve center can suspend conversion and strand its foreign holders. Direct access shortens that chain, but a domestic vault still needs enforceable redemption rules.',
  ],
  [
    'R103',
    'P',
    'stimulus',
    'Rothbard classifies government purchases as consumption because political allocation displaces voluntary uses. He doubts that calling an outlay investment makes it productive.',
    'A repaired public culvert can save crops for ten years. Its measurable output challenges the blanket classification while leaving open what the displaced private project would have produced.',
  ],
  [
    'R105',
    'N',
    'stimulus',
    'Rothbard rejects counting public services at their cost as evidence of value and proposes subtracting a fiscal burden when assessing the private product left to households.',
    'A more expensive inspection office may add no safety. Deducting its whole cost also misses any accidents prevented. Output accounts and a benefit estimate answer different questions.',
  ],
  [
    'R109',
    'N',
    'stimulus',
    'Rothbard takes Hansen’s mature-economy thesis to predict persistent stagnation as opportunities for investment run out.',
    'An unexpected invention can open an entire industry. A weaker claim about demand under slow population growth needs separate evidence on rates, investment and unused capacity.',
  ],
  [
    'R117',
    'N',
    'inflation',
    'Rothbard finds tension between Hume’s praise of gradual monetary expansion and his support for full metallic reserves. He also questions including readily sold securities in money.',
    'A gold discovery can expand coin stocks under full backing. A bill that sells easily still differs from a coin if its owner must find a buyer before paying wages.',
  ],
  [
    'R122',
    'N',
    'inflation',
    'Rothbard argues that different consumption patterns give each household a different change in living costs. He disputes adding prices quoted in unlike physical units.',
    'Multiply each price by a specified quantity and add the dollar costs. That answers what this basket costs, though it cannot measure every family’s loss of purchasing power.',
  ],
  [
    'R126',
    'P',
    'inflation',
    'Rothbard calls uncovered monetary expansion a hidden levy. He distinguishes a jump in one price from chronic inflation and describes a flight from cash when confidence collapses.',
    'A harvest failure can raise food prices while spending elsewhere falls. To explain a sustained rise in the basket, also check output and willingness to hold money.',
  ],
  [
    'R129',
    'P',
    'time-preference',
    'Rothbard attributes pure interest to preferences over dates and expects competition to narrow differences across production stages. Expected inflation also enters quoted loan rates.',
    'An insured overnight loan and a risky ten-year bond can diverge for years. Separate maturity, default and purchasing-power risks before inferring a change in patience.',
  ],
  [
    'R130',
    'N',
    'exchange-rates',
    'Coordinated monetary expansion can spare each central bank the reserve drain it would face acting alone. Rothbard sees a final limit in public flight from the currency.',
    'A temporary swap line can cover a foreign-currency payment during a panic and unwind afterward. Look at outstanding claims after maturity to distinguish emergency help from persistent expansion.',
  ],
  [
    'R133',
    'P',
    'time-preference',
    'Investment advances resources toward later consumer sales. Rothbard links it to saving, uncertainty and the adoption of longer production methods.',
    'An automated oven can shorten a bakery’s production time. The machine required prior work, so compare the entire schedule of inputs and outputs before claiming greater roundaboutness.',
  ],
  [
    'R137',
    'N',
    'stimulus',
    'Rothbard interprets Keynes’s distrust of general rules and confidence in elite judgment as sources of his preference for discretionary economic management.',
    'An automatic unemployment benefit can support spending without a minister deciding whom to hire. Keynes’s personal motives cannot settle the effect of such a rule.',
  ],
  [
    'R138',
    'P',
    'stimulus',
    'Rothbard objects to treating consumption as a stable function of income and inflation as a reliable route to lower unemployment. He emphasizes capital stages and individual expectations.',
    'A fuel shock can raise prices and destroy jobs. That defeats an unconditional tradeoff while leaving open whether spending can employ idle workers after a demand shock.',
  ],
  [
    'R172',
    'N',
    'inflation',
    'Rothbard argues that stabilizing a price index during productivity growth requires monetary intervention that changes the prices of particular goods.',
    'A credible target can also reduce uncertainty about long-term wage contracts. Compare that benefit with changes in who receives credit and what investment gets funded.',
  ],
  [
    'R173',
    'N',
    'money-origins',
    'A marketable commodity attracts new users as acceptance spreads. Rothbard traces initial purchasing power to prior uses and explains cash balances as protection against uncertainty.',
    'A tax office could accept a new token against an existing obligation. That supplies an initial use without a commodity. Wider acceptance by merchants still needs explaining.',
  ],
  [
    'R174',
    'N',
    'inflation',
    'Rothbard includes reliably redeemable deposits in money and argues that any sufficiently divisible stock can mediate trade after prices adjust. Extra units create no physical goods.',
    'Halving prices and salaries can leave a fixed mortgage untouched. A comparison of fully adjusted price scales cannot establish that the transition costs nothing.',
  ],
  [
    'R206',
    'P',
    'public-debt',
    'Bondholders lend voluntarily while future taxpayers can face compulsory repayment. Rothbard rejects the idea that domestic ownership cancels this burden and defends repudiation.',
    'A pensioner may own the bond and pay some tax too. Default changes who loses and can raise future borrowing costs. It cannot restore the resources already spent.',
  ],
  [
    'R210',
    'N',
    'inflation',
    'A dollar buys different fractions of bread, fuel and other goods. Stronger demand to hold cash tends to raise its purchasing power at a given supply.',
    'Cheaper fuel and dearer rent pull in opposite directions. A single percentage change needs specified weights, and a renter may experience a loss even when a commuter gains.',
  ],
  [
    'R214',
    'E',
    'recession',
    'Rothbard locates the original waste in the boom. A recession exposes unsuccessful projects and permits repricing and reassignment of their resources.',
    'Closing a hotel project frees electricians. If healthy firms also lose working capital, displaced workers may wait months for jobs. The need to reallocate cannot establish the efficient depth of a slump.',
  ],
  [
    'R215',
    'P',
    'stimulus',
    'Rothbard advocates more saving, less government spending and rapid liquidation in a downturn. Renewed credit expansion risks keeping unviable projects alive.',
    'Households can save by holding cash while viable firms cannot refinance payrolls. The recovery case needs a path from abstaining today to financing productive work tomorrow.',
  ],
  [
    'R228',
    'N',
    'stimulus',
    'Rothbard invokes Samuelson’s recollection of youthful excitement over The General Theory to portray the rise of Keynesian orthodoxy.',
    'A generational shift can spread both good and bad ideas. To challenge a spending multiplier, compare output after an unexpected purchase with a defensible estimate of what would have happened otherwise.',
  ],
  [
    'R229',
    'P',
    'time-preference',
    'Rothbard defines saving relative to possible consumption. Even replacing worn tools requires setting resources aside, and saved funds can pay workers before customers buy the product.',
    'A household can defer a purchase and keep cash at home. Specifying whether the money finances a tool, a loan or a larger cash balance matters for the timing of demand.',
  ],
  [
    'R230',
    'N',
    'stimulus',
    'Rothbard places Say in a continental tradition of utility, entrepreneurial coordination and production stages, also emphasizing Say’s hostility to taxes and preference for specie backing.',
    'A merchant can coordinate suppliers while taking payment in bank credit. Entrepreneurial coordination alone gives no verdict on the best reserve rule.',
  ],
  [
    'R231',
    'N',
    'stimulus',
    'Rothbard reads Say as arguing that producing one good gives its seller the means to demand other goods. Flexible prices can clear unwanted stocks.',
    'After selling grain the farmer may rebuild cash balances. Other sellers can then face weak orders together, and lower selling prices can leave them unable to service fixed debts.',
  ],
  [
    'R246',
    'N',
    'gold-standard',
    'Rothbard wants market selection of monetary metals and actual redemption at a specified gold weight as protection against deficit finance by issuance.',
    'What if users voluntarily prefer a different unit? A right to redeem promised gold respects that contract. Requiring every new contract to promise gold would restrict choice.',
  ],
  [
    'R247',
    'N',
    'speculation',
    'Accurate speculation shifts supplies toward periods of higher demand. Rothbard expects gains and losses to reward forecasting skill and speed adjustment.',
    'A trader can profit by reselling to a more optimistic buyer before a crash. Check physical stocks and releases to see whether this trade actually supplied a shortage.',
  ],
  [
    'R254',
    'P',
    'public-debt',
    'Rothbard asks why the aim of a tax cut should be to maximize government receipts and criticizes supply-side programs that leave spending untouched.',
    'A lower rate might expand the tax base without paying for itself. Track revenue, output and borrowing separately before making a claim about the size of government.',
  ],
  [
    'R259',
    'P',
    'time-preference',
    'Every production stage takes time. Rothbard treats a person’s finite lifetime as a basic scarcity alongside the labor and materials used.',
    'Two trips may take an hour each while one lets the traveler sleep. Elapsed time constrains both trips, yet its personal cost depends on the alternatives still available.',
  ],
  [
    'R260',
    'P',
    'time-preference',
    'Rothbard treats earlier enjoyment of an identical satisfaction as universally preferable. He uses this to explain a positive pure return even in production without borrowing.',
    'A freely storable claim available today includes the option to wait. That guarantees at least as many choices, but strict preference requires a reason to value early access.',
  ],
  [
    'R263',
    'N',
    'time-preference',
    'Rothbard credits Turgot with linking the price of an asset to its future income and anticipating Austrian capital theory well before Böhm-Bawerk.',
    'Two farms with identical current rents may have different expected harvests. Capitalization requires the future income path as well as an interest rate.',
  ],
  [
    'R282',
    'N',
    'time-preference',
    'Rothbard praises Wicksell for distinguishing machinery as an independent input to one firm from its origins in earlier labor and land across the economy.',
    'Tracing a press back to miners and ore does not make another press available today. A short-run production study still needs the capacity of the installed equipment.',
  ],
  [
    'U69',
    'N',
    'money-origins',
    'Urza argues that removing compulsory acceptance would let households abandon depreciating state currency for alternatives, often backed by precious metals.',
    'A grocer can legally take silver yet owe rent and taxes in the old unit. Exit becomes useful when enough suppliers and creditors also accept the alternative.',
  ],
  [
    'U199',
    'N',
    'speculation',
    'Urza argues that buying surplus stock supports producers and selling during shortages helps buyers. A gain from storing goods need not come at another trader’s expense.',
    'A warehouse owner with market power can raise prices by delaying release. Compare the sale date and the quantity sold with what rival warehouses would have supplied.',
  ],
  [
    'U208',
    'N',
    'free-banking',
    'Urza describes rivals collecting and redeeming a bank’s notes together to discipline low reserves. He cites the Scottish banks as evidence of competitive restraint.',
    'The threat can also force a solvent bank to sell assets cheaply. The failure of Scotland’s Ayr Bank in 1772 challenges any blanket claim of crisis immunity.',
  ],
  [
    'U209',
    'N',
    'free-banking',
    'Urza argues that loosening lending restrictions while retaining exclusive currency privileges can expand those privileges. He disputes treating the result as a test of free banking.',
    'Removing a lending cap and removing a guarantee change different incentives. Compare institutions facing each change separately before attributing a crisis to deregulation.',
  ],
  [
    'U210',
    'N',
    'gold-standard',
    'Urza proposes modern card payments denominated in grams of vaulted gold and links the abandonment of redemption to governments’ ability to finance wars.',
    'A card transfer can move the claim instantly. A vault audit, property rules and a working withdrawal process still determine whether the metal is actually there.',
  ],
]

export const moneyNotes: Critique[] = [
  {
    id: 'money-origins',
    title: 'Who would accept money without a state?',
    prompt: 'Why would I take a stranger’s coin if nobody makes the next shop accept it?',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Logical',
    tags: [
      'Origin of money',
      'Menger',
      'Barter',
      'Tax money',
      'Regression theorem',
      'Fiat currency',
      'Legal tender',
    ],
    claim:
      'A potter can take salt for a bowl because the shoemaker accepts salt. Every successful resale makes the next one easier. Menger’s account explains how a market can select a medium of exchange.',
    objection:
      'A treasury could announce that ten new tokens discharge a tax bill. Taxpayers now want tokens even if nobody ever used them as a commodity.',
    reply:
      'That gives the token an initial customer. It leaves open how merchants decide what a loaf should cost in tokens. An existing price list or a promise of [[gold-standard|redemption]] can help.',
    limit: 'Showing how a currency could circulate leaves its actual history to be established.',
    test: 'Trace the earliest uses of one token. Tax payments before any private trade would undermine the claim that barter must always come first.',
    sourceNumbers: [1, 4, 5, 6],
    next: [
      ['gold-standard', 'Should I insist that each unit represents gold?'],
      ['exchange-rates', 'What if every town uses a different currency?'],
      ['calculation', 'What work does a common unit do for a planner?'],
    ],
    readings: ['monetary-choice'],
  },
  {
    id: 'gold-standard',
    title: 'Would a gold standard prevent crises?',
    prompt: 'If gold keeps money honest, how did banks panic under gold?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Empirical',
    tags: [
      'Gold standard',
      'Great Depression',
      'Hard money',
      'Urza',
      'Gold backing',
      'Convertibility',
    ],
    claim:
      'A redeemable gram of gold constrains an issuer that has to deliver metal. Urza’s gold account could work with an ordinary payment card. Moving the claim electronically leaves the delivery problem intact.',
    objection:
      'The United States suffered a panic in 1893 while on gold. In the Great Depression, countries that stayed on gold often suffered deeper contractions.',
    reply:
      'Many historical banks issued [[fractional-reserves|more claims than reserves]]. That experience challenges broad claims of immunity. A vault holding every gram would face a different risk, including theft or suspension of withdrawals.',
    limit:
      'Full backing protects a weight of metal. It offers no fixed quantity of food or housing.',
    test: 'Compare promised withdrawals with delivery during a panic. Separate the ability to redeem from changes in employment and purchasing power.',
    sourceNumbers: [1, 3, 8, 10],
    next: [
      ['fractional-reserves', 'Is it fraud to lend out any of my deposit?'],
      ['deflation', 'Would falling prices under gold hurt workers?'],
      ['exchange-rates', 'Could silver circulate alongside gold?'],
    ],
    readings: ['monetary-choice'],
  },
  {
    id: 'exchange-rates',
    ...caseLink('exchange-rates'),
    title: 'Would rival currencies make trade impossible?',
    prompt: 'Do I have to be a currency trader just to buy lunch?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Institutional',
    tags: [
      'Foreign exchange',
      'Purchasing power parity',
      'Gresham’s law',
      'Bimetallism',
      'Exchange rates',
      'Trade deficit',
    ],
    claim:
      'A merchant can quote one currency and let a payment service convert the rest. The price of that convenience includes fees and the risk that exchange rates change.',
    objection:
      'Why not fix the rate? A legal conversion rule would spare everyone the uncertainty.',
    reply:
      'Suppose one gold coin pays the same bill as fifteen silver coins, but a dealer offers sixteen. Customers spend silver and sell the gold. A [[gold-standard|common metal weight]] works differently if both issuers deliver it.',
    limit:
      'Trading costs can absorb small spreads. The same goods can also have different local prices when shipping is expensive.',
    test: 'Check the dealer’s offer after conversion and transport costs. A profit that disappears after fees gives no reason for gold to leave circulation.',
    sourceNumbers: [1, 9],
    next: [
      ['money-origins', 'How could sellers converge on one unit?'],
      ['inflation', 'Can two households disagree about what a dollar buys?'],
    ],
    readings: ['monetary-choice'],
  },
  {
    id: 'fractional-reserves',
    title: 'Is fractional reserve banking fraud?',
    prompt: 'How can my money be available on demand if the bank has lent it out?',
    topic: 'Law',
    level: 'Beginner',
    kind: 'Ethical',
    tags: [
      'Fractional reserve banking',
      'Fraud',
      'Bailment',
      'Full reserves',
      'Money creation',
      'Bank deposits',
    ],
    claim:
      'Rothbard’s objection is strongest when a bank promises safekeeping and lends the same coins to someone else. A customer who knowingly lends to the bank instead owns a claim against it.',
    objection:
      'Even if the contract says debt, how can the bank promise every customer immediate cash when simultaneous withdrawals would exhaust the vault?',
    reply:
      'A bank may sell assets or borrow to pay. Its promise remains risky. Concealing that risk behind a guarantee of absolute safety can deceive customers even if no [[bank-runs|run]] occurs.',
    limit: 'Disclosure can answer a fraud objection. It cannot supply the missing cash.',
    test: 'Compare an advertisement promising segregated custody with a signed agreement authorizing lending. Determine which terms the customer saw before paying.',
    sourceNumbers: [1, 4, 5],
    next: [
      ['bank-runs', 'What if all depositors arrive together?'],
      ['free-banking', 'Could competition force banks to keep full reserves?'],
      ['ownership', 'What exactly do I own after a deposit?'],
    ],
    readings: ['banking'],
  },
  {
    id: 'bank-runs',
    title: 'Can a run destroy a solvent bank?',
    prompt: 'If my bank fails when people ask for their money, was it ever solvent?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Logical',
    tags: ['Bank run', 'Liquidity', 'Insolvency', 'Fire sales', 'Diamond and Dybvig'],
    claim:
      'Yes. A bank can own loans worth more than its debts at maturity and still lack the cash to meet withdrawals today.',
    objection:
      'Rothbard argues that the run simply exposes an existing shortfall in immediately available reserves.',
    reply:
      'Give a bank $20 cash and loans paying $80 later against $90 of deposits. A forced sale at three quarters of face value leaves just $80 in cash. The rush itself can turn a $10 cushion into a $10 loss.',
    limit:
      'A [[deposit-insurance|credible guarantee]] could prevent that sale. It cannot restore loan payments from borrowers who have already defaulted.',
    test: 'Compare recoveries on similar loans held to maturity with the sale proceeds during the run. A shortfall even at maturity points toward insolvency.',
    sourceNumbers: [1, 5, 6],
    next: [
      ['deposit-insurance', 'Who should protect my deposit?'],
      ['free-banking', 'Would competing banks help a rival meet withdrawals?'],
    ],
    readings: ['banking'],
  },
  {
    id: 'deposit-insurance',
    title: 'Does deposit insurance reward reckless banks?',
    prompt: 'Why would I check what my bank does if someone else covers my loss?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Empirical',
    tags: ['Deposit insurance', 'Bank bailout', 'Moral hazard', 'FDIC', 'Guarantee'],
    claim:
      'A guarantee can weaken depositor scrutiny before trouble and reduce panic withdrawals during it. A useful design must address both effects.',
    objection:
      'A worker waiting for wages cannot audit hundreds of commercial loans. Without protection a rumor can start a costly [[bank-runs|run]].',
    reply:
      'An insurer can monitor the loans, charge risky banks more and let shareholders absorb losses before covering deposits. The hard case arises when many banks take the same risk and the entire fund falls short.',
    limit:
      'Research on a particular run and cross-country comparisons of banking crises measure different outcomes.',
    test: 'After a coverage increase, track withdrawals during scares and risky lending before the next scare. A quieter queue alone cannot establish that the bank became safer.',
    sourceNumbers: [1, 5, 6, 7],
    next: [
      ['free-banking', 'Could a private clearinghouse do that monitoring?'],
      ['public-debt', 'Would a guarantee leave a bill for taxpayers?'],
    ],
    readings: ['banking'],
  },
  {
    id: 'free-banking',
    title: 'Would rival banks keep each other honest?',
    prompt: 'Without a central bank, what stops every bank printing endless notes?',
    topic: 'Economics',
    level: 'Advanced',
    kind: 'Institutional',
    tags: ['Free banking', 'Central bank', 'Deregulation', 'Scotland', 'Clearinghouse', 'Urza'],
    claim:
      'Competitors can collect an issuer’s notes and demand settlement. Urza argues that the threat of coordinated redemption limits how far a single bank can expand.',
    objection:
      'If banks expand together or borrow from one another, the pressure may arrive only after large losses have accumulated.',
    reply:
      'Adam Smith describes a Scottish bank whose notes came back quickly for metal. It borrowed through London bills and continued for more than two years. Competition exposed the strain but allowed time for losses to grow.',
    limit:
      'Removing a lending cap while retaining [[deposit-insurance|public guarantees]] changes different incentives from removing both.',
    test: 'Watch a fast-growing bank’s net settlement payments and emergency borrowing. If it can keep replacing reserves cheaply, redemption pressure alone supplies weak discipline.',
    sourceNumbers: [1, 2, 3, 8],
    next: [
      ['bank-runs', 'Can a rival force a good bank to close?'],
      ['gold-standard', 'What happens if I insist on payment in metal?'],
      ['cartels', 'Could the banks coordinate their expansion?'],
    ],
    readings: ['banking'],
  },
  {
    id: 'inflation',
    title: 'Does printing money always raise prices?',
    prompt: 'The central bank expanded its balance sheet. Why didn’t my grocery bill double?',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Empirical',
    tags: ['Money printing', 'Inflation', 'Money supply', 'CPI', 'Cost of living', 'Price index'],
    claim:
      'New spending can bid up prices relative to what they would have been. The observed change also depends on production and how much cash people want to hold.',
    objection:
      'Austrians sometimes call the expansion itself inflation. Does that make the claim true whatever happens to prices?',
    reply:
      'Use separate measures. A baker selling 100 loaves for $200 charges $2 each. At 150 loaves for $240 the price falls to $1.60 despite higher spending. We still need to learn whether new deposits financed that spending.',
    limit:
      'One food price reveals little about rents. A weighted index describes a basket and can miss the [[cantillon|distribution of losses]].',
    test: 'Measure account balances, actual spending and units sold separately. If balances grow while spending stays fixed, a simple proportional prediction for prices fails.',
    sourceNumbers: [1, 3, 4],
    next: [
      ['cantillon', 'Who gets the advantage of spending first?'],
      ['deflation', 'Would falling prices be better?'],
      ['fractional-reserves', 'Can ordinary banks create money too?'],
    ],
    readings: ['price-level'],
  },
  {
    id: 'cantillon',
    ...caseLink('cantillon'),
    title: 'Who benefits from getting new money first?',
    prompt: 'Is inflation just a way to make bankers rich at my expense?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Empirical',
    tags: [
      'Cantillon effect',
      'Redistribution',
      'Inflation tax',
      'Debtors',
      'Creditors',
      'Wealth inequality',
    ],
    claim:
      'Early access can let a buyer spend before prices rise. Rothbard highlights the advantage when a person’s selling prices rise ahead of their costs.',
    objection:
      'The borrower has to repay the loan. A worker who receives no new money might gain if inflation reduces the real burden of a fixed mortgage.',
    reply:
      'A contractor can get the first loan yet lose money on a fixed-price roof when steel gets expensive. A supplier holding steel can gain. Follow contracts and [[inflation|price changes]] alongside the new money.',
    limit:
      'A gain on a mortgage balance can coexist with trouble paying this month’s bills if wages lag.',
    test: 'Rank households by receipt date and separately by their net fixed debts. If costs and debts reverse the ranking, timing alone cannot identify the winners.',
    sourceNumbers: [1, 5, 6],
    next: [
      ['inflation', 'How could I measure the loss in my budget?'],
      ['deflation', 'What if prices and incomes fall instead?'],
      ['inequality', 'How does the starting distribution matter?'],
    ],
    readings: ['price-level'],
  },
  {
    id: 'deflation',
    title: 'Are falling prices bad for the economy?',
    prompt: 'Why should I fear cheaper groceries?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Empirical',
    tags: ['Deflation', 'Debt deflation', 'Falling prices', 'Great Depression', 'Productivity'],
    claim:
      'A better harvest can lower prices while feeding more people. Rothbard points to cheaper goods as a way the benefits of productive investment reach buyers.',
    objection:
      'If my shop earns fewer dollars while my debt stays fixed, I may have to sell equipment. Forced sales can lower the value of other borrowers’ collateral.',
    reply:
      'Both cases matter. Historical evidence finds a weak general link between consumer price declines and depression outside the 1930s. Losses on property pledged against loans deserve separate attention.',
    limit:
      'History alone cannot tell us whether a particular [[recession|slump]] would have been milder under a different monetary policy.',
    test: 'Compare output per worker, loan arrears and forced asset sales. Rising production at lower costs fits a different account from falling orders and spreading defaults.',
    sourceNumbers: [1, 7, 8],
    next: [
      ['gold-standard', 'How did countries on gold fare in the Depression?'],
      ['bank-runs', 'Could a fall in collateral set off a bank run?'],
      ['speculation', 'What if traders buy the cheap harvest and hold it back?'],
    ],
    readings: ['price-level'],
  },
  {
    id: 'speculation',
    ...caseLink('speculation'),
    title: 'Do speculators make shortages worse?',
    prompt: 'A trader bought up grain and sold it for more. How is that helping anyone?',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Institutional',
    tags: ['Speculation', 'Hoarding', 'Grain', 'Storage', 'Price gouging', 'Urza'],
    claim:
      'A merchant who buys at harvest and sells in winter can carry food to the season when it matters more. Urza emphasizes that a gain from the trade need not be someone else’s loss.',
    objection:
      'A merchant controlling the only granary can profit from delaying sales while people go hungry.',
    reply:
      'Competing stores have a reason to release stock when prices rise. That answer depends on access to warehouses and transport. A [[monopoly|single gatekeeper]] changes the calculation.',
    limit:
      'Even perfect competition cannot sell sacks that have already been eaten. An empty warehouse can coincide with a sharp price spike.',
    test: 'Compare deliveries and release dates across markets with one warehouse and several. Profits without extra winter supply weaken the storage defense.',
    sourceNumbers: [1, 2, 9],
    next: [
      ['monopoly', 'What if nobody can open a rival granary?'],
      ['inflation', 'How do I distinguish a grain shortage from inflation?'],
    ],
    readings: ['price-level'],
  },
  {
    id: 'time-preference',
    title: 'Does waiting explain all interest?',
    prompt: 'Why should money earn anything just because a year passes?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Logical',
    tags: [
      'Time preference',
      'Böhm-Bawerk',
      'Discount rate',
      'Capital',
      'Saving',
      'Interest rates',
      'Investment',
    ],
    claim:
      'Workers may want pay today for a product sold next year. Rothbard identifies a return to advancing resources even when the owner uses savings and no bank lends.',
    objection:
      'Someone choosing $90 today over $100 next month might face eviction tomorrow. Another might distrust the future payment. Can either choice measure impatience alone?',
    reply:
      'Both change what early payment can accomplish. Compare equally safe payments after meeting the emergency. The [[profits|return on the business]] also depends on what the tools produce and what customers pay.',
    limit:
      'The discounting simulator starts with a rate. Its arithmetic cannot establish where that rate came from.',
    test: 'Allow free, safe storage of the earlier payment. It offers at least the later option. Someone planning to store every dollar can still be indifferent, so strict preference needs more support.',
    sourceNumbers: [1, 3],
    next: [
      ['profits', 'How much of a business owner’s return pays for waiting?'],
      ['expectations', 'Could a low loan rate mislead an investor?'],
      ['stimulus', 'Where does a household’s unspent income go?'],
    ],
    readings: ['saving-and-spending'],
    simulator: 'bohm-bawerk',
    proof: 'Capital.presentValue_strict',
  },
  {
    id: 'public-debt',
    title: 'Do we owe the national debt to ourselves?',
    prompt: 'If citizens own the bonds, who actually loses when the government borrows?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Ethical',
    tags: ['Public debt', 'National debt', 'Deficits', 'Crowding out', 'Taxes', 'Government bonds'],
    claim:
      'A domestic bond can cancel in a consolidated account while shifting income between people. Rothbard stresses that buying the bond is voluntary while paying the taxes that service it may be compulsory.',
    objection:
      'If the interest rate stays below income growth, the government could refinance indefinitely without raising taxes.',
    reply:
      'That can happen. Debt growing by 2% against income growing by 4% shrinks relative to income. But the crane hired for the public job may still delay a private factory, and the [[taxation|authority to tax]] remains a separate issue.',
    limit: 'Repudiation would also impose losses, including on pensioners who bought bonds.',
    test: 'List the bondholders, taxpayers and users of the project. Then raise the refinancing rate above growth. Who pays if the government has to change course?',
    sourceNumbers: [1, 4],
    next: [
      ['stimulus', 'Can the public job create extra output?'],
      ['taxation', 'Does benefiting from the bridge mean I agreed to pay?'],
      ['cantillon', 'Could inflation transfer the loss to bondholders?'],
    ],
    readings: ['saving-and-spending'],
  },
  {
    id: 'stimulus',
    title: 'Can public spending end a recession?',
    prompt: 'Why leave a crew idle when the town has a bridge to fix?',
    topic: 'Economics',
    level: 'Advanced',
    kind: 'Empirical',
    tags: [
      'Keynes',
      'Fiscal stimulus',
      'Government spending',
      'Say’s law',
      'GDP',
      'Multiplier',
      'Aggregate demand',
    ],
    claim:
      'A public order can restart idle production. The Austrian challenge is to identify exactly which workers, tools and private plans the order displaces.',
    objection:
      'Households and firms can all seek larger cash balances at once. If orders collapse, waiting for private investment to absorb the saving can leave workers unemployed.',
    reply:
      'An idle crew can put an idle crane to work. If the crane is already booked, the same bridge contract may delay a factory. A local output gain can also draw resources from other regions.',
    limit:
      'Higher GDP alone cannot tell us how highly residents value the bridge or whether [[public-debt|borrowing]] was justified.',
    test: 'After an unexpected spending increase, compare employment, contractor prices and delays to competing projects in the recipient town and its neighbors. Check whether national output also rose.',
    sourceNumbers: [1, 2, 5, 6],
    next: [
      ['public-debt', 'Would debt finance pass the bill to someone else?'],
      ['recession', 'Why did the crew lose its jobs in the first place?'],
      ['time-preference', 'Could private saving finance the same work?'],
    ],
    readings: ['saving-and-spending'],
  },
]

export const moneyEvidence: Evidence[] = [
  {
    id: 'trade-strategies',
    title: 'How a medium of exchange emerges',
    kind: 'Paper',
    author: 'Nobuhiro Kiyotaki and Randall Wright',
    year: '1989',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v97y1989i4p927-54.html',
    locator:
      'On Money as a Medium of Exchange. Journal of Political Economy 97(4), pp. 927–954. Abstract on trading equilibria involving commodity or fiat money.',
    finding:
      'In a model of specialized traders meeting at random, some patterns of mutually advantageous exchange support commodity money and others support fiat money. What people expect others to accept matters alongside physical usefulness.',
    limit:
      'An equilibrium describes why traders keep accepting an object. It cannot date the first transaction or establish how a particular currency gained acceptance.',
    notes: ['money-origins', 'calculation'],
  },
  {
    id: 'yap-stones',
    title: 'Did stones on Yap have no other value?',
    kind: 'Paper',
    author: 'Dror Goldberg',
    year: '2005',
    url: 'https://ideas.repec.org/a/mcb/jmoncb/v37y2005i5p957-67.html',
    locator:
      'Famous Myths of “Fiat Money”. Journal of Money, Credit and Banking 37(5), pp. 957–967. Abstract on Yap stones, shells and the difficulty of classifying historical money.',
    finding:
      'Goldberg revisits the stones of Yap and examples involving shells. He disputes treating these cases as money with neither intrinsic value nor legal status. The institutional history of the object matters to the classification.',
    limit:
      'Challenging particular examples leaves open whether another society could adopt a unit without any prior use.',
    notes: ['money-origins'],
  },
  {
    id: 'interwar-gold',
    title: 'Gold, banking panics and interwar contractions',
    kind: 'Historical study',
    author: 'Ben S. Bernanke and Harold James',
    year: '1991',
    url: 'https://ideas.repec.org/h/nbr/nberch/11482.html',
    locator:
      'The Gold Standard, Deflation, and Financial Crisis in the Great Depression: An International Comparison. In R. Glenn Hubbard, ed., Financial Markets and Financial Crises, pp. 33–68. Abstract on the 24-country comparison.',
    finding:
      'Comparing 24 countries, Bernanke and James report worse depressions in countries that stayed on gold and in those more vulnerable to serious banking panics. They examine the role of falling prices in shrinking borrower and bank net worth.',
    limit:
      'Countries differed in financial institutions and chose when to leave gold. The historical comparison covers an interwar system with bank credit and offers no direct test of fully backed private vault receipts.',
    notes: ['gold-standard', 'deflation', 'bank-runs'],
  },
  {
    id: 'parity-debate',
    title: 'How close do exchange rates get to purchasing power parity?',
    kind: 'Paper',
    author: 'Alan M. Taylor and Mark P. Taylor',
    year: '2004',
    url: 'https://www.aeaweb.org/articles?id=10.1257/0895330042632744',
    locator:
      'The Purchasing Power Parity Debate. Journal of Economic Perspectives 18(4), pp. 135–158. Review of purchasing power parity over different horizons.',
    finding:
      'The review traces why estimates of purchasing power parity changed with the sample period, dataset size and methods for studying adjustment. Long-run convergence and an accurate forecast of next month’s currency price pose different tests.',
    limit:
      'The aggregate comparison does not imply that an identical coin will buy the same local service in two different towns.',
    notes: ['exchange-rates', 'gold-standard'],
  },
  {
    id: 'liquidity-pooling',
    title: 'How useful deposits can leave banks vulnerable',
    kind: 'Paper',
    author: 'Douglas W. Diamond and Philip H. Dybvig',
    year: '1983',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v91y1983i3p401-19.html',
    locator:
      'Bank Runs, Deposit Insurance, and Liquidity. Journal of Political Economy 91(3), pp. 401–419. The model permits a run equilibrium and identifies conditions for public insurance to help.',
    finding:
      'In the Diamond–Dybvig model depositors learn privately when they need cash. A demand contract lets them pool that uncertainty but also admits a destructive run. Under specified conditions, public insurance can improve the contract.',
    limit:
      'This is a theoretical result. It cannot determine which depositors were deceived, how often runs occur or how much risk a guarantee encourages banks to take.',
    notes: ['fractional-reserves', 'bank-runs', 'deposit-insurance'],
  },
  {
    id: 'depositor-networks',
    title: 'Who withdrew from a solvent bank?',
    kind: 'Paper',
    author: 'Rajkamal Iyer and Manju Puri',
    year: '2012',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.102.4.1414',
    locator:
      'Understanding Bank Runs: The Importance of Depositor-Bank Relationships and Networks. American Economic Review 102(4), pp. 1414–1445. Abstract on withdrawals at a solvent bank and the limits of insurance.',
    finding:
      'Account-level records show that uninsured customers were especially likely to withdraw during the run. Stronger relationships with the bank reduced withdrawals and social networks also mattered. Some relationships were lost even though the bank was solvent.',
    limit:
      'Individual withdrawal patterns at one bank cannot identify the long-run effect of a national guarantee on portfolio risk.',
    notes: ['bank-runs', 'deposit-insurance', 'free-banking'],
  },
  {
    id: 'coverage-and-crises',
    title: 'Did guarantees make banking systems safer?',
    kind: 'Paper',
    author: 'Aslı Demirgüç-Kunt and Enrica Detragiache',
    year: '2002',
    url: 'https://ideas.repec.org/a/eee/moneco/v49y2002i7p1373-1406.html',
    locator:
      'Does deposit insurance increase banking system stability? An empirical investigation. Journal of Monetary Economics 49(7), pp. 1373–1406. Cross-country analysis of explicit guarantees, 1980–1997.',
    finding:
      'Across 61 countries in 1980–1997, explicit deposit insurance was associated with more instability. The adverse relationship was stronger where the institutional environment was weak and interest rates had been deregulated.',
    limit:
      'Guarantee design and the choice to adopt it can reflect prior banking problems. The comparison cannot isolate every cause of a crisis.',
    notes: ['deposit-insurance', 'free-banking'],
  },
  {
    id: 'scottish-redemption',
    title: 'How a Scottish bank financed returning notes',
    kind: 'Historical document',
    author: 'Adam Smith',
    year: '1776',
    url: 'https://www.gutenberg.org/files/3300/3300-h/3300-h.htm',
    locator:
      'An Inquiry into the Nature and Causes of the Wealth of Nations. Book II, chapter II. Locate the new bank established in Scotland and the following paragraphs on bills drawn on London.',
    finding:
      'Smith describes a Scottish bank issuing notes that customers soon presented for metal. It financed the drain through bills drawn on London. When operations stopped, he reports about £200,000 of notes and over £600,000 of bills outstanding.',
    limit:
      'Smith’s narrative gives a concrete case of redemption pressure. It supplies neither a representative reserve ratio for Scotland nor a comparison of otherwise identical banking laws.',
    notes: ['free-banking', 'fractional-reserves'],
  },
  {
    id: 'nominal-wealth',
    title: 'Who gains when inflation reduces the value of debt?',
    kind: 'Paper',
    author: 'Matthias Doepke and Martin Schneider',
    year: '2006',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v114y2006i6p1069-1097.html',
    locator:
      'Inflation and the Redistribution of Nominal Wealth. Journal of Political Economy 114(6), pp. 1069–1097. Abstract on estimated US exposure through bonds and fixed-rate mortgages.',
    finding:
      'The authors measure exposures to nominal claims in the United States. Their estimated inflation scenario shifts wealth toward younger middle-class households with fixed-rate mortgages and away from older wealthy holders of bonds.',
    limit:
      'The result depends on the assumed inflation episode and the portfolios measured. It cannot establish the net welfare effect of a particular monetary intervention.',
    notes: ['inflation', 'cantillon', 'public-debt'],
  },
  {
    id: 'deflation-history',
    title: 'When did falling prices accompany depression?',
    kind: 'Paper',
    author: 'Andrew Atkeson and Patrick J. Kehoe',
    year: '2004',
    url: 'https://ideas.repec.org/a/aea/aecrev/v94y2004i2p99-103.html',
    locator:
      'Deflation and Depression: Is There an Empirical Link? American Economic Review, Papers and Proceedings 94(2), pp. 99–103. Summary of the comparison of 17 countries.',
    finding:
      'The authors compare output and inflation over more than a century in 17 countries. Outside the 1930s they find little general evidence linking deflation to depression.',
    limit:
      'The association changes across periods. An average cannot separate gains from cheaper production from debt distress in any single recession.',
    notes: ['deflation', 'inflation', 'recession'],
  },
  {
    id: 'commodity-storage',
    title: 'What can grain storage explain about price spikes?',
    kind: 'Paper',
    author: 'Angus Deaton and Guy Laroque',
    year: '1992',
    url: 'https://ideas.repec.org/a/oup/restud/v59y1992i1p1-23..html',
    locator:
      'On the Behaviour of Commodity Prices. Review of Economic Studies 59(1), pp. 1–23. Abstract on storage, stockouts and annual observations for thirteen commodities.',
    finding:
      'Deaton and Laroque test competitive storage predictions for thirteen commodities. Once inventories hit zero, traders cannot bring a future harvest forward. This constraint can produce occasional large price spikes even with competition.',
    limit:
      'The model leaves features of actual prices unexplained. A particular shortage still needs evidence on inventories, ownership and shipments.',
    notes: ['speculation', 'monopoly'],
  },
  {
    id: 'discounting-review',
    title: 'Can a choice between two paydays measure impatience?',
    kind: 'Paper',
    author: 'Shane Frederick, George Loewenstein and Ted O’Donoghue',
    year: '2002',
    url: 'https://www.aeaweb.org/articles?id=10.1257/002205102320161311',
    locator:
      'Time Discounting and Time Preference: A Critical Review. Journal of Economic Literature 40(2), pp. 351–401. The review distinguishes observed choices across dates from patience alone.',
    finding:
      'Reviewing three decades of intertemporal choice research, the authors document large differences in estimated discount rates. They distinguish a preference over timing from other influences on observed choices.',
    limit:
      'The review cannot recover the pure rate of interest from one loan contract or establish that a worker accepts early pay only because of impatience.',
    notes: ['time-preference', 'workers', 'rationality'],
  },
  {
    id: 'debt-rollover',
    title: 'Can growth make refinancing public debt feasible?',
    kind: 'Paper',
    author: 'Olivier Blanchard',
    year: '2019',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.109.4.1197',
    locator:
      'Public Debt and Low Interest Rates. American Economic Review 109(4), pp. 1197–1229. Presidential address, first two arguments on rollover and capital accumulation.',
    finding:
      'Blanchard distinguishes rolling debt over when safe rates remain below economic growth from the effects on capital accumulation and welfare. Servicing a debt without a later tax increase can be feasible under those conditions.',
    limit:
      'This presidential address develops a conditional argument. A specific borrower may face higher rates or lose access to refinancing.',
    notes: ['public-debt', 'time-preference'],
  },
  {
    id: 'regional-procurement',
    title: 'How US regions responded to military purchases',
    kind: 'Paper',
    author: 'Emi Nakamura and Jón Steinsson',
    year: '2014',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.104.3.753',
    locator:
      'Fiscal Stimulus in a Monetary Union: Evidence from US Regions. American Economic Review 104(3), pp. 753–792. Abstract on military purchases and the interpretation of a relative multiplier.',
    finding:
      'The authors estimate a relative regional output multiplier of about 1.5 using variation in military procurement. Regions face common national tax and monetary policies.',
    limit:
      'The estimate compares regions. A nationwide spending increase may trigger different taxes and monetary policy, and production gains need a separate comparison with the value of what was purchased.',
    notes: ['stimulus', 'public-debt'],
  },
  {
    id: 'national-multipliers',
    title: 'Does unused capacity change the spending multiplier?',
    kind: 'Paper',
    author: 'Valerie A. Ramey and Sarah Zubairy',
    year: '2018',
    url: 'https://ideas.repec.org/a/ucp/jpolec/doi10.1086-696277.html',
    locator:
      'Government Spending Multipliers in Good Times and in Bad: Evidence from US Historical Data. Journal of Political Economy 126(2), pp. 850–901. Abstract on slack and estimates near the zero lower bound.',
    finding:
      'Ramey and Zubairy estimate US government spending multipliers below one across slack conditions in historical data. Estimates near the zero lower bound are less settled and some specifications reach 1.5.',
    limit:
      'The historical record includes large wars. The timing and composition of a particular civilian investment program may differ.',
    notes: ['stimulus', 'recession'],
  },
]
