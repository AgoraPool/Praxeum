import { $, icon } from './ui'
import { dialog, modal } from './modal'
import { openSearch } from '../brain/search'

export const destinations: Record<
  string,
  { id: string; label: string; symbol: Parameters<typeof icon>[0] }
> = {
  q: { id: 'brain/questions', label: 'Questions', symbol: 'Brain' },
  m: { id: 'map/ancap', label: 'Argument map', symbol: 'Network' },
  c: { id: 'critiques', label: 'Common critiques', symbol: 'MessageSquare' },
  x: { id: 'claims', label: 'Socialism & the state', symbol: 'Scale' },
  d: { id: 'debate', label: 'Start the debate', symbol: 'MessagesSquare' },
  i: { id: 'debates', label: 'Guided debates', symbol: 'MessagesSquare' },
  a: { id: 'studies', label: 'Argument studies', symbol: 'FileSearch' },
  b: { id: 'books', label: 'Book index', symbol: 'BookOpen' },
  l: { id: 'collection', label: 'Books & sources', symbol: 'LibraryBig' },
  r: { id: 'library', label: 'All texts', symbol: 'ScrollText' },
  w: { id: 'definitions', label: 'Definitions', symbol: 'BookOpen' },
  s: { id: 'simulators', label: 'Simulators', symbol: 'ChartSpline' },
  p: { id: 'proofs', label: 'Lean proofs', symbol: 'CodeXml' },
  e: { id: 'archive', label: 'Evidence', symbol: 'Landmark' },
  v: { id: 'saved', label: 'Saved', symbol: 'Bookmark' },
}
export const keycaps = (keys: string) =>
  keys
    .split(' ')
    .map((k) => '<kbd>' + k + '</kbd>')
    .join('')
export function destinationLink(key: string) {
  const { id, label, symbol } = destinations[key]
  return `<a${key === 'a' ? ' class="study-banner"' : ''} href="#${id}">${icon(symbol)}${label}<span aria-hidden="true">${keycaps('g ' + key)}</span></a>`
}
const storageKey = 'praxeum.keyboard'
let enabled = true
try {
  enabled = localStorage.getItem(storageKey) !== 'off'
} catch {}
const commands = [
  ['j k', 'Next or previous item, or scroll'],
  ['Enter l', 'Open the selected item'],
  ['h', 'Return to the previous view'],
  ['g g', 'Go to the top'],
  ['G', 'Go to the end'],
  ['Ctrl+D Ctrl+U', 'Half a page down or up'],
  ['f', 'Follow a visible link by its letters'],
  ['/', 'Search here'],
  ['Ctrl+K', 'Search everything (⌘ K on Mac)'],
  ['s', 'Save or unsave the selection'],
  ['t', 'Switch language'],
  ['Esc', 'Cancel or leave a filter'],
  ['?', 'Keyboard shortcuts'],
]
export function showKeys() {
  const row = ([keys, label]: string[]) => `<div><dt>${keycaps(keys)}</dt><dd>${label}</dd></div>`
  modal(
    'keys',
    'Keyboard shortcuts',
    `<div class="key-guide">
    <section><h3>Navigation</h3><dl>${commands.map(row).join('')}</dl></section>
    <section><h3>Jump to</h3><dl>${Object.entries(destinations)
      .map(([k, d]) => row(['g ' + k, d.label]))
      .join('')}</dl></section>
    </div><div class="key-settings"><label><input id="key-toggle" type="checkbox" ${enabled ? 'checked' : ''}> Vim shortcuts</label>
    <button id="about-site">About Praxeum ${icon('ArrowRight', 15)}</button></div>`,
  )
  const check = $('#key-toggle') as HTMLInputElement
  check.onchange = () => {
    enabled = check.checked
    document.body.classList.toggle('no-vim', !enabled)
    try {
      localStorage.setItem(storageKey, enabled ? 'on' : 'off')
    } catch {}
  }
  $('#about-site').onclick = () => {
    dialog.close()
    $('#about').click()
  }
}

const rowSelectors = [
  '.front-choice',
  '.premise-option',
  '#question-list .question',
  '#term-list .term-item',
  '.tag-index .question',
  '#work-list .work-row > a',
  '.study-result',
  '#folio-list a',
  '.archive-summary',
  '.quick-critique > summary',
  '.claim-row',
  '.saved-notes a',
  '.card-link',
  '.guide-entry',
  '.proof-row .read-link',
  '.source-row .read-link',
  '.map-link',
  '.open-node',
].join(',')
function rows() {
  const fork = document.activeElement?.closest('.discussing .fork')
  if (fork)
    return Array.from(fork.querySelectorAll<HTMLElement>('a,button,summary')).filter(
      (el) => el.getClientRects().length,
    )
  const list = Array.from(document.querySelectorAll<HTMLElement>(rowSelectors))
  if (list[0]?.matches('.claim-row') && !list[0].getClientRects().length) return []
  return list
}
function select(el: HTMLElement) {
  el.focus({ preventScroll: true })
  el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
}
function showQuestions() {
  const heading = document.getElementById(destinations.q.id)
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView({ block: 'start' })
}
function move(step: number) {
  const list = rows()
  if (!list.length) {
    window.scrollBy(0, step * 70)
    return
  }
  const index = list.indexOf(document.activeElement as HTMLElement)
  let next = index + step
  if (index < 0) {
    if (
      list[0].matches('#question-list .question') &&
      list[0].getBoundingClientRect().top >= innerHeight
    )
      showQuestions()
    const first = list.findIndex((el) => el.getBoundingClientRect().bottom > 0)
    next = Math.max(first, 0) + Math.max(0, step - 1)
  }
  select(list[Math.max(0, Math.min(list.length - 1, next))])
}

let sequence = '',
  timeout = 0
let hints: { target: HTMLElement; tag: HTMLElement; code: string }[] = []
let hintScroll = 0
let prefix = ''
function clear() {
  window.clearTimeout(timeout)
  sequence = prefix = ''
  for (const hint of hints) hint.tag.remove()
  hints = []
  document.getElementById('key-sequence')?.remove()
}
function pending(s: string) {
  clear()
  sequence = s
  const badge = document.createElement('span')
  badge.id = 'key-sequence'
  badge.textContent = s
  ;(dialog.open ? dialog : document.body).append(badge)
  timeout = window.setTimeout(clear, 1400)
}
// In the menu, j/k and the displayed g shortcuts act only on menu entries.
function navigateMenu(event: KeyboardEvent) {
  const k = event.key
  const previous = sequence
  clear()
  const links = Array.from(
    dialog.querySelectorAll<HTMLElement>('nav a, nav summary, .menu-keys'),
  ).filter((a) => a.getClientRects().length)
  const index = links.indexOf(document.activeElement as HTMLElement)
  if (previous === 'g' && destinations[k]) {
    dialog.querySelector<HTMLElement>('nav a[href="#' + destinations[k].id + '"]')?.click()
  } else if (k === 'g' && previous !== 'g') pending(k)
  else if (k === 'g' || k === 'G') select(k === 'g' ? links[0] : links[links.length - 1])
  else if (k === 'j' || k === 'k') {
    const next = index + (k === 'j' ? 1 : -1)
    select(links[Math.max(0, Math.min(links.length - 1, next))])
  } else if (k === 'l' && index >= 0) links[index].click()
  else if (k === '?') $('.menu-keys').click()
  else return
  event.preventDefault()
}
function links() {
  clear()
  hintScroll = window.scrollY
  const letters = 'asdfghjklqwertyuiopzxcvbnm'
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>(
      'header a[href^="#"], main a[href^="#"], main summary, #navigation, #brain-find',
    ),
  )
    .map((target) => ({ target, rect: target.getBoundingClientRect() }))
    .filter(
      ({ target, rect: r }) =>
        r.width > 0 &&
        r.height > 0 &&
        r.top >= 0 &&
        r.top < innerHeight - 12 &&
        r.left >= 0 &&
        r.left < innerWidth &&
        target.checkVisibility?.() !== false,
    )
  for (const [i, { target, rect }] of targets.entries()) {
    const code =
      (targets.length > letters.length ? letters[Math.floor(i / letters.length)] : '') +
      letters[i % letters.length]
    const tag = document.createElement('span')
    tag.className = 'link-hint'
    tag.textContent = code
    tag.style.left = Math.max(2, Math.min(innerWidth - 32, rect.left - 8)) + 'px'
    tag.style.top = Math.max(2, rect.top - 4) + 'px'
    tag.setAttribute('aria-hidden', 'true')
    document.body.append(tag)
    hints.push({ target, tag, code })
  }
}
function follow(k: string) {
  prefix += k
  const hit = hints.find((x) => x.code === prefix)
  if (hit) {
    clear()
    hit.target.focus({ preventScroll: true })
    hit.target.click()
    return
  }
  const next = hints.filter((x) => x.code.startsWith(prefix))
  if (!next.length) return clear()
  for (const h of hints) h.tag.hidden = !h.code.startsWith(prefix)
}
function save() {
  const active = document.activeElement
  const row = active?.closest('.card,.work-row,.study-result,.saved-notes > div')
  const control =
    row?.querySelector<HTMLElement>('[data-save]') ??
    document.querySelector<HTMLElement>(
      '.brain-crumb .save,.crumb .save,.edition-grid .save,.study-page .save',
    )
  if (control) control.click()
  else if (active?.matches('.question,.study-result')) {
    const id = active.getAttribute('href')?.slice(1)
    if (id) void import('../library/saved').then(({ changeSaved }) => changeSaved(id))
  }
}

// Only revisit history created inside this instance. Never send a reader to
// a previous site when they press h on a direct link.
let depth = 0
const session = String(performance.timeOrigin)
const remember = () => history.replaceState({ ...history.state, praxeum: session, depth }, '')
export function restorePosition() {
  const state = history.state
  if (state?.praxeum !== session || !state.fromLink) {
    if (location.hash === '#' + destinations.q.id) return showQuestions()
    // A relay revision may lack the bundled section. In that case open at the top.
    const target = location.hash.match(/^#read\/[^/]+\/(review|evidence|part-\d+)$/)?.[1]
    if (target) {
      const section = document.querySelector<HTMLElement>(
        target.startsWith('part-') ? `.reader section#${target}` : `.reader [data-${target}-start]`,
      )
      if (section) {
        section.tabIndex = -1
        section.focus({ preventScroll: true })
        section.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
    return
  }
  const link = document.querySelector<HTMLElement>(
    'main a[href="' + CSS.escape(state.fromLink) + '"]',
  )
  window.scrollTo(0, state.top)
  if (link?.checkVisibility?.() !== false) link?.focus({ preventScroll: true })
}
export function installKeys() {
  remember()
  // Keep the source row and offset in the current history entry. Coming back
  // from a long reading should resume browsing where the reader left off.
  document.addEventListener('click', (event) => {
    const a = (event.target as Element).closest<HTMLAnchorElement>('main a[href^="#"]')
    if (
      a &&
      !event.defaultPrevented &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      a.hash !== location.hash
    )
      history.replaceState({ ...history.state, fromLink: a.getAttribute('href'), top: scrollY }, '')
  })
  document.body.classList.toggle('no-vim', !enabled)
  window.addEventListener('hashchange', () => {
    clear()
    if (history.state?.praxeum === session) depth = history.state.depth
    else {
      depth++
      remember()
    }
  })
  for (const event of ['pointerdown', 'blur', 'resize'])
    window.addEventListener(event, clear, { passive: true })
  // A scroll queued by the previous j/k can arrive between '2' and 'j'.
  // Only screen-positioned link hints go stale on scroll.
  window.addEventListener(
    'scroll',
    (event) => {
      // The jump to the top can emit a scroll event after the hints were
      // positioned. Only dismiss them if the viewport actually moved.
      if (hints.length && (event.target !== document || window.scrollY !== hintScroll)) clear()
    },
    { passive: true, capture: true },
  )
  // The dialog close event is queued. A reader may already have started
  // a new count or command on the page by the time the event arrives.
  dialog.addEventListener('close', () => {
    if (dialog.querySelector('#key-sequence')) clear()
  })
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.isComposing || event.altKey) return
    const el = event.target as HTMLElement
    const k = event.key
    const ctrl = event.ctrlKey || event.metaKey
    if (dialog.open) {
      if (enabled && !ctrl && dialog.matches('.navigation-modal')) navigateMenu(event)
      return
    }
    if (location.hash.startsWith('#studio')) return
    const filter = el instanceof HTMLInputElement && el.type === 'search'
    if (
      !filter &&
      el.closest('textarea,input,select,[contenteditable],[role=textbox],[role=slider]')
    ) {
      clear()
      return
    }
    if (ctrl && k.toLowerCase() === 'k') {
      event.preventDefault()
      clear()
      openSearch()
      return
    }
    if (filter) {
      clear()
      if (k === 'Escape' && enabled) {
        event.preventDefault()
        el.blur()
      }
      return
    }
    if (!enabled) return
    if (ctrl) {
      if (event.ctrlKey && !event.metaKey && !event.shiftKey && (k === 'd' || k === 'u')) {
        event.preventDefault()
        clear()
        window.scrollBy(0, innerHeight * (k === 'd' ? 0.5 : -0.5))
      }
      return
    }
    if (['Shift', 'Alt', 'Control', 'Meta'].includes(k)) return
    if (k === 'Escape') {
      clear()
      return
    }
    if (hints.length) {
      event.preventDefault()
      follow(k)
      return
    }
    const previous = sequence
    clear()
    if (previous === 'g' && destinations[k]) {
      event.preventDefault()
      if (k === 'q' && location.hash === '#' + destinations.q.id) return showQuestions()
      const current = location.hash.match(/^#(?:note\/|read\/question-)([a-z0-9-]+)(?:\/|$)/)
      location.hash = k === 'm' && current ? 'map/' + current[1] : destinations[k].id
      return
    }
    if (previous === 'g' && k !== 'g') return
    const times = Number(previous) || 1
    if (/^[1-9]$/.test(k) || (previous && k === '0')) pending((previous + k).slice(-3))
    else if (k === 'g' && previous !== 'g') pending('g')
    else if (k === 'G' || k === 'g') {
      const list = rows()
      const search = document.getElementById('brain-find')
      if (k === 'g' && search) search.focus({ preventScroll: true })
      else if (list.length) select(k === 'G' ? list[list.length - 1] : list[0])
      window.scrollTo(0, k === 'G' ? document.body.scrollHeight : 0)
    } else if (k === 'j' || k === 'k') move(times * (k === 'j' ? 1 : -1))
    else if (k === 'h' && !event.repeat) {
      if (depth > 0) history.back()
      else location.hash = 'brain'
    } else if (k === 'l' && !event.repeat) {
      if (el.matches(rowSelectors) || el.matches('.discussing .fork :is(a,button,summary)'))
        el.click()
    } else if (k === 'f' && !event.repeat) links()
    else if (k === 's' && !event.repeat) save()
    else if (k === 't' && !event.repeat) $('#translate [aria-pressed="false"]').click()
    else if (k === '?') showKeys()
    else if (k === '/') {
      const local = document.querySelector<HTMLInputElement>('#query,#archive-query')
      if (local) {
        local.focus()
        local.select()
      } else openSearch()
    } else return
    event.preventDefault()
  })
}
