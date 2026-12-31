import assert from 'node:assert/strict'
import test from 'node:test'
import tables from '../src/verified/tables.json' with { type: 'json' }
import { housingNotes } from '../src/brain/housing.ts'
import { housingEvidence } from '../src/brain/housingEvidence.ts'
import { translateCzech, linkedSegments } from '../src/translation/czech.ts'
import { articles } from './repository.mjs'
import { collection } from '../src/collection/index.ts'

test('all 7,161 Lean rental scenarios reconcile the block and the construction threshold', () => {
  const { housing } = tables
  assert.equal(housing.length, 21)
  for (const [extra, removals] of housing.entries()) {
    assert.equal(removals.length, 11)
    for (const [removed, additions] of removals.entries()) {
      assert.equal(additions.length, 31)
      for (const [added, row] of additions.entries()) {
        const [stock, renewals, available, threshold] = row
        assert.deepEqual(row, [
          100 + added - removed,
          70 + extra,
          30 + added - removed - extra,
          removed + extra,
        ])
        assert.equal(renewals + available, stock)
        assert.equal(available === 30, added === threshold)
        assert.equal(stock > 100 && available < 30, removed < added && added < threshold)
        assert.equal(additions[threshold][2], 30)
      }
    }
  }
})

test('housing questions, citations and evidence are linked and available in Czech offline', () => {
  const keys = new Set(housingNotes.map((n) => n.id))
  for (const n of housingNotes) {
    const a = articles.find((a) => a.id === n.id)
    assert.ok(a?.notes.includes(n.id))
    assert.ok(housingEvidence.some((r) => r.notes.includes(n.id)))
    for (const t of [
      n.title,
      n.claim,
      n.objection,
      n.limit,
      ...n.next.map(([, title]) => title),
      ...a.sources.map((s) => s.note),
    ])
      assert.ok(translateCzech(t), t)
    for (const t of n.reply.split(/\[\[[a-z-]+\|([^\]]+)\]\]/g))
      if (t) assert.ok(linkedSegments.get(t), t)
    assert.ok(a.sources.some((s) => collection.some((w) => w.url === s.url)))
  }
  for (const r of housingEvidence) {
    assert.ok(r.notes.some((k) => keys.has(k)))
    for (const t of [
      r.title,
      r.locator,
      r.finding,
      r.limit,
      ...(r.series ? [r.series.unit, ...r.series.values.map(([name]) => name)] : []),
    ])
      assert.ok(translateCzech(t), t)
  }
})
