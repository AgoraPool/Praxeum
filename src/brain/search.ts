import { $, esc, icon } from '../shared/ui'
import { modal, dialog } from '../shared/modal'
import { readingUrl } from '../library/path'
import { loadCzech } from '../translation/language'
import type { entries } from './directory'
import { ranked, type SearchRow } from './ranking'

type Index = Awaited<ReturnType<typeof entries>>
let cached: Index | undefined
let building: Promise<void> | undefined
let revision = 0

function invalidate() {
  revision++
  cached = undefined
}
window.addEventListener('praxeum-language', invalidate)
window.addEventListener('nostr-content', (ev) => {
  if ((ev as CustomEvent<boolean>).detail) invalidate()
})

// Both the search dialog and the full results page use this single lazy index.
export function loadIndex() {
  if (cached) return Promise.resolve()
  return (building ??= Promise.all([import('./directory'), loadCzech()])
    .then(async ([module]) => {
      // Avoid caching a mix of two languages or successive relay snapshots.
      while (!cached) {
        const version = revision
        const index = await module.entries()
        if (version === revision) cached = index
      }
    })
    .finally(() => {
      building = undefined
    }))
}

export function matchingUrls(query: string) {
  return (
    cached &&
    ranked(cached.readings, query)
      .filter((row) => !row.url.startsWith('#debate'))
      .map((row) => row.url)
  )
}

function results(index: Index, query: string, map: boolean) {
  if (!map && !query.trim()) return index.suggestions
  const rows = ranked(map ? index.map : index.readings, query)
  // Prefer one result per title in the short list. Different texts from the
  // same source are still searchable by slug, author and individual passages.
  const seen = new Set<string>()
  const choices: SearchRow[] = []
  for (const row of rows) {
    if (!map && seen.has(row.title)) continue
    seen.add(row.title)
    choices.push(row)
    if (choices.length === 30) break
  }
  return choices
}

export function openSearch(map = false, initial = '') {
  modal(
    'lookup',
    map ? 'Find a question' : 'Search Praxeum',
    `
    <label class="lookup-box">${icon('Search', 19)}<input type="search" role="combobox" aria-controls="lookup-results" aria-expanded="true" aria-autocomplete="list" placeholder="${map ? 'Find a question…' : 'Search by question or topic…'}" aria-label="Search" id="lookup" autocomplete="off"></label>
    <div id="lookup-results" class="lookup-items" role="listbox" translate="no" data-no-definitions></div><div class="lookup-footer" aria-live="polite"></div>`,
  )
  const input = $('#lookup') as HTMLInputElement
  const items = $('.lookup-items')
  const status = $('.lookup-footer')
  let pending = !cached
  let submitWhenReady = false
  let failed = false
  let index = 0
  function select(indexNew: number) {
    const choices = items.querySelectorAll('a')
    if (!choices.length) return
    index = (indexNew + choices.length) % choices.length
    choices.forEach((a, i) => {
      a.classList.toggle('picked', i === index)
      a.setAttribute('aria-selected', String(i === index))
    })
    input.setAttribute('aria-activedescendant', choices[index].id)
    choices[index].scrollIntoView({ block: 'nearest' })
  }
  function draw() {
    status.textContent = pending
      ? 'Loading index…'
      : failed
        ? 'Could not load the index. Reopen search to retry.'
        : '↑ ↓  or  Ctrl J / K to move    ·    Enter to open'
    if (pending || failed || !cached) return
    items.innerHTML = results(cached, input.value, map)
      .map(({ url, title, description }, i) => {
        const href = url.startsWith('#read/') ? readingUrl(url.slice(6)) : url
        return `<a id="lookup-result-${i}" role="option" aria-selected="${i === 0}" href="${href}"><span class="lookup-copy" translate="no"><strong>${esc(title)}</strong><small>${esc(description)}</small></span>${icon('ArrowUpRight', 15)}</a>`
      })
      .join('')
    index = 0
    items.scrollTop = 0
    const first = items.querySelector('a')
    if (first) {
      first.classList.add('picked')
      input.setAttribute('aria-activedescendant', first.id)
    } else {
      input.removeAttribute('aria-activedescendant')
      items.innerHTML =
        document.documentElement.lang === 'cs'
          ? '<p>Nic nenalezeno. Zkuste třeba „trhy“ nebo „soudy“.</p>'
          : '<p>No matches. Try a topic like “markets” or “courts”.</p>'
    }
  }
  function update() {
    if (!dialog.open || !input.isConnected) return
    pending = !cached
    draw()
    if (pending)
      void loadIndex().then(
        () => {
          if (!input.isConnected || !dialog.open) return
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
  function refresh() {
    if (!cached && !pending) update()
  }
  window.addEventListener('nostr-content', refresh)
  window.addEventListener('praxeum-language', refresh)
  dialog.addEventListener(
    'close',
    () => {
      window.removeEventListener('nostr-content', refresh)
      window.removeEventListener('praxeum-language', refresh)
    },
    { once: true },
  )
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
      e.preventDefault()
      if (pending) {
        submitWhenReady = true
        return
      }
      items.querySelectorAll('a')[index]?.click()
    }
  }
  update()
  input.focus()
}
