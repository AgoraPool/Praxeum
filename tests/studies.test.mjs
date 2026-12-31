import { examples } from '../src/studies/examples.ts'
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { studies, sources } from '../src/studies/index.ts'
import { evidence } from '../src/brain/data.ts'
import { bookById } from '../src/brain/bookData.ts'
import metadata from '../src/verified/audit.json' with { type: 'json' }
import { renderStudyReport } from '../scripts/study-report.mjs'

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const expected = [...bookById.values()]
  .filter(({ previous }) => previous === 'P' || previous === 'N')
  .map(({ id }) => id)
const archived = new Map(evidence.map((entry) => [entry.id, entry]))
const cited = new Set(studies.flatMap((s) => s[6]))
const words = (s) => s.trim().split(/\s+/).length
const normalize = (s) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

function text(s, label) {
  assert.ok(typeof s === 'string' && s.trim(), label + ' needs text')
  assert.doesNotMatch(s, /\b(TODO|TBD|FIXME|lorem ipsum|coming soon)\b|\[insert [^\]]+\]/i, label)
}

function sourceURL(s, label) {
  assert.doesNotMatch(s, /[\s<>]/, label)
  const url = new URL(s)
  assert.equal(url.protocol, 'https:', label)
  assert.ok(url.hostname.includes('.') && !url.username && !url.password, label)
  assert.doesNotMatch(url.hostname, /(^|\.)example\.(com|org|net)$|\.(invalid|test)$/, label)
}

test('studies cover every previously partial or missing book section exactly once in book order', () => {
  const ids = studies.map(([id]) => id)
  assert.ok(expected.length > 0)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(ids, expected)
})

test('each study adds a distinct argument, challenge, reply and discriminating test or limit', () => {
  const seen = new Map()
  for (const study of studies) {
    const [id, title, ...tail] = study
    const row = bookById.get(id)
    assert.ok(study.length === 7 || study.length === 8, id)
    text(title, id)
    assert.match(title, /\?$/, id)
    const prose = tail.slice(0, 4)
    for (const passage of [title, ...prose]) {
      text(passage, id)
      const key = normalize(passage)
      assert.ok(!seen.has(key), id + ' repeats text from ' + seen.get(key))
      assert.notEqual(key, normalize(row.argument), id)
      assert.notEqual(key, normalize(row.examination), id)
      seen.set(key, id)
    }
    assert.ok(
      prose.every((s) => words(s) >= 15),
      id + ' has an undeveloped section',
    )
    assert.ok(words(prose.join(' ')) >= 140, id + ' needs a fuller treatment')
  }
})

test('study citations resolve unambiguously to complete HTTPS sources with findings and limits', () => {
  for (const [id, , , , , , keys] of studies) {
    assert.ok(Array.isArray(keys) && keys.length >= 2, id)
    assert.equal(new Set(keys).size, keys.length, id + ' repeats a citation')
    for (const key of keys) {
      assert.match(key, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, id)
      assert.notEqual(archived.has(key), Object.hasOwn(sources, key), id + ' cannot resolve ' + key)
    }
  }
  for (const [key, tuple] of Object.entries(sources)) {
    assert.equal(tuple.length, 8, key)
    assert.ok(['Journal', 'Book', 'Primary', 'Review', 'Working paper'].includes(tuple[5]), key)
    assert.ok(!archived.has(key), 'Source and archive share ' + key)
    assert.ok(cited.has(key), 'Uncited study source ' + key)
  }
  for (const key of cited) {
    const entry = archived.get(key)
    const [author, title, year, url, locator, kind, finding, limit] = entry
      ? [
          entry.author,
          entry.title,
          entry.year,
          entry.url,
          entry.locator,
          entry.kind,
          entry.finding,
          entry.limit,
        ]
      : sources[key]
    for (const field of [author, title, year, locator, kind, finding, limit]) text(field, key)
    sourceURL(url, key)
    assert.notEqual(normalize(finding), normalize(limit), key)
  }
})

test('each referenced Lean theorem has an axiom audit and an exact source line link', () => {
  const report = read('docs/STUDIES.md')
  const foundations = new Set(['propext', 'Classical.choice', 'Quot.sound'])
  const proofs = new Set(studies.filter((s) => s.length === 8).map((s) => s[7]))
  assert.deepEqual(new Set(Object.keys(examples)), proofs)
  assert.equal(new Set(Object.values(examples)).size, proofs.size)
  for (const name of Object.keys(metadata.audit)) {
    if (/^(Liberties|Money|Markets|Reasoning)\./.test(name)) assert.ok(proofs.has(name), name)
  }
  for (const theorem of proofs) {
    assert.match(theorem, /^[A-Za-z]\w*\.[A-Za-z]\w*$/)
    assert.ok(Object.hasOwn(metadata.audit, theorem), 'Missing audit for ' + theorem)
    const deps = metadata.audit[theorem]
    assert.ok(Array.isArray(deps) && deps.every((d) => foundations.has(d)), theorem)
    const [module, name] = theorem.split('.')
    const file = 'Economics/' + module + '.lean'
    const line = read(file)
      .split('\n')
      .findIndex((s) => new RegExp('^theorem ' + name + '\\b').test(s))
    assert.ok(line >= 0, theorem)
    assert.ok(report.includes('[`' + theorem + '`](../' + file + '#L' + (line + 1) + ')'), theorem)
  }
})

test('the Markdown companion is fresh with complete text and two-way navigation', () => {
  const report = read('docs/STUDIES.md')
  assert.ok(
    report === renderStudyReport(),
    'Run node scripts/study-report.mjs to update docs/STUDIES.md',
  )
  const anchors = [...report.matchAll(/^<a id="([a-z0-9-]+)"><\/a>$/gm)].map((m) => m[1])
  const targets = new Set(anchors)
  assert.equal(targets.size, anchors.length)
  for (const [, target] of report.matchAll(/\]\(#([a-z0-9-]+)\)/g))
    assert.ok(targets.has(target), target)
  const blocks = new Map(
    report
      .split(/^<a id="/m)
      .slice(1)
      .map((block) => {
        const [key, body] = block.split('"></a>')
        return [key, body.replace(/\\(.)/g, '$1')]
      }),
  )
  const book = read('docs/BOOKS.md')
  for (const [id, title, reasoning, challenge, reply, testCase, keys, proof] of studies) {
    const { locator, original, title: section, references } = bookById.get(id)
    const anchor = id.toLowerCase()
    const block = blocks.get('study-' + anchor)
    assert.ok(block, id)
    assert.ok(
      blocks.get('contents-' + anchor[0]).includes('[' + title + '](#study-' + anchor + ')'),
      id,
    )
    assert.ok(book.includes('<a id="' + anchor + '"></a>'), id)
    for (const value of [
      title,
      section,
      original,
      locator,
      reasoning,
      challenge,
      reply,
      testCase,
      '#studies/' + id + ')',
      '#books/' + id + ')',
      '(BOOKS.md#' + anchor + ')',
    ]) {
      assert.ok(block.includes(value), id + ' missing ' + value)
    }
    for (const [work, pages] of Object.entries(references ?? {})) {
      assert.ok(block.includes('*' + work + '* · ' + [...new Set(pages)].join(', ')), id)
    }
    if (proof) {
      assert.ok(block.includes('[`' + proof + '`]'), id)
      assert.ok(block.includes(examples[proof]), id)
    }
    for (const key of keys) {
      assert.ok(block.includes('](#source-' + key + ')'), id + ' → ' + key)
      assert.ok(
        blocks.get('source-' + key)?.includes('[' + id + '](#study-' + anchor + ')'),
        key + ' → ' + id,
      )
    }
  }
  for (const key of cited) {
    const record = archived.get(key)
    const fields = record
      ? [
          record.author,
          record.title,
          record.year,
          record.url,
          record.locator,
          record.kind,
          record.finding,
          record.limit,
        ]
      : sources[key]
    const block = blocks.get('source-' + key)
    for (const value of fields) assert.ok(block?.includes(value), key + ' missing ' + value)
  }
})
