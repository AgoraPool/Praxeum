import type { ArticleQuestion } from '../library/types.ts'
import type { Critique, Note } from './types.ts'
import type { Evidence } from './archiveType.ts'
import questions from '../art/web/notes.json' with { type: 'json' }
import records from '../art/web/evidence.json' with { type: 'json' }

const groups = [
  ['Private justice', 'courts'],
  ['Austrian economics', 'cycle'],
  ['Rights & duties', 'ownership'],
  ['Markets & welfare', 'walmart'],
  ['Money & banking', 'cycle'],
  ['Labor & trade', 'calculation'],
  ['Civil liberties', 'nap'],
  ['Public institutions', 'public-goods'],
]
// Keep a shared object per note so maps, the reader and critique lists agree.
export const builtinNotes = questions.map(({ group, ...note }) => note) as unknown as Note[]
export const critiqueTopics = groups.map(([title, art]) => ({
  title,
  art,
  items: builtinNotes.filter((_, i) => questions[i].group === title) as Critique[],
}))
export const critiques = critiqueTopics.flatMap((group) => group.items)
export const critiqueById = new Map(critiques.map((c) => [c.id, c]))
export const evidence = records as unknown as Evidence[]
export const notes: Note[] = [...builtinNotes]
export function syncArticleNotes(articles: ArticleQuestion[]) {
  const added: Note[] = []
  for (const a of articles) {
    if (!a.brain) continue
    const next: Note['next'] = []
    for (const id of new Set(a.notes)) {
      const target = builtinNotes.find((n) => n.id === id)
      if (target) next.push([target.id, target.title])
    }
    if (!next.length) continue
    added.push({
      ...a.brain,
      id: 'article-' + a.id,
      article: a.id,
      topic: a.topic,
      level: a.level,
      tags: a.tags.length ? a.tags : [a.topic],
      readings: [a.id],
      next,
    })
  }
  notes.splice(0, notes.length, ...added, ...builtinNotes)
}
export const findNote = (id: string) => notes.find((n) => n.id === id)
export const noteFields = (n: Note) => [n.claim, n.objection, n.reply, n.limit]
export function outgoing(n: Note) {
  const links = new Set(n.next.map(([id]) => id))
  if (!n.article)
    for (const match of noteFields(n)
      .join(' ')
      .matchAll(/\[\[([a-z-]+)\|/g))
      links.add(match[1])
  return [...links].map(findNote).filter((n): n is Note => !!n)
}
export const incoming = (n: Note) => notes.filter((other) => outgoing(other).includes(n))
