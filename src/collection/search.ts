import { collection, counterpart } from './index.ts'
import { normalize } from '../shared/normalize.ts'
import { findNote } from '../brain/data.ts'
import { textByWork } from '../brain/fullText.ts'
import { questions } from '../translation/questions.ts'
import type { Format, Work } from './types.ts'

export const labels = {
  book: ['Book', 'Kniha'],
  paper: ['Paper', 'Odborný článek'],
  study: ['Study', 'Studie'],
  document: ['Document', 'Dokument'],
}
export const workLink = (w: Work) => '#collection/' + w.id
export const workEntries = collection.map((w) => {
  const notes = w.notes.flatMap((id) => [id, questions[id], findNote(id)?.title])
  const tags = [
    w.author,
    w.publisher,
    textByWork.get(w.id)?.doi,
    w.year,
    w.lang,
    w.lang === 'cs' ? 'česky české Czech čeština' : 'anglicky English angličtina',
    ...labels[w.kind],
    counterpart(w)?.title,
    w.alternate?.title,
    ...notes,
  ].join(' ')
  return {
    title: w.title,
    url: workLink(w),
    kind: labels[w.kind][0],
    tags,
    body: w.en + ' ' + w.cs,
  }
})
const index = collection.map((w, i) => {
  const { title, tags, body } = workEntries[i]
  return {
    w,
    title: normalize(title),
    author: normalize(w.author),
    other: normalize(tags + ' ' + body),
  }
})
export type Selection = {
  q: string
  kind: Format | ''
  lang: 'en' | 'cs' | 'both' | ''
  open: boolean
}
export function lookup({ q, kind = '', lang = '', open = false }: Partial<Selection>) {
  const words = [
    ...new Set(
      normalize(q || '')
        .split(' ')
        .filter(Boolean),
    ),
  ]
  const matches = []
  for (const { w, title, author, other } of index) {
    if ((kind && kind !== w.kind) || (open && w.access === 'record' && !textByWork.has(w.id)))
      continue
    if (
      lang === 'both'
        ? !counterpart(w) && !w.alternate
        : lang && lang !== w.lang && !(w.alternate && !counterpart(w))
    )
      continue
    let score = 0
    const has = (s: string, k: string) =>
      k.length > 2 ? s.includes(k) : (' ' + s + ' ').includes(' ' + k + ' ')
    for (const word of words) {
      const value = has(title, word) ? 8 : has(author, word) ? 6 : has(other, word) ? 1 : 0
      if (!value) {
        score = -1
        break
      }
      score += value
    }
    if (score >= 0) matches.push({ w, score })
  }
  return matches.sort((a, b) => b.score - a.score).map((row) => row.w)
}
