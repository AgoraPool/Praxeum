import type { Article, Source } from './types.ts'
import { builtinNotes, critiqueById, evidence } from '../brain/data.ts'
import { bookById } from '../brain/bookData.ts'
import { fullTexts } from '../brain/fullText.ts'
import { rankedReviews, reviewRecords } from '../brain/review.ts'
import { studies } from '../studies/index.ts'
import { reference } from '../studies/references.ts'
import { examples } from '../studies/examples.ts'

export const shelves = {
  reading: 'Readings',
  question: 'Questions',
  study: 'Argument studies',
  evidence: 'Evidence',
  debate: 'Counterarguments',
}
export type Shelf = keyof typeof shelves
type Origin = {
  shelf: Exclude<Shelf, 'reading'>
  href: string
  proof?: string
  cover?: string
}
const heading = (heading: string, ...paragraphs: string[]) => ({ heading, paragraphs })
function record({
  title,
  author,
  url,
  year,
  locator,
}: Omit<Source, 'note'> & { locator: string }): Source {
  return { title, author, url, year, note: locator }
}
const plain = (s: string) =>
  s
    .replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g, '$1')
    .replace(/\s+/g, ' ')
    .trim()

// Derive the reading and the event from the same material as the interactive
// view. Keep the old URL for its controls, maps, charts and proof context.
export function makeEditions(readings: Article[]) {
  const byId = new Map(readings.map((a) => [a.id, a]))
  const notes = new Map(builtinNotes.map((n) => [n.id, n]))
  const editions = new Map<string, Article>()
  const origins = new Map<string, Origin>()
  function add(origin: Origin, key: string, body: Omit<Article, 'id' | 'summary'>) {
    const id = origin.shelf + '-' + key.toLowerCase()
    if (byId.has(id) || editions.has(id)) throw new Error('Article slug collision: ' + id)
    const summary = body.answer.replace(/ \[[\d, ]+\]$/, '')
    editions.set(id, { ...body, id, summary, tags: [...new Set(body.tags)] })
    origins.set(id, origin)
  }
  for (const n of builtinNotes) {
    const c = critiqueById.get(n.id)
    const source = byId.get(n.readings[0])
    const references =
      n.sourceNumbers?.map((i) => {
        const citation = source?.sources[i - 1]
        if (!Number.isInteger(i) || !citation)
          throw new Error(`Invalid source ${i} in question-${n.id}`)
        return citation
      }) ?? []
    const sections = [
      heading('The strongest objection', plain(n.objection)),
      heading('The reply', plain(n.reply)),
      heading('Where it stops', plain(n.limit)),
    ]
    if (c)
      sections.push(heading('How to test it', plain(c.test)), heading('Common objection', c.prompt))
    add(
      {
        shelf: 'question',
        href: '#note/' + n.id,
        cover: n.readings[0],
        proof: n.proof?.startsWith('Debate.') ? undefined : n.proof,
      },
      n.id,
      {
        title: n.title,
        kind: c ? 'Critique' : 'Argument',
        topic: n.topic,
        level: n.level,
        tags: n.tags,
        answer: plain(n.claim),
        sections,
        notes: [n.id],
        related: n.readings,
        sources: references.length
          ? references
          : evidence
              .filter((e) => e.notes[0] === n.id)
              .slice(0, 2)
              .map(record),
      },
    )
  }
  for (const [id, title, reasoning, objection, reply, test, keys, proof] of studies) {
    const row = bookById.get(id)!
    const n = notes.get(row.question)!
    const sections = [
      heading('The strongest objection', objection),
      heading('The reply', reply),
      heading('How to test it', test),
    ]
    if (proof) sections.push(heading('Worked example', examples[proof]))
    const refs = keys.map(reference)
    refs.forEach((s, i) =>
      sections.push(heading(s.title, s.finding + ' [' + (i + 1) + ']', s.limit)),
    )
    add({ shelf: 'study', href: '#studies/' + id, proof, cover: n.readings[0] }, id, {
      title,
      topic: n.topic,
      level: n.level,
      kind: 'Argument',
      answer: reasoning,
      sections,
      tags: [id.startsWith('R') ? 'Rothbard' : 'Urza', ...n.tags],
      related: n.readings,
      notes: [n.id],
      sources: refs.map(record),
    })
  }
  for (const e of evidence) {
    const n = notes.get(e.notes[0])!
    add({ shelf: 'evidence', href: '#archive/' + e.id, cover: n.readings[0] }, e.id, {
      title: e.title,
      topic: n.topic,
      level: n.level,
      kind: 'Explainer',
      tags: [e.kind, ...n.tags],
      answer: e.finding + ' [1]',
      sections: [heading('Limits of the evidence', e.limit)],
      notes: e.notes,
      related: n.readings,
      sources: [record(e)],
    })
  }
  for (const r of rankedReviews) {
    const a = byId.get(r.id)!
    const s = fullTexts[r.id]
    const sources = reviewRecords(r).map(record)
    let i = sources.findIndex((ref) => ref.url === s.url)
    if (i < 0) i = sources.push(record({ ...s, locator: s.locator[0] })) - 1
    const ref = ' [' + (i + 1) + ']'
    add({ shelf: 'debate', href: '#claims/review/' + r.id, cover: r.id }, r.id, {
      title: r.title,
      kind: 'Critique',
      topic: a.topic,
      level: a.level,
      tags: a.tags,
      ...(a.notes ? { notes: a.notes } : {}),
      related: [a.id],
      answer: r.objection,
      sections: [
        heading('The reply', r.reply + ' [1, 2]'),
        heading(s.heading[0], s.gap[0], s.finding[0] + ref, s.limit[0] + ref, s.verdict[0]),
        heading('What would help decide?', r.test),
        heading(
          r.gap || r.evidence
            ? 'What the earlier reading missed'
            : 'What the earlier reading covered',
          r.diagnosis,
        ),
        heading('Read this passage in context', s.locator[0]),
      ],
      sources,
    })
  }
  return { editions, origins }
}
