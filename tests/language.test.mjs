import { test } from 'node:test'
import assert from 'node:assert/strict'
import { articles } from './repository.mjs'
import { bookRows } from '../src/brain/bookData.ts'
import { builtinNotes } from '../src/brain/data.ts'
import { studies } from '../src/studies/index.ts'
import { studyTitles } from '../src/translation/studyTitles.ts'
import { languageOf } from '../src/translation/origin.ts'
import { translateCzech } from '../src/translation/czech.ts'

test('all bundled study questions have distinct Czech titles', () => {
  for (const [, title] of studies) assert.equal(translateCzech(title), studyTitles[title])
  assert.equal(new Set(Object.values(studyTitles)).size, studies.length)
  assert.deepEqual(Object.keys(studyTitles).sort(), studies.map((s) => s[1]).sort())
})

test('bundled articles can be read in Czech without loading a language model', () => {
  for (const { title, summary, answer, sections } of articles) {
    assert.equal(languageOf(title + ' ' + answer), 'en')
    const fields = [
      title,
      summary,
      answer,
      ...sections.flatMap((s) => [s.heading, ...s.paragraphs]),
    ]
    for (const field of fields.filter(Boolean)) {
      // The reader renders numbered citations as separate inline links.
      for (const part of field.split(/\[\d+(?:,\s*\d+)*\]/g)) {
        const text = part.trim().replace(/\s+/g, ' ')
        if (/[a-zá-ž]/iu.test(text)) assert.ok(translateCzech(text), text)
      }
    }
  }
})

test('incoming Czech and English text select opposite translation directions', () => {
  assert.equal(languageOf('Kdo by stavěl silnice bez státu?'), 'cs')
  assert.equal(languageOf('Who would build the roads without the state?'), 'en')
})

test('Czech names for tags and book headings keep economic and proof terminology', () => {
  for (const { title } of bookRows) assert.ok(translateCzech(title), title)
  for (const { tags } of builtinNotes)
    for (const tag of tags) assert.ok(translateCzech('#' + tag), tag)
  assert.equal(translateCzech('Rothbard · Capital'), 'Rothbard · Kapitál')
  assert.equal(translateCzech('Lean'), 'Lean')
  assert.equal(
    translateCzech('— propext, Classical.choice, Quot.sound'),
    '— propext, Classical.choice, Quot.sound',
  )
})
