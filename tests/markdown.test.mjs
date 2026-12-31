import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import {
  articleBody,
  formatArticle,
  isArticleId,
  parseArticle,
  parseBody,
} from '../src/nostr/article.ts'

const slug = 'prices-and-plans'
const title = 'What does a price tell us?'
const source = {
  title: 'Human Action',
  author: 'Ludwig von Mises',
  year: '1949',
  url: 'https://mises.org/library/book/human-action',
  note: 'Chapter XVI',
}
const parse = (extras, body = 'A price can change.') => parseBody(slug, { title, ...extras }, body)

test('every Markdown article round trips through the file and NIP-23 body formats', () => {
  const dir = new URL('../content/articles/', import.meta.url)
  const files = readdirSync(dir).filter((name) => name.endsWith('.md'))
  assert.ok(files.length)
  for (const file of files) {
    const id = file.slice(0, -3)
    const article = parseArticle(id, readFileSync(new URL(file, dir), 'utf8'))
    const canonical = formatArticle(article)
    assert.doesNotMatch(canonical.split('\n---\n')[0], /^id:/m)
    assert.deepEqual(parseArticle(id, canonical), article, id)
    assert.deepEqual(parseBody(id, article, articleBody(article)), article, id)
    assert.equal(formatArticle(parseArticle(id, canonical)), canonical, id)
  }
})

test('a title and lead suffice, and unheaded paragraphs retain their order', () => {
  const minimal = '---\ntitle: ' + title + '\n---\n\nSupply fell.\nPrices rose.\n'
  assert.deepEqual(parseArticle(slug, minimal), {
    id: slug,
    title,
    summary: 'Supply fell. Prices rose.',
    answer: 'Supply fell.\nPrices rose.',
    kind: 'Explainer',
    level: 'Beginner',
    topic: 'Economics',
    related: [],
    tags: [],
    sources: [],
    sections: [],
  })
  const article = parseArticle(slug, minimal + '\nFirst.\n\nSecond.\n  ## Later\nThird.')
  assert.deepEqual(article.sections, [
    { heading: 'Discussion', paragraphs: ['First.', 'Second.'] },
    { heading: 'Later', paragraphs: ['Third.'] },
  ])
  assert.equal(
    articleBody(article),
    'Supply fell.\nPrices rose.\n\n## Discussion\n\nFirst.\n\nSecond.\n\n## Later\n\nThird.',
  )
  assert.ok(parse({}, 'a'.repeat(158) + '💵💵').summary.isWellFormed())
})

test('hand-edited UTF-8 files support multiple citations, quoted titles and question links', () => {
  const markdown = `---
title: "Böhm-Bawerk: a question"
notes: [workers, profits]
related: [bohm-bawerk]
sources:
  - author: Ludwig von Mises
    title: Human Action
    year: 1949
    url: https://mises.org/library/book/human-action
    note: Chapter XVI
  - author: F. A. Hayek
    title: The Use of Knowledge in Society
    year: 1945
    url: https://doi.org/10.2307/1809376
    note: Section VI
---

Who knows what? [1, 2]

## A small example

If 2 < 3, then 3 > 2. [2]
`
  const article = parseArticle(slug, '\ufeff' + markdown.replaceAll('\n', '\r\n'))
  assert.equal(article.title, 'Böhm-Bawerk: a question')
  assert.deepEqual(article.sources[0], source)
  assert.deepEqual(article.notes, ['workers', 'profits'])
  assert.deepEqual(article.related, ['bohm-bawerk'])
  assert.deepEqual(parseArticle(slug, formatArticle(article)), article)
})

test('IDs cannot escape the article directory or point at object internals', () => {
  assert.ok(isArticleId('first-article-2'))
  for (const id of [
    '',
    '-a',
    'a-',
    'a--b',
    '../etc',
    'a/b',
    'a\\b',
    '%2f',
    'A',
    'a.md',
    'a\n',
    'constructor',
    '__proto__',
    'prototype',
    'nul',
    'x'.repeat(81),
    [],
    1,
  ]) {
    assert.equal(isArticleId(id), false, JSON.stringify(id))
    assert.throws(() => parseBody(id, { title }, 'Lead.'))
    assert.throws(() => parse({ related: [id] }))
    assert.throws(() => parse({ notes: [id] }))
  }
  assert.throws(() => parse({ related: [slug] }))
})

test('a Brain question is optional, uses plain text and links only to existing questions', () => {
  const brain = {
    title: 'What can a higher bid tell us?',
    claim: 'It makes another use of the steel visible.',
    objection: 'A bid can miss harms to neighbors.',
    reply: 'A damages claim may change what the bidder offers.',
    limit: 'Some harms are difficult to measure.',
  }
  const notes = ['calculation', 'externalities']
  const article = parse({ brain, notes })
  const markdown = formatArticle(article)
  assert.match(markdown, /^brain:/m)
  assert.deepEqual(parseArticle(slug, markdown), article)
  assert.deepEqual(article.brain, brain)
  assert.equal(articleBody(article), 'A price can change.')
  for (const invalid of [undefined, [], ['missing'], ['roads', 'missing'], ['roads', 'roads']])
    assert.throws(() => parse({ brain, notes: invalid }), /question/i)
  for (const field of Object.keys(brain)) {
    for (const value of [
      undefined,
      ' ',
      [],
      '<b>Unsafe</b>',
      '[[roads|trick]]',
      '[link](#note/roads)',
      'x'.repeat(field === 'title' ? 161 : 601),
    ]) {
      assert.throws(() => parse({ brain: { ...brain, [field]: value }, notes }))
    }
  }
  assert.throws(() => parse({ brain: null, notes }))
  const linkedOnly = parse({ notes })
  assert.equal(linkedOnly.brain, undefined)
  assert.doesNotMatch(formatArticle(linkedOnly), /^brain:/m)
})

test('reject malformed YAML, aliases, custom tags and incomplete prose', () => {
  for (const header of [
    'title: ',
    'title: x\ntitle: y',
    'title: !foo bad',
    'title: &name x\nsummary: *name',
    '[title]',
    'title: [x',
    'summary: missing title',
  ]) {
    assert.throws(() => parseArticle(slug, '---\n' + header + '\n---\n\nLead.'))
  }
  assert.throws(() => parseArticle(slug, 'title: Bad file\n\nLead.'))
  for (const body of [
    '',
    '  ',
    '## Before lead\nBody',
    'Lead\n## ',
    'Lead\n## Empty\n## Next\nText',
    'Missing [1]',
    'Bad [0]',
    'See [1, 2]',
    'Bad \u0000 text',
    '<img src=x onerror=alert(1)>',
  ]) {
    assert.throws(() => parse({}, body))
  }
  assert.throws(() => parse({ sources: [source] }, 'See [1, 2]'))
})

test('only validated metadata fields pass through, with independent nested objects', () => {
  for (const extra of [
    { title: false },
    { title: '<script>bad</script>' },
    { summary: {} },
    { kind: 'Simulator' },
    { topic: 'Other' },
    { level: 'Easy' },
    { tags: 'text' },
    { tags: [[]] },
    { notes: {} },
    { related: null },
    { sources: {} },
    { sources: [null] },
    { sources: [{ ...source, note: undefined }] },
    { sources: [{ ...source, title: [] }] },
  ]) {
    assert.throws(() => parse(extra))
  }
  const input = {
    id: 'ignored',
    sections: [],
    tags: ['local'],
    sources: [{ ...source, extra: 'ignored' }],
  }
  const article = parse(input, 'Lead. [1]\n\n## Heading\nParagraph.')
  input.tags[0] = 'changed'
  input.sources[0].url = 'bad'
  assert.equal(article.id, slug)
  assert.equal(article.sections[0].heading, 'Heading')
  assert.deepEqual(article.tags, ['local'])
  assert.deepEqual(article.sources, [source])
})

test('source links must be absolute HTTPS URLs without credentials or injected text', () => {
  for (const url of [
    'javascript:alert(1)',
    'data:text/html,test',
    'http://example.org/',
    '//example.org/',
    'https:example.org',
    'https:///bad',
    'https://a@b.test',
    'https://u:p@b.test',
    'https://a.test/\nb',
    'https://a.test/%xy',
    'https://a.test/"bad',
    'https://a.test/\\x',
  ]) {
    assert.throws(() => parse({ sources: [{ ...source, url }] }))
  }
})
