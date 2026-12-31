import type { Note } from './types'

export const historyNotes: Note[] = [
  {
    id: 'cospaia',
    title: 'How did Cospaia pay for public services?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['History', 'Cospaia', 'Italy', 'Public goods', 'Voluntary finance'],
    claim:
      'The small border community of Cospaia offers a concrete answer to a narrow question. People sometimes pool money for a shared service without a local tax collector. Consider how the village paid for a doctor.',
    objection:
      'A tiny enclave could use public services paid for by its neighbors. That hardly shows a country could do without taxation.',
    reply:
      'According to Filippo Natali’s 1892 account, household heads met annually to divide the cost of a doctor, considering means and family size. Some contributed goods. Residents also took turns repairing side roads. These arrangements show two ways of organizing [[public-goods|local cooperation]].',
    limit:
      'Neighboring authorities maintained the through road. An 1825 exchange records a request to preserve access to outside schools and hospitals. The archive documents both sides of that dependence.',
    next: [
      ['roads', 'How could voluntary finance work for a highway?'],
      ['public-goods', 'What about people who never pay?'],
      ['iceland', 'Is there a larger historical example?'],
    ],
    readings: ['roads', 'public-goods'],
  },
  {
    id: 'iceland',
    title: 'Did medieval Iceland have private law?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['History', 'Icelandic Commonwealth', 'Grágás', 'Private courts', 'Enforcement'],
    claim:
      'The Icelandic Commonwealth, from around 930 until 1262–64, combined shared assemblies and legal rules with substantial private responsibility for pursuing claims. It offers a case for separating law from a royal executive.',
    objection:
      'If the victim had to pursue a case, couldn’t a powerful chieftain ignore a poor farmer?',
    reply:
      'David Friedman points to the transfer of claims. An injured person could enlist someone with the resources to act and a stake in the award. A free farmer could also change chieftains under specified conditions. Those are two distinct ways to seek support against a powerful opponent.',
    limit:
      'Assembly duties and restrictions on changing allegiance remained. Ari records violence disrupting proceedings. Later struggles among powerful families make [[monopoly|concentration of power]] a serious challenge for the analogy.',
    next: [
      ['courts', 'Could I choose a judge today?'],
      ['restitution', 'Does compensation really deter violence?'],
      ['cospaia', 'How did another self-governing community work?'],
    ],
    readings: ['courts', 'restitution'],
  },
]
