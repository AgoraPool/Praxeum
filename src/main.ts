import './style.css'
import './library/library.css'
import './brain/brain.css'
import './shell.css'
import './entrance.css'
import { $, brand, icon } from './shared/ui'
import { dialog, modal } from './shared/modal'
import {
  destinationLink,
  destinations,
  installKeys,
  keycaps,
  restorePosition,
  showKeys,
} from './shared/keys'
import { openSearch, loadIndex } from './brain/search'
import { brainHome, premiseList, refreshPremises } from './brain/entrance'
import { pathAt } from './library/path'
import { installLanguage, languageSwitch, localize, loadCzech } from './translation/language'
import { startPlatform, watchThread, updateStatus } from './nostr/platform'

const main = $('#main')
const nav = ['brain', 'library', 'definitions', 'simulators', 'proofs', 'archive'] as const
let current = ''
function navigation() {
  const primary = ['d', 'r', 'w', 'm', 's', 'p']
  const links = primary.map(destinationLink).join('')
  const more = Object.keys(destinations)
    .filter((k) => !primary.includes(k))
    .map(destinationLink)
    .join('')
  modal(
    'navigation',
    'Explore',
    `<nav aria-label="Main">${links}<details><summary>More tools</summary><div>${more}</div></details></nav>
    <button class="menu-keys">${icon('Keyboard')} Keyboard shortcuts ${keycaps('?')}</button>`,
  )
  const menu = $('.navigation-modal nav')
  dialog.addEventListener('close', () => menu.remove(), { once: true })
  menu.onclick = (event) => {
    if ((event.target as Element).closest('a')) dialog.close()
  }
  $('.menu-keys').onclick = () => {
    dialog.close()
    showKeys()
  }
}
function header(index: boolean) {
  $('#site-header').innerHTML = `<div class="wrap bar">
    <a class="wordmark" href="#brain" aria-label="Praxeum home">${brand}</a>
    <div class="actions">
      ${
        index
          ? ''
          : `<a class="nav-debate" href="#debate">Debate</a>
      <button id="quick-find" aria-label="Search Praxeum" title="Search (Ctrl K)">${icon('Search', 19)}</button>`
      }
      ${languageSwitch()}
      <a class="saved-link" aria-label="Saved" title="Saved · g v" href="#saved" ${current === 'saved' ? 'aria-current="page"' : ''}>${icon('Bookmark', 18)}</a>
      <button id="navigation" aria-label="Open menu" aria-haspopup="dialog" title="Menu"><svg width="24" height="20" viewBox="0 0 24 20" aria-hidden="true"><path stroke="currentColor" stroke-width="1.5" d="M1 6h22M1 14h22"/></svg></button>
      <button id="about" hidden>About Praxeum</button>
    </div></div>`
  $('#navigation').onclick = navigation
  if (!index) $('#quick-find').onclick = () => openSearch()
  $('#about').onclick = () => {
    if (!pages) void import('./glossary/links').then(() => localize())
    modal(
      'help',
      'About Praxeum',
      `<article class="manual">
    <h3>Our mission</h3>
    <p>We want anyone with a question about anarcho-capitalism to find a clear, well-sourced answer in one place. Our second goal is to build the largest publicly accessible collection of libertarian and anarcho-capitalist books, original texts, historical sources and research studies in Czech and English.</p>
    <h3>Reading in Czech and English</h3>
    <p>Hover over a dotted underline or focus the term with Tab for a short definition. Follow the link for examples and related arguments. Press G then W to open Definitions.</p>
    <p>Choose CZ or ENG at the top of any page. The language applies throughout Praxeum. Catalog filters still refer to the language of the original source.</p>
    <p>Some passages are machine translated. Check the original before quoting. New articles and comments can use a local language pack from Mozilla. External documents open in the original language.</p>
    <h3>Follow an objection</h3><p data-cs="V debatě zvolte filozofii, teorii nebo praxi. Vyberte první tvrzení, o kterém pochybujete, a námitku, která nejlépe vyjadřuje váš nesouhlas. V nabídce Vaše cesta se vrátíte ke kterékoli předchozí otázce. Odkaz na námitku uchovává i cestu, která k ní vedla.">Start the debate with philosophy, theory or practice. Pick the first claim you question, then choose the objection that best expresses your disagreement. Open Your path to revisit an earlier question. Sharing the link preserves the route you took.</p><h3>A library of arguments</h3><p>Praxeum explores Austrian economics and libertarian ideas, including anarcho-capitalism. Authors within these traditions disagree. Each reading separates its case from the evidence and objections a reader can use to test it.</p>
    <h3>Read an argument study</h3><p>Choose Argument studies to find a passage in Urza or Rothbard and follow its challenge, reply and sources. Filter by subject or show only cases with a checked Lean theorem.</p>
    <h3>Examine a critique</h3><p>Choose Common critiques from the homepage menu to look up objections in everyday language. Each question offers a short answer, a stronger formulation, a way to test it and a reading with sources.</p><h3>Try a guided debate</h3><p>Choose Guided debates from the homepage menu. Test several answers and follow the evidence behind each one. The app remembers your choices locally when storage is available. A shared link includes only the case.</p>
    <h3>Find a question</h3><p data-cs="Klávesou / otevřete vyhledávání podle tématu, autora či otázky. Zkuste třeba „silnice“, „duševní vlastnictví“, „Walmart“ nebo „Cybersyn“. Záložky se ukládají do tohoto prohlížeče.">Press / to search by topic, author, or question. Try “roads”, “intellectual property”, “Walmart”, or “Cybersyn”. Save items with the bookmark icon. Your selections stay in this browser when local storage is available.</p>
    <h3>Read the sources</h3><p>Numbered citations point to the source notes below each reading. Articles are original educational syntheses. The paper format gives a longer research discussion. None of the site's own readings has been peer reviewed.</p>
    <h3>Read and comment on Nostr</h3><p>The library checks its configured relay for signed articles and public comments. Open a signed article’s byline to inspect its author and address. A NIP-07 browser extension can sign a comment with your account. The bundled readings and models work offline.</p>
    <h3>Test a model</h3><p>Interactive charts use tables computed by Lean 4. Each proof establishes a mathematical implication under stated assumptions. Real-world applicability and ethical premises both need separate arguments.</p></article>`,
    )
  }
}

let pages: typeof import('./pages') | undefined
let generation = 0
function home() {
  if (location.hash === '#debate' || pathAt(location.hash)) premiseList()
  else brainHome()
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
          : route === 'studio' ||
              route === 'studio-wiki' ||
              route === 'saved' ||
              nav.some((n) => n === route)
            ? route
            : 'brain'
  document.body.classList.toggle('in-brain', current === 'brain')
  const index = !route || (route === 'brain' && !id)
  const debate = location.hash === '#debate' || !!pathAt(location.hash)
  const questions = route === 'brain' && id === 'questions'
  document.body.classList.toggle('at-home', index || debate || questions)
  document.body.classList.toggle('at-entrance', index || debate)
  header(index)
  const show = () => {
    if (version !== generation) return
    main.removeAttribute('aria-busy')
    if (index || debate) home()
    else pages!.show(current, route, id, step)
    main.focus({ preventScroll: true })
    document.title =
      (document.querySelector('main h1,#model-title')?.textContent || 'Library') + ' · Praxeum'
    updateStatus()
    if (document.documentElement.lang === 'cs') localize()
    restorePosition()
  }
  if (index || debate) return show()
  if (document.documentElement.lang === 'cs') void loadCzech()
  main.setAttribute('aria-busy', 'true')
  const load = pages ? Promise.resolve(pages) : import('./pages')
  void load
    .then((module) => {
      pages = module
      return pages.prepare(route)
    })
    .then(show, () => {
      if (version !== generation) return
      main.removeAttribute('aria-busy')
      main.innerHTML =
        '<div class="wrap load-failed"><h1>This page could not load</h1><a href="#brain/questions">Back to questions</a> <button id="retry">Reload</button></div>'
      $('#retry').onclick = () => location.reload()
    })
}
window.addEventListener('praxeum-language', refreshPremises)
window.addEventListener('nostr-content', (event) => {
  if ((event as CustomEvent<boolean>).detail) refreshPremises()
})
$('.skip').onclick = (event) => {
  event.preventDefault()
  main.focus()
}
// NIP-73 strips fragments from URL identifiers. Resolve a stable web
// identifier to the ordinary reader route before recording keyboard history.
const landing = new URL(location.href)
const article = landing.searchParams.get('article')
if (!landing.hash && article && /^[a-z0-9][a-z0-9-]{0,79}$/.test(article)) {
  landing.searchParams.delete('article')
  landing.hash = 'read/' + article
  history.replaceState(history.state, '', landing)
}
installLanguage()
installKeys()
document.addEventListener('pointerover', (event) => {
  if ((event.target as Element).closest('#brain-find,#quick-find')) void loadIndex().catch(() => {})
})
document.body.insertAdjacentHTML('beforeend', '<div id="notice" role="status"></div>')
startPlatform()
window.addEventListener('hashchange', render)
render()
