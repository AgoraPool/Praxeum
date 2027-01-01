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
    // Simulate an online first download using only the intercepted files.
    // The standalone version must work with the browser fully offline.
    const page = await browser.newPage({
      offline: embedded,
      serviceWorkers: 'block',
      viewport: { width: 375, height: 780 },
    })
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
    const base = pages ? 'https://praxeum.test/Praxeum/' : 'https://praxeum.test/'
    const calls = []
    await page.route('**/*', (route) => {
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
    const switchTo = async (lang) => {
      await page.click('[data-lang=' + lang + ']')
      await page.waitForSelector(
        'html[lang=' + lang + '] [data-lang=' + lang + '][aria-pressed=true]',
      )
      assert.equal(await page.locator('dialog[open]').count(), 0)
    }
    const visit = async (hash, selector) => {
      await page.evaluate((hash) => (location.hash = hash), hash)
      await page.waitForSelector(selector)
    }
    await switchTo('cs')
    assert.equal(await page.textContent('main h1'), 'Mozek ankapu')
    assert.equal(await page.evaluate(() => localStorage.getItem('praxeum.language')), 'cs')
    await page.reload()
    await page.waitForSelector('html[lang=cs] main h1')
    assert.equal(await page.textContent('main h1'), 'Mozek ankapu')
    await visit('note/roads', '.node-page')
    await page.waitForFunction(
      () => document.querySelector('.node-objection h2')?.textContent === 'Námitka',
    )
    assert.match(await page.textContent('.first-claim'), /náklady na ulice/i)
    await visit('studies', '.study-result')
    await page.fill('#query', 'vybirani vypalneho')
    await page.waitForSelector('.study-result')
    assert.match(await page.textContent('.study-result strong'), /výpalného/)
    await switchTo('en')
    assert.equal(await page.inputValue('#query'), 'vybirani vypalneho')
    assert.match(await page.textContent('.study-result strong'), /protection racket/)
    await switchTo('cs')
    await visit('read/roads', '.reader .lead')
    const lead = await page.locator('.reader .lead').elementHandle()
    const content = await lead.textContent()
    assert.match(content, /silnic/i)
    const draft = 'Příspěvek ke článku · original draft'
    await page.fill('#comment-body', draft)
    await switchTo('en')
    assert.match(await lead.textContent(), /road/i)
    await switchTo('cs')
    assert.equal(await lead.textContent(), content)
    assert.equal(await page.inputValue('#comment-body'), draft)
    await visit('simulator/cycle', '#timeline svg')
    const slider = await page.locator('#quarter').elementHandle()
    await slider.evaluate((el) => {
      el.value = '12'
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await switchTo('en')
    assert.ok(await slider.evaluate((el) => el.isConnected && el.value === '12'))
    await switchTo('cs')
    assert.equal(await slider.inputValue(), '12')
    assert.deepEqual(calls, [])
    // As with new relay text there is no static translation for these strings.
    const add = async (language, text) =>
      page.evaluateHandle(
        ({ language, text }) => {
          const node = document.createElement('p')
          node.dataset.written = language
          node.textContent = text
          document.querySelector('main').append(node)
          return node
        },
        { language, text },
      )
    const english = 'The price of bread on the market has increased.'
    const czech = 'Proč jsou tržní ceny důležité?'
    const a = await add('en', english)
    await page.waitForFunction((el) => /cen|chleb/i.test(el.textContent), a)
    await switchTo('en')
    assert.equal(await a.textContent(), english)
    const b = await add('cs', czech)
    await page.waitForFunction((el) => /price/i.test(el.textContent), b)
    await switchTo('cs')
    assert.equal(await b.textContent(), czech)
    await page.waitForFunction((el) => /cen|chleb/i.test(el.textContent), a)
    assert.equal(calls.length, embedded ? 0 : 6)
    assert.equal(new Set(calls).size, calls.length)
    await add('en', 'This article was just published.')
    await switchTo('en')
    await visit('note/roads', '.node-page')
    assert.match(await page.textContent('.node-page h1'), /roads/i)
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
