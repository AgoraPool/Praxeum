import assert from 'node:assert/strict'
import { collection, byNote } from '../src/collection/index.ts'
import { lookup } from '../src/collection/search.ts'
import { questions } from '../src/translation/questions.ts'
import { answers } from '../src/translation/answers.ts'

export async function testCollection(page) {
  const go = async (hash, selector) => {
    await page.evaluate((h) => (location.hash = h), hash)
    await page.waitForSelector(selector)
  }
  await go('library', '.library-portal')
  await page.fill('#query', 'komrska')
  await page.click('[href="#collection/cz-komrska-cyklus"]')
  await page.waitForSelector('.work-detail')
  await page.click('.work-navigation a')
  await page.waitForSelector('#work-list')
  const rows = page.locator('.work-row')
  assert.equal(await rows.count(), collection.length)
  await page.click('[data-format="book"]')
  await page.selectOption('#work-language', 'both')
  await page.check('#open-only')
  assert.equal(await rows.count(), lookup({ kind: 'book', lang: 'both', open: true }).length)
  await page.fill('#query', 'lidske jednani')
  await page.click('#work-list [href="#collection/en-human-action"]')
  await page.waitForSelector('.work-detail')
  await page.click('[data-guide="cs"]')
  const work = collection.find((w) => w.id === 'en-human-action')
  assert.equal(await page.textContent('.annotation'), work.cs)
  assert.equal(await page.getAttribute('.edition-grid article > .source-action', 'href'), work.url)
  assert.equal(
    await page.getAttribute('.other-edition a[href^="#"]', 'href'),
    '#collection/cz-mises-jednani',
  )
  await page.click('.work-detail .save')
  await page.click('.saved-link')
  await page.click('.saved-notes a[href="#collection/en-human-action"]')
  await page.click('.work-detail .save')
  await page.click('.edition-questions a >> nth=0')
  await page.waitForSelector('.quick-czech[open]')
  const id = work.notes[0]
  assert.equal(await page.textContent('.quick-czech h3'), questions[id])
  assert.equal(await page.textContent('.quick-czech p'), answers[id])
  assert.equal(await page.locator('.source-links a').count(), byNote.get(id).length)
  await page.click('#tr-question')
  await page.waitForSelector('#tr-preview')
  assert.equal(await page.textContent('#tr-preview'), await page.textContent('.node-page h1'))
  await page.click('#tr-paste')
  await page.fill('#tr-input', 'An example.')
  await page.click('#tr-swap')
  assert.equal(await page.getAttribute('#tr-input', 'lang'), 'cs')
  await page.keyboard.press('Escape')
  await go('collection', '#work-list')
  assert.equal(await page.inputValue('#query'), 'lidske jednani')
  await page.click('#reset-works')
  await page.click('[data-guide=en]')
  await page.keyboard.press('Control+k')
  await page.fill('#lookup', 'Kdo by stavel silnice')
  assert.ok(await page.locator('.lookup-items [href="#note/roads"]').isVisible())
  await page.click('#close')
  await page.click('#site-header a[href="#library"]')
  await page.waitForSelector('.library-portal')
  await page.fill('#query', '')
  await page.waitForSelector('#grid .card')
  await go('brain', '.study-banner')
  console.log(
    'Collection filters, bilingual guides, saved editions, Czech answers and translation panel passed.',
  )
}
