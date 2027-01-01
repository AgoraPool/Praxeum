import { examples } from '../src/studies/examples.ts'
import assert from 'node:assert/strict'
import { studies, fields, studyById } from '../src/studies/index.ts'
import { reference } from '../src/studies/references.ts'

export async function testStudies(page) {
  await page.click('.study-banner')
  const rows = page.locator('#study-list .study-result')
  await rows.first().waitFor()
  assert.equal(await rows.count(), studies.length)
  for (const [index, field] of fields.entries()) {
    await page.click('[data-field="' + index + '"]')
    assert.equal(await rows.count(), field.items.length)
  }
  await page.click('[data-field="-1"]')
  await page.check('#proofs-only')
  assert.equal(await rows.count(), studies.filter((s) => s[7]).length)
  await page.selectOption('#book-filter', 'U')
  assert.equal(await rows.count(), studies.filter((s) => s[0].startsWith('U') && s[7]).length)
  await page.fill('#query', 'hasici')
  assert.equal(await rows.count(), 1)
  await rows.first().click()
  await page.waitForSelector('.study-page')
  assert.match(page.url(), /#studies\/U75$/)
  await page.click('.study-nav a')
  await page.waitForSelector('#query')
  assert.equal(await page.inputValue('#query'), 'hasici')
  await page.click('#reset-studies')
  assert.equal(await rows.count(), studies.length)
  await page.fill('#query', 'salganik')
  assert.ok(await page.locator('#study-list [href="#studies/R8"]').isVisible())
  await page.click('#reset-studies')
  for (const id of ['R6', 'R10', 'U75', 'R170', 'R8']) {
    const [, title, reasoning, challenge, reply, test, keys, proof] = studyById.get(id)
    await page.evaluate((id) => (location.hash = 'studies/' + id), id)
    await page.waitForFunction(
      (title) => document.querySelector('.study-page h1')?.innerText === title,
      title,
    )
    for (const paragraph of [reasoning, challenge, reply, test])
      assert.ok((await page.textContent('.study-page article')).includes(paragraph))
    assert.deepEqual(
      await page
        .locator('.study-source a[target]')
        .evaluateAll((links) => links.map((a) => a.getAttribute('href'))),
      keys.map((k) => reference(k).url),
    )
    assert.equal(await page.locator('.study-proof').count(), proof ? 1 : 0)
    if (proof) {
      assert.equal(await page.textContent('.study-example'), examples[proof])
      await page.click('.study-proof button')
      await page.waitForSelector('dialog .highlight')
      assert.equal(await page.inputValue('#theorem'), proof)
      await page.keyboard.press('Escape')
    }
  }
  await page.click('.study-origin')
  await page.click('.folio-study')
  await page.click('.study-nav [data-save]')
  await page.click('.saved-link')
  await page.click('.saved-notes [href="#studies/R8"]')
  await page.click('.study-nav [data-save]')
  await page.keyboard.press('Control+k')
  await page.fill('#lookup', 'uninsured neighbor')
  await page.click('.lookup-items [href="#read/study-u75"]')
  await page.click('.reader .reading-link[href="#studies/U75"]')
  await page.click('.study-source a[href="#archive/obion-county"]')
  await page.click('.archive-related a[href="#studies/U75"]')
  await page.waitForSelector('.study-proof')
  await page.click('#site-header a[href="#brain"]')
  await page.waitForSelector('#brain-find')
  await page.keyboard.press('g')
  await page.keyboard.press('q')
  await page.waitForSelector('.study-banner')
  console.log(
    'Study filters, objections, sources, proof selection, bookmarks, global search and backlinks passed.',
  )
}
