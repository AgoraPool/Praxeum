import './style.css'
import './library/library.css'
import './brain/brain.css'
import './shell.css'
import { $, brand, icon } from './shared/ui'
import { dialog, modal } from './shared/modal'
import { installKeys, restorePosition, showKeys } from './shared/keys'
import { openSearch, loadIndex } from './brain/search'
import { brainHome } from './brain/home'
import { syncArticleNotes } from './brain/data'
import { openTranslate } from './translation/panel'
import { startPlatform, publications, watchThread, updateStatus } from './nostr/platform'
import questions from './art/web/questions.json'
import type { Article } from './library/types'

const main = $('#main')
const nav = ['brain', 'simulators', 'proofs', 'archive', 'library'] as const
const labels = ['Brain', 'Simulators', 'Lean proofs', 'Evidence', 'Library']
let current = ''
function header() {
  $('#site-header').innerHTML = `<div class="wrap bar">
    <a class="wordmark" href="#brain" aria-label="Praxeum home">${brand}</a>
    <nav aria-label="Main">${nav.map((s, i) => `<a ${current === s ? 'aria-current="page"' : ''} href="#${s}">${labels[i]}</a>`).join('')}</nav>
    <div class="actions"><button id="quick-find" aria-label="Search Praxeum" title="Search (Ctrl K)">${icon('Search', 19)}</button><button id="translate" title="Translate · Přeložit" aria-label="Translate · Přeložit">${icon('Languages', 20)}<span>EN ↔ CS</span></button><a class="saved-link" aria-label="Saved" title="Saved · g v" href="#saved" ${current === 'saved' ? 'aria-current="page"' : ''}>${icon('Bookmark', 18)}</a>
    <button id="shortcuts" aria-label="Keyboard shortcuts" title="Keyboard shortcuts · ?">${icon('Keyboard', 19)}</button><button id="about" aria-label="About Praxeum" title="About Praxeum">${icon('CircleHelp', 20)}</button></div></div>`
  $('#shortcuts').onclick = showKeys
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

let pages: typeof import('./pages') | undefined
let generation = 0
function home() {
  const live = publications()
  syncArticleNotes([
    ...Array.from(live.values(), (p) => p.article),
    ...(questions as Article[]).filter((q) => !live.has(q.id)),
  ])
  brainHome()
}
function render() {
  const version = ++generation
  pages?.leave()
  if (dialog.open) dialog.close()
  const [route, id, step] = location.hash.slice(1).split('/')
  if (route !== 'read') watchThread()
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

  const index = !route || route === 'brain'
  document.body.classList.toggle('at-home', index)
  const show = () => {
    if (version !== generation) return
    main.removeAttribute('aria-busy')
    if (index) home()
    else pages!.show(current, route, id, step)
    main.focus({ preventScroll: true })
    document.title =
      (document.querySelector('main h1,#model-title')?.textContent || 'Library') + ' · Praxeum'
    updateStatus()
    restorePosition()
  }
  if (index || pages) return show()
  main.setAttribute('aria-busy', 'true')
  void import('./pages').then(
    (module) => {
      pages = module
      show()
    },
    () => {
      if (version !== generation) return
      main.removeAttribute('aria-busy')
      main.innerHTML =
        '<div class="wrap load-failed"><h1>This page could not load</h1><a href="#brain">Back to questions</a> <button id="retry">Reload</button></div>'
      $('#retry').onclick = () => location.reload()
    },
  )
}
window.addEventListener('nostr-content', (event) => {
  if ((event as CustomEvent<boolean>).detail && document.body.classList.contains('at-home')) home()
})
installKeys()
document.addEventListener('pointerover', (event) => {
  if ((event.target as Element).closest('#brain-find,#quick-find')) void loadIndex().catch(() => {})
})
document.body.insertAdjacentHTML('beforeend', '<div id="notice" role="status"></div>')
startPlatform()
window.addEventListener('hashchange', render)
render()
