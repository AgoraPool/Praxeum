import test from 'node:test'
import assert from 'node:assert/strict'
import { articles } from './repository.mjs'
import { critiques, critiqueTopics, findNote, incoming, evidence } from '../src/brain/data.ts'
import { critiqueKinds } from '../src/brain/types.ts'
import tables from '../src/verified/tables.json' with { type: 'json' }
import metadata from '../src/verified/audit.json' with { type: 'json' }

test('each critique names a test, a linked reading and traceable local references', () => {
  assert.ok(critiqueTopics.length >= 4)
  assert.ok(critiques.length >= 16)
  assert.equal(new Set(critiques.map((n) => n.prompt)).size, critiques.length)
  assert.deepEqual(new Set(critiques.map((n) => n.kind)), new Set(critiqueKinds))
  for (const n of critiques) {
    assert.equal(findNote(n.id), n)
    assert.ok(!n.article, 'Editorial critiques must remain independent of signed revisions')
    assert.ok(n.prompt && n.test && n.test !== n.limit, n.id)
    assert.ok(incoming(n).length, n.id)
    assert.ok(
      evidence.some((record) => record.notes.includes(n.id)),
      n.id + ' needs an evidence record',
    )
    const reading = articles.find((a) => a.id === n.readings[0])
    assert.ok(reading?.notes.includes(n.id), n.id)
    assert.ok(n.sourceNumbers.length >= 2, n.id)
    assert.equal(new Set(n.sourceNumbers).size, n.sourceNumbers.length)
    for (const i of n.sourceNumbers) {
      assert.ok(Number.isInteger(i) && reading.sources[i - 1]?.note, n.id + ' bad reference ' + i)
    }
  }
})

test('the six worked examples cover every exported input and the exact switching points', () => {
  const models = {
    'fire-service': ['dispatch_cover', 41, 20, (x) => [90000 + 1000 * x, 110000]],
    'welfare-comparisons': ['ranking_switch', 6, 1, (x) => [2, x + 1]],
    predation: ['recoupment', 9, 4, (q) => [30 * q, 120]],
    cartels: ['patience', 100, 50, (p) => [600, 1000 - 8 * p]],
    charity: ['replacement', 151, 100, (x) => [x, 100]],
    insurance: ['enrollment', 101, 60, (n) => [60000 + 600 * n, 90000 + 100 * n]],
  }
  assert.ok(Object.hasOwn(metadata.audit, 'Debate.ordinal_conflict'))
  assert.deepEqual(Object.keys(tables.examples).sort(), Object.keys(models).sort())
  for (const [id, [theorem, count, cutoff, expected]] of Object.entries(models)) {
    const name = 'Debate.' + theorem
    assert.ok(Object.hasOwn(metadata.audit, name))
    assert.equal(findNote(id).proof, name)
    assert.equal(tables.examples[id].length, count)
    for (let i = 0; i < count; i++) {
      const row = tables.examples[id][i]
      assert.deepEqual(row, expected(i), id + ' at ' + i)
      assert.equal(
        Math.sign(row[0] - row[1]),
        Math.sign(id === 'welfare-comparisons' ? cutoff - i : i - cutoff),
      )
    }
  }
})
