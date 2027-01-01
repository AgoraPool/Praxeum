import type { Section } from './sections.ts'
import type { BookEntry } from './types.ts'
import entries from '../art/web/books.json' with { type: 'json' }

export type BookRow = Section & {
  previous: BookEntry[1]
  question: string
  argument: string
  examination: string
}
export const bookRows = entries as BookRow[]
export const assessments: BookEntry[] = bookRows.map((r) => [
  r.id,
  r.previous,
  r.question,
  r.argument,
  r.examination,
])
export const bookById = new Map(bookRows.map((row) => [row.id, row]))
export const bookBySlug = new Map(bookRows.map((row) => ['book-' + row.id.toLowerCase(), row]))
export const bookName = (id: string) =>
  id.startsWith('R') ? 'Rothbard A to Z' : 'Anarchokapitalismus'
