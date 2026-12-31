import type { Article } from './types'

export const rights: Article[] = [
  {
    id: 'ip',
    title: 'Can you own an invention?',
    summary: 'A new pump tests the case for patents, copyright and voluntary limits on copying.',
    topic: 'Law',
    level: 'Advanced',
    kind: 'Critique',
    tags: ['Intellectual property', 'IP', 'Kinsella', 'Rothbard', 'Patents', 'Copyright'],
    answer:
      'An inventor can own a prototype. A right to stop strangers from making their own copies needs a separate justification. Libertarians disagree about whether consent, creative labor or the incentive to invent can supply it.',
    sections: [
      {
        heading: 'One pump, three possible disputes',
        paragraphs: [
          'Asha spends a year developing a water pump. She owns the prototype and writes an illustrated repair manual. Ben buys a pump and scans her manual to sell online. Chen, working in another city, builds the same mechanism from scratch. Which of them needs Asha’s permission?',
          'Start with the case they both avoided. If Ben took the prototype, Asha would lose control of a particular machine. When he scans the manual, she keeps every page. She might lose customers. These are different kinds of loss, and a theory of property has to explain which ones give her a right to stop him.',
        ],
      },
      {
        heading: 'Why scarcity matters to Kinsella',
        paragraphs: [
          'Stephan Kinsella starts with rival uses. Two people cannot simultaneously install the same pump in separate wells. Rules assigning control over that pump can settle a physical conflict. Both people can use the same design in different workshops. Economists call that feature of information nonrivalry. It can coexist with very high costs of discovery. [1]',
          'On Kinsella’s account, a patent gives Asha a new say over what Chen may do with metal and tools Chen already owns. If prior ownership gives Chen the liberty to arrange those materials freely, subject to respecting other people’s physical boundaries, the patent cuts into that liberty. [1]',
          'The word “if” matters. A defender of intellectual property can argue that creators deserve some control over the uses of their work, including uses that leave the original intact. Nonrivalry alone cannot settle which liberties ownership should include. The defender still owes an account of why creative effort imposes duties on strangers, how far the duties extend and when they expire. Chen’s independent work makes that burden especially clear. [2]',
        ],
      },
      {
        heading: 'How far can a promise travel?',
        paragraphs: [
          'Murray Rothbard opposes patents that bind independent inventors. He defends a form of copyright through conditional sale. Suppose Ben expressly accepts a lower price for the manual in exchange for agreeing to forgo commercial reproduction. Rothbard thinks Asha can retain that right when transferring the copy. He extends the restriction to later buyers who can acquire only what the first buyer received. [3]',
          'Kinsella presses a harder case. Imagine someone who hears the instructions read aloud, never handles the manual and agrees to nothing. Even if Asha retained some rights in the paper, what gives her authority over the listener’s materials? A promise can explain a claim against Ben while leaving this question open. A person who helped steal the manuscript or knowingly obtained a trade secret through misconduct would raise separate issues. [1]',
        ],
      },
      {
        heading: 'What U.S. law actually protects',
        paragraphs: [
          'Copyright generally arises automatically when an author fixes sufficiently original expression in a tangible medium. The manual’s prose and illustrations can qualify. The pumping method itself falls outside copyright. Ben’s commercial reproduction of the whole manual could infringe even if he never accepted a contract. Exceptions such as fair use depend on the circumstances. An independently written explanation of the same method can be lawful. [4]',
          'Now assume Asha holds an enforceable U.S. utility patent with a valid claim covering Chen’s pump. Making it in the United States without authorization during the patent term can directly infringe even if Chen never saw Asha’s work. A narrow defense exists for certain qualifying prior commercial uses. Independent invention alone supplies no general defense. The wording of the patent claims matters far more than a visual resemblance. [5] [6]',
        ],
      },
      {
        heading: 'The strongest economic objection',
        paragraphs: [
          'Ludwig von Mises points to the gap between the cost of experimentation and the ease of using a successful result. Inventors may earn an early lead, yet much of the benefit can flow to others. If investors expect too little return, a valuable project may never begin. Mises identifies the problem and leaves the institutional verdict open. [7]',
          'Suppose testing costs $60,000. After production costs, expected receipts are $40,000 with immediate imitation and $80,000 with temporary exclusivity. In this simplified example the rule changes whether Asha expects to recover her investment. If advance orders already guarantee $70,000 after production costs, that particular argument for exclusivity disappears.',
          'A utilitarian assessment asks how often protection actually changes development decisions. It must also count buyers priced out of the market, licensing and litigation costs, benefits from disclosure, and later inventions helped or hindered by the rule. Petra Moser’s historical survey explains why comparisons across industries and evidence about innovations outside patent records matter. A count of patents alone misses both. [8]',
          'Even good evidence of a net benefit would leave Kinsella’s objection about Chen’s liberty intact for someone who treats prior rights as binding constraints. The disagreement turns on both an empirical question about incentives and a moral question about whose consent is required.',
        ],
      },
    ],
    sources: [
      {
        author: 'N. Stephan Kinsella',
        title: 'Against Intellectual Property',
        year: '2001',
        url: 'https://mises.org/journal-libertarian-studies/against-intellectual-property',
        note: 'Journal of Libertarian Studies 15(2), pp. 19–26 on scarcity and 33–42 on contracts and third parties.',
      },
      {
        author: 'Adam Moore and Ken Himma',
        title: 'Intellectual Property',
        year: '2022',
        url: 'https://plato.stanford.edu/entries/intellectual-property/',
        note: 'Stanford Encyclopedia of Philosophy, §§ 3.2–3.3 and 4.2 on incentives, labor and nonrivalry.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'Man, Economy, and State',
        year: '1962',
        url: 'https://mises.org/online-book/man-economy-and-state-power-and-market/10-monopoly-and-competition/7-patents-and-copyrights',
        note: 'Chapter 10, § 7 presents the conditional sale argument and the independent inventor case.',
      },
      {
        author: 'U.S. Copyright Office',
        title: 'What Is Copyright?',
        year: 'Undated',
        url: 'https://www.copyright.gov/what-is-copyright/',
        note: 'Official overview of fixation, originality, protected expression, exclusive rights and exceptions.',
      },
      {
        author: 'U.S. Congress',
        title: '35 U.S.C. § 271',
        year: '1952, as amended',
        url: 'https://www.law.cornell.edu/uscode/text/35/271',
        note: 'Subsection (a) lists the acts that constitute direct patent infringement.',
      },
      {
        author: 'U.S. Congress',
        title: '35 U.S.C. § 273',
        year: '2011 revision',
        url: 'https://www.law.cornell.edu/uscode/text/35/273',
        note: 'Conditions and limits of the defense based on prior commercial use.',
      },
      {
        author: 'Ludwig von Mises',
        title: 'Human Action',
        year: '1949',
        url: 'https://mises.org/online-book/human-action/chapter-xxiii-data-market/6-limits-property-rights-and-problems-external-costs-and-external-economies',
        note: 'Chapter XXIII, § 6 examines benefits that inventors and authors cannot capture.',
      },
      {
        author: 'Petra Moser',
        title: 'Patents and Innovation: Evidence from Economic History',
        year: '2013',
        url: 'https://www.aeaweb.org/articles?id=10.1257/jep.27.1.23',
        note: 'Journal of Economic Perspectives 27(1), pp. 23–44. Historical evidence on innovation and diffusion.',
      },
    ],
    related: ['ownership', 'nap'],
  },
  {
    id: 'nap',
    title: 'What counts as aggression?',
    summary: 'A borrowed bicycle shows why the nonaggression principle depends on who has which rights.',
    topic: 'Ethics',
    level: 'Beginner',
    kind: 'Explainer',
    tags: ['Non-aggression principle', 'NAP', 'Rothbard', 'Consent', 'Self-defense'],
    answer:
      'The nonaggression principle says that nobody may initiate physical force or threats against another person or their rightful property. Applying it means finding out who has permission to do what.',
    sections: [
      {
        heading: 'Start with a bicycle',
        paragraphs: [
          'You lend a friend your bicycle until Saturday. On Friday, you see her unlock it outside a café and ride away. Has she taken your property? She has physically moved something you own. She also has your permission. Now imagine a stranger cutting the lock and riding away. The bike moves in both stories. Consent changes the answer.',
          'Murray Rothbard calls his rule the nonaggression axiom. Many readers know it as the nonaggression principle, or NAP. It applies to individuals, groups and governments alike. Calling a threat official gives it no special moral force in this view. The rule is a claim about how people ought to act. A study of prices or trade could never establish it by itself. [1]',
        ],
      },
      {
        heading: 'Who started it?',
        paragraphs: [
          'Imagine a stranger blocking your path and threatening to hurt you unless you hand over the keys. You push past to escape. Your hands made the first physical contact, yet the stranger issued the threat. Rothbard’s definition includes threats, so the order of physical contact alone can mislead. [1]',
          'That helps explain why a supporter can accept self-defense. It still leaves limits to work out. Getting away from a threat and seeking revenge a week later raise different questions. How much force was needed? Had the threat ended? Could someone else be harmed? The short rule supplies no precise scale for judging a response.',
        ],
      },
      {
        heading: 'The missing piece is ownership',
        paragraphs: [
          'Suppose the bike was stolen last year and sold to you in good faith. Its original owner spots it at the café and wants it back. You both have a reason to think you can take it. Repeating the instruction to respect property cannot tell either of you whose claim is stronger.',
          'Philosopher Matt Zwolinski argues that this makes the NAP depend on an earlier account of property. A supporter can accept that point. The principle can still guide conduct once people establish who owns the bike, how a valid sale works and what evidence counts. It cannot do all that work by itself. [2]',
        ],
      },
      {
        heading: 'Try a harder case',
        paragraphs: [
          'Smoke from a neighbor’s stove drifts into your room. Is every particle a violation? Zwolinski asks how a strict rule can handle everyday pollution and risk. In his own discussion, Rothbard distinguishes visible pollution and noxious odors from imperceptible emissions. For the latter, he requires proof of actual harm. He also asks whether an earlier user had already acquired a limited right to emit and whether the source can be proved. [2] [3]',
          'Imagine ten nearby stoves. You know the smoke makes you ill, but you cannot trace it to one house. A demanding proof rule protects neighbors from mistaken accusations. It can also leave you without a remedy. Naming that tradeoff helps explain why people who all oppose aggression can disagree about a fair outcome.',
        ],
      },
    ],
    sources: [
      {
        author: 'Murray N. Rothbard',
        title: 'For a New Liberty',
        year: '1973',
        url: 'https://mises.org/online-book/new-liberty-libertarian-manifesto/chapter-2-property-and-exchange/nonaggression-axiom',
        note: 'Chapter 2, “The Nonaggression Axiom,” gives the definition and applies it to political action.',
      },
      {
        author: 'Matt Zwolinski',
        title: 'Six Reasons Libertarians Should Reject the Non-Aggression Principle',
        year: '2013',
        url: 'https://www.libertarianism.org/blog/six-reasons-libertarians-should-reject-non-aggression-principle',
        note: 'Objections about pollution, the imposition of risk and the need for a prior theory of property.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'Law, Property Rights, and Air Pollution',
        year: '1982',
        url: 'https://mises.org/articles-interest/law-property-rights-and-air-pollution',
        note: 'Cato Journal 2(1), pp. 55–99. The closing discussion explains prior use, evidence and causation.',
      },
    ],
    related: ['ownership', 'argumentation'],
  },
  {
    id: 'ownership',
    title: 'Does owning your labor give you the land?',
    summary: 'A spring on an island separates control of your body from a claim to natural resources.',
    topic: 'Philosophy',
    level: 'Intermediate',
    kind: 'Argument',
    tags: ['Self-ownership', 'Appropriation', 'Locke', 'Homesteading', 'Rothbard'],
    answer:
      'Self-ownership gives you authority over your body. To claim an external resource, you also need a rule explaining how someone can acquire it and what limits protect other people.',
    sections: [
      {
        heading: 'A spring, a pump and a fence',
        paragraphs: [
          'Nora arrives on an island with a single freshwater spring. Assume nobody has previously claimed or used it. She carries in a pump she owns, installs it and builds a fence around the spring. Eli arrives a month later. He wants to draw a bucket of water without touching the pump.',
          'Separate three claims. Nora can refuse to work the pump for Eli. She can refuse to lend him the equipment. She can also try to bar him from the spring itself. The first claim concerns control over her labor. The second relies on her existing title to a machine. The third would give her a power to exclude Eli from a natural resource that existed before either arrived.',
        ],
      },
      {
        heading: 'The case for first use',
        paragraphs: [
          'John Locke starts with a world held in common and a person entitled to their own labor. Gathering fallen acorns makes them available to eat. Requiring the consent of everyone on Earth before picking them up would defeat the purpose of having common resources in the first place. Locke argues that labor can make something private. He also asks how much a person can use before it spoils and whether enough of comparable quality remains for others. [1]',
          'Rothbard defends homesteading, the acquisition of previously unowned resources by putting them to use. He compares a pioneer clearing and cultivating soil with a sculptor transforming material. Giving priority to the first user protects ongoing projects from people who turn up later and claim the benefits. Under this approach the relevant history begins with actual use. An announcement that Nora owns the island tells us little about which parts she has used. [2]',
          'Consider why the spring is harder than the acorns. Nora has plainly improved access to water. The contested question is how much that improvement brings under her control. The footprint of the pump, a path for maintenance, the water in a tank and every future flow from the spring are four different boundaries.',
        ],
      },
      {
        heading: 'Two ways to share the same starting point',
        paragraphs: [
          'Suppose Nora and Eli both accept that nobody can compel Nora to work. A strong first-use view can still give Nora exclusive control of the spring if her use qualifies as appropriation of that whole resource. Eli might then bargain for access. The difficult part for this view is explaining why the scope and duration of her claim extend that far.',
          'An equal-share libertarian can also defend Nora’s control of her work while holding that everyone has an equal claim to the value of natural resources. On one version, Nora can acquire exclusive use if she compensates those deprived of their shares. Peter Vallentyne distinguishes this view from both unrestricted appropriation and a requirement that every person consent in advance. [3]',
          'Imagine that the annual rental value of the unimproved spring is $200 and the pump raises the combined rental value to $500. In a two-person illustration with equal shares, Eli’s claim on the natural value would be $100. Nora keeps the return on the improvement. The arithmetic is easy. Estimating what the spring would rent for without the pump, especially when it is the only water source, is a serious practical problem.',
        ],
      },
      {
        heading: 'Change one fact',
        paragraphs: [
          'Give Eli access to a second, equally convenient spring. Locke’s concern about leaving enough for others now looks easier to satisfy. Nora’s authority over her body has stayed exactly the same. The change in judgment comes from the alternatives available to Eli.',
          'Finally, imagine that a fishing community has drawn water there every dry season for generations. An apparently empty spring may already carry claims of access or common ownership. Before applying any first-use rule, the history of the place needs checking. A principle for acquiring an unowned resource cannot settle a dispute about an existing title.',
        ],
      },
    ],
    sources: [
      {
        author: 'John Locke',
        title: 'Second Treatise of Government',
        year: '1690',
        url: 'https://www.gutenberg.org/files/7370/7370-h/7370-h.htm',
        note: 'Chapter V, §§ 27–33 on labor, gathering acorns, spoilage and what remains for others.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'For a New Liberty',
        year: '1973',
        url: 'https://mises.org/online-book/new-liberty-libertarian-manifesto/chapter-2-property-and-exchange/property-rights',
        note: 'Chapter 2, “Property Rights,” develops self-ownership and the homesteading argument.',
      },
      {
        author: 'Peter Vallentyne',
        title: 'Libertarianism',
        year: '2014 edition',
        url: 'https://plato.stanford.edu/archives/sum2014/entries/libertarianism/',
        note: 'Stanford Encyclopedia of Philosophy. The archived entry compares competing limits on appropriation.',
      },
    ],
    related: ['nap', 'ip', 'argumentation'],
  },
  {
    id: 'argumentation',
    title: 'Does debate presuppose private property?',
    summary:
      'Hoppe’s argumentation ethics faces two tests about bodily control and the rights of first users.',
    topic: 'Philosophy',
    level: 'Academic',
    kind: 'Critique',
    tags: ['Argumentation ethics', 'Hoppe', 'Self-ownership', 'Murphy', 'Callahan'],
    answer:
      'Debate requires people to exercise some control and hear one another’s reasons. Hoppe argues that this commits them to private property. Critics challenge the steps from control to a right, and from limited rights to a universal theory of ownership.',
    sections: [
      {
        heading: 'What would defeat an argument before it begins?',
        paragraphs: [
          'Imagine a speaker who offers a careful argument for the claim that nobody can offer an argument. The act of making the case supplies a counterexample to its content. This is a performative contradiction. The words alone might form a consistent sentence. Uttering them in a particular way defeats the claim.',
          'Hans-Hermann Hoppe proposes a test of this kind for political ethics. Anyone who offers a norm as justified must be able to defend it in argument. If defending it requires recognizing a right that the norm denies, its advocate undermines the proposed justification in the very act of giving it. Hoppe’s ambitious conclusion is that only a libertarian private-property ethic can pass this test. [1]',
          'This is a thesis about what a person can consistently justify. The observation that people sometimes argue for policies they later violate misses its target. A hypocrite can fail to live by a perfectly coherent principle. Hoppe claims a deeper incompatibility between the proposed principle and the practice of offering reasons for it.',
        ],
      },
      {
        heading: 'Reconstructing the argument',
        paragraphs: [
          'First, argument takes physical action. Each participant directs a body, whether using speech, writing or an assistive device. Second, Hoppe maintains that a genuine exchange of reasons involves reciprocal recognition of each person’s exclusive authority to direct that body. A blow can compel silence. It cannot supply the other person’s judgment that a conclusion follows. [1]',
          'Third, a person must also use external resources to survive long enough to debate. Hoppe argues that if every future claimant had to consent before anyone could use a resource, nobody could begin. He gives priority to the first person who establishes an observable connection by using a previously unowned thing. A later declaration alone cannot displace that connection. [1]',
          'The proposed conclusion combines several claims. A participant has physical control, has a right to exercise it, has that right beyond this discussion, and can acquire external property by first use. Assessing each transition separately helps locate the actual disagreements.',
        ],
      },
      {
        heading: 'Can a necessary use establish a title?',
        paragraphs: [
          'Robert Murphy and Gene Callahan challenge the inference from necessary use to ownership. Imagine two people debating who owns a microphone borrowed for the evening. Each can exercise exclusive control in turn. Both may have permission to speak and a claim against interference during their allotted time. Neither thereby acquires the power to sell the microphone. [2]',
          'The example uses a distinction associated with the jurist Wesley Hohfeld. A liberty to speak means that the speaker has no duty to remain silent. A claim against interruption means someone else owes a duty. A power to transfer title changes someone’s rights. A reason establishing one of these positions need not establish the others. [3]',
          'A serious reply is that the body has a special role. Even borrowing the microphone requires an agent capable of accepting the loan. In his reply to Loren Lomasky, Hoppe argues that a presupposition of every meaningful challenge already enjoys ultimate justification. A critic must therefore say which presupposition is indispensable. Is it an ability to direct oneself, a reciprocal duty during discourse, or the whole set of rights that self-ownership entails? The microphone shows why this distinction matters, while leaving the special status of bodies open. [4]',
        ],
      },
      {
        heading: 'How far does the norm reach?',
        paragraphs: [
          'Murphy and Callahan ask whether a person can peacefully argue for conscription during an invasion. Granting others the authority to answer here and now seems compatible with proposing a duty to serve later. Showing that the draft would be unjust on independent moral grounds would still leave the specific charge of performative contradiction to establish. [2]',
          'Their cinema example sharpens the point. Patrons can debate and endorse a rule of silence during a screening. Enforcing the rule during the film could prevent an immediate debate about it. That fact alone hardly defeats its justification. A universally valid rule can contain conditions specifying when it applies. Hoppe’s defender needs a reason why the relevant protection of agency holds across contexts. [2]',
        ],
      },
      {
        heading: 'A competing rule for external resources',
        paragraphs: [
          'Consider a rule allowing anyone to cultivate unused land immediately while owing others a share of the unimproved site value. The farmer needs no permission from future generations. An equal-share libertarian might defend this arrangement while granting every participant bodily autonomy and secure use of tools. [5]',
          'This example challenges the choice between unrestricted first appropriation and an impossible demand for unanimous prior consent. A defender of Hoppe can object that collecting the payment would interfere with property the farmer already owns. That answer turns on exactly how much title first use establishes. To avoid assuming the conclusion, the defender must explain why a user who accepts the payment rule contradicts a necessary condition of offering reasons.',
          'A narrower result remains compelling. Someone who sincerely invites another person to judge an argument has a reason to respect that person’s independent judgment. Deriving an enduring right over every resource used in making that judgment requires further premises about scope, duration and acquisition. Those are the premises a formal reconstruction would need to make explicit.',
        ],
      },
    ],
    sources: [
      {
        author: 'Hans-Hermann Hoppe',
        title: 'On the Ultimate Justification of the Ethics of Private Property',
        year: '2006 edition',
        url: 'https://mises.org/online-book/economics-and-ethics-private-property/13-ultimate-justification-ethics-private-property',
        note: 'The Economics and Ethics of Private Property, chapter 13. The case for bodily control and priority of first use.',
      },
      {
        author: 'Robert P. Murphy and Gene Callahan',
        title: 'Hans-Hermann Hoppe’s Argumentation Ethic: A Critique',
        year: '2006',
        url: 'https://mises.org/journal-libertarian-studies/hans-hermann-hoppes-argumentation-ethic-critique',
        note: 'Journal of Libertarian Studies 20(2), pp. 53–64. See pp. 56–60 on scope and pp. 60–62 on use and ownership.',
      },
      {
        author: 'Leif Wenar and Rowan Cruft',
        title: 'Rights',
        year: '2025',
        url: 'https://plato.stanford.edu/entries/rights/',
        note: 'Stanford Encyclopedia of Philosophy, § 2.1 distinguishes liberties, claims, powers and immunities.',
      },
      {
        author: 'Hans-Hermann Hoppe',
        title: 'Four Critical Replies',
        year: '2006 edition',
        url: 'https://mises.org/online-book/economics-and-ethics-private-property/appendix-four-critical-replies',
        note: 'Part III, “Intimidation by Argument,” answers Lomasky on the difference between control and a right.',
      },
      {
        author: 'Peter Vallentyne',
        title: 'Libertarianism',
        year: '2014 edition',
        url: 'https://plato.stanford.edu/archives/sum2014/entries/libertarianism/',
        note: 'The equal-share alternative motivates the land example. It is an independent test of Hoppe’s argument.',
      },
    ],
    related: ['ownership', 'nap', 'ip'],
  },
]
