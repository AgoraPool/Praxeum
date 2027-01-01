import type { Article } from './types.ts'
import { changeSet } from './changes.ts'
import type { Critique } from '../brain/types.ts'
import { builtinNotes, evidence } from '../brain/data.ts'
import { syncDebateEditions } from '../brain/debateSync.ts'
import { bookRows } from '../brain/bookData.ts'
import { examples } from '../studies/examples.ts'
import { studies, sources } from '../studies/index.ts'
import { collection } from '../collection/index.ts'
import { exampleId } from './base.ts'
import localNotes from '../art/web/localNotes.json' with { type: 'json' }

// Keep the graph's objects and indexes stable. Only revise prose. The relay
// cannot change the targets of proof buttons, citations, charts or exercises.
const { edit, reset } = changeSet()
export function syncEditorial(live: Map<string, Article>, lang: 'en' | 'cs') {
  reset()
  syncDebateEditions(live)
  if (lang === 'cs') {
    for (const n of builtinNotes)
      if (Object.hasOwn(localNotes, n.id))
        edit(n, localNotes[n.id as keyof typeof localNotes] as unknown as Partial<Critique>)
  }
  if (!live.size) return
  const part = (a: Article, i: number) => a.sections[i]?.paragraphs.join(' ')
  for (const n of builtinNotes) {
    const a = live.get('question-' + n.id)
    if (!a || !part(a, 2)) continue
    // NIP-23 carries plain prose. Retain the graph's inline links in
    // unchanged passages, and never let a signed label inject new targets.
    function linked(original: string, replacement: string) {
      const plain = (s: string) =>
        s
          .replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1')
          .replace(/\s+/g, ' ')
          .trim()
      return plain(original) === plain(replacement) ? original : plain(replacement)
    }
    const changes: Partial<Critique> = {
      title: a.title,
      claim: linked(n.claim, a.answer),
      objection: linked(n.objection, part(a, 0)),
      reply: linked(n.reply, part(a, 1)),
      limit: linked(n.limit, part(a, 2)),
    }
    if ('test' in n && part(a, 3)) changes.test = part(a, 3)
    if ('prompt' in n && part(a, 4)) changes.prompt = part(a, 4)
    edit(n, changes)
  }
  for (const e of evidence) {
    const a = live.get('evidence-' + e.id)
    if (a && part(a, 0))
      edit(e, {
        title: a.title,
        finding: a.answer.replace(/ \[1\]$/, ''),
        limit: part(a, 0),
        ...(a.sources[0]?.url === e.url ? { locator: a.sources[0].note } : {}),
      })
  }
  for (const row of bookRows) {
    const a = live.get('book-' + row.id.toLowerCase())
    if (a && part(a, 0)) edit(row, { title: a.title, argument: a.answer, examination: part(a, 0) })
  }
  for (const study of studies) {
    const a = live.get('study-' + study[0].toLowerCase())
    if (a && part(a, 2))
      edit(study, { 1: a.title, 2: a.answer, 3: part(a, 0), 4: part(a, 1), 5: part(a, 2) })
  }
  for (const [key, source] of Object.entries(sources)) {
    const a = live.get('reference-' + key)
    if (a && part(a, 0))
      edit(source, {
        1: a.title,
        6: a.answer,
        7: part(a, 0),
        ...(a.sources[0]?.url === source[3] ? { 4: a.sources[0].note } : {}),
      })
  }
  for (const key of Object.keys(examples)) {
    const a = live.get(exampleId(key))
    if (a) edit(examples, { [key]: a.answer })
  }
  for (const work of collection) {
    const a = live.get('work-' + work.id)
    if (a) edit(work, { [lang]: a.answer })
  }
}
