import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { readManuscript } from '../src/library/includes.ts'
import { repositoryMaps } from '../src/library/repository.ts'
import { importStructuredArticle, repositoryPath } from '../src/library/structured.ts'
import { formatArticle } from '../src/nostr/article.ts'

const root = new URL('../content/', import.meta.url)
const folders = readdirSync(root, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !['definitions', 'cs'].includes(entry.name))
  .map((entry) => entry.name)

for (const lang of ['en', 'cs']) {
  for (const folder of folders) {
    test('Studio imports the ' + lang + ' Markdown files in ' + folder, () => {
      const path = (lang === 'cs' ? 'cs/' : '') + folder + '/'
      const names = readdirSync(new URL(path, root)).filter((name) => name.endsWith('.md'))
      assert.ok(names.length)
      for (const name of names) {
        const id = name.slice(0, -3)
        const markdown = readFileSync(new URL(path + name, root), 'utf8')
        assert.equal(repositoryPath(id, lang), 'content/' + path + name)
        const expected = repositoryMaps[lang].get(id)
        assert.ok(expected, name)
        const record = importStructuredArticle(id, markdown, lang)
        assert.equal(Boolean(record), folder !== 'articles', name)
        assert.deepEqual(record ?? readManuscript(id, markdown, lang), expected, name)
      }

      // The article download has full NIP-23 metadata and expanded sources.
      // Reimporting it must not append the same bibliography or example twice.
      const slug = names[0].slice(0, -3)
      const original = repositoryMaps[lang].get(slug)
      const draft = { ...original, title: 'Edited title · Upravený název' }
      const exported = formatArticle(draft)
      assert.equal(importStructuredArticle(slug, exported, lang), undefined)
      assert.deepEqual(readManuscript(slug, exported, lang), draft)
    })
  }
}

test('importing argument edits reads the changed file and validates citations', () => {
  const file = readFileSync(new URL('questions/question-roads.md', root), 'utf8')
  const edit = (text) =>
    file.replace(/(^---\s*$[\s\S]*?^---\s*$\n)[\s\S]*?(?=^## )/m, '$1' + text + '\n\n')
  const draft = importStructuredArticle(
    'question-roads',
    edit('A different [[commons|claim]].'),
    'en',
  )
  assert.equal(draft.answer, 'A different claim.')
  assert.throws(() =>
    importStructuredArticle('question-roads', edit('Broken citation [999].'), 'en'),
  )
})
