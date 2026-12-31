import { ideasIndex } from './ideas.ts'
import { libertiesIndex } from './liberties.ts'
import { marketsIndex } from './markets.ts'
import { moneyIndex } from './money.ts'
import { rothbardSections, urzaSections, type Section } from './sections.ts'
import type { BookEntry } from './types.ts'

export const assessments = [...ideasIndex, ...libertiesIndex, ...marketsIndex, ...moneyIndex]
const bySection = new Map(assessments.map((entry) => [entry[0], entry]))
export type BookRow = Section & {
  previous: BookEntry[1]
  question: string
  argument: string
  examination: string
}
export const bookRows: BookRow[] = [...urzaSections, ...rothbardSections].map((section) => {
  const match = bySection.get(section.id)
  if (!match) throw new Error('Unindexed section ' + section.id)
  const [, previous, question, argument, examination] = match
  return { ...section, previous, question, argument, examination }
})
export const bookById = new Map(bookRows.map((row) => [row.id, row]))
export const bookName = (id: string) =>
  id.startsWith('R') ? 'Rothbard A to Z' : 'Anarchokapitalismus'
