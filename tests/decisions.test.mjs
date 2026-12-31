import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { additions, coverageReport, measureCoverage, priority } from '../scripts/coverage.mjs'
import { articles } from './repository.mjs'
import { builtinNotes, evidence } from '../src/brain/data.ts'
import { collection } from '../src/collection/index.ts'
import { linkedSegments, translateCzech } from '../src/translation/czech.ts'
import { decisionCs } from '../src/translation/decisionCs.ts'
import { discoveryEvidence } from '../src/brain/discoveryEvidence.ts'
import { exitEvidence } from '../src/brain/exitEvidence.ts'
import { rightsEvidence } from '../src/brain/rightsEvidence.ts'
import tables from '../src/verified/tables.json' with { type: 'json' }
import metadata from '../src/verified/audit.json' with { type: 'json' }

test('all 1,050 Lean workshop states agree with both contingent choices and both regrets', () => {
  let count = 0
  for (let lo = 0; lo <= 4; lo++)
    for (let hi = 5; hi <= 14; hi++)
      for (let p = 0; p <= 100; p += 5) {
        ++count
        const [expected, info, stayRegret, expandRegret] = tables.ambiguity[lo][hi - 5][p / 5]
        const weak = 100 - p
        assert.equal(expected, weak * lo + p * hi)
        assert.equal(expected >= 400, p * (hi - 4) >= weak * (4 - lo))
        assert.equal(info, Math.min(p * (hi - 4), weak * (4 - lo)))
        assert.equal(stayRegret, Math.max(0, lo - 4, hi - 4))
        assert.equal(expandRegret, Math.max(0, 4 - lo, 4 - hi))
        assert.equal(expandRegret <= stayRegret, lo + hi >= 8)
      }
  assert.equal(count, 1050)
})

test('all 1,859 Lean partitions reconcile, reverse on swapping sides and have a unique affordable transfer if feasible', () => {
  let count = 0
  for (let n = 1; n < 12; n++)
    for (let a = 0; a <= 120; a += 10)
      for (let d = 0; d <= 72; d += 6) {
        ++count
        const [x, y, t, finalA, finalB] = tables.division[n - 1][a / 10][d / 6]
        assert.equal(x, a - d)
        assert.equal(y, 120 - a - (72 - d))
        assert.equal(x + y, 48)
        assert.equal(x - t, finalA)
        assert.equal(y + t, finalB)
        assert.equal(finalA * (12 - n), finalB * n)
        assert.deepEqual(tables.division[11 - n][12 - a / 10][12 - d / 6], [
          y,
          x,
          -t || 0,
          finalB,
          finalA,
        ])
        const possible = []
        for (let cash = -12; cash <= 12; cash++)
          if (x - cash === 4 * n && y + cash === 4 * (12 - n)) possible.push(cash)
        assert.deepEqual(possible, Math.abs(t) <= 12 ? [t] : [])
      }
  assert.equal(count, 1859)
})

test('the coverage audit is current and the six priorities have bilingual sources and research', () => {
  assert.deepEqual(priority.map((r) => r.id).sort(), Object.keys(additions).sort())
  assert.ok(
    readFileSync(new URL('../docs/COVERAGE.md', import.meta.url), 'utf8') === coverageReport(),
    'Run node scripts/coverage.mjs',
  )
  const rows = measureCoverage()
  assert.equal(rows.length, builtinNotes.length)
  for (const [id, slug] of Object.entries(additions)) {
    const row = rows.find((r) => r.id === id)
    assert.ok(row.readings >= 2 && row.records >= 2 && row.cs && row.en, id)
    if (row.proof) assert.ok(metadata.audit[row.proof], row.proof)
    const note = builtinNotes.find((n) => n.id === id)
    const article = articles.find((a) => a.id === slug)
    assert.ok(article.notes.includes(id))
    assert.ok(
      article.sources.some((s) => collection.some((w) => w.url === s.url && w.notes.includes(id))),
      slug,
    )
    assert.ok(
      article.sources.some((s) => evidence.some((e) => e.url === s.url && e.notes.includes(id))),
      slug,
    )
    for (const text of [
      note.title,
      note.claim,
      note.prompt,
      note.objection,
      note.reply,
      note.limit,
      note.test,
      ...note.next.map(([, title]) => title),
      ...article.sources.map((s) => s.note),
    ])
      for (const fragment of text.split(/\[\[[a-z-]+\|([^\]]+)\]\]/g))
        if (fragment) assert.ok(linkedSegments.get(fragment) || translateCzech(fragment), fragment)
  }
  for (const r of [...discoveryEvidence, ...exitEvidence, ...rightsEvidence]) {
    for (const text of [
      r.title,
      r.locator,
      r.finding,
      r.limit,
      ...(r.series ? [r.series.unit, ...r.series.values.map(([name]) => name)] : []),
    ])
      assert.ok(translateCzech(text), text)
  }
  for (const [en, cs] of Object.entries(decisionCs)) assert.equal(translateCzech(en), cs, en)
})
