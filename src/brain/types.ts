/** A short, addressable step in an argument. Phrases use [[note-id|label]]. */
export interface Note {
  id: string
  title: string
  topic: 'Economics' | 'Ethics' | 'Law' | 'Philosophy'
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Academic'
  tags: string[]
  claim: string
  objection: string
  reply: string
  limit: string
  next: [string, string][]
  readings: string[]
  /** One-based positions in the first bundled reading's bibliography. */
  sourceNumbers?: number[]
  simulator?: string
  proof?: string
  article?: string
}

export const critiqueKinds = ['Logical', 'Empirical', 'Ethical', 'Institutional'] as const

/** Original debate paraphrase, type of dispute and an explicit test.
 * Source numbers always refer to the first bundled reading, even if a
 * signed update later rearranges that article's bibliography. */
export interface Critique extends Note {
  prompt: string
  kind: (typeof critiqueKinds)[number]
  test: string
  sourceNumbers: number[]
}

/** One indexed topic. E, P and N record the scope of version 6, before this audit. */
export type BookEntry = [
  section: string,
  previous: 'E' | 'P' | 'N',
  question: string,
  argument: string,
  examination: string,
]
