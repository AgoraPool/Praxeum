import { caseLink } from '../simulators/caseIndex.ts'
import type { BookEntry, Critique } from './types.ts'
import type { Evidence } from './archiveType.ts'

export const libertiesIndex: BookEntry[] = [
  [
    'R3',
    'E',
    'ancap',
    'Rothbard grounds anarchy in equal freedom to withdraw from political authority, choose protection and reject taxation. Law can survive the state.',
    'A neighbor can reject your protection agency and still owe you damages. Individual exit needs rules for settling claims across agencies.',
  ],
  [
    'R4',
    'N',
    'animal-rights',
    'Rothbard classifies animals as natural inputs and reserves rights for humans on grounds of rational agency. A wolf hunting sheep commits no crime.',
    'The wolf need never stand trial for humans to owe it protection from cruelty. Bearing a duty and benefiting from one require different abilities.',
  ],
  [
    'R6',
    'N',
    'natural-law',
    'In Rothbard’s reading of Aquinas, reason can discover good human ends without revelation, and cultivation and stewardship support private title.',
    'A village can responsibly maintain a common orchard. Rewarding care leaves several ownership rules open.',
  ],
  [
    'R7',
    'N',
    'natural-law',
    'Rothbard credits Aristotle with connecting reason to purposeful action and private property to care and generosity, yet faults his allegiance to the city above individuals.',
    'A rational citizen might put civic service first. The appeal to rational flourishing needs a separate limit on what the city may compel.',
  ],
  [
    'R12',
    'N',
    'utility',
    'Rothbard links Bentham’s rejection of natural rights to his expanding agenda for government, including continuous inspection in pursuit of security.',
    'A rule against surveillance could maximize welfare once fear and official abuse count. The sharper test is whether privacy survives even a genuine net benefit from spying.',
  ],
  [
    'R15',
    'P',
    'secession',
    'A border created by conquest acquires no moral title simply because a security treaty now protects it. Rothbard looks to individual claims and consent.',
    'Moving the border can uproot innocent current occupants. Restoring a documented holding need not transfer sovereignty over its neighbors.',
  ],
  [
    'R29',
    'E',
    'neglect',
    'Rothbard limits parental authority through a child’s right to leave, favors transfers of guardianship and distinguishes moral care from a legally enforceable duty to feed.',
    'An infant cannot walk out or choose a new guardian. A caregiver who dismissed the nursery staff can owe a safe handoff because that act displaced existing care.',
  ],
  [
    'R33',
    'P',
    'work-or-starve',
    'Rothbard contrasts gifts and voluntary contracts with orders backed by physical force or threats. He expects growing coercion to undermine cooperation.',
    'A desperate job seeker may face no direct threat from the employer. Ask separately whether wrongful eviction eliminated a way of earning a living.',
  ],
  [
    'R36',
    'P',
    'exploitation',
    'Rothbard locates durable class conflict in enforced privileges and transfers between net taxpayers and beneficiaries.',
    'A landlord and tenant can both gain from a lease and still fight over a scarce location’s rent. Joint gains leave the division of gains open.',
  ],
  [
    'R37',
    'N',
    'conscription',
    'A right to defend oneself gives no right to draft a stranger. Rothbard also treats low military pay as a way to shift costs onto recruits and favors amnesty for deserters.',
    'If a volunteer abandons an evacuation midway, passengers may have a claim to safe transfer. That limited duty supplies no authority to seize an uncommitted recruit.',
  ],
  [
    'R39',
    'N',
    'protection-cartel',
    'A court can restrain rulers or legitimize their expansion. Rothbard fears giving one branch final authority over the reach of its own government, while invoking retained rights and local powers.',
    'An independent court can also overturn local censorship. Compare actual compliance with adverse rulings at both levels before crediting decentralization.',
  ],
  [
    'R41',
    'P',
    'voluntary-slavery',
    'Only a transfer of title can make breach of contract implicit theft. Rothbard denies that a promise can transfer future control of the will.',
    'A venue may have spent heavily in reliance on a promised performance. A refundable bond covers that risk if agreed in advance, leaving informal reliance unsettled.',
  ],
  [
    'R48',
    'P',
    'punishment',
    'Theft diverts resources from production. Rothbard would punish invasions of legitimate rights, questioning laws that treat possible precursors or disobedience to officials as crimes.',
    'An imminent attack can justify restraint before injury. The evidence needed to interrupt it differs from proof warranting punishment afterward.',
  ],
  [
    'R51',
    'E',
    'consent',
    'Elections can replace rulers peacefully while leaving dissenters coerced. Voters choose among restricted alternatives, and majority rule alone cannot identify the right electorate.',
    'A cooperative can agree on membership and voting rules before the first dispute. Territorial democracy needs a comparable account of why its boundaries bind residents.',
  ],
  [
    'R57',
    'N',
    'drug-prohibition',
    'Rothbard defends legalization even for harmful drugs and predicts less theft if legal supply removes black-market costs. He would penalize impaired driving only after actual damage.',
    'A driver swerving into pedestrians poses a danger before impact. Separating private consumption from imminent risk preserves a reason for preventive intervention.',
  ],
  [
    'R72',
    'P',
    'natural-law',
    'Economics identifies feasible means and consequences. Rothbard assigns the appraisal of ends to a separate rational discipline of ethics.',
    'An efficient surveillance program could violate privacy. Knowing its cost still leaves the weight of privacy and security undecided.',
  ],
  [
    'R73',
    'P',
    'warlords',
    'Given mixed human motives, Rothbard expects removing legally privileged channels for violent conduct to curb its reach.',
    'An armed gang can make extortion routine without legal immunity. Compare how often victims can obtain redress against each kind of offender.',
  ],
  [
    'R78',
    'N',
    'discrimination',
    'Rothbard attributes pay differences to career interruptions and infers lower productivity from persistent residual wage gaps because hiring underpaid workers should be profitable.',
    'Employers with common prejudices or wage-setting power can leave profits unrealized. Test responses to identical qualifications before inferring ability from pay.',
  ],
  [
    'R85',
    'N',
    'civilian-immunity',
    'Political nonintervention can coexist with trade, asylum for dissidents and mutual disarmament. Rothbard fears collective security draws outsiders into mass killing.',
    'Refusing to send troops and returning a refugee are different decisions. A refuge can protect someone without extending military rule abroad.',
  ],
  [
    'R87',
    'P',
    'fraud',
    'Deliberately obtaining property on false pretenses counts as implicit theft because the agreed terms of transfer were never satisfied.',
    'An honest forecast that fails can cost a buyer just as much. Identify the specific representation, its truth at sale and its role in obtaining payment.',
  ],
  [
    'R91',
    'N',
    'free-speech',
    'Rothbard locates speech rights in control of venues, includes the freedom to remain silent and resists making speakers liable for listeners’ independent crimes.',
    'An organizer who hires attackers does more than praise violence. Look for an agreed assignment or credible threat before inferring participation from an opinion.',
  ],
  [
    'R93',
    'P',
    'exclusion',
    'Rothbard links freedom from interference to secure property, individual experimentation and the wider range of occupations made possible by specialization.',
    'A worker may be safe from assault while barred from every independent workplace. Security of holdings and the range of feasible choices can move apart.',
  ],
  [
    'R94',
    'N',
    'free-speech',
    'A promise of press freedom can be hollow if officials allocate all newsprint. Rothbard also rejects censorship based on crimes a viewer might later commit.',
    'One private distributor could block every local paper. Independent supply channels matter under either ownership system.',
  ],
  [
    'R97',
    'N',
    'drug-prohibition',
    'Rothbard distinguishes wagers on repeatable odds from bets on unique events and argues that fear of squandered wages could justify control over almost any spending.',
    'A casino secretly changing the odds gives a separate reason to intervene. Enforcing disclosed terms leaves an informed gambler free to lose.',
  ],
  [
    'R106',
    'N',
    'natural-law',
    'Rothbard reads Grotius as making natural law accessible to unaided reason even without belief in a creator, with secure property serving cooperation.',
    'Two secular communities can cooperate under different inheritance rules. Agreement on the value of security underdetermines which title should endure.',
  ],
  [
    'R108',
    'N',
    'guns',
    'Rothbard places the wrong in threatening or attacking someone with a weapon and expects armed bystanders to come to victims’ aid.',
    'A bystander may mistake the rescuer for the attacker. Count accidental injuries and mistaken interventions alongside successful rescues.',
  ],
  [
    'R116',
    'N',
    'warlords',
    'Rothbard condemns Hobbes’s defense of absolute monarchy and treats his sovereign as effectively unlimited.',
    'A judge with final authority over one dispute can still face enforceable limits elsewhere. The argument for finality needs a separate step to justify absolutism.',
  ],
  [
    'R120',
    'N',
    'immigration',
    'Rothbard opposes a state veto over a willing owner’s invitation while denying migrants an automatic right to cross other people’s land.',
    'A tenant can hold a valid lease and have no permitted route to the house. The invitation works only with a defensible access rule.',
  ],
  [
    'R121',
    'N',
    'secession',
    'Rothbard attributes imperialism to older military and landed interests allied with privileged firms and defends liberation from foreign rule.',
    'A newly independent majority can expel a minority. Ending foreign control settles neither restitution nor local rights.',
  ],
  [
    'R134',
    'P',
    'courts',
    'Competing courts could share evidentiary rules and limits on punishment. Rothbard would let victims prosecute, end coerced jury service and allow trials in absentia after notice.',
    'The only witness clearing an accused person may fear retaliation. Voluntary testimony needs credible protection, and an absent defendant needs a way to challenge defective notice.',
  ],
  [
    'R135',
    'P',
    'restitution',
    'Rothbard puts justice ahead of gains in output, calling for immediate cessation of aggression and protection only of legitimate holdings.',
    'An occupying force can stop eviction immediately. Finding the heirs of a family displaced a century ago still takes investigation.',
  ],
  [
    'R136',
    'N',
    'natural-law',
    'Rothbard locates his theory of knowledge in the tradition of Aristotle and Aquinas, distancing himself from Kant.',
    'That affiliation gives no verdict on a disputed deed. Ask which observed features of occupation he thinks could ground an obligation to stay off the land.',
  ],
  [
    'R146',
    'E',
    'pollution',
    'Rothbard would put prosecution in victims’ hands, require causal proof beyond reasonable doubt even in tort and reject automatic liability for an employee’s offense.',
    'Several plants can jointly poison a river while no victim can trace an individual molecule. A demanding proof rule can leave a well-established injury uncompensated.',
  ],
  [
    'R147',
    'P',
    'exploitation',
    'Rothbard contrasts survival through predation with competition to serve consumers, arguing that specialization can sustain even physically vulnerable people.',
    'A hungry person without income may attract no commercial offers. Higher production expands the scope for gifts while leaving their delivery uncertain.',
  ],
  [
    'R149',
    'E',
    'ancap',
    'Rothbard links self-ownership, homesteading and exchange to a common rule for officials and citizens. He favors ending unjust coercion immediately even where it appears efficient.',
    'Closing an abusive prison today still requires protecting people in its custody. The principle sets an aim while transition choices can create fresh violations.',
  ],
  [
    'R150',
    'E',
    'nap',
    'Rothbard makes security from invasion the highest political end and leaves people free to pursue divergent personal ideals.',
    'Two neighbors can agree on equal freedom but dispute whether noise crosses a boundary. A prohibition on invasion needs a defensible account of its scope.',
  ],
  [
    'R151',
    'P',
    'protection-cartel',
    'Rothbard expects a territorial protection monopoly to expand its revenue and powers because its rulers benefit and can interpret their own limits.',
    'Rival officeholders could frustrate one another’s expansion. A test must compare which powers persist after emergencies under different veto arrangements.',
  ],
  [
    'R152',
    'E',
    'ownership',
    'Rothbard reads Locke’s labor argument as a theory of original title, distinct from price determination. Government forfeits its justification if it destroys the rights it should protect.',
    'An improved parcel can sell for less than the labor spent on it. That leaves both the initial title and any earlier communal claim to be examined.',
  ],
  [
    'R155',
    'N',
    'natural-law',
    'Rothbard reads Machiavelli’s advice to cultivate a virtuous appearance while preserving power by deceit as a rival moral standard.',
    'Explaining how a ruler survives need imply no approval. Test whether the advice commends deception even when only the ruler benefits.',
  ],
  [
    'R156',
    'E',
    'consent',
    'Passive acceptance can sustain even an unelected ruler. Rothbard denies that majority support turns the seizure of a minority’s property into consent.',
    'A group may authorize majority spending from a common fund. The reach of the prior authorization decides whether dissenters owe payment.',
  ],
  [
    'R158',
    'N',
    'voluntary-slavery',
    'Although he prizes lifelong fidelity, Rothbard holds that either spouse must remain free to leave because marriage cannot transfer control over a person.',
    'One partner may have abandoned a career to provide care. Settling jointly acquired property is compatible with refusing to compel continued intimacy.',
  ],
  [
    'R168',
    'N',
    'discrimination',
    'Rothbard argues that military procurement draws engineers away from civilian uses. He also invokes morale to defend excluding openly gay personnel and women from certain units.',
    'A concern about favoritism supports rules against abuse of authority. It supplies no evidence that orientation or sex predicts misconduct once job demands are held fixed.',
  ],
  [
    'R169',
    'N',
    'utility',
    'Rothbard faults Mill for treating distribution as more readily altered than production and for allowing numerous exceptions to free exchange.',
    'A tax on a fixed site can affect future output differently from a tax on each improvement. Estimate the particular incentive before condemning redistribution as a class.',
  ],
  [
    'R176',
    'P',
    'neglect',
    'Legal pressure can secure outward compliance while leaving convictions untouched. Rothbard reserves many moral duties for persuasion.',
    'Feeding an infant matters even when the guardian acts reluctantly. A law can protect the child without improving anyone’s character.',
  ],
  [
    'R177',
    'N',
    'secession',
    'Rothbard separates attachment to a language or homeland from loyalty to its government and distinguishes liberation from domination of another nation.',
    'Two language communities may claim the same town. A national label cannot replace evidence about the rights of individual residents.',
  ],
  [
    'R178',
    'P',
    'natural-law',
    'Rothbard reasons from human capacities for choice, learning and production to objective standards of flourishing. He uses these to challenge accepted laws and defend self-ownership.',
    'A compulsory school might develop reasoning while restricting choice. The theory must explain which interest prevails when means of flourishing conflict.',
  ],
  [
    'R180',
    'P',
    'ownership',
    'Even an artisan needs standing room. Rothbard argues that production always combines effort with natural inputs and treats first use as the origin of title.',
    'A workshop tenant can produce without owning the site. Necessity of access alone cannot establish who deserves perpetual title.',
  ],
  [
    'R181',
    'E',
    'nap',
    'Rothbard bars threats and overt invasion, allows defense and holds a proven invader liable for resulting damage even when the invasion was accidental.',
    'A storm can blow a roof tile onto a neighbor. Proof of impact settles physical causation while leaving the responsibility for unavoidable loss disputed.',
  ],
  [
    'R182',
    'N',
    'civilian-immunity',
    'Rothbard argues that absolute pacifism rules out forcible defense and punishment, weakening what he takes full ownership to include.',
    'A homeowner can retain permission to resist yet personally refuse to exercise it. A universal prohibition goes further than a conscientious choice.',
  ],
  [
    'R185',
    'N',
    'natural-law',
    'Rothbard credits Plato with analyzing specialization while criticizing compulsory common life for guardians and a hierarchy that prizes stability over discovery.',
    'A monastery can choose common meals and property. The decisive question is whether members can refuse the role and leave.',
  ],
  [
    'R186',
    'E',
    'warlords',
    'Insurers paying theft claims have a reason to fund prevention and recovery. Rothbard would expose officers who wrongly detain people to the same liability as civilians.',
    'Strict liability can deter both abusive arrests and urgent rescues. Measure wrongful detention alongside protection of uninsured bystanders.',
  ],
  [
    'R193',
    'P',
    'workers',
    'Rothbard separates the ability to achieve an aim from freedom against invasion. Both sides of a voluntary bargain can refuse it.',
    'A company town’s only employer can wait far longer than a hungry applicant. Equal authority to decline leaves unequal bargaining power intact.',
  ],
  [
    'R202',
    'N',
    'drug-prohibition',
    'Rothbard predicts a ban raises illicit prices through enforcement risks, concealment costs and poorer information. He credits mass disobedience with undermining alcohol prohibition.',
    'Lower legal prices might reduce theft per dependent buyer yet expand consumption. Compare total harm, including enforcement injuries and new users.',
  ],
  [
    'R203',
    'E',
    'ownership',
    'Rothbard grounds transferable title in first use, returns stolen holdings to identifiable victims or heirs and distinguishes security of the thing from any guarantee of its resale value.',
    'A competitor can lower a shop’s value without touching it. Flooding its cellar instead raises a causal claim, even when both losses in money are identical.',
  ],
  [
    'R205',
    'N',
    'public-square',
    'Rothbard defends boycotts as persuasion and regards blocked entrances, forced occupations and threats against passersby as invasions.',
    'A moving picket may delay entry while leaving it possible. A defensible rule should distinguish congestion from intimidation on evidence independent of the cause.',
  ],
  [
    'R208',
    'P',
    'public-square',
    'Rothbard says officials exercise effective control of public property and favors returning it to private hands, including through homesteading.',
    'Giving a plaza to its current manager could entrench the very control under criticism. Residents’ prior use and any wrongful seizure need investigation first.',
  ],
  [
    'R209',
    'P',
    'punishment',
    'Rothbard treats proportional forfeiture as a ceiling the victim may waive. He permits restitution plus retaliation, compelled repayment labor and execution only for murder.',
    'An insolvent thief may work years longer than a wealthy one. A ceiling expressed in dollars can leave the actual loss of liberty uncapped.',
  ],
  [
    'R211',
    'N',
    'discrimination',
    'Rothbard opposes legal limits on private discrimination and expects competition to penalize biased hiring. He also makes unsupported inferences about inherited racial differences.',
    'An employer may willingly pay to exclude a group. Randomizing names on matched applications tests unequal treatment without inferring anyone’s ability from ancestry.',
  ],
  [
    'R218',
    'N',
    'free-speech',
    'Rothbard treats his rights ethic as compatible with religious or secular foundations and defends voluntary prayer in public schools.',
    'A pupil quietly praying and a teacher leading a captive class exercise different kinds of authority. Protecting the former leaves the latter open to challenge.',
  ],
  [
    'R220',
    'N',
    'civilian-immunity',
    'Rothbard regards revolution as a long process of ideas and organization and thinks rebels may distinguish perpetrators from bystanders more readily than states at war.',
    'A movement can force civilians to supply it or invite reprisals. Its cause supplies no evidence that its conduct actually protects nonparticipants.',
  ],
  [
    'R223',
    'P',
    'free-speech',
    'Rothbard grounds privacy in protection against intrusions such as tapping a telephone line and treats silence as a corollary of free expression.',
    'A company could infer intimate facts from public movements without entering a home. A prohibition on trespass leaves this privacy question open.',
  ],
  [
    'R227',
    'N',
    'consent',
    'Rothbard credits Rousseau’s opposition to entrenched elites but sees a tension between individual liberty and collective rule. He asks how corrupt institutions could arise from good people.',
    'Well-intentioned neighbors may each overuse a pasture. Their incentives can explain a damaging institution without assuming bad motives at the outset.',
  ],
  [
    'R235',
    'P',
    'secession',
    'Rothbard extends the right of a region to leave a state down to a household or individual choosing another defense provider.',
    'Two apartments can change providers yet share one roof. Exit must leave a procedure for enforcing prior repair agreements and settling leaks.',
  ],
  [
    'R236',
    'E',
    'defense',
    'Protection varies by degree, from an occasional patrol to continuous guarding. Rothbard expects insurers to supply prevention and seek repayment from offenders.',
    'An extra harbor patrol may benefit every ship, including uninsured vessels. Divisibility of patrol hours alone cannot ensure payment.',
  ],
  [
    'R237',
    'P',
    'guns',
    'Rothbard requires an overt invasion or direct threat and puts the burden of proof on the defender. One excerpt permits lethal force while recovering stolen property.',
    'A fleeing petty thief presents a test of the boundary between immediate defense and disproportionate punishment. An ongoing theft need pose no lethal danger.',
  ],
  [
    'R239',
    'N',
    'voluntary-slavery',
    'Rothbard invokes bodily autonomy in support of abortion rights, private adult intimacy and consensual sex work. He also dismisses a separate offense of harassment.',
    'A supervisor can condition earned pay on unwanted intimacy without physical assault. Consent to employment cannot establish consent to the new demand.',
  ],
  [
    'R240',
    'P',
    'voluntary-slavery',
    'Rothbard denies that a sale can alienate the will, calls for immediate emancipation and argues that enslaved workers had claims to plantation land they cultivated.',
    'Several generations may have worked land already seized from another community. Ending forced labor is immediate even where competing restitution claims need adjudication.',
  ],
  [
    'R248',
    'N',
    'secession',
    'Rothbard praises early Spencer’s right to refuse both taxes and state services and reads equal liberty as protection against physical interference.',
    'A household can decline a postal service more readily than flood protection. Unavoidable benefits raise a disputed duty of fair contribution, even after explicit refusal.',
  ],
  [
    'R249',
    'E',
    'ancap',
    'Rothbard identifies compulsory revenue or a forced monopoly of final decisions as marks of a state. He traces government to conquest and distinguishes valuable services from exclusive authority.',
    'A voluntary federation could later bar competitors. Its peaceful founding would undermine a universal conquest story without settling whether its present monopoly is legitimate.',
  ],
  [
    'R261',
    'N',
    'drug-prohibition',
    'Rothbard warns that emergency powers and paternalistic control of a single consumer choice can furnish a rationale for much wider control.',
    'A recalled contaminated batch supplies a narrow stopping rule tied to deception or danger. Show why the same rule would reach accurately labeled goods.',
  ],
  [
    'R264',
    'P',
    'warlords',
    'Removing a ruling group can replace one tyranny with another. Rothbard warns that even elections leave dissenters exposed.',
    'A victorious opposition that restores appeals and permits rivals to organize changes the constraints on rulers. A change of leaders alone says little.',
  ],
  [
    'R269',
    'N',
    'civilian-immunity',
    'Rothbard fears that collective security through the United Nations entrenches contested borders and draws distant populations into local conflicts.',
    'Observers monitoring a ceasefire may reduce escalation without endorsing the border. Evaluate the mandate and civilian outcomes of each mission.',
  ],
  [
    'R270',
    'P',
    'natural-law',
    'Rothbard says self-ownership, first use and voluntary transfer apply to anyone across time and place, unlike privileges reserved for rulers.',
    'A rule giving everyone an equal share of natural rents also applies universally. Consistency alone cannot select between these rules.',
  ],
  [
    'R271',
    'P',
    'utility',
    'Rothbard challenges the moral authority and measurability of aggregate happiness. He argues that accepting prevailing titles for convenience may entrench theft.',
    'A consequentialist can favor returning stolen goods to deter future theft. The hard case arises when a well-established gain would require leaving a proven wrong uncorrected.',
  ],
  [
    'R274',
    'E',
    'nap',
    'Rothbard judges violence by whether it invades or defends legitimate rights, refusing exceptions for good motives or high office.',
    'A rescuer crossing a fence to save a child forces a choice about the scope of exclusion. Identifying who made first contact cannot settle it.',
  ],
  [
    'R277',
    'N',
    'civilian-immunity',
    'Rothbard condemns war taxes and attacks on innocents, singles out nuclear threats and warns that wartime powers persist after peace. He favors neutrality and an early ceasefire.',
    'An immediate truce may leave civilians under violent occupation. Compare the risks of resistance and delay, and explain what limits protect outsiders under either course.',
  ],
  [
    'U57',
    'E',
    'voluntary-slavery',
    'Urza proposes equal rules of first use and consensual transfer. He explicitly allows the transfer of self-ownership, departing from Rothbard.',
    'A worker signs away future control and later refuses a dangerous assignment. Which choice binds, and what distinguishes enforcing the sale from assault?',
  ],
  [
    'U117',
    'N',
    'public-square',
    'Urza expects owners to test uses of scarce sites and neighbors to fund parks together. Diverse owners could host unpopular speech even if others turn it away.',
    'A single station plaza may reach almost all commuters. A cheap alternative miles away tests access to a room while missing access to the audience.',
  ],
  [
    'U135',
    'E',
    'courts',
    'Urza argues that reputation, the cost of conflict and advance arbitration clauses can secure compliance. Demand for predictable rules may lead judges to adopt common procedures.',
    'A frequent buyer of arbitration can value predictability and a favorable bias simultaneously. Compare errors under independent assignment and customer selection.',
  ],
  [
    'U141',
    'P',
    'rich-clients',
    'Urza expects impartial judges to converge on a common minimum close to nonaggression, yet accepts exceptions and concedes no guarantee.',
    'A general duty to care for elderly parents could apply impartially too. Shared demand for such a rule could reward judges who depart from his preferred minimum.',
  ],
  [
    'U145',
    'E',
    'nonmembers',
    'Urza expects patrols to aid unidentified victims through reciprocal agreements and reputational incentives. A poor plaintiff could offer a share of the award.',
    'An uninsured victim suing a penniless attacker has little to sell. Test whether emergency help extends to the later hearing when nobody stands to collect.',
  ],
  [
    'U151',
    'P',
    'punishment',
    'Urza canvasses four approaches and tentatively lets the victim of a deliberate offense choose compensation or equivalent retaliation. Accidental harms call for repair including lost use and legal expense.',
    'Two equally serious assaults might produce a cash settlement for one offender and bodily harm for another. Wealth can determine who escapes irreversible punishment.',
  ],
  [
    'U157',
    'P',
    'defense',
    'Urza disputes the claim that market selection guarantees superior defense. Defeat can end the experiment. He expects decentralized territory to be easier to enter but harder to govern.',
    'An invader interested in a port may need little control over the population. Compare the losses from invasion separately from the cost of administering an occupation.',
  ],
  [
    'U173',
    'N',
    'drug-prohibition',
    'Urza argues from bodily authority and predicts that legal supply would reduce adulteration, illicit markups and theft. He invokes Portugal.',
    'Portugal removed criminal penalties for certain personal possession while retaining administrative sanctions. It cannot directly test unrestricted commercial sales.',
  ],
  [
    'U179',
    'N',
    'guns',
    'Urza argues that access to firearms offsets differences in strength and that restrictions may change the means of lethal harm without reducing its total.',
    'A crisis can pass before someone finds a substitute. Compare deaths by all methods as well as firearm deaths, adjusting for why places adopt restrictions.',
  ],
  [
    'U216',
    'P',
    'ancap',
    'Urza compares occasional aggression with an isolated voter being prevented from voting. Neither case by itself establishes that the entire system has ceased to operate.',
    'A tiny armed minority can control an essential crossing. The location and concentration of violations may matter more than their frequency.',
  ],
  [
    'U217',
    'N',
    'secession',
    'Urza rejects violent revolution on grounds of innocent harm and consent. A conqueror forbidding people to restore their government would exercise the very power he claimed to abolish.',
    'A majority could restore government over unwilling neighbors. Peaceful persuasion still needs a rule protecting the minority that wishes to remain outside.',
  ],
  [
    'U218',
    'E',
    'neglect',
    'Urza derives human rights from property and distinguishes being free to obtain education or shelter from a claim that someone supply it.',
    'A guardian who assumes sole care can acquire a particular positive duty. That argument need impose no general duty on strangers to provide housing.',
  ],
]

export const libertiesNotes: Critique[] = [
  {
    id: 'free-speech',
    title: 'Does free speech protect a critic from a private owner?',
    prompt: 'If my landlord owns the hall, can she pull the plug on my meeting?',
    kind: 'Ethical',
    topic: 'Law',
    level: 'Beginner',
    tags: ['Free speech', 'Freedom of the press', 'Censorship', 'Right to silence', 'Rothbard'],
    claim:
      'If the landlord rented you the hall without a restriction on political meetings, your agreement protects you against her change of heart. The same principle protects your choice of speakers once you have the room.',
    objection:
      'A dissident may never get the contract. Every owner could refuse a booking while insisting that everyone is free to talk.',
    reply:
      'A rival can profit from hosting the meeting. A [[public-square|jointly owned venue]] can also promise equal access before anyone knows who will need it. Forcing a newspaper to carry a reply, meanwhile, takes an editorial choice from another speaker.',
    limit:
      'A common blacklist can make formally separate venues act as one. A room with no way to reach listeners offers little protection.',
    test: 'Follow a rejected booking. Can the organizer still announce and hold the meeting for the intended audience before the vote?',
    next: [
      ['public-square', 'Where can I reach people who have never heard of my cause?'],
      ['discrimination', 'Why would a rival welcome people the town dislikes?'],
    ],
    readings: ['speech-and-access'],
    sourceNumbers: [1, 2, 3, 5],
  },
  {
    id: 'public-square',
    title: 'Who can hand out leaflets in a private town square?',
    prompt: 'If the mall replaced our main street, where can I collect signatures?',
    kind: 'Institutional',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Public space', 'Parks', 'Protest', 'Petitions', 'PruneYard', 'Urza'],
    claim:
      'Neighbors who finance a square can reserve a right of peaceful petition in the deed and appoint a trustee to defend it. The rule could bind later buyers even if the group collecting signatures has no money.',
    objection:
      'An existing owner could refuse to grant any such right. The only other site sits two miles from the station. Commuters lose the chance to discover a safety problem.',
    reply:
      'California protected reasonable petitioning in a privately owned shopping center. The US Supreme Court allowed that rule in PruneYard, pointing to time and place limits and the owner’s ability to disclaim endorsement. Those safeguards could also guide a voluntary covenant.',
    limit:
      'A covenant helps only where it exists. Compelling access elsewhere requires defending a [[free-speech|listener’s claim]] against the owner.',
    test: 'Compare the number of commuters reached in one hour at the offered alternative with the number reached at the station.',
    next: [
      ['immigration', 'Can the owner of the only route also keep my guest out?'],
      ['free-speech', 'Must I print a message I oppose?'],
    ],
    readings: ['speech-and-access'],
    sourceNumbers: [2, 3, 4],
  },
  {
    id: 'immigration',
    ...caseLink('immigration'),
    title: 'Can private owners close a border to invited guests?',
    prompt: 'I rented an apartment abroad. Who can stop me getting there?',
    kind: 'Institutional',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Immigration', 'Borders', 'Open borders', 'Freedom of movement', 'Rights of way'],
    claim:
      'In The Ethics of Liberty, Rothbard objects to a government stopping a willing landlord from hosting a newcomer. The invitation covers the apartment. Reaching it requires a route the guest may use.',
    objection:
      'A single road company can exclude outsiders for a whole region. A town can acquire a border without passing a single immigration law.',
    reply:
      'A property owner can buy a permanent right of passage for tenants and visitors, then enforce it against a successor road operator. A blanket state ban could obstruct even a journey with permission at every step.',
    limit:
      'For an already isolated parcel, the case turns on the history of [[exclusion|access and title]]. Evidence of lost earnings alone cannot establish a crossing right.',
    test: 'Trace a tenant’s journey parcel by parcel. If every owner has consented, identify whose right the final border check protects.',
    next: [
      ['secession', 'Can my district leave and take the road with it?'],
      ['public-square', 'What if our town never reserved access?'],
    ],
    readings: ['speech-and-access'],
    sourceNumbers: [1, 2, 6],
  },
  {
    id: 'discrimination',
    title: 'Will competition make discrimination disappear?',
    prompt:
      'If prejudice costs money, why do equally qualified applicants get different treatment?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Discrimination', 'Racism', 'Hiring', 'Equal opportunity', 'Callbacks'],
    claim:
      'An employer who ignores qualified workers offers a rival a hiring opportunity. Rothbard gives a reason some prejudice can be costly. The size of that cost depends on whether the rival can find and hire those workers.',
    objection:
      'Customers and recruiters might share the bias. An employer might also be willing to pay for it.',
    reply:
      'A rival could remove names from initial screening and compare later performance. In a Boston and Chicago experiment, fictitious résumés with White-sounding names drew 50 percent more callbacks than those with African-American-sounding names. Comparable credentials left a sizable gap.',
    limit:
      'The callback result measures one stage of hiring. Whether the law should compel [[free-speech|association]] requires a further argument.',
    test: 'Keep qualifications fixed, vary the names, then follow offers and pay. Does entry by new employers close the gap for workers whom established firms overlooked?',
    next: [
      ['immigration', 'What if a whole region refuses me entry?'],
      ['work-or-starve', 'How much choice do I have with only one job offer?'],
    ],
    readings: ['speech-and-access'],
    sourceNumbers: [1, 7],
  },
  {
    id: 'punishment',
    ...caseLink('punishment'),
    title: 'What does a victim have the right to demand?',
    prompt: 'If I recover my stolen $200, can I demand another $200 as punishment?',
    kind: 'Ethical',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Punishment', 'Retribution', 'Death penalty', 'Restitution', 'Deterrence', 'Urza'],
    claim:
      'Rothbard would allow the victim to claim another $200, plus an allowance for fear and uncertainty. The victim may waive the maximum. Urza tentatively offers a choice between compensation and equivalent retaliation for a deliberate wrong.',
    objection:
      'Suppose only one thief in ten is caught. Even a $400 payment has an expected cost of just $40 per theft, assuming every detected thief pays. Theft can still pay.',
    reply:
      'Basing a sentence solely on detection risks charging this defendant for nine other people’s crimes. Better detection and [[restitution|recovery of losses]] can change incentives without raising the penalty ceiling.',
    limit:
      'A ceiling needs a justification too. A mistaken judgment can make irreversible punishment a second injury to an innocent person.',
    test: 'Give two equally culpable thieves different bank balances. If only one must work under compulsion to repay, how is the resulting burden proportionate?',
    next: [
      ['fraud', 'Did my mechanic steal from me or simply make a mistake?'],
      ['voluntary-slavery', 'Can I ever give someone the right to force me to work?'],
    ],
    readings: ['risk-and-punishment'],
    sourceNumbers: [1, 2, 3, 5],
  },
  {
    id: 'fraud',
    ...caseLink('fraud'),
    title: 'How can a voluntary exchange count as theft?',
    prompt: 'I paid the repair bill willingly. What if the mechanic never installed the part?',
    kind: 'Logical',
    topic: 'Law',
    level: 'Intermediate',
    tags: ['Fraud', 'False pretenses', 'Credence goods', 'Warranty', 'Consumer protection'],
    claim:
      'If payment was conditional on installing a battery and the mechanic deliberately left the old one in place, she took money without satisfying the agreed condition. The buyer’s decision rested on a fabricated fact.',
    objection:
      'The same symptoms would return if she installed a new battery and honestly missed a wiring fault. A customer often lacks the knowledge to tell the two cases apart.',
    reply:
      'Check the serial number and obtain an independent diagnosis. A warranty can cover failure without proof of deception. In a laboratory market for expert services, liability for adequate treatment improved efficiency while reputation alone did little.',
    limit:
      'A documented installation can still be unnecessary. [[punishment|Punishing deception]] demands evidence of intent beyond dissatisfaction.',
    test: 'Keep the repair outcome fixed and change only the evidence of a fabricated invoice. Which remedy should change with it?',
    next: [
      ['punishment', 'How much can I claim if the lie is proved?'],
      ['courts', 'Who decides when two experts disagree?'],
      ['drug-prohibition', 'Should a seller also be liable for a risk they disclosed?'],
    ],
    readings: ['risk-and-punishment'],
    sourceNumbers: [1, 4],
  },
  {
    id: 'drug-prohibition',
    title: 'Did Portugal test the case for legalizing drugs?',
    prompt: 'If prohibition causes so much harm, why stop at decriminalizing possession?',
    kind: 'Empirical',
    topic: 'Law',
    level: 'Intermediate',
    tags: [
      'Drug prohibition',
      'Legalization',
      'Decriminalization',
      'Portugal',
      'Addiction',
      'Urza',
    ],
    claim:
      'Rothbard and Urza defend adults’ authority over their bodies. They also predict that legal supply would reduce illicit markups and some theft. Portugal’s reform offers only a partial test.',
    objection:
      'A cheaper legal product could attract more users. Lower risk per purchase need not mean fewer people harmed overall.',
    reply:
      'Hughes and Stevens found little support for predictions of large increases in use after the 2001 Portuguese reform. Personal use and qualifying possession were decriminalized. Use remained an administrative offense and commercial supply remained illegal.',
    limit:
      'Changes in treatment and enforcement complicate attribution. The moral case for [[self-ownership|personal authority]] stands or falls on separate grounds.',
    test: 'Compare jurisdictions that change retail supply rules while retaining similar possession rules. Track prices, adulteration, harmful use, theft and enforcement injuries together.',
    next: [
      ['guns', 'Does a right to choose extend to a dangerous object?'],
      ['fraud', 'Who is liable if the seller misstates what is inside?'],
    ],
    readings: ['risk-and-punishment'],
    sourceNumbers: [1, 6, 7, 8],
  },
  {
    id: 'guns',
    ...caseLink('guns'),
    title: 'Does the right to defend yourself settle gun policy?',
    prompt: 'If a restriction saves lives, can I still insist on owning a gun?',
    kind: 'Empirical',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: ['Guns', 'Firearms', 'Gun control', 'Self-defense', 'Suicide risk', 'Substitution'],
    claim:
      'Rothbard distinguishes possession from threatening another person. Urza adds that access can help a physically weaker defender and predicts substitution toward other means if firearms become harder to obtain.',
    objection:
      'An acute crisis can pass. Delayed access might change whether a death occurs at all, even if other methods remain available.',
    reply:
      'A California cohort study found elevated suicide rates among handgun owners overall and by firearm, without an elevation by other methods. That makes perfect substitution unsafe to assume. A defender can still ask what a specific restriction does to other risks.',
    limit:
      'People choose whether to acquire guns. The comparison cannot isolate the effect of a ban or settle the [[drug-prohibition|limits of paternalism]].',
    test: 'Study a specific change in access alongside a comparable unaffected population. Count deaths across methods, injuries to bystanders and defensive outcomes.',
    next: [
      ['drug-prohibition', 'May someone stop me taking a risk to myself?'],
      ['civilian-immunity', 'What risks can I impose on a bystander in self-defense?'],
    ],
    readings: ['risk-and-punishment'],
    sourceNumbers: [1, 9, 10],
  },
  {
    id: 'conscription',
    title: 'Can defending freedom justify a draft?',
    prompt: 'If I shelter behind other people’s courage, why shouldn’t I be made to take a turn?',
    kind: 'Ethical',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: [
      'Draft',
      'Conscription',
      'Military service',
      'Free rider',
      'Desertion',
      'Vietnam lottery',
    ],
    claim:
      'Rothbard argues that an attack gives me permission to defend myself without giving me command over a neighbor. Combining several such permissions still leaves the neighbor free to refuse.',
    objection:
      'Every resident needs protection. If trained medics can quit at the moment of danger, remaining volunteers may face far greater risk or the defense may collapse.',
    reply:
      'Pay for backup crews beforehand and test their availability together. A draft can hide real costs. Angrist’s Vietnam-era lottery study estimated roughly 15 percent lower earnings in the early 1980s for white veterans compared with similar nonveterans.',
    limit:
      'That historical result concerns service in one setting. As Urza warns, a failed [[defense|defense arrangement]] may destroy the chance to try again.',
    test: 'If the last available surgeon never promised to serve, what general duty of rescue would authorize sending her into danger?',
    next: [
      ['voluntary-slavery', 'What if I signed a contract promising to stay?'],
      ['civilian-immunity', 'Who else can be put in danger to protect me?'],
    ],
    readings: ['war-and-exit'],
    sourceNumbers: [1, 2, 4],
  },
  {
    id: 'civilian-immunity',
    title: 'May defenders endanger innocent bystanders?',
    prompt: 'What if the only way to save my town puts the next village at risk?',
    kind: 'Ethical',
    topic: 'Ethics',
    level: 'Advanced',
    tags: ['Civilian immunity', 'Just war', 'Noncombatants', 'Peacekeeping', 'Collective security'],
    claim:
      'Rothbard permits defensive force against aggressors. Nearby families have done nothing to forfeit their rights. A town facing attack cannot simply count every outsider as expendable.',
    objection:
      'An absolute ban on foreseeable risk to innocents could leave other innocent people defenseless. Refusing to intervene also has consequences.',
    reply:
      'Distinguish targeting a civilian from imposing incidental risk. Humanitarian law forbids the first and subjects the second to precautions and proportionality. In African conflicts, larger UN troop and police deployments were associated with fewer civilians targeted with violence.',
    limit:
      'That association cannot justify every intervention. Legal proportionality still leaves open how much risk a defender, even a [[conscription|conscript]], may impose on a stranger.',
    test: 'Compare two feasible responses offering equal protection. If one exposes fewer bystanders, what could justify choosing the other?',
    next: [
      ['conscription', 'Can the town force me to take part?'],
      ['secession', 'Can an outside force impose a new border to stop violence?'],
      ['guns', 'What if carrying a weapon protects me but endangers others?'],
    ],
    readings: ['war-and-exit'],
    sourceNumbers: [1, 5, 6, 7],
  },
  {
    id: 'secession',
    simulator: 'exit-ledger',
    proof: 'Division.unique_payment',
    title: 'Who can leave a newly independent territory?',
    prompt: 'Our town voted to leave. Can my neighborhood vote to stay?',
    kind: 'Institutional',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Secession', 'Borders', 'Revolution', 'Self-determination', 'Minorities', 'Urza'],
    claim:
      'Rothbard extends exit from a state down to a neighborhood and ultimately a person. Urza sees a parallel danger in revolution. Anyone who forbids a population to restore a government assumes governing power.',
    objection:
      'Successive minorities might each claim the port, the reservoir or the only road. Duplicating common services can cost more than accommodating disagreement.',
    reply:
      'Separate personal withdrawal from territorial title. A vote can authorize negotiation while earlier passage rights, contracts and debts survive. Economists can model the savings from shared services against the costs of a poor fit with local preferences.',
    limit:
      'A dissenter’s [[consent|refusal to join]] still leaves contested title and emergency jurisdiction unresolved. A model of efficient borders cannot award the port.',
    test: 'Ask whether the new majority will let its losing district withdraw under the precise conditions it demanded from the old government.',
    next: [
      ['immigration', 'Can the breakaway district bar my invited visitors?'],
      ['conscription', 'Must I serve in an army I voted to leave?'],
    ],
    readings: ['war-and-exit'],
    sourceNumbers: [1, 3, 8, 9],
  },
  {
    id: 'natural-law',
    title: 'Does human nature uniquely imply libertarian rights?',
    prompt:
      'People need freedom to plan. How does that prove the first person at a spring owns all the water?',
    kind: 'Logical',
    topic: 'Philosophy',
    level: 'Advanced',
    tags: [
      'Natural law',
      'Is and ought',
      'Universalization',
      'Aristotle',
      'Aquinas',
      'Moral foundations',
    ],
    claim:
      'Rothbard grounds personal authority in the human need to reason, choose and act. A rule that subjects one class to another’s arbitrary will frustrates these capacities. A standard outside current law can condemn an established injustice.',
    objection:
      'Universal rules can disagree. Both unrestricted first use of a spring and first use subject to emergency drinking rights apply equally to everyone.',
    reply:
      'The first user needs security to invest in a well. A limited right to drink might preserve that incentive while protecting the latecomer’s ability to act. We must defend a particular boundary between those interests.',
    limit:
      'Showing that [[ownership|secure ownership]] supports agency leaves open how far exclusion may go. A further moral premise must choose between rival universal rules.',
    test: 'Hold the incentive to improve the spring constant under both rules. What reason remains for permitting the owner to refuse a life-saving drink?',
    next: [
      ['animal-rights', 'Can I wrong a creature that cannot reason about duties?'],
      ['utility', 'Why not choose whichever rule improves everyone’s welfare?'],
    ],
    readings: ['moral-boundaries'],
    sourceNumbers: [1, 2, 3, 4],
  },
  {
    id: 'animal-rights',
    ...caseLink('animal-rights'),
    title: 'Must a creature understand duties to have rights?',
    prompt: 'Why should a wolf have to respect my rights before I owe it anything?',
    kind: 'Ethical',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: ['Animal rights', 'Sentience', 'Moral status', 'Cruelty', 'Octopus'],
    claim:
      'Rothbard assigns rights to humans as members of a species capable of moral judgment. A wolf hunting sheep cannot be held criminally responsible. There is a good reason to reject the idea of putting a wolf on trial.',
    objection:
      'A baby cannot understand a legal duty either. If species membership protects a [[neglect|dependent child]], why should it decide whose suffering counts?',
    reply:
      'Separate the capacity to owe a duty from the capacity to suffer harm. Crook found that octopuses avoided a place associated with pain and under relevant conditions preferred a place associated with relief. Sentience could ground a limited protection against cruelty.',
    limit:
      'Evidence of pain cannot tell us which human needs justify causing it, or who could bring a claim on an animal’s behalf.',
    test: 'Imagine a creature permanently unable to make promises but demonstrably capable of suffering. What would excuse hurting it solely for amusement?',
    next: [
      ['natural-law', 'Why should membership in a species determine my claims?'],
      ['child-rescue', 'Who can intervene for someone unable to speak?'],
    ],
    readings: ['moral-boundaries'],
    sourceNumbers: [1, 6, 7],
  },
  {
    id: 'voluntary-slavery',
    title: 'Can you sell the right to refuse future orders?',
    prompt: 'If I own myself, why can’t I sell myself to save my farm?',
    kind: 'Ethical',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: [
      'Voluntary slavery',
      'Inalienability',
      'Self-ownership',
      'Autonomy',
      'Debt bondage',
      'Mill',
      'Urza',
    ],
    claim:
      'Urza expressly allows transferring self-ownership. Rothbard denies that a worker can transfer the will and rejects enforced lifelong service. Both start from [[self-ownership|personal ownership]].',
    objection:
      'The buyer knows the worker will still have an independent will. The buyer wants a legal power to compel performance precisely because the worker could change course.',
    reply:
      'Mill gives a reason to protect continuing choice. One decision to sell every future refusal would extinguish the freedom that justified the sale. Recovering a conditional advance can protect the buyer while allowing the worker to leave.',
    limit:
      'A ban can cost today’s worker a valued option. And a debt enforced through indefinite compulsory labor would recreate the very power it purports to deny.',
    test: 'The worker cannot repay and refuses a dangerous order. Can the buyer lawfully force performance after that refusal?',
    next: [
      ['conscription', 'Can a volunteer leave the army when a war begins?'],
      ['punishment', 'Can unpaid restitution ever justify forced labor?'],
      ['natural-law', 'Which rights follow from my ability to choose?'],
    ],
    readings: ['moral-boundaries'],
    sourceNumbers: [1, 2, 5],
  },
  {
    id: 'utility',
    ...caseLink('utility'),
    title: 'Can personal rights conflict with unanimous preferences?',
    prompt: 'If everyone prefers one outcome, how could liberty require the other?',
    kind: 'Logical',
    topic: 'Philosophy',
    level: 'Academic',
    tags: [
      'Utilitarianism',
      'Pareto principle',
      'Liberal paradox',
      'Social choice',
      'Amartya Sen',
      'Welfare',
    ],
    claim:
      'Rothbard asks why summing satisfaction should decide rights. One might drop comparisons between people and accept only unanimous improvements. Sen shows that even this weaker requirement can conflict with giving individuals decisive authority over particular comparisons.',
    objection:
      'Surely I can choose whether to read a book while respecting every comparison we both agree on.',
    reply:
      'Consider who reads. Ada ranks nobody above Ada above Ben. Ben ranks Ada above Ben above nobody. Let each decide between personally reading and nobody reading. Ada puts nobody above Ada. Both put Ada above Ben. Ben puts Ben above nobody.',
    limit:
      'The ranking cycles. We can instead protect [[free-speech|personal choices]] without translating every shared preference about others into a social ranking.',
    test: 'Try ordering all three outcomes without dropping either personal decision or the unanimous comparison. Which requirement would you relax?',
    next: [
      ['natural-law', 'What if I start from a universal right instead?'],
      ['voluntary-slavery', 'Should my present preferences bind every future choice?'],
    ],
    readings: ['moral-boundaries'],
    sourceNumbers: [1, 8, 9],
  },
]

export const libertiesEvidence: Evidence[] = [
  {
    id: 'pruneyard',
    title: 'Petitioning in a privately owned shopping center',
    kind: 'Historical document',
    author: 'Supreme Court of the United States',
    year: '1980',
    url: 'https://supreme.justia.com/cases/federal/us/447/74/',
    locator:
      'PruneYard Shopping Center v. Robins. 447 U.S. 74, especially pp. 82–88. Opinion of the Court on reasonable regulation, attribution and disclaimers.',
    finding:
      'Students challenged a mall’s ban on petitioning. The Court upheld California’s protection for reasonable expressive activity against the owner’s federal constitutional challenges. The opinion considered restrictions on time, place and manner and the ability to disclaim endorsement.',
    limit:
      'The ruling permitted a state-law protection in this setting. It supplies no general federal right to use private land and no estimate of the cost to owners.',
    notes: ['public-square', 'free-speech'],
  },
  {
    id: 'censorship-experiment',
    title: 'When criticism survives but organizing does not',
    kind: 'Paper',
    author: 'Gary King, Jennifer Pan and Margaret E. Roberts',
    year: '2014',
    url: 'https://gking.harvard.edu/publications/randomized-experimental-study-censorship-china',
    locator:
      'Reverse-Engineering Censorship in China: Randomized Experimentation and Participant Observation. Science 345(6199), 1251722. Author page with abstract, paper, appendix and replication data.',
    finding:
      'The authors randomly submitted texts to Chinese social media sites and investigated moderation technology. Posts concerning events with collective action potential faced censorship even as criticism of government could survive.',
    limit:
      'The experiment concerns speech in a specific state censorship system. It cannot establish how independent owners would behave without that system.',
    notes: ['free-speech', 'public-square'],
  },
  {
    id: 'tonga-ballot',
    title: 'Who gains from the chance to migrate?',
    kind: 'Paper',
    author: 'David McKenzie, John Gibson and Steven Stillman',
    year: '2010',
    url: 'https://ideas.repec.org/a/tpr/jeurec/v8y2010i4p913-945.html',
    locator:
      'How Important Is Selection? Experimental vs. Non-Experimental Measures of the Income Gains from Migration. Journal of the European Economic Association 8(4), pp. 913–945. Journal abstract on RePEc describes the Tongan ballot and selection estimates.',
    finding:
      'A New Zealand immigration ballot let the authors compare successful and unsuccessful Tongan applicants while accounting for noncompliance. Several nonexperimental methods overstated estimated income gains by 20 to 82 percent.',
    limit:
      'The range concerns estimation bias. Neither the size of the gain for every potential migrant nor entitlement to use a private route follows from the lottery.',
    notes: ['immigration'],
  },
  {
    id: 'resume-callbacks',
    title: 'Hiring callbacks after a change of name',
    kind: 'Paper',
    author: 'Marianne Bertrand and Sendhil Mullainathan',
    year: '2004',
    url: 'https://www.aeaweb.org/articles?id=10.1257/0002828042002561',
    locator:
      'Are Emily and Greg More Employable Than Lakisha and Jamal? A Field Experiment on Labor Market Discrimination. American Economic Review 94(4), pp. 991–1013. Abstract and experiment on callbacks in Boston and Chicago.',
    finding:
      'The researchers sent fictitious résumés to employers in Boston and Chicago. Randomly assigned White-sounding names drew 50 percent more interview callbacks than African-American-sounding names.',
    limit:
      'Names can signal multiple attributes. The study measures callbacks in these markets, leaving subsequent offers, wages and the effect of new competitors open.',
    notes: ['discrimination'],
  },
  {
    id: 'expert-liability',
    title: 'When customers cannot check an expert’s work',
    kind: 'Paper',
    author: 'Uwe Dulleck, Rudolf Kerschbamer and Matthias Sutter',
    year: '2011',
    url: 'https://ideas.repec.org/a/aea/aecrev/v101y2011i2p526-55.html',
    locator:
      'The Economics of Credence Goods: An Experiment on the Role of Liability, Verifiability, Reputation, and Competition. American Economic Review 101(2), pp. 526–555. Abstract on RePEc reports the results of the liability and competition treatments.',
    finding:
      'Across experimental markets involving 936 participants, seller liability for adequate treatment mattered considerably for efficiency. Competition lowered prices and encouraged trade but failed to raise efficiency when inadequate treatment was permitted.',
    limit:
      'The experimental rules directly control which actions sellers can take. Real warranties require verification and collection, and a bad outcome alone cannot prove deception.',
    notes: ['fraud'],
  },
  {
    id: 'death-sentence-errors',
    title: 'Estimating exonerations among people sentenced to death',
    kind: 'Paper',
    author: 'Samuel R. Gross, Barbara O’Brien, Chen Hu and Edward H. Kennedy',
    year: '2014',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4034186/',
    locator:
      'Rate of false conviction of criminal defendants who are sentenced to death. PNAS 111(20), pp. 7230–7235. See Fig. 2 and discussion of exoneration as a measure of false conviction.',
    finding:
      'Using survival analysis, the authors estimated that at least 4.1 percent of US defendants sentenced to death in the study would have been exonerated if kept under sentence of death indefinitely. Scrutiny often falls after a sentence changes.',
    limit:
      'Exoneration is a proxy for innocence. This conditional estimate cannot serve as the observed share of wrongful executions or predict error in hypothetical private courts.',
    notes: ['punishment', 'restitution'],
  },
  {
    id: 'portugal-possession',
    title: 'What changed after Portuguese decriminalization?',
    kind: 'Paper',
    author: 'Caitlin Elizabeth Hughes and Alex Stevens',
    year: '2010',
    url: 'https://kar.kent.ac.uk/29910/',
    locator:
      'What Can We Learn from the Portuguese Decriminalization of Illicit Drugs?. British Journal of Criminology 50(6), pp. 999–1022, doi 10.1093/bjc/azq038. Abstract and publisher PDF at the University of Kent.',
    finding:
      'Comparing trends with Spain and Italy and reviewing evaluations and stakeholder interviews, the authors found little support for predictions of large increases in drug use after the 2001 change.',
    limit:
      'Concurrent health policies and enforcement changes complicate attribution. The reform concerned personal use and possession. Commercial supply remained illegal.',
    notes: ['drug-prohibition'],
  },
  {
    id: 'handgun-cohort',
    title: 'Handgun acquisition and suicide in California',
    kind: 'Paper',
    author: 'David M. Studdert and colleagues',
    year: '2020',
    url: 'https://med.stanford.edu/news/all-news/2020/06/handgun-ownership-associated-with-much-higher-suicide-risk.html',
    locator:
      'Handgun Ownership and Suicide in California. New England Journal of Medicine 382, pp. 2220–2229, doi 10.1056/NEJMsa1916744. Link to Stanford Medicine’s June 3 report on the study, including comparisons across methods.',
    finding:
      'In a cohort of 26.3 million adults, handgun owners experienced higher suicide rates overall and by firearm. Suicide rates by other methods were not elevated among owners. This bears on predictions that another means will always be substituted.',
    limit:
      'Ownership was self-selected. The comparison cannot identify the effect of a specific restriction or estimate the defensive value of a firearm.',
    notes: ['guns', 'drug-prohibition'],
  },
  {
    id: 'draft-earnings',
    title: 'Vietnam-era draft exposure and later earnings',
    kind: 'Paper',
    author: 'Joshua D. Angrist',
    year: '1990',
    url: 'https://ideas.repec.org/a/aea/aecrev/v80y1990i3p313-36.html',
    locator:
      'Lifetime Earnings and the Vietnam Era Draft Lottery: Evidence from Social Security Administrative Records. American Economic Review 80(3), pp. 313–336. Journal abstract on RePEc specifies the population and time period of the earnings estimate.',
    finding:
      'Random variation in draft risk supplied an instrument for military service. Angrist estimated that in the early 1980s white veterans earned roughly 15 percent less than comparable nonveterans.',
    limit:
      'The estimate concerns the effect of service for men whose service was sensitive to the lottery, under the identification assumptions. It cannot price every cost or benefit of a draft.',
    notes: ['conscription', 'defense'],
  },
  {
    id: 'peacekeeping-civilians',
    title: 'Peacekeeping deployments and violence against civilians',
    kind: 'Paper',
    author: 'Lisa Hultman, Jacob Kathman and Megan Shannon',
    year: '2013',
    url: 'https://ideas.repec.org/a/wly/amposc/v57y2013i4p875-891.html',
    locator:
      'United Nations Peacekeeping and Civilian Protection in Civil War. American Journal of Political Science 57(4), pp. 875–891. Journal abstract on RePEc describes personnel and civilian violence measures.',
    finding:
      'The authors matched monthly UN mission personnel data with violence against civilians in African conflicts in 1991–2008. More military and police personnel were associated with fewer civilians targeted with violence.',
    limit:
      'Missions respond to local conditions. The association cannot settle the effect of every deployment or justify participation in a particular war.',
    notes: ['civilian-immunity', 'defense'],
  },
  {
    id: 'size-of-nations',
    title: 'The cost of sharing a jurisdiction',
    kind: 'Paper',
    author: 'Alberto Alesina and Enrico Spolaore',
    year: '1997',
    url: 'https://ideas.repec.org/a/oup/qjecon/v112y1997i4p1027-1056..html',
    locator:
      'On the Number and Size of Nations. Quarterly Journal of Economics 112(4), pp. 1027–1056. Theoretical tradeoff and comparative statics summarized on RePEc.',
    finding:
      'In this model, economies of scale favor larger jurisdictions while diverse preferences make common policy costly. Greater economic integration can sustain a larger number of countries.',
    limit:
      'This is a comparative result under model assumptions. It confers no authority to seize land or compel a minority to join a new state.',
    notes: ['secession'],
  },
  {
    id: 'mill-liberty',
    title: 'Mill on the limits of selling future freedom',
    kind: 'Historical document',
    author: 'John Stuart Mill',
    year: '1859',
    url: 'https://www.gutenberg.org/files/34901/34901-h/34901-h.htm',
    locator:
      'On Liberty. Chapter V, Applications, paragraph discussing a contract to sell oneself into slavery. Text at Project Gutenberg.',
    finding:
      'Mill argues that enforcing a sale into slavery would defeat the continuing freedom that supplies the reason to respect voluntary decisions. He separates this case from ordinary obligations.',
    limit:
      'A moral argument for exit does not specify when an advance must be repaid or how to protect someone who relied on promised service.',
    notes: ['voluntary-slavery', 'conscription'],
  },
  {
    id: 'octopus-pain',
    title: 'Evidence of the felt component of pain in octopuses',
    kind: 'Paper',
    author: 'Robyn J. Crook',
    year: '2021',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7941037/',
    locator:
      'Behavioral and neurophysiological evidence suggests affective pain experience in octopus. iScience 24(3), 102229. Summary and Figs. 1–2 on conditioned avoidance and preference for relief.',
    finding:
      'Octopuses avoided a context associated with pain and preferred a place associated with relief. Animals without prior pain showed no such preference for the relief context. The pattern supports an affective component beyond a withdrawal reflex.',
    limit:
      'Behavior supplies indirect evidence of another creature’s experience. A claim to legal protection still requires a moral premise connecting experience to duties.',
    notes: ['animal-rights', 'natural-law'],
  },
  {
    id: 'paretian-liberal',
    title: 'A conflict between personal decisions and unanimity',
    kind: 'Paper',
    author: 'Amartya Sen',
    year: '1970',
    url: 'https://ideas.repec.org/a/ucp/jpolec/v78y1970i1p152-57.html',
    locator:
      'The Impossibility of a Paretian Liberal. Journal of Political Economy 78(1), pp. 152–157. RePEc bibliographic record. See the worked example in the linked reading.',
    finding:
      'Sen shows that with unrestricted preferences and at least three alternatives, giving two individuals decisive power over even one pair of alternatives each can conflict with unanimity and a consistent social ranking.',
    limit:
      'The theorem models rights as decisiveness over comparisons. A legal system can instead assign control over actions and decline to rank every social outcome. The result cannot decide which rights are transferable.',
    notes: ['utility', 'natural-law', 'voluntary-slavery'],
  },
]
