import type { Article } from './types'

export const institutions: Article[] = [
  {
    id: 'roads',
    title: 'Who would build the roads?',
    summary: 'Follow the money from a neighborhood street to a privately financed highway in Virginia.',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Explainer',
    tags: ['private roads', 'infrastructure', 'tolls', 'Walter Block', 'public goods'],
    answer:
      'Without a government road agency, developers could build streets, neighbors could share upkeep, and investors could finance highways with tolls. The difficult cases are routes with few paying users or just one possible path.',
    sections: [
      {
        heading: 'Start with the people who need the road',
        paragraphs: [
          'Imagine a farmer whose truck takes an hour to reach the mill. A new bridge would cut the trip to ten minutes. The farmer, the mill and the owner of the land across the river all stand to gain. Which of them could turn those gains into enough cash to hire a bridge builder?',
          'The mill could pay for the bridge and recover the cost by attracting more business. A cooperative of farmers could sell annual passes. An investor could borrow money and charge a toll on each crossing. In each arrangement a construction crew does the work. What changes is who raises the money, sets the terms of access and takes the loss if traffic disappoints.',
          'A residential street offers another possibility. A developer can sell homes for more if people can reach them. Walter Block suggests building the street along with the houses. Residents could secure a right of passage when buying a lot and agree to share maintenance costs. Visitors could drive in without paying at a gate. [1]',
        ],
      },
      {
        heading: 'A quick test of the numbers',
        paragraphs: [
          'Suppose the bridge needs $60,000 each year to cover loan payments, inspections, repairs and collection costs. At $2 per crossing, it needs 30,000 paid crossings a year just to break even. At 20,000 crossings, the gap is $20,000. Raising the price to $3 works only if enough people keep using it.',
          'The mill might cover that gap in exchange for guaranteed access. But a second mill across the river might also benefit and decline to pay. It can wait for someone else to sign the check. That is a free rider problem, even when collecting a toll from drivers is easy.',
        ],
      },
      {
        heading: 'What happened on actual roads?',
        paragraphs: [
          'Economic historians Daniel Klein and John Majewski estimate that 2,500 to 3,200 companies financed, built and operated toll roads in nineteenth-century America. Dividends were rare. Farmers and merchants could still come out ahead through cheaper transport or more trade. State charters shaped the deals, sometimes giving companies powers to acquire land from unwilling owners. [2]',
          'Virginia’s 14-mile Dulles Greenway opened in 1995 with $40 million in investor equity and $310 million in debt. Traffic fell short. Cutting tolls attracted drivers without increasing revenue. The partnership restructured its debt, and Virginia later extended the operating agreement. Private investors built a substantial highway in a system with public regulation and a public road at the other end. [3]',
        ],
      },
      {
        heading: 'What if there is only one crossing?',
        paragraphs: [
          'Before construction, one landowner may control the last strip needed. Block suggests buying options on several possible routes, securing the right to buy later at an agreed price. That helps where geography allows a detour. After construction, the bridge owner may hold similar power over commuters who have settled nearby. [1]',
          'A resident considering the deal should ask who can raise the toll, who must repair the bridge after a flood and whether an ambulance can cross if a bill goes unpaid. An agreement can settle many of these questions in advance. A remote household with little bargaining power may struggle to get one. A successful toll road answers the financing question for that route. Universal access remains a separate challenge.',
        ],
      },
    ],
    sources: [
      {
        author: 'Walter Block',
        title: 'The Privatization of Roads and Highways',
        year: '2009',
        url: 'https://mises.org/library/book/privatization-roads-and-highways',
        note: 'Chapter 1, especially pp. 16–19, develops the housing example and answers the land assembly objection.',
      },
      {
        author: 'Daniel B. Klein and John Majewski',
        title: 'Turnpikes and Toll Roads in Nineteenth-Century America',
        year: '2008',
        url: 'https://eh.net/encyclopedia/turnpikes-and-toll-roads-in-nineteenth-century-america/',
        note: 'EH.Net survey of company numbers, indirect benefits, charters and restrictions on toll collection.',
      },
      {
        author: 'Federal Highway Administration',
        title: 'Project Profile — Dulles Greenway',
        year: 'n.d.',
        url: 'https://www.fhwa.dot.gov/ipd/project_profiles/va_dulles_greenway.aspx',
        note: 'The project description and financial history document the opening, funding, traffic and refinancing.',
      },
    ],
    related: ['public-goods', 'ancap', 'courts'],
  },
  {
    id: 'ancap',
    title: 'What is anarcho-capitalism?',
    summary: 'Two libertarians might agree on property rights and disagree about who may enforce them.',
    topic: 'Philosophy',
    level: 'Beginner',
    kind: 'Explainer',
    tags: ['anarcho-capitalism', 'libertarianism', 'minimal state', 'Murray Rothbard', 'Robert Nozick'],
    answer:
      'Anarcho-capitalists want a society with private property, voluntary exchange and no state. They would allow rival providers of protection and justice. Other libertarians defend a limited government or disagree about which resources anyone can own.',
    sections: [
      {
        heading: 'A dispute at the bicycle shop',
        paragraphs: [
          'You recognize your stolen bicycle in a shop window. The shopkeeper has a receipt from a seller who has since disappeared. Both of you want the bike back, and both of you think theft is wrong. Who gets to decide whose claim is stronger? Who may take the bicycle if the loser refuses to hand it over?',
          'Libertarianism names a family of answers to questions about individual freedom and the limits of coercion. Many libertarians defend strong rights to control your body, keep what you legitimately own and choose whom to trade with. They differ over the reach of those rights. Some, for example, hold that everyone has an equal claim to the value of natural resources. [1]',
        ],
      },
      {
        heading: 'How far does the objection to coercion go?',
        paragraphs: [
          'Murray Rothbard starts with a prohibition on initiating force against people or their property. He argues that a state violates this rule when it compels payment through taxes and bars rivals from exercising final legal authority. He would let individuals buy protection from competing firms or organize it together. In his account, a community can have enforceable rules without giving a single organization the exclusive right to enforce them. [2]',
          'Back at the shop, your insurer and the merchant’s association might have a standing agreement to accept a particular arbitrator’s ruling. They could pay the arbitrator from membership fees. Someone could still use force to recover stolen property under Rothbard’s rules. His argument depends on distinguishing defense from aggression, which is exactly why the evidence of ownership matters. [2]',
        ],
      },
      {
        heading: 'Why a libertarian might still want a state',
        paragraphs: [
          'Robert Nozick asks what happens when one protection agency believes a rival’s trial procedure puts innocent clients at serious risk. Imagine that the rival accepts a single accusation as sufficient evidence. Must the first agency let it seize your bike?',
          'Nozick argues that a dominant agency could forbid procedures it reasonably judges too risky and owe compensation to people disadvantaged by the prohibition. Providing protection to those people might discharge that duty. He tries to show how a minimal state could emerge without violating individual rights. A critic can ask why the dominant agency gets to judge the reliability of its rivals, especially when they have the same objection to its procedures. [3]',
        ],
      },
      {
        heading: 'Where does Austrian economics fit?',
        paragraphs: [
          'Ludwig von Mises defended private property and markets while arguing that government was needed to restrain people willing to use violence. Rothbard agreed that violence posed a problem and proposed competing institutions to restrain it. A reader can agree with both writers about how buyers respond to prices and still have to choose between their accounts of political authority. [2] [4]',
          'When evaluating the proposal, keep two questions in view. Would competing agencies give the shopkeeper and the cyclist a fair hearing, even if one cannot pay? And if a single public court would do a better job, what gives it the right to require everyone to support it? The first question asks for evidence about institutions. The second asks for a moral argument.',
        ],
      },
    ],
    sources: [
      {
        author: 'Bas van der Vossen and Billy Christmas',
        title: 'Libertarianism',
        year: '2023',
        url: 'https://plato.stanford.edu/entries/libertarianism/',
        note: 'Stanford Encyclopedia of Philosophy overview of self-ownership, appropriation and disagreements among libertarians.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'For a New Liberty — The Libertarian Manifesto',
        year: '1978',
        url: 'https://mises.org/library/book/new-liberty-libertarian-manifesto',
        note: 'Second edition, chapters 2, 3 and 12 on property, the state and competing protection agencies.',
      },
      {
        author: 'Eric Mack',
        title: 'Robert Nozick’s Political Philosophy',
        year: '2024',
        url: 'https://plato.stanford.edu/archives/fall2024/entries/nozick-political/',
        note: 'Section 3 reconstructs and critiques the argument in Nozick’s Anarchy, State, and Utopia (1974).',
      },
      {
        author: 'Ludwig von Mises',
        title: 'Liberalism — In the Classical Tradition',
        year: '1927',
        url: 'https://mises.org/online-book/liberalism-classical-tradition/1-foundations-liberal-policy/7-state-and-government',
        note: 'Part 1, section 7, “State and Government.” Mises explains his case for coercive enforcement.',
      },
    ],
    related: ['courts', 'roads', 'public-goods'],
  },
  {
    id: 'courts',
    title: 'What if rival courts disagree?',
    summary:
      'Test Rothbard’s appeal procedure against evidence from consumer arbitration and a harder case.',
    topic: 'Law',
    level: 'Advanced',
    kind: 'Critique',
    tags: [
      'private law',
      'arbitration',
      'courts',
      'enforcement',
      'Murray Rothbard',
      'anarcho-capitalism',
    ],
    answer:
      'Rival courts could agree in advance to refer conflicting judgments to an independent judge. A decision rule can end the appeal. Its authority over outsiders and its enforcement against a powerful loser still need justification.',
    sections: [
      {
        heading: 'One damaged shipment, two judgments',
        paragraphs: [
          'A buyer claims that a shipment of grain arrived wet. The seller says the buyer stored it badly. Their contract sets a moisture limit but leaves the time of measurement unclear. The buyer’s tribunal awards damages. The seller’s tribunal declines to enforce the award. What would bring the case to an end?',
          'Murray Rothbard proposes a procedure for conflicts between private courts. In his example, the claimant first brings a charge to one court. An adverse ruling against the defendant can go before the defendant’s court. If they disagree, the two courts submit the dispute to an appeals judge they both accept. Agreement by two courts settles the issue. Different pairs of courts could choose different judges. [1]',
          'For the grain contract, suppose both tribunals use the same rules of evidence and the only outcomes are payment in full or no payment. A third judgment must agree with one of the first two. That conclusion depends on the binary choice. If each tribunal can specify its own damages, three individually reasonable awards of $0, $4,000 and $10,000 leave no pair in agreement. The parties need an additional rule, such as making the appeals judge’s award final.',
        ],
      },
      {
        heading: 'Who would obey the award?',
        paragraphs: [
          'Imagine that a merchant would save $4,000 by refusing to pay. If other merchants reliably learn of the refusal and the discounted value of future profits lost through exclusion is $6,000, compliance pays. If that loss is only $1,000, the incentive reverses. This calculation assumes a merchant who cares only about money, can pay and faces no other sanction.',
          'A deposit held by a third party could make payment automatic. But someone must determine which awards trigger release. Rothbard explicitly assumes a generally accepted legal code that defines property rights, evidence and limits on punishment. Agreement on that code does substantial work in his argument. [1]',
        ],
      },
      {
        heading: 'What present-day arbitration shows',
        paragraphs: [
          'The US Consumer Financial Protection Bureau identified 1,847 American Arbitration Association disputes filed from 2010 through 2012 across six consumer finance markets. These included filings by companies as well as consumers. In filings involving disputed debts, over 90% involved companies that appeared repeatedly in the sample. In a separate survey, credit card users generally did not know whether their contracts contained arbitration clauses. [2]',
          'A tribunal might prize its reputation for fairness because both parties can take future business elsewhere. Those incentives look different when only one side regularly chooses contracts and returns for more cases. Repeat appearances alone do not establish bias. To test that claim, compare outcomes for similar claims while accounting for which disputes reach a hearing and who selects the decision maker.',
          'There is a further distinction between deciding a case and enforcing it. Under section 9 of the US Federal Arbitration Act, a party can seek court confirmation of an award under specified conditions. Section 10 permits a court to set an award aside on limited grounds, including evident partiality. These proceedings show private adjudication operating alongside public enforcement and review. [3] [4]',
        ],
      },
      {
        heading: 'The difficult case is a stranger',
        paragraphs: [
          'Now suppose a truck carrying that grain injures a pedestrian who belongs to neither association. The pedestrian never chose the appeals judge, pledged a deposit or agreed to a damages cap. Applying the merchants’ contract would require an independent argument about why it binds the injured party.',
          'That is the test for a fully private legal order. Who can compel the truck owner to produce evidence? How can the pedestrian challenge a biased judge? What remedy survives if the largest protection agency refuses to cooperate? A working system for repeat traders offers a starting point for those questions, while leaving the rights of strangers unresolved.',
        ],
      },
    ],
    sources: [
      {
        author: 'Murray N. Rothbard',
        title: 'For a New Liberty — Police, Law, and the Courts',
        year: '1978',
        url: 'https://mises.org/online-book/new-liberty-libertarian-manifesto/chapter-12-public-sector-iii-police-law-and-courts',
        note: 'Chapter 12, especially pp. 280–282 in the Mises Institute reprint, on conflicting rulings and a shared legal code.',
      },
      {
        author: 'Consumer Financial Protection Bureau',
        title: 'Arbitration Study — Report to Congress',
        year: '2015',
        url: 'https://www.consumerfinance.gov/data-research/research-reports/arbitration-study-report-to-congress-2015/',
        note: 'Sections 1.4.2 and 1.4.3 summarize the survey and filings. Section 5, figure 16, reports repeat appearances.',
      },
      {
        author: 'United States Congress',
        title: 'Federal Arbitration Act, 9 USC § 9',
        year: '1947',
        url: 'https://www.law.cornell.edu/uscode/text/9/9',
        note: 'Codified provision on judicial confirmation of arbitration awards, via Cornell Legal Information Institute.',
      },
      {
        author: 'United States Congress',
        title: 'Federal Arbitration Act, 9 USC § 10',
        year: '1947',
        url: 'https://www.law.cornell.edu/uscode/text/9/10',
        note: 'Codified provision, as amended, specifying grounds for setting aside an award. See subsection (a)(2).',
      },
    ],
    related: ['ancap', 'roads', 'public-goods'],
  },
  {
    id: 'public-goods',
    title: 'Can voluntary funding survive free riders?',
    summary:
      'Work through a four-person funding problem, then see what changed real donations in Florida.',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Explainer',
    tags: ['public goods', 'free riders', 'collective action', 'incentives', 'Elinor Ostrom'],
    answer:
      'Sometimes. People can have good reasons to wait for others to pay even when everyone would gain by contributing. Conditional pledges, early donors and repeated cooperation can change the outcome.',
    sections: [
      {
        heading: 'Why a warning siren is hard to sell',
        paragraphs: [
          'Imagine a flood warning siren that reaches every home in a valley. Once it sounds, one family hearing it leaves just as much warning for the next. Economists call that nonrivalry. Keeping the alarm audible only to paying households would be expensive or impossible. That is nonexcludability. A pure public good has both features. [1]',
          'A subscription text alert could deliver similar information while excluding nonmembers. A bridge with a toll gate can also exclude users, and it can get crowded. The technology and the number of users matter when deciding which economic model fits a service.',
        ],
      },
      {
        heading: 'Try the decision with four households',
        paragraphs: [
          'Suppose each household can spend $10 on improvements to flood monitoring or keep the money. Each $10 contribution gives every household $4 worth of expected protection. Assume the effects add up, this is a single decision and each household cares only about its own financial outcome.',
          'Hold the other three choices fixed. Paying costs your household $10 and returns $4, so keeping the money leaves you $6 ahead. The same calculation works for every household. If each follows this incentive, the project gets nothing.',
          'If all four contribute, each enjoys $16 worth of protection and pays $10. Each ends up $6 better off than if nobody contributed. The tension is sharpest when the other three pay. You could keep your money and enjoy $12 of protection, twice the net gain you would get by joining them. That incentive to benefit at others’ expense is the free rider problem. [1]',
        ],
      },
      {
        heading: 'Change the funding rule',
        paragraphs: [
          'Now consider a different project. A siren costs exactly $40, works only when fully funded and is worth $16 to each household. Ask each for a binding $10 pledge payable only if all four sign. Once the other three sign, your pledge makes the difference between no alarm and a $6 net gain. You can no longer enjoy a working alarm by waiting for the other three alone.',
          'The threshold matters. With many more households, enough neighbors might sign without you. And when nobody else signs, your signature alone changes nothing. A conditional pledge reduces the risk of paying for a failed project while leaving room for coordination failures.',
        ],
      },
      {
        heading: 'What changed real donations?',
        paragraphs: [
          'John List and David Lucking-Reiley randomly divided 3,000 Florida residents into six groups. Each group received a request to help buy a computer for a university research center. The researchers varied the share already funded and whether the appeal promised refunds if the goal was missed. Raising the announced starting funds from 10% to 67% of the target produced nearly six times as much giving. Offering refunds had a smaller effect. [2]',
          'Early support might reassure donors that a project will succeed or signal that someone has checked its quality. The experiment measures the effect of the appeal in this setting. It leaves open how well the same approach would finance an ongoing warning service or reach households with very little disposable income.',
          'Elinor Ostrom’s research points to another practical question. Which decisions can neighbors handle together, and which require coordination across communities? A village could maintain its own siren while sharing upstream sensors with other towns. Compare the costs of collecting pledges, maintaining equipment and protecting people outside the group under each arrangement, including tax funding. [3]',
        ],
      },
    ],
    sources: [
      {
        author: 'Julian Reiss',
        title: 'Public Goods',
        year: '2021',
        url: 'https://plato.stanford.edu/entries/public-goods/',
        note: 'Sections 1–5 explain the standard model, alternative arrangements and experimental evidence.',
      },
      {
        author: 'John A. List and David Lucking-Reiley',
        title: 'The Effects of Seed Money and Refunds on Charitable Giving',
        year: '2002',
        url: 'https://www.davidreiley.com/papers/SeedMoney.pdf',
        note: 'Journal of Political Economy 110(1), pp. 215–233. The linked author manuscript describes the Florida field experiment.',
      },
      {
        author: 'Elinor Ostrom',
        title: 'Beyond Markets and States — Polycentric Governance of Complex Economic Systems',
        year: '2009',
        url: 'https://www.nobelprize.org/prizes/economic-sciences/2009/ostrom/lecture/',
        note: 'Prize lecture on governing shared resources and public services through overlapping institutions.',
      },
    ],
    related: ['roads', 'ancap', 'courts'],
  },
]
