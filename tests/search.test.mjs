import assert from 'node:assert/strict'
import test from 'node:test'
import { prepare, ranked, searchableText } from '../src/brain/ranking.ts'

function reading(id, title, otherTitle, fields = {}) {
  return prepare({
    url: '#read/' + id,
    title,
    otherTitle,
    description: '',
    tags: '',
    ...fields,
  })
}

test('English and accent-free Czech queries use the same reading, with exact slugs available', () => {
  const title = 'Who would build the roads?'
  const translated = 'Kdo by stavěl silnice?'
  const question = reading('question-roads', title, translated, { priority: 5 })
  const article = reading('roads', title, translated, { priority: 4 })
  const rows = [article, question, reading('book-r225', 'Roads', 'Silnice')]
  for (const q of [title, translated, 'Kdo by stavel silnice', 'question-roads']) {
    assert.equal(ranked(rows, q)[0], question)
  }
  for (const q of [
    'roads',
    'who will build roads',
    'how to privatize roads',
    'who would build the roads without the gov',
  ]) {
    assert.equal(ranked(rows, q)[0], article)
  }
  assert.deepEqual(ranked(rows, 'xyzqzyx'), [])
})

test('autocomplete ranks topic aliases and tolerates a single title typo', () => {
  const texts = [
    reading('cybersyn', 'Planning in Chile'),
    reading('walmart', 'Do firms plan?'),
    reading('ip', 'Can you own an idea?'),
    reading('definition-intellectual-property', 'Intellectual property'),
    reading('definition-market-price', 'Market price', 'Tržní cena', {
      spellings: ['tržních cen'],
    }),
    reading('evidence-private', 'Is the copyright system working?', undefined, { tags: 'anti IP' }),
  ]
  for (const [q, url] of [
    ['cybersn', 'cybersyn'],
    ['cybersny', 'cybersyn'],
    ['Project Cybersyn', 'cybersyn'],
    ['Wallmart', 'walmart'],
    ['anti IP', 'ip'],
    ['intellectual property', 'ip'],
    ['trzni cena', 'definition-market-price'],
    ['trznich cen', 'definition-market-price'],
  ])
    assert.equal(ranked(texts, q)[0]?.url, '#read/' + url, q)
})

test('body, headings, citation details and attached questions are indexed per edition', () => {
  const article = {
    answer: 'První odstavec.',
    sections: [{ heading: 'An objection', paragraphs: ['Ukázka výběru nájemného.'] }],
    sources: [{ title: 'Original source', note: 'Chapter seven', author: 'A. Komrska' }],
    brain: { title: 'What about housing?' },
  }
  const row = reading('one', 'First edition', undefined, { text: searchableText(article) })
  for (const q of [
    'prvni',
    'objection',
    'vyberu najemneho',
    'komrska',
    'chapter seven',
    'housing',
  ]) {
    assert.equal(ranked([row], q)[0], row, q)
  }
  const next = reading('one', 'Second edition', undefined, {
    text: searchableText({ ...article, answer: 'Aktualizováno.' }),
  })
  assert.deepEqual(ranked([next], 'prvni'), [])
  assert.equal(ranked([next], 'aktualizovano')[0], next)
})
