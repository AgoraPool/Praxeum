import './style.css'
import { derivations } from './derivations'
import { $, brand, icon, math, seal } from './ui'
import { models } from './models'
import { chart, nearest } from './chart'
import { dialog, openDialog, library, sources } from './reference'

const settings = models.map((m) => m.defaults.slice())
const pageNames = ['Simulator', 'Proof library', 'Sources']
const routes = ['simulator', 'proofs', 'sources']
const pages = ['ChartSpline', 'BookOpen', 'LibraryBig'] as const
const main = $('#main')
let page = 0,
  selected = 0,
  playing = 0,
  step = -1
let model = models[0],
  state = settings[0],
  view = model.view(state)

function header() {
  $('#site-header').innerHTML = `<div class="wrap head">
    <a class="brand" href="#simulator" aria-label="Praxeum home">${brand}</a>
    <nav aria-label="Main">${routes.map((s, i) => `<a ${i === page ? 'aria-current="page"' : ''} href="#${s}">${icon(pages[i], 17)}${pageNames[i]}</a>`).join('')}</nav>
    <button class="help" data-open="help">${icon('CircleHelp', 17)}How it works</button></div>`
}

function hero(title: string, sub: string) {
  return `<div class="hero"><div class="scenery" aria-hidden="true"></div>
    <h1>${title}</h1><p>${sub}</p></div>`
}
function simulator() {
  main.innerHTML =
    hero(
      'Austrian Economics Simulator',
      'Explore economic theories through interactive models and proofs in Lean 4.',
    ) +
    `<div class="tabs" role="group" aria-label="Economists">${models
      .map(
        (m, i) => `
      <button class="economist" data-select="${i}" aria-pressed="${i === selected}">
        <img src="${m.portrait}" alt="" class="portrait ${m.id}"><span class="tab-text">
        <strong>${m.name}</strong><span>${m.topic}</span></span></button>`,
      )
      .join('')}</div>
    <div class="workspace"></div>`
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
const observer = new ResizeObserver(() => {
  if (!page) drawChart()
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
  if (!page) updatePlay()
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

function render() {
  stop()
  observer.disconnect()
  if (dialog.open) dialog.close()
  const route = location.hash.slice(1).split('/')
  page = Math.max(0, routes.indexOf(route[0]))
  const idx = models.findIndex((m) => m.id === route[1])
  if (idx >= 0) selected = idx
  header()
  if (page === 0) simulator()
  else if (page === 1)
    main.innerHTML =
      hero(
        'Proof Library',
        'Explore the mathematical claim, assumptions, and verified Lean source for each model.',
      ) + library()
  else
    main.innerHTML =
      hero('Sources', 'Read the original works that inspired these five economic models.') + sources()
  document.title = `${page ? pageNames[page] : 'Austrian Economics Simulator'} · Praxeum`
  window.scrollTo(0, 0)
}

document.addEventListener('click', (e) => {
  const button = (e.target as HTMLElement).closest('button')
  if (!button) return
  const { act, select, open, index } = button.dataset
  if (select !== undefined) {
    const n = Number(select)
    if (page !== 0) {
      location.hash = 'simulator/' + models[n].id
    } else if (n !== selected) {
      selected = n
      history.replaceState(null, '', '#simulator/' + models[n].id)
      buildModel()
      button.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
    }
  }
  if (open) {
    stop()
    openDialog(
      open,
      models[index === undefined ? selected : Number(index)],
      settings[index === undefined ? selected : Number(index)],
    )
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
window.addEventListener('hashchange', render)
render()
