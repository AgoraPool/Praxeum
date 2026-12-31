import { evidence } from '../brain/data.ts'
import { bookById } from '../brain/bookData.ts'
import { studies, sources } from './index.ts'
import type { Study } from './types.ts'

const archived = new Map(evidence.map((e) => [e.id, e]))
export function reference(key: string) {
  const record = archived.get(key)
  if (record) return { ...record, archive: record.id }
  const [author, title, year, url, locator, kind, finding, limit] = sources[key]
  return { author, title, year, url, locator, kind, finding, limit, archive: '' }
}
export const citations = new Map<string, Study[]>()
export const byQuestion = new Map<string, Study[]>()
function append(index: Map<string, Study[]>, key: string, study: Study) {
  if (!index.has(key)) index.set(key, [])
  index.get(key)!.push(study)
}
for (const study of studies) {
  append(byQuestion, bookById.get(study[0])!.question, study)
  for (const key of study[6]) append(citations, key, study)
}
