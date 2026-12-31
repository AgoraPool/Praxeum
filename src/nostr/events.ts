import { caseIds } from '../simulators/caseIndex.ts'
import { compareEvents, validateEvent, verifyEvent } from 'nostr-tools/pure'
import type { Event, EventTemplate } from 'nostr-tools/pure'
import { articleBody, brainFields, isArticleId, parseBody, parseBrain } from './article.ts'
import type { Article } from '../library/types.ts'

export const ARTICLE = 30023
export const COMMENT = 1088
export const DELETE = 5
export const SITE = 'ancap-brain'
const reserved = new Set([
  'ecp',
  'cycle',
  'road-funding',
  'rental-access',
  'uncertain-choice',
  'exit-ledger',
  ...caseIds,
  'menger',
  'bohm-bawerk',
  'mises',
  'hayek',
  'rothbard',
])
export function validSlug(s: string) {
  return isArticleId(s) && !reserved.has(s)
}
export const seconds = () => Math.floor(Date.now() / 1000)
export const tag = (event: Event, name: string) => event.tags.find((t) => t[0] === name)?.[1]
const values = (event: Event, name: string) =>
  event.tags.filter((t) => t[0] === name && t[1]).map((t) => t[1])
export const address = (event: Event) => ARTICLE + ':' + event.pubkey + ':' + tag(event, 'd')
const REPO_PREFIX = 'https://github.com/AgoraPool/AncapBrain/blob/main/content/articles/'
export const permalink = (slug: string) => REPO_PREFIX + slug + '.md'
export type Publication = { event: Event; article: Article }

// Always verify a fresh wire object. Neither an extension's object nor a cached
// event may supply a previously computed verification flag to nostr-tools.
export function checked(raw: unknown): Event | undefined {
  try {
    if (!validateEvent(raw)) return
    const { id, sig, pubkey, kind, created_at, tags, content } = raw as Event
    if (
      ![COMMENT, ARTICLE, DELETE].includes(kind) ||
      !Number.isSafeInteger(created_at) ||
      created_at < 0 ||
      created_at > seconds() + 600 ||
      typeof id !== 'string' ||
      !/^[0-9a-f]{64}$/.test(id) ||
      typeof sig !== 'string' ||
      !/^[0-9a-f]{128}$/.test(sig) ||
      tags.length > 512 ||
      tags.some((t) => !t.length || t.length > 16 || t.some((s) => typeof s !== 'string')) ||
      content.length > (kind === COMMENT ? 8000 : 128000)
    )
      return
    const event = { id, sig, pubkey, kind, created_at, tags: tags.map((t) => t.slice()), content }
    if (JSON.stringify(event).length > 260000 || !verifyEvent(event)) return
    return event
  } catch {
    return
  }
}

export function asArticle(event: Event): Article | undefined {
  const id = tag(event, 'd')
  if (
    event.kind !== ARTICLE ||
    !id ||
    !validSlug(id) ||
    values(event, 'd').length !== 1 ||
    !values(event, 't').includes(SITE)
  )
    return
  const sources = event.tags
    .filter((t) => t[0] === 'source')
    .map(([, url, title, author, year, note]) => ({ url, title, author, year, note }))
  const notes = values(event, 'question')
  const questions = event.tags.filter(([key]) => key === 'brain')
  if (questions.length > 1 || (questions.length && questions[0].length !== 6)) return
  const [, title, claim, objection, reply, limit] = questions[0] ?? []
  return parseBody(
    id,
    {
      title: tag(event, 'title') || '',
      summary: tag(event, 'summary') || undefined,
      topic: tag(event, 'topic') || 'Economics',
      level: tag(event, 'level') || 'Beginner',
      kind: tag(event, 'format') || 'Explainer',
      tags: values(event, 't').filter((s) => s !== SITE),
      related: values(event, 'related'),
      sources,
      ...(notes.length ? { notes } : {}),
      ...(questions.length ? { brain: { title, claim, objection, reply, limit } } : {}),
    },
    event.content,
  )
}

export function articleTemplate(a: Article, previous?: Event, now = seconds()): EventTemplate {
  if (!validSlug(a.id)) throw new Error('Choose a unique article slug, such as private-roads.')
  const published = previous && tag(previous, 'published_at')
  const brain = a.brain === undefined ? undefined : parseBrain(a.brain, a.notes)
  return {
    kind: ARTICLE,
    created_at: Math.max(now, (previous?.created_at ?? 0) + 1),
    content: articleBody(a),
    tags: [
      ['d', a.id],
      ['title', a.title],
      ['summary', a.summary],
      ['published_at', published || String(now)],
      ['t', SITE],
      ['topic', a.topic],
      ['level', a.level],
      ['format', a.kind],
      ...a.tags.filter((t) => t !== SITE).map((t) => ['t', t]),
      ...a.related.map((r) => ['related', r]),
      ...(a.notes ?? []).map((n) => ['question', n]),
      ...(brain ? [['brain', ...brainFields.map((field) => brain[field])]] : []),
      ...a.sources.map((s) => ['source', s.url, s.title, s.author, s.year, s.note]),
    ],
  }
}

export function commentTemplate(
  slug: string,
  text: string,
  root?: Event,
  now = seconds(),
): EventTemplate {
  const content = text.trim()
  if (!content || Array.from(content).length > 2000 || !validSlug(slug))
    throw new Error('Write a comment of up to 2,000 characters.')
  return {
    kind: COMMENT,
    created_at: now,
    content,
    tags: [
      ...(root
        ? [
            ['a', address(root), '', 'root'],
            ['e', root.id, '', 'root', root.pubkey],
            ['p', root.pubkey],
          ]
        : []),
      ['r', permalink(slug)],
      ['t', SITE],
    ],
  }
}

const addressKey = (key: string) => /^30023:[0-9a-f]{64}:[a-z0-9-]{1,80}$/.test(key)
export type Change = 'articles' | 'comments'
export class Feed {
  private latest = new Map<string, Publication>()
  private messages = new Map<string, Event>()
  private removals = new Map<string, Event>()
  private deleted(e: Event) {
    return (
      this.removals.has(e.pubkey + '/' + e.id) ||
      (e.kind === ARTICLE && (this.removals.get(address(e))?.created_at ?? -1) >= e.created_at)
    )
  }
  accept(raw: unknown): Change | undefined {
    const event = checked(raw)
    if (!event) return
    if (event.kind === ARTICLE) {
      const key = address(event)
      const prev = this.latest.get(key)
      // NIP-01 replaceable events use the lowest event id for equal timestamps.
      if (prev && compareEvents(prev.event, event) <= 0) return
      try {
        const article = asArticle(event)
        if (!article) return
        this.latest.set(key, { event, article })
        return 'articles'
      } catch {
        return
      }
    }
    if (event.kind === COMMENT) {
      if (
        this.messages.has(event.id) ||
        this.deleted(event) ||
        !event.content.trim() ||
        Array.from(event.content).length > 2000
      )
        return
      if (
        !event.tags.some(
          ([k, v]) =>
            v &&
            ((k === 'a' && addressKey(v)) ||
              (k === 'e' && /^[a-f0-9]{64}$/.test(v)) ||
              (k === 'r' && v.startsWith(REPO_PREFIX))),
        )
      )
        return
      this.messages.set(event.id, event)
      if (this.messages.size > 4000)
        this.messages.delete([...this.messages.values()].sort(compareEvents).at(-1)!.id)
      return 'comments'
    }
    let changed = false
    const keys = [
      ...values(event, 'a').filter(
        (a) => addressKey(a) && a.startsWith('30023:' + event.pubkey + ':'),
      ),
      ...values(event, 'e')
        .filter((id) => /^[0-9a-f]{64}$/.test(id))
        .map((id) => event.pubkey + '/' + id),
    ]
    for (const key of keys) {
      const prev = this.removals.get(key)
      if (prev && compareEvents(prev, event) <= 0) continue
      this.removals.set(key, event)
      changed = true
    }
    if (changed) return 'articles'
  }
  // A reissue shortly after a withdrawal must be newer than the timestamp
  // covered by the signed address deletion, even within the same second.
  nextPublicationTime(slug: string, now = seconds()) {
    for (const [key, e] of this.removals) {
      if (key.endsWith(':' + slug)) now = Math.max(now, e.created_at + 1)
    }
    return now
  }
  publications() {
    // Different author addresses remain independent. Project the most recent
    // accepted version of a slug into this single-site catalog.
    const live = new Map<string, Publication>()
    for (const item of [...this.latest.values()].sort((a, b) => compareEvents(a.event, b.event))) {
      if (!this.deleted(item.event) && !live.has(item.article.id)) live.set(item.article.id, item)
    }
    return live
  }
  comments(slug: string) {
    const root = this.publications().get(slug)?.event
    return [...this.messages.values()]
      .filter((e) => {
        if (this.deleted(e)) return false
        const a = e.tags.find((t) => t[0] === 'a' && t[3] === 'root')?.[1] ?? tag(e, 'a')
        if (a) return !!root && a === address(root)
        const id = e.tags.find((t) => t[0] === 'e' && t[3] === 'root')?.[1] ?? tag(e, 'e')
        if (id) return !!root && id === root.id
        return tag(e, 'r') === permalink(slug)
      })
      .sort(compareEvents)
  }
  snapshot() {
    return [
      ...new Set(this.removals.values()),
      ...[...this.latest.values()].map((item) => item.event),
      ...[...this.messages.values()].sort(compareEvents).slice(0, 350),
    ]
  }
}
