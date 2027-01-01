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
import { watchThread, updateStatus, publications } from './nostr/platform'
import { prepareEditions, editionLanguage } from './library/catalog'
import { localize } from './translation/language'
import { showWikiStudio } from './nostr/wikiStudio'
import { refreshComments } from './nostr/comments'
import { changeSaved } from './library/saved'

import { showMap, stopMap, showNote, topicIndex, missingQuestion } from './brain/brain'
import { questionIndex } from './brain/home'
import { guideIndex, showDebate } from './brain/guide'
import { showClaims } from './brain/claims'
import { bookIndex } from './brain/books'
import { critiqueIndex } from './brain/critiques'
import { findNote } from './brain/data'
import { showArchive } from './brain/archive'
import { showDefinitions } from './glossary/view'
import './glossary/links'
import './library/reading.css'

let studio: typeof import('./nostr/studio') | undefined
export function prepare(route: string) {
  if (route === 'studio' && !studio)
    return import('./nostr/studio').then((module) => {
      studio = module
    })
  return prepareEditions()
}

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
  studio?.leaveStudio()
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
  if (route === 'studio') studio!.showStudio(id, step)
  else if (route === 'studio-wiki') showWikiStudio(id)
  else if (route === 'definitions' && id && articleById('definition-' + id))
    showReading('definition-' + id)
  else if (route === 'definitions') showDefinitions()
  else if (route === 'brain' && id === 'questions') questionIndex()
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
window.addEventListener('praxeum-language', () => {
  if (document.body.classList.contains('at-entrance')) return
  const request = prepareEditions()
  if (!request) return switchContent()
  void request.then(() => {
    if (editionLanguage() === 'cs') {
      switchContent()
      localize()
    }
  })
})
function switchContent() {
  const [route, id, step] = location.hash.slice(1).split('/')
  if (!route || route.startsWith('studio') || document.body.classList.contains('at-entrance'))
    return
  refreshCatalog()
  if (route === 'brain' && id === 'questions') return questionIndex()
  if (route === 'definitions' && id && articleById('definition-' + id))
    return showReading('definition-' + id)
  if (route === 'read') {
    const draft = document.querySelector<HTMLTextAreaElement>('#comment-body')?.value
    const lead = main.querySelector('.reader .lead')
    showReading(id)
    const next = main.querySelector('.reader .lead')
    if (lead && next) {
      lead.setAttribute('data-written', next.getAttribute('data-written') ?? 'en')
      lead.replaceChildren(...next.childNodes)
      next.replaceWith(lead)
    }
    const comment = document.querySelector<HTMLTextAreaElement>('#comment-body')
    if (comment && draft) comment.value = draft
    updateStatus()
  } else if (route === 'library' || route === 'saved') showCatalog(route, id)
  else if (route === 'note' || route === 'map') {
    const n = findNote(id)
    stopMap()
    if (n) route === 'note' ? showNote(n) : showMap(n)
  } else if (publications('cs').size || publications('en').size) {
    // Re-render signed variants only. Keep an active model and all filters intact.
    if (route === 'studies' && id) showStudies(id)
    else if (route === 'books' && id) bookIndex(id)
    else if (route === 'archive' && id) showArchive(id)
    else if (route === 'collection' && id) showCollection(id, step)
    else if (route === 'claims') showClaims(id, step)
    else if (route === 'debate') showDebate(id, step)
    else if (route === 'debates') guideIndex()
    else if (route === 'critiques') critiqueIndex()
  }
}
window.addEventListener('nostr-content', (event) => {
  const [route, id, step] = location.hash.slice(1).split('/')
  if (!route || document.body.classList.contains('at-entrance')) return
  const changed = (event as CustomEvent<boolean>).detail
  const previous = id && route === 'read' ? articleById(id) : undefined
  if (changed) refreshCatalog()
  if (route === 'read' && (!changed || previous === articleById(id))) return refreshComments(id)
  if (route === 'definitions' && id && !changed) return refreshComments('definition-' + id)
  if (!changed) return
  if (route === 'brain' && id === 'questions') return questionIndex()
  if (route === 'definitions' && id)
    return articleById('definition-' + id) ? showReading('definition-' + id) : showDefinitions()
  if (route === 'studio-wiki') return
  if (route === 'studio') return studio?.refreshStudio()
  // Keep the current reading position and input when a revision arrives.
  const active = document.activeElement
  const input = document.querySelector<HTMLInputElement>('#query')
  const field =
    active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? active : null
  const y = window.scrollY
  if (route === 'read') showReading(id)
  else if (route === 'studies') showStudies(id)
  else if (route === 'books') bookIndex(id)
  else if (route === 'archive') showArchive(id)
  else if (route === 'collection') showCollection(id, step)
  else if (route === 'claims') showClaims(id, step)
  else if (route === 'debate') showDebate(id, step)
  else if (route === 'debates') guideIndex()
  else if (route === 'critiques') critiqueIndex()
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
