import { caseIds } from '../src/simulators/caseIndex.ts'
import { testDecisions } from './decision-browser.mjs'
import { testRentalAccess } from './rental-browser.mjs'
import { testCollection } from './collection-browser.mjs'
import { testStudies } from './studies-browser.mjs'
import { testBooks } from './books-browser.mjs'
import { repositoryEditions } from './repository.mjs'
import { definitions } from '../src/glossary/index.ts'
import { testDebates } from './debates-browser.mjs'
import { testRoads } from './roads-browser.mjs'
import audit from '../src/verified/audit.json' with { type: 'json' }
import { testEcp } from './ecp-browser.mjs'
import { testCritiques } from './critiques-browser.mjs'
import { testBrain } from './brain-browser.mjs'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = process.env.APP_URL || 'https://praxeum.test/'
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 825 } })
  const errors = []
  page.setDefaultTimeout(30000)
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('requestfailed', (r) => errors.push('request failed ' + r.url().slice(0, 120)))
  if (!process.env.APP_URL) {
    // Load only the built artifact. Fail if it needs any external file.
    await page.route('**/*', (route) =>
      route.request().url() === start
        ? route.fulfill({ path: fileURLToPath(new URL('../dist/index.html', import.meta.url)) })
        : route.abort(),
    )
    await page.context().setOffline(true)
  }
  await page.routeWebSocket('**/*', (ws) =>
    ws.onMessage((frame) => {
      const [type, id] = JSON.parse(String(frame))
      if (type === 'REQ') ws.send(JSON.stringify(['EOSE', id]))
    }),
  )
  await page.goto(start)
  const click = (s) => page.locator(s).click()
  const text = async (s) => (await page.locator(s).textContent()).trim()
  const setX = (n) =>
    page.locator('#slider').evaluate((el, n) => {
      el.value = n
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }, n)
  const snapshot = async (name) => {
    if (process.env.SHOTS)
      await page.screenshot({ path: process.env.SHOTS + '/' + name + '.png', fullPage: true })
  }
  const close = async () => {
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
  }
  await testCollection(page)
  await testStudies(page)
  await testBooks(page)
  await testCritiques(page)
  await testBrain(page)
  await page.waitForSelector('#grid')
  const navigate = async (hash) => {
    await page.evaluate((h) => (location.hash = h), hash)
    await page.waitForTimeout(100)
  }
  const setRange = async (id, n) =>
    page.locator('#' + id).evaluate((el, n) => {
      el.value = n
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }, n)
  const texts = new Set(['en', 'cs'].flatMap((lang) => repositoryEditions(lang).map((a) => a.id)))
  const total = texts.size + definitions.length
  assert.equal(await page.getAttribute('#results-label [data-total]', 'data-total'), String(total))
  assert.equal(await page.locator('#grid .card').count(), 48)
  await click('.more-readings')
  assert.equal(await page.locator('#grid .card').count(), 96)
  assert.equal(
    await page.evaluate(
      () => document.activeElement === document.querySelectorAll('#grid .card-link')[48],
    ),
    true,
  )
  await snapshot('library')
  for (const [query, id] of [
    ['who would build the roads without the gov', 'roads'],
    ['intellectual property', 'ip'],
    ['anti IP', 'ip'],
    ['how to privatize roads', 'roads'],
    ['Hayek', 'hayek'],
    ['public goods', 'public-goods'],
    ['Wallmart', 'walmart'],
    ['Project Cybersyn', 'cybersyn'],
    ['ABCT', 'cycle'],
    ['ECP', 'ecp'],
    ['nonaggression principle', 'nap'],
  ]) {
    await page.fill('#query', query)
    assert.equal(await page.locator('.card').first().getAttribute('data-id'), id, query)
  }
  await page.fill('#query', 'definition-market-price')
  await click('[data-save="definition-market-price"]')
  await page.fill('#query', 'anti IP')
  await page.press('#query', 'Enter')
  await page.waitForURL('**/#read/ip')
  await page.goBack()
  await page.waitForSelector('[data-id=ip]')
  assert.equal(await page.inputValue('#query'), 'anti IP')
  await click('#empty-input')
  assert.equal(await page.inputValue('#query'), '')
  assert.equal(await page.getAttribute('#results-label [data-total]', 'data-total'), String(total))
  await page.fill('#query', 'anti IP')
  await page.waitForSelector('[data-id=ip]')
  await click('[data-save=ip]')
  await click('.saved-link')
  await page.waitForSelector('.browse .saved-notes [href="#read/definition-market-price"]')
  await click('.saved-notes [data-save="definition-market-price"]')
  await page.waitForSelector('.saved-notes [data-id=ip]')
  assert.equal(await page.locator('.card').count(), 1)
  await click('.card-link')
  await page.waitForSelector('#bibliography')
  await snapshot('ip')
  await click('.reader sup [data-anchor="cite-1"] >> nth=0')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'cite-1')
  await click('.return-link:not([hidden])')
  assert.equal(await page.evaluate(() => document.activeElement.dataset.anchor), 'cite-1')
  await click('.capsule [data-theorem-id]')
  assert.match(await text('.highlight'), /contract_counterexample/)
  await close()
  await click('[data-save=ip]')
  await click('#navigation')
  await click('.navigation-modal a[href="#simulators"]')
  await page.waitForSelector('[data-id=cycle]')
  assert.equal(await page.locator('#grid .card').count(), 11 + caseIds.length)
  await click('[data-id=cycle] .card-link')
  await page.waitForSelector('#timeline svg')
  await snapshot('abct')
  assert.equal(await text('#rate'), '3%')
  assert.equal(await text('#natural'), '8%')
  assert.equal(await page.locator('#ladder .status-1').count(), 5)
  await setRange('quarter', 12)
  assert.equal(await page.locator('#ladder .status-2').count(), 5)
  await click('[data-preset="1"]')
  assert.equal(await text('#rate'), '3%')
  assert.equal(await text('#natural'), '3%')
  assert.match(await text('#outcome'), /All projects survive/)
  await click('[data-preset="2"]')
  assert.equal(await text('#live'), '9')
  assert.equal(await page.locator('#ladder .status-2').count(), 0)
  await setRange('lever-2', 2)
  assert.equal(await page.locator('#ladder .status-2').count(), 3)
  await setRange('lever-1', 8)
  await setRange('lever-0', 8)
  assert.equal(await text('#live'), '12')
  await click('#cycle-reset')
  await click('#run-cycle')
  await page.waitForFunction(() => document.querySelector('#quarter').value === '7')
  await click('#run-cycle')
  assert.equal(await page.inputValue('#quarter'), '7')
  await click('#q-next')
  assert.equal(await page.inputValue('#quarter'), '8')
  await click('#cycle-data')
  assert.equal(await page.locator('tbody tr').count(), 13)
  await close()
  await click('[data-theorem-id="Cycle.bust_size"]')
  assert.match(await text('.highlight'), /theorem bust_size/)
  await page.selectOption('#theorem', 'Cycle.market_clears')
  assert.match(await text('.highlight'), /market_clears/)
  await close()
  await click('.reading-banner')
  await page.waitForSelector('#bibliography')
  assert.equal(await page.locator('.citation').count(), 8)
  console.log('Library search, bookmarks, articles, cycle controls and proof links passed.')
  await testEcp(page)
  await testRoads(page)
  await testRentalAccess(page)
  await testDecisions(page)
  await testDebates(page)
  await navigate('simulator/menger')
  await page.waitForSelector('#chart svg')
  await page.evaluate(() => document.fonts.ready)
  await snapshot('home')
  assert.equal(await text('.value-tag'), 'MU = 39')
  await click('[data-act=plus]')
  assert.equal(await text('#reading'), '5')
  await page.selectOption('[data-param="1"]', '2')
  assert.match(await text('.steps'), /rank equally/)
  await click('[data-step="2"]')
  await snapshot('tie')
  await click('[data-open=proof]')
  assert.match(await text('.code-head'), /Marginal.diminishing/)
  await page.selectOption('#file', 'Examples')
  assert.match(await text('.code'), /examples_ranked/)
  await close()
  await click('[data-act=reset]')
  await click('.play')
  await page.waitForFunction(() => document.querySelector('#reading').textContent === '5')
  await click('.play')
  assert.equal(await text('#reading'), '5')
  const box = await page.locator('#chart').boundingBox()
  await page.mouse.click(box.x + box.width - 22, box.y + 55)
  assert.equal(await text('#reading'), '10')
  await click('[data-act=minus]')
  assert.equal(await text('#reading'), '9')
  await click('[data-act=reset]')
  for (const [i, name] of ['Marginal', 'Capital', 'Exchange', 'Prices', 'Ceiling'].entries()) {
    await click(`[data-select="${i}"]`)
    await page.waitForSelector(`[data-select="${i}"][aria-pressed=true]`)
    await snapshot(name)
    await click('[data-open=proof]')
    assert.match(await text('.code-head'), new RegExp(name + '\\.'))
    assert.ok((await text('.highlight')).includes('theorem'))
    if (i === 0) await snapshot('lean')
    await close()
    for (const mode of ['table', 'model', 'source']) {
      await click(`[data-open=${mode}]`)
      assert.ok((await text('.dialog-content')).length > 60)
      await close()
    }
    for (let s = 0; s < 3; s++) {
      await click(`[data-step="${s}"]`)
      assert.ok(await page.locator(`#reason-${s} .katex`).isVisible())
    }
    const slider = page.locator('#slider')
    await setX(await slider.getAttribute('min'))
    assert.ok(await page.isDisabled('[data-act=minus]'))
    await setX(await slider.getAttribute('max'))
    assert.ok(await page.isDisabled('[data-act=plus]'))
    if (i === 1) {
      await page.selectOption('[data-param="1"]', '0')
      assert.equal(await text('.value-tag'), 'PV = $100.00')
    }
    if (i === 2) {
      await setX(16)
      assert.match(await text('.steps'), /indifferent/)
    }
    if (i === 3) assert.match(await text('.steps'), /stays at zero/)
    if (i === 4) assert.match(await text('.steps'), /All demand is met/)
    await click('[data-act=reset]')
    console.log(name, 'passed')
  }
  await click('#navigation')
  await click('.navigation-modal .menu-keys')
  await click('#about-site')
  await close()
  await click('#navigation')
  await click('.navigation-modal a[href="#proofs"]')
  await page.locator('.proof-row').first().waitFor()
  await snapshot('proofs')
  assert.equal(await page.locator('.lemmas button').count(), Object.keys(audit.audit).length)
  await click('#navigation')
  await click('.navigation-modal details summary')
  await click('.navigation-modal a[href="#archive"]')
  await click('a[href="#sources"]')
  await page.locator('.sources').waitFor()
  assert.ok((await page.locator('.source-row').count()) > 30)
  await page.fill('#query', 'Hayek')
  assert.ok((await page.locator('.source-row').count()) > 0)
  await navigate('simulator/rothbard')
  await page.locator('#slider').waitFor()
  assert.match(await text('#model-title'), /Price Ceilings/)
  for (const width of [320, 390, 768, 990, 1024, 1211, 1440]) {
    await page.setViewportSize({ width, height: 844 })
    for (const route of [
      'brain',
      'brain/questions',
      'debate',
      'read/premise-property',
      'read/question-roads/from-law',
      'read/definition-market-price',
      'critiques',
      'collection',
      'collection/en-human-action',
      'collection/cz-komrska-cyklus',
      'studies',
      'studies/U75',
      'studies/R170',
      'studies/R6',
      'books/U75',
      'books/R1',
      'note/school-choice',
      'note/welfare-comparisons',
      'note/fire-service',
      'note/cartels',
      'note/neglect',
      'read/safety-net',
      'map/ancap',
      'note/calculation',
      'archive',
      'archive/turnpike-investment',
      'simulator/ecp',
      'simulator/road-funding',
      'simulator/rental-access',
      'simulator/uncertain-choice',
      'simulator/exit-ledger',
      'debates',
      'debate/roads/pivotal-pledge',
      'read/assurance-contracts',
      'read/calculation-debate',
      'library',
      'simulator/cycle',
      'read/roads',
      'read/cybersyn',
      'proofs',
      'sources',
    ]) {
      await navigate(route)
      assert.ok(
        await page.evaluate(() => document.body.scrollWidth <= innerWidth + 1),
        route + ' overflow at ' + width,
      )
      if (route === 'simulator/cycle') {
        assert.ok(
          await page.evaluate(() => {
            const measure = document.querySelector('.measures.lower').getBoundingClientRect()
            return [...document.querySelectorAll('#timeline text')].every((el) => {
              const r = el.getBoundingClientRect()
              return r.bottom <= measure.top || r.top >= measure.bottom
            })
          }),
          'Second legend overlaps at ' + width,
        )
      }
    }
    await navigate('simulator/menger')
    for (let i = 0; i < 5; i++) {
      await page.locator(`[data-select="${i}"]`).evaluate((el) => el.click())
      await page.waitForSelector(`[data-select="${i}"][aria-pressed=true]`)
      await page.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      )
      const issues = await page.evaluate(() =>
        [
          document.body,
          ...document.querySelectorAll('.workspace,.panel,.economist,.controls,.conclusion'),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 1)
          .map((el) => el.className),
      )
      assert.deepEqual(issues, [], `overflow on ${width} model ${i}: ${issues}`)
      if (width === 390) await snapshot('phone' + i)
    }
  }
  assert.deepEqual(errors, [])
  console.log('Navigation, controls, dialogs and layout checks passed.')
} finally {
  await browser.close()
}
