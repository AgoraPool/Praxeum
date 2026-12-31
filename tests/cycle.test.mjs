import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const file = new URL('../src/verified/tables.json', import.meta.url)
const { cycle } = JSON.parse(readFileSync(file, 'utf8'))
const projects = Array.from({ length: 12 }, (_, i) => i + 1)

// Find the first affordable quote by trying each rate and counting qualifying yields.
function clearMarket(loans) {
  for (let quote = 0; quote <= 12; quote++) {
    const funded = projects.filter((yieldRate) => yieldRate > quote)
    if (funded.length <= loans) return { quote, funded }
  }
  assert.fail('Even a quote of 12 should have cleared the market')
}

function checkPath(path, credit, saving, later) {
  assert.equal(path.length, 13)
  let cohort = []
  for (const [q, row] of path.entries()) {
    const expansion = q < 4 ? q / 4 : 1
    const rollover = q > 8 ? (q - 8) / 4 : 0
    const durable = 4 + Math.floor(saving * expansion)
    const fresh = later * rollover
    const temporary = credit * (q <= 8 ? expansion : 1 - rollover)
    // Replacement savings and expiring credit share a pool before rounding.
    const sustainable = clearMarket(durable + Math.floor(fresh))
    const market = clearMarket(durable + Math.floor(temporary + fresh))
    if (q <= 4) cohort = market.funded
    const live = cohort.filter((y) => market.funded.includes(y))
    const exposed = live.filter((y) => !sustainable.funded.includes(y))
    const closed = cohort.filter((y) => !market.funded.includes(y))
    const label = `credit=${credit}, saving=${saving}, later=${later}, Q${q}`
    assert.deepEqual(
      row,
      [
        sustainable.quote,
        market.quote,
        sustainable.funded.length,
        live.length,
        exposed.length,
        closed.length,
        cohort.length,
      ],
      label,
    )
  }
}

test('all 729 funding paths match individual project decisions in all 13 quarters', () => {
  assert.equal(cycle.length, 9)
  for (const [credit, bySaving] of cycle.entries()) {
    assert.equal(bySaving.length, 9)
    for (const [saving, byLater] of bySaving.entries()) {
      assert.equal(byLater.length, 9)
      for (const [later, path] of byLater.entries()) checkPath(path, credit, saving, later)
    }
  }
})

test('late saving needs to replace only credit that actually funded a project', () => {
  for (const [credit, bySaving] of cycle.entries()) {
    for (const [saving, byLater] of bySaving.entries()) {
      const needed = Math.min(credit, 12 - (4 + saving))
      for (const [later, path] of byLater.entries()) {
        const [, , , , peakExposure] = path[4]
        const [, , , live, exposed, closed, starts] = path[12]
        const label = `credit=${credit}, saving=${saving}, later=${later}`
        assert.equal(peakExposure, needed, label)
        assert.equal(closed, Math.max(0, needed - later), label)
        assert.equal(closed === 0, later >= needed, label)
        assert.equal(exposed, 0, label)
        assert.equal(live + closed, starts, label)
      }
    }
  }
})

test('equal loans generate the same boom whether financed by saving or temporary credit', () => {
  const portfolio = ([, quote, , live, , , starts]) => [quote, live, starts]
  for (let lots = 0; lots <= 8; lots++) {
    const saved = cycle[0][lots][0]
    const borrowed = cycle[lots][0][0]
    assert.deepEqual(saved.slice(0, 9).map(portfolio), borrowed.slice(0, 9).map(portfolio))
    assert.deepEqual(portfolio(saved[12]), portfolio(saved[4]))
    assert.equal(saved[12][5], 0)
    assert.equal(borrowed[12][5], lots)
  }
})
