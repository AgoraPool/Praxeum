import { $, esc, icon } from '../shared/ui'
import { cover, normalize } from '../library/catalog'
import { saveButton } from '../library/saved'
import { bookById, bookName } from '../brain/bookData'
import { findNote } from '../brain/data'
import { fields, fieldById, studies, studyById } from './index'
import { byQuestion, citations, reference } from './references'
import type { Study } from './types'
import { examples } from './examples'
import './studies.css'

const arrow = icon('ArrowRight', 16)
const back = icon('ArrowLeft', 16)
const shortBook = (id: string) => (id.startsWith('R') ? 'Rothbard' : 'Urza')
const url = (id: string) => '#studies/' + id
const medallion = (art: string) =>
  `<span class="engraved-seal" aria-hidden="true"><span class="seal-print">${cover(art)}</span></span>`
const first = [
  'U75',
  'R170',
  'R6',
  'R10',
  'R58',
  'R278',
  'U202',
  'R139',
  'R219',
  'R111',
  'U185',
  'R64',
]
const order = (id: string) => (first.includes(id) ? first.indexOf(id) : first.length)
const ordered = [...studies].sort((a, b) => order(a[0]) - order(b[0]))
const withProof = studies.filter((s) => s[7]).length
const studyInfo = studies.map((s) => {
  const [id, title, reasoning, challenge, reply, test, keys, proof] = s
  const row = bookById.get(id)!
  const refs = keys.map(reference)
  return {
    id,
    title,
    url: url(id),
    kind: 'Study',
    tags: [
      row.title,
      row.original,
      shortBook(id),
      fieldById.get(id)!.title,
      proof,
      ...refs.map((r) => r.author + ' ' + r.title),
    ].join(' '),
    body: [reasoning, challenge, reply, test].join(' '),
  }
})
export const studySearch = studyInfo
const textById = new Map(
  studyInfo.map((r) => [r.id, normalize([r.id, r.title, r.tags, r.body].join(' '))]),
)
let group = -1,
  book = '',
  query = '',
  proofs = false
const rowLink = ([id, title]: Study) =>
  `<a href="${url(id)}"><span>${esc(title)}</span>${arrow}</a>`
export function studyBanner() {
  return `<a class="study-banner" href="#studies">
  ${medallion('praxeology')}<span><strong>Argument studies</strong><small>Explore ${studies.length} arguments from Urza and Rothbard, with academic objections and replies.</small></span>
  <span>Browse studies ${arrow}</span></a>`
}
export function questionStudies(note: string) {
  const list = byQuestion.get(note)
  if (!list) return ''
  return `<section class="study-follow"><h3>In depth</h3><div class="node-links">${list.slice(0, 3).map(rowLink).join('')}</div>
    ${list.length > 3 ? `<details><summary>${list.length - 3} more studies</summary><div class="node-links">${list.slice(3).map(rowLink).join('')}</div></details>` : ''}</section>`
}
function matching() {
  const words = normalize(query).split(' ').filter(Boolean)
  return ordered.filter(
    ([id, , , , , , , proof]) =>
      (group < 0 || fieldById.get(id) === fields[group]) &&
      (!book || id.startsWith(book)) &&
      (!proofs || proof) &&
      words.every((w) => textById.get(id)!.includes(w)),
  )
}
function index() {
  $('#main').innerHTML = `<div class="wrap cortex study-index">
  <a href="#brain" class="up-link">${back} All questions</a>
  <div class="folio-heading"><h1>Argument <em>studies</em></h1>
   <p>Start with a claim from either book. Examine the strongest challenge, check the evidence and see which conclusions follow.</p></div>
  <div class="study-grid">
  <aside>
    <div class="critique-topics" role="group" aria-label="Select a subject">
    <button data-field="-1"><span class="collection-all">${icon('LibraryBig', 20)}</span> All subjects <small>${studies.length}</small></button>
    ${fields.map((f, i) => `<button data-field="${i}">${medallion(f.art)}${esc(f.title)}<small>${f.items.length}</small></button>`).join('')}
    </div>
    <label class="study-toggle"><input type="checkbox" id="proofs-only">With a Lean proof <span>${withProof}</span></label>
    <details class="study-method"><summary>Scope and sources</summary><p>These studies expand the 137 partial and 140 previously missing sections in the original book audit. Each presents an editorial argument, an objection and a way to test or qualify the reply.</p>
    <p>Source notes distinguish journal articles, theory, historical cases, surveys and primary documents. Some summarize published abstracts. A Lean proof checks a stated model. Its premises and the ethical conclusions still require argument.</p><a href="#books">Open the book index ${arrow}</a></details>
  </aside>
  <section>
    <div class="critique-controls">
    <label>${icon('Search', 18)}<input autocomplete="off" type="search" id="query" placeholder="Search by topic, author or study…" aria-label="Search studies"></label>
    <div class="brain-picker"><select id="book-filter" aria-label="Source book"><option value="">Both books</option><option value="U">Urza</option><option value="R">Rothbard</option></select>${icon('ChevronDown', 15)}</div>
    </div>
    <div class="study-count"><span id="study-count" role="status"></span><button id="reset-studies">Clear filters ${icon('X', 14)}</button></div>
    <div id="study-list"></div>
  </section>
  </div></div>`
  const field = $('#query') as HTMLInputElement
  const select = $('#book-filter') as HTMLSelectElement
  const check = $('#proofs-only') as HTMLInputElement
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-field]')
  function draw() {
    const items = matching()
    $('#study-count').textContent = items.length + ' ' + (items.length === 1 ? 'study' : 'studies')
    $('#reset-studies').hidden = !(group !== -1 || book || query || proofs)
    buttons.forEach((b) =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.field) === group)),
    )
    $('#study-list').innerHTML =
      items
        .map(([id, title, , , , , keys, proof]) => {
          const row = bookById.get(id)!
          return `<a class="study-result" href="${url(id)}"><div><small>${shortBook(id)} · ${esc(row.title)} <span>· ${keys.length} ${keys.length === 1 ? 'source' : 'sources'}</span>${proof ? `<b>${icon('ShieldCheck', 14)} Lean</b>` : ''}</small>
        <strong>${esc(title)}</strong></div>${arrow}</a>`
        })
        .join('') ||
      '<p class="critique-empty">No studies match. Try a shorter search or clear the filters.</p>'
  }
  field.value = query
  select.value = book
  check.checked = proofs
  buttons.forEach(
    (b) =>
      (b.onclick = () => {
        group = Number(b.dataset.field)
        draw()
      }),
  )
  field.oninput = () => {
    query = field.value
    draw()
  }
  select.onchange = () => {
    book = select.value
    draw()
  }
  check.onchange = () => {
    proofs = check.checked
    draw()
  }
  $('#reset-studies').onclick = () => {
    group = -1
    select.value = field.value = query = book = ''
    proofs = check.checked = false
    draw()
    field.focus()
  }
  draw()
}
function cited(key: string, index: number) {
  const r = reference(key)
  return `<details class="study-source" ${index === 0 ? 'open' : ''}>
    <summary><span><small>${esc(r.kind)} · ${esc(r.year)}</small>${esc(r.title)}</span>${icon('ChevronDown', 16)}</summary>
    <div><p class="source-byline">${esc(r.author)}</p>
    <p>${esc(r.finding)}</p><p><strong>Limit</strong> ${esc(r.limit)}</p>
    <p class="source-locator">${esc(r.locator)}</p>
    <div><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open source ${icon('ArrowUpRight', 15)}</a>
      ${r.archive ? `<a href="#archive/${r.archive}">Evidence record ${arrow}</a>` : ''}</div></div>
  </details>`
}

function studyPage(study: Study) {
  const [id, title, reasoning, challenge, reply, test, keys, proof] = study
  const row = bookById.get(id)!
  const field = fieldById.get(id)!
  const note = findNote(row.question)!
  const choices = matching()
  const sequence = choices.includes(study) ? choices : ordered
  const pos = sequence.indexOf(study)
  const related = [
    ...new Set([
      ...(byQuestion.get(row.question) ?? []),
      ...keys.flatMap((key) => citations.get(key) ?? []),
    ]),
  ]
    .filter((s) => s !== study)
    .slice(0, 4)
  $('#main').innerHTML = `<div class="cortex wrap study-page">
   <nav class="study-nav" aria-label="Study navigation"><a href="#studies">${back} All studies</a>
     <div><button id="share-study" aria-label="Copy study link" title="Copy study link">${icon('Link', 17)}</button>${saveButton('studies/' + id)}</div></nav>
   <div class="study-columns">
    <article>
      <a class="study-origin" href="#books/${id}">${icon('BookOpen', 16)} <span>${shortBook(id)} · ${esc(row.title)} · ${row.locator}</span> ${icon('ArrowUpRight', 14)}</a>
      <h1>${esc(title)}</h1>
      <p class="study-intro">${esc(reasoning)}</p>
      <section class="study-challenge"><h2>The strongest objection</h2><p>${esc(challenge)}</p></section>
      <section><h2>The reply</h2><p>${esc(reply)}</p></section>
      <section><h2>How to test it</h2><p>${esc(test)}</p></section>
      ${proof ? `<section class="study-proof"><h2>Worked example</h2><p class="study-example">${esc(examples[proof])}</p><button data-theorem-id="${proof}">${icon('ShieldCheck', 19)} Inspect the Lean proof ${arrow}</button><code>${proof}</code><p>Lean verifies the stated model. The example illustrates how to apply it.</p></section>` : ''}
      <section class="study-sources"><h2>Sources and limits <small>${keys.length}</small></h2>
        ${keys.map(cited).join('')}
      </section>
    </article>
    <aside>
      <div class="study-passage">
        ${medallion(field.art)}<h2>${bookName(id)}</h2>
        <span>${esc(row.original || row.title)}</span>
        <p>${esc(row.argument)}</p>
        <a href="#books/${id}">${row.references ? 'Original works and pages' : 'Book entry'} ${arrow}</a>
      </div>
      <h3>In the Brain</h3><div class="node-links"><a href="#note/${note.id}">${esc(note.title)} ${arrow}</a></div>
      ${related.length ? `<h3>Related studies</h3><div class="node-links">${related.map(rowLink).join('')}</div>` : ''}
    </aside>
   </div>
   <nav class="study-step" aria-label="Other studies">${pos > 0 ? `<a href="${url(sequence[pos - 1][0])}">${back} Previous</a>` : '<span></span>'}
    <span>${pos + 1} of ${sequence.length}</span>
    ${pos + 1 < sequence.length ? `<a href="${url(sequence[pos + 1][0])}">Next ${arrow}</a>` : '<span></span>'}</nav>
   </div>`
  const share = $('#share-study')
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      share.innerHTML = icon('Check', 16) + ' Copied'
    } catch {
      window.prompt('Copy study link', location.href)
    }
  }
}
export function showStudies(id?: string) {
  const study = id && studyById.get(id)
  if (study) studyPage(study)
  else index()
}
