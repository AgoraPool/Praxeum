import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { definitions } from '../src/glossary/index.ts'
import { articleIdentifier, asArticle, tag } from '../src/nostr/events.ts'
import { wikiSlug, wikiTemplates } from '../src/nostr/wiki.ts'
import { repositoryEditions } from './repository.mjs'

const values = (row, key) => row.tags.filter(([k]) => k === key).map(([, value]) => value)

test('NIP-54 uses Unicode titles and preserves numbers across scripts', () => {
  for (const [title, expected] of [
    ["What's Up?", 'whats-up'],
    ['  Hello  World  ', 'hello-world'],
    ['Article 1', 'article-1'],
    ['ウィキペディア', 'ウィキペディア'],
    ['Ñoño', 'ñoño'],
    ['Москва', 'москва'],
    ['日本語 Article', '日本語-article'],
    [' -- PŘÍLIŠ  ŽLUŤOUČKÝ—kůň---4! ', 'příliš-žluťoučkýkůň-4'],
    ['C\u030Cesky\u00a0 ２', 'česky-２'],
    ['गणित ३', 'गणित-३'],
  ])
    assert.equal(wikiSlug(title), expected)
  assert.throws(() => wikiSlug('!...$'), /Empty/)
})

test('bilingual wiki drafts share an address only within one concept and escape Djot syntax', () => {
  const d = {
    ...definitions[0],
    en: ['ABC', '# *This* [text][]\n<em> and {raw}', 'English name'],
    cs: ['Abc!', '1. Příklad', 'Český název'],
  }
  const [wiki, other] = wikiTemplates([d], 123)
  assert.equal(other, undefined)
  assert.equal(wiki.created_at, 123)
  assert.equal(tag(wiki, 'd'), 'abc')
  assert.deepEqual(values(wiki, 'lang'), ['en', 'cs'])
  assert.deepEqual(values(wiki, 'alias'), ['English name', 'Abc!', 'Český název'])
  assert.equal(
    wiki.content,
    'English — \\# \\*This\\* \\[text\\]\\[\\] \\<em\\> and \\{raw\\}\n\nČesky — 1\\. Příklad',
  )
  assert.throws(() => wikiTemplates([d, { ...d, id: 'another' }]), /Duplicate NIP-54/)
})

test('offline CLI exports exactly the unsigned library and glossary, one template per address', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'praxeum-unsigned-'))
  t.after(() => rmSync(temp, { recursive: true, force: true }))
  const directory = join(temp, 'new directory')
  const script = fileURLToPath(new URL('../scripts/export-nostr.mjs', import.meta.url))
  execFileSync(process.execPath, [script, directory], { cwd: temp })
  assert.deepEqual(readdirSync(directory).sort(), ['articles.jsonl', 'definitions.jsonl'])

  const timestamps = new Set()
  function read(file, kind) {
    const lines = readFileSync(join(directory, file), 'utf8').split('\n')
    assert.equal(lines.pop(), '')
    const result = new Map()
    for (const line of lines) {
      const row = JSON.parse(line)
      assert.deepEqual(Object.keys(row).sort(), ['content', 'created_at', 'kind', 'tags'])
      assert.equal(row.kind, kind)
      assert.ok(Number.isSafeInteger(row.created_at))
      timestamps.add(row.created_at)
      assert.ok(row.content.trim())
      assert.ok(row.tags.every((t) => t.length >= 2 && t.every((s) => typeof s === 'string')))
      assert.ok(values(row, 't').includes('ancap-brain'))
      const d = tag(row, 'd')
      assert.ok(d && !result.has(d), d)
      assert.deepEqual(values(row, 'd'), [d])
      result.set(d, row)
    }
    return result
  }

  const library = read('articles.jsonl', 30023)
  let total = 0
  for (const lang of ['en', 'cs']) {
    const articles = repositoryEditions(lang)
    assert.ok(articles.length >= 899)
    for (const article of articles) {
      const d = articleIdentifier(article.id, lang)
      const row = library.get(d)
      assert.ok(row, d)
      assert.equal(tag(row, 'lang'), lang)
      assert.equal(tag(row, 'published_at'), String(row.created_at))
      assert.deepEqual(asArticle(row), JSON.parse(JSON.stringify(article)), d)
    }
    total += articles.length
  }
  assert.equal(library.size, total)

  const glossary = read('definitions.jsonl', 30818)
  let expected = 0
  for (const term of definitions) {
    const bilingual = wikiSlug(term.en[0]) === wikiSlug(term.cs[0])
    expected += bilingual ? 1 : 2
    for (const lang of ['en', 'cs']) {
      const [title, text, ...aliases] = term[lang]
      const row = glossary.get(wikiSlug(title))
      assert.equal(tag(row, 'term-id'), term.id)
      assert.equal(wikiSlug(tag(row, 'title')), tag(row, 'd'))
      assert.deepEqual(values(row, 'lang'), bilingual ? ['en', 'cs'] : [lang])
      assert.ok(row.content.includes(text), term.id)
      for (const alias of aliases) assert.ok(values(row, 'alias').includes(alias), alias)
      if (!bilingual) assert.deepEqual(values(row, 'alias'), [...new Set(aliases)])
    }
  }
  assert.equal(glossary.size, expected)
  assert.equal(timestamps.size, 1)
})
