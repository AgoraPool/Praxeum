import { readingUrl } from '../library/path.ts'
import compiled from '../art/web/definitions.json' with { type: 'json' }
import type { Event } from 'nostr-tools/pure'
import { asWiki, wikiSlug } from '../nostr/wiki.ts'
import { dictionary, names, nameKey } from './match.ts'
import type { Definition } from './types.ts'

export const repositoryDefinitions = compiled as Definition[]
export const definitions = [...repositoryDefinitions]
export const definitionById = new Map(definitions.map((d) => [d.id, d]))
export let findTerms = dictionary(definitions)
export const termUrl = (id: string) => readingUrl('definition-' + id)
type Revisions = { en?: Event; cs?: Event }
export const definitionEvents = new Map<string, Revisions>()
let revision = ''
const reservedKeys = (term: Definition) => [
  ...names(term).map(nameKey),
  'd:' + wikiSlug(term.en[0]),
  'd:' + wikiSlug(term.cs[0]),
]

// The feed supplies verified, non-deleted events, newest first. Protect
// existing aliases from collisions. A mistaken relay edit should leave
// unrelated links intact. Rebuild from Git on removal, never from a stale edit.
export function syncDefinitions(events: ReadonlyMap<string, Event>, notes: ReadonlySet<string>) {
  const ids = [...events.values()].map((e) => e.id).join(',')
  if (revision === ids) return false
  const merged = new Map(repositoryDefinitions.map((d) => [d.id, d]))
  const taken = new Map<string, string>()
  for (const d of repositoryDefinitions) for (const key of reservedKeys(d)) taken.set(key, d.id)
  definitionEvents.clear()
  for (const event of events.values()) {
    const patch = asWiki(event)
    if (!patch) continue
    const id = patch.id
    const base = merged.get(id)
    const published = definitionEvents.get(id)
    const topic = published ? base?.topic : (patch.topic ?? base?.topic)
    const note = published ? base?.note : (patch.note ?? base?.note)
    if (!topic || !note || !notes.has(note)) continue
    const en = published?.en ? base?.en : (patch.en ?? (base?.only === 'cs' ? undefined : base?.en))
    const cs = published?.cs ? base?.cs : (patch.cs ?? (base?.only === 'en' ? undefined : base?.cs))
    // A new concept may arrive one language at a time. Display the available
    // text without exporting it under the missing language's tag.
    const term: Definition = { id, topic, note, en: en ?? cs!, cs: cs ?? en! }
    if (!en || !cs) term.only = en ? 'en' : 'cs'
    const keys = reservedKeys(term)
    if (keys.some((key) => taken.has(key) && taken.get(key) !== id)) continue
    for (const key of keys) taken.set(key, id)
    merged.set(id, term)
    definitionEvents.set(id, {
      en: published?.en ?? (patch.en && event),
      cs: published?.cs ?? (patch.cs && event),
    })
  }
  definitions.splice(0, definitions.length, ...merged.values())
  definitionById.clear()
  for (const d of definitions) definitionById.set(d.id, d)
  findTerms = dictionary(definitions)
  revision = ids
  return true
}
