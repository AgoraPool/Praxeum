import { startInvestigation } from './simulators/investigations'
import { caseIndex } from './simulators/caseIndex'
import { showCollection } from './collection/view'
import { showStudies } from './studies/view'
import { startDecision } from './simulators/decisions'
import { startRentalAccess } from './simulators/rentalAccess'
import { startRoads, stopRoads } from './simulators/roads'
import { startEcp, stopEcp } from './simulators/ecp'
import { startCycle, stopCycle } from './simulators/cycle'
import { $ } from './shared/ui'
import { models } from './simulators/models'
import { startModel, stopModel } from './simulators/standard'
import { inspect, showProofs } from './proofs'
import { read, bibliography } from './library/reader'
import { articleById, resetFilters, showCatalog, refreshCatalog } from './library/catalog'
import { watchThread, updateStatus } from './nostr/platform'
import { showStudio, leaveStudio, refreshStudio } from './nostr/studio'
import { refreshComments } from './nostr/comments'
import { changeSaved } from './library/saved'

import { showMap, stopMap, showNote, topicIndex, missingQuestion } from './brain/brain'
import { guideIndex, showDebate } from './brain/guide'
import { showClaims } from './brain/claims'
import { bookIndex } from './brain/books'
import { critiqueIndex } from './brain/critiques'
import { findNote } from './brain/data'
import { showArchive } from './brain/archive'
import { showDefinitions } from './glossary/view'
import './glossary/links'
import './library/reading.css'

const main = $('#main')
let current = ''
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

export function leave() {
  stopMap()
  stopRoads()
  stopModel()
  stopCycle()
  stopEcp()
  leaveStudio()
  current = ''
}
export function show(currentPage: string, route: string, id: string, step: string) {
  current = currentPage
  // A link may be opened before the next batch of relay updates is painted.
  refreshCatalog()
  const idx = route === 'simulator' ? models.findIndex((m) => m.id === id) : -1
  const investigation = route === 'simulator' && caseIndex.find((item) => item.id === id)
  const cycle = route === 'simulator' && id === 'cycle'
  const node = (route === 'note' || route === 'map') && findNote(id)
  if (route === 'studio') showStudio(id)
  else if (route === 'definitions') showDefinitions(id)
  else if (route === 'collection') showCollection(id, step)
  else if (route === 'studies') showStudies(id)
  else if (route === 'books') bookIndex(id)
  else if (route === 'critiques') critiqueIndex()
  else if (route === 'claims') showClaims(id, step)
  else if (route === 'debates') guideIndex()
  else if (route === 'debate') showDebate(id, step)
  else if (node && route === 'note') showNote(node)
  else if (node) showMap(node)
  else if (route === 'map' || route === 'note') missingQuestion()
  else if (route === 'tag' && id) {
    try {
      topicIndex(decodeURIComponent(id))
    } catch {
      location.replace('#brain')
    }
  } else if (current === 'brain') location.replace('#brain')
  else if (current === 'archive') showArchive(id)
  else if (route === 'read') showReading(id)
  else if (investigation) startInvestigation(investigation, step)
  else if (idx >= 0) startModel(idx)
  else if (route === 'simulator' && (id === 'exit-ledger' || id === 'uncertain-choice'))
    startDecision(id, step)
  else if (route === 'simulator' && id === 'rental-access') startRentalAccess(step)
  else if (cycle) startCycle()
  else if (route === 'simulator' && id === 'road-funding') startRoads(step)
  else if (route === 'simulator' && id === 'ecp') startEcp()
  else if (current === 'sources') bibliography()
  else if (current === 'proofs') showProofs()
  else showCatalog(current, id)
}
window.addEventListener('nostr-content', (event) => {
  const [route, id] = location.hash.slice(1).split('/')
  if (!route || route === 'brain') return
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
  } else if (route === 'library' || route === 'saved') showCatalog(route, id)
  else if (route === 'note' || route === 'map') {
    const node = findNote(id)
    stopMap()
    if (!node) missingQuestion()
    else if (route === 'note') showNote(node)
    else showMap(node)
  } else if (route === 'tag' && id) {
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
      showCatalog(current)
    }
  }
})
