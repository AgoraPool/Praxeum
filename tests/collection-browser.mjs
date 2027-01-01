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
  const language = async (code) => {
    await page.click(`#site-header [data-lang="${code}"]`)
    await page.waitForSelector(`html[lang="${code}"]`)
  }
  await go('library', '.browse #query')
  await language('en')
  await page.fill('#query', 'komrska')
  await page.click('#grid [href="#read/work-cz-komrska-cyklus"]')
  await page.click('.reader .reading-link[href="#collection/cz-komrska-cyklus"]')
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
  const filtered = await rows.count()
  await page.click('.collection-help summary')
  await language('cs')
  assert.equal(await page.inputValue('#query'), 'lidske jednani')
  assert.equal(await page.inputValue('#work-language'), 'both')
  assert.equal(await page.isChecked('#open-only'), true)
  assert.equal(await page.getAttribute('[data-format="book"]', 'aria-pressed'), 'true')
  assert.equal(await page.locator('.collection-help[open]').count(), 1)
  assert.equal(await rows.count(), filtered)
  assert.equal(await page.textContent('#work-count'), 'Počet vydání · ' + filtered)
  await page.click('#work-list [href="#collection/en-human-action"]')
  await page.waitForSelector('.work-detail')
  const work = collection.find((w) => w.id === 'en-human-action')
  const annotation = await page.locator('.annotation').elementHandle()
  assert.equal(await annotation.textContent(), work.cs)
  assert.equal(await page.textContent('.work-detail h1'), work.title)
  assert.equal(await page.locator('[data-guide], #translate-source').count(), 0)
  await language('en')
  assert.equal(await annotation.textContent(), work.en)
  await language('cs')
  assert.equal(await annotation.textContent(), work.cs)
  assert.equal(await annotation.evaluate((node) => node.isConnected), true)
  assert.equal(
    await page.textContent('.edition-questions a:first-child span'),
    questions[work.notes[0]],
  )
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
  await page.waitForSelector('.node-page .first-claim')
  const id = work.notes[0]
  await page.waitForFunction(
    ([title, claim]) =>
      document.querySelector('.node-page h1')?.textContent === title &&
      document.querySelector('.first-claim')?.textContent.trim() === claim,
    [questions[id], answers[id]],
  )
  assert.equal(await page.locator('.quick-czech, #tr-question').count(), 0)
  assert.equal(await page.locator('.source-links a').count(), byNote.get(id).length)
  await go('collection', '#work-list')
  assert.equal(await page.inputValue('#query'), 'lidske jednani')
  await page.click('#reset-works')
  await language('en')
  await page.keyboard.press('Control+k')
  await page.fill('#lookup', 'Kdo by stavel silnice')
  await page.waitForSelector('.lookup-items [href="#read/question-roads"]')
  await page.click('#close')
  await page.click('#navigation')
  await page.click('.navigation-modal a[href="#library"]')
  await page.waitForSelector('.browse #query')
  await page.fill('#query', '')
  await page.waitForSelector('#grid .card')
  await go('brain/questions', '.study-banner')
  console.log(
    'Collection filters, bilingual guides, saved editions and global Czech answers passed.',
  )
}
