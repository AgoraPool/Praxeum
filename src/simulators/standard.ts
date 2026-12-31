import { math } from '../shared/math'
import { derivations } from './derivations'
import { $, icon, seal } from '../shared/ui'
import { models } from './models'
import { chart, nearest } from './chart'
import { openDialog } from '../proofs/reference'
import { saveButton } from '../library/saved'

export const settings = models.map((m) => m.defaults.slice())
let selected = 0,
  playing = 0,
  step = -1
let model = models[0],
  state = settings[0],
  view = model.view(state)

export function stopModel() {
  stop()
  observer.disconnect()
}

export function startModel(index: number) {
  selected = index
  const m = models[index]
  $('#main').innerHTML = `<div class="page wrap sim-page">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${m.topic}${saveButton(m.id)}</div>
    <div class="tabs" role="group" aria-label="Economists">${models
      .map(
        (m, i) => `<button class="economist" data-select="${i}" aria-pressed="${i === selected}">
        <img src="${m.portrait}" alt="" class="portrait ${m.id}"><span class="tab-text">
        <strong>${m.name}</strong><span>${m.topic}</span></span></button>`,
      )
      .join('')}</div>
    <div class="workspace"></div>
    <a class="more-cycle" href="#simulator/cycle">${icon('ChartSpline')} Explore the Austrian business cycle model ${icon('ArrowRight')}</a>
  </div>`
  buildModel()
  const active = $('.economist[aria-pressed=true]')
  $('.tabs').scrollLeft = active.offsetLeft - $('.tabs').offsetLeft - 12
}

function buildModel() {
  stop()
  step = -1
  model = models[selected]
  state = settings[selected]
  view = model.view(state)
  document
    .querySelectorAll<HTMLElement>('.economist')
    .forEach((el, i) => el.setAttribute('aria-pressed', String(selected === i)))
  const optionControls = model.params
    .map(
      ({ name, values, min }, p) => `<label class="parameter">
    <span>${name}</span><div class="field"><select aria-label="${name}" data-param="${p + 1}">
    ${values.map((v, i) => `<option value="${i + min}" ${i + min === state[p + 1] ? 'selected' : ''}>${v}</option>`).join('')}
    </select>${icon('ChevronDown', 16)}</div></label>`,
    )
    .join('')
  $('.workspace').innerHTML = `<section class="model panel" aria-labelledby="model-title">
    <div class="panel-top"><h2 id="model-title">${model.title}</h2>
      <button class="reset" data-act="reset" title="Reset model">${icon('RotateCcw', 15)} Reset</button></div>
    <p class="intro">${model.intro}</p>
    <div id="chart"></div>
    <div class="controls ${model.params.length > 1 ? 'two' : ''}">
      <div class="quantity">
        <label for="slider">${model.slider} <output id="reading" for="slider"></output></label>
        <div class="range-wrap">
          <button data-act="play" class="play"></button>
          <input type="range" min="${model.min}" max="${model.max}" step="1" value="${state[0]}" id="slider">
          <div class="stepper">
            <button data-act="minus" aria-label="Decrease ${model.slider.toLowerCase()}">${icon('Minus', 16)}</button>
            <button data-act="plus" aria-label="Increase ${model.slider.toLowerCase()}">${icon('Plus', 16)}</button>
          </div>
        </div>
      </div>
      <div class="parameters">${optionControls}</div>
    </div>
    </section>
    <section class="proof panel" aria-labelledby="proof-heading">
      <div class="panel-top"><h2 id="proof-heading">Visual Proof</h2>${seal}</div>
      <ol class="steps"></ol>
      <div class="conclusion"></div>
      <button class="primary" data-open="proof">${icon('CodeXml', 20)} View Lean proof ${icon('ArrowRight', 18)}</button>
    </section>
    <div class="under">
      <button data-open="model">${icon('Info', 16)}Model assumptions</button>
      <button data-open="table">${icon('Table2', 16)}Data table</button>
      <button data-open="source">${icon('BookOpen', 16)}${model.full} · ${model.year}</button>
    </div>`
  $('.steps').innerHTML = view.steps
    .map(([title], i) => {
      const [explanation, formula] = derivations[model.module][i]
      return `<li><span class="ordinal">${i + 1}</span><div class="argument">
      <h3><button data-step="${i}" aria-expanded="false" aria-controls="reason-${i}">${title}${icon('ChevronDown', 15)}</button></h3>
      <p class="example"></p>
      <div class="reason" id="reason-${i}" hidden><p>${explanation}</p><div>${math(formula)}</div></div>
      </div></li>`
    })
    .join('')
  refresh()
  updatePlay()
  const chartEl = $('#chart')
  observer.disconnect()
  observer.observe(chartEl)
  const seek = (e: PointerEvent) => {
    stop()
    state[0] = nearest(chartEl, e.clientX, model)
    refresh()
  }
  chartEl.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    chartEl.setPointerCapture(e.pointerId)
    seek(e)
  }
  chartEl.onpointermove = (e) => {
    if (chartEl.hasPointerCapture(e.pointerId)) seek(e)
  }
  $('#slider').oninput = (e) => {
    stop()
    state[0] = (e.currentTarget as HTMLInputElement).valueAsNumber
    refresh()
  }
  document.querySelectorAll<HTMLSelectElement>('[data-param]').forEach((sel) => {
    sel.onchange = () => {
      stop()
      state[Number(sel.dataset.param)] = Number(sel.value)
      refresh()
    }
  })
}
document.addEventListener('click', (e) => {
  if (playing && (e.target as Element).closest('#about')) stop()
})
const observer = new ResizeObserver(() => {
  if (document.querySelector('#chart')) drawChart()
})
function drawChart() {
  chart($('#chart'), model, view, state[0], step > 0 && [0, 1, 3, 4].includes(selected))
}

function refresh() {
  view = model.view(state)
  const [x] = state,
    slider = $('#slider') as HTMLInputElement
  slider.value = x.toString()
  slider.style.setProperty('--pos', `${(100 * (x - model.min)) / (model.max - model.min)}%`)
  $('#reading').textContent = (selected > 1 ? '$' : '') + x
  ;($('[data-act=minus]') as HTMLButtonElement).disabled = x === model.min
  ;($('[data-act=plus]') as HTMLButtonElement).disabled = x === model.max
  const weak = selected === 0 && state[1] === 2
  $('.intro').textContent = weak
    ? 'With equally ranked uses, marginal utility can stay the same as supply grows.'
    : model.intro
  document.querySelectorAll('.example').forEach((el, i) => {
    el.textContent = view.steps[i][1]
  })
  $('.conclusion').innerHTML = math(view.formula)
  drawChart()
}

function updatePlay() {
  const b = $('.play')
  b.innerHTML = icon(playing ? 'Pause' : 'Play', 15)
  b.title = playing ? 'Pause simulation' : 'Play simulation'
  b.setAttribute('aria-label', b.title)
}
function stop() {
  if (!playing) return
  clearInterval(playing)
  playing = 0
  if (document.querySelector('.play')) updatePlay()
}
function play() {
  if (playing) return stop()
  if (state[0] === model.max) {
    state[0] = model.min
    refresh()
  }
  playing = window.setInterval(() => {
    state[0]++
    refresh()
    if (state[0] === model.max) stop()
  }, 1100)
  updatePlay()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stop()
})

document.addEventListener('click', (e) => {
  const button = (e.target as HTMLElement).closest('button')
  if (!button) return
  const { act, select, open, index } = button.dataset
  if (select !== undefined) location.hash = 'simulator/' + models[Number(select)].id
  if (open && ['proof', 'model', 'table', 'source'].includes(open)) {
    stop()
    const n = index === undefined ? selected : Number(index)
    openDialog(open, models[n], settings[n])
  }
  if (button.dataset.step !== undefined) {
    const i = Number(button.dataset.step)
    step = i === step ? -1 : i
    document.querySelectorAll<HTMLElement>('[data-step]').forEach((el, n) => {
      el.setAttribute('aria-expanded', String(n === step))
      $('#reason-' + n).hidden = n !== step
    })
    drawChart()
  }
  if (act === 'play') play()
  if (act === 'reset') {
    settings[selected] = model.defaults.slice()
    buildModel()
    $('[data-act=reset]').focus({ preventScroll: true })
  }
  if (act === 'minus' || act === 'plus') {
    stop()
    state[0] += act === 'minus' ? -1 : 1
    refresh()
  }
})
