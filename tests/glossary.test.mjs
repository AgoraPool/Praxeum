import assert from 'node:assert/strict'
import test from 'node:test'
import { builtinNotes } from '../src/brain/data.ts'
import {
  definitions,
  definitionById,
  findTerms,
  termUrl,
  repositoryDefinitions,
  syncDefinitions,
} from '../src/glossary/index.ts'
import { dictionary, names } from '../src/glossary/match.ts'
import { makeEditions } from '../src/library/editions.ts'
import { translateCzech } from '../src/translation/czech.ts'
import { coreCs } from '../src/translation/coreCs.ts'
import { articles } from './repository.mjs'
import { readFileSync } from 'node:fs'
import { finalizeEvent } from 'nostr-tools/pure'
import { address, Feed } from '../src/nostr/events.ts'
import { asWiki, wikiTemplates } from '../src/nostr/wiki.ts'
import { parseDefinition, pairDefinition, formatDefinition } from '../src/glossary/markdown.ts'

const ids = (text) => findTerms(text).map((h) => h.term.id)
test('every bilingual headword and alias resolves to its own definition and a real question', () => {
  assert.equal(definitions.length, definitionById.size)
  for (const d of definitions) {
    assert.match(termUrl(d.id), /^#read\/definition-[a-z0-9-]+$/)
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

test('both Markdown files and every NIP-54 address round-trip without losing aliases', () => {
  const repository = (name) => readFileSync(new URL('../content/' + name, import.meta.url), 'utf8')
  for (const d of repositoryDefinitions) {
    const file = 'definitions/' + d.id + '.md'
    const en = parseDefinition(repository(file))
    const cs = parseDefinition(repository('cs/' + file))
    assert.deepEqual(pairDefinition(d.id, en, cs), d)
    for (const lang of ['en', 'cs'])
      assert.deepEqual(parseDefinition(formatDefinition(d, lang)).value, d[lang])
    const combined = {}
    for (const template of wikiTemplates([d])) {
      const edition = asWiki(template)
      assert.ok(edition, d.id)
      Object.assign(combined, edition)
    }
    assert.deepEqual(combined, d)
  }
  for (const bad of [
    'title: Name\ntitle: Other',
    'title: Name\naliases: wrong',
    'title: <bad>',
    'title: Example\nnote: unsafe/path',
    'title: Example\ntopic: Wrong',
  ])
    assert.throws(() => parseDefinition('---\n' + bad + '\n---\n\nInvalid example.'))
  assert.throws(() => parseDefinition('---\ntitle: Term\n---\n\nText.\n\nMore text.'))
})

test('verified NIP-54 translations update links independently and revert on NIP-09 deletion', (t) => {
  const feed = new Feed()
  const notes = new Set(builtinNotes.map((n) => n.id))
  const refresh = () => syncDefinitions(feed.wikiPublications(), notes)
  t.after(() => syncDefinitions(new Map(), notes))
  const author = new Uint8Array(32).fill(24)
  const other = new Uint8Array(32).fill(25)
  const current = definitionById.get('market-price')
  const term = {
    ...current,
    en: ['Market price', 'A revised entry with syntax such as *stars*.', 'New test phrase'],
    cs: ['Tržní cena', 'Nová upravená verze.', 'Zkušební heslo'],
  }
  const [a, b] = wikiTemplates([term], 100)
  const en = finalizeEvent(a, author)
  const cs = finalizeEvent(b, author)
  assert.equal(feed.accept({ ...en, content: 'Altered' }), undefined)
  assert.equal(feed.accept(en), 'articles')
  assert.equal(refresh(), true)
  assert.equal(refresh(), false)
  assert.deepEqual(definitionById.get(term.id).cs, current.cs)
  assert.deepEqual(ids('New test phrase'), [term.id])
  assert.equal(feed.accept(cs), 'articles')
  refresh()
  assert.deepEqual(definitionById.get(term.id), term)
  assert.deepEqual(ids('Zkušební heslo'), [term.id])
  const withdrawal = { kind: 5, created_at: 101, content: '', tags: [['a', address(cs)]] }
  feed.accept(finalizeEvent(structuredClone(withdrawal), other))
  refresh()
  assert.deepEqual(definitionById.get(term.id), term)
  feed.accept(finalizeEvent(withdrawal, author))
  refresh()
  assert.deepEqual(definitionById.get(term.id).cs, current.cs)
  assert.deepEqual(definitionById.get(term.id).en, term.en)
  const [ambiguous] = wikiTemplates([{ ...term, en: [...term.en, 'market'] }], 102)
  feed.accept(finalizeEvent(ambiguous, author))
  refresh()
  assert.deepEqual(ids('market'), ['market'])
  assert.deepEqual(definitionById.get(term.id), current)
  const [wrong] = wikiTemplates([{ ...term, note: 'does-not-exist' }], 103)
  feed.accept(finalizeEvent(wrong, author))
  refresh()
  assert.deepEqual(definitionById.get(term.id), current)
  for (const tag of [
    ['lang', 'cs'],
    ['d', 'other'],
    ['term-id', 'another'],
  ])
    assert.equal(asWiki({ ...en, tags: [...en.tags, tag] }), undefined)
})

test('a shared wiki title publishes both languages atomically and preserves each alias list', (t) => {
  const author = new Uint8Array(32).fill(22)
  const notes = new Set(builtinNotes.map((n) => n.id))
  const feed = new Feed()
  t.after(() => syncDefinitions(new Map(), notes))
  const d = definitionById.get('lean')
  const term = {
    ...d,
    en: ['Lean 4', 'Edited English title and definition.', 'Proof assistant fixture'],
    cs: ['Lean 4', 'Upravená česká verze.', 'Program na důkazy'],
  }
  const [wiki, second] = wikiTemplates([term], 50)
  assert.equal(second, undefined)
  const event = finalizeEvent(wiki, author)
  feed.accept(event)
  syncDefinitions(feed.wikiPublications(), notes)
  assert.deepEqual(definitionById.get('lean'), term)
  assert.deepEqual(ids('Proof assistant fixture, program na důkazy.'), ['lean', 'lean'])
  const remove = { kind: 5, created_at: 51, content: '', tags: [['e', event.id]] }
  feed.accept(finalizeEvent(remove, author))
  syncDefinitions(feed.wikiPublications(), notes)
  assert.deepEqual(definitionById.get('lean'), d)
  assert.deepEqual(ids('Proof assistant fixture, program na důkazy.'), [])
})

test('one signed definition can arrive before its translation without exporting a false translation', (t) => {
  const author = new Uint8Array(32).fill(21)
  const notes = new Set(builtinNotes.map((n) => n.id))
  const feed = new Feed()
  t.after(() => syncDefinitions(new Map(), notes))
  const d = {
    id: 'temporary-test',
    topic: 'Economics',
    note: 'calculation',
    en: ['Temporary test', 'A new definition.'],
    cs: ['Dočasný test', 'Nová definice.'],
  }
  const [en, cs] = wikiTemplates([d], 20)
  feed.accept(finalizeEvent(cs, author))
  syncDefinitions(feed.wikiPublications(), notes)
  const first = definitionById.get(d.id)
  assert.equal(first.only, 'cs')
  assert.deepEqual(wikiTemplates([first], 20)[0].tags, cs.tags)
  feed.accept(finalizeEvent(en, author))
  syncDefinitions(feed.wikiPublications(), notes)
  assert.deepEqual(definitionById.get(d.id), d)
})
