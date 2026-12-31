import { linksFromNote } from '../collection/view'
import { czechAnswer } from '../translation/short'
import { questionStudies, studyBanner } from '../studies/view'
import { $, esc, icon } from '../shared/ui'
import { critiqueTopics, critiqueById, evidence, findNote, incoming, notes, outgoing } from './data'
import type { Note } from './types'
import { catalog, articles, entryUrl } from '../library/catalog'
import { levels } from '../library/types'
import { saveButton } from '../library/saved'
import { featuredDebates, debateLinks } from './guide'
import { openSearch } from './search'
import { publication } from '../nostr/platform'
import { npubEncode } from 'nostr-tools/nip19'
import './brain.css'
import { bookLinks } from './books'
import { critiqueHeader, critiqueSources, critiqueTest, activateExample } from './critiques'

const paper = (id: string) => catalog.find((c) => c.id === id)!
const arrow = icon('ArrowRight', 17)
const link = (n: Note) => `<a href="#note/${n.id}">${esc(n.title)} ${arrow}</a>`
const tag = (s: string) => `<a class="node-tag" href="#tag/${encodeURIComponent(s)}">#${esc(s)}</a>`
const showLinks = (s: string, n: Note) =>
  n.article ? esc(s) : esc(s).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g, '<a href="#note/$1">$2</a>')
const subjects = {
  Economics: 'ChartSpline',
  Law: 'Landmark',
  Philosophy: 'Brain',
  Ethics: 'Scale',
} as const
const groups = [
  [
    'Markets & planning',
    'calculation',
    'walmart',
    'cybersyn',
    'market-socialism',
    'knowledge',
    'opportunity-cost',
    'shadow-prices',
    'computation',
    'participation',
    'externalities',
    'falsifiability',
    'rationality',
    'recession',
    'expectations',
  ],
  [
    'Work & wealth',
    'exploitation',
    'workers',
    'profits',
    'inequality',
    'monopoly',
    'ownership',
    'commons',
    'predation',
    'cartels',
    'charity',
    'insurance',
  ],
  [
    'Rights & consent',
    'ancap',
    'nap',
    'taxation',
    'consent',
    'argumentation',
    'ip',
    'self-ownership',
    'exclusion',
    'work-or-starve',
    'neglect',
    'child-rescue',
    'restitution',
  ],
  [
    'Law & public goods',
    'courts',
    'roads',
    'defense',
    'warlords',
    'protection-cartel',
    'rich-clients',
    'nonmembers',
    'public-goods',
    'pivotal-pledge',
    'free-rider',
    'funding-gap',
    'refund-bonus',
    'holdout',
    'road-access',
    'pollution',
    'restitution',
  ],
  ['History', 'iceland', 'cospaia'],
  ...critiqueTopics.slice(4).map((g) => [g.title, ...g.items.map((n) => n.id)]),
]
const fromArticles = () => notes.filter((n) => n.article)
let chosen = 0,
  level = ''
function list(rows: Note[]) {
  return rows
    .map(
      (n) =>
        `<a href="#note/${n.id}" class="question"><span class="subject" title="${n.topic}">${icon(subjects[n.topic], 19)}</span><strong>${esc(n.title)}</strong><small>${n.level}</small>${arrow}</a>`,
    )
    .join('')
}
function indexList() {
  const members = groups[chosen - 1]
  const candidates = !chosen
    ? notes
    : !members
      ? fromArticles()
      : [
          ...members.slice(1).map((id) => findNote(id)!),
          ...fromArticles().filter((n) => n.next.some(([id]) => members.includes(id))),
        ]
  const rows = candidates.filter((n) => !level || level === n.level)
  $('#question-list').innerHTML = rows.length
    ? list(rows)
    : '<div class="no-matches">No questions at this level in this topic. <button id="all-levels">Show all levels</button></div>'
  $('#question-count').textContent = String(rows.length)
  document
    .querySelectorAll<HTMLElement>('[data-group]')
    .forEach((el, i) => el.setAttribute('aria-pressed', String(i === chosen)))
  const all = document.getElementById('all-levels')
  if (all)
    all.onclick = () => {
      level = ''
      ;($('#brain-level') as HTMLSelectElement).value = ''
      indexList()
    }
}
export function brainHome() {
  if (chosen > groups.length && !fromArticles().length) chosen = 0
  $('#main').innerHTML = `<div class="cortex wrap">
    <div class="brain-hero">
      <div class="brain-copy">
        <h1>The Ancap <em>Brain</em></h1>
        <p>Explore the case for anarcho-capitalism, one objection at a time.</p>
        <button id="brain-find">${icon('Search', 21)}<span>Search questions, ideas, and sources…</span><kbd>Ctrl K</kbd></button>
        <div class="hero-links"><a href="#note/ancap"><span>Start<span class="basics-tail"> with the basics</span></span> ${arrow}</a><a href="#critiques">${icon('MessageSquare', 16)} Critiques</a><a href="#map/ancap">${icon('Network', 16)} <span><span class="map-tail">Argument </span>Map</span></a><a href="#books">${icon('BookOpen', 16)} Books</a></div>
      </div>
      <a href="#map/ancap" class="brain-image" aria-label="Explore the argument map"></a>
    </div>
    ${featuredDebates()}
    ${studyBanner()}
    <div class="brain-grid">
      <section>
        <div class="brain-heading"><h2>Explore objections <span id="question-count"></span></h2>
          <div class="brain-picker"><select id="brain-level" aria-label="Question level"><option value="">All levels</option>${levels.map((l) => `<option>${l}</option>`).join('')}</select>${icon('ChevronDown', 15)}</div>
        </div>
        <div class="question-topics">${['All', ...groups.map((g) => g[0]), ...(fromArticles().length ? ['From articles'] : [])].map((s, i) => `<button data-group="${i}">${s}</button>`).join('')}</div>
        <div id="question-list"></div>
      </section>
      <aside class="brain-side">
        <h2>Test an argument</h2>
        <a class="lab" href="#simulator/ecp"><div class="steel-sketch"></div><div><span>${icon('ChartSpline', 16)} Interactive simulator</span><strong>The Economic Calculation Problem</strong><p>Give markets and planners the same eight lots of steel. Who puts them to better use?</p></div></a>
        <div class="node-links other-labs"><a href="#simulator/road-funding">Who pays for the road? ${arrow}</a><a href="#simulator/cycle">What causes a credit boom? ${arrow}</a></div>
        <h3>Historical cases</h3>
        <div class="node-links"><a href="#note/cospaia">Republic of Cospaia ${arrow}</a><a href="#note/iceland">Icelandic Commonwealth ${arrow}</a></div>
        <a class="more" href="#collection">Books &amp; sources · EN / CS ${icon('BookOpen', 16)}</a>
        <a class="more" href="#archive">Browse the evidence ${icon('ArrowUpRight', 16)}</a>
      </aside>
    </div>
  </div>`
  $('#brain-find').onclick = () => openSearch()
  const select = $('#brain-level') as HTMLSelectElement
  select.value = level
  select.onchange = () => {
    level = select.value
    indexList()
  }
  document.querySelectorAll<HTMLElement>('[data-group]').forEach(
    (el, i) =>
      (el.onclick = () => {
        chosen = i
        indexList()
      }),
  )
  indexList()
}
export function topicIndex(topic: string) {
  const rows = notes.filter(
    (n) => n.topic === topic || n.tags.some((t) => t.toLowerCase() === topic.toLowerCase()),
  )
  $('#main').innerHTML = `<div class="wrap cortex tag-index">
    <a class="up-link" href="#brain">${icon('ArrowLeft', 15)} All questions</a><h1>#${esc(topic)}</h1>
    <div>${rows.length ? list(rows) : 'No matching tag.'}</div>
    <h2>Related tags</h2><div class="node-tags">${[
      ...new Set(rows.flatMap((n) => [n.topic, ...n.tags])),
    ]
      .filter((t) => t !== topic)
      .map(tag)
      .join('')}</div></div>`
}
function trail(n: Note) {
  return `<div class="brain-crumb"><a href="#brain">${icon('Brain', 16)} Brain</a><span>/</span><a href="#tag/${n.topic}">${n.topic}</a><span>/</span>${n.level}
    <div><button id="node-share" title="Copy link" aria-label="Copy link">${icon('Link', 17)}</button>${saveButton('note/' + n.id)}</div></div>`
}
function share() {
  $('#node-share').onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      $('#node-share').innerHTML = icon('Check', 17) + ' Copied'
    } catch {
      window.prompt('Copy this link', location.href)
    }
  }
}
function next(n: Note) {
  return n.next.map(([id, text]) => `<a href="#note/${id}">${esc(text)} ${arrow}</a>`).join('')
}
export function missingQuestion() {
  $('#main').innerHTML =
    `<div class="wrap cortex tag-index question-unavailable"><a class="up-link" href="#brain">${icon('ArrowLeft', 15)} All questions</a><h1>Question unavailable</h1><p>The linked article may have been withdrawn or may still be loading. If the question arrives from Nostr, it will appear here.</p><span data-nostr-status></span></div>`
}
export function showNote(n: Note) {
  const critique = critiqueById.get(n.id)
  const refs = evidence.filter((r) => r.notes.includes(n.id))
  const back = incoming(n)
  const readings = [
    ...new Set([
      ...n.readings,
      ...articles.filter((a) => a.notes?.includes(n.id)).map((a) => a.id),
    ]),
  ]
  const sim = n.simulator && paper(n.simulator)
  const signer = n.article && publication(n.article)?.event.pubkey
  const byline = signer
    ? 'Signed on Nostr · ' + npubEncode(signer).slice(0, 12) + '…' + npubEncode(signer).slice(-5)
    : 'Library article'
  $('#main').innerHTML = `<div class="cortex wrap node-page">
    ${trail(n)}
    <div class="node-columns">
    <article>
      ${n.article ? `<a class="node-origin" href="#read/${n.article}">${icon(signer ? 'ShieldCheck' : 'BookOpen', 15)} ${byline} · Read article ${arrow}</a>` : ''}
      ${critique ? critiqueHeader(critique) : ''}
      <h1>${esc(n.title)}</h1>
      <div class="node-tags">${n.tags.map(tag).join('')}</div>
      <p class="first-claim">${showLinks(n.claim, n)}</p>
      ${n.article ? '' : czechAnswer(n.id)}
      <section class="node-objection"><h2>Objection</h2><p>${showLinks(n.objection, n)}</p></section>
      <section><h2>The reply</h2><p>${showLinks(n.reply, n)}</p></section>
      <section><h2>Where it stops</h2><p>${showLinks(n.limit, n)}</p></section>
      ${critique ? critiqueTest(critique) : ''}
      <div class="node-actions">
        ${sim ? `<a class="run" href="${entryUrl(sim)}">${icon('ChartSpline', 17)} Run the simulator</a>` : ''}
        ${n.proof && !n.proof.startsWith('Debate.') ? `<button data-theorem-id="${n.proof}">${icon('ShieldCheck', 17)} View Lean proof</button>` : ''}
        <a href="#map/${n.id}">${icon('Network', 16)} Map connections</a>
      </div>
    </article>
    <aside><h2>Still disagree?</h2><div class="node-links follow">${next(n)}</div>
      ${refs.length ? `<h3>Evidence</h3><div class="node-links">${refs.map((r) => `<a href="#archive/${r.id}">${esc(r.title)} ${arrow}</a>`).join('')}</div>` : ''}
      ${linksFromNote(n.id)}
      ${questionStudies(n.id)}
      ${bookLinks(n.id)}
      ${debateLinks(n.id)}
      ${critique ? critiqueSources(critique) : ''}
      <h3>Go deeper</h3><div class="node-links">${readings
        .map(paper)
        .filter(Boolean)
        .map((a) => `<a href="${entryUrl(a)}">${esc(a.title)} ${arrow}</a>`)
        .join('')}</div>
    </aside>
    </div>
    ${back.length ? `<section class="backlinks"><h2>Backlinks <span>${back.length}</span></h2><div class="node-links">${back.map(link).join('')}</div></section>` : ''}
  </div>`
  share()
  const full = document.querySelector<HTMLButtonElement>('#tr-question')
  if (full) full.onclick = () => $('#translate').click()
  if (critique) activateExample(critique)
}

// Show the local graph at reading scale. Each new focus exposes another neighborhood.
export function showMap(n: Note) {
  const prev = incoming(n),
    related = outgoing(n)
  const branch = (rows: Note[], name: string) => `<div class="map-side"><h3>${name}</h3>
    ${rows.map((m) => `<a class="map-link" href="#map/${m.id}">${esc(m.title)}</a>`).join('') || '<p>No incoming links yet.</p>'}
  </div>`
  $('#main').innerHTML = `<div class="wrap cortex map-page">
    <a class="up-link" href="#brain">${icon('ArrowLeft', 15)} All questions</a>
    <div class="brain-heading"><h1>Argument map</h1><button id="map-find">${icon('Search', 16)} Find a question</button></div>
    <p>Select any connected question to trace its links. Open the center note to examine the objection and reply.</p>
    <section class="map-view"><svg aria-hidden="true" id="wires"></svg>${branch(prev, 'Backlinks')}
      <article id="map-center"><span>${n.topic} · ${n.level}</span><h2>${esc(n.title)}</h2><p>${showLinks(n.claim, n)}</p>
      <a class="open-node" href="#note/${n.id}">Open note ${arrow}</a></article>
      ${branch(related, 'Leads to')}</section>
  </div>`
  $('#map-find').onclick = () => openSearch(true)
  const svg = $('#wires')
  const redraw = () => {
    const rect = svg.getBoundingClientRect()
    const center = $('#map-center').getBoundingClientRect()
    const cy = center.top + center.height / 2 - rect.top
    svg.innerHTML = [...document.querySelectorAll('.map-link')]
      .map((el) => {
        const r = el.getBoundingClientRect()
        const left = r.left < center.left
        const x = (left ? r.right : r.left) - rect.left,
          y = r.top + r.height / 2 - rect.top
        const cx = (left ? center.left : center.right) - rect.left
        const m = (x + cx) / 2
        return `<path d="M${x} ${y} C${m} ${y} ${m} ${cy} ${cx} ${cy}" fill="none" stroke="#88713b"/><circle cx="${x}" cy="${y}" r="3" fill="#ffc51d"/>`
      })
      .join('')
  }
  mapObserver = new ResizeObserver(redraw)
  mapObserver.observe($('.map-view'))
}
let mapObserver: ResizeObserver | undefined
export function stopMap() {
  mapObserver?.disconnect()
}
