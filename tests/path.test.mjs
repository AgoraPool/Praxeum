import assert from 'node:assert/strict'
import test from 'node:test'
import { conclusion, debateContext, premises, readingUrl, steps } from '../src/library/path.ts'
import { repositoryMaps } from '../src/library/repository.ts'
import { definitions } from '../src/glossary/index.ts'
import { definitionArticle, termFor } from '../src/glossary/reading.ts'
import titles from '../src/art/web/premises.json' with { type: 'json' }

for (const lang of ['en', 'cs']) {
  const texts = repositoryMaps[lang]
  test(lang + ' debate choices lead to readings with reachable objections', () => {
    assert.deepEqual(Object.keys(titles[lang]), [...premises, conclusion])
    for (const id of steps) {
      const reading = texts.get(id)
      assert.equal(reading.title, titles[lang][id])
      assert.ok(reading.notes?.length, id)
      for (const key of reading.notes) {
        const question = 'question-' + key
        assert.ok(texts.has(question), question)
        const branch = readingUrl(question, readingUrl(id))
        assert.equal(debateContext(branch), id)
        assert.equal(readingUrl(id, branch), '#read/' + id)
      }
    }
  })

  test(lang + ' definitions have unambiguous reading addresses and a related argument', () => {
    for (const term of definitions) {
      const a = definitionArticle(term, lang)
      assert.equal(texts.has(a.id), false, a.id)
      assert.equal(termFor(a.id), term)
      assert.equal(a.title, term[lang][0])
      assert.equal(a.answer, term[lang][1])
      assert.ok(texts.has('question-' + a.notes[0]), a.id)
    }
  })
}

test('sharing a follow-up preserves the original premise until the reader moves on', () => {
  const spring = readingUrl('question-ownership', '#read/premise-property')
  assert.equal(spring, '#read/question-ownership/from-property')
  const deeper = readingUrl('definition-property', spring)
  assert.equal(debateContext(deeper), 'premise-property')
  assert.equal(readingUrl('premise-exchange', deeper), '#read/premise-exchange')
  assert.equal(debateContext('#read/premise-choice/part-2'), 'premise-choice')
  for (const hash of [
    '',
    '#debate',
    '#read/roads',
    '#read/roads/from-missing',
    '#read/roads/from-law/extra',
    '#library/from-law',
  ]) {
    assert.equal(debateContext(hash), undefined)
    assert.equal(readingUrl('question-ownership', hash), '#read/question-ownership')
  }
})
