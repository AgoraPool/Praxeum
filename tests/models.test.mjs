import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')
const tables = JSON.parse(read('src/verified/tables.json'))
const { audit, version, sourceHash } = JSON.parse(read('src/verified/audit.json'))

test('the audit covers the current Lean sources and only standard axioms', () => {
  const pinned = read('lean-toolchain').trim().split(':v')[1]
  assert.ok(version.includes(`version ${pinned},`))
  const digest = createHash('sha256')
  const names = []
  const files = readdirSync(new URL('Economics/', root))
    .filter((f) => f.endsWith('.lean'))
    .sort()
  for (const file of files) {
    const source = read('Economics/' + file)
    digest.update(source)
    for (const [, name] of source.matchAll(/^theorem (\w+)\b/gm)) {
      names.push(file.slice(0, -5) + '.' + name)
    }
  }
  digest.update(read('Economics.lean')).update(read('Export.lean'))
  assert.equal(sourceHash, digest.digest('hex'), 'Stale audit. Run npm run proofs.')
  assert.ok(names.length > 0)
  assert.deepEqual(Object.keys(audit).sort(), names.sort())
  for (const [theorem, axioms] of Object.entries(audit)) {
    assert.ok(Array.isArray(axioms))
    for (const axiom of axioms) {
      assert.ok(
        ['propext', 'Classical.choice', 'Quot.sound'].includes(axiom),
        `${theorem} uses ${axiom}`,
      )
    }
  }
})

// Check every index, including boundaries, and report the exact input on failure.
function checkTable(table, dimensions, expected, indices = []) {
  if (indices.length === dimensions.length) {
    assert.deepEqual(table, expected(...indices), `Inputs [${indices}]`)
    return
  }
  assert.ok(Array.isArray(table))
  assert.equal(table.length, dimensions[indices.length], `Shape at [${indices}]`)
  table.forEach((row, i) => checkTable(row, dimensions, expected, [...indices, i]))
}

test('Menger uses the least priority served, preserving labels and ties', () => {
  const examples = read('Economics/Examples.lean')
  const goods = ['water', 'grain', 'firewood'].map((good) => {
    const list = examples.split(`def ${good} : Uses := [`)[1].split(']')[0]
    return Array.from(list.matchAll(/\("([^"]+)",\s*(\d+)\)/g), ([, label, score]) => [
      label,
      Number(score),
    ])
  })
  checkTable(tables.goods, [3, 10], (g, i) => {
    const served = goods[g].slice(0, i + 1)
    return [goods[g][i][0], Math.min(...served.map(([, score]) => score))]
  })
})

test('Böhm-Bawerk discounts $100 exactly before rounding down to cents', () => {
  checkTable(tables.capital, [21, 11], (rate, years) => {
    const t = BigInt(years)
    return Number((10_000n * 100n ** t) / BigInt(100 + rate) ** t)
  })
})

test('Mises requires an offer strictly between the two thresholds', () => {
  checkTable(tables.exchange, [21, 21, 21], (buyer, seller, offer) => [
    buyer - offer,
    [offer - seller, seller < offer && offer < buyer],
  ])
})

test('Hayek aggregates two independent, nonnegative demands', () => {
  checkTable(tables.prices, [21, 21, 21], (a, b, price) => {
    const x = Math.max(0, a - price)
    const y = Math.max(0, b - price)
    return [x, [y, x + y]]
  })
})

test('Rothbard plots schedules at the cap and measures shortage at the posted price', () => {
  checkTable(tables.ceiling, [16, 21], (e, cap) => {
    const posted = Math.min(e, cap)
    const shortage = 2 * (e - posted)
    return [Math.max(0, 2 * e - cap), [cap, [posted, shortage]]]
  })
})
