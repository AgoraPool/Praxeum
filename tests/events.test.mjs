import { makeEditions } from '../src/library/editions.ts'
import { articles } from './repository.mjs'
import { caseIds } from '../src/simulators/caseIndex.ts'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import {
  finalizeEvent,
  generateSecretKey,
  getEventHash,
  getPublicKey,
  verifyEvent,
} from 'nostr-tools/pure'
import { articleBody, parseArticle, parseBody } from '../src/nostr/article.ts'
import { wikiTemplates } from '../src/nostr/wiki.ts'
import {
  Feed,
  address,
  articleTemplate,
  asArticle,
  checked,
  commentTemplate,
  permalink,
  threadUrls,
  tag,
} from '../src/nostr/events.ts'

// Disposable local signers. No extensions, relays, published data or external keys.
const alice = generateSecretKey()
const bob = generateSecretKey()
const carol = generateSecretKey()
const time = 1700000000
const slug = 'new-essay'
const essay = parseBody(
  slug,
  { title: 'What can a price tell us?', notes: ['knowledge'] },
  'A price can rise.',
)
const wire = (value) => JSON.parse(JSON.stringify(value))
const sign = (template, key = alice) => finalizeEvent(template, key)
const post = (article = essay, at = time, key = alice) =>
  sign(articleTemplate(article, undefined, at), key)
const event = (kind, tags, content = '', created_at = time) => ({ kind, tags, content, created_at })
const remove = (key, tags, at = time + 2) => sign(event(5, tags, '', at), key)
const messages = (feed, id = slug) => feed.comments(id).map((e) => e.id)
const current = (feed, id = slug) => feed.publications().get(id)?.event.id

function replay(events) {
  const feed = new Feed()
  for (const e of events) feed.accept(wire(e))
  return feed
}

function assertSigned(e, key) {
  assert.equal(e.pubkey, getPublicKey(key))
  assert.equal(e.id, getEventHash(e))
  // Check a plain wire object independently of finalizeEvent's local verification cache.
  assert.ok(verifyEvent(wire(e)))
  assert.deepEqual(wire(checked(wire(e))), wire(e))
}

test('every seed article survives independent signing, verification, decoding and feed replay', () => {
  const dir = new URL('../content/articles/', import.meta.url)
  const files = readdirSync(dir).filter((name) => name.endsWith('.md'))
  assert.ok(files.length)
  const feed = new Feed()
  for (const file of files) {
    const id = file.slice(0, -3)
    const article = parseArticle(id, readFileSync(new URL(file, dir), 'utf8'))
    const e = post(article)
    assertSigned(e, alice)
    assert.equal(e.kind, 30023)
    assert.equal(e.content, articleBody(article))
    assert.ok(e.tags.some(([k, v]) => k === 't' && v === 'ancap-brain'))
    assert.equal(address(e), '30023:' + e.pubkey + ':' + id)
    assert.deepEqual(asArticle(wire(e)), article, id)
    assert.equal(feed.accept(wire(e)), 'articles')
    assert.deepEqual(feed.publications().get(id).article, article, id)
    assert.equal(current(feed, id), e.id)
  }
  assert.equal(feed.publications().size, files.length)
  assert.deepEqual(replay(feed.snapshot()).publications(), feed.publications())
})

test('the wire boundary rejects malformed data, bad signatures and modified verified objects', () => {
  const feed = new Feed()
  const e = post()
  const comment = sign(commentTemplate(slug, 'I disagree.', e, time), bob)
  const deletion = remove(alice, [['e', e.id]])
  assert.equal(feed.accept(e), 'articles')
  for (const raw of [
    null,
    [],
    {},
    42,
    { ...e, tags: [null] },
    { ...e, tags: [['d', 1]] },
    { ...e, id: '0'.repeat(64) },
    { ...e, sig: '0'.repeat(128) },
    { ...e, pubkey: getPublicKey(bob) },
    { ...e, content: 'Changed.' },
    { ...e, tags: [...e.tags, ['topic', 'Law']] },
    { ...comment, content: 'Changed.' },
    { ...deletion, sig: e.sig },
    sign(event(1, [], 'Unrelated')),
    sign(event(1088, [['e', e.id]], 'Future', 4102444800)),
  ]) {
    assert.equal(checked(raw), undefined)
    assert.equal(feed.accept(raw), undefined)
  }
  e.tags[0][1] = 'changed-after-accept'
  assert.equal(current(feed), e.id)
  assert.equal(tag(feed.publications().get(slug).event, 'd'), slug)
  assert.deepEqual(messages(feed), [])
  assert.equal(feed.snapshot().length, 1)
})

test('an authentic kind 30023 is insufficient without the site tag, a valid slug and safe metadata', () => {
  const e = post()
  const feed = replay([e])
  const base = [
    ['d', slug],
    ['title', 'Edited'],
  ]
  const valid = [...base, ['t', 'ancap-brain']]
  for (const tags of [
    base,
    [...base, ['t', 'ancap-brain-extra']],
    [...valid, ['d', 'other']],
    [...valid, ['source', 'javascript:alert(1)', 'Title', 'Author', '2000', 'Chapter']],
    [...valid, ['question', '../bad']],
    [...valid, ['topic', 'Unknown']],
    ...[
      '../bad',
      'ecp',
      'road-funding',
      'rental-access',
      'uncertain-choice',
      'exit-ledger',
      ...caseIds,
      'rothbard',
      '',
    ].map((id) => [['d', id], ...valid.slice(1)]),
  ]) {
    const other = sign(event(30023, tags, 'Edited.', time + 1))
    assert.ok(checked(other))
    assert.equal(feed.accept(other), undefined)
  }
  assert.deepEqual(feed.publications().get(slug).article, essay)
  assert.equal(current(feed), e.id)
  assert.equal(feed.snapshot().length, 1)
})

test('a signed article carries one complete Brain question and independent link tags', () => {
  const brain = {
    title: 'Can anyone know all local costs?',
    claim: 'Participants can report changes in their own costs.',
    objection: 'Managers can exaggerate their needs.',
    reply: 'A binding offer makes exaggeration costly.',
    limit: 'The bidder must bear the cost of the offer.',
  }
  const article = { ...essay, brain, notes: ['knowledge', 'calculation'] }
  const edition = post(article)
  assertSigned(edition, alice)
  assert.deepEqual(asArticle(wire(edition)), article)
  const encoded = ['brain', brain.title, brain.claim, brain.objection, brain.reply, brain.limit]
  assert.deepEqual(
    edition.tags.filter(([key]) => key === 'brain'),
    [encoded],
  )
  assert.deepEqual(
    edition.tags.filter(([key]) => key === 'question'),
    [
      ['question', 'knowledge'],
      ['question', 'calculation'],
    ],
  )
  assert.equal(edition.content, essay.answer)
  const feed = replay([edition])
  const base = edition.tags.filter(([key]) => key !== 'brain' && key !== 'question')
  const link = ['question', 'knowledge']
  for (const extra of [
    [encoded],
    [encoded, ['question', 'unknown']],
    [encoded, link, encoded],
    [encoded.slice(0, -1), link],
    [[...encoded, 'extra'], link],
    [[...encoded.slice(0, -1), '[[roads|trick]]'], link],
  ]) {
    const invalid = sign(event(30023, [...base, ...extra], essay.answer, time + 1))
    assert.equal(feed.accept(invalid), undefined)
    assert.equal(current(feed), edition.id)
  }
  assert.throws(() => post({ ...article, notes: [] }))
  assert.equal(feed.accept(post(essay, time + 2)), 'articles')
  assert.deepEqual(feed.publications().get(slug).article, essay)
})

test('language-specific revisions, comments, deletion and cached replay retain the same slug', () => {
  const source = articleTemplate(essay, undefined, time)
  // A pre-migration English publication without a language tag keeps its address.
  const english = sign({ ...source, tags: source.tags.filter(([k]) => k !== 'lang') })
  const cs = { ...essay, title: 'Co nám říkají ceny?', answer: 'Cena se může zvýšit.' }
  const first = sign(articleTemplate(cs, english, time + 1, english.pubkey, 'cs'))
  assert.equal(tag(first, 'lang'), 'cs')
  assert.equal(tag(first, 'd'), 'cs:' + slug)
  assert.equal(tag(first, 'published_at'), String(time + 1))
  assert.deepEqual(asArticle(first), cs)
  const second = sign(
    articleTemplate({ ...cs, answer: 'Cena může růst.' }, first, time + 1, first.pubkey, 'cs'),
  )
  assert.equal(second.created_at, time + 2)
  assert.equal(tag(second, 'published_at'), String(time + 1))
  const enComment = sign(commentTemplate(slug, 'English', english, time), bob)
  const csComment = sign(commentTemplate(slug, 'Česky', first, time + 1), bob)
  assert.equal(tag(csComment, 'a'), address(first))
  const feed = replay([first, csComment, enComment, english, second])
  assert.equal(feed.publications('cs').get(slug).event.id, second.id)
  assert.equal(current(feed), english.id)
  assert.deepEqual(messages(feed), [csComment.id, enComment.id])
  const saved = replay(feed.snapshot())
  assert.deepEqual(saved.publications('cs'), feed.publications('cs'))
  saved.accept(remove(alice, [['a', address(second)]], time + 3))
  assert.equal(saved.publications('cs').size, 0)
  assert.equal(current(saved), english.id)
  assert.equal(saved.nextPublicationTime(slug, time, first.pubkey), time)
  assert.equal(saved.nextPublicationTime('cs:' + slug, time, first.pubkey), time + 4)
  assert.deepEqual(messages(saved), [enComment.id])
})

test('invalid language tags and identifiers cannot shadow either language', () => {
  const template = articleTemplate(essay, undefined, time)
  const base = template.tags.filter(([k]) => !['d', 'lang'].includes(k))
  const feed = new Feed()
  for (const labels of [
    [
      ['d', slug],
      ['lang', 'cs'],
    ],
    [
      ['d', 'cs:' + slug],
      ['lang', 'en'],
    ],
    [
      ['d', 'cs:' + slug],
      ['lang', 'cs'],
      ['lang', 'cs'],
    ],
    [
      ['d', 'cs:' + slug],
      ['d', ''],
    ],
    [['d', 'cs:cs:' + slug]],
    [['d', 'cs:ecp']],
    [['d', 'fr:' + slug]],
  ]) {
    assert.equal(feed.accept(sign({ ...template, tags: [...base, ...labels] })), undefined)
  }
  assert.equal(feed.snapshot().length, 0)
})

test('NIP-54 and NIP-23 sharing the same identifier keep independent author histories', () => {
  const [wiki] = wikiTemplates(
    [
      {
        id: slug,
        topic: 'Economics',
        note: 'roads',
        en: ['New essay', 'A new reading.'],
        cs: ['Nová esej', 'Nová četba.'],
      },
    ],
    time,
  )
  const definition = sign(wiki)
  const article = post()
  assert.equal(tag(definition, 'd'), slug)
  const feed = replay([article, definition, remove(bob, [['a', address(definition)]])])
  assert.equal(feed.wikiPublications().get(slug).id, definition.id)
  const next = sign({ ...wiki, content: 'A second reading.', created_at: time + 1 })
  assert.equal(feed.accept({ ...next, content: 'Tampered.' }), undefined)
  assert.equal(feed.accept(next), 'articles')
  assert.equal(feed.accept(definition), undefined)
  assert.equal(feed.wikiPublications().get(slug).id, next.id)
  const deleted = remove(alice, [['a', address(next)]])
  feed.accept(deleted)
  assert.equal(feed.wikiPublications().size, 0)
  assert.equal(current(feed), article.id)
  assert.equal(feed.nextPublicationTime(slug, time, article.pubkey), time)
  const reissue = feed.nextPublicationTime(slug, time, article.pubkey, 30818)
  assert.equal(reissue, deleted.created_at + 1)
  const restored = replay([deleted, next, ...feed.snapshot()])
  assert.equal(restored.wikiPublications().size, 0)
  assert.equal(current(restored), article.id)
  restored.accept(sign({ ...wiki, created_at: reissue }))
  assert.equal(restored.wikiPublications().size, 1)
})

test('NIP-01 newer versions win, with the lowest ID breaking ties in either arrival order', () => {
  const first = post()
  const edit = sign(articleTemplate({ ...essay, answer: 'First edit.' }, first, time))
  const other = post({ ...essay, answer: 'Another edit.' }, time + 1)
  assert.equal(edit.created_at, time + 1)
  assert.equal(tag(edit, 'published_at'), String(time))
  const winner = [edit.id, other.id].sort()[0]
  for (const order of [
    [first, edit, other],
    [other, edit, first],
  ]) {
    const feed = replay(order)
    assert.equal(current(feed), winner)
    for (const e of order) assert.equal(feed.accept(e), undefined)
    assert.equal(feed.snapshot().length, 1)
    assert.equal(current(replay(feed.snapshot())), winner)
  }
})

test('only the author can delete a publication by address or ID, including before receipt', () => {
  const e = post()
  const newer = post({ ...essay, answer: 'Reissued.' }, time + 3)
  for (const target of [
    ['a', address(e)],
    ['e', e.id],
  ]) {
    const impostor = remove(bob, [target])
    const own = remove(alice, [target])
    assertSigned(own, alice)
    assert.equal(current(replay([e, impostor])), e.id)
    assert.equal(current(replay([impostor, e])), e.id)
    for (const order of [
      [e, own],
      [own, e],
    ]) {
      const feed = replay(order)
      assert.equal(current(feed), undefined)
      assert.equal(current(replay(feed.snapshot())), undefined)
      feed.accept(newer)
      assert.equal(current(feed), newer.id)
    }
  }
})

test('address requests cover earlier revisions and equal timestamps, ID requests cover one revision', () => {
  const first = post()
  const next = post({ ...essay, answer: 'Second edition.' }, time + 1)
  const byAddress = remove(alice, [['a', address(first)]], time + 1)
  const byId = remove(alice, [['e', first.id]], time + 1)
  assert.equal(current(replay([byAddress, first, next])), undefined)
  assert.equal(current(replay([first, next, byId])), next.id)
  assert.equal(current(replay([first, remove(alice, [['e', next.id]]), next])), undefined)
})

test('kind 1088 comments keep separate authors, deduplicate, and respect author-only deletion', () => {
  const root = post()
  const a = sign(commentTemplate(slug, 'A response.', root, time + 1, 1088), bob)
  const b = sign(commentTemplate(slug, 'A response.', root, time + 1, 1088), carol)
  assertSigned(a, bob)
  assertSigned(b, carol)
  assert.equal(a.kind, 1088)
  assert.equal(tag(a, 'a'), address(root))
  assert.equal(tag(a, 'e'), root.id)
  assert.equal(tag(a, 'p'), root.pubkey)
  const feed = replay([a, b, root, remove(alice, [['e', a.id]])])
  assert.equal(feed.accept(a), undefined)
  assert.deepEqual(messages(feed), [a.id, b.id].sort())
  const deletion = remove(bob, [
    ['e', a.id],
    ['e', b.id],
  ])
  feed.accept(deletion)
  assert.deepEqual(messages(feed), [b.id])
  assert.deepEqual(messages(replay(feed.snapshot())), [b.id])
  assert.deepEqual(messages(replay([deletion, root, b, a])), [b.id])
})

test('address roots survive edits, event roots stay on one version, and unrelated threads stay separate', () => {
  const root = post()
  const other = post({ ...essay, id: 'other-essay' })
  const next = post({ ...essay, answer: 'Revised.' }, time + 1)
  const response = sign(commentTemplate(slug, 'About the essay.', root, time + 2, 1088), bob)
  const exact = sign(
    event(
      1088,
      [
        ['e', root.id, '', 'root'],
        ['r', permalink('other-essay')],
      ],
      'About this version.',
    ),
    bob,
  )
  const separate = sign(
    commentTemplate('other-essay', 'Different essay.', other, time, 1088),
    carol,
  )
  const feed = replay([response, exact, separate, other, root])
  assert.deepEqual(messages(feed), [response.id, exact.id])
  assert.deepEqual(messages(feed, 'other-essay'), [separate.id])
  feed.accept(next)
  assert.deepEqual(messages(feed), [response.id])
  assert.deepEqual(messages(feed, 'other-essay'), [separate.id])
  const namesake = post(essay, time + 2, carol)
  feed.accept(namesake)
  assert.equal(current(feed), namesake.id)
  assert.deepEqual(messages(feed), [])
  feed.accept(remove(carol, [['a', address(namesake)]], time + 3))
  assert.equal(current(feed), next.id)
  assert.deepEqual(messages(feed), [response.id])
})

test('GitHub-only threads match exact article links without a published Nostr root', () => {
  const url = 'https://github.com/AgoraPool/Praxeum/blob/main/content/articles/' + slug + '.md'
  assert.equal(permalink(slug), url)
  const bare = sign(event(1088, [['r', url]], 'About the GitHub version.'), bob)
  const local = sign(
    commentTemplate(slug, '  A second thought.  ', undefined, time + 1, 1088),
    carol,
  )
  assert.equal(local.content, 'A second thought.')
  assert.equal(tag(local, 'r'), url)
  assert.equal(tag(local, 'a'), undefined)
  const feed = replay([bare, local, sign(event(1088, [['r', url + '.bak']], 'Wrong link.'))])
  assert.deepEqual(messages(feed), [local.id, bare.id])
  assert.deepEqual(messages(feed, 'other-essay'), [])
  feed.accept(post())
  assert.deepEqual(messages(feed), [local.id, bare.id])
  for (const text of [' ', 'x'.repeat(2001)]) {
    assert.throws(() => commentTemplate(slug, text))
    assert.equal(feed.accept(sign(event(1088, [['r', url]], text))), undefined)
  }
})

test('an explicit article root wins over an earlier incidental mention', () => {
  const root = post()
  const other = post({ ...essay, id: 'other-essay' })
  const note = sign(
    event(
      1088,
      [
        ['a', address(other), '', 'mention'],
        ['a', address(root), '', 'root'],
      ],
      'About this essay.',
    ),
    bob,
  )
  const feed = replay([root, other, note])
  assert.deepEqual(messages(feed), [note.id])
  assert.deepEqual(messages(feed, 'other-essay'), [])
})

test('reissuing immediately after withdrawal creates a visible newer revision', () => {
  const prior = post()
  const deletion = remove(alice, [['a', address(prior)]], time)
  const feed = replay([prior, deletion])
  const newer = post(essay, feed.nextPublicationTime(slug, time))
  assert.ok(newer.created_at > deletion.created_at)
  feed.accept(newer)
  assert.equal(current(feed), newer.id)
})

test('NIP-23 exports unwrap prose without flattening headings, reject HTML, and keep topic tags', () => {
  const draft = parseBody(
    slug,
    { title: 'Wrapped text', tags: ['markets', 'value', 'markets', 'ancap-brain'] },
    'A lead  \n  on two lines.\n\n## An example\n\nOne\nparagraph.\n\nAnother.',
  )
  const template = articleTemplate(draft)
  assert.equal(
    template.content,
    'A lead on two lines.\n\n## An example\n\nOne paragraph.\n\nAnother.',
  )
  assert.deepEqual(
    template.tags.filter(([k]) => k === 't').map(([, v]) => v),
    ['ancap-brain', 'markets', 'value'],
  )
  assert.throws(() => articleTemplate({ ...essay, answer: '<b>HTML</b>' }), /HTML/)
  assert.throws(() => articleTemplate({ ...essay, title: '<script>no</script>' }), /HTML/)
  assert.equal(draft.answer, 'A lead  \n  on two lines.')
})

test('only a revision at the same author address inherits its original publication time', () => {
  const first = post()
  const namesake = post(essay, time + 3, bob)
  const feed = replay([first, namesake])
  assert.equal(current(feed), namesake.id)
  assert.equal(feed.previousEdition(slug, first.pubkey).id, first.id)
  assert.equal(feed.previousEdition(slug, getPublicKey(carol)), undefined)
  const later = time + 10
  assert.equal(
    tag(articleTemplate(essay, first, later, first.pubkey), 'published_at'),
    String(time),
  )
  assert.equal(
    tag(articleTemplate(essay, first, later, namesake.pubkey), 'published_at'),
    String(later),
  )
  assert.equal(
    tag(articleTemplate({ ...essay, id: 'another' }, first, later), 'published_at'),
    String(later),
  )
  const future = sign(
    event(
      30023,
      [
        ['d', slug],
        ['published_at', String(later)],
      ],
      'Body',
      time,
    ),
  )
  assert.equal(tag(articleTemplate(essay, future, later), 'published_at'), String(time))
  feed.accept(remove(bob, [['a', address(namesake)]], later))
  assert.equal(feed.previousEdition(slug, namesake.pubkey), undefined)
  assert.equal(feed.nextPublicationTime(slug, later, first.pubkey), later)
  assert.equal(feed.nextPublicationTime(slug, later, namesake.pubkey), later + 1)
})

test('NIP-22 writes default to the signed address or web page and coexist with legacy comments', () => {
  const root = post()
  const standard = sign(commentTemplate(slug, '  A reply. ', root, time + 3), bob)
  const legacy = sign(commentTemplate(slug, 'Legacy', root, time + 2, 1088), carol)
  const local = sign(commentTemplate(slug, 'Local', undefined, time + 1), carol)
  assertSigned(standard, bob)
  assert.equal(standard.kind, 1111)
  assert.equal(standard.content, 'A reply.')
  assert.deepEqual(standard.tags, [
    ['A', address(root)],
    ['K', '30023'],
    ['P', root.pubkey],
    ['a', address(root)],
    ['e', root.id, '', root.pubkey],
    ['k', '30023'],
    ['p', root.pubkey],
    ['t', 'ancap-brain'],
  ])
  assert.equal(legacy.kind, 1088)
  assert.equal(local.kind, 1111)
  assertSigned(local, carol)
  assert.deepEqual(local.tags, [
    ['I', permalink(slug)],
    ['K', 'web'],
    ['i', permalink(slug)],
    ['k', 'web'],
    ['t', 'ancap-brain'],
  ])
  assert.throws(() => commentTemplate('different', 'x', root, time, 1111))
  assert.throws(() => commentTemplate(slug, 'x', { ...root, content: 'edited' }, time, 1111))
  assert.throws(() => commentTemplate(slug, 'x'.repeat(2001), root, time, 1111))
  const feed = replay([standard, legacy, local, standard])
  assert.deepEqual(messages(feed), [local.id])
  feed.accept(root)
  assert.deepEqual(messages(feed), [standard.id, legacy.id, local.id])
  feed.accept(post({ ...essay, answer: 'Updated.' }, time + 4))
  assert.deepEqual(messages(feed), [standard.id, legacy.id, local.id])
  const other = post(essay, time + 5, carol)
  feed.accept(other)
  assert.deepEqual(messages(feed), [local.id])
  feed.accept(remove(carol, [['a', address(other)]], time + 6))
  feed.accept(remove(carol, [['e', standard.id]], time + 6))
  assert.deepEqual(messages(replay(feed.snapshot())), [standard.id, legacy.id, local.id])
  feed.accept(remove(bob, [['e', standard.id]], time + 7))
  assert.deepEqual(messages(replay(feed.snapshot())), [legacy.id, local.id])
})

test('NIP-22 accepts external tags and exact revision roots without trusting hints, mentions or links', () => {
  const root = post()
  const remote = 'wss://untrusted.invalid'
  const metadata = [
    ['K', '30023'],
    ['P', root.pubkey, remote],
    ['k', '30023'],
    ['p', getPublicKey(carol)],
    ['p', root.pubkey, remote],
  ]
  const exact = sign(
    event(
      1111,
      [
        ['E', root.id, remote, root.pubkey],
        ['e', root.id, remote, root.pubkey],
        ...metadata,
        ['q', 'unrelated'],
        ['r', permalink('elsewhere')],
      ],
      'This edition.',
      time + 1,
    ),
    bob,
  )
  const article = sign(
    event(
      1111,
      [
        ['A', address(root), remote],
        ['a', address(root), remote],
        ['e', root.id, remote],
        ...metadata,
      ],
      'Article.',
      time + 2,
    ),
    bob,
  )
  const feed = replay([exact, article, root])
  assert.deepEqual(messages(feed), [article.id, exact.id])
  assert.deepEqual(messages(feed, 'elsewhere'), [])
  feed.accept(post(essay, time + 3))
  assert.deepEqual(messages(feed), [article.id])
})

test('NIP-22 rejects unrelated, nested, ambiguous, malformed and forged replies', () => {
  const root = post()
  const feed = replay([root])
  const template = commentTemplate(slug, 'A response', root, time, 1111)
  const tags = template.tags
  const other = post({ ...essay, id: 'other' })
  const omit = (...keys) => tags.filter(([k]) => !keys.includes(k))
  const nested = [
    ['k', '1111'],
    ['e', other.id],
    ['p', getPublicKey(bob)],
  ]
  for (const list of [
    ...['A', 'P', 'K', 'k', 'p'].map((key) => omit(key)),
    omit('a', 'e'),
    [...omit('A'), ['r', permalink(slug)]],
    [...omit('k', 'a', 'e', 'p'), ...nested],
    [...omit('a'), ['a', address(other)]],
    [...omit('P'), ['P', getPublicKey(bob)]],
    [...omit('p'), ['p', getPublicKey(bob)]],
    [...omit('K'), ['K', '1']],
    [...omit('k'), ['k', '1111']],
    [...tags, ['I', 'https://other.invalid']],
    [...tags, ['A', address(other)]],
    [...tags, ['E', other.id]],
    [...omit('e'), ['e', root.id, '', getPublicKey(bob)]],
    [...omit('e'), ['e', 'bad']],
  ]) {
    assert.equal(feed.accept(sign({ ...template, tags: list }, bob)), undefined)
  }
  for (const content of [' ', 'x'.repeat(2001)]) {
    assert.equal(feed.accept(sign({ ...template, content }, bob)), undefined)
  }
  assert.equal(feed.accept({ ...sign(template, bob), content: 'forged' }), undefined)
  assert.deepEqual(messages(feed), [])
})

test('NIP-73 canonical links cover every local edition without fragments or address collisions', () => {
  const { editions } = makeEditions(articles)
  const links = new Set()
  for (const { id } of [...articles, ...editions.values()]) {
    const url = permalink(id)
    assert.equal(
      url,
      editions.has(id)
        ? 'https://agorapool.github.io/Praxeum/?article=' + id
        : 'https://github.com/AgoraPool/Praxeum/blob/main/content/articles/' + id + '.md',
    )
    assert.equal(new URL(url).href, url)
    assert.equal(new URL(url).hash, '')
    assert.ok(!links.has(url))
    links.add(url)
    assert.equal(tag(commentTemplate(id, 'Check'), 'I'), url)
  }
  const id = 'question-ancap'
  const web = sign(commentTemplate(id, 'Web', undefined, time), bob)
  const old = sign(
    event(
      1088,
      [['r', 'https://github.com/AgoraPool/AncapBrain/blob/main/content/articles/' + id + '.md']],
      'Old URL',
      time + 1,
    ),
    bob,
  )
  const legacy = sign(commentTemplate(id, 'Legacy', undefined, time + 2, 1088), bob)
  const feed = replay([web, old, legacy, web])
  assert.deepEqual(messages(feed, id), [legacy.id, old.id, web.id])
  assert.deepEqual(messages(feed, 'question-ancap-extra'), [])
  feed.accept(post({ ...essay, id }, time + 3))
  assert.deepEqual(messages(replay(feed.snapshot()), id), [legacy.id, old.id, web.id])
  feed.accept(remove(bob, [['e', web.id]], time + 4))
  assert.deepEqual(messages(feed, id), [legacy.id, old.id])
})

test('Praxeum URLs keep pre-rename comments without merging other threads', () => {
  for (const id of [slug, 'study-r1']) {
    const current = permalink(id)
    const former = current.replace('/Praxeum/', '/AncapBrain/')
    assert.deepEqual(threadUrls(id), [current, former])
    const reply = (root, parent = root) =>
      sign(
        event(
          1111,
          [
            ['I', root],
            ['K', 'web'],
            ['i', parent],
            ['k', 'web'],
          ],
          'Reply',
        ),
        bob,
      )
    const old = reply(former)
    const legacy = sign(event(1088, [['r', former]], 'Legacy', time + 1), bob)
    const fresh = sign(commentTemplate(id, 'New', undefined, time + 2), carol)
    const feed = replay([old, legacy, fresh, old])
    assert.equal(feed.accept(reply(current, former)), undefined)
    assert.equal(feed.accept(reply(former.replace('/AncapBrain/', '/Another/'))), undefined)
    assert.equal(feed.accept(reply(former + '#extra')), undefined)
    assert.deepEqual(messages(feed, id), [fresh.id, legacy.id, old.id])
    assert.deepEqual(messages(feed, id + '-other'), [])
  }
})

test('NIP-73 accepts external web replies and rejects nested, mixed or ambiguous scopes', () => {
  const link = permalink(slug)
  const feed = new Feed()
  const tags = [
    ['I', link],
    ['K', 'web'],
    ['i', link],
    ['k', 'web'],
  ]
  const announcement = sign(event(1111, [...tags, ['p', getPublicKey(carol)]], 'A mention'), bob)
  assert.equal(feed.accept(announcement), 'comments')
  for (const entries of [
    ...tags.map(([omit]) => tags.filter(([name]) => name !== omit)),
    ...tags.map((tag) => [...tags, tag]),
    ...['I', 'i'].map((name) => tags.map((t) => (t[0] === name ? [name, permalink('other')] : t))),
    ...['K', 'k'].map((name) => tags.map((t) => (t[0] === name ? [name, '1111'] : t))),
    [...tags, ['A', address(post())]],
    [...tags, ['e', announcement.id]],
    [...tags, ['P', getPublicKey(carol)]],
    ...[link + '#section', link + '?extra=1', link + '/other', 'https://unrelated.example/'].map(
      (url) => [
        ['I', url],
        ['K', 'web'],
        ['i', url],
        ['k', 'web'],
        ['r', link],
      ],
    ),
  ])
    assert.equal(feed.accept(sign(event(1111, entries, 'Wrong scope'), bob)), undefined)
  assert.deepEqual(messages(feed), [announcement.id])
})
