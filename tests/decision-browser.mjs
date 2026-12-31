import assert from 'node:assert/strict'

export async function testDecisions(page) {
  const go = async (path, selector) => {
    await page.evaluate((h) => (location.hash = h), path)
    await page.waitForSelector(selector)
  }
  const check = async (id, value) => {
    assert.equal((await page.textContent('#' + id)).replace(/\s/g, ' '), value, id)
  }
  const proof = async (name) => {
    await page.click('[data-theorem-id="' + name + '"]')
    assert.match(
      await page.textContent('dialog .highlight'),
      new RegExp('theorem ' + name.split('.')[1]),
    )
    await page.keyboard.press('Escape')
  }
  await go('simulator/uncertain-choice/1-10-20', '#exp-profit')
  await check('exp-profit', '2 800 Kč')
  await check('exp-info', '1 200 Kč')
  await check('dec-first', '80% × 1 000 + 20% × 10 000 = 2 800 Kč')
  await check('dec-second', '5 200 − 4 000 = 1 200 Kč')
  await check('exp-rule', 'Stay small')
  await check('exp-regret', 'Expand')
  await page.click('[data-decision-case="1"]')
  await check('exp-rule', 'Expand')
  await check('exp-floor', 'Stay small')
  await page.click('[data-decision-case="2"]')
  await check('exp-rule', 'Tie')
  await check('exp-regret', 'Tie')
  await proof('Ambiguity.weighted_tradeoff')
  await page.click('[data-lang=cs]')
  await page.waitForFunction(
    () => document.querySelector('#exp-rule')?.textContent === 'Nerozhodně',
  )
  await page.locator('#dec-2').press('End')
  await check('exp-info', '0 Kč')
  await check('exp-rule', 'Rozšířit výrobu')
  await check('exp-floor', 'Nerozšiřovat')
  await page.click('.lab-reading [href="#read/robust-choice"]')
  await page.waitForSelector('#cite-6 a[href="#collection/cz-mosna-probability"]')
  await page.click('.reader a[href="#simulator/uncertain-choice"]')
  await page.waitForSelector('#exp-rule')
  await check('exp-rule', 'Nerozšiřovat')
  await go('simulator/exit-ledger/4-60-24', '#pay-short')
  await check('pay-amount', '20')
  await check('pay-short', '8')
  await check('net-1-a', '−20')
  await check('pay-direction', 'Platí odcházející region')
  await page.click('[data-decision-case="1"]')
  await check('pay-amount', '0')
  await check('pay-direction', 'Platba není nutná')
  await page.click('[data-decision-case="2"]')
  await check('net-1-a', '+32')
  await check('dec-first', '20 − 36 − (4 × 4) = −32')
  await check('dec-second', 'max(0, 32 − 12) = 20')
  await check('pay-direction', 'Platí zbývající region')
  await page.click('.lab-foot summary')
  await proof('Division.cash_constraint')
  await page.click('[data-lang=en]')
  await check('pay-direction', 'Remaining region pays')
  await proof('Division.unique_payment')
  await page.locator('#dec-0').press('End')
  assert.equal(await page.locator('.districts .leaving').count(), 11)
  await check('net-2-a', '44')
  await check('net-2-b', '4')
  await go('simulator/uncertain-choice/1-10-13', '#exp-profit')
  await check('exp-profit', '2 800 Kč')
  await go('simulator/exit-ledger/1-15-61', '#pay-amount')
  await check('pay-amount', '20')
  console.log(
    'Both decision models, limits, Czech updates, linked research and Lean dialogs passed.',
  )
}
