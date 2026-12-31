import test from 'node:test'
import assert from 'node:assert/strict'
import { debates } from '../src/brain/debates.ts'
import {
  builtinNotes,
  notes,
  syncArticleNotes,
  outgoing,
  incoming,
  evidence,
  findNote,
} from '../src/brain/data.ts'
import { articles } from './repository.mjs'
import { levels } from '../src/library/types.ts'
import { parseBody } from '../src/nostr/article.ts'
import audit from '../src/verified/audit.json' with { type: 'json' }
import tables from '../src/verified/tables.json' with { type: 'json' }

test('guided debate routes and all supporting claims resolve', () => {
  const validIds = new Set()
  for (const d of debates) {
    assert.ok(!validIds.has(d.id))
    assert.match(d.id, /^[a-z-]+$/)
    validIds.add(d.id)
    assert.ok(levels.includes(d.level))
    assert.ok(d.finding && d.open && d.summary && d.title)
    assert.ok(d.cases.length > 1)
    assert.equal(new Set(d.cases.map((c) => c.note)).size, d.cases.length)
    for (const c of d.cases) {
      const path = d.id + '/' + c.note
      assert.ok(findNote(c.note) && c.label && c.question && c.situation, path)
      assert.ok(c.options[c.best], path)
      assert.equal(c.options.length, 3)
      assert.equal(new Set(c.options.map(([label]) => label)).size, c.options.length)
      for (const [label, text] of c.options) assert.ok(label && text, path)
      assert.ok(c.source || c.reading || c.proof, path)
      if (c.proof) assert.ok(audit.audit[c.proof], path + ' ' + c.proof)
      if (c.source)
        assert.ok(
          evidence.some((r) => r.id === c.source),
          path + ' ' + c.source,
        )
      if (c.reading)
        assert.ok(
          articles.some((a) => a.id === c.reading),
          path + ' ' + c.reading,
        )
      if (c.model)
        assert.ok(
          builtinNotes.some((n) => n.simulator === c.model),
          path + ' ' + c.model,
        )
    }
  }
})

test('the three debate examples open the corresponding Lean road funding rows', () => {
  const scenarios = debates.find((d) => d.id === 'roads').cases.filter((c) => c.scenario)
  const { roads } = tables
  const observations = scenarios.map((c) => {
    const [n, seed, value, choice] = c.scenario.split('-').map(Number)
    const row = roads.rows[n][roads.seeds.indexOf(seed)][roads.values.indexOf(value)]
    return [c.note, row.gain, row.choices[choice].net, row.choices[choice].built]
  })
  assert.deepEqual(observations, [
    ['pivotal-pledge', 50, 50, true],
    ['free-rider', -100, 150, true],
    ['public-goods', 0, 0, false],
  ])
})

test('article questions add and retract graph edges without shadowing a built-in node', () => {
  const brain = {
    title: 'Can the bridge pay for itself?',
    claim: 'Only if the tolls cover its cost.',
    objection: 'What about traffic?',
    reply: 'Only paid trips count.',
    limit: 'Demand is uncertain.',
  }
  const a = parseBody(
    'roads',
    { title: 'Roads', brain, notes: ['roads', 'monopoly'] },
    'A crossing has a cost.',
  )
  const base = findNote('roads')
  try {
    syncArticleNotes([a])
    assert.equal(findNote('roads'), base)
    const node = findNote('article-roads')
    assert.deepEqual(
      outgoing(node).map((n) => n.id),
      a.notes,
    )
    assert.equal(node.title, brain.title)
    assert.ok(incoming(base).includes(node))
    syncArticleNotes([
      { ...a, notes: ['monopoly'], brain: { ...brain, title: 'A revised question' } },
    ])
    assert.equal(findNote('article-roads').title, 'A revised question')
    assert.ok(!incoming(base).some((n) => n.id === 'article-roads'))
    assert.equal(notes.length, builtinNotes.length + 1)
  } finally {
    syncArticleNotes([])
  }
  assert.equal(findNote('article-roads'), undefined)
  assert.deepEqual(notes, builtinNotes)
})
