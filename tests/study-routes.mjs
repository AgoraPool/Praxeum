import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { bookById } from '../src/brain/bookData.ts'
import { studies } from '../src/studies/index.ts'
import { examples } from '../src/studies/examples.ts'
import { reference } from '../src/studies/references.ts'
import assert from 'node:assert/strict'
const inputs = studies.map(([id, title, reasoning, challenge, reply, test, keys, proof]) => ({
  id,
  title,
  paras: [reasoning, challenge, reply, test],
  citations: keys.map((k) => reference(k).url),
  proof,
  example: examples[proof],
  note: bookById.get(id).question,
}))
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
const errs = []
try {
  const page = await b.newPage({ offline: true, viewport: { width: 320, height: 780 } })
  page.setDefaultTimeout(45000)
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
      ? route.fulfill({ path: fileURLToPath(new URL('../dist/index.html', import.meta.url)) })
      : route.abort(),
  )
  // Start fresh between groups to stay below browser navigation throttling limits.
  for (let i = 0; i < inputs.length; i += 65) {
    await page.goto(base + '?group=' + i + '#studies')
    await page.waitForSelector('#study-list a')
    await page.evaluate(() => document.fonts.ready)
    const failures = await page.evaluate(
      async (rows) => {
        const bad = []
        for (let row of rows) {
          const path = '#studies/' + row.id
          const ready = new Promise((r) => window.addEventListener('hashchange', r, { once: true }))
          location.hash = path
          await ready
          const body = document.querySelector('.study-page')
          if (!body) {
            bad.push([row.id, 'no page'])
            continue
          }
          for (let ref of body.querySelectorAll('.study-source')) ref.open = true
          const cites = Array.from(body.querySelectorAll('.study-source a[target]'), (a) =>
            a.getAttribute('href'),
          )
          if (
            location.hash !== path ||
            body.querySelector('h1')?.textContent !== row.title ||
            !row.paras.every((p) => body.querySelector('article').textContent.includes(p)) ||
            !body.querySelector('a[href="#note/' + row.note + '"]') ||
            !body.querySelector('a[href="#books/' + row.id + '"]') ||
            document.body.scrollWidth > innerWidth + 1 ||
            JSON.stringify(cites) !== JSON.stringify(row.citations)
          )
            bad.push([row.id, location.hash, document.body.scrollWidth, cites.length])
          const btn = body.querySelector('.study-proof button')
          if (!!btn !== !!row.proof) bad.push([row.id, 'proof button'])
          if (btn) {
            if (body.querySelector('.study-example')?.textContent !== row.example)
              bad.push([row.id, 'worked example'])
            btn.click()
            if (
              document.querySelector('#theorem')?.value !== row.proof ||
              !document
                .querySelector('dialog .highlight')
                ?.textContent.startsWith('theorem ' + row.proof.split('.')[1] + ' ')
            )
              bad.push([row.id, row.proof, 'highlight'])
            document.querySelector('dialog[open]')?.close()
          }
        }
        return bad
      },
      inputs.slice(i, i + 65),
    )
    console.log(Math.min(i + 65, inputs.length), 'issues', failures.length, failures.slice(0, 4))
    errs.push(...failures)
  }
  assert.deepEqual(errs, [])
  console.log('All study pages, citations, examples and proof highlights passed at 320px.')
} finally {
  await b.close()
}
