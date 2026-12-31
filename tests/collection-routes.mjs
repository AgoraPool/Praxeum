import { chromium } from 'playwright-core'
import { collection, byNote, counterpart } from '../src/collection/index.ts'
import { questions } from '../src/translation/questions.ts'
import { answers } from '../src/translation/answers.ts'
import assert from 'node:assert/strict'
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
const errs = []
try {
  const page = await b.newPage({ offline: true, viewport: { width: 320, height: 780 } })
  page.setDefaultTimeout(120000)
  page.on('pageerror', (e) => errs.push(e.message))
  await page.routeWebSocket(/.*/, (ws) =>
    ws.onMessage((s) => {
      const [k, id] = JSON.parse(s)
      if (k === 'REQ') ws.send(JSON.stringify(['EOSE', id]))
    }),
  )
  const base = 'https://praxeum.test/'
  await page.route('**/*', (route) =>
    route.request().url().startsWith(base)
      ? route.fulfill({ path: 'dist/index.html' })
      : route.abort(),
  )
  const rows = [
    ...collection.map((w) => ({
      hash: 'collection/' + w.id,
      w,
      other: counterpart(w) || w.alternate,
    })),
    ...Array.from(byNote, ([id, works]) => ({
      hash: 'note/' + id,
      title: questions[id],
      cs: answers[id],
      ids: works.map((w) => w.id),
    })),
  ]
  // Reload in batches to keep browser history bounded on slower runners.
  for (let i = 0; i < rows.length; i += 75) {
    await page.goto(base + '?group=' + i + '#collection')
    await page.waitForSelector('.collection-grid')
    await page.click('[data-lang="cs"]')
    await page.waitForFunction(() =>
      document.querySelector('#work-count')?.textContent.includes('Počet vydání'),
    )
    await page.evaluate(() => document.fonts.ready)
    const failures = await page.evaluate(
      async (rows) => {
        const bad = []
        for (let row of rows) {
          const ready = new Promise((r) => window.addEventListener('hashchange', r, { once: true }))
          location.hash = row.hash
          await ready
          const $ = (s) => document.querySelector(s)
          if (row.w) {
            if (
              $('.work-detail h1')?.textContent !== row.w.title ||
              $('.annotation')?.textContent !== row.w.cs ||
              $('.source-action')?.getAttribute('href') !== row.w.url ||
              $('.other-edition .source-action')?.getAttribute('href') !== row.other?.url ||
              !row.w.notes.every((id) => $('.edition-questions [href="#note/' + id + '"]'))
            )
              bad.push([row.hash, 'metadata'])
          } else {
            if (
              $('.node-page h1')?.textContent !== row.title ||
              $('.first-claim')?.textContent.trim() !== row.cs ||
              !row.ids.every((id) => $('.source-links a[href="#collection/' + id + '"]'))
            )
              bad.push([row.hash, 'link or translation'])
          }
          if (document.body.scrollWidth > innerWidth + 1)
            bad.push([row.hash, document.body.scrollWidth])
        }
        return bad
      },
      rows.slice(i, i + 75),
    )
    console.log(Math.min(i + 75, rows.length), 'issues', failures.length, failures.slice(0, 4))
    errs.push(...failures)
  }
  console.log('standalone errors', errs.length, errs.slice(0, 6))
  assert.equal(errs.length, 0)
} finally {
  await b.close()
}
