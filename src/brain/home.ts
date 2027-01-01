import { publications } from '../nostr/platform'
import { written } from '../translation/origin'
import { $, icon, esc } from '../shared/ui'
import { levels } from '../library/types'
import { critiqueTopics, findNote, notes } from './data'
import { debates } from './debates'
import { count, resume } from './progress'
import { openSearch } from './search'
import { destinationLink, destinations, keycaps, showKeys } from '../shared/keys'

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
  ['Housing', 'rent-control', 'housing-supply', 'czech-housing', 'private-zoning'],
  ['History', 'iceland', 'cospaia'],
  [
    'Fieldwork',
    'arbitration-blacklist',
    'informal-settlement',
    'crime-displacement',
    'tax-capacity',
  ],
  ...critiqueTopics.slice(4).map((g) => [g.title, ...g.items.map((n) => n.id)]),
]
const fromArticles = () => notes.filter((n) => n.article)
let chosen = 0,
  level = ''
function indexList() {
  const live = publications(document.documentElement.lang === 'cs' ? 'cs' : 'en')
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
    ? rows
        .map(
          (n, i) =>
            `<a href="#note/${n.id}" class="question"><span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><strong ${n.article ? written(n.title + ' ' + n.claim) : ''}>${esc(live.get('question-' + n.id)?.article.title ?? n.title)}</strong><small>${n.level}</small>${icon('ArrowRight', 16)}</a>`,
        )
        .join('')
    : '<div class="no-matches">No questions at this level. <button id="all-levels">Show all levels</button></div>'
  $('#question-count').textContent = String(rows.length)
  const all = document.getElementById('all-levels')
  if (all)
    all.onclick = () => {
      level = ''
      ;($('#brain-level') as HTMLSelectElement).value = ''
      indexList()
    }
}
function explore() {
  const continuing = debates.filter((d) => count(d) && count(d) < d.cases.length)
  return `<div class="hero-links guide-feature">
    ${['m', 'w', 'c', 'x', 'd', 'a', 'b', 'l'].map(destinationLink).join('')}
    </div>
    ${continuing.length ? `<h3>Continue a debate</h3>${continuing.map((d) => `<a href="${resume(d)}" class="debate-row">${esc(d.title)} ${icon('ArrowRight', 16)}</a>`).join('')}` : ''}
    <button class="home-shortcuts">${icon('Keyboard', 18)} Keyboard shortcuts ${keycaps('?')}</button>`
}
export function brainHome() {
  if (chosen > groups.length && !fromArticles().length) chosen = 0
  $('#main').innerHTML = `<div class="home wrap">
    <section class="frontispiece" aria-labelledby="brain-title">
      <div class="front-art" aria-hidden="true"></div>
      <h1 id="brain-title" data-no-definitions>The Ancap <em data-cs="ankapu">Brain</em></h1>
      <button id="brain-find" aria-label="Search the Brain" aria-haspopup="dialog">${icon('Search', 21)}<span>Search the Brain…</span>${keycaps('/')}</button>
      <nav class="entry-links" aria-label="Explore">
        <a href="#${destinations.q.id}">Questions</a>
        <a href="#map/ancap">Argument map</a>
        <a href="#library">Library</a>
      </nav>
      <a class="scroll-cue" aria-label="Browse questions" href="#${destinations.q.id}">${icon('ChevronDown', 20)}</a>
    </section>
    <div class="home-body">
      <section>
        <div class="questions-head"><h2 id="${destinations.q.id}" tabindex="-1">Questions <span id="question-count" aria-live="polite"></span></h2>
          <div class="pickers"><label><select id="brain-group" aria-label="Question topic">${['All topics', ...groups.map((g) => g[0]), ...(fromArticles().length ? ['From articles'] : [])].map((s, i) => `<option value="${i}">${s}</option>`).join('')}</select>${icon('ChevronDown', 15)}</label>
          <label><select id="brain-level" aria-label="Question level"><option value="">All levels</option>${levels.map((l) => `<option>${l}</option>`).join('')}</select>${icon('ChevronDown', 15)}</label></div>
        </div>
        <div id="question-list"></div>
      </section>
      <aside class="directory">
        <h2>Explore</h2>
        ${explore()}
      </aside>
    </div>
  </div>`
  $('#brain-find').onclick = () => openSearch()
  $('.home-shortcuts').onclick = showKeys
  const picker = $('#brain-level') as HTMLSelectElement
  const topic = $('#brain-group') as HTMLSelectElement
  picker.value = level
  topic.value = String(chosen)
  picker.onchange = topic.onchange = () => {
    chosen = Number(topic.value)
    level = picker.value
    indexList()
  }
  indexList()
}
