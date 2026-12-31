import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import models from '../src/translation/models.json' with { type: 'json' }

// Run after npm run offline. Simulate Mozilla's immutable attachments with
// authenticated local copies. No network, native polyfill or translation stub.
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const files = Object.values(models).flatMap(Object.values)
const errors = []
try {
  for (const [embedded, pages] of process.env.TEST_PAGES
    ? [[false, true]]
    : [
        [false, false],
        [true, false],
      ]) {
    const page = await browser.newPage({ offline: true, viewport: { width: 375, height: 780 } })
    await page.addInitScript(() =>
      Object.defineProperty(window, 'Translator', { value: undefined }),
    )
    page.setDefaultTimeout(105000)
    page.on('pageerror', (e) => errors.push(e.message))
    await page.routeWebSocket(/.*/, (ws) =>
      ws.onMessage((s) => {
        const [k, id] = JSON.parse(s)
        if (k === 'REQ') ws.send(JSON.stringify(['EOSE', id]))
      }),
    )
    const base = pages ? 'https://praxeum.test/AncapBrain/' : 'https://praxeum.test/'
    const calls = []
    await page.route('https://**/*', (route) => {
      const url = route.request().url()
      if (pages && url.startsWith(base))
        return route.fulfill({ path: 'dist/site/' + (url.slice(base.length) || 'index.html') })
      if (url === base)
        return route.fulfill({ path: embedded ? 'dist/Praxeum-offline.html' : 'dist/index.html' })
      calls.push(url)
      const hit = files.find((item) => item.url === url)
      if (!hit || route.request().method() !== 'GET' || route.request().postData())
        return route.abort()
      return route.fulfill({
        body: readFileSync((process.env.MODEL_CACHE || '.languages') + '/' + hit.hash),
        headers: { 'Access-Control-Allow-Origin': '*' },
      })
    })
    await page.goto(base, { timeout: 180000 })
    await page.click('#translate')
    assert.deepEqual(calls, [])
    for (const [text, match] of [
      ['Who will build the roads?', /silnic/i],
      ['Proč jsou tržní ceny důležité?', /price/i],
      ['Property rights and market prices.', /cen|práv/i],
    ]) {
      await page.fill('#tr-input', text)
      await page.click('#tr-start')
      await page.waitForFunction(
        () =>
          document.querySelector('#tr-output p') ||
          /unavailable|nezdařil/.test(document.querySelector('#tr-status').textContent),
      )
      assert.match(await page.textContent('#tr-output'), match)
      await page.click('#tr-swap')
    }
    assert.equal(calls.length, embedded ? 0 : 6)
    assert.equal(new Set(calls).size, calls.length)
    await page.keyboard.press('Escape')
    await page.evaluate(() => (location.hash = 'note/roads'))
    await page.waitForSelector('.node-page')
    await page.click('#translate')
    await page.click('#tr-start')
    await page.waitForSelector('#tr-output h3')
    assert.match(await page.textContent('#tr-output h3'), /silnic/i)
    await page.click('#tr-start')
    await page.click('#close')
    assert.deepEqual(errors, [])
    console.log(
      embedded
        ? 'Standalone translation passed without network requests.'
        : 'Both models, cache reuse, reading translation and cancellation passed.',
    )
    await page.close()
  }
} finally {
  await browser.close()
}
