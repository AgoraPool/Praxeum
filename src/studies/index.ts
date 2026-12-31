import { bookById } from '../brain/bookData.ts'
import { ideasSources, ideasStudies } from './ideas.ts'
import { libertiesSources, libertiesStudies } from './liberties.ts'
import { marketsSources, marketsStudies } from './markets.ts'
import { moneySources, moneyStudies } from './money.ts'
import type { Source, Study } from './types.ts'

export const fields = [
  { title: 'Institutions & method', art: 'praxeology', items: ideasStudies },
  { title: 'Rights & law', art: 'courts', items: libertiesStudies },
  { title: 'Markets & labor', art: 'walmart', items: marketsStudies },
  { title: 'Money & capital', art: 'cycle', items: moneyStudies },
]
export const sources: Record<string, Source> = {
  ...ideasSources,
  ...libertiesSources,
  ...marketsSources,
  ...moneySources,
}
const order = new Map(Array.from(bookById.keys(), (key, i) => [key, i]))
export const studies: Study[] = fields
  .flatMap((f) => f.items)
  .sort((a, b) => order.get(a[0])! - order.get(b[0])!)
export const studyById = new Map(studies.map((study) => [study[0], study]))
export const fieldById = new Map(
  fields.flatMap((field) => field.items.map(([id]) => [id, field] as const)),
)
