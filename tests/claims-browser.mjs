import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { claims, claimCs } from '../src/brain/claimData.ts'
import { evidence } from '../src/brain/data.ts'
import { translateCzech } from '../src/translation/czech.ts'
import { articles } from './repository.mjs'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = 'https://praxeum.test/AncapBrain/'
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 840 },
    offline: true,
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const errors = []
  page.setDefaultTimeout(15000)
  page.on('pageerror', (e) => errors.push(e.message))
  await page.routeWebSocket('**/*', (ws) =>
    ws.onMessage((s) => {
      const [k, id] = JSON.parse(s)
      if (k === 'REQ') ws.send(JSON.stringify(['EOSE', id]))
    }),
  )
  await page.route('**/*', (r) =>
    r.request().url() === start ? r.fulfill({ path: 'dist/index.html' }) : r.abort(),
  )
  const open = (hash) => page.goto(start + hash)
  const press = (k) => page.keyboard.press(k)
  const casePanel = async (c) => page.waitForSelector('#claim-detail [href="#read/' + c.id + '"]')
  const fits = async (id) =>
    assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1), id)
  await open('')
  await page.click('#navigation')
  await page.click('.navigation-modal a[href="#claims"]')
  await casePanel(claims[0])
  assert.equal(await page.locator('.claim-row').count(), claims.length)
  await press('j')
  await press('j')
  await press('Enter')
  await casePanel(claims[1])
  await page.click('#copy-claim')
  await page.waitForFunction(
    (url) => navigator.clipboard.readText().then((s) => s === url),
    start + '#claims/' + claims[1].id,
  )
  await press('/')
  await page.keyboard.type('Prazske jaro')
  assert.equal(await page.locator('.claim-row').count(), 1)
  await page.waitForSelector('#claim-detail [href="#read/prague-reform"]')
  await page.fill('#query', 'zzzzzzzz')
  await page.click('.claim-empty button')
  await page.click('[data-group="2"]')
  const region = claims.filter((c) => c.group === claims.find((c) => c.id === 'mao-leap').group)
  assert.equal(await page.locator('.claim-row').count(), region.length)
  await page.click('.claim-tools a:last-of-type')
  await casePanel(region[1])
  await page.click('[data-group="-1"]')
  await press('Control+k')
  await page.fill('#lookup', 'Kardelj')
  await page.click('.lookup-items [href="#claims/tito-enterprises"]')
  await page.waitForSelector('#claim-detail [href="#read/tito-enterprises"]')
  for (const lang of ['en', 'cs']) {
    const cs = lang === 'cs'
    const tr = (s) => (cs ? translateCzech(s) : s)
    if (cs) {
      await page.setViewportSize({ width: 320, height: 780 })
      await page.click('[data-lang=cs]')
      await page.waitForFunction(
        () => document.querySelector('.claim-guide h1')?.textContent === 'Socialismus a stát',
      )
      await page.click('#browse-claims')
      await page.click('.claim-row[href="#claims/mao-leap"]')
      await page.waitForSelector('#claim-detail [href="#read/mao-leap"]')
      assert.ok(!(await page.locator('#claim-list').isVisible()))
    }
    for (const c of claims) {
      const a = articles.find((a) => a.id === c.id)
      const e = evidence.find((e) => e.id === c.record)
      await open('#claims/' + c.id)
      await casePanel(c)
      await page.click('.claim-source summary')
      assert.equal(await page.textContent('#claim-detail h2'), tr(c.title))
      assert.deepEqual(
        await page.locator('#claim-detail > p').allTextContents(),
        [tr(c.defense), tr(c.reply ?? a.answer)],
        c.id,
      )
      assert.equal(await page.textContent('.claim-question p'), tr(c.question))
      assert.deepEqual(await page.locator('.claim-source p').allTextContents(), [
        tr(e.finding),
        tr(e.limit),
      ])
      assert.equal(await page.getAttribute('.claim-source a[target]', 'href'), e.url)
      assert.equal(
        await page.getAttribute('.claim-links a:last-child', 'href'),
        '#archive/' + c.record,
      )
      await fits(c.id)
      if (!c.featured) continue
      await page.click('.claim-primary')
      await page.waitForSelector('.reader [href="#claims/' + c.id + '"]')
      assert.equal(await page.textContent('.reader h1'), tr(a.title), c.id)
      assert.equal(await page.locator('.reader .citation').count(), a.sources.length)
      assert.ok(await page.locator('.reader [href="#archive/' + c.record + '"]').count(), c.id)
      assert.deepEqual(
        await page.locator('.reader .citation p').allTextContents(),
        a.sources.map((s) => tr(s.note)),
      )
      await fits('article ' + c.id)
    }
    console.log(lang, claims.length, 'positions, evidence, reading and translation links passed.')
  }
  await press('g')
  await press('x')
  await casePanel(claims[0])
  assert.equal(await page.textContent('.claim-guide h3'), claimCs['The strongest case'])
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
