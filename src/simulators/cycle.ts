import { math } from '../shared/math'
import './cycle.css'
import data from '../verified/tables.json'
import { $, icon, seal } from '../shared/ui'
import { saveButton } from '../library/saved'
import { modal } from '../proofs/reference'
import { models } from './models'
import { atQuarter, timeline, type Quarter } from './timeline'

const paths = data.cycle as Quarter[][][][]
const params = [5, 0, 0]
let q = 6,
  interval = 0
const inputs = [
  ['Temporary credit', 'Extra bank lending that expires in Q9–12.'],
  ['Voluntary saving', 'Extra funds backed by deferred consumption.'],
  ['Later saving', 'New saving that arrives as credit expires.'],
]
const presets = [
  { label: 'Credit boom', values: [5, 0, 0] },
  { label: 'Savings boom', values: [0, 5, 0] },
  { label: 'Soft landing', values: [5, 0, 5] },
]
const chartObserver = new ResizeObserver(() => draw())
const path = () => paths[params[0]][params[1]][params[2]]
const proof = (name: string) =>
  `<button data-theorem-id="Cycle.${name}" class="lemma-link">${icon('CodeXml', 16)}${name} ${icon('ArrowUpRight', 14)}</button>`
const range = (el: HTMLInputElement, v: number) => {
  el.value = String(v)
  el.style.setProperty('--pos', (v / Number(el.max)) * 100 + '%')
}
const count = (n: number, s = 'project') => n + ' ' + s + (n === 1 ? '' : 's')
const phase = () =>
  q === 0 ? 'Starting point' : q <= 4 ? 'Expansion' : q <= 8 ? 'Peak funding' : 'Rollover'

export function stopCycle() {
  pause()
  chartObserver.disconnect()
}
function pause() {
  clearInterval(interval)
  interval = 0
  if (document.querySelector('#run-cycle')) updateButton()
}
function updateButton() {
  const b = $('#run-cycle')
  b.innerHTML = icon(interval ? 'Pause' : 'Play', 15)
  b.setAttribute('aria-label', interval ? 'Pause cycle' : 'Play cycle')
  b.title = interval ? 'Pause cycle' : 'Play cycle'
}
function play() {
  if (interval) return pause()
  if (q === 12) q = 0
  interval = window.setInterval(() => {
    q++
    refresh()
    if (q === 12) pause()
  }, 950)
  updateButton()
  refresh()
}
document.addEventListener('click', (e) => {
  if (interval && (e.target as Element).closest('[data-theorem-id],#about')) pause()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause()
})
function draw() {
  const el = document.getElementById('timeline')
  if (el) timeline(el, path(), q)
}

export function startCycle() {
  $('#main').innerHTML = `<div class="page wrap cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Business cycles ${saveButton('cycle')}</div>
    <div class="cycle-title"><div class="pair">${[models[2], models[3]].map((m) => `<img class="portrait" src="${m.portrait}" alt="">`).join('')}</div>
      <div><h1>Austrian Business Cycle Theory</h1><p>Ludwig von Mises &amp; F. A. Hayek <span>·</span> An illustrative model of credit and investment</p></div>
    </div>
    <div class="experiment">
      <section class="panel path">
        <div class="panel-top"><h2>From boom to bust</h2><button class="reset" id="cycle-data">${icon('Table2', 16)}Data table</button></div>
        <div class="measures">
          <div><span class="swatch"></span>Loan rate <b id="rate"></b></div>
          <div><span class="swatch saving"></span>Saving-based rate <b id="natural"></b></div>
        </div>
        <div class="timeline-wrap"><div id="timeline"></div>
        <div class="measures lower">
          <div><span class="swatch"></span>Active projects <b id="live"></b></div>
          <div><span class="swatch saving"></span>Saving capacity <b id="backed"></b></div>
        </div>
        </div><div class="timebar">
          <button class="play" id="run-cycle"></button>
          <label for="quarter" id="q-label"></label>
          <input type="range" id="quarter" min="0" max="12" step="1" aria-label="Quarter">
          <div class="stepper">
            <button id="q-prev" aria-label="Previous quarter">${icon('Minus', 16)}</button>
            <button id="q-next" aria-label="Next quarter">${icon('Plus', 16)}</button>
          </div>
        </div>
      </section>
      <section class="panel levers">
        <div class="panel-top"><h2>Funding assumptions</h2><button id="cycle-reset" class="reset">${icon('RotateCcw', 15)}Reset</button></div>
        <div class="presets">${presets.map(({ label }, i) => `<button data-preset="${i}">${label}</button>`).join('')}</div>
        <p>Four projects have funding at the start. Compare temporary bank credit with loans backed by real saving.</p>
        <div class="levers-body">${inputs
          .map(
            ([name, desc], i) => `<div class="lever">
           <label for="lever-${i}">${name}<output id="out-${i}" for="lever-${i}"></output></label>
           <input type="range" id="lever-${i}" min="0" max="8" step="1" aria-describedby="hint-${i}"/>
           <p id="hint-${i}">${desc}</p>
         </div>`,
          )
          .join('')}</div>
        <div class="outcome" id="outcome" aria-live="polite"></div>
      </section>
    </div>
    <section class="panel projects">
      <div class="panel-top"><h2 id="portfolio-title"></h2><button data-theorem-id="Cycle.marginal_project">${icon('CodeXml', 17)} Project rule</button></div>
      <p>Each tile shows a project’s annual yield. Only yields strictly above the loan rate qualify.</p>
      <div id="ladder"></div>
      <div class="ladder-key" id="ladder-key"></div>
      <p class="story" id="story"></p>
    </section>
    <section class="cycle-proof">
      <div class="panel-top"><h2>Why the projects fail or survive</h2>${seal}</div>
      <div id="cycle-steps"></div>
    </section>
    <details class="panel premises"><summary>Model assumptions and limits</summary>
      <p>There are twelve long projects, one per yield from 1% to 12%. Each project needs one equal loan, renewed every quarter. Rates are comparable annual quotes. Firms rank projects by yield and act as if the current quote will persist. A loan at a project’s own yield gives zero margin, so the firm passes.</p>
      <p>Four lots of real saving are available initially. At each date the bank posts the lowest nonnegative whole percentage rate at which enough loans are available for the projects that qualify. With F lots the quote is max(0, 12 − F)%. For the saving-based benchmark, omit temporary credit. This is a stylized rate schedule, not an estimate of a real economy’s natural rate.</p>
      <p>From Q0 to Q4, voluntary saving and temporary credit rise in four steps. The funding mix holds through Q8. Between Q8 and Q12, temporary lending falls to zero and later saving takes its place. The model rounds funding to whole lots. At each rollover the highest yields get priority. Entry stops at Q4. New capacity beyond the original cohort stays idle.</p>
      <p>The shaded gap shows plans that depend on temporary finance. Abandonment is the model’s proxy for realized malinvestment. It assumes no outside refinancing, no conversion of projects to other uses, and no rescue by higher future yields. A bust here means a contraction in this cohort. The model makes no forecast of GDP, employment or total losses.</p>
      <div class="proof-links">${proof('eligible_count')} ${proof('market_clears')} ${proof('boom_endpoint')} ${proof('rollover_endpoint')}</div>
    </details>
    <a class="reading-banner" href="#read/cycle-paper">${icon('BookOpen', 24)}<div><strong>When does cheap credit mislead investors?</strong><span>Read the paper, objections, and sources from Mises, Hayek, and their critics.</span></div>${icon('ArrowRight', 20)}</a>
  </div>`
  const timelineEl = $('#timeline')
  chartObserver.observe(timelineEl)
  timelineEl.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    timelineEl.setPointerCapture(e.pointerId)
    setQuarter(atQuarter(timelineEl, e.clientX))
  }
  timelineEl.onpointermove = (e) => {
    if (timelineEl.hasPointerCapture(e.pointerId)) setQuarter(atQuarter(timelineEl, e.clientX))
  }
  $('#run-cycle').onclick = play
  $('#quarter').oninput = (e) => setQuarter((e.target as HTMLInputElement).valueAsNumber)
  $('#q-prev').onclick = () => setQuarter(q - 1)
  $('#q-next').onclick = () => setQuarter(q + 1)
  $('#cycle-data').onclick = table
  $('#cycle-reset').onclick = () => choose(0)
  document
    .querySelectorAll<HTMLElement>('[data-preset]')
    .forEach((el, i) => (el.onclick = () => choose(i)))
  inputs.forEach(
    (_, i) =>
      ($('#lever-' + i).oninput = (e) => {
        pause()
        params[i] = (e.target as HTMLInputElement).valueAsNumber
        renderScenario()
      }),
  )
  updateButton()
  renderScenario()
}

function choose(i: number) {
  pause()
  q = i === 2 ? 12 : 6
  params.splice(0, 3, ...presets[i].values)
  renderScenario()
}
function setQuarter(n: number) {
  pause()
  q = Math.min(12, Math.max(0, n))
  refresh()
}
function renderScenario() {
  const [, , later] = params
  const [natural, rate, , peak, excess] = path()[4]
  const [, final, , , , closed] = path()[12]
  document
    .querySelectorAll<HTMLElement>('[data-preset]')
    .forEach((el, i) =>
      el.setAttribute('aria-pressed', String(presets[i].values.every((v, k) => v === params[k]))),
    )
  params.forEach((v, i) => {
    range($('#lever-' + i) as HTMLInputElement, v)
    $('#out-' + i).textContent = String(v)
  })
  $('#outcome').innerHTML =
    `<strong>${closed ? count(closed) + ' abandoned' : 'All projects survive'} by Q12</strong>
    <p>${excess ? `At the peak, ${count(excess)} ${excess === 1 ? 'relies' : 'rely'} on temporary funding. ${later ? `Later saving covers ${Math.min(excess, later)}.` : 'No new saving arrives at rollover.'}` : 'No project relies on temporary funding at the peak.'}</p>`
  const steps = [
    [
      'The interest rate signal',
      `The benchmark is ${natural}%. The bank quotes ${rate}%. ${excess ? 'Firms assume cheap loans will last and commit labor and equipment to long projects.' : 'Both rates coincide. Temporary credit creates no extra opening here.'}`,
      String.raw`r_* - r = ${natural} - ${rate} = ${excess}`,
      'rate_wedge',
    ],
    [
      'Exposure to malinvestment',
      `${count(peak)} qualify. ${excess ? `Yields above ${rate}% through ${natural}% depend on cheap credit. Equal lending backed by saving would support all ${peak}.` : 'All can be supported by voluntary saving. A low rate alone does not establish a mistake.'}`,
      String.raw`E=\min(${params[0]},${natural})=${excess}`,
      'savings_comparison',
    ],
    [
      'The rollover test',
      `At Q12 the rate is ${final}%. ${closed ? `${count(closed)} ${closed === 1 ? 'fails' : 'fail'} to qualify as credit expires. The unfinished projects represent malinvestment.` : 'No commitment is lost. Remaining funding covers every project already started.'}`,
      String.raw`B=\max(0,${excess}-${later})=${closed}`,
      'bust_size',
    ],
  ]
  $('#cycle-steps').innerHTML = steps
    .map(
      ([title, text, formula, name], i) => `<div class="panel">
    <h3><span class="ordinal">${i + 1}</span>${title}</h3><p>${text}</p>
    <div class="formula">${math(formula)}</div>${proof(name)}</div>`,
    )
    .join('')
  refresh()
}
function refresh() {
  const [natural, rate, capacity, live, excess, lost, started] = path()[q]
  range($('#quarter') as HTMLInputElement, q)
  $('#q-label').textContent = 'Q' + q + ' · ' + phase()
  ;($('#q-prev') as HTMLButtonElement).disabled = q === 0
  ;($('#q-next') as HTMLButtonElement).disabled = q === 12
  $('#rate').textContent = rate + '%'
  $('#natural').textContent = natural + '%'
  $('#live').textContent = String(live)
  $('#backed').textContent = String(capacity)
  $('#portfolio-title').textContent = 'Q' + q + ' · Project viability'
  const states = ['Backed by saving', 'Exposed', 'Abandoned', 'Not started']
  const counts = [live - excess, excess, lost, 12 - started]
  $('#ladder').innerHTML = Array.from({ length: 12 }, (_, i) => {
    const state = i < live - excess ? 0 : i < live ? 1 : i < started ? 2 : 3
    return `<div class="status-${state}" aria-label="${12 - i}% yield, ${states[state]}" title="${states[state]}">${12 - i}%</div>`
  }).join('')
  $('#ladder-key').innerHTML = states
    .map((s, i) => `<span><i class="status-${i}"></i>${s} (${counts[i]})</span>`)
    .join('')
  $('#story').textContent =
    q === 0
      ? 'At 8%, only the four projects with yields of 9% through 12% qualify. Press play or drag either chart to trace the cohort.'
      : `${count(live)} ${live === 1 ? 'is' : 'are'} active. ` +
        (excess
          ? `${excess === 1 ? 'The project in gold needs' : 'The ' + excess + ' in gold need'} continued cheap finance or more saving to survive. `
          : 'Current saving can support all active projects. ') +
        (lost ? `So far ${count(lost)} ${lost === 1 ? 'has' : 'have'} lost funding.` : '')
  draw()
}
function table() {
  pause()
  modal(
    'table',
    'Quarterly data',
    `<p>Temporary credit ${params[0]} · Voluntary saving ${params[1]} · Later saving ${params[2]}</p>
    <div class="data-scroll"><table><thead><tr>${['Q', 'Benchmark', 'Rate', 'Capacity', 'Active', 'Exposed', 'Closed', 'Starts to date'].map((t) => `<th>${t}</th>`).join('')}</tr></thead><tbody>
    ${path()
      .map(
        (row, i) =>
          `<tr class="${i === q ? 'current' : ''}"><td>${i}</td>${row.map((v, k) => `<td>${v}${k < 2 ? '%' : ''}</td>`).join('')}</tr>`,
      )
      .join('')}
    </tbody></table></div>`,
  )
}
