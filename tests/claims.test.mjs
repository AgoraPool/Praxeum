import test from 'node:test'
import { readFileSync } from 'node:fs'
import { claimReport } from '../scripts/claim-report.mjs'
import { costReport } from '../scripts/cost-report.mjs'
import assert from 'node:assert/strict'
import { articles } from './repository.mjs'
import {
  claims,
  claimById,
  groups,
  filterClaims,
  historyGroup,
  costGroup,
  costTopics,
} from '../src/brain/claimData.ts'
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
    ['Federici neplacena pece', 'unpaid-care'],
    ['gender wage gap', 'care-penalty'],
    ['kolektivni vychova', 'care-services'],
    ['rodicovsky prispevek', 'czech-leave'],
    ['kena kolonialni dane', 'hut-tax'],
    ['corvee', 'labor-tax'],
    ['Multatuli', 'java-sugar'],
    ['Potosi Mariategui', 'andean-mita'],
    ['Du Bois', 'convict-leasing'],
    ['fiscal multiplier', 'austerity-slump'],
    ['Kalecki', 'austerity-inequality'],
    ['Fraser social care', 'austerity-health'],
    ['recka dluhova krize', 'greek-bonds'],
  ])
    assert.ok(
      filterClaims('', q).some((c) => c.id === id),
      q,
    )
  assert.equal(filterClaims(groups[0], 'Kardelj').length, 0)
})

test('the three Who pays? sections cover every case once and keep searches scoped', () => {
  const all = filterClaims(costGroup, '')
  assert.ok(all.length >= 13)
  const sections = costTopics.map((t) => {
    assert.ok(translateCzech(t.label) && translateCzech(t.label) !== t.label)
    assert.ok(!claimById.has(t.id))
    const cases = filterClaims(costGroup, '', t.id)
    assert.ok(cases.length >= 4)
    assert.ok(cases.every((c) => c.topic === t.id))
    return cases
  })
  assert.deepEqual(sections.flat(), all)
  assert.equal(filterClaims(costGroup, 'Kalecki', 'care').length, 0)
  assert.equal(filterClaims(costGroup, 'Potosi', 'forced-labor')[0].id, 'andean-mita')
  assert.equal(filterClaims(costGroup, 'Ireland', 'austerity').length, 0)
})

test('history and Who pays? pair distinct journal sources with Czech guidance and traceable evidence', () => {
  const history = filterClaims(historyGroup, '')
  assert.ok(history.length >= 18)
  const urls = new Set()
  for (const c of [...history, ...filterClaims(costGroup, '')]) {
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

test('the offline Who pays? edition has both texts and working local citations', () => {
  const report = costReport()
  assert.doesNotMatch(report, /undefined/)
  const ids = [...report.matchAll(/<a id="([^"]+)"><\/a>/g)].map((m) => m[1])
  assert.equal(new Set(ids).size, ids.length)
  for (const [, target] of report.matchAll(/\]\(#([^)]+)\)/g))
    assert.ok(ids.includes(target), target)
  for (const c of filterClaims(costGroup, '')) {
    const a = articles.find((a) => a.id === c.id)
    for (const lang of ['en', 'cs']) {
      const start = report.indexOf(`<a id="${c.id}-${lang}">`)
      assert.ok(start >= 0)
      const text = report.slice(start, report.indexOf('<a id=', start + 1))
      assert.ok(text.includes(lang === 'en' ? a.answer : translateCzech(a.answer)))
      for (const [i, s] of a.sources.entries()) {
        assert.ok(text.includes(`(#${a.id}-ref-${i + 1})`), s.title)
        assert.ok(report.includes('<' + s.url + '>'))
      }
    }
  }
  assert.ok(
    report === readFileSync(new URL('../docs/COSTS.md', import.meta.url), 'utf8'),
    'Run node scripts/cost-report.mjs',
  )
})
