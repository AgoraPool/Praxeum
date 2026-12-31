import type { Event as NostrEvent } from 'nostr-tools'

const MAX_BYTES = 1024 * 1024
const PAGE = 100
const OPEN_MS = 12_000
const READ_MS = 20_000
const ACK_MS = 12_000
const encoder = new TextEncoder()
type Timer = ReturnType<typeof setTimeout>

interface Stream {
  kind: number
  address?: string
  cap: number
  pages: number
  seen: Set<string>
}

interface Subscription {
  stream: Stream
  until?: number
  limit: number
  timer?: Timer
  count: number
  oldest: number
  atOldest: number
}

interface Pending {
  timer: Timer
  resolve: () => void
  reject: (error: Error) => void
}

function fits(text: string) {
  // At most three UTF-8 bytes per UTF-16 code unit.
  return (
    text.length <= MAX_BYTES &&
    (text.length <= MAX_BYTES / 3 || encoder.encode(text).length <= MAX_BYTES)
  )
}

function refusal(message: unknown) {
  // Surface only protocol reasons. Relay prose may contain links or private data.
  const reason =
    typeof message === 'string' &&
    /^(blocked|invalid|duplicate|pow|rate-limited|restricted|auth-required|error):/.exec(message)
  return new Error(
    reason ? `Relay rejected this event (${reason[1]}).` : 'Relay rejected this event.',
  )
}

/** One relay, no discovery, automatic authentication or write retries.
 * The caller must validate and verify every event before using it.
 */
export class NostrRelay {
  private readonly url: string
  private readonly onEvent: (raw: unknown) => void
  private readonly onStatus: (status: string) => void
  private readonly connect: (url: string) => WebSocket
  private socket?: WebSocket
  private active = false
  private attempt = 0
  private retry?: Timer
  private opening?: Timer
  private nextId = 0
  private address?: string
  private restricted = false
  private readonly subscriptions = new Map<string, Subscription>()
  private readonly writes = new Map<string, Pending>()

  constructor(
    url: string,
    onEvent: (raw: unknown) => void,
    onStatus: (status: string) => void,
    connect: (url: string) => WebSocket = (url) => new WebSocket(url),
  ) {
    this.url = url
    this.onEvent = onEvent
    this.onStatus = onStatus
    this.connect = connect
  }

  start() {
    if (this.active) return
    this.active = true
    this.attempt = 0
    this.open()
  }

  stop() {
    if (!this.active) return
    this.active = false
    clearTimeout(this.retry)
    this.disconnect()
    this.onStatus('stopped')
  }

  /** Opt-in only. This sends the requested article address to the configured relay. */
  watchComments(address: string | null) {
    const next = address || undefined
    if (this.address === next) return
    this.address = next
    if (this.socket?.readyState !== 1) return
    for (const [id, sub] of this.subscriptions) {
      if (sub.stream.address) this.closeSubscription(id)
    }
    if (next) this.subscribe(1088, 2_000, next)
    else this.checkReady()
  }

  async publish(event: NostrEvent): Promise<void> {
    const socket = this.socket
    if (socket?.readyState !== 1) throw new Error('Relay is not connected.')
    const { id } = event
    if (this.writes.has(id)) throw new Error('This event is already awaiting confirmation.')
    if (this.writes.size >= 16) throw new Error('Too many events awaiting confirmation.')
    const frame = JSON.stringify(['EVENT', event])
    if (!fits(frame)) throw new Error('Event exceeds the 1 MiB relay frame limit.')
    return new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.writes.delete(id)
        reject(new Error('Relay confirmation timed out. Delivery is unknown.'))
      }, ACK_MS)
      this.writes.set(id, { timer, resolve, reject })
      try {
        socket.send(frame)
      } catch {
        this.disconnect()
      }
    })
  }

  private open() {
    if (!this.active) return
    this.onStatus('connecting')
    if (!this.active) return
    let socket: WebSocket
    try {
      socket = this.connect(this.url)
    } catch {
      this.disconnect()
      return
    }
    this.socket = socket
    this.opening = setTimeout(() => this.disconnect(), OPEN_MS)
    socket.onopen = () => {
      if (this.socket !== socket) return
      clearTimeout(this.opening)
      this.restricted = false
      this.subscribe(30023, 500)
      this.subscribe(5, 2_000)
      this.subscribe(1088, 2_000)
      if (this.address) this.subscribe(1088, 2_000, this.address)
      if (this.socket === socket) this.onStatus('connected')
    }
    socket.onerror = socket.onclose = () => {
      if (this.socket === socket) this.disconnect()
    }
    socket.onmessage = ({ data }) => {
      if (this.socket === socket) this.receive(data)
    }
  }

  private disconnect() {
    clearTimeout(this.opening)
    const socket = this.socket
    this.socket = undefined
    if (socket) {
      socket.onopen = socket.onclose = socket.onmessage = socket.onerror = null
      socket.close()
    }
    for (const sub of this.subscriptions.values()) clearTimeout(sub.timer)
    this.subscriptions.clear()
    for (const pending of this.writes.values()) {
      clearTimeout(pending.timer)
      pending.reject(new Error('Relay disconnected before confirmation. Delivery is unknown.'))
    }
    this.writes.clear()
    if (this.active) {
      const delay = Math.min(30_000, 1000 * 2 ** this.attempt++) + Math.random() * 500
      this.retry = setTimeout(() => this.open(), delay)
      this.onStatus('reconnecting')
    }
  }

  private send(request: unknown[]) {
    if (this.socket?.readyState !== 1) return
    try {
      this.socket.send(JSON.stringify(request))
    } catch {
      this.disconnect()
    }
  }

  private subscribe(kind: number, cap: number, address?: string) {
    this.request({ kind, cap, address, pages: 0, seen: new Set() })
  }

  private request(stream: Stream, until?: number, overlap = 0) {
    if (this.socket?.readyState !== 1) return
    const id = 'read-' + ++this.nextId
    const limit = Math.min(PAGE, stream.cap - stream.seen.size) + overlap
    const filter = {
      kinds: [stream.kind],
      limit,
      until,
      ...(stream.address ? { '#a': [stream.address] } : {}),
    }
    stream.pages++
    const timer = setTimeout(() => {
      const sub = this.subscriptions.get(id)
      if (!sub) return
      // Some relays stream live data but never signal end of stored events.
      // Stop waiting for the history without shutting off future updates.
      sub.timer = undefined
      stream.seen.clear()
      if (until !== undefined) this.closeSubscription(id)
      if (this.socket) this.markRestricted()
    }, READ_MS)
    this.subscriptions.set(id, {
      stream,
      until,
      limit,
      timer,
      count: 0,
      oldest: Infinity,
      atOldest: 0,
    })
    this.send(['REQ', id, filter])
  }

  private closeSubscription(id: string) {
    clearTimeout(this.subscriptions.get(id)?.timer)
    this.subscriptions.delete(id)
    this.send(['CLOSE', id])
  }

  private markRestricted() {
    this.restricted = true
    this.onStatus('restricted')
  }

  private receive(data: unknown) {
    if (typeof data !== 'string' || !fits(data)) return
    let frame: unknown
    try {
      frame = JSON.parse(data)
    } catch {
      return
    }
    if (!Array.isArray(frame)) return
    const [type, id, value, detail] = frame
    if (typeof id !== 'string') return
    if (type === 'NOTICE') {
      this.onStatus('notice')
      return
    }
    if (type === 'OK' && typeof value === 'boolean') {
      const pending = this.writes.get(id)
      if (!pending) return
      clearTimeout(pending.timer)
      this.writes.delete(id)
      if (value) pending.resolve()
      else pending.reject(refusal(detail))
      return
    }
    const sub = this.subscriptions.get(id)
    if (!sub) return
    if (type === 'CLOSED') {
      clearTimeout(sub.timer)
      this.subscriptions.delete(id)
      this.markRestricted()
    } else if (type === 'EOSE' && sub.timer !== undefined) {
      this.endPage(id, sub)
    } else if (type === 'EVENT' && value && value.kind === sub.stream.kind) {
      const { created_at: time, id: eventId } = value
      if (
        typeof eventId !== 'string' ||
        eventId.length !== 64 ||
        !Number.isSafeInteger(time) ||
        time < 0
      )
        return
      if (sub.until !== undefined && time > sub.until) return
      if (
        sub.stream.address &&
        (!Array.isArray(value.tags) ||
          !value.tags.some(
            (tag: unknown) => Array.isArray(tag) && tag[0] === 'a' && tag[1] === sub.stream.address,
          ))
      )
        return
      if (sub.timer !== undefined) {
        if (sub.count >= sub.limit) return
        if (sub.stream.seen.size >= sub.stream.cap && !sub.stream.seen.has(eventId)) return
        sub.count++
        if (time < sub.oldest) {
          sub.oldest = time
          sub.atOldest = 0
        }
        if (time === sub.oldest) sub.atOldest++
        // IDs bound history work only. Never let an unverified ID suppress a later valid event.
        sub.stream.seen.add(eventId)
      }
      this.onEvent(value)
    }
  }

  private endPage(id: string, sub: Subscription) {
    clearTimeout(sub.timer)
    sub.timer = undefined
    const { stream, oldest, atOldest, count, limit, until } = sub
    // The first request stays subscribed to new events while older pages are fetched.
    if (until !== undefined) this.closeSubscription(id)
    if (!this.socket) return
    if (count >= Math.min(limit, PAGE) && oldest > 0 && stream.seen.size < stream.cap) {
      // NIP-01 timestamps are in seconds. Include the boundary again with room
      // for ties, unless the relay keeps enforcing a smaller fixed limit.
      if (stream.pages >= 50) this.markRestricted()
      else if (oldest === until && count < limit) {
        this.markRestricted()
        this.request(stream, oldest - 1)
      } else this.request(stream, oldest, atOldest)
    } else {
      stream.seen.clear()
    }
    this.checkReady()
  }

  private checkReady() {
    if (
      !this.socket ||
      this.restricted ||
      [...this.subscriptions.values()].some((s) => s.timer !== undefined)
    )
      return
    this.attempt = 0
    this.onStatus('live')
  }
}
