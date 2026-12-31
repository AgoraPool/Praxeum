import type { Article } from './types'

export const ethics: Article[] = [
  {
    id: 'taxation',
    title: 'Is taxation theft?',
    summary:
      'A carpenter’s paycheck raises two questions about rightful earnings and the costs of cooperation.',
    topic: 'Ethics',
    level: 'Intermediate',
    kind: 'Argument',
    tags: ['Taxation', 'Rothbard', 'Property rights', 'Fair play', 'Public goods'],
    answer:
      'Rothbard calls taxation robbery because he believes the state forcibly takes money to which it has no rightful claim. The disputed step is deciding who is entitled to the money in the first place.',
    sections: [
      {
        heading: 'Who has a claim to the last $100?',
        paragraphs: [
          'A carpenter named June earns $1,000 for a week of work. Suppose her income tax bill for that work is $100. If a stranger demanded $100 on the way home and threatened to take her tools if she refused, few people would hesitate to call it robbery. What changes when a public official collects the money?',
          'One answer concerns the law. In the United States the Sixteenth Amendment authorizes Congress to tax incomes without apportioning the charge among the states. Federal law imposes a tax on taxable income. An official collecting a valid tax through lawful procedures acts under that authority. Calling the collection theft in a moral argument makes a claim about whether the law itself is just. The numbers here are illustrative. [1] [2]',
        ],
      },
      {
        heading: 'The strongest case for Rothbard',
        paragraphs: [
          'For Murray Rothbard, June and her employer can acquire property and trade it voluntarily. If the employer rightfully owned the money and agreed to pay June $1,000, she has a claim to the full amount. A third party needs a justification to interfere. Rothbard asks what happens if June refuses to pay. The threat of compulsory collection remains even if she dislikes the service or voted against the officials providing it. [3]',
          'Now suppose June already owed a supplier $100. Collecting an established debt over her objection would raise questions about proper enforcement, yet her refusal alone would hardly erase the debt. The comparison shows how much depends on Rothbard’s other premise. The state must lack a rightful prior claim to the money for his analogy to work.',
        ],
      },
      {
        heading: 'Where did the wage come from?',
        paragraphs: [
          'Liam Murphy and Thomas Nagel argue that rules about contracts, ownership and taxation jointly shape what people earn and keep. June’s employer relies on courts to collect invoices and on rules governing liability if a job goes wrong. Change those institutions and the employer might offer a different wage. The figure on the pay slip before deductions needs a moral defense before it can serve as the measure of what June is owed. [4]',
          'A libertarian can grant that institutions affect wages while asking what makes those institutions fair. A government could design rules that always favor its friends. Dependence on a legal system gives us a reason to evaluate the system as a whole. It gives us little reason to approve every charge within it. Christian Barry explains why entitlement rules still need an independent justification. [5]',
        ],
      },
      {
        heading: 'Can cooperation create a debt?',
        paragraphs: [
          'Imagine a flood barrier that keeps every workshop in June’s district dry. Neighbors have paid their shares for years. If June benefits and deliberately leaves them the bill, they have a powerful complaint about fairness. John Locke argues that people enjoying protection should contribute proportionately to its cost, with taxation authorized by the majority or its representatives. [6]',
          'Robert Nozick tests this reasoning with neighbors who organize broadcasts and expect every resident to take a turn. Does occasionally enjoying their music make you owe them a day of work? Defenders of fair play can answer that protection from flooding is essential, that its costs are reasonable and that the burdens are shared fairly. Each condition needs evidence. [7]',
          'Even if June owes something toward the barrier, three questions remain. Why $100? Who may collect it by force? Would the same argument cover an unrelated subsidy? A convincing defense of one levy can leave another entirely open to Rothbard’s objection.',
        ],
      },
    ],
    sources: [
      {
        author: 'United States Constitution',
        title: 'Sixteenth Amendment',
        year: '1913',
        url: 'https://www.law.cornell.edu/constitution/amendmentxvi',
        note: 'Congressional power to tax incomes without apportionment among the states.',
      },
      {
        author: 'U.S. Congress',
        title: '26 U.S.C. § 1',
        year: '1954, as amended',
        url: 'https://www.law.cornell.edu/uscode/text/26/1',
        note: 'The statutory imposition of individual income tax on taxable income.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'For a New Liberty',
        year: '1973',
        url: 'https://mises.org/online-book/new-liberty-libertarian-manifesto/chapter-3-state/state-aggressor',
        note: 'Chapter 3, “The State as Aggressor,” develops the analogy with robbery.',
      },
      {
        author: 'Liam Murphy and Thomas Nagel',
        title: 'The Myth of Ownership: Taxes and Justice',
        year: '2002',
        url: 'https://books.google.com/books?vid=ISBN9780195176568',
        note: 'Chapters 1 and 4 explain why the authors evaluate taxes within the overall system of property rights.',
      },
      {
        author: 'Christian Barry',
        title: 'Redistribution',
        year: '2018',
        url: 'https://plato.stanford.edu/entries/redistribution/',
        note: 'Stanford Encyclopedia of Philosophy, § 2.2 examines the moral status of pretax income.',
      },
      {
        author: 'John Locke',
        title: 'Second Treatise of Government',
        year: '1690',
        url: 'https://www.gutenberg.org/files/7370/7370-h/7370-h.htm',
        note: 'Chapter XI, § 140 connects protection, proportional contributions and majority consent.',
      },
      {
        author: 'Richard Dagger and David Lefkowitz',
        title: 'Political Obligation',
        year: '2021',
        url: 'https://plato.stanford.edu/entries/political-obligation/',
        note: 'Stanford Encyclopedia of Philosophy, § 4.2 covers Hart, Nozick’s broadcast example and Klosko’s reply.',
      },
    ],
    related: ['ownership', 'consent', 'public-goods'],
  },
  {
    id: 'consent',
    title: 'Does staying mean you consent to be governed?',
    summary:
      'Locke, Hume and Spooner disagree about what residence and voting can tell us about consent.',
    topic: 'Ethics',
    level: 'Advanced',
    kind: 'Critique',
    tags: ['Tacit consent', 'Political authority', 'Locke', 'Hume', 'Spooner', 'Natural duty'],
    answer:
      'Conduct can communicate agreement when people understand the terms and can reasonably refuse. Ordinary residence rarely shows agreement to the full authority of a state. Other arguments for political obligation remain available.',
    sections: [
      {
        heading: 'An agreement without words',
        paragraphs: [
          'A ferry displays its fare at the entrance. Leila reads the sign, lets a free shuttle leave and boards the ferry. She says nothing. The operator has good reason to expect payment. Now imagine a notice on the boat announcing that anyone who boards also grants the operator authority to decide where they may work for the next decade.',
          'The second notice exposes an assumption in the first. Even a clear signal needs a defensible account of what the operator can offer and what a passenger can reasonably be taken to accept. When a government claims that staying in a territory signals consent, the scope of its authority is precisely what needs explaining.',
        ],
      },
      {
        heading: 'Locke’s distinction between visitors and members',
        paragraphs: [
          'John Locke gives tacit consent considerable reach. Owning land, renting a room for a week or traveling on a highway can oblige someone to obey local laws while enjoying that use. He thinks a person who joins a political community places their land under its jurisdiction. A later buyer takes the land subject to that condition. [1]',
          'Locke also draws a limit. Someone who has given only tacit consent can relinquish the property and leave. Even a lifetime of peaceful residence falls short of the express commitment that makes a person a full member of the political community. His account therefore needs a justification for the initial jurisdiction over the land and an explanation of how far each later act binds the user. [1]',
        ],
      },
      {
        heading: 'What would refusal cost?',
        paragraphs: [
          'David Hume asks us to picture a passenger carried aboard a ship while asleep. Remaining aboard when the alternative is drowning tells us little about allegiance to the captain. A worker who has barely enough to live on, knows no other language and lacks the means to emigrate faces a related constraint. [2]',
          'Suppose Leila cares for a parent who cannot travel. Staying could express support for the government or a determination to keep caring for her family despite profound opposition to it. The same conduct fits both explanations. Cheaper exit would weaken Hume’s objection, though Leila would still need to understand that staying counts as assent and have some reasonable way to register refusal.',
        ],
      },
      {
        heading: 'Does casting a ballot settle it?',
        paragraphs: [
          'Lysander Spooner points out that a voter can act defensively. Leila might vote against a candidate who plans to close her local clinic while rejecting the officeholder’s authority to make that decision. Her ballot records a preference among the available choices. Inferring an undertaking to accept every future decision requires further evidence. [3]',
          'An express oath gives stronger evidence about what someone actually undertook. U.S. naturalization law generally requires an oath with specified commitments, subject to statutory exceptions. Its wording gives us something to interpret. The legal requirements for citizenship and the moral force of a promise are separate questions, particularly when access to essential rights depends on making it. [4]',
        ],
      },
      {
        heading: 'A justification that can survive refusal',
        paragraphs: [
          'John Rawls argues that people have a natural duty to support and comply with just institutions that apply to them. A fair court protecting Leila’s parent from eviction might deserve support even from someone who never promised obedience. This shifts attention to the justice of the institution and the people whose security depends on it. [5]',
          'A remaining difficulty is explaining why a general duty to sustain justice binds Leila to this particular state. If two jurisdictions claim the same town, the value of fair courts alone cannot identify the rightful one. Nor does a justification for enforcing a particular judgment automatically establish a general duty to obey every directive. [6] [7]',
          'The failure of a consent argument leaves room to defend a court, criticize a law or challenge a jurisdiction on independent grounds. It also gives political authorities a reason to specify which power they are defending and what would justify exercising it over someone who expressly objects.',
        ],
      },
    ],
    sources: [
      {
        author: 'John Locke',
        title: 'Second Treatise of Government',
        year: '1690',
        url: 'https://www.gutenberg.org/files/7370/7370-h/7370-h.htm',
        note: 'Chapter VIII, §§ 119–122 distinguishes temporary submission, land use and express membership.',
      },
      {
        author: 'David Hume',
        title: 'Of the Original Contract',
        year: '1748',
        url: 'https://www.econlib.org/library/LFBooks/Hume/hmMPL.html?chapter_num=40',
        note: 'Essays, Moral, Political, and Literary, part II, essay XII. The examples of the worker and the ship.',
      },
      {
        author: 'Lysander Spooner',
        title: 'No Treason, No. VI. The Constitution of No Authority',
        year: '1870',
        url: 'https://www.gutenberg.org/files/36145/36145-h/36145-h.htm',
        note: 'Section II, especially point 3, considers voting as a defensive act.',
      },
      {
        author: 'U.S. Congress',
        title: '8 U.S.C. § 1448',
        year: '1952, as amended',
        url: 'https://www.law.cornell.edu/uscode/text/8/1448',
        note: 'Subsection (a) sets out the oath of allegiance, modifications and waivers.',
      },
      {
        author: 'John Rawls',
        title: 'A Theory of Justice',
        year: '1999 revised edition',
        url: 'https://books.google.com/books/about/A_Theory_of_Justice.html?id=kvpby7HtAe0C',
        note: 'Sections 19 and 51 develop the natural duty of justice. The link opens a later digital edition.',
      },
      {
        author: 'Richard Dagger and David Lefkowitz',
        title: 'Political Obligation',
        year: '2021',
        url: 'https://plato.stanford.edu/entries/political-obligation/',
        note: 'Sections 4.1 and 4.4 examine consent, natural duties and the problem of identifying a particular authority.',
      },
      {
        author: 'Fabienne Peter',
        title: 'Political Legitimacy',
        year: '2023',
        url: 'https://plato.stanford.edu/entries/legitimacy/',
        note: 'Stanford Encyclopedia of Philosophy. The opening discussion separates justified coercion, authority and duties to obey.',
      },
    ],
    related: ['taxation', 'ancap', 'nap'],
  },
]
