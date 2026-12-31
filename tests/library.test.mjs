import assert from 'node:assert/strict'
import test from 'node:test'
import { debate } from '../src/library/debate.ts'
import { calculation } from '../src/library/calculation.ts'
import { cyclePaper } from '../src/library/cycle-paper.ts'
import { institutions } from '../src/library/institutions.ts'
import { rights } from '../src/library/rights.ts'
import { formats, levels, topics } from '../src/library/types.ts'

import { method } from '../src/library/method.ts'
import { ethics } from '../src/library/ethics.ts'
import { law } from '../src/library/law.ts'
const articles = [
  ...institutions,
  ...calculation,
  ...debate,
  ...rights,
  ...method,
  ...ethics,
  ...law,
  cyclePaper,
]
const simulators = ['ecp', 'cycle', 'menger', 'bohm-bawerk', 'mises', 'hayek', 'rothbard']
const catalog = new Set([...simulators, ...articles.map((article) => article.id)])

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

for (const article of articles) {
  const { id, sections, sources, related } = article

  test(`${id} has a title, an answer, readable sections and valid related links`, () => {
    for (const key of ['title', 'summary', 'answer']) nonempty(article[key], key)
    assert.ok(formats.includes(article.kind) && article.kind !== 'Simulator')
    assert.ok(sections.length > 0, 'No sections')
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
    assert.ok(sources.length > 0, 'No sources')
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
