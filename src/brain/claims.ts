import { $, esc, icon } from '../shared/ui'
import { cover } from '../library/catalog'
import { repositoryArticles } from '../nostr/seed'
import { evidence } from './data'
import {
  claimById,
  filterClaims,
  groups,
  historyGroup,
  costGroup,
  costTopics,
  type CostTopic,
  type Claim,
} from './claimData'
import type { Evidence } from './archiveType'
import './claims.css'

const arrow = icon('ArrowRight', 16)
const number = (i: number) => String(i).padStart(2, '0')
const href = (c: Claim) => '#claims/' + c.id
const narrow = matchMedia('(max-width: 760px)')
let group = '',
  query = ''

let topic: CostTopic | undefined
const categories = [
  'All claims',
  costGroup,
  historyGroup,
  ...groups.filter((g) => g !== historyGroup && g !== costGroup),
]
const costs = [{ id: 'costs', label: 'All' }, ...costTopics]

function source(e: Evidence, paired: boolean) {
  return `<div class="claim-study">
      <strong>${esc(e.title)}</strong>
      <a target="_blank" rel="noopener noreferrer" href="${esc(e.url).replaceAll('"', '&quot;')}" translate="no">${esc(e.author)} · ${esc(e.year)} ${icon('ExternalLink', 14)}</a>
      <small>${esc(e.locator)}</small>
      <p>${esc(e.finding)}</p><p>${esc(e.limit)}</p>
      ${
        paired
          ? `<a href="#archive/${e.id}">${icon('Landmark', 16)} Check the evidence ${arrow}</a>`
          : `<a href="#note/${e.notes[0]}">${icon('Brain', 15)} Related question ${arrow}</a>`
      }
    </div>`
}

function details(c: Claim, matches: Claim[]) {
  // Published updates can have a different bibliography. The guide always
  // quotes its bundled reading and points at the cited edition of the study.
  const a = repositoryArticles.find((a) => a.id === c.id)!
  const e = evidence.find((e) => e.id === c.record)!
  const { comparison } = c
  const second = comparison && evidence.find((e) => e.id === comparison.record)
  const index = matches.indexOf(c)
  const pager = (dir: number) => {
    const next = matches[(index + dir + matches.length) % matches.length]
    return `<a href="${href(next)}" aria-label="${dir < 0 ? 'Previous claim' : 'Next claim'}">${dir < 0 ? icon('ArrowLeft', 17) : arrow}</a>`
  }
  return `<div class="claim-tools">
    <span class="claim-subject">${esc(c.subject)}</span>
    <div>${matches.length > 1 ? pager(-1) + '<small translate="no">' + number(index + 1) + ' / ' + number(matches.length) + '</small>' + pager(1) : ''}
    <button id="copy-claim" aria-label="Copy case link" title="Copy case link">${icon('Link', 17)}</button></div>
  </div>
  <h2 tabindex="-1">${esc(c.title)}</h2>
  <h3>The strongest case</h3>
  <p>${esc(c.defense)}</p>
  <h3>${second ? 'What the evidence shows' : 'Where it falls short'}</h3>
  <p>${esc(c.reply ?? a.answer)}</p>
  <div class="claim-question"><h3>A question to press</h3><p>${esc(c.question)}</p></div>
  <nav class="claim-links">
    <a class="claim-primary" href="#read/${c.id}">Read the full argument ${arrow}</a>
    ${
      second
        ? `<a href="#note/${e.notes[0]}">${icon('Brain', 15)} Related question</a>`
        : `<a href="#archive/${e.id}">${icon('Landmark', 16)} Check the evidence</a>`
    }
  </nav>
  <details class="claim-source">
    <summary>${icon('BookOpen', 17)}<span>${second ? 'Compare two studies' : 'Source and limitations'}</span>${icon('ChevronDown', 16)}</summary>
    ${c.comparison ? `<p class="claim-compare">${esc(c.comparison.guide)}</p>` : ''}
    ${source(e, !!second)}
    ${second ? source(second, true) : ''}
  </details>`
}

function bindCopy(c: Claim) {
  const button = $('#copy-claim')
  button.onclick = async () => {
    const url = new URL(location.href)
    url.hash = href(c)
    try {
      await navigator.clipboard.writeText(url.href)
      button.innerHTML = icon('Check', 17)
      button.setAttribute('aria-label', 'Case link copied')
      window.setTimeout(() => {
        button.innerHTML = icon('Link', 17)
        button.setAttribute('aria-label', 'Copy case link')
      }, 1600)
    } catch {
      window.prompt(button.title, url.href)
    }
  }
}
export function showClaims(id: string) {
  let selected = claimById.get(id)
  if (!selected || !filterClaims(group, query, topic).includes(selected)) {
    topic = costTopics.find((t) => t.id === id)?.id
    group = id === 'history' ? historyGroup : id === 'costs' || topic ? costGroup : ''
    query = ''
  }
  $('#main').innerHTML = `<div class="cortex wrap claim-guide">
  <div class="claim-mast">
    <div><a class="up-link" href="#brain/questions">${icon('ArrowLeft', 15)} All questions</a>
      <h1>Socialism &amp; the state</h1>
      <p>Claims are paraphrases. Follow each argument to the original sources.</p>
    </div>
    <div class="claim-art" aria-hidden="true">${cover('courts')}</div>
  </div>
  <div class="claim-groups" role="group" aria-label="Debate claims">
    ${categories.map((name) => `<button data-group="${groups.indexOf(name)}">${esc(name)}</button>`).join('')}
    <select aria-label="Debate claims">${categories.map((name) => `<option value="${groups.indexOf(name)}">${esc(name)}</option>`).join('')}</select>
  </div>
  <div class="claim-columns">
   <aside>
    <nav class="claim-topics" aria-label="Who pays?" hidden>
      ${costs.map((t) => `<a href="#claims/${t.id}">${esc(t.label)}</a>`).join('')}
    </nav>
    <div class="claim-search">
     ${icon('Search', 18)}
     <input id="query" type="search" aria-label="Find a claim" placeholder="Search claims or names…" autocomplete="off">
     <button id="browse-claims" aria-controls="claim-list" aria-expanded="false" aria-label="Browse claims">${icon('LayoutGrid', 19)}</button>
    </div>
    <nav id="claim-list" aria-label="Debate claims"></nav>
   </aside>
   <article id="claim-detail" aria-live="polite"></article>
  </div>
 </div>`
  const field = $('#query') as HTMLInputElement
  field.value = query
  const list = $('#claim-list')
  const panel = $('#claim-detail')
  const toggle = $('#browse-claims')
  const buttons = document.querySelectorAll<HTMLButtonElement>('.claim-groups button')
  const select = $('.claim-groups select') as HTMLSelectElement
  const topics = $('.claim-topics')
  const expand = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open))
    list.classList.toggle('expanded', open)
  }
  function update(filtering = false) {
    select.value = String(groups.indexOf(group))
    buttons.forEach((b) =>
      b.setAttribute('aria-pressed', String((groups[Number(b.dataset.group)] ?? '') === group)),
    )
    topics.hidden = group !== costGroup
    topics
      .querySelectorAll('a')
      .forEach((a, i) =>
        a.setAttribute('aria-current', costs[i].id === (topic ?? 'costs') ? 'page' : 'false'),
      )
    const matches = filterClaims(group, query, topic)
    if (!selected || !matches.includes(selected)) selected = matches[0]
    if (filtering) {
      const section =
        group === costGroup
          ? '#claims/' + (topic ?? 'costs')
          : group === historyGroup
            ? '#claims/history'
            : ''
      history.replaceState(
        { ...history.state, fromLink: null },
        '',
        !query && section && selected === matches[0]
          ? section
          : selected
            ? href(selected)
            : '#claims',
      )
    }
    list.innerHTML = matches
      .map(
        (
          c,
        ) => `<a class="claim-row" href="${href(c)}" ${selected === c ? 'aria-current="page"' : ''}>
    <small>${esc(c.subject)}</small><span>${esc(c.title)}</span></a>`,
      )
      .join('')
    if (!selected) {
      panel.innerHTML =
        '<div class="claim-empty"><p>No matching claims.</p><button>Clear filters</button></div>'
      $('.claim-empty button').onclick = () => {
        group = query = field.value = ''
        topic = undefined
        expand(false)
        update(true)
      }
      return
    }
    const current = list.querySelector<HTMLElement>('[aria-current]')!
    if (!narrow.matches)
      list.scrollTop = Math.max(
        0,
        current.offsetTop - list.clientHeight / 2 + current.offsetHeight / 2,
      )
    panel.innerHTML = details(selected, matches)
    bindCopy(selected)
  }
  toggle.onclick = () => expand(!list.classList.contains('expanded'))
  list.onclick = (event) => {
    if ((event.target as Element).closest('a')) expand(false)
  }
  field.onfocus = () => expand(true)
  field.oninput = () => {
    query = field.value
    expand(true)
    update(true)
  }
  field.onkeydown = (e) => {
    if (e.key === 'Escape') expand(false)
    if (e.key === 'Enter' && selected) {
      expand(false)
      $('#claim-detail h2').focus()
    }
  }
  function choose(index: number) {
    group = groups[index] ?? ''
    topic = undefined
    query = field.value = ''
    selected = undefined
    expand(false)
    update(true)
  }
  buttons.forEach((b) => (b.onclick = () => choose(Number(b.dataset.group))))
  select.onchange = () => choose(Number(select.value))
  update()
}
