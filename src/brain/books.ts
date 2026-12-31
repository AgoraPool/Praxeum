import { studyById } from '../studies/index'
import { $, esc, icon } from '../shared/ui'
import { cover, normalize } from '../library/catalog'
import { searchCzech } from '../translation/language'
import { bookById, bookName, bookRows, type BookRow } from './bookData'
import { findNote, evidence } from './data'
import { isFaq } from './sections'
import './books.css'

const arrow = icon('ArrowRight', 16)
const status = { N: 'New topic', P: 'Previously partial', E: 'Already covered' }
const collections = [
  { key: 'all', title: 'Both books', rows: bookRows },
  { key: 'U', title: 'Urza', rows: bookRows.filter((r) => r.id.startsWith('U')) },
  { key: 'R', title: 'Rothbard', rows: bookRows.filter((r) => r.id.startsWith('R')) },
  { key: 'faq', title: 'Urza’s FAQ', rows: bookRows.filter((r) => isFaq(r.id)) },
]
const previousCount = (s: string) => bookRows.filter((r) => r.previous === s).length
const chapter = (r: BookRow) => (r.id.startsWith('R') ? 'Rothbard' : 'Urza')
const route = (row: BookRow) => '#books/' + row.id
const searchIndex = new Map(
  bookRows.map((r) => [
    r.id,
    normalize(
      [
        r.title,
        r.original,
        bookName(r.id),
        chapter(r),
        r.argument,
        r.examination,
        r.locator,
        findNote(r.question)!.title,
        ...Object.keys(r.references ?? {}),
      ].join(' '),
    ),
  ]),
)

export function bookLinks(question: string) {
  const links = bookRows.filter((r) => r.question === question)
  if (!links.length) return ''
  return `<details class="book-backlinks"><summary>${icon('BookOpen', 16)} Book references (${links.length}) ${icon('ChevronDown', 15)}</summary>
    <div class="node-links">${links.map((r) => `<a href="${route(r)}"><span>${esc(r.title)}<small>${chapter(r)} · ${r.locator}</small></span>${arrow}</a>`).join('')}</div>
    <a href="#books">Full book index ${arrow}</a></details>`
}

function details(row: BookRow) {
  const n = findNote(row.question)!
  const study = studyById.get(row.id)
  const refs = Object.entries(row.references ?? {})
  const total = refs.reduce((sum, [, pages]) => sum + pages.length, 0)
  const rothbard = row.id.startsWith('R')
  const homepage = rothbard ? 'https://mises.org/library/book/rothbard-z' : 'https://kniha.urza.cz/'
  const records = evidence.filter((r) => r.notes.includes(n.id))
  return `<div class="folio-source">
    <span class="engraved-seal" aria-hidden="true"><span class="seal-print">${cover(rothbard ? 'praxeology' : 'ancap')}</span></span>
    <div><a href="${homepage}" target="_blank" rel="noopener noreferrer">${bookName(row.id)} ${icon('ArrowUpRight', 14)}</a>
    <small>${row.locator} · ${status[row.previous]}</small></div>
    <button id="copy-section" title="Copy section link" aria-label="Copy section link">${icon('Link', 17)}</button></div>
    <h2 tabindex="-1">${esc(row.title)}</h2>
    ${row.original ? `<p class="folio-original" ${rothbard ? '' : 'lang="cs"'}>${esc(row.original)}</p>` : ''}
    <h3>The argument</h3><p>${esc(row.argument)}</p>
    <h3>Critical reading</h3><p>${esc(row.examination)}</p>
    ${study ? `<a class="folio-study" href="#studies/${row.id}">${icon('BookOpen', 16)} <span>In depth · ${esc(study[1])}</span> ${arrow}</a>` : ''}
    <a class="folio-question" href="#note/${n.id}"><span><small>Explore the objection · ${n.level}</small>${esc(n.title)}</span>${arrow}</a>
    ${
      refs.length
        ? `<details class="folio-references"><summary>Original works and pages (${total})</summary>
      <p>Page references follow the editions cited in the anthology. A repeated page can refer to different passages.</p>
      <dl>${refs.map(([book, pages]) => `<dt>${esc(book)}</dt><dd>${pages.map(esc).join(' · ')}</dd>`).join('')}</dl></details>`
        : ''
    }
    ${
      records.length
        ? `<details class="folio-references"><summary>Evidence for the related question (${records.length})</summary>
      <div class="node-links">${records.map((r) => `<a href="#archive/${r.id}">${esc(r.title)} ${arrow}</a>`).join('')}</div></details>`
        : ''
    }`
}

export function bookIndex(id?: string) {
  const requested = id && bookById.get(id)
  let collection = collections.find((c) => c.key === (id === 'faq' ? 'faq' : 'all'))!
  let active = requested || collection.rows[0]
  $('#main').innerHTML = `<div class="wrap cortex book-index">
    <a class="up-link" href="#brain/questions">${icon('ArrowLeft', 15)} All questions</a>
    <div class="folio-heading"><h1>The book <em>index</em></h1>
      <p>Follow a passage from Urza or Rothbard to its argument, the strongest objection and the evidence behind the reply.</p></div>
    <div class="folio-tools">
      <div class="folio-tabs" role="group" aria-label="Browse by book">
        ${collections.map((c) => `<button data-book="${c.key}">${c.title} <small>${c.rows.length}</small></button>`).join('')}
      </div>
      <details class="folio-method"><summary>How we assessed coverage</summary>
        <p>Compared with version 6 of the Brain, ${previousCount('N')} sections introduced new topics, ${previousCount('P')} had partial answers and ${previousCount('E')} already had substantial answers. The labels describe earlier coverage. Evidence quality is a separate question.</p>
        <p>We use the printed pages of Urza’s 2018 Czech edition, including the 23 questions in his FAQ. We index all 282 alphabetical entries in <i>Rothbard A to Z</i>, David Gordon’s preface and Edward W. Fuller’s introduction. The anthology’s copyright is 2018. The Mises Institute lists it online in 2019.</p>
        <p>The <a href="#studies">argument studies</a> revisit every partial and new topic in depth. Each unit gets a brief paraphrase and our critical reading. Repeated arguments share a question. Individual quotations, endnotes and acknowledgments are outside this count.</p>
      </details>
    </div>
    <div class="folio-layout"><section class="folio-nav" aria-label="Find a section">
      <label class="folio-search">${icon('Search', 18)}<input id="query" type="search" autocomplete="off" placeholder="Search sections…" aria-label="Search book entries"></label>
      <div class="folio-sort"><span id="folio-count" role="status"></span>
        <div class="brain-picker"><select id="book-status" aria-label="Previous coverage">
          <option value="">All coverage</option>${Object.entries(status)
            .map(([v, label]) => `<option value="${v}">${label}</option>`)
            .join('')}
        </select>${icon('ChevronDown', 15)}</div>
      </div>
      <nav id="folio-list" aria-label="Sections"></nav></section>
      <article id="folio-body" aria-label="Book section"></article>
    </div>
  </div>`
  const query = $('#query') as HTMLInputElement
  const filter = $('#book-status') as HTMLSelectElement
  const list = $('#folio-list')
  const body = $('#folio-body')
  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-book]')

  function show(row: BookRow, navigate = false) {
    active = row
    body.innerHTML = details(row)
    body.dataset.section = row.id
    list.querySelector('[aria-current]')?.removeAttribute('aria-current')
    const link = list.querySelector<HTMLAnchorElement>('[href="' + route(row) + '"]')!
    link.setAttribute('aria-current', 'page')
    const delta = link.getBoundingClientRect().top - list.getBoundingClientRect().top
    if (delta < 0 || delta + link.offsetHeight > list.clientHeight)
      list.scrollTop += delta - (list.clientHeight < 180 ? 0 : list.clientHeight / 3)
    if (navigate) {
      history.pushState(null, '', route(row))
      body.querySelector('h2')!.focus({ preventScroll: true })
      if (window.matchMedia('(max-width: 760px)').matches) body.scrollIntoView({ block: 'start' })
    }
    const copy = $('#copy-section')
    copy.onclick = async () => {
      const address = new URL(route(row), location.href).href
      try {
        await navigator.clipboard.writeText(address)
        copy.innerHTML = icon('Check', 17) + ' Copied'
      } catch {
        window.prompt('Copy section link', address)
      }
    }
  }

  function draw(update = true) {
    const words = normalize(query.value).split(' ').filter(Boolean)
    const result = collection.rows.filter(
      (r) =>
        (!filter.value || r.previous === filter.value) &&
        words.every(
          (w) => searchIndex.get(r.id)!.includes(w) || normalize(searchCzech(r.title)).includes(w),
        ),
    )
    for (const t of tabs) t.setAttribute('aria-pressed', String(t.dataset.book === collection.key))
    $('#folio-count').textContent =
      result.length + ' ' + (result.length === 1 ? 'section' : 'sections')
    list.innerHTML = result
      .map(
        (r) =>
          `<a href="${route(r)}"><span>${esc(r.title)}<small>${chapter(r)} · ${r.locator}</small></span>${arrow}</a>`,
      )
      .join('')
    if (!result.length) {
      body.removeAttribute('data-section')
      body.innerHTML =
        '<h2>No matching sections</h2><p>Try a shorter phrase or search both books.</p><button id="clear-books">Clear filters</button>'
      $('#clear-books').onclick = () => {
        query.value = filter.value = ''
        collection = collections[0]
        draw()
        query.focus()
      }
      return
    }
    show(result.includes(active) ? active : result[0])
    if (update) history.replaceState(history.state, '', route(active))
  }
  query.oninput = filter.onchange = () => draw()
  tabs.forEach((tab, i) => {
    tab.onclick = () => {
      collection = collections[i]
      draw()
    }
  })
  list.onclick = (e) => {
    const target = (e.target as Element).closest('a')
    if (!target || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    e.preventDefault()
    const row = bookById.get(target.hash.slice('#books/'.length))!
    show(row, true)
  }
  draw(false)
}
