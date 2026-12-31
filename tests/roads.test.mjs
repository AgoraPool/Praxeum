import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const { roads } = JSON.parse(readFileSync(new URL('../src/verified/tables.json', import.meta.url)))
const { rows } = roads

test('Lean road funding table covers all 650 scenarios and both decisions', () => {
  assert.equal(roads.cost, 800)
  assert.equal(roads.ticket, 100)
  assert.deepEqual(roads.seeds, [0, 100, 200, 300, 400])
  assert.deepEqual(
    roads.values,
    Array.from({ length: 13 }, (_, i) => i * 25),
  )
  assert.equal(rows.length, 10)
  let decisions = 0
  for (const [neighbors, bySeed] of rows.entries()) {
    assert.equal(bySeed.length, 5)
    for (const [sponsor, byValue] of bySeed.entries()) {
      assert.equal(byValue.length, 13)
      for (const [value, scenario] of byValue.entries()) {
        const choices = [0, 100].map((pledge) => {
          // Count whole $100 commitments, then settle the escrow household by household.
          const offers = Array(neighbors)
            .fill(100)
            .concat(pledge, sponsor * 100)
          const promised = offers.reduce((total, x) => total + x, 0)
          const built = promised >= 800
          const paid = built ? pledge : 0
          const net = built ? 25 * value - paid : 0
          return {
            promised,
            built,
            paid,
            net,
            short: built ? 0 : 800 - promised,
            reserve: built ? promised - 800 : 0,
          }
        })
        assert.deepEqual(scenario.choices, choices)
        assert.equal(scenario.gain, choices[1].net - choices[0].net)
        decisions += choices.length
      }
    }
  }
  assert.equal(decisions, 1300)
})

test('the only positive incentive occurs at the threshold with value above the pledge', () => {
  for (const [n, bySeed] of rows.entries()) {
    for (const [seed, byValue] of bySeed.entries()) {
      for (const [value, { gain, choices }] of byValue.entries()) {
        assert.equal(gain > 0, n + seed === 7 && value > 4)
        if (n + seed < 7) assert.equal(gain, 0)
        if (n + seed >= 8) assert.equal(gain, -100)
        if (n + seed === 7 && value === 4) assert.equal(gain, 0)
        for (const [action, choice] of choices.entries()) {
          for (const larger of bySeed.slice(seed)) {
            if (choice.built) assert.ok(larger[value].choices[action].built)
          }
        }
      }
    }
  }
})

test('all 1,024 binary profiles agree with Lean on Nash and strict Nash equilibria', () => {
  // Flip each household's own action and recompute the project from the full
  // profile. The independent game has no sponsor and ten identical valuations.
  const payoff = (pledges, person) =>
    pledges.reduce((sum, p) => sum + p, 0) >= 800 ? 150 - pledges[person] : 0
  assert.equal(roads.equilibria.length, 11)
  let nashProfiles = 0
  let strictProfiles = 0
  for (let mask = 0; mask < 1024; mask++) {
    const pledges = Array.from({ length: 10 }, (_, i) => (mask & (1 << i) ? 100 : 0))
    const count = pledges.filter(Boolean).length
    const losses = pledges.map(
      (pledge, i) => payoff(pledges, i) - payoff(pledges.with(i, 100 - pledge), i),
    )
    const nash = losses.every((loss) => loss >= 0)
    const strict = losses.every((loss) => loss > 0)
    assert.deepEqual(roads.equilibria[count], [nash, strict], 'profile ' + mask)
    assert.equal(nash, count <= 6 || count === 8)
    assert.equal(strict, count === 8)
    if (nash) nashProfiles++
    if (strict) strictProfiles++
  }
  assert.equal(nashProfiles, 893)
  assert.equal(strictProfiles, 45)
})
