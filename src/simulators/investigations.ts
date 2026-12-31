import './lab.css'
import './investigations.css'
import { $, esc, icon } from '../shared/ui'
import { saveButton } from '../library/saved'
import { builtinNotes, evidence } from '../brain/data'
import { caseIndex, type CaseId } from './caseIndex'
import { caseText } from './caseText'
import data from '../verified/tables.json'

type Experiment = (typeof caseIndex)[number]
type Grid = { axes: number[][]; rows: number[][] }

const percentages: Partial<Record<CaseId, number[]>> = {
  'orchard-sale': [0],
  'gallery-gifts': [1],
  'award-limit': [0],
  'wage-bargain': [0],
}
const number = (v: number) =>
  String(v)
    .replace('-', '−')
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
const signed = (v: number) => (v > 0 ? '+' : '') + number(v)
const change = (key: string, value: string) => {
  const el = $('#' + key)
  if (el.textContent !== value) el.textContent = value
}

// Lean enumerates a Cartesian product in row-major order. Never clamp a
// malformed shared link to a different case. Use the named opening example.
export function rowAt(grid: Grid, values: number[]) {
  if (values.length !== grid.axes.length) return
  let index = 0
  for (const [i, axis] of grid.axes.entries()) {
    const k = axis.indexOf(values[i])
    if (k < 0) return
    index = index * axis.length + k
  }
  return grid.rows[index]
}

function numericLayout(id: CaseId) {
  const t = caseText[id]
  return `<div class="investigation-totals" aria-live="polite">
    <div><span>${t.results[2]}</span><strong id="case-difference" translate="no"></strong></div>
    <div><span>${t.results[3]}</span><strong id="case-extra" translate="no"></strong></div>
    </div>
    <div class="investigation-key">${t.results
      .slice(0, 2)
      .map((s, i) => `<span>${s} <b id="case-value-${i}" translate="no"></b></span>`)
      .join('')}</div>
    <svg id="case-plot" viewBox="0 0 540 192" aria-hidden="true" translate="no"></svg>
    <label class="investigation-axis"><span>Plot against</span><select id="case-axis">${t.labels.map((s, i) => `<option value="${i}">${s}</option>`).join('')}</select></label>`
}

function plot(grid: Grid, values: number[], axis: number) {
  const domain = grid.axes[axis]
  const points = domain.map((v) => {
    const alt = values.slice()
    alt[axis] = v
    return rowAt(grid, alt)!
  })
  const ys = points.flatMap((r) => r.slice(0, 2))
  const low = Math.min(0, ...ys)
  const high = Math.max(0, ...ys)
  // Integer ticks, including a zero baseline, even if both series coincide.
  const step = Math.max(1, Math.ceil((high - low) / 4))
  const bottom = Math.floor(low / step) * step
  const top = Math.max(bottom + step, Math.ceil(high / step) * step)
  const x = (i: number) => 45 + (469 * i) / (domain.length - 1)
  const y = (v: number) => 158 - (145 * (v - bottom)) / (top - bottom)
  const cursor = domain.indexOf(values[axis])
  const ticks = Array.from({ length: 1 + (top - bottom) / step }, (_, i) => bottom + i * step)
  const marks = new Set(
    Array.from({ length: 5 }, (_, i) => Math.round((i * (domain.length - 1)) / 4)),
  )
  $('#case-plot').innerHTML = `<g fill="currentColor">
    ${ticks.map((v) => `<path d="M45 ${y(v)}h469" stroke="${v === 0 ? '#b9af97' : 'var(--line)'}"/><text x="37" y="${y(v) + 4}" text-anchor="end">${number(v)}</text>`).join('')}
    ${[...marks].map((i) => `<text x="${x(i)}" y="181" text-anchor="middle">${number(domain[i])}</text>`).join('')}</g>
    <path d="M${x(cursor)} 6V159" stroke="currentColor" stroke-dasharray="3 4"/>
    ${[1, 0]
      .map(
        (
          j,
        ) => `<polyline fill="none" stroke="${j ? 'var(--ink)' : '#b37a0c'}" stroke-width="${j ? 3 : 2.6}" points="${points.map((r, i) => `${x(i)},${y(r[j])}`).join(' ')}"/>
      <circle cx="${x(cursor)}" cy="${y(points[cursor][j])}" r="${j ? 6 : 4.5}" stroke="var(--white)" fill="${j ? 'var(--ink)' : '#b37a0c'}"/>`,
      )
      .join('')}`
}

function logicLayout(id: CaseId) {
  const { results } = caseText[id]
  if (id === 'reading-rights')
    return `<div class="rank-count"><span>Compatible rankings</span><strong id="case-count"></strong></div>
  <svg class="case-cycle" viewBox="0 0 360 176" aria-hidden="true">
    <defs><marker id="case-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 6 3 0 6Z" fill="#aa7214"/></marker></defs>
    <path class="cycle-edge" d="M145 48 94 118"/><path class="cycle-edge" d="M266 118 215 48"/><path class="cycle-edge" d="M116 142H244"/>
    ${['Nobody', 'Ada', 'Ben'].map((name, i) => `<g transform="translate(${[180, 65, 295][i]} ${[26, 142, 142][i]})"><rect x="-47" y="-22" width="94" height="44" rx="22"/><text y="6" text-anchor="middle">${name}</text></g>`).join('')}
  </svg>
  <div class="rank-title">Best to worst</div>
  <div id="case-orders" aria-live="polite"></div>`
  return `<h2>In this example</h2><dl class="logic-findings" aria-live="polite">${results.map((label, i) => `<div><dt>${label}</dt><dd id="case-rule-${i}"></dd></div>`).join('')}</dl>`
}

// Same order of candidate rankings as Standing.orders. The flags and
// count come from Lean, including the impossible three-comparison case.
const rankings = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
]
function renderLogic(id: CaseId, values: number[], row: number[]) {
  if (id === 'reading-rights') {
    change('case-count', number(row[0]) + ' / 6')
    document
      .querySelectorAll('.cycle-edge')
      .forEach((el, i) => el.classList.toggle('on', !!values[i]))
    $('#case-orders').innerHTML =
      rankings
        .map((order, i) =>
          row[i + 1]
            ? `<div>${order.map((j) => `<span>${caseText[id].results[j]}</span>`).join(' › ')}</div>`
            : '',
        )
        .join('') || '<span>No consistent ranking</span>'
    return Math.min(2, row[0])
  }
  row.forEach((v, i) => {
    const node = $('#case-rule-' + i)
    node.classList.toggle('yes', !!v)
    node.innerHTML =
      icon(v ? 'Check' : 'Minus', 15) + `<span>${v ? 'Applies' : 'Does not apply'}</span>`
  })
  if (id === 'invited-route') return row[2] ? 2 : row[1] ? 1 : 0
  if (id === 'repair-invoice') return row[1] ? 2 : row[2] ? 1 : 0
  return row[1] ? 2 : row[3] ? 1 : 0
}

export function startInvestigation(item: Experiment, step = '') {
  const { id, note, article, proof } = item
  const grid = data.investigations[id]
  const model = caseText[id]
  const logic = grid.axes.every((axis) => axis.length === 2)
  const question = builtinNotes.find((n) => n.id === note)!
  const study = evidence.find((e) => e.notes.includes(note) && e.notes[0] === note)
  const initial = step
    .match(/^(-?\d{1,3})-(-?\d{1,3})-(-?\d{1,3})(?:-(-?\d{1,3}))?$/)
    ?.slice(1)
    .filter((x) => x != null)
    .map(Number)
  const defaults = initial && rowAt(grid, initial) ? initial : model.presets[0][1]
  $('#main').innerHTML = `<div class="page wrap lab investigation">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${question.topic} ${saveButton(id)}</div>
    <h1>${model.title}</h1>
    <p class="lab-intro">${model.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">
        ${logic ? logicLayout(id) : numericLayout(id)}
        <p id="case-verdict" role="status"></p>
      </section>
      <section class="lab-inputs">
        <h2>Change assumptions</h2>
        <div class="lab-cases">${model.presets.map(([label], i) => `<button data-example="${i}">${label}</button>`).join('')}</div>
        ${model.labels
          .map((label, i) => {
            const a = grid.axes[i]
            return logic
              ? `<label class="case-toggle"><span>${label}</span><input type="checkbox" id="case-${i}"></label>`
              : `<label for="case-${i}"><span>${label}</span><output for="case-${i}" id="case-n-${i}" translate="no"></output></label>
             <input id="case-${i}" type="range" min="${a[0]}" step="${a[1] - a[0]}" max="${a[a.length - 1]}">`
          })
          .join('')}
        <div class="case-share"><span>${logic ? 'Stated assumptions' : 'Hypothetical figures'}</span>
        <button id="case-copy">${icon('Link', 14)} <span>Copy scenario</span></button></div>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>${model.method}</p>
        ${logic ? '' : '<div id="case-equation" translate="no"></div>'}
        <h3>What remains open</h3><p>${model.limit}</p>
      </details>
      <button data-theorem-id="${proof}">${icon('ShieldCheck', 16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">
      <a href="#note/${note}">The original question ${icon('ArrowRight', 15)}</a>
      <a href="#read/${article}">Read the analysis ${icon('ArrowRight', 15)}</a>
      ${study ? `<a href="#archive/${esc(study.id)}">Evidence behind the article ${icon('ArrowRight', 15)}</a>` : ''}
    </nav>
  </div>`

  const controls = model.labels.map((_, i) => $('#case-' + i) as HTMLInputElement)
  const buttons = document.querySelectorAll<HTMLButtonElement>('.investigation [data-example]')
  const copy = $('#case-copy span')
  const settings = () => controls.map((c) => (logic ? Number(c.checked) : c.valueAsNumber))
  const axis = () => Number(($('#case-axis') as HTMLSelectElement).value)
  function draw() {
    const values = settings()
    const row = rowAt(grid, values)!
    buttons.forEach((b, i) =>
      b.setAttribute('aria-pressed', String(model.presets[i][1].every((v, k) => v === values[k]))),
    )
    copy.textContent = 'Copy scenario'
    if (logic) {
      change('case-verdict', model.explain[renderLogic(id, values, row)])
      return
    }
    controls.forEach((c, i) => {
      const [min, max] = [Number(c.min), Number(c.max)]
      const label = number(values[i]) + (percentages[id]?.includes(i) ? '%' : '')
      c.style.setProperty('--pos', ((values[i] - min) * 100) / (max - min) + '%')
      c.setAttribute('aria-valuetext', label)
      change('case-n-' + i, label)
    })
    const [left, right, hint] = row
    const diff = left - right
    change('case-value-0', number(left))
    change('case-value-1', number(right))
    change('case-difference', signed(diff))
    change('case-extra', number(hint))
    change('case-verdict', model.explain[1 + Math.sign(diff)])
    change(
      'case-equation',
      `${number(left)} − ${right < 0 ? '(' + number(right) + ')' : number(right)} = ${number(diff)}`,
    )
    plot(grid, values, axis())
  }
  function apply(v: number[]) {
    controls.forEach((c, i) => {
      if (logic) c.checked = !!v[i]
      else c.valueAsNumber = v[i]
    })
    draw()
  }
  controls.forEach((c) => (c.oninput = draw))
  buttons.forEach((b, i) => (b.onclick = () => apply(model.presets[i][1])))
  if (!logic) {
    $('#case-axis').onchange = draw
    const svg = document.querySelector<SVGSVGElement>('#case-plot')!
    svg.onclick = (event) => {
      const bounds = svg.getBoundingClientRect()
      const frac = (((event.clientX - bounds.left) * 540) / bounds.width - 45) / 469
      const i = axis(),
        domain = grid.axes[i]
      controls[i].valueAsNumber =
        domain[Math.round(Math.max(0, Math.min(1, frac)) * (domain.length - 1))]
      draw()
    }
  }
  $('#case-copy').onclick = async () => {
    const url = new URL(location.href)
    url.hash = 'simulator/' + id + '/' + settings().join('-')
    try {
      await navigator.clipboard.writeText(url.href)
      copy.textContent = 'Copied'
    } catch {
      window.prompt(copy.textContent || '', url.href)
    }
  }
  apply(defaults)
}
