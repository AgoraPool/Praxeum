import assert from 'node:assert/strict'
import test from 'node:test'
import { builtinNotes } from '../src/brain/data.ts'
import { definitions, definitionById, findTerms, termUrl } from '../src/glossary/index.ts'
import { dictionary, names } from '../src/glossary/match.ts'
import { makeEditions } from '../src/library/editions.ts'
import { translateCzech } from '../src/translation/czech.ts'
import { coreCs } from '../src/translation/coreCs.ts'
import { articles } from './repository.mjs'

const ids = (text) => findTerms(text).map((h) => h.term.id)
test('every bilingual headword and alias resolves to its own definition and a real question', () => {
  assert.equal(definitions.length, definitionById.size)
  for (const d of definitions) {
    assert.match(termUrl(d.id), /^#definitions\/[a-z0-9-]+$/)
    assert.ok(
      builtinNotes.some((n) => n.id === d.note),
      d.note,
    )
    for (const lang of ['en', 'cs']) assert.ok(d[lang][1].length >= 30, d.id)
    for (const word of names(d)) {
      assert.deepEqual(findTerms(word), [{ start: 0, end: word.length, term: d }], word)
    }
  }
  assert.throws(
    () => dictionary([definitions[0], { ...definitions[0], id: 'duplicate' }]),
    /Ambiguous/,
  )
})

test('links repeated complete words, preserving spelling and longest phrases in both languages', () => {
  const text =
    'Market prices, MARKET-PRICE and tržními cenami. ECP, ecp, ABCT. Supermarkets are marketable.'
  assert.deepEqual(ids(text), [
    'market-price',
    'market-price',
    'market-price',
    'economic-calculation',
    'austrian-business-cycle-theory',
  ])
  assert.deepEqual(
    findTerms(text).map((h) => text.slice(h.start, h.end)),
    ['Market prices', 'MARKET-PRICE', 'tržními cenami', 'ECP', 'ABCT'],
  )
  assert.deepEqual(ids('problém\u00a0ekonomické kalkulace'.normalize('NFD')), [
    'economic-calculation',
  ])
  assert.deepEqual(ids('market\u2011price, market price!'), ['market-price', 'market-price'])
  assert.deepEqual(ids('market, price'), ['market', 'price'])
  assert.deepEqual(
    ids(
      'https://x.org/capital?market=money www.example.com/tax property.example.cz money@capital.org nostr:market market_price',
    ),
    [],
  )
})
test('all generated articles have offline Czech prose, citations and working original views', () => {
  const { editions, origins } = makeEditions(articles)
  function check(text) {
    for (const segment of text.split(/\[\d+(?:,\s*\d+)*\]/g)) {
      const s = segment.trim().replace(/\s+/g, ' ')
      if (/[a-z]/i.test(s)) assert.ok(coreCs[s] || translateCzech(s), s)
    }
  }
  for (const a of editions.values()) {
    const origin = origins.get(a.id)
    assert.ok(origin?.href.startsWith('#'))
    check(a.title)
    check(a.answer)
    for (const s of a.sections) {
      if (!a.sources.some((t) => t.title === s.heading)) check(s.heading)
      s.paragraphs.forEach(check)
    }
    a.sources.forEach((s) => check(s.note))
  }
})
