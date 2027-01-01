import { searchCzech } from '../translation/language'
import { citations } from '../studies/references'
import { $, esc, icon } from '../shared/ui'
import { evidence, notes } from './data'
import { textBySource } from '../collection/index'
import type { Evidence } from './archiveType'
import './archive.css'

type Category = Evidence['kind']
const categories = {
  'Historical document': ['Historical documents', 'ScrollText'],
  'Historical study': ['Historical studies', 'Landmark'],
  Paper: ['Papers', 'FileText'],
  Statistics: ['Statistics', 'ChartNoAxesColumn'],
} as const
const byId = new Map(notes.map((note) => [note.id, note]))
const kinds = Object.keys(categories) as Category[]
let query = ''
let category: Category | '' = ''

function searchable(s: string) {
  return s
    .normalize('NFKD')
    .toLowerCase()
    .replace(/\p{M}/gu, '')
    .replaceAll('þ', 'th')
    .replaceAll('ð', 'd')
    .replaceAll('ø', 'o')
    .replaceAll('æ', 'ae')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function sourceLink(record: Evidence, label: string) {
  const url = esc(record.url).replaceAll('"', '&quot;')
  return `<a class="archive-source" href="${url}" target="_blank" rel="noopener noreferrer">
    ${label} ${icon('ExternalLink', 15)}<span class="archive-hidden"> for ${esc(record.title)} (opens in a new tab)</span>
  </a>`
}

function furtherReading() {
  return `<nav class="archive-more" aria-label="More reading">
    <a href="#sources">${icon('BookOpen', 16)} Full bibliography</a>
    <a href="#library">${icon('LibraryBig', 16)} Essay library</a>
  </nav>`
}

function recordRow(record: Evidence) {
  return `<li class="archive-entry">
    <a class="archive-summary" href="#archive/${record.id}">
      <span class="archive-meta">
        <time>${esc(record.year)}</time>
        <span>${icon(categories[record.kind][1], 15)} ${record.kind}</span>
      </span>
      <span class="archive-description">
        <strong>${esc(record.title)} ${icon('ArrowRight', 18)}</strong>
        <span>${esc(record.author)}</span>
      </span>
    </a>
    ${sourceLink(record, 'Source')}
  </li>`
}

function archiveIndex() {
  const records = evidence.map((record) => {
    const linked = record.notes.map((id) => byId.get(id)?.title)
    const text = searchable(
      [
        record.title,
        record.author,
        record.year,
        record.kind,
        record.locator,
        record.finding,
        record.limit,
        record.series?.unit,
        ...(record.series?.values.flat() ?? []),
        ...record.notes,
        ...linked,
      ].join(' '),
    )
    return { record, text }
  })
  $('#main').innerHTML = `<div class="archive wrap">
    <div class="archive-heading">
      <h1>Evidence archive</h1>
      ${furtherReading()}
    </div>
    <p class="archive-intro">Trace an argument to the original source and see what the evidence can establish.</p>
    <div class="archive-toolbar">
      <div class="archive-finder" role="search">
        ${icon('Search', 18)}<input type="search" id="archive-query" placeholder="Search by topic, author, or year" aria-label="Search the archive" autocomplete="off">
        <button id="archive-empty" aria-label="Clear search">${icon('X', 16)}</button>
      </div>
      <nav class="archive-cases" aria-label="Historical case notes">
        <span>Historical cases</span>
        <a href="#note/cospaia">Cospaia ${icon('ArrowUpRight', 15)}</a>
        <a href="#note/iceland">Iceland ${icon('ArrowUpRight', 15)}</a>
      </nav>
    </div>
    <div class="archive-controls">
      <div class="archive-filters" role="group" aria-label="Record type">
        <button data-category="">All</button>
        ${kinds.map((kind) => `<button data-category="${kind}">${categories[kind][0]}</button>`).join('')}
      </div>
      <span id="archive-count" role="status"></span>
    </div>
    <ul class="archive-list"></ul>
    <div class="archive-none" hidden>
      <p>No records match these filters.</p>
      <button id="archive-reset">${icon('RotateCcw', 15)} Reset filters</button>
    </div>
  </div>`

  const input = $('#archive-query') as HTMLInputElement
  const filters = document.querySelectorAll<HTMLButtonElement>('.archive-filters button')
  const render = () => {
    const terms = searchable(query).split(' ').filter(Boolean)
    const matches = records.filter(
      ({ record, text }) =>
        (!category || category === record.kind) &&
        terms.every(
          (term) => text.includes(term) || searchable(searchCzech(record.title)).includes(term),
        ),
    )
    filters.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.category === category)),
    )
    $('#archive-empty').hidden = !query
    $('#archive-count').textContent =
      `${matches.length} ${matches.length === 1 ? 'record' : 'records'}`
    $('.archive-list').innerHTML = matches.map(({ record }) => recordRow(record)).join('')
    $('.archive-none').hidden = matches.length > 0
  }
  input.value = query
  input.oninput = () => {
    query = input.value
    render()
  }
  const clear = () => {
    query = input.value = ''
    render()
    input.focus()
  }
  $('#archive-empty').onclick = clear
  $('#archive-reset').onclick = () => {
    category = ''
    clear()
  }
  filters.forEach((button) => {
    button.onclick = () => {
      category = button.dataset.category as Category | ''
      render()
    }
  })
  render()
}

// Keep each observation visible as text as well as a bar measured from zero.
function comparison({ unit, values }: NonNullable<Evidence['series']>) {
  const peak = Math.max(...values.map(([, value]) => value)) || 1
  const precision = Math.max(...values.map(([, value]) => String(value).split('.')[1]?.length ?? 0))
  const numbers = (locale: string) =>
    new Intl.NumberFormat(locale, {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    })
  const en = numbers('en-US'),
    cs = numbers('cs-CZ')
  // Give every bar the same scale, including six-digit prices on a phone.
  const digits = Math.max(5, en.format(peak).length, cs.format(peak).length)
  return `<figure class="archive-comparison" style="--value-width:${digits}ch">
    <figcaption>${esc(unit)}</figcaption>
    <dl>${values
      .map(
        ([label, value]) => `<div>
      <dt>${esc(label)}</dt>
      <dd><span aria-hidden="true"><i style="width:${(value / peak) * 100}%"></i></span>
        <bdi data-cs="${cs.format(value)}">${en.format(value)}</bdi>
      </dd>
    </div>`,
      )
      .join('')}</dl>
  </figure>`
}

// Include the location and scope of the evidence even when a chart is shared separately.
function seriesLink(record: Evidence) {
  if (!record.series) return ''
  const rows = [
    ['Group', 'Value', 'Measure', 'Author', 'Year', 'Source URL', 'Location', 'Limit'],
    ...record.series.values.map(([label, value]) => [
      label,
      String(value),
      record.series!.unit,
      record.author,
      record.year,
      record.url,
      record.locator,
      record.limit,
    ]),
  ]
  const csv = rows
    .map((row) => row.map((field) => '"' + field.replaceAll('"', '""') + '"').join(','))
    .join('\r\n')
  return `<a download="${record.id}.csv" class="read-link" href="data:text/csv;charset=utf-8,%EF%BB%BF${encodeURIComponent(csv)}">${icon('Download', 16)} Download data (.csv)</a>`
}

function recordPage(record: Evidence) {
  const linkedStudies = citations.get(record.id) ?? []
  const checked = textBySource.get(record.url)
  const related = record.notes.map((id) => byId.get(id)).filter((note) => note !== undefined)
  $('#main').innerHTML = `<article id="${record.id}" class="archive archive-record wrap">
    <div class="archive-heading">
      <a href="#archive">${icon('ArrowLeft', 17)} Evidence archive</a>
      ${furtherReading()}
    </div>
    <div class="archive-label">${icon(categories[record.kind][1], 17)} ${record.kind} <span>·</span> ${esc(record.year)}</div>
    <h1>${esc(record.title)}</h1>
    <p class="archive-author">${esc(record.author)}</p>
    <a class="reading-link" href="#read/evidence-${record.id}">${icon('BookOpen', 16)} Read as article</a>
    <div class="archive-body">
      <div>
        <section>
          <h2>What the source tells us</h2>
          <p>${esc(record.finding)}</p>
        </section>
        ${record.series ? comparison(record.series) + seriesLink(record) : ''}
        <section>
          <h2>Limits of the evidence</h2>
          <p>${esc(record.limit)}</p>
        </section>
      </div>
      <aside>
        <div class="archive-locator">
          <h2>Where to look</h2>
          <p>${esc(record.locator)}</p>
          ${sourceLink(record, 'Open source')}
          ${
            checked
              ? `<h2>Full study</h2><p>${esc(checked.locator[0])}</p>
            ${checked.url === record.url ? '' : sourceLink({ ...record, url: checked.url }, 'Full study')}
            <a class="review-index" href="#claims/review/${checked.id}">${esc(checked.heading[0])} ${icon('ArrowRight', 16)}</a>`
              : ''
          }
        </div>
        <nav class="archive-related" aria-label="Related arguments">
          ${linkedStudies.length ? `<h2>Argument studies</h2>${linkedStudies.map(([id, title]) => `<a href="#studies/${id}">${esc(title)} ${icon('ArrowRight', 16)}</a>`).join('')}` : ''}
          <h2>Related questions</h2>
          ${related.map((note) => `<a href="#note/${note.id}">${esc(note.title)} ${icon('ArrowRight', 16)}</a>`).join('')}
        </nav>
      </aside>
    </div>
  </article>`
}

export function showArchive(id?: string) {
  const record = evidence.find((item) => item.id === id)
  if (record) recordPage(record)
  else archiveIndex()
}
