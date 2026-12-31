import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { builtinNotes } from '../src/brain/data.ts'
import { collection } from '../src/collection/index.ts'

// Reproduce a project site, including the case-sensitive /AncapBrain/ prefix.
// Intercept only URLs present in the artifact. No SPA fallback or CDN.
const base = 'https://agorapool.github.io/AncapBrain/'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
try {
  const page = await browser.newPage({ offline: true, viewport: { width: 1366, height: 840 } })
  page.setDefaultTimeout(25000)
  const errors = []
  const loaded = new Map()
  page.on('pageerror', (err) => errors.push(err.message))
  await page.routeWebSocket(/.*/, (ws) =>
    ws.onMessage((s) => {
      const [k, id] = JSON.parse(s)
      if (k === 'REQ') ws.send(JSON.stringify(['EOSE', id]))
    }),
  )
  await page.route('**/*', async (route) => {
    const url = route.request().url().split('#')[0]
    if (url.startsWith(base)) {
      const path = url.slice(base.length) || 'index.html'
      try {
        const file = 'dist/site/' + path
        loaded.set(path, readFileSync(file))
        return await route.fulfill({ path: file })
      } catch {}
    }
    errors.push(url)
    return route.abort()
  })
  const press = async (...keys) => {
    for (const key of keys) await page.keyboard.press(key)
  }
  const shown = async (selector) => page.waitForSelector(selector)
  const active = () => page.evaluate(() => document.activeElement?.getAttribute('href'))
  const hash = () => new URL(page.url()).hash
  await page.goto(base)
  await shown('#brain-find')
  await page.evaluate(() => document.fonts.ready)
  const bytes = [...loaded.values()].reduce((s, data) => s + data.length, 0)
  const gz = [...loaded.values()].reduce((s, data) => s + gzipSync(data).length, 0)
  assert.ok(bytes < 1250000, 'Home exceeded 1.25 MB at ' + bytes + ' bytes')
  assert.ok(![...loaded.keys()].some((path) => /translator|bergamot|pages-|view-|KaTeX/.test(path)))
  console.log('Home requested', loaded.size, 'assets,', bytes, 'bytes,', gz, 'gzip bytes')
  assert.equal(await page.locator('.question').count(), builtinNotes.length)
  await press('j', 'j', 'k')
  assert.equal(await active(), '#note/calculation')
  await press('2', 'j')
  assert.equal(await active(), '#note/roads')
  await press('Enter')
  await shown('.node-page')
  assert.equal(hash(), '#note/roads')
  await press('s')
  assert.equal(await page.getAttribute('.brain-crumb .save', 'aria-pressed'), 'true')
  await press('s', 'g', 'm')
  await shown('#map-center')
  assert.equal(hash(), '#map/roads')
  await press('h')
  await shown('.node-page')
  assert.equal(hash(), '#note/roads')
  await press('h')
  await shown('#brain-find')
  assert.equal(await active(), '#note/roads')
  await press('Shift+G')
  assert.equal(await active(), '#note/' + builtinNotes.at(-1).id)
  await press('g', 'g')
  assert.equal(await active(), '#note/calculation')
  await press('f')
  await shown('.link-hint')
  await press('Escape')
  assert.equal(await page.locator('.link-hint').count(), 0)
  await press('f')
  await shown('.link-hint')
  const target = await page.evaluate(() => {
    const box = document.querySelector('[href="#library"]').getBoundingClientRect()
    return Array.from(document.querySelectorAll('.link-hint')).find(
      (x) => Math.abs(x.getBoundingClientRect().left - box.left + 8) < 1,
    )?.textContent
  })
  assert.ok(target)
  await press(...target)
  await shown('.library-portal')
  await press('g', 'l')
  await shown('.work-row')
  assert.equal(await page.locator('.work-row').count(), collection.length)
  await press('/')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'query')
  await page.keyboard.type('gjkft?')
  assert.equal(await page.inputValue('#query'), 'gjkft?')
  assert.equal(hash(), '#collection')
  await page.fill('#query', 'urza')
  await press('Escape')
  assert.equal(await page.inputValue('#query'), 'urza')
  await press('j', 'l')
  await shown('.work-detail')
  assert.equal(hash(), '#collection/' + collection[0].id)
  await press('t')
  await shown('#tr-input')
  await page.fill('#tr-input', 'Kdo by stavěl silnice?')
  await press('j', 'k', 'g', 's', 'f')
  assert.equal(await page.inputValue('#tr-input'), 'Kdo by stavěl silnice?jkgsf')
  await press('Escape', '/')
  await shown('#lookup')
  await page.fill('#lookup', 'Kdo by stavel silnice')
  await shown('.lookup-items a[href="#note/roads"]')
  const first = await page.getAttribute('.picked', 'href')
  await press('Control+j')
  assert.notEqual(await page.getAttribute('.picked', 'href'), first)
  await press('Control+k')
  assert.equal(await page.getAttribute('.picked', 'href'), first)
  await press('Escape', 'Shift+?')
  await shown('#key-toggle')
  await page.uncheck('#key-toggle')
  await press('Escape', 'g', 'q')
  assert.equal(hash(), '#collection/' + collection[0].id)
  await page.reload()
  await shown('.work-detail')
  await page.click('#shortcuts')
  assert.equal(await page.isChecked('#key-toggle'), false)
  await page.check('#key-toggle')
  await press('Escape', 'g', 'e')
  await shown('.archive-entry')
  await press('j', 'Enter')
  await shown('.archive-record')
  await page.goto(base + '#archive/kananga-tax-bills')
  await shown('#kananga-tax-bills')
  assert.equal(await page.locator('.archive-comparison dd').count(), 4)
  for (const w of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width: w, height: 820 })
    for (const [hash, selector] of [
      ['brain', '.questions-head'],
      ['note/crime-displacement', '.node-page'],
      ['collection', '.collection-grid'],
      ['library', '.library-portal'],
    ]) {
      await page.goto(base + '#' + hash)
      await shown(selector)
      assert.ok(
        await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1),
        hash + ' overflow at ' + w,
      )
    }
  }
  assert.deepEqual(errors, [])
  console.log(
    'Pages prefix, deep links, keyboard controls, form isolation, new evidence and responsive layouts passed.',
  )
} finally {
  await browser.close()
}
