import { rightsNotes } from './rights'
import { planning } from './planning'
import { institutionNotes } from './institutions'
import { historyNotes } from './history'
import { empirical } from './empirical'
import { cospaia } from './cospaia'
import { iceland } from './iceland'
import type { Note } from './types'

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
export const notes = [...planning, ...rightsNotes, ...institutionNotes, ...historyNotes].sort(
  (a, b) => priority(a) - priority(b),
)
export const evidence = [...empirical, ...cospaia, ...iceland]
export const findNote = (id: string) => notes.find((n) => n.id === id)
export const noteFields = (n: Note) => [n.claim, n.objection, n.reply, n.limit]
export function outgoing(n: Note) {
  const links = new Set(n.next.map(([id]) => id))
  for (const match of noteFields(n)
    .join(' ')
    .matchAll(/\[\[([a-z-]+)\|/g))
    links.add(match[1])
  return [...links].map((id) => findNote(id)!)
}
export const incoming = (n: Note) => notes.filter((other) => outgoing(other).includes(n))
