import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = process.env.APP_URL || 'https://praxeum.test/'
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 825 } })
  const errors = []
  page.setDefaultTimeout(7500)
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('requestfailed', (r) => errors.push('request failed ' + r.url().slice(0, 120)))
  if (!process.env.APP_URL) {
    // Load only the built artifact. Fail if it needs any external file.
    await page.route('**/*', (route) =>
      route.request().url() === start
        ? route.fulfill({ path: fileURLToPath(new URL('../dist/index.html', import.meta.url)) })
        : route.abort(),
    )
    await page.context().setOffline(true)
  }
  await page.goto(start)
  const click = (s) => page.locator(s).click()
  const text = async (s) => (await page.locator(s).textContent()).trim()
  const setX = (n) =>
    page.locator('#slider').evaluate((el, n) => {
      el.value = n
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }, n)
  const snapshot = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({ path: process.env.SHOTS + '/' + name + '.png', fullPage: true })
  }
  const close = async () => {
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
  }
  await page.waitForSelector('#chart svg')
  await page.evaluate(() => document.fonts.ready)
  await snapshot('home')
  assert.equal(await text('.value-tag'), 'MU = 39')
  await click('[data-act=plus]')
  assert.equal(await text('#reading'), '5')
  await page.selectOption('[data-param="1"]', '2')
  assert.match(await text('.steps'), /rank equally/)
  await click('[data-step="2"]')
  await snapshot('tie')
  await click('[data-open=proof]')
  assert.match(await text('.code-head'), /Marginal.diminishing/)
  await page.selectOption('#file', 'Examples')
  assert.match(await text('.code'), /examples_ranked/)
  await close()
  await click('[data-act=reset]')
  await click('.play')
  await page.waitForFunction(() => document.querySelector('#reading').textContent === '5')
  await click('.play')
  assert.equal(await text('#reading'), '5')
  const box = await page.locator('#chart').boundingBox()
  await page.mouse.click(box.x + box.width - 22, box.y + 55)
  assert.equal(await text('#reading'), '10')
  await click('[data-act=minus]')
  assert.equal(await text('#reading'), '9')
  await click('[data-act=reset]')
  for (const [i, name] of ['Marginal', 'Capital', 'Exchange', 'Prices', 'Ceiling'].entries()) {
    await click(`[data-select="${i}"]`)
    await snapshot(name)
    await click('[data-open=proof]')
    assert.match(await text('.code-head'), new RegExp(name + '\\.'))
    assert.ok((await text('.highlight')).includes('theorem'))
    if (i === 0) await snapshot('lean')
    await close()
    for (const mode of ['table', 'model', 'source']) {
      await click(`[data-open=${mode}]`)
      assert.ok((await text('.dialog-content')).length > 60)
      await close()
    }
    for (let s = 0; s < 3; s++) {
      await click(`[data-step="${s}"]`)
      assert.ok(await page.locator(`#reason-${s} .katex`).isVisible())
    }
    const slider = page.locator('#slider')
    await setX(await slider.getAttribute('min'))
    assert.ok(await page.isDisabled('[data-act=minus]'))
    await setX(await slider.getAttribute('max'))
    assert.ok(await page.isDisabled('[data-act=plus]'))
    if (i === 1) {
      await page.selectOption('[data-param="1"]', '0')
      assert.equal(await text('.value-tag'), 'PV = $100.00')
    }
    if (i === 2) {
      await setX(16)
      assert.match(await text('.steps'), /indifferent/)
    }
    if (i === 3) assert.match(await text('.steps'), /stays at zero/)
    if (i === 4) assert.match(await text('.steps'), /All demand is met/)
    await click('[data-act=reset]')
    console.log(name, 'passed')
  }
  await click('.help')
  await close()
  await click('a[href="#proofs"]')
  await page.locator('.entry').first().waitFor()
  await snapshot('proofs')
  assert.equal(await page.locator('.entry').count(), 5)
  await click('a[href="#sources"]')
  await page.locator('.books').waitFor()
  await snapshot('sources')
  await click('[data-select="4"]')
  await page.locator('#slider').waitFor()
  assert.match(await text('#model-title'), /Price Ceilings/)
  for (const width of [320, 390, 768, 990, 1024, 1211, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    for (let i = 0; i < 5; i++) {
      await page.locator(`[data-select="${i}"]`).evaluate((el) => el.click())
      await page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      )
      const issues = await page.evaluate(() =>
        [
          document.body,
          ...document.querySelectorAll('.workspace,.panel,.economist,.controls,.conclusion'),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.className),
      )
      assert.deepEqual(issues, [], `overflow on ${width} model ${i}: ${issues}`)
      if (width === 390) await snapshot('phone' + i)
    }
  }
  assert.deepEqual(errors, [])
  console.log('Navigation, controls, dialogs and layout checks passed.')
} finally {
  await browser.close()
}
