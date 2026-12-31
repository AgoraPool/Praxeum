import { caseLink } from '../simulators/caseIndex.ts'
import type { BookEntry, Critique } from './types.ts'
import type { Evidence } from './archiveType.ts'

export const marketsIndex: BookEntry[] = [
  [
    'R2',
    'N',
    'knowledge',
    'Ads spread information about alternatives. Even a persuasive brand requires the buyer to adopt a preference.',
    'A blind tasting can rank two drinks differently from a branded one. Voluntary choice still leaves room for advertising to shape tastes.',
  ],
  [
    'R5',
    'P',
    'monopoly',
    'Defining monopoly as a state privilege leads Rothbard to favor repealing exclusive grants over prosecuting successful firms.',
    'A merger can remove the only rival ferry without a license. Compare fares and service with a credible second operator before dismissing market power.',
  ],
  [
    'R11',
    'P',
    'opportunity-cost',
    'Bastiat’s broken window and a visible public dam both direct attention away from uses of the same money that never occur.',
    'A builder idle during a slump might otherwise sit at home. Ask which labor and materials the repair actually displaces before extending the fable to recession policy.',
  ],
  [
    'R18',
    'E',
    'profits',
    'Owners forecast sales before hiring and discover a workable firm size by risking losses. Some pursue favors instead.',
    'A protected supplier can grow after a poor forecast. Check whether customers could switch before treating growth as evidence of foresight.',
  ],
  [
    'R22',
    'P',
    'ancap',
    'Rothbard separates voluntary accumulation under secure titles from gains obtained through government seizure and credits the former with wider occupational choice.',
    'A mill can buy labor freely on confiscated land. Trace the land title separately from the wage contracts before classifying its gains.',
  ],
  [
    'R23',
    'E',
    'exploitation',
    'Capitalists advance wages while goods mature. Rothbard separates interest for waiting from profit on an uncertain sale and stresses replacement investment.',
    'A worker cooperative can borrow and pay advances too. Waiting explains a financing cost while leaving ownership of the residual open.',
  ],
  [
    'R24',
    'E',
    'cartels',
    'Cheating, imports and entry undermine output quotas. A universal cartel would also lose external prices needed for calculation.',
    'A small group of cement works can observe deliveries and punish discounts while still buying fuel competitively. The calculation objection leaves such a cartel intact.',
  ],
  [
    'R28',
    'E',
    'charity',
    'Gifts express a donor’s preferences. Rothbard argues that compulsory transfers can discourage gifts and that investment can prevent future need.',
    'A family may prefer an enforceable food benefit to a discretionary gift. Measure both displaced donations and meals actually received.',
  ],
  [
    'R31',
    'N',
    'taxation',
    'Rothbard draws class lines between net recipients and payers of state privileges, emphasizing rivalry within occupational groups.',
    'A nurse pays taxes and earns a public salary. Counting the whole salary as a privilege overlooks the value of the work and the alternative wage.',
  ],
  [
    'R34',
    'P',
    'monopoly',
    'Competition means freedom to challenge incumbents through better products and methods, even in a market with very few sellers.',
    'A second cable network may cost more than customers would ever save. Legal permission to build it gives the incumbent little reason to cut prices.',
  ],
  [
    'R38',
    'P',
    'resource-depletion',
    'An owner can sell future harvests through the asset’s price today. Rothbard argues that new techniques expand usable reserves and that restrictions can favor incumbents.',
    'Selling a forest captures timber rents but may miss flood protection downstream. An owner who expects higher timber prices can still cut sooner than neighbors want.',
  ],
  [
    'R40',
    'P',
    'calculation',
    'Expected final purchases guide upstream bids for equipment and labor. A producer seeking high selling prices also wants cheap inputs.',
    'A wealthy buyer can outbid many households for scarce water. Revenue reveals purchasing power alongside preferences and cannot rank the urgency of needs by itself.',
  ],
  [
    'R54',
    'N',
    'foreign-aid',
    'Learning how a tractor works cannot finance one. Rothbard stresses saved capital per worker and the ability to import food after crop failure.',
    'A village with a donated tractor but no repair skills illustrates a second bottleneck. Trade can deliver grain while families without income still go hungry.',
  ],
  [
    'R55',
    'P',
    'inequality',
    'Wages, rents and profits emerge as production contracts are made. There is no separate moment when society divides a finished stockpile.',
    'Identical workshops can pay different shares to workers under different bargaining rules. An income distribution remains measurable without a central distributor.',
  ],
  [
    'R56',
    'P',
    'trade-shock',
    'Differences in skills, equipment and terrain encourage exchange. A wider market sustains narrower specialties that workers improve through practice.',
    'A town’s specialized machinists can lose their livelihood when one buyer leaves. Productivity gains and exposure to disruption can grow together.',
  ],
  [
    'R65',
    'N',
    'participation',
    'Special interests can devote a whole career to securing privileges while dispersed taxpayers have little reason to study each favor.',
    'A consumer group can pool monitoring costs. Look for actual access to decisions before treating expertise or leadership as proof of capture.',
  ],
  [
    'R68',
    'N',
    'rationality',
    'Actors treat some surroundings as fixed conditions and others as tools, according to what they think they can change.',
    'A farmer who expects dry weather still chooses how much seed to plant. Forecasts can guide action even when the actor cannot change the weather.',
  ],
  [
    'R69',
    'N',
    'inequality',
    'Rothbard suspects envy behind leveling proposals and doubts enforced equality could cure it. Unexpressed envy is invisible to action theory.',
    'A voter can favor wider educational access while welcoming a neighbor’s raise. A vote alone cannot identify the motive Rothbard imputes.',
  ],
  [
    'R70',
    'P',
    'inequality',
    'Equality requires a specified dimension. Rothbard defends equal liberty, opposes uniform outcomes and warns that extending an unjust burden can make things worse.',
    'Equal access to an exam leaves scores and talents diverse. The uniformity objection reaches only policies that actually require uniformity.',
  ],
  [
    'R77',
    'N',
    'minimum-wage',
    'Rothbard rejects an independent fair price and warns that appeals to fairness often conceal demands for protection.',
    'Two nurses with equal duties may ask about unequal pay. A market quote records terms but leaves the employer’s reasons and any promises open to scrutiny.',
  ],
  [
    'R84',
    'N',
    'foreign-aid',
    'Government aid burdens taxpayers, can entrench recipient rulers and may subsidize exporters chosen by the donor state.',
    'An unrestricted grant directly to households bypasses favored suppliers. Its effects deserve separate measurement even if compulsory finance remains objectionable.',
  ],
  [
    'R89',
    'E',
    'ancap',
    'Voluntary transfers of valid titles bring expected gains to both parties. Rothbard extends this to a claim about maximizing welfare across the market.',
    'A contract for noisy night deliveries can disturb a third party. Protecting neighbors requires specifying their rights before adding up gains.',
  ],
  [
    'R92',
    'N',
    'tariffs',
    'Specialization by relative cost favors unilateral removal of barriers. Retaliation restricts domestic buyers even when another government started the dispute.',
    'A credible threat could secure foreign concessions. Compare the probability and duration of those gains with the cost of carrying out the threat.',
  ],
  [
    'R104',
    'N',
    'profits',
    'A desire for gain can drive production or plunder. A constant motive by itself cannot explain a sudden burst of inflation.',
    'Two rivals merge and their incentives to cut prices weaken. Look for the changed constraint before extrapolating one industry’s price jump to the economy.',
  ],
  [
    'R113',
    'P',
    'insurance',
    'Subsidized demand and restricted medical supply can raise prices. Rothbard expects risk-based premiums and separately objects to involuntary commitment.',
    'A pooled premium can survive when members commit before learning their risks. Emergency treatment still requires a rule for patients unable to express consent.',
  ],
  [
    'R124',
    'N',
    'factory-wages',
    'Mass production gave a growing population employment and cheaper goods. Rothbard describes early gains in workers’ living standards as rapid and steady.',
    'Output per worker can rise for decades while real wages lag. Check hours and household costs before treating later abundance as evidence about the first factory generation.',
  ],
  [
    'R125',
    'N',
    'infant-industries',
    'Young firms face incumbents at home too. Rothbard sees no special case for shielding them at a border and expects temporary protection to persist.',
    'A pioneer might train rivals’ workers without capturing the return. Establish that spillover and test survival after support ends before choosing a tariff.',
  ],
  [
    'R131',
    'N',
    'trade-shock',
    'Even a country less efficient in every activity can have a comparative advantage. Under gold redemption Rothbard also describes outflows checking domestic credit expansion.',
    'Freight can swallow the gains from a small cost difference. And a country with floating paper money faces no automatic drain of redeemable gold.',
  ],
  [
    'R132',
    'P',
    'externalities',
    'A forced trade changes at least one party’s choice. Rothbard predicts that the resulting distortions prompt either repeal or escalating controls.',
    'A smoke limit costs a mill money and can reduce illness next door. Neither the mill’s loss nor later adjustments show that the stated health goal failed.',
  ],
  [
    'R141',
    'P',
    'ancap',
    'Rothbard sees secure property and freedom of exchange as increasingly necessary to coordinate complex industry.',
    'A private power grid still needs rules for connecting rivals. Identify who sets access terms before attributing reliable coordination to noninterference.',
  ],
  [
    'R142',
    'P',
    'workers',
    'Workers weigh extra earnings against leisure and forecast demand when choosing skills. Higher pay should draw people to scarce occupations.',
    'Training a surgeon takes years. A wage increase can signal scarcity immediately while doing little for patients waiting this month.',
  ],
  [
    'R143',
    'E',
    'ownership',
    'Initial transformation can establish lasting title even through later disuse. Land prices reflect discounted rents, while improvements require reinvestment. Conquest can invalidate a landlord’s claim.',
    'A fenced pasture may already support seasonal herders. A profitable improvement and a high resale price cannot settle the earlier rights.',
  ],
  [
    'R148',
    'P',
    'automation',
    'Higher productivity can make the next hour of leisure more valuable than the goods another hour of work would buy.',
    'A worker forced onto short hours can want the lost shift back. Separate chosen reductions in hours from underemployment.',
  ],
  [
    'R157',
    'N',
    'factory-wages',
    'Rothbard disputes an automatic return to subsistence because households can limit family size. He also ties Malthus’s concern about general gluts to the postwar slump.',
    'Families facing high child mortality may not adjust births quickly. Check fertility, survival and earnings separately before ruling out population pressure.',
  ],
  [
    'R160',
    'N',
    'market-socialism',
    'Rothbard reads communism as Marx’s guiding objective and asks how production would be organized when work is imagined as creative cooperation.',
    'A cooperative can assign unpleasant shifts by rotation. That answers one coordination question, while competing claims on scarce equipment still need a decision rule.',
  ],
  [
    'R161',
    'P',
    'exploitation',
    'Rothbard challenges technological determinism, the split into two uniform classes and the reconciliation of labor values with similar profit rates across industries.',
    'A worker with pension shares can remain dependent on wages. Mixed roles weaken a rigid classification without resolving the separate debate over prices of production.',
  ],
  [
    'R166',
    'N',
    'tariffs',
    'Rothbard interprets export promotion and chartered monopolies as instruments of state building that enrich favored merchants.',
    'A treasury might prize bullion as a wartime reserve. That explains a ruler’s motive while leaving the loss of imports to households in view.',
  ],
  [
    'R170',
    'N',
    'minimum-wage',
    'An enforced wage floor excludes contracts below it. Rothbard expects firms to reject workers whose extra output cannot cover the required pay.',
    'A single buyer of labor may already pay below the value of extra output. A moderate floor can erase that discount without eliminating the job.',
  ],
  [
    'R175',
    'E',
    'monopoly',
    'Rothbard reserves monopoly for direct or indirect state exclusion, which narrows buyer choice even if prices stay unchanged.',
    'A sole mountain pass can support high charges without an exclusive license. Removing statutory barriers and measuring pricing power answer different questions.',
  ],
  [
    'R189',
    'E',
    'pollution',
    'Rothbard treats perceptible intrusions without an easement as nuisances and asks for proof of harm from imperceptible pollutants. He favors suits against public and private polluters.',
    'Several factories can jointly cause disease without any one source being identifiable beyond reasonable doubt. A right to sue may then leave losses uncompensated.',
  ],
  [
    'R191',
    'N',
    'factory-wages',
    'Better nutrition and medicine can lower deaths before births fall. Rothbard leaves the effect of extra population on output per person to evidence.',
    'An expanding city can gain specialized services while crowding its wells. Compare net output per resident and local resource costs across the transition.',
  ],
  [
    'R192',
    'P',
    'poverty',
    'Investment raises productive capacity. Rothbard also predicts that making low income a condition of aid can discourage earning more.',
    'A grant may finance childcare needed to start work. Estimate responses to actual benefit withdrawal rules before generalizing to every transfer.',
  ],
  [
    'R196',
    'E',
    'minimum-wage',
    'Rothbard predicts queues under a binding ceiling and unsold offers under a floor. A cap on loan rates can ration riskier borrowers out of credit.',
    'A delayed truck can empty shelves before an unregulated retailer reprices. Distinguish a temporary stockout from persistent excess demand at a fixed price.',
  ],
  [
    'R200',
    'P',
    'automation',
    'Longer methods can yield more units or make an entirely new product feasible. Rothbard values the extra output by what buyers pay.',
    'A new machine may raise physical output while competition cuts revenue. Measure quantities, quality and prices separately before inferring a productivity decline.',
  ],
  [
    'R204',
    'N',
    'tariffs',
    'Import barriers can immobilize labor and equipment in expensive activities. A bilateral trade deficit alone gives little reason to protect them.',
    'A machinist cannot move a family as easily as a buyer can switch brands. Account for the duration of local losses alongside cheaper imports.',
  ],
  [
    'R217',
    'P',
    'cartels',
    'Compulsory reports can reveal secret discounts to cartel members, while fixed compliance costs weigh more heavily on entrants.',
    'The same reports could expose overcharging to buyers. Compare disclosure to buyers alone with public posting of every rival’s current terms.',
  ],
  [
    'R221',
    'N',
    'profits',
    'Rothbard faults Ricardo’s long-run cost focus for sidelining entrepreneurs. He credits his school’s monetary cycle theory but criticizes its treatment of deposits.',
    'A model of normal returns can omit forecasting by design. It becomes incomplete when used to explain which shop survives a surprise order.',
  ],
  [
    'R222',
    'P',
    'poverty',
    'Rothbard links high living standards to investment and identifies licensing barriers to small enterprises. He also stresses personal responsibility for saving.',
    'Two families face the same prices but only one has reserves after illness. Removing a license fee need not finance the other family’s first tools.',
  ],
  [
    'R238',
    'P',
    'rationality',
    'People can be mistaken about their interests while retaining the right to pursue them. Rothbard expects exchange to channel private gain into service.',
    'A well-paid broker can sell a complex product to a confused saver. Respecting the buyer’s choice leaves disclosure and fraud open to review.',
  ],
  [
    'R241',
    'N',
    'profits',
    'Rothbard credits Smith on specialization but faults his labor-cost account, neglect of entrepreneurial forecasts and support for interest ceilings.',
    'A lecturer creates value without leaving a physical object. That challenges a narrow production category without settling Smith’s separate case for regulating risky loans.',
  ],
  [
    'R242',
    'P',
    'inequality',
    'Rothbard expects freedom from legal castes to let productive newcomers rise in the income ranks.',
    'A promising apprentice may lack collateral to open a shop. Test mobility among equally skilled applicants from different family backgrounds.',
  ],
  [
    'R243',
    'N',
    'social-security',
    'Rothbard compares compulsory retirement finance to a chain scheme and argues that workers can bear a second burden when earlier promises come due.',
    'An ongoing payroll tax can pay a stable benefit with a stable support ratio. Test the funding arithmetic separately from the ethics of compulsion.',
  ],
  [
    'R255',
    'N',
    'tariffs',
    'Tariffs protect local sellers from geographical competition and divert resources from higher-value uses elsewhere.',
    'An exporter can absorb part of a duty by cutting its price. Compare prices on both sides of the border to identify the burden.',
  ],
  [
    'R266',
    'N',
    'unemployment-insurance',
    'Rothbard predicts lower wage demands clear labor markets and treats refusal of available terms differently from exclusion by a legal floor.',
    'A laid-off cook might accept the going wage while a restaurant searches in another town. Time needed to find each other defeats an immediate clearing claim.',
  ],
  [
    'R267',
    'N',
    'unemployment-insurance',
    'Benefits reduce the extra cash gained by taking a job now. Rothbard thinks this can sustain restrictive wage bargains by keeping competitors out.',
    'Severance paid even after reemployment can also lengthen a search. Savings and financing constraints deserve a test alongside incentives.',
  ],
  [
    'R268',
    'P',
    'unions',
    'Rothbard defends peaceful strikes and rejects force against replacements. He predicts excluded workers will depress wages elsewhere and fixed contracts will lag during inflation.',
    'A profitable plant may share existing rents without cutting jobs. Follow hiring, output and outside pay before attributing a union gain to displacement.',
  ],
  [
    'R275',
    'P',
    'monopsony',
    'Rival employers should bid total compensation, including benefits, toward the discounted value of extra output. Mobility should narrow regional pay gaps.',
    'A costly move can preserve a gap between identical plants. Check take-home pay, benefits, housing and the number of credible alternative offers.',
  ],
  [
    'R278',
    'N',
    'water',
    'Drought prices let households choose what to conserve. Rothbard also proposes transferable rights over sea areas to encourage aquaculture.',
    'A migratory fish crosses a surveyed boundary. Owners may race to catch it unless they coordinate harvests across its range.',
  ],
  [
    'R279',
    'P',
    'ownership',
    'Saving accumulates a stock of useful goods. Rothbard traces acquisitions back to production and exchange or to seizure.',
    'An inherited plantation can combine lawful improvements with an earlier confiscation. Valuing the crop cannot establish title to the site.',
  ],
  [
    'R280',
    'P',
    'poverty',
    'Rothbard expects benefit levels, eligibility burdens and stigma to affect enrollment. He also argues that subsidies can freeze capital in inefficient firms.',
    'Simpler forms may reach eligible people already working. Compare earnings and hours as well as caseloads before treating higher take-up as evidence of dependence.',
  ],
  [
    'U105',
    'E',
    'charity',
    'Urza contrasts gifts with dues-based mutual aid, describes funds that pay search expenses and favors diversified personal saving over statutory pensions.',
    'A miners’ society can know its members well and still lose contributors in the same closure. Diversification must extend beyond the town.',
  ],
  [
    'U111',
    'E',
    'insurance',
    'Urza proposes pooled insurance for rare costs, charity for outsiders and private credential checks. He questions delays imposed on consenting patients.',
    'An unconscious traveler cannot compare hospital records. Advance accreditation can help subscribers but leaves a question about standards and payment for strangers.',
  ],
  [
    'U129',
    'P',
    'resource-depletion',
    'Urza expects scarcity to reward preservation and exploration. He compares recycling with disposal plus fresh extraction and proposes downstream suits against polluters.',
    'A cheap landfill can leak long after its owner disappears. Private cost comparisons miss future damages that affected neighbors cannot recover.',
  ],
  [
    'U189',
    'P',
    'minimum-wage',
    'Urza argues that entry burdens weaken workers’ outside options, a costly minimum can deter hiring and labor-saving machines release resources for other uses.',
    'A legal right to open a stall helps little without working capital. Compare credible outside offers and lifetime earnings after displacement.',
  ],
  [
    'U195',
    'E',
    'predation',
    'Urza argues that rivals can buy discounted inventory to resell later and that a price rebound invites entry.',
    'An airline seat expires at departure. A carrier controlling scarce gates might recoup losses before new flights start.',
  ],
  [
    'U196',
    'E',
    'cartels',
    'A cartel tempts members to undercut and outsiders to enter. Urza argues that prohibition can protect established illicit suppliers against newcomers.',
    'Frequent transparent auctions let incumbents detect a defection and retaliate. Legal entry can coexist with durable collusion.',
  ],
  [
    'U197',
    'E',
    'monopoly',
    'Urza distinguishes high sales from power to dictate terms. He concedes that exclusive control of an irreplaceable resource could defeat entry.',
    'One local well can have such power until a replacement is drilled. The relevant horizon is how long residents can wait for water.',
  ],
  [
    'U207',
    'P',
    'social-security',
    'Urza expects public guarantees to weaken personal preparation because households bear less of the cost of inadequate saving.',
    'A household may save less because a pension pools longevity risk. Compare total retirement consumption and hardship before inferring irresponsibility.',
  ],
]

export const marketsEvidence: Evidence[] = [
  {
    id: 'wage-bins',
    title: 'The Effect of Minimum Wages on Low-Wage Jobs',
    kind: 'Paper',
    author: 'Doruk Cengiz, Arindrajit Dube, Attila Lindner and Ben Zipperer',
    year: '2019',
    url: 'https://ideas.repec.org/a/oup/qjecon/v134y2019i3p1405-1454..html',
    locator:
      'Quarterly Journal of Economics 134(3), pp. 1405–1454. Abstract and estimates by wage interval.',
    finding:
      'For 138 US state minimum wage increases over 1979–2016, jobs near or above the new floor roughly offset the shortfall below it. Total low-wage employment changed little on average over the following five years.',
    limit:
      'Some tradable sectors showed losses. A count of jobs cannot track every worker who lost a position, changed hours or missed a chance to enter.',
    notes: ['minimum-wage'],
  },
  {
    id: 'retail-employers',
    title: 'Minimum Wage Employment Effects and Labour Market Concentration',
    kind: 'Paper',
    author: 'José Azar, Emiliano Huet-Vaughn, Ioana Marinescu, Bledi Taska and Till von Wachter',
    year: '2024',
    url: 'https://ideas.repec.org/a/oup/restud/v91y2024i4p1843-1883..html',
    locator:
      'Review of Economic Studies 91(4), pp. 1843–1883. Abstract and estimates by concentration in US retail labor markets.',
    finding:
      'Employment responses to minimum wage increases were more positive in concentrated markets. The estimates imply employment gains at the highest concentrations.',
    limit:
      'Employer concentration measures one possible source of wage-setting power. Local product demand or commuting options may also vary.',
    notes: ['monopsony', 'minimum-wage'],
  },
  {
    id: 'union-votes',
    title: 'Economic Impacts of New Unionization on Private Sector Employers: 1984–2001',
    kind: 'Paper',
    author: 'John DiNardo and David S. Lee',
    year: '2004',
    url: 'https://ideas.repec.org/a/oup/qjecon/v119y2004i4p1383-1441..html',
    locator:
      'Quarterly Journal of Economics 119(4), pp. 1383–1441. Abstract and comparison around the vote threshold.',
    finding:
      'Comparing narrow wins and losses in US private-sector union elections held in 1984–1999, the authors estimated small effects on employment, survival and output. Estimated wage effects were near zero.',
    limit:
      'Close elections identify the effect of winning recognition in marginal workplaces. A large negotiated pay increase or established industry-wide agreement presents a separate question.',
    notes: ['unions'],
  },
  {
    id: 'return-protection',
    title: 'The Return to Protectionism',
    kind: 'Paper',
    author: 'Pablo D. Fajgelbaum, Pinelopi K. Goldberg, Patrick J. Kennedy and Amit K. Khandelwal',
    year: '2020',
    url: 'https://ideas.repec.org/a/oup/qjecon/v135y2020i1p1-55..html',
    locator:
      'Quarterly Journal of Economics 135(1), pp. 1–55. Abstract, short-run US trade and welfare estimates.',
    finding:
      'In the 2018 US tariff dispute, import buyers bore an estimated $51 billion in losses. Accounting for producer gains and tariff revenue, the model estimated an aggregate real income loss of $7.2 billion.',
    limit:
      'The aggregate figure depends on a model. Neither total tells how the same households fared over subsequent decades.',
    notes: ['tariffs', 'trade-shock'],
  },
  {
    id: 'cotton-blockade',
    title: 'Temporary Protection and Technology Adoption: Evidence from the Napoleonic Blockade',
    kind: 'Paper',
    author: 'Réka Juhász',
    year: '2018',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20151730',
    locator:
      'American Economic Review 108(11), pp. 3339–3376. Abstract, regional exposure to the blockade of 1803–1815.',
    finding:
      'Regions in the French Empire with greater protection from British competition developed more capacity in mechanized cotton spinning. Some advantage persisted long after the blockade.',
    limit:
      'Technology adoption in one industry does not establish that the overall gains paid for dearer cloth and lost opportunities elsewhere.',
    notes: ['infant-industries', 'tariffs'],
  },
  {
    id: 'import-exposure',
    title:
      'The China Syndrome: Local Labor Market Effects of Import Competition in the United States',
    kind: 'Paper',
    author: 'David H. Autor, David Dorn and Gordon H. Hanson',
    year: '2013',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.103.6.2121',
    locator:
      'American Economic Review 103(6), pp. 2121–2168. Abstract, local industry exposure from 1990 to 2007.',
    finding:
      'US labor markets more exposed to Chinese import competition experienced higher unemployment, lower labor force participation and lower wages. The authors used growth in Chinese exports to other high-income countries to isolate the supply shock.',
    limit:
      'The inference depends on those exports capturing changes in Chinese supply. Local losses alone leave national consumer gains unresolved.',
    notes: ['trade-shock', 'unemployment-insurance'],
  },
  {
    id: 'kenya-transfers',
    title: 'General Equilibrium Effects of Cash Transfers: Experimental Evidence From Kenya',
    kind: 'Paper',
    author: 'Dennis Egger, Johannes Haushofer, Edward Miguel, Paul Niehaus and Michael Walker',
    year: '2022',
    url: 'https://ideas.repec.org/a/wly/emetrp/v90y2022i6p2603-2643.html',
    locator:
      'Econometrica 90(6), pp. 2603–2643. Abstract, experiment across 653 rural Kenyan villages.',
    finding:
      'One-time transfers of roughly $1,000 to over 10,500 poor households increased recipient consumption and assets. Nearby firms and households receiving no transfer also gained, with little local price inflation.',
    limit:
      'Direct cash transfers differ from government budget aid. The experiment leaves donor costs and long-term national growth open.',
    notes: ['foreign-aid', 'poverty'],
  },
  {
    id: 'uganda-grants',
    title: 'Local Capture: Evidence from a Central Government Transfer Program in Uganda',
    kind: 'Paper',
    author: 'Ritva Reinikka and Jakob Svensson',
    year: '2004',
    url: 'https://ideas.repec.org/a/oup/qjecon/v119y2004i2p679-705..html',
    locator:
      'Quarterly Journal of Economics 119(2), pp. 679–705. Abstract, Ugandan primary school survey for 1991–1995.',
    finding:
      'Schools received on average 13 percent of their grants for nonwage expenses. Local officials and politicians captured most of the funds.',
    limit:
      'These were domestic transfers. The findings demonstrate a possible failure of delivery and give no general leakage rate for international aid.',
    notes: ['foreign-aid'],
  },
  {
    id: 'engels-pause',
    title:
      'Engels’ pause: Technical change, capital accumulation, and inequality in the British industrial revolution',
    kind: 'Historical study',
    author: 'Robert C. Allen',
    year: '2009',
    url: 'https://ideas.repec.org/a/eee/exehis/v46y2009i4p418-435.html',
    locator:
      'Explorations in Economic History 46(4), pp. 418–435. Abstract, British historical series for 1760–1913.',
    finding:
      'Allen’s reconstruction shows output per worker and profits rising while real wages stagnated in the first half of the nineteenth century. Wages and productivity rose together after midcentury.',
    limit:
      'Conclusions depend on reconstructed price and wage series. The alternative facing an individual factory recruit could be worse even during a period of flat real wages.',
    notes: ['factory-wages', 'automation'],
  },
  {
    id: 'robot-exposure',
    title: 'Robots and Jobs: Evidence from US Labor Markets',
    kind: 'Paper',
    author: 'Daron Acemoglu and Pascual Restrepo',
    year: '2020',
    url: 'https://ideas.repec.org/a/ucp/jpolec/doi10.1086-705716.html',
    locator:
      'Journal of Political Economy 128(6), pp. 2188–2244. Abstract, exposure to industrial robots across US commuting zones.',
    finding:
      'An additional robot per thousand workers reduced the estimated employment-to-population ratio by 0.2 percentage points and wages by 0.42 percent.',
    limit:
      'The estimated exposure effects concern industrial robots in a particular period. Other tools and newly created tasks may have different effects.',
    notes: ['automation', 'factory-wages'],
  },
  {
    id: 'water-comparisons',
    title:
      'Using Nonpecuniary Strategies to Influence Behavior: Evidence from a Large-Scale Field Experiment',
    kind: 'Paper',
    author: 'Paul J. Ferraro and Michael K. Price',
    year: '2013',
    url: 'https://ideas.repec.org/a/tpr/restat/v95y2013i1p64-73.html',
    locator:
      'Review of Economics and Statistics 95(1), pp. 64–73. Abstract, randomized utility messages to over 100,000 households.',
    finding:
      'Households receiving comparisons with neighbors conserved more water than those receiving simple appeals or technical information. Effects were stronger among high users and declined over time.',
    limit:
      'The trial identifies a way to influence consumption. The welfare consequences for families with unusual water needs remain open.',
    notes: ['water'],
  },
  {
    id: 'kansas-water',
    title:
      'Does efficient irrigation technology lead to reduced groundwater extraction? Empirical evidence',
    kind: 'Paper',
    author: 'Lisa Pfeiffer and C.-Y. Cynthia Lin',
    year: '2014',
    url: 'https://ideas.repec.org/a/eee/jeeman/v67y2014i2p189-208.html',
    locator:
      'Journal of Environmental Economics and Management 67(2), pp. 189–208. Abstract, dropped-nozzle center pivots in western Kansas.',
    finding:
      'More efficient technology raised average groundwater extraction in this setting, partly because farmers changed crops.',
    limit:
      'Farm withdrawals and net basin depletion can differ when water returns to an aquifer. Changes in crop choice depend on local opportunities and water rights.',
    notes: ['resource-depletion', 'water'],
  },
  {
    id: 'transfer-work',
    title:
      'Debunking the Stereotype of the Lazy Welfare Recipient: Evidence from Cash Transfer Programs',
    kind: 'Paper',
    author: 'Abhijit V. Banerjee, Rema Hanna, Gabriel E. Kreindler and Benjamin A. Olken',
    year: '2017',
    url: 'https://ideas.repec.org/a/oup/wbrobs/v32y2017i2p155-184..html',
    locator:
      'World Bank Research Observer 32(2), pp. 155–184. Abstract, reanalysis of seven randomized government transfer programs in six developing countries.',
    finding:
      'The authors found no systematic evidence that cash transfers discouraged work across the programs studied.',
    limit:
      'Specific eligibility thresholds can still deter extra hours. The results need not extend to other benefit schedules, public budgets or permanent programs.',
    notes: ['poverty'],
  },
  {
    id: 'pension-notch',
    title: 'The Effect of Income on Mortality: Evidence from the Social Security Notch',
    kind: 'Paper',
    author: 'Stephen E. Snyder and William N. Evans',
    year: '2006',
    url: 'https://ideas.repec.org/a/tpr/restat/v88y2006i3p482-495.html',
    locator:
      'Review of Economics and Statistics 88(3), pp. 482–495. Abstract, statutory variation around the 1917 birth cohort in the US.',
    finding:
      'The cohort receiving lower benefits worked more after retirement. The authors estimated higher mortality in the higher-benefit group.',
    limit:
      'The comparison concerns specific older cohorts. Changes in work are a proposed mechanism and an increase in pensions today need not have the same health effect.',
    notes: ['social-security'],
  },
]

export const marketsNotes: Critique[] = [
  {
    id: 'minimum-wage',
    title: 'Does a higher minimum wage cost jobs?',
    prompt: 'My pay rose and everyone kept their jobs. Where are the layoffs?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Minimum wage', 'Price floor', 'Living wage', 'Entry-level jobs', 'Unemployment'],
    claim:
      'If a trainee would add $12 an hour after other costs, a shop has a reason to drop the position at a legal minimum of $15. The person turned away may never appear in a layoff count.',
    objection:
      'A study of 138 US increases found that new jobs at or above the minimum roughly offset missing jobs below it. The predicted loss seems hard to find.',
    reply:
      'A firm paying $10 may already earn $18 from an extra hire. If the firm has [[monopsony|power to set wages]], a $15 minimum can leave the hire profitable.',
    limit:
      'The law rules out certain offers. Its effect on total employment depends on the size of the increase, employer power and changes in output.',
    test: 'Track applications, first hires, total hours and earnings in comparable towns before and after a rise. Did inexperienced workers lose access while incumbents gained?',
    next: [
      ['monopsony', 'Could my employer pay more and hire more people?'],
      ['poverty', 'Would a cash grant help me more than a raise?'],
    ],
    readings: ['wage-floor'],
    sourceNumbers: [1, 2, 3, 4],
  },
  {
    id: 'monopsony',
    ...caseLink('monopsony'),
    title: 'Can an employer profit from keeping a job vacant?',
    prompt: 'If another worker would earn the shop money, why leave a vacancy?',
    kind: 'Logical',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Monopsony',
      'Company town',
      'Wage setting',
      'Labor market concentration',
      'Employer power',
    ],
    claim:
      'Two applicants would each bring in $17 an hour. One accepts $10 and the other needs $14. At a uniform wage the owner keeps $7 by hiring one and only $6 by hiring both. Recruiting the second requires raising the first worker’s pay too.',
    objection:
      '[[minimum-wage|A $14 floor]] leaves only $3 on one hire and $6 on two. The business expands after a mandated raise. Does this settle the policy question?',
    reply:
      'With separate offers of $10 and $14 the shop could already hire both. A nearby competitor offering $14 could also end the original arrangement.',
    limit:
      'US retail estimates show more positive employment effects in concentrated markets. Counting employers alone misses switching costs and the terms on which they recruit.',
    test: 'Check whether a recruitment raise also reaches incumbents. If it never does, the extra payroll cost in this example disappears.',
    next: [
      ['unions', 'Could a union negotiate the same expansion?'],
      ['workers', 'How easy is it for me to leave?'],
    ],
    readings: ['wage-floor'],
    sourceNumbers: [2, 3, 4],
  },
  {
    id: 'unions',
    ...caseLink('unions'),
    title: 'Do unions raise wages by excluding other workers?',
    prompt: 'Why call our union a cartel when the company bargains as one team?',
    kind: 'Institutional',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Unions', 'Collective bargaining', 'Strike', 'Replacement workers', 'Labor cartel'],
    claim:
      'Workers can jointly withhold their labor. Rothbard objects to blocking willing replacements by force and predicts that displaced applicants will compete for jobs elsewhere. The prediction requires actual displacement.',
    objection:
      'A single buyer can depress wages by restricting hiring. [[monopsony|Bargaining over a uniform wage]] could increase both pay and employment. Workers might also negotiate safer equipment that reduces injuries and turnover.',
    reply:
      'Compare a negotiated raise open to new hires with a rule that caps apprenticeships. The second directly closes an entry route. A right to strike alone contains no such cap.',
    limit:
      'Workplaces where unions narrowly won recognition showed small employment effects, but wages changed little too. Those votes tell us less about a large pay settlement.',
    test: 'After a major agreement, check openings, apprenticeship queues and wages at nearby nonunion firms. A fall in turnover alone can reduce openings even as employment grows.',
    next: [
      ['trade-shock', 'What if imports displace our whole workforce?'],
      ['exploitation', 'Who gets the surplus our team produces?'],
    ],
    readings: ['wage-floor'],
    sourceNumbers: [1, 4, 5],
  },
  {
    id: 'tariffs',
    title: 'Who pays for a tariff on imports?',
    prompt: 'Why should I open our market if the other country keeps theirs closed?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Tariffs', 'Protectionism', 'Trade war', 'Retaliation', 'Free trade'],
    claim:
      'A duty on imported cloth makes local tailors pay more if overseas mills hold their prices. Retaliation can hurt the very exporters the government wants to help by making their materials dearer.',
    objection:
      'A large buyer may push foreign suppliers to cut prices. A credible threat might also persuade a trading partner to lift its own restrictions.',
    reply:
      'During the 2018 US dispute researchers found little relief from foreign price cuts. Import buyers lost an estimated $51 billion. Revenue and producer gains brought the modeled national loss down to $7.2 billion.',
    limit:
      'This short-run comparison cannot price a future concession or decide whether [[infant-industries|young industries would learn]] under protection.',
    test: 'Compare prices before duty with prices on untaxed routes. Then count retaliation and check which promised concessions survived removal of the tariff.',
    next: [
      ['infant-industries', 'Could temporary protection help us learn to compete?'],
      ['trade-shock', 'What if cheap imports close my town’s biggest employer?'],
    ],
    readings: ['trade-adjustment'],
    sourceNumbers: [1, 3, 4],
  },
  {
    id: 'infant-industries',
    ...caseLink('infant-industries'),
    title: 'Can an infant industry learn behind a tariff?',
    prompt: 'How can a new factory catch up if established exporters beat it on price?',
    kind: 'Institutional',
    topic: 'Economics',
    level: 'Advanced',
    tags: [
      'Infant industry',
      'Industrial policy',
      'Learning by doing',
      'Spillovers',
      'Protectionism',
    ],
    claim:
      'If a mill can recover its early losses from future profits, investors have a reason to finance the learning period. Rothbard asks why the factory needs special protection from competitors across a border.',
    objection:
      'Trained mechanics can leave for competing mills. A pioneer who bears all the training cost may capture little of the benefit. The industry could be worth building even when the first investment loses money.',
    reply:
      'A shared training fund could address that problem directly. [[tariffs|Import duties]] also protect firms that train nobody, and producers can fight to renew them.',
    limit:
      'During the Napoleonic blockade more sheltered regions developed lasting advantages in mechanized cotton spinning. That challenges a blanket prediction of failure while leaving overall welfare open.',
    test: 'After an announced cutoff, do firms export without support and do other firms gain skills worth more than the temporary cost to buyers?',
    next: [
      ['foreign-aid', 'Should donors pay to develop the industry instead?'],
      ['automation', 'Who benefits once the mill adopts better machines?'],
    ],
    readings: ['trade-adjustment'],
    sourceNumbers: [1, 3, 4],
  },
  {
    id: 'trade-shock',
    title: 'What if free trade ruins a whole town?',
    prompt: 'Why count my cheaper shirt but ignore the job I lost making shirts?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['China shock', 'Free trade', 'Job loss', 'Imports', 'Comparative advantage'],
    claim:
      'Trading for cheaper goods frees resources for other uses. The same specialization that raises output can also leave a town dependent on one industry. A household can lose far more in earnings than it saves on purchases.',
    objection:
      'US communities exposed to rising Chinese imports saw higher unemployment and lower wages. Why dismiss those losses as temporary when workers cannot sell their homes or use their skills nearby?',
    reply:
      'Those losses count. A [[tariffs|tariff]] may also cost jobs where businesses use imported materials. Compare the cost of preserving the mill with moving assistance, training or temporary income support.',
    limit:
      'A national gain makes compensation possible. It gives the displaced worker no assurance of receiving it.',
    test: 'Track the original residents for a decade, including movers. Subtract retraining and relocation costs from earnings and consumer savings before reporting recovery.',
    next: [
      ['tariffs', 'Could a tariff save my town at reasonable cost?'],
      ['unemployment-insurance', 'Could I afford to search for another job?'],
    ],
    readings: ['trade-adjustment'],
    sourceNumbers: [1, 2, 3, 5],
  },
  {
    id: 'foreign-aid',
    title: 'Does foreign aid help households or their rulers?',
    prompt: 'If a transfer can feed a family today, why oppose sending it?',
    kind: 'Institutional',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Foreign aid', 'Development aid', 'Cash transfers', 'Tied aid', 'Corruption'],
    claim:
      'Rothbard distinguishes giving directly from financing another government through compulsory taxes. A grant tied to donor-country machinery can benefit a favored exporter and leave the village with equipment it cannot repair.',
    objection:
      'A public program could transfer cash directly and bypass the exporter. Poor households in a Kenyan experiment gained consumption and assets, and neighboring businesses gained customers.',
    reply:
      'Follow the funds. In a separate domestic Ugandan program, schools received on average just 13 percent of their grants. Paying recipients directly addresses one point of leakage. It leaves the [[taxation|financing objection]] open.',
    limit:
      'These cases involve different countries and purposes. Neither estimates the average return to state-to-state development aid.',
    test: 'Compare delivery receipts with appropriations, audit changes in local budgets and measure household gains after the aid ends. Could recipients buy better equipment for less?',
    next: [
      ['poverty', 'Would reliable transfers discourage work?'],
      ['charity', 'Could voluntary donors cover a long emergency?'],
    ],
    readings: ['trade-adjustment'],
    sourceNumbers: [1, 6, 7],
  },
  {
    id: 'factory-wages',
    title: 'Did the Industrial Revolution quickly make workers richer?',
    prompt: 'If the mills were such a blessing, why did families work so long for so little?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Industrial Revolution',
      'Factory wages',
      'Living standards',
      'Engels’ pause',
      'Child labor',
      'Sweatshops',
    ],
    claim:
      'Factory employment and cheaper goods could improve the options of families facing rural poverty. A recruit who chose the mill over hunger reveals something about that immediate choice. Rothbard goes further and claims rapid, steady gains for the masses.',
    objection:
      'In Robert Allen’s reconstruction, British output per worker grew while real wages stagnated in the first half of the nineteenth century. Profits captured much of the early gain.',
    reply:
      'A wage that stayed flat might have fallen without the mills. That possibility qualifies the historical comparison, yet it supplies no evidence of a rapid rise.',
    limit:
      'The later growth of wages alongside [[automation|productivity]] cannot tell us whether the first generation, especially children, benefited.',
    test: 'Compare family purchasing power per hour, rent, child survival and lost rural income in similar districts that acquired factories at different times.',
    next: [
      ['automation', 'Will the next generation of machines improve my pay?'],
      ['resource-depletion', 'Can growth continue if we exhaust natural resources?'],
    ],
    readings: ['growth-and-scarcity'],
    sourceNumbers: [1, 3, 4],
  },
  {
    id: 'automation',
    title: 'Do machines create enough jobs for displaced workers?',
    prompt: 'If a robot does my job, who will pay me to buy what it makes?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Beginner',
    tags: [
      'Automation',
      'Robots',
      'AI',
      'Technological unemployment',
      'Productivity',
      'Future of work',
    ],
    claim:
      'A cheaper appliance leaves buyers money for other purchases. Their spending can support new work. Urza points to the occupations made possible when fewer people were needed to produce food.',
    objection:
      'The savings may go to businesses in other towns. In US commuting zones, researchers estimated that one extra industrial robot per thousand workers reduced the employment-to-population ratio by 0.2 percentage points.',
    reply:
      'Separate the gain to buyers from the loss to the original operator. Training in machine maintenance could help that person if openings exist nearby. The machine creates no guarantee of such a vacancy.',
    limit:
      'Evidence about industrial robots does not establish how AI will affect occupations with different tasks. [[factory-wages|Earlier industrial gains]] also took time to reach workers.',
    test: 'Follow affected operators, including those leaving the workforce. How many regain their old real hourly pay within five years, after training costs?',
    next: [
      ['factory-wages', 'Did workers gain quickly during industrialization?'],
      ['trade-shock', 'Is losing a job to imports any different?'],
    ],
    readings: ['growth-and-scarcity'],
    sourceNumbers: [1, 3, 4, 5],
  },
  {
    id: 'resource-depletion',
    ...caseLink('resource-depletion'),
    title: 'Can rising prices prevent resource exhaustion?',
    prompt: 'What good is a price signal if we discover the damage too late?',
    kind: 'Logical',
    topic: 'Economics',
    level: 'Advanced',
    tags: [
      'Resource depletion',
      'Oil reserves',
      'Rebound effect',
      'Climate change',
      'Environmental limits',
    ],
    claim:
      'Dividing known reserves by current annual use misses exploration and substitution. An owner who can sell future harvests has reason to protect them. These mechanisms work best when owners bear the cost of depletion.',
    objection:
      'A farmer who pumps from a shared aquifer gets a crop today while neighbors face deeper wells tomorrow. Cheaper irrigation can even increase total withdrawals as farms expand.',
    reply:
      'Specify claims on the [[water|shared water supply]] and meter pumping. A basin agreement can let farmers trade a limited volume without relying on the price of equipment to conserve water.',
    limit:
      'No increase in known oil reserves cancels climate damage. The IPCC’s assessment directly contradicts Urza’s statement that the cause of warming is unknown.',
    test: 'Measure total withdrawals, return flows and recharge after efficiency upgrades. Falling use per acre alongside faster depletion defeats the conservation prediction.',
    next: [
      ['water', 'Could a drought price leave poor households thirsty?'],
      ['pollution', 'Can property rights reach damage far downstream?'],
    ],
    readings: ['growth-and-scarcity'],
    sourceNumbers: [1, 2, 7, 8],
  },
  {
    id: 'water',
    title: 'Should the price of drinking water rise in a drought?',
    prompt: 'Why should I skip a shower while my rich neighbor fills a pool?',
    kind: 'Ethical',
    topic: 'Economics',
    level: 'Beginner',
    tags: [
      'Water shortage',
      'Drought',
      'Price gouging',
      'Water rights',
      'Basic needs',
      'Rationing',
    ],
    claim:
      'A higher price per liter lets each household decide where it can save water most cheaply. Rothbard expects this to reduce demand without requiring officials to rank every use.',
    objection:
      'Ability to pay matters. A family on a tight budget may cut basic hygiene before a wealthy neighbor gives up a pool. A monopoly supplier could also profit from withholding water.',
    reply:
      'A fixed credit for essential needs could preserve a reward for saving the next liter. A utility experiment also found that comparisons with neighbors reduced use, especially among heavy users, though the effect faded.',
    limit:
      'Funding the credit and protecting large households need separate decisions. Clearing the market alone tells us little about [[resource-depletion|long-term supply]].',
    test: 'During a drought, compare consumption, disconnections and unmet basic needs across income groups under a price increase with and without credits.',
    next: [
      ['resource-depletion', 'Will efficiency gains protect our wells?'],
      ['minimum-wage', 'Could raising my pay make essentials affordable?'],
    ],
    readings: ['growth-and-scarcity'],
    sourceNumbers: [1, 2, 6, 7],
  },
  {
    id: 'poverty',
    title: 'Does paying benefits keep people poor?',
    prompt: 'If welfare really traps people, why do cash grants sometimes help them find work?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Poverty trap', 'Welfare', 'Benefits cliff', 'Work incentives', 'Cash transfers'],
    claim:
      'A $100 shift leaves a parent $10 poorer if it costs $30 in child care and triggers an $80 benefit loss. Rothbard’s concern about work incentives has force where a program withdraws aid abruptly.',
    objection:
      'An advance could buy bus fare or pay the sitter. A review of seven randomized government transfer programs found no systematic reduction in work.',
    reply:
      'Work out what the family keeps. If the benefit falls by only $20, the same shift adds $50. An up-front grant may make taking it possible at all.',
    limit:
      'The studies covered six developing countries. Their results leave specific eligibility cliffs open, as well as who would fund [[charity|voluntary relief]] in a prolonged crisis.',
    test: 'When a benefit cutoff changes, do shifts cluster just below the new cutoff? Check hardship after travel and care costs alongside hours worked.',
    next: [
      ['social-security', 'What if a benefit lets me retire?'],
      ['unemployment-insurance', 'Should income support end as soon as I find work?'],
    ],
    readings: ['income-security'],
    sourceNumbers: [1, 2, 3],
  },
  {
    id: 'social-security',
    ...caseLink('social-security'),
    title: 'Is Social Security a Ponzi scheme?',
    prompt: 'If my contributions pay today’s retirees, who saved the money for my pension?',
    kind: 'Institutional',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Social Security',
      'Pensions',
      'Ponzi scheme',
      'Retirement',
      'Pay as you go',
      'Trust funds',
    ],
    claim:
      'Rothbard objects to compulsory contributions and dependence on future taxpayers. The US system uses current revenue for current benefits and holds Treasury securities in its trust funds. Contributors have no individual investment accounts.',
    objection:
      'A public law can disclose how transfers work and provide insurance against outliving savings. Calling the program a fraud assumes deception that financing through current taxes alone cannot establish.',
    reply:
      'The Treasury must still find cash to redeem securities. Redirecting payroll taxes to personal accounts leaves current retirees expecting payment. A reform must specify who bears that transition cost.',
    limit:
      'Lower pensions can mean more paid work and more [[poverty|old-age poverty]]. Higher employment at retirement age need not be a welfare gain.',
    test: 'Compare two plans under the same longevity and earnings assumptions. Include the first generation financing the switch, people with interrupted careers and those surviving to 100.',
    next: [
      ['unemployment-insurance', 'How does insurance affect work before retirement?'],
      ['taxation', 'Can the risk of poverty justify compulsory payments?'],
    ],
    readings: ['income-security'],
    sourceNumbers: [1, 5, 6, 7],
  },
  {
    id: 'unemployment-insurance',
    title: 'Does unemployment insurance pay people to stay idle?',
    prompt: 'Why punish me for taking time to find a job that fits?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Unemployment insurance',
      'Job search',
      'Moral hazard',
      'Liquidity',
      'Severance',
      'Mutual aid',
    ],
    claim:
      'Weekly benefits lost upon reemployment reduce the immediate payoff from taking an offer. Rothbard predicts longer unemployment. Someone short of rent money may also use the extra time to find a more durable match.',
    objection:
      'Lump-sum severance can lengthen searches even though workers keep the money if they start tomorrow. That points to a shortage of cash as one reason people accept poor offers.',
    reply:
      'Chetty attributed roughly 60 percent of the extra duration in his estimates to liquidity. Urza describes mutual societies combining search checks with funds for travel or training.',
    limit:
      'Search time alone measures neither abuse nor job quality. A society funded by one factory’s workers could also lose most of its dues after [[automation|a wave of layoffs]].',
    test: 'Compare equal-cost weekly benefits and lump sums. Follow rent arrears, starting wages and repeat layoffs as well as the date of the first new job.',
    next: [
      ['automation', 'What if a machine eliminated my occupation?'],
      ['unions', 'Do unions keep other job seekers out?'],
    ],
    readings: ['income-security'],
    sourceNumbers: [1, 2, 4],
  },
]
