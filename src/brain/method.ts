import type { Critique } from './types.ts'

export const methodNotes: Critique[] = [
  {
    id: 'falsifiability',
    title: 'Is praxeology unfalsifiable?',
    prompt: 'If no data could prove Mises wrong, why call this science?',
    kind: 'Logical',
    topic: 'Philosophy',
    level: 'Intermediate',
    tags: [
      'Praxeology',
      'Falsifiability',
      'Austrian economics',
      'Pseudoscience',
      'Popper',
      'Action axiom',
      'A priori',
      'Empirical evidence',
    ],
    claim:
      'Mises treats the logic of purposeful choice as independent of historical tests. A deduction can still fail if a case satisfies its premises and contradicts its conclusion. Claims about which cause mattered in a real event face a further test against evidence.',
    objection:
      'If economists can invent a hidden purpose for any choice after it happens, what outcome would their theory rule out?',
    reply:
      'Consider a claim that public benefits make people search less urgently for work. Workers might also wait longer because they can finally afford to search. Both motives fit [[rationality|purposeful action]]. Only one requires a penalty for accepting a job.',
    limit:
      'The action axiom alone cannot tell us which effect is larger. A longer search by itself says little about carelessness.',
    test: 'Give some cash-poor workers an extra lump sum they keep upon hiring. If they search longer than otherwise similar workers without it, you have a case of delay without a lost-benefit penalty.',
    sourceNumbers: [1, 2, 7, 8],
    next: [
      ['rationality', 'Could I be acting purposefully and still make a predictable mistake?'],
      ['expectations', 'What would it take to show that investors got the interest rate wrong?'],
      ['free-rider', 'Can I value a road and still decline to pay for it?'],
    ],
    readings: ['method', 'praxeology', 'evidence'],
  },
  {
    id: 'rationality',
    title: 'Does behavioral economics refute Mises?',
    prompt: 'People fall for the same tricks every day. How can Austrians call that rational?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Beginner',
    tags: [
      'Behavioral economics',
      'Behavioural economics',
      'Irrational people',
      'Rational choice',
      'Mises',
      'Rothbard',
      'Cognitive bias',
      'Defaults',
      'Revealed preference',
    ],
    claim:
      'For Mises, a person acts rationally in the narrow sense of trying to achieve an end. Someone can deliberately board the wrong bus after misreading its destination.',
    objection:
      'A US employer switched retirement saving from opt-in to automatic enrollment. Participation rose. If both choices reveal what workers really want, which saving rate should we trust?',
    reply:
      'A worker may postpone the form under either rule. Another may take the default as advice. A choice reveals something about that particular situation. Inferring a stable ranking of savings plans requires [[falsifiability|further evidence]].',
    limit:
      'Purposeful action gives us no guarantee of sound judgment. An employer choosing the default can make mistakes too.',
    test: 'Randomize which option is highlighted, explain that the highlight is random and require an equally easy active choice. A persistent shift would undermine the claim that only the financial terms matter.',
    sourceNumbers: [1, 3, 5, 6],
    next: [
      ['falsifiability', 'How could I put a claim about motives to the test?'],
      ['expectations', 'Would competition eliminate the same mistake among investors?'],
      ['knowledge', 'Who could know which plan fits my circumstances?'],
    ],
    readings: ['method', 'praxeology', 'evidence'],
  },
  {
    id: 'recession',
    title: 'Why would bad investments cause a general recession?',
    prompt: 'If builders guessed wrong, why should the café across town have to fire anyone?',
    kind: 'Empirical',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [
      'Austrian business cycle theory',
      'ABCT',
      'Krugman',
      'Hangover theory',
      'Reallocation',
      'Malinvestment',
      'Aggregate demand',
      'Unemployment',
      'Great Recession',
    ],
    claim:
      'Wasted capital can leave a region poorer. A general slump also requires an explanation of how trouble spreads. Austrian economist Roger Garrison describes a second contraction in which lost income and falling spending reinforce each other.',
    objection:
      'Krugman asks why moving workers back out of construction creates mass unemployment if moving them into it went so smoothly.',
    reply:
      'Builders can recruit gradually from existing jobs. If many [[expectations|loans come due together]], layoffs may arrive in one week. Crews cut lunch spending before they find new jobs. The café cancels its furniture order.',
    limit:
      'That sequence is possible. US evidence suggests mismatch between job seekers and vacancies explains only part of the unemployment increase during the Great Recession.',
    test: 'Move the whole crew directly to school repairs at the same pay. The unfinished hotel still wastes resources. If lunch purchases and staffing hold steady, that loss alone cannot force layoffs at the café.',
    sourceNumbers: [1, 4, 7, 8],
    next: [
      ['expectations', 'Why would all those firms make the same financing mistake?'],
      ['falsifiability', 'How would I test whether the credit boom caused the slump?'],
      ['profits', 'Who bears the loss on the hotel?'],
    ],
    readings: ['cycle-critique', 'cycle-paper'],
    simulator: 'cycle',
  },
  {
    id: 'expectations',
    title: 'Why wouldn’t investors see cheap credit ending?',
    prompt: 'If I know rates can go back up, why would professional lenders forget?',
    kind: 'Logical',
    topic: 'Economics',
    level: 'Advanced',
    tags: [
      'ABCT',
      'Rational expectations',
      'Foresight',
      'Hayek',
      'Interest rates',
      'Credit expansion',
      'Central bank',
      'Business cycle',
      'Refinancing',
    ],
    claim:
      'Investors can anticipate a reversal. The Austrian argument needs a reason why long projects still start. Uncertain timing can expose many firms to the same surprise. Contractors paid early may also profit from a project that eventually fails.',
    objection:
      'Bond traders price expected rate increases. A builder can lock in financing or reject a project that works only while short rates stay low.',
    reply:
      'Suppose borrowing $100 costs 2% in year one. Refinancing the full $102 at 9% leaves $111.18 due. A builder who knows this, bears the loss and receives only $108 at completion would decline the project.',
    limit:
      'The simulator assumes projects start on today’s quote. Its proof concerns survival under that rule. A [[recession|general recession]] requires additional evidence.',
    test: 'Compare forecasts recorded before financing with actual renewal costs. If firms correctly priced the reversal and protected projects failed just as often, a shared refinancing error becomes a weaker explanation.',
    sourceNumbers: [2, 3, 5, 6],
    next: [
      ['recession', 'Even if builders lose money, why would I lose a job outside construction?'],
      ['rationality', 'Could I make a reasonable bet and still lose?'],
      ['externalities', 'Could borrowing impose costs on people outside the deal?'],
    ],
    readings: ['cycle-critique', 'cycle-paper'],
    simulator: 'cycle',
    proof: 'Cycle.bust_iff',
  },
]
