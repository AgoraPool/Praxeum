import test from 'node:test'
import assert from 'node:assert/strict'
import previous from '../docs/coverage-328f123.json' with { type: 'json' }
import tables from '../src/verified/tables.json' with { type: 'json' }
import meta from '../src/verified/audit.json' with { type: 'json' }
import { caseIndex, caseIds } from '../src/simulators/caseIndex.ts'
import { caseText } from '../src/simulators/caseText.ts'
import { caseCs } from '../src/translation/caseCs.ts'
import { translateCzech, linkedSegments } from '../src/translation/czech.ts'
import { builtinNotes, evidence } from '../src/brain/data.ts'
import { collection } from '../src/collection/index.ts'
import { validSlug } from '../src/nostr/events.ts'
import { articles } from './repository.mjs'
import { measureCoverage, thin } from '../scripts/coverage.mjs'

// A separate calculation in displayed units, including a direct enumeration
// of strict orders rather than the Lean score test.
function compare(id, [x, y, z, w]) {
  switch (id) {
    case 'coin-sale':
      return [x - y - z, 15, y + z]
    case 'first-receipt':
      return [y - x, z, y - x + z]
    case 'grain-carry':
      return [z * (10 - y) * x, 45 * z, z * (10 - y)]
    case 'basin-budget': {
      const used = (10 + x) * (10 - y)
      return [z - used, z - 100, used]
    }
    case 'orchard-sale':
      return [(x * y) / 100, z, y - z]
    case 'learning-cost':
      return [x + y - z - 3, 0, y - z]
    case 'hiring-cost':
      return [z, x * (y + 1) - 10 * y, z - x]
    case 'job-openings': {
      const end = Math.min(100 + y, 90 + x + z)
      return [end - 90 - x, 10, end]
    }
    case 'wage-bargain': {
      const before = 100 + x
      const after = 100 - z + (x * (200 - y - (100 - z))) / 100
      return [before - after, y, 200 - before - (200 - y - after)]
    }
    case 'pension-gap': {
      const cash = y * 20 + z - x * y
      return [cash, 60, Math.max(0, 60 - cash)]
    }
    case 'gallery-gifts': {
      const net = 100 + (x * (100 - y)) / 100 + z
      return [net, 100, net - x]
    }
    case 'award-limit':
      return [Math.min(x * y, x * z) / 100, 100, Math.min(y, z)]
    case 'policy-trends':
      return [y, z + 10 + x, y - z - 10]
    case 'invited-route': {
      const path = Boolean(y || z)
      return [path, x && path, x && path && !w].map(Number)
    }
    case 'repair-invoice':
      return [!x, !x && y && z, w].map(Number)
    case 'moral-patients':
      return [x, y, z, Math.max(x, y, z)]
    case 'reading-rights': {
      const possible = ['NAB', 'NBA', 'ANB', 'ABN', 'BNA', 'BAN'].map((s) => {
        const above = (a, b) => s.indexOf(a) < s.indexOf(b)
        return Number((!x || above('N', 'A')) && (!y || above('B', 'N')) && (!z || above('A', 'B')))
      })
      return [possible.reduce((a, b) => a + b), ...possible]
    }
    default:
      assert.fail('No independent calculation for ' + id)
  }
}

test('Lean domains, controls and all 16,330 investigation rows agree with independent calculations', () => {
  let total = 0
  assert.deepEqual(Object.keys(tables.investigations).sort(), [...caseIds].sort())
  for (const item of caseIndex) {
    const { id, proof, prefix } = item
    const text = caseText[id]
    assert.ok(Object.hasOwn(meta.audit, proof))
    assert.ok(Object.keys(meta.audit).filter((t) => t.startsWith(prefix)).length >= 2, proof)
    assert.equal(validSlug(id), false)
    const { axes, rows } = tables.investigations[id]
    assert.equal(axes.length, text.labels.length, id)
    for (const axis of axes) {
      assert.ok(axis.length >= 2)
      const step = axis[1] - axis[0]
      assert.ok(step > 0)
      assert.ok(axis.every((v, i) => v === axis[0] + step * i))
    }
    for (const [, values] of text.presets) {
      assert.equal(values.length, axes.length)
      assert.ok(
        axes.every((a, i) => a.includes(values[i])),
        id,
      )
    }
    const inputs = axes.reduce((all, axis) => all.flatMap((v) => axis.map((x) => [...v, x])), [[]])
    assert.equal(rows.length, inputs.length)
    inputs.forEach((v, i) =>
      assert.deepEqual(
        rows[i],
        compare(id, v).map((x) => x || 0),
        id + ' ' + v,
      ),
    )
    total += rows.length
  }
  assert.equal(total, 16330)
})

test('the 17 previously thin questions have their own reading, both source languages and a model', () => {
  assert.equal(previous.filter(thin).length, 17)
  assert.deepEqual(
    previous
      .filter(thin)
      .map((r) => r.id)
      .sort(),
    caseIndex.map((c) => c.note).sort(),
  )
  const coverage = measureCoverage()
  assert.deepEqual(coverage.filter(thin), [])
  const check = (text) => {
    for (const fragment of text.split(/\[\[[a-z-]+\|([^\]]+)\]\]/g))
      if (fragment) assert.ok(linkedSegments.has(fragment) || translateCzech(fragment), fragment)
  }
  for (const [text, cs] of Object.entries(caseCs)) assert.equal(translateCzech(text), cs, text)
  for (const item of caseIndex) {
    const n = builtinNotes.find((n) => n.id === item.note)
    const a = articles.find((a) => a.id === item.article)
    const c = coverage.find((r) => r.id === item.note)
    assert.ok(c.readings >= 2 && c.records >= 2 && c.cs > 0 && c.en > 0, item.note)
    assert.equal(n.simulator, item.id)
    assert.equal(n.proof, item.proof)
    assert.ok(a.notes.includes(n.id))
    assert.ok(a.sections.length >= 4 && a.sources.length >= 3, item.article)
    const works = collection.filter(
      (w) => w.notes.includes(n.id) && a.sources.some((s) => s.url === w.url),
    )
    assert.ok(
      works.some((w) => ['study', 'paper'].includes(w.kind)),
      item.article,
    )
    const records = evidence.filter(
      (r) => r.notes.includes(n.id) && a.sources.some((s) => s.url === r.url),
    )
    assert.ok(records.length, item.article)
    for (const r of records)
      for (const text of [
        r.title,
        r.locator,
        r.finding,
        r.limit,
        ...(r.series ? [r.series.unit, ...r.series.values.map(([t]) => t)] : []),
      ])
        check(text)
    for (const text of [
      n.title,
      n.claim,
      n.reply,
      n.limit,
      n.objection,
      n.prompt,
      n.test,
      ...n.next.map(([, t]) => t),
      ...a.sources.map((s) => s.note),
    ])
      check(text)
    const t = caseText[item.id]
    for (const text of [
      t.title,
      t.intro,
      t.method,
      t.limit,
      ...t.labels,
      ...t.explain,
      ...t.results,
      ...t.presets.map(([label]) => label),
    ])
      check(text)
  }
})
