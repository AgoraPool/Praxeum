import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { text } from 'node:stream/consumers'
import { setTimeout as delay } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { finalizeEvent, getPublicKey, verifyEvent } from 'nostr-tools/pure'
import { npubEncode } from 'nostr-tools/nip19'
import { chromium } from 'playwright-core'
import { parseArticle } from '../src/nostr/article.ts'

const endpoint = JSON.parse(readFileSync(new URL('../nostr.json', import.meta.url))).relay
const html = fileURLToPath(new URL('../dist/index.html', import.meta.url))
const start = 'https://praxeum.test/'
const slug = 'steel-prices'
const tag = (event, name) => event.tags.find(([key]) => key === name)?.[1]
const hasTag = (event, key, value) => event.tags.some(([k, v]) => k === key && v === value)

// Public test fixtures only. Signing happens in this process, never inside the page.
const author = new Uint8Array(32).fill(1)
const visitor = new Uint8Array(32).fill(2)
let key = author
let refuse = false
let signerCalls = 0
const signed = (template, secret) => finalizeEvent(structuredClone(template), secret)

async function until(condition, message) {
  const end = Date.now() + 15000
  while (!condition()) {
    if (Date.now() > end) assert.fail(message)
    await delay(20)
  }
}

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
})
try {
  const page = await browser.newPage({ offline: true, serviceWorkers: 'block' })
  page.setDefaultTimeout(30000)
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  await page.route('**/*', (route) => {
    if (route.request().url() === start) return route.fulfill({ path: html })
    errors.push('Unexpected request: ' + route.request().url().slice(0, 100))
    return route.abort()
  })

  // Never connect to a server. Track broad subscriptions separately from per-thread ones.
  const subscriptions = new Map()
  const scoped = new Map()
  const writes = []
  let relay
  await page.routeWebSocket(/.*/, (socket) => {
    if (socket.url() !== endpoint) errors.push('Unexpected WebSocket: ' + socket.url())
    relay = socket
    socket.onMessage((line) => {
      const [type, arg, filter] = JSON.parse(line)
      if (type === 'REQ') {
        if (filter.kinds[0] === 1111) {
          const root = ['A', 'E', 'I'].find((k) => filter['#' + k])
          assert.ok(root, 'NIP-22 reads must be scoped')
          for (const value of filter['#' + root]) scoped.set(root + value, arg)
        } else if (!filter['#a']) subscriptions.set(filter.kinds[0], arg)
        socket.send(JSON.stringify(['EOSE', arg]))
      } else if (type === 'EVENT') {
        writes.push(arg)
      } else if (type === 'CLOSE') {
        for (const [k, id] of scoped) if (id === arg) scoped.delete(k)
      } else errors.push('Unexpected frame: ' + type)
    })
  })
  const incoming = (event) => {
    const sub =
      event.kind === 1111
        ? event.tags.map(([k, v]) => scoped.get(k + v)).find(Boolean)
        : subscriptions.get(event.kind)
    assert.ok(sub, 'Missing subscription for ' + event.kind)
    relay.send(JSON.stringify(['EVENT', sub, event]))
  }
  await page.exposeFunction('fixturePublicKey', () => {
    signerCalls++
    return getPublicKey(key)
  })
  await page.exposeFunction('fixtureSign', (template) => {
    signerCalls++
    if (refuse) throw new Error('Rejected by test signer')
    return signed(template, key)
  })
  await page.addInitScript(() => {
    window.nostr = {
      getPublicKey: () => window.fixturePublicKey(),
      signEvent: (template) => window.fixtureSign(template),
    }
  })

  const navigate = (hash) =>
    page.evaluate(async (hash) => {
      if (location.hash === '#' + hash) return
      await new Promise((resolve) => {
        window.addEventListener('hashchange', () => resolve(), { once: true })
        location.hash = hash
      })
    }, hash)
  const noEditor = async () => {
    assert.equal(await page.locator('#editor-publish, a[href^="#studio"]').count(), 0)
    assert.equal(
      await page.getByRole('button', { name: /publish|new article|edit article/i }).count(),
      0,
    )
  }
  const read = async (id) => {
    await navigate('read/' + id)
    await page.waitForSelector(`#comments[data-slug="${id}"]`)
    await noEditor()
  }
  async function submit(kind, accepted = true) {
    const status = kind === 1111 ? '#comment-status' : '#editor-status'
    const button = { 1111: '#comment-submit', 30023: '#editor-publish', 5: '#editor-delete' }[kind]
    const before = writes.length
    if (kind === 5) page.once('dialog', (dialog) => dialog.accept())
    await page.click(button)
    await until(() => writes.length > before, 'Missing EVENT. Check the form and signer.')
    const event = writes[before]
    assert.equal(event.kind, kind)
    assert.equal(event.pubkey, getPublicKey(key))
    assert.ok(verifyEvent(structuredClone(event)), 'Invalid outbound signature')
    if (kind !== 5) {
      assert.ok(hasTag(event, 't', 'ancap-brain'))
      assert.equal(await page.getAttribute(status, 'data-state'), 'pending')
    }
    if (!accepted) incoming(event) // A premature echo must not count as acceptance.
    relay.send(JSON.stringify(['OK', event.id, accepted, accepted ? '' : 'blocked: test policy']))
    await page.waitForSelector(`${status}[data-state="${accepted ? 'success' : 'error'}"]`)
    assert.equal(writes.length, before + 1, 'Expected one signed event per click')
    return event
  }

  const waitForFeed = () =>
    until(() => [30023, 30818, 1088, 5].every((kind) => subscriptions.has(kind)), 'No relay feed')
  const discard = async () => {
    page.once('dialog', (dialog) => dialog.accept())
    await page.click('#editor-reset')
  }
  await page.goto(start)
  await waitForFeed()
  await noEditor()
  await navigate('studio')
  await page.waitForSelector('#editor-title')

  // Exercise the file controls in memory, including citations and structured metadata.
  const draft = `---
title: Bids for a bridge
level: Intermediate
kind: Argument
tags: [materials, bids]
notes: [roads]
related: [roads]
challenges:
  question-roads: "A toll could block the only crossing."
  question-holdout: "A neighbor could refuse to sell."
brain:
  title: Can tolls pay for a bridge?
  claim: A toll can cover the cost if enough people cross.
  objection: Drivers might take a detour.
  reply: Rush hour commuters may pay to save time.
  limit: Traffic forecasts can be wrong.
sources:
  - author: A. Reader
    title: Materials
    year: 2020
    url: https://example.test/materials
    note: Table 1
---

Bridge builders bid for steel.

## Materials

The bridge needs two lots. [1]
`
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.click('#editor-import'),
  ])
  await chooser.setFiles({
    name: 'bridge-bids.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from(draft),
  })
  await page.waitForFunction(() => document.querySelector('#editor-id').value === 'bridge-bids')
  assert.equal(await page.inputValue('#editor-title'), 'Bids for a bridge')
  assert.ok(await page.isChecked('#editor-attach'))
  assert.equal(await page.inputValue('#editor-brain-title'), 'Can tolls pay for a bridge?')
  assert.match(await page.inputValue('#editor-challenges'), /question-holdout \| A neighbor/)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('#editor-download'),
  ])
  assert.equal(download.suggestedFilename(), 'bridge-bids.md')
  const exported = await text(await download.createReadStream())
  assert.deepEqual(parseArticle('bridge-bids', exported), parseArticle('bridge-bids', draft))

  const edited = (await page.inputValue('#editor-body')).replace('two lots', 'four lots')
  await page.fill('#editor-body', edited)
  await page.evaluate(() => {
    delete window.nostr
  })
  await page.click('#editor-publish')
  await page.waitForSelector('#editor-status[data-state=error]')
  assert.match(await page.innerText('#editor-status'), /NIP-07/)
  assert.equal(writes.length, 0)
  subscriptions.clear()
  await page.reload()
  await waitForFeed()
  assert.match(await page.innerText('#editor-status'), /restored/i)
  assert.equal(await page.inputValue('#editor-body'), edited)
  assert.equal(await page.inputValue('#editor-id'), 'bridge-bids')
  assert.match(await page.inputValue('#editor-challenges'), /question-roads \| A toll/)
  assert.ok(await page.isVisible('#editor-brain-limit'))
  assert.equal(await page.inputValue('#editor-brain-limit'), 'Traffic forecasts can be wrong.')
  assert.equal(await page.inputValue('[data-ref="year"]'), '2020')
  await discard()
  await navigate('library')
  await navigate('studio')
  for (const field of ['title', 'id', 'body'])
    assert.equal(await page.inputValue('#editor-' + field), '')
  assert.equal(await page.locator('.source-form').count(), 0)
  assert.ok(!(await page.isChecked('#editor-attach')))

  const title = 'The price of steel'
  const body = 'Two buyers share a fixed supply.\n\n## Bids\n\nA railway bids for one lot.'
  await page.fill('#editor-title', title)
  await page.fill('#editor-id', slug)
  await page.fill('#editor-body', body)
  await page.click('#editor-brain summary')
  await page.check('#editor-attach')
  const question = {
    title: 'What else could we build with this steel?',
    claim: 'A rail order can displace a bridge order.',
    objection: 'A steel mill could just increase output.',
    reply: 'The mill may be working at capacity this month.',
    limit: 'Capacity can change over time.',
  }
  for (const [field, value] of Object.entries(question))
    await page.fill('#editor-brain-' + field, value)
  await page.fill(
    '#editor-challenges',
    'question-calculation | Could a planner choose between projects?',
  )
  await page.click('#editor-preview')
  assert.match(await page.innerText('#editor-status'), /at least one existing question/)
  await page.selectOption('#editor-question', 'calculation')
  await page.selectOption('#editor-question', 'roads')
  assert.equal(await page.inputValue('#editor-notes'), 'calculation, roads')
  await page.uncheck('#editor-attach')
  await page.click('#editor-preview')
  assert.equal(await page.locator('.question-preview').count(), 0)
  await page.click('#editor-write')
  await page.check('#editor-attach')
  await page.click('#editor-preview')
  assert.match(await page.innerText('#studio-preview'), /A railway bids for one lot/)
  const preview = await page.innerText('.question-preview')
  for (const line of Object.values(question)) assert.ok(preview.includes(line))
  assert.equal(await page.locator('.question-preview a').count(), 2)
  await page.click('#editor-write')
  assert.equal(signerCalls, 0, 'Reading and drafting must not request the signer')
  const first = await submit(30023)
  assert.deepEqual(
    first.tags.find(([name]) => name === 'challenge'),
    ['challenge', 'question-calculation', 'Could a planner choose between projects?'],
  )
  assert.equal(tag(first, 'd'), slug)
  assert.equal(tag(first, 'title'), title)
  assert.deepEqual(
    first.tags.find(([name]) => name === 'brain'),
    ['brain', ...Object.values(question)],
  )
  assert.ok(hasTag(first, 'question', 'calculation') && hasTag(first, 'question', 'roads'))
  assert.match(first.content, /A railway bids for one lot/)

  const questionId = 'article-' + slug
  const questionLink = `a[href="#note/${questionId}"]`
  await navigate('brain/questions')
  await page.locator('#question-list ' + questionLink).click()
  await page.waitForSelector('.node-page')
  assert.equal(await page.innerText('.node-page h1'), question.title)
  for (const line of Object.values(question))
    assert.ok((await page.innerText('.node-page')).includes(line))
  await noEditor()
  await page.locator(`a[href="#map/${questionId}"]`).click()
  await page.waitForSelector('#map-center')
  assert.equal(await page.innerText('#map-center h2'), question.title)
  for (const linked of ['calculation', 'roads'])
    await page.locator(`.map-link[href="#map/${linked}"]`).waitFor()
  await page.locator('#map-center ' + questionLink).click()
  await page.locator(`.node-page a[href="#read/${slug}"]`).first().click()
  await page.waitForSelector(`#comments[data-slug="${slug}"]`)
  await noEditor()
  assert.equal(await page.innerText('.reader h1'), title)
  assert.equal(
    await page.locator('.nostr-signature code').first().textContent(),
    npubEncode(first.pubkey),
  )
  await page
    .locator('.reader ' + questionLink)
    .first()
    .click()
  await page.waitForSelector('.node-page')
  assert.equal(await page.innerText('.node-page h1'), question.title)
  await navigate('studio/' + slug)
  assert.ok(await page.isChecked('#editor-attach'))
  assert.equal(await page.inputValue('#editor-brain-claim'), question.claim)
  assert.match(await page.inputValue('#editor-body'), /A railway bids for one lot/)
  await page.fill('#editor-body', body.replace('one lot', 'three lots'))
  const update = await submit(30023)
  assert.equal(tag(update, 'd'), slug)
  assert.equal(tag(update, 'brain'), question.title)
  assert.ok(update.created_at > first.created_at)
  assert.match(update.content, /three lots/)

  // Refusing a signature sends nothing. A relay rejection must not replace the live article.
  await read(slug)
  await navigate('studio/' + slug)
  await page.fill('#editor-body', body.replace('one lot', 'five lots'))
  refuse = true
  await page.click('#editor-publish')
  await page.waitForSelector('#editor-status[data-state=error]')
  assert.match(await page.innerText('#editor-status'), /sign/i)
  assert.equal(writes.length, 2)
  refuse = false
  await submit(30023, false)
  assert.match(await page.innerText('#editor-status'), /relay|blocked/i)
  await read(slug)
  assert.match(await page.innerText('.reader article'), /three lots/)

  key = visitor
  const comment = 'What about the bridge?'
  await page.fill('#comment-body', '😀'.repeat(2001))
  assert.ok(await page.isDisabled('#comment-submit'))
  await page.fill('#comment-body', '😀'.repeat(2000))
  assert.ok(await page.isEnabled('#comment-submit'))
  await page.fill('#comment-body', comment)
  const reply = await submit(1111)
  assert.equal(reply.content, comment)
  assert.notEqual(reply.pubkey, update.pubkey)
  assert.equal(tag(reply, 'a'), `30023:${update.pubkey}:${slug}`)
  assert.equal(tag(reply, 'e'), update.id)
  assert.equal(tag(reply, 'p'), update.pubkey)
  assert.equal(tag(reply, 'A'), tag(reply, 'a'))
  assert.equal(tag(reply, 'K'), '30023')
  assert.equal(tag(reply, 'k'), '30023')
  assert.equal(tag(reply, 'P'), update.pubkey)
  assert.ok(scoped.has('E' + update.id))
  assert.equal(await page.innerText('.comment-text'), comment)
  await page.click('.comment-author')
  assert.equal(await page.innerText('.author-npub'), npubEncode(reply.pubkey))

  const markup = '<strong data-untrusted>Keep these tags literal</strong>'
  const untrusted = signed(
    {
      kind: 1088,
      created_at: reply.created_at + 1,
      tags: [
        ['a', tag(reply, 'a'), '', 'root'],
        ['e', update.id, '', 'root', update.pubkey],
        ['p', update.pubkey],
      ],
      content: markup,
    },
    author,
  )
  const forged = signed(
    {
      kind: 1111,
      created_at: reply.created_at + 2,
      tags: reply.tags,
      content: 'Original',
    },
    author,
  )
  await page.fill('#comment-body', 'Unfinished response')
  incoming({ ...forged, content: 'Forged comment' })
  incoming(untrusted)
  await page.waitForSelector(`[data-event-id="${untrusted.id}"]`)
  assert.deepEqual(await page.locator('.comment-text').allTextContents(), [markup, comment])
  assert.equal(await page.locator('[data-untrusted]').count(), 0)
  assert.equal(await page.inputValue('#comment-body'), 'Unfinished response')

  // A later valid replacement must survive an even newer, tampered event.
  const fresh = signed(
    {
      kind: 30023,
      tags: update.tags,
      created_at: update.created_at + 1,
      content: update.content.replace('three lots', 'two lots'),
    },
    author,
  )
  await navigate('library')
  await noEditor()
  await page.evaluate(() => {
    window.revisionReady = false
    window.addEventListener('nostr-content', (event) => {
      if (event.detail) window.revisionReady = true
    })
  })
  incoming({ ...fresh, created_at: fresh.created_at + 1, content: 'Forged article' })
  incoming(fresh)
  await page.waitForFunction(() => window.revisionReady)
  const card = page.locator(`#grid .card[data-id="${slug}"]`)
  await card.waitFor()
  await read(slug)
  await page.getByText('A railway bids for two lots.', { exact: true }).waitFor()
  assert.equal(await page.locator('.comment-text').count(), 2)

  await read('roads')
  assert.equal(await page.inputValue('#comment-body'), '')
  await page.fill('#comment-body', 'How could neighbors share maintenance costs?')
  const seed = await submit(1111)
  assert.equal(
    tag(seed, 'I'),
    'https://github.com/AgoraPool/Praxeum/blob/main/content/articles/roads.md',
  )
  assert.ok(
    scoped.has('Ihttps://github.com/AgoraPool/AncapBrain/blob/main/content/articles/roads.md'),
  )
  assert.equal(tag(seed, 'i'), tag(seed, 'I'))
  assert.equal(tag(seed, 'K'), 'web')
  assert.equal(tag(seed, 'k'), 'web')
  assert.equal(tag(seed, 'r'), undefined)
  assert.equal(tag(seed, 'a'), undefined)
  assert.equal(tag(seed, 'e'), undefined)
  assert.equal(await page.locator('.comment-text').count(), 1)

  await read('question-calculation')
  await page.fill('#comment-body', 'How does the comparison work?')
  const edition = await submit(1111)
  assert.equal(
    tag(edition, 'I'),
    'https://agorapool.github.io/Praxeum/?article=question-calculation',
  )
  const other = signed(
    {
      kind: 1111,
      created_at: edition.created_at + 1,
      // An earlier client may have commented before the repository rename.
      tags: edition.tags.map(([k, v]) => [k, v.replace('/Praxeum/', '/AncapBrain/')]),
      content: 'Compare the two prices.',
    },
    author,
  )
  incoming(other)
  await page.waitForSelector(`[data-event-id="${other.id}"]`)
  assert.equal(await page.locator('.comment-text').count(), 2)

  // Discard the rejected local edit. The deletion must address the latest signed revision.
  await navigate('studio/' + slug)
  assert.match(await page.inputValue('#editor-body'), /five lots/)
  await discard()
  assert.match(await page.inputValue('#editor-body'), /two lots/)
  key = author
  const deletion = await submit(5)
  assert.equal(deletion.pubkey, fresh.pubkey)
  assert.equal(tag(deletion, 'a'), `30023:${fresh.pubkey}:${slug}`)
  assert.equal(tag(deletion, 'e'), fresh.id)
  assert.equal(tag(deletion, 'k'), '30023')
  assert.ok(deletion.created_at >= fresh.created_at)
  assert.ok(await page.isHidden('#editor-delete'))
  await navigate('library')
  await page.waitForSelector('#grid')
  assert.equal(await card.count(), 0)
  await navigate('read/' + slug)
  assert.equal(await page.innerText('.reader h1'), 'Article unavailable')
  await navigate('brain/questions')
  await page.waitForSelector('#question-list')
  assert.equal(await page.locator('#question-list ' + questionLink).count(), 0)
  await navigate('note/' + questionId)
  await page.waitForSelector('.question-unavailable')
  await noEditor()

  // Both editions of the same article can be revised without touching the
  // other language, each draft and publication retaining its own identity.
  await navigate('studio/ancap/en')
  await page.waitForSelector('#editor-title')
  const enOriginal = await page.inputValue('#editor-title')
  assert.equal(await page.inputValue('#editor-language'), 'en')
  assert.match(
    await page.getAttribute('#editor-restore + a', 'href'),
    /content\/articles\/ancap\.md$/,
  )
  await page.fill('#editor-title', 'English introduction')
  await page.fill('#editor-filter', 'ANARCHOKAPITALISMUS')
  assert.ok(await page.locator('#editor-pick option[value="ancap"]').count())
  assert.equal(await page.inputValue('#editor-pick'), 'ancap')
  await page.fill('#editor-filter', 'Kdo by stavel silnice')
  assert.ok(await page.locator('#editor-pick option[value="roads"]').count())
  assert.equal(await page.inputValue('#editor-title'), 'English introduction')
  await page.fill('#editor-filter', 'QUESTION-CALCULATION')
  await page.press('#editor-filter', 'Enter')
  await page.waitForURL('**/#studio/question-calculation/en')
  assert.equal(await page.inputValue('#editor-id'), 'question-calculation')
  await page.fill('#editor-filter', 'ancap')
  await page.press('#editor-filter', 'Enter')
  await page.waitForURL('**/#studio/ancap/en')
  assert.equal(await page.inputValue('#editor-title'), 'English introduction')
  await page.selectOption('#editor-language', 'cs')
  await page.waitForURL('**/#studio/ancap/cs')
  const csOriginal = await page.inputValue('#editor-title')
  assert.notEqual(csOriginal, enOriginal)
  assert.equal(await page.inputValue('#editor-language'), 'cs')
  assert.match(
    await page.getAttribute('#editor-restore + a', 'href'),
    /content\/cs\/articles\/ancap\.md$/,
  )
  await page.fill('#editor-title', 'Český úvod do anarchokapitalismu')
  await page.selectOption('#editor-language', 'en')
  await page.waitForURL('**/#studio/ancap/en')
  assert.equal(await page.inputValue('#editor-title'), 'English introduction')
  const editedEn = await submit(30023)
  assert.equal(tag(editedEn, 'd'), 'ancap')
  assert.equal(tag(editedEn, 'lang'), 'en')
  await page.selectOption('#editor-language', 'cs')
  await page.waitForURL('**/#studio/ancap/cs')
  assert.equal(await page.inputValue('#editor-title'), 'Český úvod do anarchokapitalismu')
  const editedCs = await submit(30023)
  assert.equal(tag(editedCs, 'd'), 'cs:ancap')
  assert.equal(tag(editedCs, 'lang'), 'cs')
  assert.equal(tag(editedCs, 'title'), 'Český úvod do anarchokapitalismu')
  assert.notEqual(editedCs.content, editedEn.content)
  await read('ancap')
  assert.equal(await page.innerText('.reader h1'), 'English introduction')
  await page.click('[data-lang=cs]')
  await page
    .getByRole('heading', { name: 'Český úvod do anarchokapitalismu', exact: true })
    .waitFor()
  await page.fill('#comment-body', 'Co je vlastnictví?')
  const csReply = await submit(1111)
  assert.equal(tag(csReply, 'A'), `30023:${editedCs.pubkey}:cs:ancap`)
  await navigate('studio/ancap/cs')
  const deleteCs = await submit(5)
  assert.equal(tag(deleteCs, 'a'), tag(csReply, 'A'))
  await read('ancap')
  await page.getByRole('heading', { name: csOriginal, exact: true }).waitFor()
  await page.click('[data-lang=en]')
  await page.getByRole('heading', { name: 'English introduction', exact: true }).waitFor()
  await navigate('studio/ancap/en')
  const deleteEn = await submit(5)
  assert.equal(tag(deleteEn, 'a'), `30023:${editedEn.pubkey}:ancap`)
  await read('ancap')
  assert.equal(await page.innerText('.reader h1'), enOriginal)

  assert.deepEqual(errors, [])
  console.log(
    'Isolated drafts, Brain questions, signing, revisions, rejection, comments and withdrawal passed.',
  )
} finally {
  await browser.close()
}
