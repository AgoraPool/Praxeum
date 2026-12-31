import { $, icon, esc } from '../shared/ui'
import { saveButton } from '../library/saved'
import { findNote } from '../brain/data'
import { collection, byNote, editions, counterpart } from './index'
import { labels, lookup, workLink, type Selection } from './search'
import { questions } from '../translation/questions'
import type { Work, Language, Format, Edition } from './types'
import './collection.css'

const right = icon('ArrowRight', 17)
const left = icon('ArrowLeft', 16)
const out = icon('ArrowUpRight', 17)
const paths = {
  book: 'BookOpen',
  paper: 'ScrollText',
  study: 'ChartNoAxesColumn',
  document: 'Landmark',
} as const
const kinds = Object.keys(paths) as Format[]
const blank = (): Selection => ({ q: '', kind: '', lang: '', open: false })
let filters = blank()
const key = 'praxeum.collection.language'
let lang: Language = 'en'
try {
  if (localStorage.getItem(key) === 'cs') lang = 'cs'
} catch {}
const t = (en: string, cs: string) => (lang === 'en' ? en : cs)
const label = (w: Work) => t(labels[w.kind][0], labels[w.kind][1])
const langName = (code: Language) =>
  code === 'en' ? t('English', 'Anglicky') : t('Czech', 'Česky')
const access = (w: Edition) =>
  w.access === 'pdf'
    ? 'PDF'
    : w.access === 'text'
      ? t('Full text', 'Plný text')
      : t('Record', 'Záznam')
const jump = (w: Work) =>
  `<a href="${workLink(w)}"><span lang="${w.lang}">${esc(w.title)}</span>${right}</a>`
const showEdition = (w: Edition, code: Language) =>
  `<a class="source-action" lang="${lang}" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">${w.access === 'record' ? t('View record', 'Otevřít záznam') : w.access === 'pdf' ? t('Open PDF', 'Otevřít PDF') : t('Read source', 'Číst pramen')} · ${langName(code)} ${out}</a>`
const switcher =
  () => `<div class="guide-switch" role="group" aria-label="Guide language · Jazyk průvodce">
  <button lang="en" data-guide="en" aria-pressed="${lang === 'en'}">English</button>
  <button lang="cs" data-guide="cs" aria-pressed="${lang === 'cs'}">Česky</button></div>`
export function linksFromNote(id: string) {
  const links = byNote.get(id)
  if (!links?.length) return ''
  return `<section class="source-links"><h3>From the library</h3><div class="node-links">${links.slice(0, 3).map(jump).join('')}</div>
    ${links.length > 3 ? `<details><summary>${links.length - 3} more sources</summary><div class="node-links">${links.slice(3).map(jump).join('')}</div></details>` : ''}</section>`
}
export function libraryPanel(query: string) {
  const q = query.trim()
  const works = q ? lookup({ q }) : collection
  if (q && !works.length) return ''
  return `<section class="library-portal"><a href="#collection${q ? '/find/' + encodeURIComponent(q) : ''}">
     <span>${icon('LibraryBig', 24)}</span><div><strong>Books &amp; sources</strong><small>${works.length} ${q ? 'matching ' : ''}${works.length === 1 ? 'edition' : 'editions'} · Czech &amp; English</small></div>
     <b>Browse ${right}</b></a>
     ${q ? `<div class="portal-hits">${works.slice(0, 3).map(jump).join('')}</div>` : ''}
    </section>`
}

function list() {
  $('#main').innerHTML = `<div class="wrap collection" lang="${lang}">
    <nav class="work-navigation"><a href="#library">${left} ${t('Library', 'Knihovna')}</a>${switcher()}</nav>
    <div class="collection-heading"><h1>${t('Books &amp; <em>sources</em>', 'Knihy a <em>prameny</em>')}</h1>
    <p>${t('Explore original works, research and historical documents. Each guide connects a source to questions in the Brain.', 'Prozkoumejte původní díla, výzkum a historické dokumenty. Každý průvodce propojuje pramen s otázkami v sekci Brain.')}</p></div>
    <div class="collection-grid"><aside><nav class="format-list" aria-label="${t('Format', 'Formát')}">
    <button data-format="">${icon('LibraryBig', 19)} ${t('All formats', 'Všechny formáty')} <small>${collection.length}</small></button>
    ${kinds.map((k) => `<button data-format="${k}">${icon(paths[k], 19)} ${t({ book: 'Books', paper: 'Papers', study: 'Studies', document: 'Documents' }[k], { book: 'Knihy', paper: 'Odborné články', study: 'Studie', document: 'Dokumenty' }[k])} <small>${collection.filter((w) => w.kind === k).length}</small></button>`).join('')}
    </nav>
    <label class="text-only"><input type="checkbox" id="open-only"> ${t('Full text available', 'Dostupný plný text')}</label>
    <details class="collection-help"><summary>${t('About the catalog', 'O katalogu')}</summary>
     <p>${t('Each guide is available in English and Czech. Use the language filter to choose the source itself. The same work can have separate entries for different editions.', 'Všechny průvodce si můžete přečíst česky i anglicky. Filtr jazyka se vztahuje na samotné zdroje. Různá vydání téhož díla mohou mít vlastní záznamy.')}</p>
     <p>${t('Texts open at the publisher or archive. A record may require a subscription. Some research guides draw on published abstracts. A link can support, qualify or challenge the argument.', 'Text se otevře u vydavatele nebo v archivu. Záznam může vyžadovat předplatné. Některé průvodce vycházejí z publikovaných abstraktů. Zdroj může argument podpořit, upřesnit i zpochybnit.')}</p>
    </details></aside>
    <section>
      <div class="work-filters"><label>${icon('Search', 19)}<input type="search" id="query" autocomplete="off" placeholder="${t('Search titles, authors or ideas…', 'Hledejte názvy, autory či témata…')}" aria-label="${t('Search sources', 'Hledat v pramenech')}"></label>
      <select id="work-language" aria-label="${t('Source language', 'Jazyk zdroje')}"><option value="">${t('All languages', 'Všechny jazyky')}</option><option value="cs">${t('Czech texts', 'České texty')}</option><option value="en">${t('English texts', 'Anglické texty')}</option><option value="both">${t('In both languages', 'V obou jazycích')}</option></select></div>
      <div class="work-count"><span id="work-count" role="status"></span><button id="reset-works">${t('Reset', 'Zrušit filtry')} ${icon('X', 14)}</button></div>
      <div id="work-list"></div>
    </section>
   </div></div>`
  const input = $('#query') as HTMLInputElement
  const filter = $('#work-language') as HTMLSelectElement
  const open = $('#open-only') as HTMLInputElement
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-format]')
  function draw() {
    const works = lookup(filters)
    buttons.forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.format === filters.kind)),
    )
    $('#work-count').textContent = t(
      works.length + ' ' + (works.length === 1 ? 'edition' : 'editions'),
      'Počet vydání · ' + works.length,
    )
    $('#reset-works').hidden = !(filters.q || filters.kind || filters.lang || filters.open)
    $('#work-list').innerHTML =
      works
        .map(
          (w) => `<div class="work-row">
      <a href="${workLink(w)}">
       <div><small>${label(w)} <i>·</i> ${langName(w.lang)} <i>·</i> ${access(w)}${counterpart(w) || w.alternate ? `<b>${icon('Languages', 15)} EN / CS</b>` : ''}</small>
       <strong lang="${w.lang}">${esc(w.title)}</strong><span>${esc(w.author)} · ${esc(w.year)}</span></div></a>
       ${saveButton('collection/' + w.id)}</div>`,
        )
        .join('') ||
      `<p class="works-empty">${t('No matching sources. Try clearing a filter.', 'Žádné zdroje nevyhovují. Zkuste zrušit některý filtr.')}</p>`
  }
  input.value = filters.q
  open.checked = filters.open
  filter.value = filters.lang
  input.oninput = () => {
    filters.q = input.value
    draw()
  }
  filter.onchange = () => {
    filters.lang = filter.value as Selection['lang']
    draw()
  }
  open.onchange = () => {
    filters.open = open.checked
    draw()
  }
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        filters.kind = b.dataset.format as Format | ''
        draw()
      }),
  )
  $('#reset-works').onclick = () => {
    filters = blank()
    input.value = filter.value = ''
    open.checked = false
    draw()
    input.focus()
  }
  draw()
}
function detail(w: Work) {
  const other = counterpart(w)
  const alternate = other || w.alternate
  const second = w.lang === 'cs' ? 'en' : 'cs'
  const questionLinks = w.notes
    .map(
      (id) =>
        `<a href="#note/${id}"><span>${esc(t(findNote(id)!.title, questions[id]))}</span>${right}</a>`,
    )
    .join('')
  const related = collection
    .filter((x) => x !== w && x !== other && x.notes.some((id) => w.notes.includes(id)))
    .sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang))
    .slice(0, 4)
  $('#main').innerHTML = `<div class="wrap collection work-detail" lang="${lang}">
   <nav class="work-navigation"><a href="#collection">${left} ${t('All sources', 'Všechny zdroje')}</a>${switcher()}</nav>
   <div class="edition-grid">
   <article><div class="work-meta">${icon(paths[w.kind], 18)} ${label(w)} · ${langName(w.lang)} · ${esc(w.year)} ${saveButton('collection/' + w.id)}</div>
   <h1 lang="${w.lang}">${esc(w.title)}</h1>
   <p class="writer">${esc(w.author)}</p>
   <p class="edition">${esc(w.publisher)}</p>
   ${showEdition(w, w.lang)}
   <h2>${t('Reading guide', 'Průvodce četbou')}</h2>
   <p class="annotation">${esc(w[lang])}</p>
   ${w.id === 'cz-urza-anarchokapitalismus' || w.id === 'en-rothbard-az' ? `<a class="sections-link" href="#books/${w.id === 'en-rothbard-az' ? 'RPref' : 'U17'}">${icon('BookOpen', 17)} ${t('Explore individual sections', 'Procházet jednotlivé části')} ${right}</a>` : ''}
   ${
     alternate
       ? `<section class="other-edition"><h2>${t('Also available in ' + langName(second), second === 'cs' ? 'Také v češtině' : 'Také v angličtině')}</h2>
    <strong lang="${second}">${esc(alternate.title)}</strong><p>${esc(alternate.publisher)}${other ? ' · ' + esc(other.year) : ''}</p>
    <div>${showEdition(alternate, second)}${other ? `<a href="${workLink(other)}">${t('Edition details', 'O vydání')} ${right}</a>` : ''}</div></section>`
       : ''
   }
    <p class="source-note">${w.access === 'record' ? t('This link opens a catalog record or abstract. The full text may require a subscription.', 'Odkaz vede na záznam nebo abstrakt. Plný text může vyžadovat předplatné.') : t('The text opens on the publisher’s or archive’s site.', 'Text se otevře na stránkách vydavatele nebo archivu.')}</p>
    <button class="passage-tool" id="translate-source">${icon('Languages', 17)} ${t('Translate a passage', 'Přeložit úryvek')}</button>
   </article>
   <aside><h2>${t('In the Brain', 'Otázky v sekci Brain')}</h2><div class="edition-questions">${questionLinks}</div>
    ${related.length ? `<h2>${t('Related reading', 'Související četba')}</h2><div class="other-works">${related.map(jump).join('')}</div>` : ''}
   </aside></div></div>`
  $('#translate-source').onclick = () => $('#translate').click()
}
export function showCollection(id?: string, query?: string) {
  if (id === 'find' && query) {
    try {
      filters = { ...blank(), q: decodeURIComponent(query) }
    } catch {
      filters = blank()
    }
    history.replaceState(history.state, '', '#collection')
  }
  const work = id && editions.get(id)
  function show() {
    if (work) detail(work)
    else list()
    document.querySelectorAll<HTMLButtonElement>('[data-guide]').forEach(
      (b) =>
        (b.onclick = () => {
          lang = b.dataset.guide as Language
          try {
            localStorage.setItem(key, lang)
          } catch {}
          show()
          document
            .querySelector<HTMLButtonElement>('[data-guide="' + lang + '"]')
            ?.focus({ preventScroll: true })
          document.title = $('.collection h1').textContent + ' · Praxeum'
        }),
    )
  }
  show()
}
