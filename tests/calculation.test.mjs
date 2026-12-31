import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const file = new URL('../src/verified/tables.json', import.meta.url)
const { ecp } = JSON.parse(readFileSync(file, 'utf8'))
const bridgeBid = (i) => 32 - 2 * i
const bridges = Array.from({ length: 8 }, (_, i) => bridgeBid(i))

function* scenarios() {
  assert.equal(ecp.length, 9)
  for (const [t, byBenefit] of ecp.entries()) {
    assert.equal(byBenefit.length, 5)
    for (const [e, byCap] of byBenefit.entries()) {
      assert.equal(byCap.length, 9)
      for (const [c, row] of byCap.entries()) {
        yield { t, e, c, row, label: `bids=${t}, benefit=${e}, capacity=${c}` }
      }
    }
  }
}

// Sum the eight chosen bids for every feasible split, then search the full list.
function schedule(index, cap) {
  const rail = Array.from({ length: cap }, (_, i) => 16 + 4 * index - 2 * i)
  const scores = Array.from({ length: cap + 1 }, (_, x) => {
    const selected = rail.slice(0, x).concat(bridges.slice(0, 8 - x))
    return selected.reduce((total, bid) => total + bid, 0)
  })
  const maximum = Math.max(...scores)
  const best = scores.indexOf(maximum)
  assert.equal(best, scores.lastIndexOf(maximum), 'Expected a unique best split')
  return { rail, scores, best, maximum }
}

function internal(price, cap) {
  const reserved = bridges.filter((bid) => bid > price).length
  return Math.min(8 - reserved, cap)
}

test('all 405 scenarios value every feasible split and report the exact social loss', () => {
  for (const { t, e, c, row, label } of scenarios()) {
    const market = schedule(t, c)
    const social = schedule(t + e, c)
    const expected = market.scores.map((value, x) => {
      const benefit = 4 * e * x
      assert.equal(social.scores[x], value + benefit, label)
      return [value, value + benefit, social.maximum - social.scores[x]]
    })
    assert.deepEqual(row.scores, expected, label)
    assert.equal(row.best, social.best, label)
    assert.equal(row.scores[market.best][2] > 0, e > 0 && t < c, label)
  }
})

test('every quote supports the chosen bids and the internal bridge cutoff', () => {
  for (const { t, e, c, row, label } of scenarios()) {
    assert.equal(row.quota, Math.min(4, c), label)
    assert.equal(row.frozen, internal(24, c), label)
    assert.equal(row.markets.length, 3, label)
    for (const [i, index] of [t, 4, t + e].entries()) {
      const { rail, best } = schedule(index, c)
      // Extend the bridge schedule by one bid when all eight lots go to bridges.
      const price = bridgeBid(8 - best)
      assert.deepEqual(row.markets[i], [best, price, internal(price, c)], label)
      assert.equal(internal(price, c), best, label)
      for (const [bids, chosen] of [
        [rail, best],
        [bridges, 8 - best],
      ]) {
        assert.ok(
          bids.slice(0, chosen).every((bid) => bid >= price),
          label,
        )
        assert.ok(
          bids.slice(chosen).every((bid) => bid <= price),
          label,
        )
      }
    }
  }
})

test('local reports move only to a better neighbor and reach the reported optimum', () => {
  for (const { t, e, c, row, label } of scenarios()) {
    assert.equal(row.reports.length, 2, label)
    for (const [i, index] of [t + e, t].entries()) {
      const { scores, best } = schedule(index, c)
      const expected = [Math.min(4, c)]
      for (let round = 1; round <= 4; round++) {
        const x = expected.at(-1)
        const better = [x - 1, x + 1].filter((y) => y >= 0 && y <= c && scores[y] > scores[x])
        assert.ok(better.length <= 1, label)
        expected.push(better[0] ?? x)
      }
      assert.deepEqual(row.reports[i], expected, label)
      assert.equal(row.reports[i][4], best, label)
    }
  }
})

test('the same split in both indistinguishable states loses at least eight points in one', () => {
  const low = ecp[2][0][8]
  const high = ecp[6][0][8]
  for (let x = 0; x <= 8; x++) {
    assert.ok(Math.max(low.scores[x][2], high.scores[x][2]) >= 8, `Rail lots=${x}`)
  }
  assert.equal(low.scores[4][2], 8)
  assert.equal(high.scores[4][2], 8)
})
