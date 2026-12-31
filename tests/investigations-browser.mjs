import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { caseIndex } from '../src/simulators/caseIndex.ts'
import { caseText } from '../src/simulators/caseText.ts'
import { articles } from './repository.mjs'
import { translateCzech } from '../src/translation/czech.ts'
import tables from '../src/verified/tables.json' with { type: 'json' }
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = 'https://praxeum.test/AncapBrain/'
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 840 } })
  const errors = []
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
  await page.goto(start + '#simulator/policy-trends/-8-46-40')
  await page.waitForSelector('#case-difference')
  assert.equal(await page.textContent('#case-difference'), '+4')
  await page
    .context()
    .grantPermissions(['clipboard-write', 'clipboard-read'], { origin: new URL(start).origin })
  await page.click('#case-copy')
  await page.waitForFunction(
    async (url) => (await navigator.clipboard.readText()) === url,
    page.url(),
  )
  await page.goto(start + '#simulator/hiring-cost/999-99-0')
  await page.waitForSelector('[data-save="hiring-cost"]')
  assert.equal(await page.textContent('#case-difference'), '−1')
  await page.selectOption('#case-axis', '1')
  await page.locator('#case-plot').click({ position: { x: 1, y: 13 } })
  await page.locator('#case-1').press('End')
  assert.equal(await page.textContent('#case-difference'), '−21')
  await page.click('[data-lang=cs]')
  await page.waitForSelector('html[lang=cs]')
  assert.equal(await page.textContent('#case-difference'), '−21')
  await page.click('[data-lang=en]')
  const displayed = (s) => s.replace(/[ \s]/g, '').replace('−', '-')
  for (const [lang, width] of [
    ['en', 1280],
    ['cs', 320],
  ]) {
    const tr = (t) => (lang === 'cs' ? translateCzech(t) : t)
    if (lang === 'cs') await page.click('[data-lang=cs]')
    await page.setViewportSize({ width, height: 840 })
    for (const { id, proof, article, note } of caseIndex) {
      const t = caseText[id]
      const a = articles.find((a) => a.id === article)
      await page.goto(start + '#read/' + article)
      await page.waitForSelector('.reader [href="#simulator/' + id + '"]')
      assert.equal(await page.textContent('.reader h1'), tr(a.title), article)
      assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1), article)
      await page.click('.reader a.action[href="#simulator/' + id + '"]')
      await page.waitForSelector('.investigation')
      assert.equal(await page.textContent('.investigation h1'), tr(t.title))
      assert.equal(await page.textContent('.lab-intro'), tr(t.intro))
      assert.equal(await page.getAttribute('.lab-reading a', 'href'), '#note/' + note)
      assert.ok(await page.locator('.lab-reading a[href^="#archive/"]').count(), id)
      await page.click('.lab-foot summary')
      assert.equal(await page.textContent('.lab-foot details p:first-of-type'), tr(t.method))
      const { axes, rows } = tables.investigations[id]
      for (const [index, [, v]] of t.presets.entries()) {
        const result = await page.evaluate((i) => {
          document.querySelector('[data-example="' + i + '"]').click()
          const value = (id) => document.getElementById(id)?.textContent
          return {
            inputs: [...document.querySelectorAll('.lab-inputs input')].map((c) =>
              c.type === 'checkbox' ? Number(c.checked) : c.valueAsNumber,
            ),
            numbers: ['case-value-0', 'case-value-1', 'case-extra', 'case-difference'].map(value),
            count: value('case-count'),
            flags: [...document.querySelectorAll('.logic-findings dd')].map((el) =>
              Number(el.classList.contains('yes')),
            ),
            width: document.body.scrollWidth,
            figure: document.querySelector('.lab-figure').getBoundingClientRect().width,
          }
        }, index)
        assert.deepEqual(result.inputs, v, id)
        assert.ok(
          result.width <= width + 1 && result.figure > (width === 320 ? 240 : 530),
          id + ' layout at ' + width,
        )
        const r = rows[axes.reduce((i, axis, j) => i * axis.length + axis.indexOf(v[j]), 0)]
        if (result.count) assert.equal(result.count, r[0] + ' / 6')
        else if (result.flags.length) assert.deepEqual(result.flags, r)
        else
          assert.deepEqual(
            result.numbers.map((v) => Number(displayed(v))),
            [...r, r[0] - r[1]],
            id,
          )
        assert.ok(
          t.explain.map(tr).includes(await page.textContent('#case-verdict')),
          id + ' verdict',
        )
      }
      if (lang === 'en') {
        await page.click('.lab-foot [data-theorem-id="' + proof + '"]')
        assert.equal(await page.inputValue('#theorem'), proof)
        assert.ok(
          (await page.textContent('dialog .highlight')).includes('theorem ' + proof.split('.')[1]),
        )
        await page.keyboard.press('Escape')
      } else {
        await page.click('.lab-reading a[href="#note/' + note + '"]')
        await page.waitForSelector('.node-actions a[href="#simulator/' + id + '"]')
        assert.ok(
          await page.locator('.node-actions [data-theorem-id="' + proof + '"]').count(),
          note,
        )
      }
    }
    console.log(lang, 'articles, 51 presets, language, layout and links checked')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
