import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { text } from 'node:stream/consumers'
import { chromium } from 'playwright-core'
import { finalizeEvent, getPublicKey, verifyEvent } from 'nostr-tools/pure'
import { formatDefinition } from '../src/glossary/markdown.ts'
import { definitions, definitionById } from '../src/glossary/index.ts'
import { wikiTemplates } from '../src/nostr/wiki.ts'
import { makeEditions } from '../src/library/editions.ts'
import { articles, repositoryEditions } from './repository.mjs'
const { editions, origins } = makeEditions(articles)
const html =
  process.env.GLOSSARY_HTML || fileURLToPath(new URL('../dist/index.html', import.meta.url))
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
const start = 'https://praxeum.test/Praxeum/'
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
  const key = new Uint8Array(32).fill(17)
  const writes = []
  const streams = new Map()
  await page.exposeFunction('fixtureSign', (template) => finalizeEvent(template, key))
  await page.addInitScript((pubkey) => {
    window.nostr = {
      getPublicKey: async () => pubkey,
      signEvent: (template) => window.fixtureSign(template),
    }
  }, getPublicKey(key))
  await page.routeWebSocket('**/*', (s) =>
    s.onMessage((data) => {
      const [type, id, filter] = JSON.parse(data)
      if (type === 'REQ') {
        streams.set(filter.kinds[0], (event) => s.send(JSON.stringify(['EVENT', id, event])))
        s.send(JSON.stringify(['EOSE', id]))
      }
      if (type === 'EVENT') {
        assert.ok(verifyEvent(id))
        writes.push(id)
        s.send(JSON.stringify(['OK', id.id, true, '']))
      }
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
  assert.equal(await page.getAttribute(term, 'href'), '#read/definition-market-price')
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
  assert.equal(await count('.term-page .definition-link[href="#read/definition-market-price"]'), 0)
  await page.click('.term-page .up-link')
  await shown('#term-list')
  assert.equal(await count('#term-list a'), definitions.length)
  await page.fill('#query', 'ekonomicke kalkulace')
  await page.press('#query', 'Enter')
  await shown('.term-page')
  assert.equal(await page.textContent('.term-page h1'), 'Economic calculation problem')
  await page.click('.term-uses section a')
  await shown('.reader:not(.term-page) h1')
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
  await page.click('.lookup-items a[href="#read/definition-marginal-utility"]')
  await shown('.term-page')
  await go('library/articles', '#grid .card-link')
  assert.equal(await count('#grid .card-link'), 48)
  assert.equal(
    await page.getAttribute('#results-label [data-total]', 'data-total'),
    String(
      new Set(['en', 'cs'].flatMap((lang) => repositoryEditions(lang).map((a) => a.id))).size +
        definitions.length,
    ),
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
  const available = new Set(
    ['en', 'cs'].flatMap((lang) => repositoryEditions(lang).map((a) => a.id)),
  )
  assert.equal(await count('#editor-pick option'), available.size + 1)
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
  assert.deepEqual(writes, [])
  await page.click('[href="#studio-wiki"]')
  await shown('#wiki-markdown')
  await page.fill('#editor-filter', 'trznimi cenami')
  assert.equal(await count('#editor-pick option[value="market-price"]'), 1)
  await page.fill('#editor-filter', 'content/cs/definitions/market-price.md')
  await page.press('#editor-filter', 'Enter')
  await page.waitForFunction(() => document.getElementById('wiki-id').value === 'market-price')
  assert.equal(await page.inputValue('#wiki-markdown'), formatDefinition(d, 'en'))
  await page.click('#wiki-cs')
  assert.equal(await save('#wiki-download'), formatDefinition(d, 'cs'))
  const meaning = 'Zkušební text pro ověření publikace definice na Nostru.'
  await page.setInputFiles('#wiki-file', {
    name: d.id + '.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from(formatDefinition(d, 'cs').replace(d.cs[1], meaning)),
  })
  await page.waitForFunction(
    (s) => document.querySelector('#wiki-markdown').value.includes(s),
    meaning,
  )
  await page.click('#wiki-preview')
  assert.equal(await page.textContent('#studio-preview p'), meaning)
  await page.click('#editor-publish')
  await shown('#editor-status[data-state=success]')
  assert.equal(writes.length, 1)
  assert.equal(writes[0].kind, 30818)
  assert.ok(writes[0].tags.some(([key, value]) => key === 'lang' && value === 'cs'))
  await go('definitions/' + d.id, '.term-page')
  assert.equal(await page.textContent('.term-meaning'), d.en[1])
  await page.click('[data-lang=cs]')
  assert.equal(await page.textContent('.term-meaning'), meaning)
  await go('read/question-calculation', term)
  await page.hover(term)
  await shown('#definition-tip')
  assert.ok((await page.textContent('#definition-tip')).includes(meaning))
  await go('studio-wiki/' + d.id, '#editor-delete:not([hidden])')
  page.once('dialog', (dialog) => dialog.accept())
  await page.click('#editor-delete')
  await shown('#editor-status[data-state=success]')
  assert.equal(writes[1].kind, 5)
  await go('definitions/' + d.id, '.term-page')
  assert.equal(await page.textContent('.term-meaning'), d.cs[1])
  await page.click('[data-lang=en]')
  // A signed revision can arrive after this article has already rendered.
  await go('read/question-calculation', term)
  const revised = {
    ...d,
    en: [d.en[0], 'English text from a verified remote edition.', ...d.en.slice(2)],
  }
  const update = finalizeEvent(wikiTemplates([revised])[0], key)
  await page.focus(term)
  await shown('#definition-tip')
  streams.get(30818)(update)
  await page.waitForFunction(() => document.getElementById('definition-tip').hidden)
  await page.focus(term)
  await page.waitForFunction(
    (s) => document.getElementById('definition-tip').textContent.includes(s),
    revised.en[1],
  )
  streams.get(5)(
    finalizeEvent(
      { kind: 5, created_at: update.created_at, tags: [['e', update.id]], content: '' },
      key,
    ),
  )
  await page.waitForFunction(() => document.getElementById('definition-tip').hidden)
  await page.focus(term)
  await page.waitForFunction(
    (s) => document.getElementById('definition-tip').textContent.includes(s),
    d.en[1],
  )
  await go('studio-wiki', '#wiki-id')
  const newTerm = {
    ...d,
    id: 'temporary-phrase',
    en: ['Temporary phrase', 'An English definition for the offline publishing test.'],
    cs: ['Dočasný výraz', 'Česká definice pro test offline publikování.'],
  }
  await page.fill('#wiki-id', newTerm.id)
  await page.fill('#wiki-markdown', formatDefinition(newTerm, 'en'))
  await page.click('#wiki-cs')
  await page.fill('#wiki-markdown', formatDefinition(newTerm, 'cs'))
  await page.click('#editor-publish')
  await page.waitForURL(/#studio-wiki\/temporary-phrase$/)
  await page.click('#wiki-en')
  await page.click('#editor-publish')
  await shown('#editor-status[data-state=success]')
  assert.equal(writes.length, 4)
  await go('definitions/' + newTerm.id, '.term-page')
  assert.equal(await page.textContent('.term-meaning'), newTerm.en[1])
  await page.click('[data-lang=cs]')
  assert.equal(await page.textContent('.term-meaning'), newTerm.cs[1])
  await page.setViewportSize({ width: 320, height: 680 })
  await go('studio-wiki/' + newTerm.id, '#wiki-id')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await page.click('[data-lang=en]')
  await go('definitions', '#term-list')
  await page.click('[data-lang=cs]')
  for (const [hash, sel] of [
    ['definitions', '#term-list'],
    ['definitions/economic-calculation', '.term-page'],
    ['library/articles', '#grid .card-link'],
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
