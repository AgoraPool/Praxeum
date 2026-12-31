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
import { articleById, resetFilters, showCatalog } from './library/catalog'
import { changeSaved } from './library/saved'

import { brainHome, showMap, stopMap, showNote, topicIndex } from './brain/brain'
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
    <div class="actions"><button id="quick-find" aria-label="Search Praxeum" title="Search (Ctrl K)">${icon('Search', 19)}</button><a class="saved-link" href="#saved" ${current === 'saved' ? 'aria-current="page"' : ''}>${icon('Bookmark', 18)} Saved</a>
    <button id="about" aria-label="About Praxeum" title="About Praxeum">${icon('CircleHelp', 20)}</button></div></div>`
  $('#quick-find').onclick = () => openSearch()
  $('#about').onclick = () =>
    modal(
      'help',
      'About Praxeum',
      `<article class="manual">
    <h3>Follow an objection</h3><p>Open a note, choose a follow-up question or explore the map. A backlink shows where a question came up elsewhere. Use Ctrl K or ⌘ K for search. The Evidence archive connects historical records and research to specific arguments.</p><h3>A library of arguments</h3><p>Praxeum explores Austrian economics and libertarian ideas, including anarcho-capitalism. Authors within these traditions disagree. Each reading separates its case from the evidence and objections a reader can use to test it.</p>
    <h3>Find a question</h3><p>Press / to search by topic, author, or question. Try “roads”, “intellectual property”, “Walmart”, or “Cybersyn”. Filter by level or format. Save items with the bookmark icon. Your selections stay in this browser when local storage is available.</p>
    <h3>Read the sources</h3><p>Numbered citations point to the source notes below each reading. Articles are original educational syntheses. The paper format gives a longer research discussion. None of the site's own readings has been peer reviewed.</p>
    <h3>Test a model</h3><p>Interactive charts use tables computed by Lean 4. Each proof establishes a mathematical implication under stated assumptions. Real-world applicability and ethical premises both need separate arguments.</p></article>`,
    )
}

function render() {
  stopMap()
  stopModel()
  stopCycle()
  stopEcp()
  if (dialog.open) dialog.close()
  const [route, id] = location.hash.slice(1).split('/')
  const article = route === 'read' ? articleById(id) : null
  const idx = route === 'simulator' ? models.findIndex((m) => m.id === id) : -1
  const cycle = route === 'simulator' && id === 'cycle'
  const node = (route === 'note' || route === 'map') && findNote(id)
  current =
    route === 'simulator'
      ? 'simulators'
      : route === 'read'
        ? 'library'
        : route === 'sources'
          ? 'sources'
          : route === 'saved' || nav.some((n) => n === route)
            ? route
            : 'brain'
  document.body.classList.toggle('in-brain', current === 'brain')
  header()
  if (node && route === 'note') showNote(node)
  else if (node) showMap(node)
  else if (route === 'tag' && id) {
    try {
      topicIndex(decodeURIComponent(id))
    } catch {
      brainHome()
    }
  } else if (current === 'brain') brainHome()
  else if (current === 'archive') showArchive(id)
  else if (article) read(article)
  else if (idx >= 0) startModel(idx)
  else if (cycle) startCycle()
  else if (route === 'simulator' && id === 'ecp') startEcp()
  else if (current === 'sources') bibliography()
  else if (current === 'proofs') showProofs()
  else showCatalog(current)
  main.focus({ preventScroll: true })
  document.title = `${document.querySelector('main h1,#model-title')?.textContent || 'Library'} · Praxeum`
  window.scrollTo(0, 0)
}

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
    !(e.target instanceof HTMLInputElement)
  if (hotkey || slash) {
    e.preventDefault()
    const local = document.querySelector<HTMLInputElement>('#query')
    if (slash && local) local.focus()
    else openSearch()
  }
})
document.body.insertAdjacentHTML('beforeend', '<div id="notice" role="status"></div>')
window.addEventListener('hashchange', render)
render()
