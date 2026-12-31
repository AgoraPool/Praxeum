import type { Note } from './types'

export const rightsNotes: Note[] = [
  {
    id: 'ancap',
    title: 'Why abolish the state?',
    topic: 'Philosophy',
    level: 'Beginner',
    tags: ['anarcho-capitalism', 'state', 'democracy', 'Rothbard', 'authority'],
    claim:
      'If a group needs your consent to take payment and exclude competitors, giving that group a public title needs a justification for waiving either rule. Anarcho-capitalists apply the same presumption of liberty to [[courts|courts and policing]] that they apply to running a newspaper.',
    objection:
      'Without a final authority, rival protection agencies can turn a legal dispute into a war. Even people who reject the rules benefit when a public court keeps the peace.',
    reply:
      'Two insurers can disagree about who caused a crash and still agree in advance to use a third arbitrator. Refusing every outside decision makes settling claims expensive for both sides. A monopoly also has a conflict of interest when it judges complaints about its own conduct. The case for competition turns on whether people can leave a bad provider and still get protection.',
    limit:
      'The consent principle is a moral premise. The insurance example shows one route to agreement. A coercive cartel or a person outside every contract remains a challenge.',
    next: [
      ['consent', 'Why shouldn’t I accept a democratic vote as consent?'],
      ['monopoly', 'What if a single protection agency takes over?'],
      ['courts', 'Wouldn’t a rich client buy a more favorable judge?'],
      ['calculation', 'Why can’t we plan production collectively?'],
    ],
    readings: ['ancap', 'courts', 'consent'],
  },
  {
    id: 'ownership',
    title: 'Why should the first settler get the land?',
    topic: 'Philosophy',
    level: 'Intermediate',
    tags: ['property', 'homesteading', 'land', 'first use', 'enclosure'],
    claim:
      'First use gives a person a visible claim others can respect. Someone who clears and cultivates an unclaimed plot has a stronger claim to continue farming it than a newcomer who simply orders them off.',
    objection:
      'The settler made the improvements. Nature supplied the soil. Why should everyone born later lose their equal claim to the value of the land itself?',
    reply:
      'A right to veto every use until all future people agree would leave no one free to plant. First use lets a farmer act while requiring the next arrival to respect the crop. That rule also protects a village’s [[commons|shared pasture]] against someone who fences it and declares himself the first owner.',
    limit:
      'Priority helps settle disputes about existing use. A permanent right to sell the land or collect rent from later generations takes further argument.',
    next: [
      ['exclusion', 'What if all the land has already been claimed?'],
      ['commons', 'Could my village own the pasture together?'],
      ['self-ownership', 'I own my labor. Why would that give me the soil?'],
      ['inequality', 'What land is left for me if I arrive a generation later?'],
    ],
    readings: ['ownership', 'nap'],
  },
  {
    id: 'nap',
    title: 'Isn’t eviction an act of aggression?',
    topic: 'Ethics',
    level: 'Beginner',
    tags: ['nonaggression principle', 'NAP', 'force', 'eviction', 'property'],
    claim:
      'The nonaggression principle forbids initiating force against people or their rightful possessions. Defending a tenant’s home against an intruder can be legitimate even when the intruder holds the deed.',
    objection:
      'A landlord calls the police to remove a family. Describing the eviction as defense already assumes that the landlord’s claim outweighs the family’s need for shelter.',
    reply:
      'Take a tenant who paid for a year in advance. After six months the landlord finds a higher bidder and changes the locks. The lease gave the tenant control for a year. On the landlord’s own [[ownership|property principles]], the tenant can demand the keys back.',
    limit:
      'When the lease expires, the harder dispute returns. The principle alone cannot decide whether need creates a right to stay or whether the original title was just.',
    next: [
      ['neglect', 'Can refusing to feed a child violate a right?'],
      ['ownership', 'Why should I recognize the landlord’s title?'],
      ['restitution', 'How would I recover what a wrongful eviction cost me?'],
      ['pollution', 'Can I defend my home against invisible pollution?'],
    ],
    readings: ['nap', 'ownership', 'restitution'],
  },
  {
    id: 'consent',
    title: 'Didn’t we consent when we voted?',
    topic: 'Ethics',
    level: 'Beginner',
    tags: ['consent', 'democracy', 'voting', 'political obligation', 'Spooner'],
    claim:
      'A ballot can express a preference between candidates without promising obedience to either. Anarcho-capitalists ask what authority each voter actually agreed to grant.',
    objection:
      'Everybody relies on common rules. A person who votes when they expect to win and rejects the result when they lose gets an advantage over neighbors who play fairly.',
    reply:
      'Suppose a council votes on demolishing your home. You join the campaign against demolition because losing would be disastrous. Your participation is compatible with denying the council any right to take your house. A [[commons|cooperative]] whose members expressly delegated renovation decisions has a stronger claim to bind them.',
    limit:
      'Even without a promise, a fair institution might deserve support for protecting vulnerable people. That argument depends on what the institution does and whom it protects.',
    next: [
      ['taxation', 'Don’t I owe something for the services I use?'],
      ['workers', 'Why count my employment contract as voluntary if I need the job?'],
      ['commons', 'Can I agree to majority rule in a cooperative?'],
    ],
    readings: ['consent', 'taxation', 'ancap'],
  },
  {
    id: 'taxation',
    title: 'Why call taxes theft when society makes earnings possible?',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: ['taxation', 'theft', 'wages', 'fair play', 'Rothbard'],
    claim:
      'Rothbard argues that a worker who earns an agreed wage has a prior claim to it. Compulsory collection violates that claim unless the collector can establish a debt or another right to payment.',
    objection:
      'Courts enforce contracts, schools train workers and public roads bring customers. The wage itself depends on institutions supported by taxes. Treating every pretax dollar as morally settled assumes the answer.',
    reply:
      'A carpenter benefits from the town’s flood barrier. Even if that creates a duty to share its cost, the council still owes an explanation for charging her to subsidize a rival’s shop. Evaluate the purpose, amount and authority behind each levy.',
    limit:
      'That challenge leaves a hard case for opponents of all taxes. Fair contributions toward indispensable [[public-goods|shared protection]] might be owed even without individual consent.',
    next: [
      ['charity', 'Could donations replace welfare?'],
      ['public-goods', 'Why would I pay if my neighbors cover the bill?'],
      ['roads', 'How would I get a road built without taxes?'],
      ['ownership', 'What makes my pretax income rightfully mine?'],
    ],
    readings: ['taxation', 'public-goods', 'consent'],
  },
  {
    id: 'argumentation',
    title: 'Do I concede capitalism just by debating you?',
    topic: 'Philosophy',
    level: 'Academic',
    tags: ['argumentation ethics', 'Hoppe', 'justification', 'discourse', 'property'],
    claim:
      'Hans-Hermann Hoppe argues that offering reasons presupposes each speaker’s authority over the body used to argue. He extends that reasoning to scarce resources speakers must control to live and participate.',
    objection:
      'A debate club can let me use its microphone for five minutes while retaining collective ownership. Temporary control during a discussion seems compatible with socialist property rules outside it.',
    reply:
      'Try replacing the microphone with the speaker’s mouth. A chair who claims the right to dictate every word of your answer cannot appeal to that answer as independent agreement. The case for [[self-ownership|personal authority]] reaches deeper than the club’s permission to use equipment.',
    limit:
      'This defense establishes a condition for independent assent. Permanent ownership of external resources still requires an account of acquisition, transfer and exclusion.',
    next: [
      ['self-ownership', 'Why must I accept full self-ownership to speak freely?'],
      ['ownership', 'How does my right to argue give me rights over land?'],
      ['commons', 'Could I defend collective ownership without contradicting myself?'],
    ],
    readings: ['argumentation', 'ownership'],
  },
  {
    id: 'restitution',
    title: 'Could the rich just pay to hurt people?',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['restitution', 'punishment', 'harm', 'deterrence', 'justice'],
    claim:
      'A duty to repair a wrong gives the victim a claim against the offender. The victim keeps the right to refuse the act in the first place and to seek protection against repetition.',
    objection:
      'A company can earn millions by dumping waste and budget for an occasional payout. A low chance of detection can make violation profitable even if every successful claimant gets full compensation.',
    reply:
      'Neighbors could ask a court to stop the [[pollution|discharge]] and require cleanup. A cleanup bond posted in advance could secure funds if the company folds. Rothbard also allows a proportionate penalty beyond repayment, so libertarians disagree over whether restitution alone suffices.',
    limit:
      'Someone must detect the damage, prove responsibility and enforce the order. An injured family with little money can lose at any of those steps.',
    next: [
      ['pollution', 'How could I prove which factory made me sick?'],
      ['courts', 'Who would enforce my judgment against a powerful employer?'],
      ['nap', 'How much force may I use to stop another violation?'],
    ],
    readings: ['restitution', 'pollution', 'courts'],
  },
  {
    id: 'ip',
    title: 'Why can a corporation own an idea?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['intellectual property', 'copyright', 'patents', 'Kinsella', 'contracts'],
    claim:
      'Stephan Kinsella argues that owning a pump gives its owner control of that pump. Stopping a stranger from building a similar machine with her own steel requires a further justification.',
    objection:
      'A research collective might spend years developing an efficient pump. A large manufacturer can copy it cheaply, undercut the designers and capture the returns that would have paid for the next invention.',
    reply:
      'The collective could ask farms to pledge advance orders conditional on a successful test. A manufacturer who signs a confidentiality agreement also undertakes a duty. The [[consent|promise]] binds that signer. The duty of an independent inventor needs a separate premise.',
    limit:
      'Advance orders may fail for expensive, uncertain research. The logical gap between a contract and a universal duty leaves the empirical case for patent incentives open.',
    next: [
      ['public-goods', 'How do I fund research everyone can copy?'],
      ['ownership', 'Why does my labor secure a physical tool but leave the design free?'],
      ['monopoly', 'Would I still face monopolies without patents?'],
    ],
    readings: ['ip', 'public-goods'],
    proof: 'Institutions.contract_counterexample',
  },
  {
    id: 'self-ownership',
    title: 'Why describe my body as property?',
    topic: 'Philosophy',
    level: 'Beginner',
    tags: ['self-ownership', 'body', 'autonomy', 'labor', 'rights'],
    claim:
      'Self-ownership gives each person authority over who may use their body and labor. A factory owner and a workers’ assembly both need your permission before putting you to work.',
    objection:
      'Socialists can defend bodily autonomy too. Property often includes a power to sell. If people own themselves, could someone desperate for food sell away every future right to refuse work?',
    reply:
      'On Rothbard’s account, you can transfer money or tools while retaining control of your will. A singer who cancels a performance may owe a refund of the advance. The theater cannot force her onstage. The distinction protects a worker’s continuing power to withdraw [[consent|consent]].',
    limit:
      'A right to quit can be hard to exercise when losing a job also means losing housing. Bodily autonomy leaves the distribution of bargaining power unsettled.',
    next: [
      ['child-rescue', 'Can a stranger take a child out of danger?'],
      ['workers', 'How free am I to quit when my family needs the wage?'],
      ['ownership', 'Why should my control of my body justify owning a factory?'],
      ['argumentation', 'Am I already assuming this right whenever I disagree?'],
    ],
    readings: ['ownership', 'consent', 'argumentation'],
  },
  {
    id: 'commons',
    title: 'Why can’t we own things together?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['commons', 'cooperatives', 'shared ownership', 'collective property', 'governance'],
    claim:
      'Anarcho-capitalists can defend a forest held jointly by the families who use it. The families could restrict logging, elect stewards and agree to keep the forest intact for future generations.',
    objection:
      'A forest shapes the water supply of an entire valley. Giving a small group power to exclude outsiders could leave downstream families living with decisions they had no voice in making.',
    reply:
      'Suppose downstream farmers have long maintained irrigation channels fed by the stream. Their existing water rights can limit what the forest owners may do. A watershed agreement could give both groups seats, fund monitoring and send disputes to [[courts|an independent tribunal]].',
    limit:
      'The arrangement needs evidence about earlier uses and a way to represent people exposed to new risks. Drawing the boundary of the community is itself a political choice.',
    next: [
      ['externalities', 'What if I bear costs the owners can ignore?'],
      ['consent', 'Why should a rule my grandparents accepted bind me?'],
      ['calculation', 'Can we coordinate our shared resources without prices?'],
    ],
    readings: ['ownership', 'public-goods', 'pollution'],
  },
]
