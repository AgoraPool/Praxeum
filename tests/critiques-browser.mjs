import assert from 'node:assert/strict'
import { critiques, critiqueTopics } from '../src/brain/data.ts'
import { articles } from './repository.mjs'
import tables from '../src/verified/tables.json' with { type: 'json' }

export async function testCritiques(page) {
  await page.click('#navigation')
  await page.click('.navigation-modal details summary')
  await page.click('.navigation-modal [href="#critiques"]')
  await page.waitForSelector('.quick-critique')
  assert.equal(await page.locator('.quick-critique').count(), critiques.length)
  assert.equal(await page.locator('.quick-critique[open]').count(), 1)
  const hasContrast = (element) => {
    const luminance = (css) =>
      css
        .match(/\d+/g)
        .slice(0, 3)
        .reduce((sum, channel, i) => {
          const c = Number(channel) / 255
          return (
            sum +
            [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
          )
        }, 0)
    let parent = element
    while (parent.parentElement && getComputedStyle(parent).backgroundColor === 'rgba(0, 0, 0, 0)')
      parent = parent.parentElement
    const a = luminance(getComputedStyle(element).color)
    const b = luminance(getComputedStyle(parent).backgroundColor)
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5
  }
  assert.ok(await page.locator('.quick-critique summary').first().evaluate(hasContrast))
  await page.click('[data-collection="1"]')
  assert.equal(await page.locator('.quick-critique').count(), critiqueTopics[1].items.length)
  await page.selectOption('#critique-kind', 'Empirical')
  assert.equal(
    await page.locator('.quick-critique').count(),
    critiqueTopics[1].items.filter((n) => n.kind === 'Empirical').length,
  )
  await page.fill('#query', 'zzzzzz')
  await page.click('#reset-critiques')
  assert.equal(await page.locator('.quick-critique').count(), critiques.length)
  for (const [term, id] of [
    ['why is Austrian economics pseudoscience', 'falsifiability'],
    ['work or starve', 'work-or-starve'],
    ['who feeds the poor', 'charity'],
    ['warlords', 'warlords'],
    ['Krugman', 'recession'],
  ]) {
    await page.fill('#query', term)
    assert.ok(await page.locator('[data-critique="' + id + '"]').isVisible(), term)
  }
  await page.fill('#query', '')
  await page.click('[data-critique="cartels"] summary')
  await page.waitForSelector('[data-critique="cartels"][open]')
  await page.click('[data-critique="cartels"] [href="#note/cartels"]')
  await page.waitForSelector('#example-input')
  for (const n of critiques) {
    await page.evaluate((id) => (location.hash = 'note/' + id), n.id)
    await page.waitForFunction(
      (title) => document.querySelector('.node-page h1')?.textContent === title,
      n.title,
    )
    const refs = page.locator('.critique-sources details')
    assert.equal(await refs.count(), n.sourceNumbers.length)
    const reading = articles.find((a) => a.id === n.readings[0])
    assert.deepEqual(
      await refs
        .locator('a[href^="https://"]')
        .evaluateAll((nodes) => nodes.map((el) => el.getAttribute('href'))),
      n.sourceNumbers.map((i) => reading.sources[i - 1].url),
    )
    assert.ok(await refs.first().locator('summary').evaluate(hasContrast))
    assert.equal(
      await page.locator('.critique-reading').getAttribute('href'),
      '#read/' + reading.id,
    )
    assert.ok((await page.textContent('.critique-test')).includes(n.test))
    const rows = tables.examples[n.id]
    if (!rows) continue
    const cutoff = rows.findIndex(([a, b]) => a === b)
    const messages = []
    for (const input of [cutoff - 1, cutoff, cutoff + 1]) {
      await page.locator('#example-input').evaluate((el, val) => {
        el.value = String(val)
        el.dispatchEvent(new Event('input'))
      }, input)
      const values = await page.locator('.amount-row b').allTextContents()
      assert.deepEqual(
        values.map((s) => Number(s.replaceAll(/[$,]/g, ''))),
        rows[input].map((v) => (n.id === 'cartels' ? v / 100 : v)),
      )
      messages.push(await page.textContent('#example-result'))
    }
    assert.equal(new Set(messages).size, 3)
    await page.click('.example-proof:not(.ordinal-proof)')
    await page.waitForSelector('dialog .highlight')
    assert.equal(await page.inputValue('#theorem'), n.proof)
    await page.keyboard.press('Escape')
    if (n.id === 'welfare-comparisons') {
      assert.equal(await page.textContent('.critique-example output'), '3×')
      await page.click('.ordinal-proof')
      await page.waitForSelector('dialog .highlight')
      assert.equal(await page.inputValue('#theorem'), 'Debate.ordinal_conflict')
      await page.keyboard.press('Escape')
    }
  }
  await page.click('.critique-reading')
  await page.waitForSelector('.reader h1')
  await page.click('.reader sup a[data-anchor="cite-1"]')
  assert.ok(await page.locator('#cite-1').isVisible())
  await page.click('#site-header a[href="#brain"]')
  console.log(
    'Critique search, source locators, thresholds, proof selection and reading navigation passed.',
  )
}
