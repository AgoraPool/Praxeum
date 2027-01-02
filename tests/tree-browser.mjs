// Check the full bilingual branch set against the Pages artifact. Walk from
// actual premises so a detached article cannot give a false positive.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { afterPath, paths, pathFor, readingUrl, steps, debateTrail } from '../src/library/path.ts'
import { repositoryMaps } from '../src/library/repository.ts'
import { auditRoutes } from '../scripts/debate-routes.mjs'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const base = 'https://praxeum.test/Praxeum/'
try {
  const page = await browser.newPage({ offline: true, viewport: { width: 1290, height: 820 } })
  const errors = []
  page.setDefaultTimeout(10000)
  page.on('pageerror', (e) => errors.push(e.message))
  await page.routeWebSocket(/.*/, (ws) =>
    ws.onMessage((s) => {
      const [type, id] = JSON.parse(s)
      if (type === 'REQ') ws.send(JSON.stringify(['EOSE', id]))
    }),
  )
  await page.route('**/*', (r) => {
    const url = r.request().url().split('#')[0]
    return url.startsWith(base)
      ? r.fulfill({ path: 'dist/site/' + (url.slice(base.length) || 'index.html') })
      : r.abort()
  })
  await page.goto(base + '#debate')
  for (const lang of ['en', 'cs']) {
    const texts = repositoryMaps[lang]
    if (lang === 'cs') await page.setViewportSize({ width: 320, height: 675 })
    await page.click('[data-lang=' + lang + ']')
    const todo = new Map(steps.map((id) => [id, readingUrl(id, '')]))
    let choices = 0
    for (const [id, url] of todo) {
      const article = texts.get(id)
      const root = debateTrail(url)[0]
      const path = pathFor(root)
      const next = path?.steps[path.steps.indexOf(root) + 1]
      const advance = next ? readingUrl(next, '') : path ? afterPath(path) : '#debate'
      for (const [target, label] of Object.entries(article.challenges)) {
        const to = readingUrl(target, url)
        if (debateTrail(url).includes(target)) {
          await page.goto(base + url)
          assert.equal(await page.textContent('.revisit a[href="' + to + '"]'), label)
          choices++
          continue
        }
        if (texts.get(target)?.challenges && !todo.has(target)) todo.set(target, to)
        await page.evaluate((hash) => (location.hash = hash), url)
        await page.waitForSelector('#comments[data-slug="' + id + '"]', { state: 'attached' })
        const link = page.locator('.fork-options a[href="' + to + '"]')
        assert.equal(await link.textContent(), label, id + ' → ' + target)
        await link.evaluate((a) => a.click())
        await page.waitForSelector('#comments[data-slug="' + target + '"]', { state: 'attached' })
        const view = await page.evaluate(() => ({
          title: document.querySelector('.reader h1').textContent,
          selected: document.querySelector('.selected-objection em')?.textContent,
          back: document.querySelector('.return-step')?.hash,
          next: document.querySelector('.advance')?.hash,
          overflow: document.body.scrollWidth > innerWidth + 1,
        }))
        assert.equal(view.selected ?? view.title, label, to)
        assert.equal(view.back, url, to)
        assert.equal(view.next, advance, to)
        assert.equal(view.overflow, false, to)
        choices++
      }
    }
    const expected = Array.from(texts.values()).filter(
      (a) => steps.includes(a.id) || a.id.startsWith('challenge-'),
    )
    assert.equal(todo.size, expected.length)
    assert.equal(
      choices,
      expected.reduce((n, a) => n + Object.keys(a.challenges).length, 0),
    )
    console.log(lang, todo.size, 'debate readings,', choices, 'choices checked')
    // At a real exhausted branch, the next reading must identify the earlier
    // question as its parent, including after a reload of the shared link.
    const example = auditRoutes(lang).examples.sort((a, b) => a.hash.length - b.hash.length)[0]
    assert.ok(example)
    await page.goto(base + example.hash)
    await page.waitForSelector('.branch-parent')
    assert.equal(await page.textContent('.branch-parent'), texts.get(example.source).title)
    const alternative = page.locator('.fork-options > a').first()
    assert.equal(await alternative.textContent(), example.label)
    await alternative.click()
    await page.waitForURL(base + example.url)
    await page.reload()
    await page.waitForSelector('.return-step')
    assert.equal(
      await page.getAttribute('.return-step', 'href'),
      readingUrl(example.source, example.hash),
    )
    assert.equal(await page.evaluate(() => document.body.scrollWidth > innerWidth + 1), false)
    await page.goto(base + '#debate')
    await page.waitForSelector('.path-list')
    assert.equal(await page.locator('.path-list a').count(), paths.length)
  }
  // Two real questions refer back to each other. Following that link should
  // unwind the branch instead of repeating it in the shareable address.
  const cartel = '#read/question-protection-cartel/from-authority'
  const warlords = readingUrl('question-warlords', cartel)
  await page.goto(base + warlords)
  await page.waitForSelector('.debate-history')
  const cs = await page.textContent('.selected-objection em')
  await page.click('[data-lang=en]')
  await page.waitForSelector('html[lang=en] .selected-objection em')
  assert.notEqual(await page.textContent('.selected-objection em'), cs)
  assert.equal(new URL(page.url()).hash, warlords)
  await page.click('.revisit summary')
  await page.click('.revisit [href="' + cartel + '"]')
  await page.waitForURL(base + cartel)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
