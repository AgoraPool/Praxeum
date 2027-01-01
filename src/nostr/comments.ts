import { languageOf } from '../translation/origin'
import './comments.css'
import { npubEncode } from 'nostr-tools/nip19'
import { icon } from '../shared/ui'
import { activePublication, editionLanguage } from '../library/catalog'
import { tag } from './events'
import { listComments, postComment } from './platform'

const limit = 2000
const dateFormat = { dateStyle: 'medium', timeStyle: 'short' } as const
const date = new Intl.DateTimeFormat('en', dateFormat)
const czechDate = new Intl.DateTimeFormat('cs', dateFormat)
// Unpublished text stays in memory, separate for each article.
const drafts = new Map<string, string>()
const sending = new Set<string>()

export function commentsMarkup(): string {
  return `<section id="comments" aria-labelledby="comments-title">
    <h2 id="comments-title">Comments <span id="comment-count">0</span></h2>
    <form id="comment-form">
      <label for="comment-body">Join the discussion</label>
      <div id="comment-notice">Anyone can read and copy your comment and public key on Nostr. You’ll need a Nostr browser extension (NIP-07) to sign when you post.</div>
      <textarea id="comment-body" rows="3" required aria-describedby="comment-notice comment-length" placeholder="Share a question or argument…" dir="auto"></textarea>
      <div class="comment-actions">
        <span id="comment-length">0 / 2,000</span>
        <button id="comment-submit" class="action" disabled type="submit">${icon('MessageSquare', 16)}Post comment</button>
      </div>
      <div id="comment-status" role="status" aria-live="polite"></div>
    </form>
    <div id="comment-empty">No comments yet.</div>
    <ol id="comment-list" aria-label="Comments, newest first"></ol>
  </section>`
}

function mounted(slug: string) {
  const section = document.getElementById('comments')
  return section?.dataset.slug === slug ? section : null
}

function commentNode(event: ReturnType<typeof listComments>[number]) {
  const item = document.createElement('li')
  item.dataset.eventId = event.id
  item.innerHTML = `<div class="comment-meta">
    <details>
      <summary class="comment-author"></summary>
      <div class="author-card">
        <button type="button" class="copy-npub">${icon('Copy', 14)}Copy npub</button>
        <code class="author-npub"></code>
        <button type="button" class="copy-hex">${icon('Copy', 14)}Copy hex key</button>
        <code class="author-hex"></code>
        <div class="copy-status" role="status"></div>
      </div>
    </details>
    <time></time>
  </div>
  <div class="comment-text" dir="auto"></div>`

  // Only the fixed template above is HTML. Relay content is always plain text.
  const npub = npubEncode(event.pubkey)
  item.querySelector('.comment-author')!.textContent = npub.slice(0, 12) + '…' + npub.slice(-7)
  const text = item.querySelector<HTMLElement>('.comment-text')!
  text.dataset.written = languageOf(event.content)
  text.textContent = event.content
  const time = item.querySelector('time')!
  const instant = new Date(event.created_at * 1000)
  if (Number.isFinite(instant.getTime())) {
    time.dateTime = instant.toISOString()
    time.dataset.cs = czechDate.format(instant)
    time.textContent = date.format(instant)
  } else {
    time.textContent = 'Date unavailable'
  }
  const feedback = item.querySelector('.copy-status')!
  for (const [type, value] of [
    ['npub', npub],
    ['hex', event.pubkey],
  ]) {
    item.querySelector('.author-' + type)!.textContent = value
    item.querySelector<HTMLButtonElement>('.copy-' + type)!.onclick = async () => {
      try {
        await navigator.clipboard.writeText(value)
        feedback.textContent = type === 'npub' ? 'Npub copied.' : 'Hex key copied.'
      } catch {
        feedback.textContent = 'Select the full key above to copy it manually.'
      }
    }
  }
  return item
}

export function refreshComments(slug: string): void {
  const root = mounted(slug)
  if (!root) return
  const events = listComments(slug)
  const list = root.querySelector<HTMLOListElement>('#comment-list')!
  root.querySelector('#comment-count')!.textContent = String(events.length)
  root.querySelector<HTMLElement>('#comment-empty')!.hidden = events.length > 0

  // Reuse immutable events by ID. Leave the editor, focus and open identity panels alone.
  const existing = new Map(
    Array.from(list.querySelectorAll('li'), (item) => [item.dataset.eventId, item]),
  )
  const live = new Set(events.map((event) => event.id))
  for (const [id, item] of existing) {
    if (!id || !live.has(id)) item.remove()
  }
  let next = list.firstElementChild
  for (const event of events) {
    const item = existing.get(event.id) ?? commentNode(event)
    if (item !== next) list.insertBefore(item, next)
    next = item.nextElementSibling
  }
}

export function bindComments(slug: string): void {
  const root = document.getElementById('comments')
  if (!root) return
  // An unpaired translation may display the signed article in the other
  // language. Address the actual reading, even if a revision arrives while
  // the user is composing their comment.
  const signed = activePublication(slug)?.event
  const language = signed ? (tag(signed, 'd')?.startsWith('cs:') ? 'cs' : 'en') : editionLanguage()
  root.dataset.slug = slug
  const form = root.querySelector<HTMLFormElement>('#comment-form')!
  const body = form.querySelector('textarea')!
  const submit = form.querySelector('button')!
  const length = form.querySelector<HTMLElement>('#comment-length')!
  const status = form.querySelector<HTMLElement>('#comment-status')!
  const update = () => {
    // HTML maxlength counts UTF-16 code units, so it would reject some valid comments.
    const size = Array.from(body.value).length
    const pending = sending.has(slug)
    body.readOnly = pending
    body.setAttribute('aria-invalid', String(size > limit))
    submit.disabled = pending || !body.value.trim() || size > limit
    length.textContent = size.toLocaleString('en') + ' / 2,000'
    status.dataset.state = pending ? 'pending' : size > limit ? 'error' : ''
    status.textContent = pending
      ? 'Waiting for your signature and relay confirmation…'
      : size > limit
        ? 'Shorten your comment to 2,000 characters.'
        : ''
  }
  body.value = drafts.get(slug) ?? ''
  body.oninput = () => {
    if (body.value) drafts.set(slug, body.value)
    else drafts.delete(slug)
    update()
  }
  form.onsubmit = async (e) => {
    e.preventDefault()
    const content = body.value.trim()
    if (!content || sending.has(slug) || Array.from(body.value).length > limit) return
    sending.add(slug)
    update()
    let error = ''
    try {
      await postComment(slug, content, language, signed)
      drafts.delete(slug)
    } catch (reason) {
      error =
        reason instanceof Error && reason.message
          ? reason.message
          : 'Could not post. Check your Nostr extension and connection.'
    } finally {
      sending.delete(slug)
    }
    // The signer could stay open while the reader navigates to another article.
    const current = mounted(slug)
    if (!current) return
    const editor = current.querySelector('textarea')!
    if (!error) editor.value = ''
    editor.dispatchEvent(new Event('input'))
    const message = current.querySelector<HTMLElement>('#comment-status')!
    message.dataset.state = error ? 'error' : 'success'
    message.textContent = error || 'Comment published on Nostr.'
    if (!error) refreshComments(slug)
  }
  update()
  refreshComments(slug)
}
