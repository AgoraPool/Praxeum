import { critiqueEvidence } from './critiqueEvidence.ts'
import { competitionNotes, competitionEvidence } from './competition.ts'
import { boundaryNotes } from './boundaries.ts'
import { methodNotes } from './method.ts'
import { securityNotes } from './security.ts'
import { provisionEvidence, provisionNotes } from './provision.ts'
import { rightsNotes } from './rights.ts'
import { planning } from './planning.ts'
import { institutionNotes } from './institutions.ts'
import { historyNotes } from './history.ts'
import { empirical } from './empirical.ts'
import { cospaia } from './cospaia.ts'
import { iceland } from './iceland.ts'
import type { Article } from '../library/types.ts'
import type { Note } from './types.ts'

export const critiqueTopics = [
  { title: 'Private justice', art: 'courts', items: securityNotes },
  { title: 'Austrian economics', art: 'cycle', items: methodNotes },
  { title: 'Rights & duties', art: 'ownership', items: boundaryNotes },
  { title: 'Markets & welfare', art: 'walmart', items: competitionNotes },
]
export const critiques = critiqueTopics.flatMap((group) => group.items)
export const critiqueById = new Map(critiques.map((c) => [c.id, c]))

const first = [
  'calculation',
  'exploitation',
  'roads',
  'ancap',
  'walmart',
  'courts',
  'cybersyn',
  'market-socialism',
  'ip',
  'iceland',
  'cospaia',
]
const priority = (n: Note) => (first.includes(n.id) ? first.indexOf(n.id) : first.length)
export const builtinNotes = [
  ...planning,
  ...rightsNotes,
  ...institutionNotes,
  ...provisionNotes,
  ...historyNotes,
  ...critiques,
].sort((a, b) => priority(a) - priority(b))
// Keep static nodes immutable. Signed questions live in their own namespace so a
// new article can add links to the graph without replacing an editorial note.
export const notes: Note[] = [...builtinNotes]
export function syncArticleNotes(articles: Article[]) {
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
export const evidence = [
  ...empirical,
  ...provisionEvidence,
  ...cospaia,
  ...iceland,
  ...competitionEvidence,
  ...critiqueEvidence,
]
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
