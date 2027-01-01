import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { text } from 'node:stream/consumers'
import { chromium } from 'playwright-core'
import { definitions, definitionById } from '../src/glossary/index.ts'
import { wikiTemplates } from '../src/nostr/wiki.ts'
import { makeEditions } from '../src/library/editions.ts'
import { articles } from './repository.mjs'
const { editions, origins } = makeEditions(articles)
const html =
  process.env.GLOSSARY_HTML || fileURLToPath(new URL('../dist/index.html', import.meta.url))
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = 'https://praxeum.test/AncapBrain/'
try {
  const page = await browser.newPage({ offline: true, serviceWorkers: 'block' })
  const errors = []
  page.setDefaultTimeout(12000)
  page.on('pageerror', (err) => errors.push(err.message))
  await page.route('**/*', (r) => {
    if (r.request().url().split('?')[0] === start) return r.fulfill({ path: html })
    errors.push(r.request().url().slice(0, 120))
    return r.abort()
  })
  await page.routeWebSocket('**/*', (s) =>
    s.onMessage((data) => {
      const [type, id] = JSON.parse(data)
      if (type === 'REQ') s.send(JSON.stringify(['EOSE', id]))
      if (type === 'EVENT') errors.push('unexpected publish')
    }),
  )
  const count = (sel) => page.locator(sel).count()
  const shown = (sel) => page.locator(sel).first().waitFor()
  const go = async (hash, sel) => {
    await page.evaluate(
      (h) =>
        new Promise((resolve) => {
          if (location.hash === '#' + h) return resolve()
          window.addEventListener('hashchange', () => resolve(), { once: true })
          location.hash = h
        }),
      hash,
    )
    await shown(sel)
  }
  const verifyLinks = async () => {
    assert.equal(
      await count(
        'a a,button a.definition-link,code a.definition-link,summary a.definition-link,form a.definition-link,.katex a.definition-link',
      ),
      0,
    )
    const inline = await page
      .locator('.reader-layout > article .definition-link:not(#comments *)')
      .evaluateAll((nodes) => [...new Set(nodes.map((a) => a.hash))])
    const aside = await page
      .locator('.reading-terms a')
      .evaluateAll((nodes) => nodes.map((a) => a.hash))
    assert.deepEqual(aside, inline)
    assert.ok(inline.length)
  }
  await page.goto(start + '?article=question-calculation')
  const term = '.reader h1 .definition-link'
  await shown(term)
  assert.equal(new URL(page.url()).hash, '#read/question-calculation')
  const original = await page.textContent('.reader h1')
  await verifyLinks()
  const d = definitionById.get('market-price')
  assert.equal(await page.getAttribute(term, 'href'), '#definitions/market-price')
  await page.hover(term)
  await shown('#definition-tip')
  assert.equal(await page.getAttribute(term, 'aria-describedby'), 'definition-tip')
  assert.ok((await page.textContent('#definition-tip')).includes(d.en[1]))
  await page.keyboard.press('Escape')
  assert.ok(await page.isHidden('#definition-tip'))
  await page.focus(term)
  await shown('#definition-tip')
  await page.click('[data-lang=cs]')
  await page.waitForFunction(
    () => document.querySelector('.reader h1 .definition-link')?.textContent === 'tržních cen',
  )
  await verifyLinks()
  await page.hover(term)
  assert.ok((await page.textContent('#definition-tip')).includes(d.cs[1]))
  await page.click('[data-lang=en]')
  await shown(term)
  assert.equal(await page.textContent('.reader h1'), original)
  await page.click(term)
  await shown('.term-page')
  assert.equal(await page.textContent('.term-meaning'), d.en[1])
  assert.equal(await count('.term-page .definition-link[href="#definitions/market-price"]'), 0)
  await page.click('.term-page .up-link')
  await shown('#term-list')
  assert.equal(await count('#term-list a'), definitions.length)
  await page.fill('#query', 'ekonomicke kalkulace')
  await page.press('#query', 'Enter')
  await shown('.term-page')
  assert.equal(await page.textContent('.term-page h1'), 'Economic calculation problem')
  await page.click('.term-uses section a')
  await shown('.reader h1')
  await page.keyboard.press('g')
  await page.keyboard.press('w')
  await shown('#term-list')
  await page.fill('#query', 'unmatched-term-xyz')
  await page.click('#term-reset')
  assert.equal(await count('#term-list a'), definitions.length)
  await page.selectOption('#term-subject', 'Law')
  assert.equal(await count('#term-list a'), definitions.filter((d) => d.topic === 'Law').length)
  await page.keyboard.press('Control+k')
  await page.fill('#lookup', 'marginal utility')
  await page.click('.lookup-items a[href="#definitions/marginal-utility"]')
  await shown('.term-page')
  await go('library/articles', '.reading-shelves')
  assert.equal(await count('#grid .card-link'), 48)
  assert.equal(
    await page.innerText('[href="#library/articles"][aria-current] small'),
    String(articles.length + editions.size),
  )
  await page.click('.more-readings')
  assert.equal(await count('#grid .card-link'), 96)
  for (const id of [
    'study-u75',
    'evidence-review-marx-value',
    'debate-marx-value',
    'question-calculation',
  ]) {
    const origin = origins.get(id)
    await go('read/' + id, '.reading-actions a[href="' + origin.href + '"]')
    assert.equal(await page.textContent('.reader h1'), editions.get(id).title)
    if (origin.proof)
      assert.equal(
        await page.getAttribute('.reading-actions button', 'data-theorem-id'),
        origin.proof,
      )
    await page.click('.reading-actions a')
    await shown('a[href="#read/' + id + '"]')
  }
  await go('read/roads', '.reader sup a')
  await verifyLinks()
  await page.click('.reader sup a')
  await shown('.return-link:not([hidden])')
  await page.click('.return-link:not([hidden])')
  await go('map/calculation', '#map-center .definition-link')
  assert.equal(
    await page.evaluate(() => {
      const link = document.querySelector(
        '#map-center h2 .definition-link, #map-center h1 .definition-link',
      )
      return (
        !link ||
        getComputedStyle(link).fontSize === getComputedStyle(link.closest('h1,h2')).fontSize
      )
    }),
    true,
  )
  await go('simulator/ecp', '#main .definition-link')
  await go('studio/study-u75', '#editor-event')
  assert.equal(await page.inputValue('#editor-title'), editions.get('study-u75').title)
  assert.equal(await count('#editor-pick option'), articles.length + editions.size + 1)
  async function save(sel) {
    const [download] = await Promise.all([page.waitForEvent('download'), page.click(sel)])
    return text(await download.createReadStream())
  }
  const draft = JSON.parse(await save('#editor-event'))
  assert.equal(draft.kind, 30023)
  assert.equal(draft.sig, undefined)
  assert.ok(draft.tags.some(([k, v]) => k === 'd' && v === 'study-u75'))
  assert.ok(!draft.content.includes('#definitions/'))
  const wiki = (await save('#editor-wiki'))
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s))
  assert.deepEqual(wiki, wikiTemplates(definitions, wiki[0].created_at))
  await page.setViewportSize({ width: 320, height: 680 })
  await go('definitions', '#term-list')
  await page.click('[data-lang=cs]')
  for (const [hash, sel] of [
    ['definitions', '#term-list'],
    ['definitions/economic-calculation', '.term-page'],
    ['library/articles', '#mobile-shelf'],
    ['read/question-calculation', term],
  ]) {
    await go(hash, sel)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), hash)
  }
  await page.hover(term)
  await shown('#definition-tip')
  assert.ok(
    await page
      .locator('#definition-tip')
      .evaluate((t) => t.getBoundingClientRect().right <= innerWidth),
  )
  assert.deepEqual(errors, [])
  console.log(
    'Bilingual definitions, article editions, live terms, navigation, citations, mobile and unsigned downloads passed.',
  )
} finally {
  await browser.close()
}
