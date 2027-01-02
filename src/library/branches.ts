import type { Note } from '../brain/types.ts'
import type { Article } from './types.ts'
import { readingUrl, steps } from './path.ts'

// The reader and the route audit use the same order, including ordinary
// articles reached from a debate that lead back into the question index.
export function branchChoices(a: Article, question: Note | undefined, notes: Note[]) {
  const choices = new Map<string, string | undefined>(Object.entries(a.challenges ?? {}))
  if (question) {
    for (const [key, label] of question.next) {
      const id = 'question-' + key
      if (!choices.has(id)) choices.set(id, label)
    }
  } else if (!choices.size) {
    for (const id of a.notes ?? []) choices.set('question-' + id, undefined)
    if (!steps.includes(a.id))
      for (const n of notes)
        if (!n.article && n.readings.includes(a.id)) choices.set('question-' + n.id, undefined)
  }
  choices.delete(a.id)
  return choices
}

// If every option leads backwards, offer a different branch of the nearest
// earlier question. Trim the URL to that question so the new answer is never
// presented as a reply to the wrong objection.
export function alternativeBranch(
  trail: string[],
  hash: string,
  lookup: (id: string) => Article | undefined,
  choices: (a: Article) => ReturnType<typeof branchChoices>,
) {
  const seen = new Set(trail)
  for (let i = trail.length - 2; i >= 0; --i) {
    const source = lookup(trail[i])
    if (!source) continue
    const options = []
    for (const [id, label] of choices(source)) {
      if (seen.has(id)) continue
      const target = lookup(id)
      if (target)
        options.push({
          label: label ?? target.title,
          url: readingUrl(id, readingUrl(source.id, hash)),
        })
    }
    if (options.length) return { source, options }
  }
}
