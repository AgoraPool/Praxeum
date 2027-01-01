import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { notes, syncArticleNotes } from '../src/brain/data.ts'
import { collection } from '../src/collection/index.ts'
import { articles, czechArticles, repositoryEditions } from './repository.mjs'

// Repository articles with Brain questions precede the built-in questions.
const englishIds = new Set(articles.map((a) => a.id))
syncArticleNotes([...articles, ...czechArticles.filter((a) => !englishIds.has(a.id))])
const roadsIndex = notes.findIndex((n) => n.id === 'roads')
assert.ok(roadsIndex > 0)

// Reproduce a project site, including the case-sensitive /Praxeum/ prefix.
// Intercept only URLs present in the artifact. No SPA fallback or CDN.
const base = 'https://agorapool.github.io/Praxeum/'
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
  const checkEntrance = async () => {
    await shown('#brain-find')
    await page.evaluate(() => document.fonts.ready)
    assert.deepEqual(await page.locator('.entry-links a').allTextContents(), [
      'Questions',
      'Argument map',
      'Library',
    ])
    assert.ok(
      await page.evaluate(() => {
        const bounds = (selector) => document.querySelector(selector).getBoundingClientRect()
        return (
          bounds('.home-body').top >= innerHeight - 1 &&
          bounds('.entry-links').bottom <= innerHeight &&
          bounds('.front-art').top >= 0 &&
          bounds('#brain-find').width > 220 &&
          document.body.scrollWidth <= innerWidth + 1
        )
      }),
      'Keep the entrance controls in view and the index below the fold at ' +
        JSON.stringify(page.viewportSize()),
    )
  }
  await page.goto(base)
  await shown('#brain-find')
  await page.evaluate(() => document.fonts.ready)
  const bytes = [...loaded.values()].reduce((s, data) => s + data.length, 0)
  const gz = [...loaded.values()].reduce((s, data) => s + gzipSync(data).length, 0)
  assert.ok(bytes < 1250000, 'Home exceeded 1.25 MB at ' + bytes + ' bytes')
  assert.ok(![...loaded.keys()].some((path) => /translator|bergamot|pages-|view-|KaTeX/.test(path)))
  console.log('Home requested', loaded.size, 'assets,', bytes, 'bytes,', gz, 'gzip bytes')
  await checkEntrance()
  await page.click('#navigation')
  await shown('.navigation-modal[open] [href="#simulators"]')
  await press('j', 'j')
  assert.equal(await active(), '#map/ancap')
  await press('Escape')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'navigation')
  await page.click('#brain-find')
  await shown('#lookup')
  await press('Escape')
  assert.equal(await page.locator('.question').count(), notes.length)
  await press('j', 'j', 'k')
  assert.equal(await active(), '#note/' + notes[0].id)
  await press(...String(roadsIndex))
  // Queued dialog and scroll events must not clear a new page command.
  await page.evaluate(() => {
    document.querySelector('#dialog').dispatchEvent(new Event('close'))
    window.dispatchEvent(new Event('scroll'))
  })
  await press('j')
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
  assert.equal(await active(), '#note/' + notes.at(-1).id)
  await press('g', 'g')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'brain-find')
  await checkEntrance()
  await press('f')
  await page.evaluate(() => document.dispatchEvent(new Event('scroll')))
  await shown('.link-hint')
  await press('Escape')
  assert.equal(await page.locator('.link-hint').count(), 0)
  await press('f')
  await shown('.link-hint')
  const target = await page.evaluate(() => {
    const box = document.querySelector('.entry-links [href="#library"]').getBoundingClientRect()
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
  await shown('html[lang="cs"] [data-lang=cs][aria-pressed=true]')
  assert.equal(await page.textContent('.annotation'), collection[0].cs)
  assert.equal(await page.locator('dialog[open]').count(), 0)
  await press('t')
  assert.equal(await page.textContent('.annotation'), collection[0].en)
  await press('/')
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
  await press('g', 'q')
  await shown('.questions-head h2:focus')
  assert.equal(hash(), '#brain/questions')
  await press('j')
  assert.equal(await active(), '#note/' + notes[0].id)
  assert.ok(await page.evaluate(() => document.activeElement.getBoundingClientRect().top < 150))
  await press('g', 'g')
  for (const [width, height] of [
    [320, 568],
    [640, 360],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await checkEntrance()
  }
  await page.click('#navigation')
  await page.click('.navigation-modal [href="#proofs"]')
  await shown('.proof-row')
  assert.equal(await page.locator('dialog[open]').count(), 0)
  await page.click('#site-header .wordmark')
  await checkEntrance()
  await page.click('.entry-links [href="#brain/questions"]')
  await shown('.questions-head h2:focus')
  await page.click('.question[href="#note/calculation"]')
  await shown('.node-page')
  await press('h')
  await shown('.question:focus')
  assert.equal(await active(), '#note/calculation')
  await press('g', 'g')
  await page.click('.entry-links [href="#map/ancap"]')
  await shown('#map-center')
  assert.equal(hash(), '#map/ancap')
  await page.goto(base + '#unknown')
  await checkEntrance()
  await page.click('#navigation')
  await press('g', 'p')
  await shown('.proof-row')
  assert.equal(hash(), '#proofs')
  for (const w of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width: w, height: 820 })
    for (const [hash, selector] of [
      ['brain', '.questions-head'],
      ['note/crime-displacement', '.node-page'],
      ['collection', '.collection-grid'],
      ['library', '.library-portal'],
      ['simulator/uncertain-choice/0-14-100', '#exp-profit'],
      ['simulator/exit-ledger/11-0-72', '#pay-direction'],
    ]) {
      await page.goto(base + '#' + hash)
      await shown(selector)
      if (hash === 'brain') await checkEntrance()
      if (hash.startsWith('simulator/')) {
        await page.locator('.lab-foot summary').click()
        assert.ok(await page.locator('#dec-second').isVisible())
      }
      assert.ok(
        await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1),
        hash + ' overflow at ' + w,
      )
    }
  }
  // Keep the project prefix when the reader copies a scenario.
  await page
    .context()
    .grantPermissions(['clipboard-write', 'clipboard-read'], { origin: new URL(base).origin })
  await page.click('[data-decision-case="2"]')
  await page.click('#decision-copy')
  const shared = base + '#simulator/exit-ledger/4-20-36'
  await page.waitForFunction(async (url) => (await navigator.clipboard.readText()) === url, shared)
  await page.goto(shared)
  await page.reload()
  await shown('#pay-short')
  assert.equal(await page.textContent('#pay-short'), '20')
  const reading = articles.find((a) => a.brain) ?? articles.find((a) => a.id === 'roads')
  await page.goto(base + '#read/' + reading.id)
  await shown('.reader article .lead')
  assert.equal(await page.textContent('.reader article h1'), reading.title)
  assert.equal(await page.getAttribute('#comments', 'data-slug'), reading.id)
  // Single-language manuscripts must be readable even on a first visit
  // without a translation pack or a connection.
  const unpaired = czechArticles.find((a) => !englishIds.has(a.id))
  if (unpaired) {
    await page.goto(base + '#read/' + unpaired.id)
    await page.waitForFunction(
      (title) => document.querySelector('.reader h1')?.textContent === title,
      unpaired.title,
    )
  }
  // A direct link loads the editorial tools and the requested language
  // even when the reader's interface is still English.
  await page.goto(base + '#studio/study-u17/cs')
  await page.reload()
  await shown('#editor-title')
  assert.equal(
    await page.inputValue('#editor-title'),
    repositoryEditions('cs').find((a) => a.id === 'study-u17').title,
  )
  assert.equal(await page.inputValue('#editor-language'), 'cs')
  assert.match(
    await page.getAttribute('#editor-restore + a', 'href'),
    /content\/cs\/studies\/study-u17\.md$/,
  )
  assert.deepEqual(errors, [])
  console.log(
    'Pages prefix, deep links, keyboard controls, form isolation, new evidence and responsive layouts passed.',
  )
} finally {
  await browser.close()
}
