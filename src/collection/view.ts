import { $, icon, esc } from '../shared/ui'
import { saveButton } from '../library/saved'
import { findNote } from '../brain/data'
import { textByWork, versionLabels } from '../brain/fullText'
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
const formats = {
  book: 'Books',
  paper: 'Papers',
  study: 'Studies',
  document: 'Documents',
}
const blank = (): Selection => ({ q: '', kind: '', lang: '', open: false })
let filters = blank()
const language = (): Language => (document.documentElement.lang === 'cs' ? 'cs' : 'en')

// Keep the publisher's text in its original language. Only the editorial guides,
// question links and counts have their own translations outside the UI dictionary.
function bilingual(en: string, cs: string) {
  const attr = (value: string) => esc(value).replaceAll('"', '&quot;')
  return `<span translate="no" data-library-en="${attr(en)}" data-library-cs="${attr(cs)}">${esc(language() === 'cs' ? cs : en)}</span>`
}
window.addEventListener('praxeum-language', () => {
  const key = language() === 'cs' ? 'libraryCs' : 'libraryEn'
  document.querySelectorAll<HTMLElement>('[data-library-en]').forEach((el) => {
    el.textContent = el.dataset[key]!
  })
})

const langName = (code: Language) => (code === 'en' ? 'English' : 'Czech')
const access = (w: Work) => {
  const format = textByWork.get(w.id)?.format ?? w.access
  return format === 'pdf' ? 'PDF' : format === 'text' ? 'Full text' : 'Record'
}
const jump = (w: Work) =>
  `<a href="${workLink(w)}"><span translate="no" lang="${w.lang}">${esc(w.title)}</span>${right}</a>`
const showEdition = (w: Edition, code: Language) =>
  `<a class="source-action" href="${esc(w.url)}" target="_blank" rel="noopener noreferrer">${w.access === 'record' ? 'View record' : w.access === 'pdf' ? 'Open PDF' : 'Read source'} · ${langName(code)} ${out}</a>`
export function linksFromNote(id: string) {
  const links = byNote.get(id)
  if (!links?.length) return ''
  return `<section class="source-links"><h3>From the library</h3><div class="node-links">${links.slice(0, 3).map(jump).join('')}</div>
    ${links.length > 3 ? `<details><summary>${bilingual(links.length - 3 + ' more sources', 'Další zdroje · ' + (links.length - 3))}</summary><div class="node-links">${links.slice(3).map(jump).join('')}</div></details>` : ''}</section>`
}
export function libraryPanel(query: string) {
  const q = query.trim()
  const works = q ? lookup({ q }) : collection
  if (q && !works.length) return ''
  return `<section class="library-portal"><a href="#collection${q ? '/find/' + encodeURIComponent(q) : ''}">
     <span>${icon('LibraryBig', 24)}</span><div><strong>Books &amp; sources</strong><small>${bilingual(
       `${works.length} ${q ? 'matching ' : ''}${works.length === 1 ? 'edition' : 'editions'} · Czech & English`,
       `${q ? 'Nalezená vydání' : 'Počet vydání'} · ${works.length} · česky a anglicky`,
     )}</small></div>
     <b>Browse ${right}</b></a>
     ${q ? `<div class="portal-hits">${works.slice(0, 3).map(jump).join('')}</div>` : ''}
    </section>`
}

function list() {
  $('#main').innerHTML = `<div class="wrap collection">
    <nav class="work-navigation"><a href="#library">${left} Library</a></nav>
    <div class="collection-heading"><h1>Books &amp; <em>sources</em></h1>
    <p>Explore original works, research and historical documents. Each guide connects a source to questions in the Brain.</p></div>
    <div class="collection-grid"><aside><nav class="format-list" aria-label="Format">
    <button data-format="">${icon('LibraryBig', 19)} All formats <small>${collection.length}</small></button>
    ${kinds.map((k) => `<button data-format="${k}">${icon(paths[k], 19)} ${formats[k]} <small>${collection.filter((w) => w.kind === k).length}</small></button>`).join('')}
    </nav>
    <label class="text-only"><input type="checkbox" id="open-only"> Full text available</label>
    <details class="collection-help"><summary>About the catalog</summary>
     <p>Each guide is available in English and Czech. Use the language filter to choose the source itself. The same work can have separate entries for different editions.</p>
     <p>Texts open at the publisher or archive. A record may require a subscription. Some research guides draw on published abstracts. A link can support, qualify or challenge the argument.</p>
    </details></aside>
    <section>
      <div class="work-filters"><label>${icon('Search', 19)}<input type="search" id="query" autocomplete="off" placeholder="Search titles, authors or ideas…" aria-label="Search sources"></label>
      <select id="work-language" aria-label="Source language"><option value="">All languages</option><option value="cs">Czech texts</option><option value="en">English texts</option><option value="both">In both languages</option></select></div>
      <div class="work-count"><span id="work-count" role="status"></span><button id="reset-works">Reset ${icon('X', 14)}</button></div>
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
    $('#work-count').innerHTML = bilingual(
      works.length + ' ' + (works.length === 1 ? 'edition' : 'editions'),
      'Počet vydání · ' + works.length,
    )
    $('#reset-works').hidden = !(filters.q || filters.kind || filters.lang || filters.open)
    $('#work-list').innerHTML =
      works
        .map(
          (w) => `<div class="work-row">
      <a href="${workLink(w)}">
       <div><small>${labels[w.kind][0]} <i>·</i> ${langName(w.lang)} <i>·</i> ${access(w)}${counterpart(w) || w.alternate ? `<b translate="no">${icon('Languages', 15)} EN / CS</b>` : ''}</small>
       <strong translate="no" lang="${w.lang}">${esc(w.title)}</strong><span translate="no">${esc(w.author)} · ${esc(w.year)}</span></div></a>
       ${saveButton('collection/' + w.id)}</div>`,
        )
        .join('') || `<p class="works-empty">No matching sources. Try clearing a filter.</p>`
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
  const checked = textByWork.get(w.id)
  const other = counterpart(w)
  const alternate = other || w.alternate
  const second = w.lang === 'cs' ? 'en' : 'cs'
  const questionLinks = w.notes
    .map(
      (id) => `<a href="#note/${id}">${bilingual(findNote(id)!.title, questions[id])}${right}</a>`,
    )
    .join('')
  const lang = language()
  const related = collection
    .filter((x) => x !== w && x !== other && x.notes.some((id) => w.notes.includes(id)))
    .sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang))
    .slice(0, 4)
  $('#main').innerHTML = `<div class="wrap collection work-detail">
   <nav class="work-navigation"><a href="#collection">${left} All sources</a></nav>
   <div class="edition-grid">
   <article><div class="work-meta">${icon(paths[w.kind], 18)} ${bilingual(`${labels[w.kind][0]} · ${langName(w.lang)} · ${w.year}`, `${labels[w.kind][1]} · ${w.lang === 'en' ? 'anglicky' : 'česky'} · ${w.year}`)} ${saveButton('collection/' + w.id)}</div>
   <h1 translate="no" lang="${w.lang}">${esc(w.title)}</h1>
   <p class="writer" translate="no">${esc(w.author)}</p>
   <p class="edition" translate="no">${esc(w.publisher)}</p>
   ${checked && checked.url !== w.url ? showEdition({ ...w, url: checked.url, access: checked.format }, w.lang) : showEdition(w, w.lang)}
   ${
     checked
       ? `<p class="source-note"><span>${versionLabels[checked.version]}</span> · <span>${esc(checked.locator[0])}</span></p>
   <a class="sections-link" href="#claims/review/${checked.id}">${esc(checked.heading[0])} ${right}</a>`
       : ''
   }
   <h2>Reading guide</h2>
   <p class="annotation">${bilingual(w.en, w.cs)}</p>
   ${w.id === 'cz-urza-anarchokapitalismus' || w.id === 'en-rothbard-az' ? `<a class="sections-link" href="#books/${w.id === 'en-rothbard-az' ? 'RPref' : 'U17'}">${icon('BookOpen', 17)} Explore individual sections ${right}</a>` : ''}
   ${
     alternate
       ? `<section class="other-edition"><h2>Also available in ${langName(second)}</h2>
    <strong translate="no" lang="${second}">${esc(alternate.title)}</strong><p translate="no">${esc(alternate.publisher)}${other ? ' · ' + esc(other.year) : ''}</p>
    <div>${showEdition(alternate, second)}${other ? `<a href="${workLink(other)}">Edition details ${right}</a>` : ''}</div></section>`
       : ''
   }
    ${checked && checked.url !== w.url ? showEdition(w, w.lang) : ''}
    <p class="source-note">${w.access === 'record' ? 'This link opens a catalog record or abstract. The full text may require a subscription.' : 'The text opens on the publisher’s or archive’s site.'}</p>
   </article>
   <aside><h2>In the Brain</h2><div class="edition-questions">${questionLinks}</div>
    ${related.length ? `<h2>Related reading</h2><div class="other-works">${related.map(jump).join('')}</div>` : ''}
   </aside></div></div>`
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
  if (work) detail(work)
  else list()
}
