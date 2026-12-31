import { showCollection } from './collection/view'
import { openTranslate } from './translation/panel'
import { showStudies } from './studies/view'
import { startRoads, stopRoads } from './simulators/roads'
import { startEcp, stopEcp } from './simulators/ecp'
import { startCycle, stopCycle } from './simulators/cycle'
import './style.css'
import './library/library.css'
import { $, brand, icon } from './shared/ui'
import { models } from './simulators/models'
import { startModel, stopModel } from './simulators/standard'
import { dialog, modal } from './proofs/reference'
import { inspect, showProofs } from './proofs'
import { read, bibliography } from './library/reader'
import { articleById, resetFilters, showCatalog, refreshCatalog } from './library/catalog'
import { startPlatform, watchThread, updateStatus } from './nostr/platform'
import { showStudio, leaveStudio, refreshStudio } from './nostr/studio'
import { refreshComments } from './nostr/comments'
import { changeSaved } from './library/saved'

import { brainHome, showMap, stopMap, showNote, topicIndex, missingQuestion } from './brain/brain'
import { guideIndex, showDebate } from './brain/guide'
import { bookIndex } from './brain/books'
import { critiqueIndex } from './brain/critiques'
import { findNote } from './brain/data'
import { showArchive } from './brain/archive'
import { openSearch } from './brain/search'

const main = $('#main')
const nav = ['brain', 'simulators', 'proofs', 'archive', 'library'] as const
const labels = ['Brain', 'Simulators', 'Lean proofs', 'Evidence', 'Library']
const symbols = ['Brain', 'ChartSpline', 'CodeXml', 'Landmark', 'LibraryBig'] as const
let current = ''
function header() {
  $('#site-header').innerHTML = `<div class="wrap bar">
    <a class="wordmark" href="#brain" aria-label="Praxeum home">${brand}</a>
    <nav aria-label="Main">${nav.map((s, i) => `<a ${current === s ? 'aria-current="page"' : ''} href="#${s}">${icon(symbols[i], 18)}${labels[i]}</a>`).join('')}</nav>
    <div class="actions"><button id="quick-find" aria-label="Search Praxeum" title="Search (Ctrl K)">${icon('Search', 19)}</button><button id="translate" title="Translate · Přeložit" aria-label="Translate · Přeložit">${icon('Languages', 20)}<span>EN ↔ CS</span></button><a class="saved-link" href="#saved" ${current === 'saved' ? 'aria-current="page"' : ''}>${icon('Bookmark', 18)} Saved</a>
    <button id="about" aria-label="About Praxeum" title="About Praxeum">${icon('CircleHelp', 20)}</button></div></div>`
  $('#quick-find').onclick = () => openSearch()
  $('#translate').onclick = openTranslate
  $('#about').onclick = () =>
    modal(
      'help',
      'About Praxeum',
      `<article class="manual">
    <h3>Our mission</h3>
    <p>We want anyone with a question about anarcho-capitalism to find a clear, well-sourced answer in one place. Our second goal is to build the largest publicly accessible collection of libertarian and anarcho-capitalist books, original texts, historical sources and research studies in Czech and English.</p>
    <h3 lang="cs">Naše poslání</h3>
    <p lang="cs">Chceme, aby každý našel na jednom místě srozumitelnou a podloženou odpověď na jakoukoli otázku o anarchokapitalismu. Naším druhým cílem je vybudovat největší veřejně přístupnou sbírku libertariánských a anarchokapitalistických knih, původních textů, historických pramenů a odborných studií v češtině a angličtině.</p>
    <h3>Browse the bilingual collection</h3><p>Open Library, then Books &amp; sources. Choose Česky or English for the reading guides. Use the source filter to find works in either language, or in both. The Brain links each question to relevant works and offers a Czech short answer.</p>
    <h3>Translate a passage</h3><p>Choose the language icon to translate a reading or paste text. Translation runs locally. The first use may fetch the selected language pack from Mozilla. The catalog has bilingual guides built in.</p>
    <h3>Follow an objection</h3><p>Open a note, choose a follow-up question or explore the map. A backlink shows where a question came up elsewhere. Use Ctrl K or ⌘ K for search. The Evidence archive connects historical records and research to specific arguments.</p><h3>A library of arguments</h3><p>Praxeum explores Austrian economics and libertarian ideas, including anarcho-capitalism. Authors within these traditions disagree. Each reading separates its case from the evidence and objections a reader can use to test it.</p>
    <h3>Read an argument study</h3><p>Choose Argument studies to find a passage in Urza or Rothbard and follow its challenge, reply and sources. Filter by subject or show only cases with a checked Lean theorem.</p>
    <h3>Examine a critique</h3><p>Choose Critiques on the Brain homepage to look up objections in everyday language. Each question offers a short answer, a stronger formulation, a way to test it and a reading with sources.</p><h3>Try a guided debate</h3><p>Choose a case from the Brain homepage. Test several answers and follow the evidence behind each one. The app remembers your choices locally when storage is available. A shared link includes only the case.</p>
    <h3>Find a question</h3><p>Press / to search by topic, author, or question. Try “roads”, “intellectual property”, “Walmart”, or “Cybersyn”. Filter by level or format. Save items with the bookmark icon. Your selections stay in this browser when local storage is available.</p>
    <h3>Read the sources</h3><p>Numbered citations point to the source notes below each reading. Articles are original educational syntheses. The paper format gives a longer research discussion. None of the site's own readings has been peer reviewed.</p>
    <h3>Read and comment on Nostr</h3><p>The library checks its configured relay for signed articles and public comments. Open a signed article’s byline to inspect its author and address. A NIP-07 browser extension can sign a comment with your account. The bundled readings and models work offline.</p>
    <h3>Test a model</h3><p>Interactive charts use tables computed by Lean 4. Each proof establishes a mathematical implication under stated assumptions. Real-world applicability and ethical premises both need separate arguments.</p></article>`,
    )
}

function showReading(id: string) {
  watchThread(id)
  const article = articleById(id)
  if (article) return read(article)
  main.innerHTML = `<div class="page wrap reader"><div class="crumb"><a href="#library">← Library</a></div>
    <h1>Article unavailable</h1><p class="lead">This article is missing from the local library. If it arrives from Nostr, it will open here automatically.</p><span data-nostr-status></span></div>`
}
function pageTitle() {
  document.title = `${document.querySelector('main h1,#model-title')?.textContent || 'Library'} · Praxeum`
}

function render() {
  stopMap()
  stopRoads()
  stopModel()
  stopCycle()
  stopEcp()
  if (dialog.open) dialog.close()
  const [route, id, step] = location.hash.slice(1).split('/')
  leaveStudio()
  if (route !== 'read') watchThread()
  // A link may be opened before the next batch of relay updates is painted.
  refreshCatalog()
  const idx = route === 'simulator' ? models.findIndex((m) => m.id === id) : -1
  const cycle = route === 'simulator' && id === 'cycle'
  const node = (route === 'note' || route === 'map') && findNote(id)
  current =
    route === 'simulator'
      ? 'simulators'
      : route === 'read' || route === 'collection'
        ? 'library'
        : route === 'sources'
          ? 'sources'
          : route === 'studio' || route === 'saved' || nav.some((n) => n === route)
            ? route
            : 'brain'
  document.body.classList.toggle('in-brain', current === 'brain')
  header()
  if (route === 'studio') showStudio(id)
  else if (route === 'collection') showCollection(id, step)
  else if (route === 'studies') showStudies(id)
  else if (route === 'books') bookIndex(id)
  else if (route === 'critiques') critiqueIndex()
  else if (route === 'debates') guideIndex()
  else if (route === 'debate') showDebate(id, step)
  else if (node && route === 'note') showNote(node)
  else if (node) showMap(node)
  else if (route === 'map' || route === 'note') missingQuestion()
  else if (route === 'tag' && id) {
    try {
      topicIndex(decodeURIComponent(id))
    } catch {
      brainHome()
    }
  } else if (current === 'brain') brainHome()
  else if (current === 'archive') showArchive(id)
  else if (route === 'read') showReading(id)
  else if (idx >= 0) startModel(idx)
  else if (cycle) startCycle()
  else if (route === 'simulator' && id === 'road-funding') startRoads(step)
  else if (route === 'simulator' && id === 'ecp') startEcp()
  else if (current === 'sources') bibliography()
  else if (current === 'proofs') showProofs()
  else showCatalog(current)
  main.focus({ preventScroll: true })
  pageTitle()
  updateStatus()
  window.scrollTo(0, 0)
}

window.addEventListener('nostr-content', (event) => {
  const [route, id] = location.hash.slice(1).split('/')
  const changed = (event as CustomEvent<boolean>).detail
  const previous = articleById(id)
  if (changed) refreshCatalog()
  if (route === 'read' && previous === articleById(id)) return refreshComments(id)
  if (!changed) return
  if (route === 'studio') return refreshStudio()
  // Keep the current reading position and input when a revision arrives.
  const active = document.activeElement
  const input = document.querySelector<HTMLInputElement>('#query')
  const field =
    active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? active : null
  const y = window.scrollY
  if (route === 'read') showReading(id)
  else if (route === 'sources') {
    bibliography()
    if (input?.value) {
      const search = document.querySelector<HTMLInputElement>('#query')!
      search.value = input.value
      search.dispatchEvent(new Event('input'))
    }
  } else if (route === 'library' || route === 'saved') showCatalog(route)
  else if (route === 'note' || route === 'map') {
    const node = findNote(id)
    stopMap()
    if (!node) missingQuestion()
    else if (route === 'note') showNote(node)
    else showMap(node)
  } else if (!route || route === 'brain') brainHome()
  else if (route === 'tag' && id) {
    try {
      topicIndex(decodeURIComponent(id))
    } catch {
      return
    }
  } else return
  if (field?.id && !field.isConnected) {
    const next = document.getElementById(field.id) as HTMLTextAreaElement | HTMLInputElement | null
    next?.focus({ preventScroll: true })
    if (field.selectionStart !== null)
      next?.setSelectionRange(field.selectionStart, field.selectionEnd)
  }
  window.scrollTo(0, y)
  updateStatus()
  pageTitle()
})

document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('button,a')
  if (!el) return
  const { save, anchor, theoremId, up } = el.dataset
  if (save) {
    changeSaved(save)
    if (current === 'saved') showCatalog('saved')
  }
  if (theoremId) inspect(theoremId)
  if (up !== undefined) window.scrollTo(0, 0)
  if (anchor) {
    e.preventDefault()
    const to = document.getElementById(anchor)
    if (to) {
      document
        .querySelectorAll<HTMLElement>('.return-link')
        .forEach((button) => (button.hidden = true))
      const back = to.querySelector<HTMLButtonElement>('.return-link')
      if (back) {
        back.hidden = false
        back.onclick = () => {
          back.hidden = true
          el.focus({ preventScroll: true })
          el.scrollIntoView({ block: 'center' })
        }
      }
      to.tabIndex = -1
      to.focus({ preventScroll: true })
      to.scrollIntoView({ block: 'start' })
    }
  }
  if (
    el.getAttribute('href') === '#library' &&
    (document.querySelector('#grid') || el.classList.contains('wordmark'))
  ) {
    resetFilters()
    if (location.hash === '#library') {
      render()
    }
  }
})
document.addEventListener('keydown', (e) => {
  if (dialog.open) return
  const hotkey = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k'
  const slash =
    e.key === '/' &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    !(
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement ||
      e.target instanceof HTMLSelectElement
    )
  if (hotkey || slash) {
    e.preventDefault()
    const local = document.querySelector<HTMLInputElement>('#query')
    if (slash && local) local.focus()
    else openSearch()
  }
})
document.body.insertAdjacentHTML('beforeend', '<div id="notice" role="status"></div>')
startPlatform()
window.addEventListener('hashchange', render)
render()
