import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import {
  claims,
  claimCs,
  historyGroup,
  groups,
  costGroup,
  costTopics,
} from '../src/brain/claimData.ts'
import { evidence } from '../src/brain/data.ts'
import { translateCzech } from '../src/translation/czech.ts'
import { articles } from './repository.mjs'
import { fullTexts, fitLabels, versionLabels } from '../src/brain/fullText.ts'
import { reviewById, rankedReviews, reviewModes, latestReview } from '../src/brain/review.ts'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = 'https://praxeum.test/Praxeum/'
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
  await page.click('.navigation-modal details summary')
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
  await page.click('.lookup-items [href="#read/claim-tito-enterprises"]')
  await page.click('.reader [href="#claims/tito-enterprises"]')
  await page.waitForSelector('#claim-detail [href="#read/tito-enterprises"]')
  for (const lang of ['en', 'cs']) {
    const cs = lang === 'cs'
    const tr = (s) => (cs ? translateCzech(s) : s)
    if (cs) {
      await open('#claims')
      await casePanel(claims[0])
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
    await page.click('.review-index')
    await page.waitForSelector('.review-tabs [href="#claims/review"][aria-current]')
    assert.equal(await page.locator('.claim-row').count(), claims.length)
    for (const [value, count] of [
      ['direct', 7],
      ['partial', 37],
      ['analogy', 12],
      ['abstract', 48],
      ['', 56],
    ]) {
      await page.selectOption('#study-fit', value)
      assert.equal(await page.locator('.claim-row').count(), count, value)
    }
    for (const mode of reviewModes.slice(1)) {
      await page.click('.review-tabs [href="#claims/' + mode.id + '"]')
      await page.waitForSelector('.review-tabs [href="#claims/' + mode.id + '"][aria-current]')
      assert.equal(
        await page.locator('.claim-row').count(),
        rankedReviews.filter(mode.includes).length,
      )
    }
    await open('#claims/follow-up')
    await page.waitForSelector('.review-tabs [href="#claims/follow-up"][aria-current]')
    await page.fill('#query', 'Slouf')
    await page.press('#query', 'Enter')
    await casePanel({ id: 'prague-reform' })
    assert.equal(await page.locator('.claim-row').count(), 1)
    await open('#claims/expanded')
    await page.waitForSelector('.review-tabs [href="#claims/expanded"][aria-current]')
    await page.fill('#query', 'internal bids')
    await page.press('#query', 'Enter')
    await casePanel({ id: 'walmart' })
    assert.equal(await page.locator('.claim-row').count(), 1)
    await page.click('#copy-claim')
    assert.equal(
      await page.evaluate(() => navigator.clipboard.readText()),
      start + '#claims/expanded/walmart',
    )
    await page.click('.review-method summary')
    assert.equal(await page.locator('.review-method .rated').count(), 2)
    await fits('priority rubric')
    for (const r of rankedReviews) {
      await open('#claims/review/' + r.id)
      await page.waitForFunction(
        (title) => document.querySelector('#claim-detail h2')?.textContent === title,
        tr(r.title),
      )
      assert.deepEqual(
        await page.locator('#claim-detail > p').allTextContents(),
        [r.objection, r.diagnosis, r.reply].map(tr),
        r.id,
      )
      assert.equal(await page.textContent('.claim-question p'), tr(r.test))
      const s = fullTexts[r.id]
      const full = page.locator('.full-study')
      assert.equal(await full.locator('h4').textContent(), tr(s.heading[0]))
      assert.equal(await full.locator('h3 span').last().textContent(), tr(fitLabels[s.fit]))
      assert.equal(await full.locator('footer > a').getAttribute('href'), s.url)
      assert.ok((await full.locator('footer').textContent()).includes(tr(versionLabels[s.version])))
      assert.equal(await full.locator('footer small').last().textContent(), tr(s.locator[0]))
      await full.locator('summary').click()
      assert.deepEqual(
        await full.locator('p').allTextContents(),
        [s.verdict, s.gap, s.finding, s.limit].map((t) => t[cs ? 1 : 0]),
        r.id,
      )
      await page.click('.claim-source:not(.review-method) summary')
      for (const [index, prefix] of ['review-', 'reply-'].entries()) {
        const record = evidence.find((e) => e.id === prefix + r.id)
        const card = page.locator('.claim-study').nth(index)
        assert.deepEqual(
          await card.locator('p').allTextContents(),
          [tr(record.finding), tr(record.limit)],
          record.id,
        )
        assert.equal(await card.locator('a[target]').getAttribute('href'), record.url)
        assert.equal(await card.locator('a[href="#archive/' + record.id + '"]').count(), 1)
      }
      await fits('audit ' + r.id)
      if (['marx-value', 'capital-coups', 'czech-leave', 'lenin-retreat'].includes(r.id)) {
        await full.locator('a[href="#read/' + r.id + '/evidence"]').click()
        await page.waitForSelector('.reader [data-evidence-start] h2')
        assert.equal(await page.textContent('.reader [data-evidence-start] h2'), tr(s.heading[0]))
        if (latestReview.includes(r)) {
          await open('#claims/review/' + r.id)
          await casePanel(r)
        }
      }
      if (latestReview.includes(r)) {
        const jump = page.locator('#claim-detail [href="#read/' + r.id + '/review"]')
        assert.equal((await jump.textContent()).trim(), tr('Jump to the new section'))
        await jump.click()
        await page.waitForSelector('.reader [data-review-start] h2')
        assert.equal(await page.textContent('.reader [data-review-start] h2'), tr(r.section), r.id)
        await page.waitForFunction(() => {
          const top = document.querySelector('[data-review-start]')?.getBoundingClientRect().top
          return top >= -1 && top < 120
        })
        await fits('new section ' + r.id)
      }
    }
    console.log(
      lang,
      rankedReviews.length,
      'counterarguments, rankings and paired findings passed.',
    )
    const costs = claims.filter((c) => c.group === costGroup)
    await open('#claims/costs')
    await casePanel(costs[0])
    assert.equal(await page.locator('.claim-row').count(), costs.length)
    for (const { id, label } of costTopics) {
      const subset = costs.filter((c) => c.topic === id)
      const tab = page.locator('.claim-topics [href="#claims/' + id + '"]')
      assert.equal(await tab.innerText(), tr(label))
      await tab.click()
      await page.waitForSelector('.claim-topics [href="#claims/' + id + '"][aria-current="page"]')
      await casePanel(subset[0])
      assert.equal(await page.locator('.claim-row').count(), subset.length)
      await page.click('.claim-tools a:first-child')
      await casePanel(subset.at(-1))
      assert.equal(await tab.getAttribute('aria-current'), 'page')
      await fits(id)
    }
    await page.fill('#query', 'recka dluhova krize')
    await page.waitForSelector('#claim-detail [href="#read/greek-bonds"]')
    await page.fill('#query', 'Federici')
    await page.click('.claim-empty button')
    await casePanel(claims[0])
    assert.ok(!(await page.locator('.claim-topics').isVisible()))
    const historyCases = claims.filter((c) => c.group === historyGroup)
    await open('#claims/history')
    await casePanel(historyCases[0])
    assert.equal(await page.locator('.claim-row').count(), historyCases.length)
    if (cs) {
      const chooser = page.locator('.claim-groups select')
      assert.equal(await chooser.locator('option:checked').innerText(), tr(historyGroup))
      await chooser.selectOption('-1')
      await casePanel(claims[0])
      await chooser.selectOption(String(groups.indexOf(historyGroup)))
      await casePanel(historyCases[0])
    }
    await page.fill('#query', 'irsky hladomor')
    await page.waitForSelector('#claim-detail [href="#read/irish-famine"]')
    await page.click('#query')
    await press('Escape')
    await page.click('[data-lang=' + (cs ? 'en' : 'cs') + ']')
    await page.waitForFunction(
      (title) => document.querySelector('#claim-detail h2')?.textContent === title,
      (cs ? (s) => s : translateCzech)(claims.find((c) => c.id === 'irish-famine').title),
    )
    await page.click('[data-lang=' + lang + ']')
    await page.waitForFunction(
      (title) => document.querySelector('#claim-detail h2')?.textContent === title,
      tr(claims.find((c) => c.id === 'irish-famine').title),
    )
    for (const c of claims) {
      const a = articles.find((a) => a.id === c.id)
      const e = evidence.find((e) => e.id === c.record)
      await open('#claims/' + c.id)
      await casePanel(c)
      await page.click('.claim-source summary')
      assert.equal(await page.textContent('#claim-detail h2'), tr(c.title))
      assert.equal(
        await page.locator('#claim-detail > h3').nth(1).textContent(),
        tr(c.comparison ? 'What the evidence shows' : 'Where it falls short'),
      )
      assert.deepEqual(
        await page.locator('#claim-detail > p').allTextContents(),
        [tr(c.defense), tr(c.reply ?? a.answer)],
        c.id,
      )
      assert.equal(await page.textContent('.claim-question p'), tr(c.question))
      const review = reviewById.get(c.id)
      assert.equal(await page.textContent('.claim-objection span'), tr(review.title))
      const records = [e]
      if (c.comparison) {
        records.push(evidence.find((e) => e.id === c.comparison.record))
        assert.equal(await page.textContent('.claim-compare'), tr(c.comparison.guide))
        assert.equal(
          await page.textContent('.claim-source summary span'),
          tr('Compare two studies'),
        )
      }
      assert.equal(await page.locator('.claim-study').count(), records.length)
      for (const [i, r] of records.entries()) {
        const study = page.locator('.claim-study').nth(i)
        assert.deepEqual(await study.locator('p').allTextContents(), [tr(r.finding), tr(r.limit)])
        assert.equal(await study.locator('a[target]').getAttribute('href'), r.url)
        assert.equal(await page.locator('#claim-detail [href="#archive/' + r.id + '"]').count(), 1)
      }
      await fits(c.id)
      if (!c.featured && !review.reply) continue
      await page.click('.claim-primary')
      await page.waitForSelector('.reader [href="#read/claim-' + c.id + '"]')
      assert.equal(await page.textContent('.reader h1'), tr(a.title), c.id)
      assert.equal(
        (await page.textContent('.reader a[href="#read/debate-' + c.id + '"]')).trim(),
        tr(review.title),
      )
      assert.equal(await page.locator('.reader .citation').count(), a.sources.length)
      if (review.reply) {
        for (const prefix of ['review-', 'reply-'])
          assert.ok(
            await page.locator('.reader [href="#read/evidence-' + prefix + c.id + '"]').count(),
            c.id,
          )
        assert.equal(
          await page.locator('article section[id^="part-"] h2').last().textContent(),
          tr(a.sections.at(-1).heading),
        )
      }
      for (const r of records)
        assert.ok(await page.locator('.reader [href="#read/evidence-' + r.id + '"]').count(), c.id)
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
