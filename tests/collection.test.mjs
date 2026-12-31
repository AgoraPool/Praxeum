import test from 'node:test'
import assert from 'node:assert/strict'
import { builtinNotes } from '../src/brain/data.ts'
import { collection, editions, byNote, counterpart, pairs } from '../src/collection/index.ts'
import { labels, lookup } from '../src/collection/search.ts'
import { questions } from '../src/translation/questions.ts'
import { answers } from '../src/translation/answers.ts'
import models from '../src/translation/models.json' with { type: 'json' }

const ids = new Set(builtinNotes.map((n) => n.id))
test('every edition has a distinct URL, a bilingual guide and a path to and from the Brain', () => {
  const urls = new Set()
  assert.equal(collection.length, editions.size)
  assert.deepEqual(new Set(byNote.keys()), ids)
  for (const w of collection) {
    assert.match(w.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    assert.ok(Object.hasOwn(labels, w.kind), w.id)
    assert.ok(['cs', 'en'].includes(w.lang))
    for (const entry of [w, w.alternate].filter(Boolean)) {
      assert.ok(entry.publisher.trim() && entry.title.trim())
      assert.ok(['text', 'pdf', 'record'].includes(entry.access))
      assert.equal(new URL(entry.url).protocol, 'https:')
      assert.doesNotMatch(entry.url, /[\s<>"']/)
      assert.ok(!urls.has(entry.url), entry.url)
      urls.add(entry.url)
    }
    assert.ok(w.author && w.year)
    assert.ok(w.en.length > 65 && w.cs.length > 65 && w.en !== w.cs, w.id)
    assert.match(w.cs, /[ěščřžýáíéóúůďťň]/i)
    assert.ok(w.notes.length > 0 && new Set(w.notes).size === w.notes.length, w.id)
    for (const id of w.notes) assert.ok(ids.has(id) && byNote.get(id).includes(w), id)
  }
})
test('paired editions have reciprocal cross-language links and valid targets', () => {
  assert.equal(new Set(pairs.flat()).size, 2 * pairs.length)
  for (const [a, b] of pairs) {
    const first = editions.get(a),
      second = editions.get(b)
    assert.equal(first.lang, 'cs')
    assert.equal(second.lang, 'en')
    assert.equal(counterpart(first), second)
    assert.equal(counterpart(second), first)
    assert.equal(first.alternate, undefined)
    assert.equal(second.alternate, undefined)
  }
})
test('accent-free Czech lookup, English cross-title search, format, language and full-text filters', () => {
  assert.equal(lookup({ q: 'Komrska' })[0].id, 'cz-komrska-cyklus')
  assert.equal(lookup({ q: 'Lidske jednani', lang: 'en' })[0].id, 'en-human-action')
  assert.equal(lookup({ q: 'human action', lang: 'cs' })[0].id, 'cz-mises-jednani')
  const rows = lookup({ lang: 'cs', kind: 'paper', open: true })
  assert.ok(
    rows.length &&
      rows.every((w) => w.lang === 'cs' && w.kind === 'paper' && w.access !== 'record'),
  )
  assert.ok(lookup({ lang: 'both' }).every((w) => counterpart(w) || w.alternate))
  assert.equal(lookup({}).length, collection.length)
  assert.deepEqual(lookup({ q: 'askj34128fdm' }), [])
})
test('all built-in questions and short answers have offline Czech versions', () => {
  for (const translations of [questions, answers]) {
    assert.deepEqual(new Set(Object.keys(translations)), ids)
    for (const text of Object.values(translations)) {
      assert.ok(text.trim().length > 4)
      assert.doesNotMatch(text, /\[\[|\]\]|<[^>]*>/)
    }
  }
})
test('on-demand models have pinned lengths, hashes and Mozilla attachment locations', () => {
  assert.deepEqual(Object.keys(models).sort(), ['csen', 'encs'])
  for (const group of Object.values(models)) {
    assert.deepEqual(Object.keys(group).sort(), ['lex', 'model', 'vocab'])
    for (const asset of Object.values(group)) {
      assert.equal(
        new URL(asset.url).origin,
        'https://firefox-settings-attachments.cdn.mozilla.net',
      )
      assert.match(asset.hash, /^[a-f0-9]{64}$/)
      assert.ok(asset.bytes > 0)
    }
  }
})

test('the bilingual catalog export matches the app and includes every source', async () => {
  const { collectionReport, collectionCsv } = await import('../scripts/collection-report.mjs')
  const { readFileSync } = await import('node:fs')
  const text = readFileSync(new URL('../docs/COLLECTION.md', import.meta.url), 'utf8')
  assert.ok(text === collectionReport(), 'Run node scripts/collection-report.mjs')
  const csv = readFileSync(new URL('../docs/collection.csv', import.meta.url), 'utf8')
  assert.ok(csv === collectionCsv(), 'Run node scripts/collection-report.mjs')
  assert.equal(csv.trim().split('\n').length, 1 + collection.length)
  for (const entry of collection) {
    assert.ok(csv.includes(entry.url))
    for (const id of entry.notes) assert.ok(csv.includes('#note/' + id))
    assert.ok(text.includes('<a id="' + entry.id + '"></a>'))
    assert.ok(text.includes(entry.url))
  }
})
