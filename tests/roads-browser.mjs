import assert from 'node:assert/strict'

export async function testRoads(page) {
  await page.evaluate(() => (location.hash = 'simulator/road-funding'))
  await page.waitForSelector('#road-reset')
  const click = (selector) => page.locator(selector).click()
  const text = (selector) => page.locator(selector).innerText()
  const close = async () => {
    await page.keyboard.press('Escape')
    await page.locator('dialog').waitFor({ state: 'hidden' })
  }
  await click('#road-reset')
  assert.equal(await text('#road-status'), 'Repair funded')
  assert.equal(await text('#road-gap'), 'Goal met')
  assert.equal(await text('#road-net-1'), '+$75 net')
  assert.equal(await page.locator('#road-map .pledged').count(), 7)
  assert.equal(await page.locator('[data-road-count]').count(), 10)
  assert.equal(await text('[data-road-count="6"] b'), '+$75')
  await click('[data-road-choice="0"]')
  assert.equal(await text('#road-gap'), '$100 short')
  assert.equal(await text('#road-status'), 'No repair')
  assert.ok(await page.locator('.road-damage').isVisible())
  assert.equal(await page.locator('#road-map .pledged').count(), 6)

  await click('[data-road-preset="1"]')
  assert.equal(await text('#road-net-0'), '+$175 net')
  assert.equal(await text('[data-road-count="7"] b'), '−$100')
  assert.match(await text('#road-result'), /ride for free/)
  await click('[data-road-choice="1"]')
  assert.equal(await text('#road-gap'), '$100 in reserve')
  assert.ok(await page.locator('.road-damage').isHidden())
  await click('[data-road-preset="2"]')
  assert.equal(await text('#road-net-1'), '$0 net')
  assert.equal(await text('#road-gap'), '$200 short')
  assert.match(await text('#road-settlement'), /refund/)

  await page.locator('#road-seed').press('Home')
  await click('[data-road-count="7"]')
  assert.equal(await page.inputValue('#road-neighbors'), '7')
  await page.locator('#road-value').press('Home')
  assert.equal(await text('#road-net-1'), '−$100 net')
  await page.locator('#road-value').press('End')
  assert.equal(await text('#road-net-1'), '+$200 net')
  await click('#road-table')
  assert.equal(await page.locator('dialog tbody tr').count(), 10)
  assert.deepEqual(await page.locator('dialog .current td').allTextContents(), [
    '7',
    '$0',
    '+$200',
    '+$200',
    'Yes',
  ])
  await close()
  await page.locator('#road-neighbors').press('End')
  assert.equal(await text('#road-net-0'), '+$300 net')
  await click('[data-theorem-id="Roads.pivotal_gain"]')
  assert.match(await text('dialog .highlight'), /theorem pivotal_gain/)
  await page.selectOption('#theorem', 'Roads.seed_monotone')
  assert.match(await text('dialog .highlight'), /theorem seed_monotone/)
  await close()
  assert.match(await text('#game-verdict h3'), /Strict Nash/)
  await click('[data-pledges="6"]')
  assert.match(await text('#game-verdict h3'), /Weak Nash/)
  await click('[data-pledges="7"]')
  assert.match(await text('#game-verdict p'), /gain .*50/)
  await click('[data-pledges="10"]')
  assert.match(await text('#game-verdict'), /Everybody pledged/)
  await click('[data-pledges="0"]')
  assert.match(await text('#game-verdict'), /Nobody pledged/)
  for (const name of ['nash_iff', 'strict_nash_iff']) {
    await click(`[data-theorem-id="Roads.${name}"]`)
    assert.match(await text('dialog .highlight'), new RegExp('theorem ' + name))
    await close()
  }
  for (const path of ['read/assurance-contracts', 'note/roads', 'note/free-rider']) {
    assert.ok(await page.locator('.roads a[href="#' + path + '"]').isVisible())
  }
  await click('#road-reset')
  assert.equal(await text('#road-gap'), 'Goal met')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
}
