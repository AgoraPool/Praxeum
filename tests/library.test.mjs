import { caseIds } from '../src/simulators/caseIndex.ts'
import assert from 'node:assert/strict'
import test from 'node:test'
import { formats, levels, topics } from '../src/library/types.ts'

import { articles, czechArticles } from './repository.mjs'
const simulators = [
  'ecp',
  'road-funding',
  'rental-access',
  'uncertain-choice',
  'exit-ledger',
  ...caseIds,
  'cycle',
  'menger',
  'bohm-bawerk',
  'mises',
  'hayek',
  'rothbard',
]
const editions = [...articles, ...czechArticles]
const catalog = new Set([...simulators, ...editions.map((article) => article.id)])

function nonempty(text, label) {
  assert.ok(typeof text === 'string' && text.trim(), `Missing ${label}`)
}

test('library IDs are unique across articles and simulators', () => {
  const seen = new Set(simulators)
  for (const { id, title } of articles) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Invalid ID for ${title}`)
    assert.ok(!seen.has(id), `Duplicate catalog ID ${id}`)
    seen.add(id)
  }
})

test('the articles cover every topic and reading level', () => {
  assert.deepEqual(new Set(articles.map((a) => a.topic)), new Set(topics))
  assert.deepEqual(new Set(articles.map((a) => a.level)), new Set(levels))
})

for (const article of editions) {
  const { id, sections, sources, related } = article

  test(`${id} has a title, an answer, readable sections and valid related links`, () => {
    for (const key of ['title', 'summary', 'answer']) nonempty(article[key], key)
    assert.ok(formats.includes(article.kind) && article.kind !== 'Simulator')
    assert.ok(Array.isArray(sections))
    for (const section of sections) {
      nonempty(section.heading, 'section heading')
      assert.ok(section.paragraphs.length > 0, `Empty section ${section.heading}`)
      for (const paragraph of section.paragraphs) nonempty(paragraph, 'paragraph')
    }
    for (const target of related) {
      assert.notEqual(target, id, 'Article links to itself')
      assert.ok(catalog.has(target), `Unknown related entry ${target}`)
    }
  })

  test(`${id} cites every source and every citation resolves to an HTTPS source`, () => {
    assert.ok(Array.isArray(sources))
    const cited = new Set()
    const text = [article.answer, ...sections.flatMap((section) => section.paragraphs)]
    for (const paragraph of text) {
      for (const [, marker] of paragraph.matchAll(/\[(\d+(?:,\s*\d+)*)\]/g)) {
        for (const number of marker.split(',').map(Number)) {
          assert.ok(number >= 1 && number <= sources.length, `Unknown source [${number}]`)
          cited.add(number)
        }
      }
    }
    sources.forEach((source, i) => {
      const label = `source [${i + 1}]`
      assert.ok(cited.has(i + 1), `Uncited ${label}`)
      for (const field of ['title', 'author', 'year', 'note', 'url']) {
        nonempty(source[field], `${label} ${field}`)
      }
      assert.equal(new URL(source.url).protocol, 'https:', `Insecure URL for ${label}`)
    })
  })
}
