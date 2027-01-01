import assert from 'node:assert/strict'

export async function testRentalAccess(page) {
  const go = async (path, selector) => {
    await page.evaluate((h) => (location.hash = h), path)
    await page.waitForSelector(selector)
  }
  const check = async (stock, tenants, vacancies, threshold) => {
    for (const [key, expected] of Object.entries({
      stock,
      stay: tenants,
      open: vacancies,
      threshold,
    }))
      assert.equal(await page.textContent('#rent-' + key), String(expected))
    for (const [status, n] of Object.entries({ stay: tenants, open: vacancies, out: 130 - stock }))
      assert.equal(await page.locator('[data-home=' + status + ']').count(), n)
  }
  await go('simulator/rental-access/12-4-9', '#rent-open')
  await check(105, 82, 23, 16)
  await page.click('#rent-match')
  await check(112, 82, 30, 16)
  await page.click('#rent-reset')
  await check(100, 70, 30, 0)
  await page.click('[data-rent-case="2"]')
  await check(118, 76, 42, 9)
  await page.locator('#rent-additions').press('Home')
  for (const name of ['renewals', 'withdrawals']) await page.locator('#rent-' + name).press('End')
  await check(90, 90, 0, 30)
  await page.click('[data-lang=cs]')
  await page.waitForFunction(
    () => document.querySelector('.rental h1').textContent === 'Kdo se může nastěhovat?',
  )
  await check(90, 90, 0, 30)
  await page.click('[data-theorem-id="Housing.more_stock_fewer_openings"]')
  assert.match(await page.textContent('dialog .highlight'), /theorem more_stock_fewer_openings/)
  await page.keyboard.press('Escape')
  await page.click('.rental-reading [href="#read/czech-housing"]')
  await page.waitForSelector('#cite-1')
  assert.equal(
    await page.getAttribute('#cite-1 .source-companions a[href^="#read/work-"]', 'href'),
    '#read/work-cz-prices-flats',
  )
  await page.click('#cite-1 a[href="#read/evidence-cz-flat-transactions"]')
  await page.click('.reader .reading-actions a[href="#archive/cz-flat-transactions"]')
  await page.waitForSelector('.archive-comparison')
  assert.match(await page.textContent('.archive-comparison'), /115\s889/)
  assert.ok(
    await page
      .locator('.archive-comparison bdi')
      .evaluateAll((elements) => elements.every((e) => e.scrollWidth <= e.clientWidth + 1)),
  )
  await page.click('[data-lang=en]')
  assert.match(await page.textContent('.archive-comparison'), /115,889/)
  await go('simulator/rental-access/21-4-9', '#rent-open')
  await check(105, 82, 23, 16)
  console.log(
    'Rental scenarios, control limits, Lean proof, linked Czech sources and charts passed.',
  )
}
