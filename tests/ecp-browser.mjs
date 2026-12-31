import assert from 'node:assert/strict'

export async function testEcp(page) {
  await page.evaluate(() => (location.hash = 'simulator/ecp'))
  await page.waitForSelector('#reset-ecp')
  const click = (selector) => page.locator(selector).click()
  const text = (selector) => page.locator(selector).innerText()
  const signal = (i, label) => page.selectOption(`#signal-${i}`, { label })
  const close = async () => {
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
  }
  const allocation = async (i, rail, value, gap) => {
    const row = page.locator(`#rule-${i}`)
    assert.equal(await row.locator('.steel-strip i').count(), 8)
    assert.equal(await row.locator('.steel-strip .rail').count(), rail)
    assert.match(await row.locator('.split-count').innerText(), new RegExp(`^${rail} rail`))
    assert.equal(await row.locator('.split-value').innerText(), '$' + value)
    assert.equal(await row.locator('.split-loss').innerText(), '$' + gap)
  }

  await click('#reset-ecp')
  await allocation(0, 7, 298, 0)
  await allocation(1, 5, 290, 8)
  await click('#prev-round')
  assert.ok(await page.isDisabled('#prev-round'))
  await allocation(1, 4, 280, 18)
  await click('#next-round')
  await click('#feedback-play')
  await page.waitForFunction(() => document.querySelector('#round').value === '4')
  await allocation(1, 7, 298, 0)
  assert.ok(await page.isDisabled('#next-round'))
  assert.equal(await page.getAttribute('#feedback-play', 'aria-label'), 'Play feedback')

  await click('[data-setup="1"]')
  for (let i = 0; i < 4; i++) await allocation(i, 2, 248, 0)
  await page.locator('#ecp-2').press('Home')
  for (let i = 0; i < 4; i++) await allocation(i, 0, 200, 0)
  await click('#ecp-data')
  assert.equal(await page.locator('dialog tbody tr').count(), 1)
  await close()

  // Adding a public benefit moves the best split from two to six rail lots.
  await click('[data-setup="2"]')
  await allocation(0, 2, 240, 32)
  await allocation(1, 6, 272, 0)
  await allocation(2, 4, 264, 8)
  await allocation(3, 2, 240, 32)
  await click('#ecp-data')
  assert.equal(await page.locator('dialog tbody tr').count(), 9)
  assert.deepEqual(await page.locator('dialog tbody tr.current td').allTextContents(), [
    '6',
    '2',
    '$176',
    '$272',
    '$0',
  ])
  await close()

  await signal(1, 'Fixed quota')
  await allocation(1, 4, 264, 8)
  assert.ok(await page.isDisabled('#feedback-play'))
  await signal(1, 'Full information')
  await allocation(1, 6, 272, 0)
  await signal(2, 'Bid feedback')
  assert.ok(await page.isEnabled('#feedback-play'))
  await allocation(2, 2, 240, 32)
  await signal(2, 'Full feedback')
  await allocation(2, 6, 272, 0)

  // The head office sees the quote from the market row unless its price is frozen.
  await signal(0, 'Old bids')
  await allocation(0, 4, 264, 8)
  await allocation(3, 4, 264, 8)
  await signal(0, 'Price the benefit')
  await allocation(0, 6, 272, 0)
  await allocation(3, 6, 272, 0)
  assert.match(await text('#explain-3'), /\$28/)
  await signal(3, 'Frozen at $24')
  await allocation(3, 4, 264, 8)
  await click('[data-theorem-id="Feedback.frozen_quote"]')
  assert.match(await text('dialog .highlight'), /theorem frozen_quote/)
  await page.selectOption('#theorem', 'Feedback.convergence')
  assert.match(await text('dialog .highlight'), /theorem convergence/)
  await close()

  await page.locator('#ecp-0').press('Home')
  await allocation(0, 4, 232, 0)
  await page.locator('#ecp-1').press('Home')
  await allocation(0, 0, 200, 0)

  for (const [world, x, low, high] of [
    [0, 2, 0, 32],
    [1, 6, 32, 0],
  ]) {
    await click(`#world-${world} [data-guess="${x}"]`)
    assert.equal(await page.inputValue('#guess'), String(x))
    assert.equal(await text('#loss-0 strong'), `$${low} gap`)
    assert.equal(await text('#loss-1 strong'), `$${high} gap`)
    assert.equal(await page.locator(`[data-guess="${x}"][aria-pressed=true]`).count(), 2)
  }
  await page.locator('#guess').press('ArrowLeft')
  await page.locator('#guess').press('ArrowLeft')
  assert.equal(await page.inputValue('#guess'), '4')
  assert.match(await text('#puzzle-answer'), /both worlds lose \$8/i)
  await click('.puzzle [data-theorem-id="Calculation.indistinguishable_reports"]')
  assert.match(await text('dialog .highlight'), /theorem indistinguishable_reports/)
  await close()
  await click('[data-setup="0"]')
  await allocation(1, 5, 290, 8)
  console.log('Economic calculation scenarios, feedback, data table, puzzle and proofs passed.')
}
