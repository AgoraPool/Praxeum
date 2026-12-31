import type { Critique } from './types.ts'

export const boundaryNotes: Critique[] = [
  {
    id: 'exclusion',
    title: 'Can the first owners close off an entire coast?',
    prompt: 'I never agreed to your fence. How did walking to the sea become aggression?',
    kind: 'Logical',
    topic: 'Philosophy',
    level: 'Advanced',
    tags: [
      'Original appropriation',
      'Right to exclude',
      'Homesteading',
      'Enclosure',
      'First come first served',
      'Lockean proviso',
    ],
    claim:
      'A rule of [[ownership|first use]] lets a boatbuilder invest without asking every future arrival for permission. It gives the builder a good reason to keep people clear of a working winch. Permanent control over every crossing takes a further argument.',
    objection:
      'Four families build on the only four beaches. Each now claims the power to bar me from fishing even when crossing would interfere with nobody. How did their work give me that duty?',
    reply:
      'A defender can appeal to a rule that binds everyone equally. But a rule reserving harmless passage at low tide could also protect every yard. Both rules secure the builder’s labor. Only one closes the entire coast.',
    limit:
      'An exception for necessity needs a workable boundary too. Someone has to assess the danger of a crossing and cover the cost of making it safe.',
    test: 'Keep the yards and their output identical. Allow a marked path for one idle hour. Which right of the builder would this violate, apart from the disputed right to exclude?',
    next: [
      ['work-or-starve', 'What if the owners offer me a job instead?'],
      ['commons', 'What if my village already shared this landing?'],
      ['road-access', 'Can I claim a route across an existing property?'],
    ],
    readings: ['exclusion', 'ownership'],
    sourceNumbers: [1, 2, 3, 4],
  },
  {
    id: 'work-or-starve',
    title: 'Can I freely accept a job if refusal means hunger?',
    prompt: 'Work or starve sounds like a threat. Where’s the voluntary part?',
    kind: 'Ethical',
    topic: 'Ethics',
    level: 'Beginner',
    tags: [
      'Work or starve',
      'Economic coercion',
      'Wage slavery',
      'Voluntary exchange',
      'Karl Marx',
      'No other choice',
    ],
    claim:
      'A job can improve your options even when you desperately need it. Whether the employer also wronged you depends partly on how your other options disappeared.',
    objection:
      'I have a net and could feed myself. The owners of every beach refuse to let me reach the water. My only offer is to gut fish for one of them in exchange for meals.',
    reply:
      'Compare losing access in a storm with losing it when the employer blocks a path your family already has a right to use. The meals are equally valuable. In the second case the job leaves an independent claim to [[restitution|restore the path]].',
    limit:
      'A signature shows little about the justice of the boundaries. Even a faultless history of sales can leave [[exclusion|the original right to exclude]] in dispute.',
    test: 'Open a launch site you can use today with your own net. If you can now refuse the job and feed yourself, the gate was part of what made you dependent.',
    next: [
      ['exclusion', 'How could all four families acquire that power over me?'],
      ['workers', 'What if I can choose between only one employer and unemployment?'],
      ['exploitation', 'Could the deal benefit me and still be exploitative?'],
    ],
    readings: ['exclusion', 'ownership'],
    sourceNumbers: [1, 3, 5, 6],
  },
  {
    id: 'neglect',
    title: 'Can a parent have a legal duty to feed a child?',
    prompt: 'Does Rothbard really let a parent leave a baby to starve?',
    kind: 'Ethical',
    topic: 'Ethics',
    level: 'Intermediate',
    tags: [
      'Child neglect',
      'Rothbard on children',
      'Parental obligations',
      'Positive rights',
      'Child abandonment',
      'Roderick Long',
    ],
    claim:
      'Rothbard expressly rejects legally compelling a parent to feed a child, even if the child dies. He also affirms a moral duty of care. Other libertarians argue that taking charge can create an enforceable duty.',
    objection:
      'A newborn cannot exercise a right to leave. If a parent walks away without telling anyone, permission for a [[child-rescue|neighbor to help]] may be worthless.',
    reply:
      'A foster carer collects an infant and the nursery staff go home. Walking away now would itself put the infant in danger. The carer could owe reasonable care until a capable replacement takes over, even if strangers owe no general duty to provide meals.',
    limit:
      'This argument relies on voluntarily assuming control. A baby who has never had a willing guardian exposes a gap in that account.',
    test: 'Compare declining the pickup while the nursery remains staffed with leaving the baby alone after sending the staff home. Can a rule against causing harm explain the difference?',
    next: [
      ['child-rescue', 'May I enter the yard if a parent blocks help?'],
      ['nap', 'How can doing nothing count as aggression?'],
      ['self-ownership', 'What rights can I have before I can act for myself?'],
    ],
    readings: ['guardianship', 'nap'],
    sourceNumbers: [2, 3, 5, 6],
  },
  {
    id: 'child-rescue',
    title: 'Who can step in if the guardian refuses help?',
    prompt: 'The baby is in danger behind a locked gate. Am I the aggressor if I go in?',
    kind: 'Institutional',
    topic: 'Law',
    level: 'Advanced',
    tags: [
      'Child protection',
      'Emergency rescue',
      'Trespass',
      'Child abuse',
      'Foster care',
      'Who protects children',
    ],
    claim:
      'A defensible rescue rule could let a bystander take the least intrusive effective step to prevent imminent serious harm. A guardian’s authority to protect a child would end where the guardian blocks necessary aid.',
    objection:
      'An intruder can always claim to be helping. Whoever decides what counts as [[neglect|child neglect]] could use poverty or an unpopular way of life to justify taking children away.',
    reply:
      'Require specific evidence of danger. If a meal ends the emergency, authority to intervene ends there. Continued separation needs independent review, a way to challenge the evidence and someone who can speak for the child.',
    limit:
      'An infant cannot hire a lawyer. Private tribunals still need a way to fund a hearing and enforce a decision when the guardian refuses to participate.',
    test: 'Give two families the same empty cupboards. One accepts immediate assistance and the other blocks all food. Does the proposed rule permit aid in both cases while limiting forced entry to necessity?',
    next: [
      ['neglect', 'What if nobody knows the guardian has walked away?'],
      ['nonmembers', 'How can I obtain a hearing for someone without a policy?'],
      ['courts', 'Who can enforce the ruling over a guardian’s objection?'],
    ],
    readings: ['guardianship', 'nap'],
    sourceNumbers: [1, 4, 7, 8],
  },
]
