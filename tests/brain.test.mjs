import assert from 'node:assert/strict'
import test from 'node:test'
import { rightsNotes } from '../src/brain/rights.ts'
import { institutionNotes } from '../src/brain/institutions.ts'
import { planning } from '../src/brain/planning.ts'
import { historyNotes } from '../src/brain/history.ts'
import { cospaia } from '../src/brain/cospaia.ts'
import { iceland } from '../src/brain/iceland.ts'
import { empirical } from '../src/brain/empirical.ts'
import { calculation } from '../src/library/calculation.ts'
import { cyclePaper } from '../src/library/cycle-paper.ts'
import { debate } from '../src/library/debate.ts'
import { ethics } from '../src/library/ethics.ts'
import { institutions } from '../src/library/institutions.ts'
import { law } from '../src/library/law.ts'
import { method } from '../src/library/method.ts'
import { rights } from '../src/library/rights.ts'
import { levels, topics } from '../src/library/types.ts'
import metadata from '../src/verified/audit.json' with { type: 'json' }

const notes = [...rightsNotes, ...institutionNotes, ...planning, ...historyNotes]
const evidence = [...cospaia, ...iceland, ...empirical]
const noteIds = new Set(notes.map((note) => note.id))
const articles = [
  ...institutions,
  ...rights,
  ...calculation,
  ...debate,
  ...method,
  ...ethics,
  ...law,
  cyclePaper,
]
const readings = new Set(articles.map((article) => article.id))
const simulators = new Set(['ecp', 'cycle', 'menger', 'bohm-bawerk', 'mises', 'hayek', 'rothbard'])

function text(value, field) {
  assert.ok(typeof value === 'string' && value.trim(), 'Missing ' + field)
}

function list(value, field) {
  assert.ok(Array.isArray(value) && value.length, 'Empty ' + field)
}

function references(ids, valid, field) {
  list(ids, field)
  assert.equal(new Set(ids).size, ids.length, 'Duplicate target in ' + field)
  for (const id of ids) assert.ok(valid.has(id), 'Unknown ' + field + ' target ' + id)
}

test('the argument and evidence collections have distinct, addressable entries', () => {
  assert.ok(notes.length >= 32, 'Expected at least 32 notes')
  list(evidence, 'evidence archive')
  const seen = new Set()
  for (const { id, title } of [...notes, ...evidence]) {
    text(id, 'ID for ' + title)
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid ID for ' + title)
    assert.ok(!seen.has(id), 'Duplicate ID ' + id)
    seen.add(id)
  }
})

for (const note of notes) {
  test(note.id + ' has complete prose and working links to other notes', () => {
    text(note.title, 'title')
    assert.ok(topics.includes(note.topic), 'Unknown topic ' + note.topic)
    assert.ok(levels.includes(note.level), 'Unknown level ' + note.level)
    list(note.tags, 'tags')
    for (const tag of note.tags) text(tag, 'tag')

    let count = 0
    for (const field of ['claim', 'objection', 'reply', 'limit']) {
      text(note[field], field)
      // Removing valid tokens first also catches dangling or malformed brackets.
      const plain = note[field].replace(/\[\[([a-z-]+)\|([^|\[\]]+)\]\]/g, (_, id, label) => {
        assert.ok(noteIds.has(id), 'Unknown inline target ' + id + ' in ' + field)
        assert.notEqual(id, note.id, 'Inline link to itself')
        text(label, 'inline label in ' + field)
        count++
        return ''
      })
      assert.doesNotMatch(plain, /\[\[|\]\]/, 'Malformed inline link in ' + field)
    }
    assert.ok(count > 0, 'No inline links')
    list(note.next, 'follow-up questions')
    for (const pair of note.next) {
      assert.ok(Array.isArray(pair) && pair.length === 2, 'Expected a target and question')
      assert.notEqual(pair[0], note.id, 'Follow-up links to itself')
      text(pair[1], 'follow-up question')
    }
    references(
      note.next.map(([id]) => id),
      noteIds,
      'follow-up',
    )
  })

  test(note.id + ' links to available readings, simulators and proofs', () => {
    references(note.readings, readings, 'reading')
    if (note.simulator !== undefined) {
      assert.ok(simulators.has(note.simulator), 'Unknown simulator ' + note.simulator)
    }
    if (note.proof !== undefined) {
      assert.ok(Object.hasOwn(metadata.audit, note.proof), 'Unaudited theorem ' + note.proof)
    }
  })
}

for (const item of evidence) {
  test(item.id + ' has a source, valid note links and well-formed observations', () => {
    for (const field of ['title', 'author', 'year', 'url', 'locator', 'finding', 'limit']) {
      text(item[field], field)
    }
    assert.ok(
      ['Historical document', 'Historical study', 'Paper', 'Statistics'].includes(item.kind),
    )
    assert.equal(new URL(item.url).protocol, 'https:', 'Expected an HTTPS source')
    references(item.notes, noteIds, 'evidence')
    if (item.kind === 'Statistics') assert.ok(item.series, 'Statistics missing their series')
    if (item.series !== undefined) {
      const { unit, values } = item.series
      text(unit, 'series unit')
      list(values, 'observations')
      const labels = new Set()
      for (const pair of values) {
        assert.ok(Array.isArray(pair) && pair.length === 2, 'Expected a label and value')
        const [label, value] = pair
        text(label, 'observation label')
        assert.ok(!labels.has(label), 'Duplicate observation label ' + label)
        labels.add(label)
        // The archive uses each value to set a bar width relative to the maximum.
        assert.ok(Number.isFinite(value) && value >= 0, 'Invalid bar value for ' + label)
      }
    }
  })
}

test('every note is reachable from the basic case through links or objections', () => {
  const reachable = new Set(['ancap'])
  for (const id of reachable) {
    const n = notes.find((entry) => entry.id === id)
    for (const [target] of n.next) reachable.add(target)
    for (const text of [n.claim, n.reply, n.objection, n.limit]) {
      for (const [, target] of text.matchAll(/\[\[([a-z-]+)\|/g)) reachable.add(target)
    }
  }
  assert.deepEqual(reachable, noteIds)
})
