import { bookById } from '../brain/bookData.ts'
import type { Source, Study } from './types.ts'
import studiesData from '../art/web/studies.json' with { type: 'json' }
import records from '../art/web/references.json' with { type: 'json' }

export const fields = [
  ['Institutions & method', 'praxeology'],
  ['Rights & law', 'courts'],
  ['Markets & labor', 'walmart'],
  ['Money & capital', 'cycle'],
].map(([title, art]) => ({
  title,
  art,
  items: studiesData.filter((s) => s.field === title).map((s) => s.study) as Study[],
}))
export const sources = records as unknown as Record<string, Source>
const order = new Map(Array.from(bookById.keys(), (key, i) => [key, i]))
export const studies: Study[] = fields
  .flatMap((f) => f.items)
  .sort((a, b) => order.get(a[0])! - order.get(b[0])!)
export const studyById = new Map(studies.map((study) => [study[0], study]))
export const fieldById = new Map(
  fields.flatMap((field) => field.items.map(([id]) => [id, field] as const)),
)
