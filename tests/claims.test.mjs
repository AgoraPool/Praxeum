import test from 'node:test'
import { readFileSync } from 'node:fs'
import { claimReport } from '../scripts/claim-report.mjs'
import assert from 'node:assert/strict'
import { articles } from './repository.mjs'
import { claims, claimById, groups, filterClaims, historyGroup } from '../src/brain/claimData.ts'
import { evidence } from '../src/brain/data.ts'
import { collection } from '../src/collection/index.ts'
import { translateCzech } from '../src/translation/czech.ts'

test('debate positions have distinct stable destinations and bilingual search terms', () => {
  assert.equal(claimById.size, claims.length)
  assert.equal(new Set(claims.map((c) => c.title)).size, claims.length)
  assert.deepEqual(new Set(claims.map((c) => c.group)), new Set(groups))
  for (const [q, id] of [
    ['prazske jaro', 'prague-reform'],
    ['nep lenin', 'lenin-retreat'],
    ['Hladomor Ukrajina', 'grain-famine'],
    ['Mao Ce-tung', 'mao-leap'],
    ['Nyerere', 'ujamaa-villages'],
    ['Trockij', 'real-socialism'],
    ['vykořisťování', 'marx-value'],
    ['kubanske zdravotnictvi', 'cuba-health'],
    ['Kardelj', 'tito-enterprises'],
    ['Meidner', 'swedish-funds'],
    ['Holodomor', 'grain-famine'],
    ['Stalin tanks', 'stalin-industry'],
    ['irsky hladomor', 'irish-famine'],
    ['Engels zbidacovani', 'industrial-wages'],
    ['HOLC', 'redlining'],
    ['Bengal Churchill', 'bengal-famine'],
    ['Piketty dedictvi', 'wealth-dynasties'],
    ['Pinochet Chile', 'chile-reforms'],
    ['United Fruit Arbenz', 'capital-coups'],
    ['unequal exchange', 'unequal-exchange'],
    ['CO2 nerust', 'carbon-growth'],
    ['russia shock', 'russian-privatization'],
  ])
    assert.ok(
      filterClaims('', q).some((c) => c.id === id),
      q,
    )
  assert.equal(filterClaims(groups[0], 'Kardelj').length, 0)
})

test('history cases pair distinct journal sources with Czech guidance and traceable evidence', () => {
  const history = filterClaims(historyGroup, '')
  assert.ok(history.length >= 18)
  const urls = new Set()
  for (const c of history) {
    const a = articles.find((a) => a.id === c.id)
    assert.ok(c.comparison && c.featured)
    assert.ok(translateCzech(c.comparison.guide))
    for (const record of [c.record, c.comparison.record]) {
      const e = evidence.find((e) => e.id === record)
      const work = collection.find((w) => w.url === e.url)
      assert.ok(work && ['study', 'paper'].includes(work.kind), record)
      assert.equal(work.year, e.year, record)
      assert.ok(
        a.sources.some((s) => s.url === e.url && s.year === e.year),
        record,
      )
      assert.ok(
        a.notes.some((id) => e.notes.includes(id)),
        record,
      )
      assert.ok(!urls.has(e.url), e.url)
      urls.add(e.url)
      for (const value of [e.title, e.locator, e.finding, e.limit, c.comparison.guide])
        assert.ok(translateCzech(value) && translateCzech(value) !== value, value)
    }
  }
})
for (const c of claims)
  test(c.id + ' ties the reply to its own sources, findings and limits in both languages', () => {
    const a = articles.find((a) => a.id === c.id)
    const e = evidence.find((e) => e.id === c.record)
    assert.ok(a && e, c.id)
    assert.ok(
      a.sources.some((s) => s.url === e.url),
      e.title,
    )
    assert.ok(!(c.reply ?? a.answer).includes('['), c.id)
    const text = [
      c.group,
      c.title,
      c.question,
      c.defense,
      c.reply ?? a.answer,
      e.title,
      e.locator,
      e.finding,
      e.limit,
    ]
    if (c.featured) {
      assert.ok(a.sections.length >= 4)
      assert.ok(a.notes.some((id) => e.notes.includes(id)))
      const works = collection.filter((w) => a.sources.some((s) => s.url === w.url))
      assert.ok(works.length >= 3, a.id)
      assert.ok(works.some((w) => w.notes.some((n) => a.notes.includes(n))))
      text.push(...a.sources.map((s) => s.note))
    }
    for (const s of text) assert.ok(translateCzech(s) && translateCzech(s) !== s, s)
  })

test('the bilingual debate companion matches the published cases', () => {
  const report = claimReport()
  assert.doesNotMatch(report, /undefined/)
  assert.ok(
    readFileSync(new URL('../docs/CLAIMS.md', import.meta.url), 'utf8') === report,
    'Run node scripts/claim-report.mjs',
  )
})
