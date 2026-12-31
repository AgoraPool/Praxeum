import { $, esc, icon } from '../shared/ui'
import { cover } from '../library/catalog'
import { evidence } from './data'
import { debates, type Debate, type DebateCase } from './debates'
import './guide.css'

const arrow = icon('ArrowRight', 16)
const key = 'praxeum.debates.v1'
type RecordOfChoices = Record<string, number>
function load(): RecordOfChoices {
  const clean: RecordOfChoices = {}
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    for (const d of debates)
      for (const c of d.cases) {
        const selection = data[d.id + '/' + c.note]
        if (Number.isInteger(selection) && c.options[selection])
          clean[d.id + '/' + c.note] = selection
      }
  } catch {
    /* Readers can still finish a debate without browser storage. */
  }
  return clean
}
const choices = load()
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(choices))
  } catch {
    /* Keep this session in memory. */
  }
}
const choice = (d: Debate, c: DebateCase) => choices[d.id + '/' + c.note]
const count = (d: Debate) => d.cases.filter((c) => choice(d, c) !== undefined).length
const route = (d: Debate, step: string) => '#debate/' + d.id + '/' + step
function resume(d: Debate) {
  return route(d, d.cases.find((c) => choice(d, c) === undefined)?.note ?? 'recap')
}
const medallion = (d: Debate) =>
  `<span aria-hidden="true" class="engraved-seal"><span class="seal-print">${cover(d.art)}</span></span>`
function progress(d: Debate) {
  const n = count(d)
  if (n === d.cases.length) return 'Review debate'
  if (n) return 'Resume · ' + n + ' of ' + d.cases.length + ' explored'
  return d.level + ' · ' + d.cases.length + ' cases'
}
function shelfItem(d: Debate) {
  return `<a href="${resume(d)}" class="debate-row">${medallion(d)}
    <div><strong>${esc(d.title)}</strong><small>${progress(d)}</small></div>${arrow}</a>`
}
export function featuredDebates() {
  const active = debates.filter((d) => count(d) > 0 && count(d) < d.cases.length)
  const featured = [...active, ...debates.filter((d) => !active.includes(d))].slice(0, 3)
  return `<section class="guide-feature">
    <div class="guide-head"><h2>Guided debates</h2><a href="#debates">View all ${debates.length} ${arrow}</a></div>
    <div class="guide-shelf">${featured.map(shelfItem).join('')}</div></section>`
}

export function debateLinks(note: string) {
  const paths = debates.filter((d) => d.cases.some((c) => c.note === note))
  return paths.length
    ? `<h3>Guided debate</h3><div class="node-links">${paths.map((d) => `<a href="${route(d, note)}">${esc(d.title)} ${arrow}</a>`).join('')}</div>`
    : ''
}

export function guideIndex() {
  $('#main').innerHTML = `<div class="cortex wrap guide-index">
    <a class="up-link" href="#brain">${icon('ArrowLeft', 15)} All questions</a>
    <h1>Guided debates</h1>
    <p>Pick a case and decide what follows. Compare the reasoning behind each answer, then check it against the sources. Your choices stay in this browser.</p>
    <div class="guide-library">${debates
      .map(
        (d) => `<a href="${resume(d)}" class="guide-entry">
      ${medallion(d)}<div><small>${progress(d)}</small><h2>${esc(d.title)}</h2><p>${esc(d.summary)}</p></div>${arrow}
    </a>`,
      )
      .join('')}</div></div>`
}
function caseResources(c: DebateCase) {
  const item = evidence.find((e) => e.id === c.source)
  return `<div class="case-tools">
      <a href="#note/${c.note}">${icon('Brain', 16)} Read the objection</a>
      ${c.model ? `<a href="#simulator/${c.model}${c.scenario ? '/' + c.scenario : ''}">${icon('ChartSpline', 16)} Run simulator</a>` : ''}
      ${c.proof ? `<button data-theorem-id="${c.proof}">${icon('ShieldCheck', 16)} Lean proof</button>` : ''}
      ${c.reading ? `<a href="#read/${c.reading}">${icon('BookOpen', 16)} Further reading</a>` : ''}
    </div>
    ${item ? `<a class="case-source" href="#archive/${item.id}">${icon('ScrollText', 17)}<span>${esc(item.title)} <small> · ${esc(item.author)}, ${esc(item.year)}</small></span>${icon('ArrowUpRight', 15)}</a>` : ''}`
}
function outline(d: Debate, step: string) {
  const total = count(d)
  return `<div class="outline-top">${medallion(d)}<div><small>${d.level}</small><h2>${esc(d.title)}</h2></div></div>
    <nav aria-label="Cases">${d.cases.map((c, i) => `<a href="${route(d, c.note)}" ${step === c.note ? 'aria-current="step"' : ''} class="${choice(d, c) !== undefined ? 'seen' : ''}"><span>${choice(d, c) !== undefined ? icon('Check', 14) : i + 1}</span>${esc(c.label)}</a>`).join('')}
    ${total === d.cases.length ? `<a href="${route(d, 'recap')}" ${step === 'recap' ? 'aria-current="step"' : ''}><span>${icon('BookOpen', 13)}</span>Takeaways</a>` : ''}</nav>
    <div class="guide-progress"><progress value="${total}" max="${d.cases.length}" aria-label="Cases explored"></progress>${total} of ${d.cases.length} explored</div>`
}
function recap(d: Debate) {
  return `<article class="case-body recap">
    <div class="case-number">Takeaways</div>
    <h1>${esc(d.title)}</h1>
    <p>${esc(d.finding)}</p>
    <h2>What remains open?</h2>
    <p>${esc(d.open)}</p>
    <h2>Review your choices</h2>
    ${d.cases.map((c) => `<a class="choice-review" href="${route(d, c.note)}"><div><small>${esc(c.label)}</small>${esc(c.options[choice(d, c)][0])}</div>${arrow}</a>`).join('')}
    <div class="case-paging"><button id="restart-debate">${icon('RotateCcw', 15)} Start over</button><a class="guide-primary" href="#debates">More debates ${arrow}</a></div>
  </article>`
}
function caseBody(d: Debate, c: DebateCase, index: number) {
  return `<article class="case-body">
    <div class="case-number">Case ${index + 1} of ${d.cases.length} <b>·</b> ${esc(c.label)}</div>
    <h1>${esc(c.question)}</h1>
    <p>${esc(c.situation)}</p>
    <div class="case-options" role="group" aria-label="Compare answers">${c.options.map(([label], i) => `<button data-option="${i}" aria-pressed="false"><span>${'ABC'[i]}</span>${esc(label)}</button>`).join('')}</div>
    <div class="case-feedback" aria-live="polite"></div>
    <details class="case-references"><summary>Check the argument</summary>${caseResources(c)}</details>
    <div class="case-paging">
      <a href="${index ? route(d, d.cases[index - 1].note) : '#debates'}">${icon('ArrowLeft', 16)} ${index ? 'Previous' : 'All debates'}</a>
      <a class="guide-primary" id="next-case"></a>
    </div>
  </article>`
}
export function showDebate(id: string, step?: string) {
  const d = debates.find((x) => x.id === id)
  if (!d) return guideIndex()
  const complete = count(d) === d.cases.length
  const summary = step === 'recap' && complete
  const c = d.cases.find((s) => s.note === step)
  if (!summary && !c) {
    const target = resume(d)
    if (location.hash !== target) history.replaceState(null, '', target)
    return showDebate(d.id, target.split('/')[2])
  }
  const current = c?.note ?? 'recap'
  $('#main').innerHTML = `<div class="cortex wrap guide">
    <div class="guide-head"><a href="#debates">${icon('ArrowLeft', 16)} Guided debates</a><button id="share-case">${icon('Link', 16)} Copy link</button></div>
    <div class="case-layout"><aside class="guide-outline">${outline(d, current)}</aside>
      ${c ? caseBody(d, c, d.cases.indexOf(c)) : recap(d)}
    </div></div>`
  $('#share-case').onclick = async (e) => {
    const button = e.currentTarget as HTMLButtonElement
    try {
      await navigator.clipboard.writeText(location.href)
      button.textContent = 'Link copied'
    } catch {
      window.prompt('Copy this link', location.href)
    }
  }
  if (!c) {
    $('#restart-debate').onclick = () => {
      if (!confirm('Clear your answers for this debate and start again?')) return
      for (const entry of d.cases) delete choices[d.id + '/' + entry.note]
      save()
      location.hash = resume(d)
    }
    return
  }
  bindCase(d, c)
}
function bindCase(d: Debate, c: DebateCase) {
  const index = d.cases.indexOf(c)
  const options = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-option]'))
  const update = () => {
    const selected = choice(d, c)
    const answered = selected !== undefined
    const next = $('#next-case') as HTMLAnchorElement
    const atEnd = index === d.cases.length - 1
    const showSummary = count(d) === d.cases.length
    next.href = showSummary || atEnd ? resume(d) : route(d, d.cases[index + 1].note)
    if (!answered && atEnd) next.href = '#debates'
    next.innerHTML =
      (showSummary
        ? 'Takeaways'
        : !answered
          ? atEnd
            ? 'Leave for later'
            : 'Skip for now'
          : atEnd
            ? 'Finish earlier cases'
            : 'Next case') + arrow
    next.classList.toggle('quiet', !answered)
    if (!answered) return
    options.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)))
    const best = selected === c.best
    $('.case-feedback').innerHTML =
      `<div><h2>${best ? 'What follows' : 'Where the reasoning slips'}</h2><p>${esc(c.options[selected][1])}</p>
      ${best ? '' : `<h3>Better supported · ${'ABC'[c.best]}</h3><p>${esc(c.options[c.best][0])} ${esc(c.options[c.best][1])}</p>`}</div>`
    $('.guide-outline').innerHTML = outline(d, c.note)
    ;($('.case-references') as HTMLDetailsElement).open = true
  }
  options.forEach(
    (b, i) =>
      (b.onclick = () => {
        choices[d.id + '/' + c.note] = i
        save()
        update()
        const feedback = $('.case-feedback')
        if (feedback.getBoundingClientRect().bottom > innerHeight - 30) {
          feedback.scrollIntoView({
            block: 'center',
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          })
        }
      }),
  )
  update()
}
