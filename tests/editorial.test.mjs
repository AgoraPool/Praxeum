import assert from 'node:assert/strict'
import test from 'node:test'
import { builtinNotes, critiques, evidence } from '../src/brain/data.ts'
import { bookRows } from '../src/brain/bookData.ts'
import { studies, sources } from '../src/studies/index.ts'
import { examples } from '../src/studies/examples.ts'
import { collection } from '../src/collection/index.ts'
import { exampleId } from '../src/library/base.ts'
import { repositoryMaps } from '../src/library/repository.ts'
import { syncEditorial } from '../src/library/live.ts'

test('language changes and withdrawals restore the graph and its supporting records', (t) => {
  const roads = builtinNotes.find((n) => n.id === 'roads')
  const critique = critiques[0]
  const book = bookRows.find((b) => b.id === 'U11')
  const study = studies.find((s) => s[0] === 'U17')
  const [key, ref] = Object.entries(sources)[0]
  const work = collection.find((w) => repositoryMaps.en.has('work-' + w.id))
  const proof = Object.keys(examples)[0]
  const record = evidence[0]
  const state = () =>
    structuredClone([roads, critique, book, study, ref, work, examples[proof], record])
  const original = state()
  const live = new Map()
  t.after(() => syncEditorial(new Map(), 'en'))
  for (const id of [
    'question-roads',
    'question-' + critique.id,
    'book-u11',
    'study-u17',
    'reference-' + key,
    'work-' + work.id,
    exampleId(proof),
    'evidence-' + record.id,
  ]) {
    const item = structuredClone(repositoryMaps.en.get(id))
    item.answer = 'Revised ' + id
    if (item.id === 'question-' + critique.id) item.sections[4].paragraphs = ['Updated challenge']
    live.set(id, item)
  }
  syncEditorial(live, 'en')
  assert.equal(roads.claim, 'Revised question-roads')
  assert.equal(roads.reply, original[0].reply)
  assert.equal(critique.prompt, 'Updated challenge')
  assert.equal(book.argument, 'Revised book-u11')
  assert.equal(study[2], 'Revised study-u17')
  assert.deepEqual(study.slice(6), original[3].slice(6))
  assert.equal(ref[6], 'Revised reference-' + key)
  assert.equal(work.en, 'Revised work-' + work.id)
  assert.equal(examples[proof], 'Revised ' + exampleId(proof))
  assert.equal(record.finding, 'Revised evidence-' + record.id)
  assert.notEqual(repositoryMaps.en.get('question-roads').answer, roads.claim)

  const cs = repositoryMaps.cs.get('question-roads')
  syncEditorial(new Map([[cs.id, { ...cs, title: 'Aktualizovaná otázka' }]]), 'cs')
  assert.equal(roads.title, 'Aktualizovaná otázka')
  assert.deepEqual(state().slice(2), original.slice(2))
  syncEditorial(new Map(), 'cs')
  assert.equal(roads.title, cs.title)
  syncEditorial(new Map(), 'en')
  assert.deepEqual(state(), original)
})
