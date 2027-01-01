import type { Event, EventTemplate } from 'nostr-tools/pure'
import { naddrEncode } from 'nostr-tools/nip19'
import type { Article } from '../library/types'
import config from '../../nostr.json'
import {
  Feed,
  address,
  articleTemplate,
  checked,
  commentTemplate,
  threadUrls,
  seconds,
  tag,
  validSlug,
  DELETE,
  ARTICLE,
  COMMENT,
  LEGACY_COMMENT,
} from './events'
import { NostrRelay } from './relay'

interface Signer {
  getPublicKey(): Promise<string>
  signEvent(event: EventTemplate): Promise<Event>
}
export const endpoint = config.relay
const commentKind =
  'commentKind' in config && config.commentKind === LEGACY_COMMENT ? LEGACY_COMMENT : COMMENT
if (new URL(endpoint).protocol !== 'wss:') throw new Error('Use a secure Nostr relay URL.')
const cacheKey = 'ancap-brain.events.v1:' + endpoint
const feed = new Feed()
const signing = new Set<string>()
export const publications = () => feed.publications()
export const publication = (slug: string) => publications().get(slug)
export const listComments = (slug: string) => feed.comments(slug)
export const naddr = (event: Event) =>
  naddrEncode({
    pubkey: event.pubkey,
    kind: event.kind,
    identifier: tag(event, 'd')!,
    relays: [endpoint],
  })
const statuses: Record<string, string> = {
  connecting: 'Connecting to Nostr',
  live: 'Nostr connected',
  connected: 'Syncing Nostr',
  restricted: 'Partial relay access',
  notice: 'Relay notice',
  reconnecting: 'Relay offline · Retrying',
  stopped: 'Offline',
}
let status = 'connecting'
let timer = 0,
  saveTimer = 0,
  articlesChanged = false
export function updateStatus() {
  document.querySelectorAll<HTMLElement>('[data-nostr-status]').forEach((el) => {
    el.dataset.nostrStatus = status
    el.textContent = statuses[status] ?? 'Checking relay'
    el.title = endpoint
  })
}
function save() {
  clearTimeout(saveTimer)
  try {
    let remaining = 2_000_000
    const entries: string[] = []
    for (const e of feed.snapshot()) {
      const row = JSON.stringify(e)
      if (row.length + 1 > remaining) break
      entries.push(row)
      remaining -= row.length + 1
    }
    localStorage.setItem(cacheKey, '[' + entries.join(',') + ']')
  } catch {
    /* Private browsing and small storage quotas do not prevent reading. */
  }
}
function ingest(raw: unknown) {
  if (
    typeof raw === 'object' &&
    raw !== null &&
    'id' in raw &&
    typeof raw.id === 'string' &&
    signing.has(raw.id)
  )
    return
  const change = feed.accept(raw)
  if (!change) return
  articlesChanged ||= change === 'articles'
  if (!timer)
    timer = window.setTimeout(() => {
      timer = 0
      const detail = articlesChanged
      articlesChanged = false
      window.dispatchEvent(new CustomEvent('nostr-content', { detail }))
    }, 80)
  clearTimeout(saveTimer)
  saveTimer = window.setTimeout(save, 400)
}
const relay = new NostrRelay(endpoint, ingest, (s) => {
  status = s
  updateStatus()
})
export function startPlatform() {
  try {
    const raw = localStorage.getItem(cacheKey)
    if (raw && raw.length <= 2_000_002) {
      const events: unknown = JSON.parse(raw)
      if (Array.isArray(events)) for (const event of events) feed.accept(event)
    }
  } catch {
    /* A broken cache is discarded. Every cached signature is rechecked. */
  }
  relay.start()
  window.addEventListener('pagehide', () => {
    save()
    relay.stop()
  })
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) relay.start()
  })
  window.addEventListener('online', () => {
    if (status === 'reconnecting') {
      relay.stop()
      relay.start()
    }
  })
}
export function watchThread(slug?: string) {
  if (!slug || !validSlug(slug)) return relay.watchComments(null)
  const root = publication(slug)?.event
  relay.watchComments(root ? address(root) : null, root?.id, ...threadUrls(slug))
}
async function send(
  request: EventTemplate | ((pubkey: string) => EventTemplate),
  owner?: string,
  guard?: () => boolean,
) {
  const ext = (window as Window & { nostr?: Signer }).nostr
  if (!ext?.getPublicKey || !ext.signEvent)
    throw new Error(
      'A NIP-07 Nostr signer is required. Install or enable a browser extension and try again.',
    )
  if (['reconnecting', 'stopped', 'connecting'].includes(status))
    throw new Error('Relay unavailable. Wait for a connection before signing.')
  let signed: unknown
  let pubkey: string
  try {
    pubkey = await ext.getPublicKey()
  } catch {
    throw new Error('Could not access your Nostr public key. Check your signer permissions.')
  }
  if (owner && pubkey !== owner)
    throw new Error('Only the original author can request this deletion.')
  const template = typeof request === 'function' ? request(pubkey) : request
  try {
    signed = await ext.signEvent(structuredClone(template))
  } catch {
    throw new Error('Signing was canceled or refused. Nothing was sent.')
  }
  const event = checked(signed)
  if (
    !event ||
    event.pubkey !== pubkey ||
    event.kind !== template.kind ||
    event.created_at !== template.created_at ||
    event.content !== template.content ||
    JSON.stringify(event.tags) !== JSON.stringify(template.tags)
  ) {
    throw new Error('Your signer returned an invalid or altered event. Nothing was sent.')
  }
  if (guard && !guard())
    throw new Error('The article changed. Reload the latest revision before publishing.')
  if (signing.has(event.id)) throw new Error('This event is already being sent.')
  signing.add(event.id)
  try {
    await relay.publish(event)
  } finally {
    signing.delete(event.id)
  }
  ingest(event)
  save()
  return event
}
export async function postComment(slug: string, content: string): Promise<void> {
  const root = publication(slug)?.event
  await send(commentTemplate(slug, content, root, seconds(), commentKind), undefined, () =>
    commentKind === COMMENT
      ? publication(slug)?.event.id === root?.id
      : publication(slug)?.event.pubkey === root?.pubkey,
  )
}
export async function publishArticle(article: Article, base?: string) {
  const previous = publication(article.id)?.event
  if (previous?.id !== base)
    throw new Error('This slug has a newer published article. Load it first or choose a new slug.')
  return send(
    (pubkey) => {
      const now = feed.nextPublicationTime(article.id, seconds(), pubkey)
      const template = articleTemplate(
        article,
        feed.previousEdition(article.id, pubkey),
        now,
        pubkey,
      )
      if (
        template.content.length > 128000 ||
        template.tags.length > 512 ||
        JSON.stringify(template).length > 250000
      )
        throw new Error('Article is too large to publish.')
      return template
    },
    undefined,
    () => publication(article.id)?.event.id === base,
  )
}
export async function withdraw(event: Event) {
  await send(
    {
      kind: DELETE,
      created_at: Math.max(seconds(), event.created_at),
      content: '',
      tags: [
        ['a', address(event)],
        ['e', event.id],
        ['k', String(ARTICLE)],
      ],
    },
    event.pubkey,
  )
}
