import { notes, evidence } from '../brain/data'
import { $, icon, esc } from '../shared/ui'
import { capsule } from '../proofs'
import { credits } from '../proofs/reference'
import { models } from '../simulators/models'
import {
  articles,
  catalog,
  entryUrl,
  minutes,
  hero,
  searchBar,
  initSearch,
  normalize,
  tokens,
  cover,
} from './catalog'
import { saveButton } from './saved'
import type { Article, Source } from './types'

function citation(s: Source) {
  return `<div class="citation"><span>${esc(s.author)} · ${esc(s.year)}</span>
    <a target="_blank" rel="noopener noreferrer" href="${s.url}">${esc(s.title)} ${icon('ExternalLink', 15)}</a><p>${esc(s.note)}</p></div>`
}
function jump(anchor: string, label: string) {
  return `<a href="#${anchor}" data-anchor="${anchor}">${label}</a>`
}
function annotated(s: string) {
  return esc(s).replace(
    /\[(\d+(?:,\s*\d+)*)\]/g,
    (_, nums: string) =>
      `<sup>${nums
        .split(',')
        .map((n) => jump('cite-' + n.trim(), '[' + n.trim() + ']'))
        .join(' ')}</sup>`,
  )
}
export function read(a: Article) {
  const linked = notes.filter((n) => n.readings.includes(a.id))
  const refs = a.sources
  const related = catalog.filter((e) => a.related.includes(e.id))
  $('#main').innerHTML = `<div class="page wrap reader">
    <div class="crumb"><a href="#library">Library</a> / ${a.topic} ${saveButton(a.id)}</div>
    <div class="reader-layout">
    <article>
      <div class="byline"><span>${a.kind}</span><b>·</b>${a.level}<b>·</b>${minutes(a)} min read</div>
      <h1>${esc(a.title)}</h1>
      <p class="lead">${annotated(a.answer)}</p>
      ${a.id === 'cycle-paper' ? '<a class="action" href="#simulator/cycle">Run the business cycle model →</a>' : ''}
      ${['calculation-debate', 'calculation', 'cybersyn', 'walmart'].includes(a.id) ? '<a class="action" href="#simulator/ecp">Run the calculation experiment →</a>' : ''}
      ${a.sections.map((s, i) => `<section id="part-${i}"><h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${annotated(p)}</p>`).join('')}</section>`).join('')}
      ${capsule(a.id)}
      <section id="bibliography"><h2>Sources &amp; notes</h2><ol class="bibliography">${refs.map((s, i) => `<li id="cite-${i + 1}">${citation(s)}<button class="return-link" hidden>${icon('ArrowLeft', 14)}Return to passage</button></li>`).join('')}</ol></section>
      ${linked.length ? `<section class="next"><h2>Related questions</h2>${linked.map((n) => `<a href="#note/${n.id}">${esc(n.title)} ${icon('ArrowRight')}</a>`).join('')}</section>` : ''}
      <section class="next"><h2>Related reading</h2>${related.map((e) => `<a href="${entryUrl(e)}">${esc(e.title)} ${icon('ArrowRight')}</a>`).join('')}</section>
    </article>
    <aside class="contents"><div class="cover">${cover(a.id)}</div><h3>On this page</h3>
      ${a.sections.map((s, i) => jump('part-' + i, esc(s.heading))).join('')}
      ${jump('bibliography', 'Sources & notes')}
      <button data-up>${icon('ArrowUp', 15)} Back to top</button></aside>
    </div></div>`
}

const works = new Map<string, { s: Source; entries: string[] }>()
function add(s: Source, id: string) {
  const key = s.url.replace(/\/$/, '')
  if (!works.has(key)) works.set(key, { s, entries: [] })
  works.get(key)!.entries.push(id)
}
for (const a of articles) for (const s of a.sources) add(s, a.id)
for (const m of models)
  add({ title: m.book, author: m.full, note: m.chapter, year: String(m.year), url: m.url }, m.id)

for (const record of evidence) add({ ...record, note: record.locator }, 'archive/' + record.id)

export function bibliography() {
  $('#main').innerHTML =
    hero(
      'Sources',
      `Browse ${works.size} linked sources, from original texts to empirical research and competing views.`,
    ) +
    `<div class="wrap page sources">
    ${searchBar('Search by author, title, or subject')}
    <div class="sources-list"></div>${credits()}</div>`
  const render = (q: string) => {
    const parts = tokens(q)
    const matching = [...works.values()]
      .filter(({ s, entries }) => {
        const text = normalize([s.author, s.title, s.note, s.year, ...entries].join(' '))
        return parts.every((p) => text.includes(p))
      })
      .sort((a, b) => {
        const priority = (s: Source) =>
          parts.filter((p) => normalize(s.author + ' ' + s.title).includes(p)).length
        return priority(b.s) - priority(a.s) || a.s.author.localeCompare(b.s.author)
      })
    $('.sources-list').innerHTML =
      matching
        .map(
          ({ s, entries }) => `<div class="source-row">${citation(s)}
      <div>${catalog
        .filter((e) => entries.includes(e.id))
        .map(
          (e) =>
            `<a class="read-link" href="${entryUrl(e)}">${esc(e.title)} ${icon('ArrowRight', 15)}</a>`,
        )
        .join('')}${evidence
        .filter((r) => entries.includes('archive/' + r.id))
        .map(
          (r) =>
            `<a class="read-link" href="#archive/${r.id}">View evidence record ${icon('ArrowRight', 15)}</a>`,
        )
        .join('')}</div></div>`,
        )
        .join('') || '<p class="empty">No sources found. Try an author’s surname.</p>'
  }
  initSearch('', render)
  render('')
}
