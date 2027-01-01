import { $, esc, icon } from '../shared/ui'
import { modal, dialog } from '../shared/modal'
import { normalize, tokens } from '../shared/normalize'
import type { entries } from './directory'
import { loadCzech, searchCzech } from '../translation/language'

function prepare(e: ReturnType<typeof entries>[number]) {
  const name = normalize(
    e.title + ' ' + (e.url.startsWith('#collection/') ? '' : searchCzech(e.title)),
  )
  const key = normalize(e.tags)
  return {
    title: e.title,
    url: e.url,
    kind: e.kind,
    name,
    key,
    copy: normalize(e.body + ' ' + searchCzech(e.body)),
    terms: [...new Set((name + ' ' + key).split(' '))],
    tags: key.split(' '),
  }
}
type Row = ReturnType<typeof prepare>
let cached: Row[] | undefined
let building: Promise<void> | undefined
window.addEventListener('praxeum-language', () => {
  cached = undefined
})
// Cache across openings. A replacement article changes both note titles and links.
window.addEventListener('nostr-content', (ev) => {
  if ((ev as CustomEvent<boolean>).detail) cached = undefined
})
export function loadIndex() {
  if (cached) return Promise.resolve()
  return (building ??= Promise.all([import('./directory'), loadCzech()])
    .then(([module]) => {
      cached = module.entries().map(prepare)
    })
    .finally(() => {
      building = undefined
    }))
}
function distanceOne(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  if (a.length === b.length)
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
    )
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i)
}
function matches(s: string, map: boolean, rows: Row[]) {
  const words = tokens(s)
  const term = normalize(s)
  const result: { e: Row; score: number }[] = []
  for (const e of rows) {
    if (map && e.kind !== 'Note') continue
    if (!words.length) {
      result.push({ e, score: 1 })
      if (result.length >= 30) break
      continue
    }
    let score = 0,
      hits = 0
    for (const w of words) {
      const has = (field: string) =>
        w.length < 3 ? (' ' + field + ' ').includes(' ' + w + ' ') : field.includes(w)
      if (has(e.name)) score += 12
      else if (has(e.key)) score += 9
      else if (w.length >= 4 && e.terms.some((k) => distanceOne(w, k))) score += 6
      else if (has(e.copy)) score += 3
      else continue
      hits++
    }
    if (hits < words.length / 2) continue
    if (e.name.includes(term)) score += 10
    if (e.tags.includes(term)) score += 6
    result.push({ e, score })
  }
  return result.sort((a, b) => b.score - a.score).slice(0, 30)
}
export function openSearch(map = false, initial = '') {
  modal(
    'lookup',
    map ? 'Find a question' : 'Search Praxeum',
    `
    <label class="lookup-box">${icon('Search', 19)}<input type="search" placeholder="${map ? 'Find a question…' : 'Search notes, simulations, papers, and evidence…'}" aria-label="Search" id="lookup" autocomplete="off"></label>
    <div class="lookup-items"></div><div class="lookup-footer" aria-live="polite"></div>`,
  )
  const input = $('#lookup') as HTMLInputElement
  const items = $('.lookup-items')
  const status = $('.lookup-footer')
  let results = cached
  let pending = !results
  let submitWhenReady = false
  let failed = false
  let index = 0
  let scrolled = false
  function select(indexNew: number) {
    const choices = items.querySelectorAll('a')
    if (!choices.length) return
    index = (indexNew + choices.length) % choices.length
    choices.forEach((a, i) => a.classList.toggle('picked', i === index))
    choices[index].scrollIntoView({ block: 'nearest' })
    scrolled = true
  }
  function draw() {
    status.textContent = pending
      ? 'Loading index…'
      : failed
        ? 'Could not load the index. Reopen search to retry.'
        : '↑ ↓  or  Ctrl J / K to move    ·    Enter to open'
    if (pending || failed) return
    if (scrolled) {
      items.scrollTop = 0
      scrolled = false
    }
    items.innerHTML =
      matches(input.value, map, results ?? [])
        .map(
          ({ e }) =>
            `<a href="${map ? e.url.replace('#note/', '#map/') : e.url}"><small>${e.kind}</small>${e.url.startsWith('#collection/') || e.kind === 'Definition' ? '<span translate="no">' + esc(e.title) + '</span>' : esc(e.title)}${icon('ArrowUpRight', 15)}</a>`,
        )
        .join('') || '<p>No matches. Try a topic like “markets” or “courts”.</p>'
    index = 0
    items.querySelector('a')?.classList.add('picked')
  }
  items.onclick = (e) => {
    if ((e.target as Element).closest('a')) dialog.close()
  }
  input.value = initial
  input.oninput = () => {
    submitWhenReady = false
    draw()
  }
  input.onkeydown = (e) => {
    if (e.isComposing) return
    if (e.key === 'Escape') {
      e.preventDefault()
      dialog.close()
      return
    }
    const down = e.key === 'ArrowDown' || (e.ctrlKey && e.key === 'j')
    if (down || e.key === 'ArrowUp' || (e.ctrlKey && e.key === 'k')) {
      e.preventDefault()
      select(index + (down ? 1 : -1))
    } else if (e.key === 'Enter') {
      if (pending) {
        submitWhenReady = true
        return
      }
      items.querySelectorAll('a')[index]?.click()
    }
  }
  draw()
  input.focus()
  if (pending)
    void loadIndex().then(
      () => {
        if (!input.isConnected || !dialog.open) return
        results = cached
        pending = false
        draw()
        if (submitWhenReady) items.querySelector('a')?.click()
      },
      () => {
        if (!input.isConnected) return
        pending = false
        failed = true
        draw()
      },
    )
}
