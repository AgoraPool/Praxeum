import assert from 'node:assert/strict'
import test from 'node:test'
import { NostrRelay } from '../src/nostr/relay.ts'

// No DNS, sockets, signing or external relay. These are synthetic transport records.
const url = 'wss://relay.invalid/'
const event = (n, kind = 30023, created_at = 10_000 - n) => ({
  id: n.toString(16).padStart(64, '0'),
  kind,
  created_at,
  tags: [],
  content: 'hello',
})

class FakeSocket {
  readyState = 0
  sent = []

  open() {
    this.readyState = 1
    this.onopen()
  }

  send(frame) {
    assert.equal(this.readyState, 1)
    this.sent.push(JSON.parse(frame))
  }

  frame(...items) {
    this.onmessage({ data: JSON.stringify(items) })
  }

  close() {
    this.readyState = 3
    this.onclose?.()
  }

  requests(kind) {
    return this.sent.filter(([op, , filter]) => op === 'REQ' && filter.kinds.includes(kind))
  }
}

function setup(t, open = true) {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const sockets = [],
    events = [],
    statuses = []
  const relay = new NostrRelay(
    url,
    (e) => events.push(e),
    (s) => statuses.push(s),
    (target) => {
      assert.equal(target, url)
      const socket = new FakeSocket()
      sockets.push(socket)
      return socket
    },
  )
  t.after(() => relay.stop())
  relay.start()
  const socket = sockets[0]
  if (open) socket.open()
  return { relay, sockets, socket, events, statuses, clock: t.mock.timers }
}

test('four independent author-agnostic subscriptions stay live after EOSE', (t) => {
  const { relay, socket, statuses, events, sockets, clock } = setup(t)
  relay.start()
  assert.equal(sockets.length, 1)
  assert.equal(socket.sent.length, 4)
  assert.deepEqual(statuses, ['connecting', 'connected'])
  const ids = new Set()
  for (const kind of [30023, 30818, 5, 1088]) {
    const [, id, filter] = socket.requests(kind)[0]
    assert.deepEqual(filter, { kinds: [kind], limit: 100 })
    ids.add(id)
    socket.frame('EOSE', id)
    socket.frame('EOSE', id)
    socket.frame('EVENT', id, event(kind, kind, 42))
  }
  assert.equal(ids.size, 4)
  assert.deepEqual(
    events.map((e) => e.kind),
    [30023, 30818, 5, 1088],
  )
  clock.tick(60_000)
  assert.deepEqual(statuses, ['connecting', 'connected', 'live'])
  socket.frame('AUTH', 'challenge')
  socket.frame('NOTICE', 'visit https://private.invalid/')
  assert.equal(statuses.at(-1), 'notice')
  assert.equal(socket.sent.length, 4)
})

test('drops oversized UTF-8 frames, binary data, malformed and unrelated responses', (t) => {
  const { socket, events, statuses } = setup(t)
  const [, id] = socket.requests(30023)[0]
  for (const data of ['{', 'null', 'true', '[]', '{}', 'x'.repeat(1_048_577), new Uint8Array(2)]) {
    socket.onmessage({ data })
  }
  socket.frame('EVENT', id, { ...event(1), content: '界'.repeat(360_000) })
  socket.frame('EVENT', 'other', event(2))
  socket.frame('EVENT', id, event(3, 5))
  socket.frame('EVENT', id, event(4, 30023, -10))
  socket.frame('EVENT', id, null)
  socket.frame('CLOSED', 'unrelated', 'blocked: no')
  assert.deepEqual(events, [])
  assert.equal(statuses.at(-1), 'connected')
  socket.frame('EVENT', id, event(5))
  socket.frame('CLOSED', id, 'blocked: no')
  socket.frame('EVENT', id, event(6))
  assert.deepEqual(events, [event(5)])
  assert.equal(statuses.at(-1), 'restricted')
})

test('backfill keeps timestamp ties, closes temporary reads and bounds the distinct history', (t) => {
  const { socket, events, statuses } = setup(t)
  for (const [kind, cap] of [
    [30023, 6_000],
    [30818, 2_000],
    [5, 2_000],
    [1088, 2_000],
  ]) {
    const stored = Array.from({ length: cap + 25 }, (_, n) =>
      event(n, kind, 10_000 - Math.floor(n / 3)),
    )
    for (let page = 0; page < socket.requests(kind).length; page++) {
      assert.ok(page < 70, 'backfill failed to terminate')
      const [, id, filter] = socket.requests(kind)[page]
      const batch = stored
        .filter((e) => e.created_at <= (filter.until ?? Infinity))
        .slice(0, filter.limit)
      for (const e of batch) socket.frame('EVENT', id, e)
      socket.frame('EOSE', id)
      const closed = socket.sent.some(([op, key]) => op === 'CLOSE' && key === id)
      assert.equal(closed, page > 0)
    }
    const ids = new Set(events.filter((e) => e.kind === kind).map((e) => e.id))
    assert.deepEqual(ids, new Set(stored.slice(0, cap).map((e) => e.id)))
    const [, live] = socket.requests(kind)[0]
    socket.frame('EVENT', live, event(cap + 1, kind, 10_001))
    assert.equal(events.at(-1).created_at, 10_001)
  }
  assert.equal(statuses.at(-1), 'live')
})

test('a same-second burst cannot cause infinite pagination on capped relays', (t) => {
  const { socket, statuses } = setup(t)
  const [, first] = socket.requests(30023)[0]
  for (let i = 0; i < 100; i++) socket.frame('EVENT', first, event(i, 30023, 42))
  socket.frame('EOSE', first)
  const [, second, filter] = socket.requests(30023)[1]
  assert.equal(filter.until, 42)
  assert.ok(filter.limit > 100)
  for (let i = 0; i < 100; i++) socket.frame('EVENT', second, event(i, 30023, 42))
  socket.frame('EOSE', second)
  assert.equal(socket.requests(30023)[2][2].until, 41)
  assert.equal(statuses.at(-1), 'restricted')
})

test('article-specific comments are opt-in and stop when the reader moves on', (t) => {
  const { socket, relay, events } = setup(t)
  const address = '30023:example:article'
  relay.watchComments(address)
  relay.watchComments(address)
  assert.equal(socket.requests(1088).length, 2)
  const [, id, filter] = socket.requests(1088)[1]
  assert.deepEqual(filter['#a'], [address])
  const reply = { ...event(1, 1088), tags: [['a', address]] }
  socket.frame('EVENT', id, event(2, 1088))
  socket.frame('EVENT', id, reply)
  relay.watchComments(null)
  assert.deepEqual(socket.sent.at(-1), ['CLOSE', id])
  socket.frame('EVENT', id, reply)
  assert.deepEqual(events, [reply])
})

test('publishing waits for a matching boolean OK, never a notice or echo', async (t) => {
  const { socket, relay } = setup(t)
  const a = event(1, 1088)
  const b = event(2, 1088)
  const accepted = relay.publish(a)
  const refused = relay.publish(b)
  await assert.rejects(relay.publish(a), /already awaiting/)
  assert.deepEqual(socket.sent.slice(-2), [
    ['EVENT', a],
    ['EVENT', b],
  ])
  socket.frame('NOTICE', 'received')
  socket.frame('OK', event(3).id, true, '')
  socket.frame('OK', a.id, 'false', '')
  socket.frame('EVENT', socket.requests(1088)[0][1], b)
  socket.frame('OK', b.id, false, 'blocked: private message')
  await assert.rejects(refused, { message: 'Relay rejected this event (blocked).' })
  socket.frame('OK', a.id, true, '')
  await accepted
  socket.frame('OK', a.id, false, 'too late')
})

test('publishing rejects offline, oversized and unconfirmed writes', async (t) => {
  const { relay, clock, socket } = setup(t, false)
  await assert.rejects(relay.publish(event(1)), /not connected/)
  socket.open()
  await assert.rejects(relay.publish({ ...event(1), content: '界'.repeat(360_000) }), /limit/)
  const pending = relay.publish(event(1))
  clock.tick(13_000)
  await assert.rejects(pending, /timed out/)
  assert.equal(socket.sent.filter(([op]) => op === 'EVENT').length, 1)
})

test('disconnect rejects in-flight writes, restarts reads and ignores stale callbacks', async (t) => {
  const { relay, clock, sockets, socket, statuses, events } = setup(t)
  const stale = socket.onmessage
  const pending = relay.publish(event(1))
  socket.onerror()
  await assert.rejects(pending, /disconnected/)
  assert.equal(statuses.at(-1), 'reconnecting')
  clock.tick(999)
  assert.equal(sockets.length, 1)
  clock.tick(501)
  const fresh = sockets[1]
  fresh.open()
  assert.deepEqual(
    fresh.sent.map(([op]) => op),
    ['REQ', 'REQ', 'REQ', 'REQ'],
  )
  const [, id] = fresh.requests(30023)[0]
  stale({ data: JSON.stringify(['EVENT', id, event(1)]) })
  assert.equal(events.length, 0)
  const another = relay.publish(event(1))
  relay.stop()
  relay.stop()
  await assert.rejects(another, /disconnected/)
  clock.tick(60_000)
  assert.equal(sockets.length, 2)
  assert.equal(statuses.at(-1), 'stopped')
})

test('connect timeouts back off, stop cancels reconnect and restart is explicit', (t) => {
  const { relay, sockets, clock, statuses } = setup(t, false)
  clock.tick(12_000)
  assert.equal(sockets[0].readyState, 3)
  clock.tick(1_500)
  sockets[1].close()
  clock.tick(1_999)
  assert.equal(sockets.length, 2)
  relay.stop()
  clock.tick(60_000)
  assert.equal(sockets.length, 2)
  relay.start()
  sockets[2].open()
  clock.tick(20_001)
  assert.equal(statuses.at(-1), 'restricted')
})

test('canceling an optional comment read does not block the base feeds', (t) => {
  const { relay, socket, statuses } = setup(t)
  relay.watchComments('30023:example:article')
  for (const kind of [30023, 30818, 5, 1088]) socket.frame('EOSE', socket.requests(kind)[0][1])
  assert.equal(statuses.at(-1), 'connected')
  relay.watchComments(null)
  assert.equal(statuses.at(-1), 'live')
})

test('a relay without EOSE can still deliver live events after timeout', (t) => {
  const { clock, socket, statuses, events } = setup(t)
  clock.tick(20_001)
  assert.equal(statuses.at(-1), 'restricted')
  socket.frame('EVENT', socket.requests(5)[0][1], event(1, 5))
  assert.deepEqual(events, [event(1, 5)])
})

test('a send exception releases every pending write and schedules a single retry', async (t) => {
  const { relay, socket, statuses, clock, sockets } = setup(t)
  const pending = relay.publish(event(1))
  socket.send = () => {
    throw new Error('test send error')
  }
  const failed = relay.publish(event(2))
  await Promise.all([
    assert.rejects(pending, /disconnected/),
    assert.rejects(failed, /disconnected/),
  ])
  assert.equal(statuses.at(-1), 'reconnecting')
  clock.tick(1_501)
  assert.equal(sockets.length, 2)
})

test('NIP-22 reads are scoped to signed articles, reconnect, and cannot block legacy threads', async (t) => {
  const { relay, sockets, socket, events, statuses, clock } = setup(t)
  assert.equal(socket.requests(1111).length, 0)
  const addr = '30023:' + 'b'.repeat(64) + ':essay'
  const revision = 'a'.repeat(64)
  relay.watchComments(addr, revision)
  relay.watchComments(addr, revision)
  const first = socket.requests(1111)
  assert.deepEqual(
    first.map(([, , filter]) => filter),
    [
      { kinds: [1111], limit: 100, '#A': [addr] },
      { kinds: [1111], limit: 100, '#E': [revision] },
    ],
  )
  const [[, byAddress], [, byId]] = first
  const comment = { ...event(1, 1111), tags: [['A', addr, 'wss://other.invalid']] }
  const exact = { ...event(2, 1111), tags: [['E', revision]] }
  const old = { ...event(3, 1088), tags: [['a', addr]] }
  socket.frame('EVENT', byAddress, exact)
  socket.frame('EVENT', byId, comment)
  socket.frame('EVENT', byAddress, comment)
  socket.frame('EVENT', byId, exact)
  socket.frame('CLOSED', byAddress, 'restricted: no')
  socket.frame('EVENT', byAddress, comment)
  socket.frame('EVENT', socket.requests(1088)[1][1], old)
  assert.deepEqual(events, [comment, exact, old])
  assert.equal(statuses.at(-1), 'restricted')
  const refused = relay.publish(comment)
  socket.frame('OK', comment.id, false, 'restricted: no')
  await assert.rejects(refused, /restricted/)
  assert.deepEqual(
    socket.sent.filter(([op]) => op === 'EVENT'),
    [['EVENT', comment]],
  )
  assert.equal(sockets.length, 1)
  socket.close()
  clock.tick(1501)
  const next = sockets[1]
  next.open()
  assert.deepEqual(
    next.requests(1111).map(([, , f]) => f),
    first.map(([, , f]) => f),
  )
  relay.watchComments(addr, event(5).id)
  assert.equal(next.requests(1111).at(-1)[2]['#E'][0], event(5).id)
  relay.watchComments(null)
  for (const [, id] of next.requests(1111)) {
    assert.ok(next.sent.some(([op, key]) => op === 'CLOSE' && key === id))
    next.frame('EVENT', id, comment)
  }
  assert.deepEqual(events, [comment, exact, old])
  assert.equal(next.sent.filter(([op]) => op === 'EVENT').length, 0)
})

test('one scoped filter reads current and former web identifiers on the same thread', (t) => {
  const { relay, socket, events } = setup(t)
  const web = 'https://agorapool.github.io/Praxeum/?article=study-r1'
  const former = 'https://agorapool.github.io/AncapBrain/?article=study-r1'
  relay.watchComments(null, undefined, web, former)
  relay.watchComments(null, undefined, web, former)
  assert.equal(socket.requests(1111).length, 1)
  const [[, id, filter]] = socket.requests(1111)
  assert.deepEqual(filter['#I'], [web, former])
  const reply = { ...event(1, 1111), tags: [['I', former]] }
  const recent = { ...event(2, 1111), tags: [['I', web]] }
  socket.frame('EVENT', id, { ...event(3, 1111), tags: [['I', former + '2']] })
  socket.frame('EVENT', id, reply)
  socket.frame('EVENT', id, recent)
  assert.deepEqual(events, [reply, recent])
  relay.watchComments(null, undefined, web)
  assert.ok(socket.sent.some(([op, key]) => op === 'CLOSE' && key === id))
})

test('a web root subscription remains active through signing, revisions and withdrawal', (t) => {
  const { relay, socket, events } = setup(t)
  const web = 'https://agorapool.github.io/Praxeum/?article=study-r1'
  relay.watchComments(null, undefined, web)
  const [[, id, filter]] = socket.requests(1111)
  assert.deepEqual(filter, { kinds: [1111], limit: 100, '#I': [web] })
  const reply = { ...event(1, 1111), tags: [['I', web]] }
  socket.frame('EVENT', id, { ...reply, tags: [['i', web]] })
  socket.frame('EVENT', id, { ...reply, tags: [['I', web + '-other']] })
  const address = '30023:' + event(1).id + ':study-r1'
  relay.watchComments(address, event(2).id, web)
  assert.equal(socket.requests(1111).length, 3)
  relay.watchComments(address, event(3).id, web)
  assert.equal(socket.requests(1111).length, 4)
  relay.watchComments(null, undefined, web)
  assert.equal(
    socket.sent.some(([op, key]) => op === 'CLOSE' && key === id),
    false,
  )
  socket.frame('EVENT', id, reply)
  relay.watchComments(null, undefined, web + '2')
  assert.ok(socket.sent.some(([op, key]) => op === 'CLOSE' && key === id))
  socket.frame('EVENT', id, reply)
  assert.deepEqual(events, [reply])
  relay.watchComments(null)
  assert.equal(socket.sent.filter(([op]) => op === 'EVENT').length, 0)
})

test('multiple signed edition threads are read together in both languages', (t) => {
  const { relay, socket } = setup(t)
  const base = '30023:' + 'b'.repeat(64) + ':'
  const addresses = [base + 'roads', base + 'cs:roads']
  const ids = ['a'.repeat(64), 'c'.repeat(64)]
  relay.watchComments(addresses, ids)
  const [[, , byAddress], [, , byId]] = socket.requests(1111)
  assert.deepEqual(byAddress['#A'], addresses)
  assert.deepEqual(byId['#E'], ids)
  assert.deepEqual(socket.requests(1088)[1][2]['#a'], addresses)
  relay.watchComments([], [])
  assert.equal(socket.sent.filter(([op]) => op === 'CLOSE').length, 3)
})

test('simultaneous English and Czech articles fit in backfill on a relay honoring limits', (t) => {
  const { socket, events, statuses } = setup(t)
  for (const kind of [30818, 5, 1088]) socket.frame('EOSE', socket.requests(kind)[0][1])
  const stored = Array.from({ length: 4490 }, (_, i) => event(i, 30023, 42))
  for (let page = 0; page < socket.requests(30023).length; page++) {
    assert.ok(page < 10, 'the same timestamp must not cost a new request per 100 articles')
    const [, id, filter] = socket.requests(30023)[page]
    for (const row of stored
      .filter((e) => e.created_at <= (filter.until ?? Infinity))
      .slice(0, filter.limit)) {
      socket.frame('EVENT', id, row)
    }
    socket.frame('EOSE', id)
  }
  assert.equal(new Set(events.map((e) => e.id)).size, stored.length)
  assert.equal(statuses.at(-1), 'live')
})
