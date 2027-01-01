import { $, esc, icon } from '../shared/ui'
import { cover } from '../library/catalog'
import { textBySource } from '../collection/index'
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
import { reviewPanel } from './claimReview'
import { reviewModes, reviewById, reviewRecords, priority, type ReviewMode } from './review'
import { fitLabels, fullTexts, reviewIntro } from './fullText'
import './claims.css'

const arrow = icon('ArrowRight', 16)
const number = (i: number) => String(i).padStart(2, '0')
const href = (c: Claim, mode?: ReviewMode) =>
  (mode ? '#claims/' + mode.id + '/' : '#claims/') + c.id
const narrow = matchMedia('(max-width: 760px)')
let group = '',
  fit = '',
  query = ''

let topic: CostTopic | undefined
let currentMode: ReviewMode | undefined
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
      ${paired && /abstract/i.test(e.locator) ? `<span class="abstract-note">${textBySource.has(e.url) ? 'Abstract cited earlier, full text checked here' : 'Abstract cited earlier'}</span>` : ''}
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

function details(c: Claim, matches: Claim[], mode?: ReviewMode) {
  // Published updates can have a different bibliography. The guide always
  // quotes its bundled reading and points at the cited edition of the study.
  const a = repositoryArticles.find((a) => a.id === c.id)!
  const e = evidence.find((e) => e.id === c.record)!
  const { comparison } = c
  const second = comparison && evidence.find((e) => e.id === comparison.record)
  const index = matches.indexOf(c)
  const pager = (dir: number) => {
    const next = matches[(index + dir + matches.length) % matches.length]
    return `<a href="${href(next, mode)}" aria-label="${dir < 0 ? 'Previous claim' : 'Next claim'}">${dir < 0 ? icon('ArrowLeft', 17) : arrow}</a>`
  }
  const tools = `<div class="claim-tools">
    <span class="claim-subject">${esc(c.subject)}</span>
    <div>${matches.length > 1 ? pager(-1) + '<small translate="no">' + number(index + 1) + ' / ' + number(matches.length) + '</small>' + pager(1) : ''}
    <button id="copy-claim" aria-label="Copy case link" title="Copy case link">${icon('Link', 17)}</button></div>
  </div>`
  if (mode) return tools + reviewPanel(c, source)
  return (
    tools +
    `<h2 tabindex="-1">${esc(c.title)}</h2>
  <h3>The strongest case</h3>
  <p>${esc(c.defense)}</p>
  <h3>${second ? 'What the evidence shows' : 'Where it falls short'}</h3>
  <p>${esc(c.reply ?? a.answer)}</p>
  <div class="claim-question"><h3>A question to press</h3><p>${esc(c.question)}</p></div>
  <a class="claim-objection" href="${href(c, reviewModes[0])}"><small>New evidence</small><span>${esc(reviewById.get(c.id)!.title)}</span>${arrow}</a>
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
  )
}

function bindCopy(c: Claim, mode?: ReviewMode) {
  const button = $('#copy-claim')
  button.onclick = async () => {
    const url = new URL(location.href)
    url.hash = href(c, mode)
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
export function showClaims(id: string, step: string) {
  const mode = reviewModes.find((m) => m.id === id)
  const data = (c: Claim) => reviewById.get(c.id)!
  function results() {
    const list = filterClaims(group, query, topic)
    return mode
      ? list
          .filter(
            (c) =>
              mode.includes(data(c)) &&
              (!fit ||
                (fit === 'abstract'
                  ? reviewRecords(data(c)).some((e) => /abstract/i.test(e.locator))
                  : fullTexts[c.id].fit === fit)),
          )
          .sort((a, b) => priority(data(b)) - priority(data(a)))
      : list
  }
  let selected = claimById.get(mode ? step : id)
  if (mode !== currentMode || !selected || !results().includes(selected)) {
    topic = costTopics.find((t) => t.id === id)?.id
    group = id === 'history' ? historyGroup : id === 'costs' || topic ? costGroup : ''
    query = fit = ''
  }
  currentMode = mode
  $('#main').innerHTML = `<div class="cortex wrap claim-guide">
  <div class="claim-mast">
    <div><a class="up-link" href="${mode ? '#claims' : '#brain/questions'}">${icon('ArrowLeft', 15)} ${mode ? 'Debate guide' : 'All questions'}</a>
      <h1>${mode ? 'Counterarguments' : 'Socialism &amp; the state'}</h1>
      <p>${mode ? reviewIntro : 'Claims are paraphrases. Follow each argument to the original sources.'}</p>
      ${mode ? '' : `<a class="review-index" href="#claims/review">Counterarguments ${arrow}</a>`}
    </div>
    <div class="claim-art" aria-hidden="true">${cover('courts')}</div>
  </div>
  <div class="claim-groups" role="group" aria-label="Debate claims">
    ${categories.map((name) => `<button data-group="${groups.indexOf(name)}">${esc(name)}</button>`).join('')}
    <select aria-label="Debate claims">${categories.map((name) => `<option value="${groups.indexOf(name)}">${esc(name)}</option>`).join('')}</select>
  </div>
  <div class="claim-columns">
   <aside>
    ${mode ? `<nav class="review-tabs" aria-label="Counterarguments">${reviewModes.map((m) => `<a href="#claims/${m.id}" ${mode === m ? 'aria-current="page"' : ''}><span>${m.label}</span><b translate="no">${Array.from(reviewById.values()).filter(m.includes).length}</b></a>`).join('')}</nav>` : ''}
    <nav class="claim-topics" aria-label="Who pays?" hidden>
      ${costs.map((t) => `<a href="#claims/${t.id}">${esc(t.label)}</a>`).join('')}
    </nav>
    ${
      mode
        ? `<select id="study-fit" aria-label="Relevance to the objection">
      <option value="">All study types</option>
      ${Object.entries(fitLabels)
        .map(([key, label]) => `<option value="${key}">${label}</option>`)
        .join('')}
      <option value="abstract">Abstract cited earlier</option>
    </select>`
        : ''
    }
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
  const study = document.querySelector<HTMLSelectElement>('#study-fit')
  if (study)
    study.onchange = () => {
      fit = study.value
      expand(true)
      update(true)
    }
  const expand = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open))
    list.classList.toggle('expanded', open)
  }
  function update(filtering = false) {
    if (study) study.value = fit
    select.value = String(groups.indexOf(group))
    buttons.forEach((b) =>
      b.setAttribute('aria-pressed', String((groups[Number(b.dataset.group)] ?? '') === group)),
    )
    topics.hidden = !!mode || group !== costGroup
    topics
      .querySelectorAll('a')
      .forEach((a, i) =>
        a.setAttribute('aria-current', costs[i].id === (topic ?? 'costs') ? 'page' : 'false'),
      )
    const matches = results()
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
        mode
          ? selected
            ? href(selected, mode)
            : '#claims/' + mode.id
          : !query && section && selected === matches[0]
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
        ) => `<a class="claim-row" href="${href(c, mode)}" ${selected === c ? 'aria-current="page"' : ''}>
    <small>${esc(c.subject)}${mode ? `<b translate="no">${priority(data(c))} / 4</b>` : ''}</small><span>${esc(mode ? data(c).title : c.title)}</span></a>`,
      )
      .join('')
    if (!selected) {
      panel.innerHTML =
        '<div class="claim-empty"><p>No matching claims.</p><button>Clear filters</button></div>'
      $('.claim-empty button').onclick = () => {
        fit = group = query = field.value = ''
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
    panel.innerHTML = details(selected, matches, mode)
    bindCopy(selected, mode)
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
