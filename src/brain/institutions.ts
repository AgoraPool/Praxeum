import type { Note } from './types'

export const institutionNotes: Note[] = [
  {
    id: 'monopoly',
    title: 'What stops a monopoly from raising prices forever?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Monopoly', 'Barriers to entry', 'Market power'],
    claim:
      'A dominant firm charging high prices gives customers a reason to finance a rival. Anarcho-capitalists would remove exclusive franchises and [[ip|patent barriers]] so outsiders can act on that opportunity.',
    objection:
      'A railway can own the only pass through a mountain. A rival would need a fortune to tunnel through it, and the incumbent could cut rates until the challenger went bankrupt.',
    reply:
      'Mines on both sides could guarantee freight purchases for ten years before construction starts. Those contracts give the challenger revenue even during a price war. The mines can also demand a share in the new line.',
    limit:
      'If a second route costs more than the overcharges it could prevent, the incumbent may retain considerable power.',
    next: [
      ['predation', 'Can below-cost pricing drive rivals out?'],
      ['workers', 'What if I also work for the only employer in town?'],
      ['roads', 'How could I secure access to a privately owned road?'],
      ['ownership', 'Why should I accept the railway’s claim to the pass?'],
    ],
    readings: ['roads', 'ip', 'walmart'],
  },
  {
    id: 'workers',
    title: 'What bargaining power would workers have?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Unions', 'Labor', 'Collective bargaining', 'Cooperatives'],
    claim:
      'Workers could form unions, build strike funds, refuse new contracts together or start a cooperative. The same freedom to organize that lets investors pool capital lets workers pool their ability to walk away.',
    objection:
      'An owner can live on savings. A worker facing eviction may have to accept a wage cut this Friday, especially where [[monopoly|one company dominates the town]].',
    reply:
      'Suppose 100 machinists save $10 each week for a year. Their $52,000 fund can cover $260 per member per week for two weeks. If a plant faces a delivery deadline, two weeks may change which side can afford delay.',
    limit:
      'A strike fund takes time to build. Replacement hiring, retaliation and poverty can still make collective action costly.',
    next: [
      ['work-or-starve', 'What if my only choice is to work or starve?'],
      ['exploitation', 'Why should I have to sell my labor at all?'],
      ['profits', 'Why does the owner get what is left after I get paid?'],
      ['market-socialism', 'Could I run a firm with my coworkers instead?'],
    ],
    readings: ['ancap', 'ownership', 'calculation-debate'],
  },
  {
    id: 'profits',
    title: 'Why should owners keep the profit?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Profit and loss', 'Entrepreneurship', 'Capital', 'Risk'],
    claim:
      'Under a fixed wage agreement, whoever advances the money and owns the product gets the residual after paying the bills. That arrangement lets [[workers|workers]] choose predictable pay while someone else takes the risk of a bad sale.',
    objection:
      'Workers also bear risk. A failed factory costs them jobs, savings tied up in a local home and years spent learning skills that few other firms need.',
    reply:
      'A baker pays $900 for labor and materials before selling a wedding cake. A $1,100 sale leaves $200 before financing and overhead. A cancellation and $400 resale leave a $500 loss. The decorator keeps the agreed fee either way, assuming the baker pays.',
    limit:
      'Bearing a loss explains one function of ownership. It cannot establish that the initial title was just or every division of proceeds fair.',
    next: [
      ['recession', 'Why would many firms fail at once?'],
      ['exploitation', 'Am I still exploited if the firm takes a risk?'],
      ['opportunity-cost', 'How do I tell whether a profit covers what I gave up?'],
      ['inequality', 'What if I inherited the bakery?'],
    ],
    readings: ['ownership', 'calculation', 'walmart'],
    simulator: 'bohm-bawerk',
  },
  {
    id: 'inequality',
    title: 'Why tolerate inherited inequality?',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: ['Inheritance', 'Inequality', 'Wealth', 'Historical injustice'],
    claim:
      'A person with a [[ownership|legitimate title]] may give a workshop to a child, just as they may give it to the workers. On this view, a gift can be valid even when it widens the wealth gap.',
    objection:
      'The heir gets the power to hire and fire people who helped build the business. Generations of such transfers can turn an accident of birth into lasting authority over other people’s lives.',
    reply:
      'Trace the workshop’s history. If the founder seized the site from a family still able to establish its title, [[restitution|returning the land]] can take priority over the will. The heir can receive only what the founder rightfully held.',
    limit:
      'Correcting identifiable theft leaves large differences in opportunity, including those created by entirely legitimate gifts.',
    next: [
      ['insurance', 'How would a sick person pay for care?'],
      ['ownership', 'How do I know the land was ever rightfully owned?'],
      ['restitution', 'How could I recover what my family lost?'],
      ['taxation', 'Why can’t I vote for an inheritance tax?'],
    ],
    readings: ['ownership', 'restitution', 'taxation'],
  },
  {
    id: 'public-goods',
    title: 'Why would anyone pay if everyone benefits?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Public goods', 'Free riders', 'Conditional pledges'],
    claim:
      'A neighborhood can make payment conditional on [[pivotal-pledge|enough people signing up]]. For a project that needs every pledge, holding out can mean losing a service you value more than your share of its cost.',
    objection:
      'Once a flood siren sounds, everyone hears it. Each household would prefer to keep its money and let the neighbors cover the bill.',
    reply:
      'Suppose a siren costs $40 and four households each value it at $16. They offer $10 apiece, payable only if all four sign. Once three have signed, the fourth can secure a $6 net benefit by joining. Refusal leaves everyone without an alarm.',
    limit:
      'If enough others can pay without you, the [[free-rider|incentive to hold out]] returns. Funding [[defense|regional defense]] is harder.',
    next: [
      ['nonmembers', 'What if I never bought protection?'],
      ['defense', 'What if I can count on my neighbors to defend the whole coast?'],
      ['commons', 'Could I help manage a shared resource without owning it?'],
      ['taxation', 'Why shouldn’t I demand that everyone pay a fair share?'],
    ],
    readings: ['public-goods', 'assurance-contracts', 'taxation'],
    simulator: 'road-funding',
    proof: 'Roads.refund_if_short',
  },
  {
    id: 'pollution',
    title: 'Who stops a factory from poisoning my water?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Pollution', 'Liability', 'Injunctions', 'Externalities'],
    claim:
      'A downstream household could ask a [[courts|court]] to stop a discharge that invades its water supply and seek compensation for damage. Owning a factory gives its operator no general permission to contaminate a neighbor’s well.',
    objection:
      'By the time a family proves where a contaminant came from, a child may already be sick. A wealthy plant can afford competing experts and years of delay.',
    reply:
      'A water cooperative could pool testing costs, record upstream and downstream samples before the plant opens and negotiate a cleanup bond with its insurer. A documented chemical release could trigger immediate filtration payments while the parties dispute long-term damages.',
    limit:
      'The bond depends on obtaining agreement. Diffuse [[externalities|harms from many sources]] can defeat attribution even with excellent monitoring.',
    next: [
      ['externalities', 'How can I make a producer face costs it passes to me?'],
      ['courts', 'What if the polluter refuses to appear before my court?'],
      ['restitution', 'Can money ever make me whole after permanent harm?'],
    ],
    readings: ['pollution', 'courts', 'restitution'],
    simulator: 'ecp',
  },
  {
    id: 'exploitation',
    title: 'Is wage labor exploitation?',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: ['Wage labor', 'Exploitation', 'Marx', 'Surplus value'],
    claim:
      'Anarcho-capitalists defend selling a period of work for a fixed wage when both parties have legitimate claims to what they exchange. A gap between wages and sales revenue alone cannot show that the employer took something owed to the worker.',
    objection:
      'Marx’s objection survives a freely signed contract. Workers without access to productive assets must sell their labor power. Owners can pay its market value and still appropriate the surplus workers create.',
    reply:
      'Imagine a [[workers|worker cooperative]] that owns a kiln and hires a decorator for a day. Members supply the clay, fire the pottery and cover unsold stock. Even if sales exceed all wages, the calculation alone cannot tell us what share each contributor deserves.',
    limit:
      'The example challenges an inference from surplus to theft. It leaves unequal access to capital and the origins of [[inequality|inherited wealth]] in dispute.',
    next: [
      ['profits', 'If I create the product, why does an investor keep the profit?'],
      ['consent', 'Can I meaningfully consent when my alternatives are terrible?'],
      ['workers', 'How could I negotiate better terms with other workers?'],
    ],
    readings: ['ownership', 'ancap', 'calculation-debate'],
    simulator: 'mises',
  },
  {
    id: 'roads',
    title: 'Who would build the roads?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Private roads', 'Infrastructure', 'Tolls', 'Access'],
    claim:
      'Developers could include streets in the price of homes. Neighbors could share upkeep through an association. Freight companies and commuters could finance a bridge through tolls or contracts for guaranteed access.',
    objection:
      'Once a family buys a house, the owner of the only road out can demand almost any toll. A competing road might be physically impossible.',
    reply:
      'A buyer could insist on a [[road-access|permanent right of passage]] attached to the lot, with a maintenance formula binding future road owners. For a bridge funded entirely by tolls, $60,000 in annual costs requires 30,000 paid crossings at $2 each.',
    limit:
      'Actual traffic might fall short. Families without bargaining power or an existing access right remain vulnerable to a [[monopoly|single route owner]].',
    next: [
      ['holdout', 'What if I own the last strip of land the road needs?'],
      ['monopoly', 'How could I challenge an owner who controls the only route?'],
      ['public-goods', 'Why would I pay if others can use the road for free?'],
      ['courts', 'Who would enforce my right of passage?'],
      ['cospaia', 'Has a community ever maintained roads this way?'],
    ],
    readings: ['roads', 'public-goods', 'courts'],
    simulator: 'road-funding',
    proof: 'Institutions.toll_break_even',
  },
  {
    id: 'courts',
    title: 'Wouldn’t private judges favor the rich?',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Private courts', 'Arbitration', 'Enforcement', 'Bias'],
    claim:
      'Rival legal associations could require a neutral referee when their own judges disagree. Each side can reject a biased forum before signing, and both can require the loser to pay from a bond.',
    objection:
      'A landlord brings hundreds of cases. A tenant brings one. A judge who depends on repeat business has a financial reason to favor the landlord, especially if every lease names the same court.',
    reply:
      'A tenants’ association could negotiate for many households at once. Each side nominates judges, the other strikes unacceptable names, and a lottery selects from the remainder. Published rulings would help both associations spot patterns of favoritism.',
    limit:
      'A lease binds people who agreed to it. An assault victim may never have accepted the attacker’s forum. Compulsory enforcement against outsiders needs a [[nap|separate justification]].',
    next: [
      ['rich-clients', 'Would a judge favor a wealthy repeat client?'],
      ['restitution', 'What can I recover if the offender is broke?'],
      ['defense', 'Who protects me if a powerful agency ignores the judgment?'],
      ['consent', 'What if I never agreed to this court?'],
      ['iceland', 'How did enforcement work in medieval Iceland?'],
    ],
    readings: ['courts', 'restitution', 'ancap'],
  },
  {
    id: 'defense',
    title: 'Who defends everyone without a state?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Defense', 'Free riders', 'Private security', 'Coercion'],
    claim:
      'Port operators, insurers and resident associations could pool funds for coastal defense. Insurers covering thousands of buildings have a reason to prevent losses even when protection also reaches people who paid nothing.',
    objection:
      'An invasion threatens everyone at once. Insurers might fail together, residents can [[public-goods|wait for others to pay]], and a powerful armed contractor could eventually demand tribute.',
    reply:
      'Suppose a harbor insurer expects a warning network to reduce annual claims by $2 million. It could fund the entire $1 million system and still expect to save money. Several ports could share equipment while retaining separate oversight and control over renewals.',
    limit:
      'That explains a possible warning network. It offers little assurance that enough resources will be mobilized against an army or that an armed provider will accept dismissal.',
    next: [
      ['warlords', 'Who could dismiss an armed patrol?'],
      ['ancap', 'How would I tell a dominant protection agency from a state?'],
      ['public-goods', 'Why should I help pay if the coast is already protected?'],
      ['taxation', 'Would I be justified in forcing others to fund an emergency?'],
    ],
    readings: ['ancap', 'public-goods', 'courts'],
  },
]
