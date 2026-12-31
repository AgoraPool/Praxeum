import { math } from '../shared/math'
import './ecp.css'
import data from '../verified/tables.json'
import { $, icon, seal } from '../shared/ui'
import { saveButton } from '../library/saved'
import { modal } from '../proofs/reference'

const scenarios = data.ecp
const setups = [
  ['Rail boom', 7, 0, 8],
  ['Capacity cut', 7, 0, 2],
  ['Public benefit', 2, 4, 8],
] as const
const controls = [
  [
    'Rail’s first bid',
    'Bridges start at $32. Each successive lot is worth $2 less to its buyer.',
    8,
  ],
  ['Public benefit per rail lot', 'An assumed benefit to others, omitted from private bids.', 4],
  ['Rail capacity', 'Bridges can use all the steel that rail cannot take.', 8],
] as const
const systems = [
  ['Market prices', ['Current bids', 'Old bids', 'Price the benefit']],
  ['Central planning', ['Local feedback', 'Fixed quota', 'Full information']],
  ['Project Cybersyn', ['Capacity alerts', 'Bid feedback', 'Full feedback']],
  ['Walmart', ['Outside quote', 'Frozen at $24']],
] as const
const params = [7, 0, 8]
const modes = [0, 0, 0, 0]
let round = 1,
  guess = 4,
  timer = 0
const economy = () => scenarios[params[0]][params[1]][params[2]]
const input = (id: string) => $('#' + id) as HTMLInputElement
function slider(id: string, n: number) {
  const el = input(id)
  el.value = String(n)
  el.style.setProperty('--pos', (100 * n) / +el.max + '%')
}
const proof = (id: string, label: string) =>
  `<button class="lemma-link" data-theorem-id="${id}">${icon('CodeXml', 16)}${label} ${icon('ArrowUpRight', 14)}</button>`
const split = (x: number) => `${x} rail · ${8 - x} bridge${x === 7 ? '' : 's'}`
function row(i: number) {
  const [name, options] = systems[i]
  return `<div class="allocation" id="rule-${i}">
    <div><label for="signal-${i}">${name}</label>
    <div class="choose-rule"><select id="signal-${i}" aria-label="${name} signal">${options.map((o, j) => `<option value="${j}">${o}</option>`).join('')}</select>${icon('ChevronDown', 14)}</div></div>
    <div><div class="steel-strip" aria-hidden="true">${'<i></i>'.repeat(8)}</div><span class="split-count"></span></div>
    <strong class="split-value"></strong><span class="split-loss"></span>
  </div>`
}
function board() {
  return `<section class="panel board">
    <div class="panel-top"><h2>Who gets the steel?</h2><button class="reset" id="ecp-data">${icon('Table2', 16)}Data table</button></div>
    <p>Change the information each system receives using the menus below.</p>
    <div class="allocation headings"><span>System &amp; signal</span><div class="steel-key"><span>Rail</span><span>Bridges</span></div><span>Value</span><span>Gap</span></div>
    ${systems.map((_, i) => row(i)).join('')}
    <div class="timebar">
      <button class="play" id="feedback-play"></button>
      <label id="round-label" for="round"></label>
      <input id="round" type="range" min="0" max="4" aria-label="Feedback round"/>
      <div class="stepper"><button id="prev-round" aria-label="Previous round">${icon('Minus', 16)}</button><button id="next-round" aria-label="Next round">${icon('Plus', 16)}</button></div>
    </div>
    <p id="adjustment"></p>
  </section>`
}
function levers() {
  return `<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="reset-ecp">${icon('RotateCcw', 15)}Reset</button></div>
    <div class="presets">${setups.map(([name], i) => `<button data-setup="${i}">${name}</button>`).join('')}</div>
    <div class="levers-body">${controls
      .map(
        ([name, desc, max], i) => `<div class="lever">
      <label for="ecp-${i}">${name}<output id="param-${i}" for="ecp-${i}"></output></label>
      <input type="range" min="0" max="${max}" id="ecp-${i}" aria-describedby="unit-${i}"/>
      <p id="unit-${i}">${desc}</p>
    </div>`,
      )
      .join('')}</div>
    <div class="outcome" id="ecp-result" aria-live="polite"></div>
  </section>`
}
function puzzle() {
  return `<div class="panel puzzle">
    <div class="panel-top"><h2>Same inventory, different demand</h2>${seal}</div>
    <p>Try a separate test. You know there are eight lots and either crew can use all eight. You have to choose one split for two possible worlds. The bridge bid starts at $32 in both. There’s no extra public benefit.</p>
    <div class="worlds">${[2, 6]
      .map(
        (t, i) => `<div><h3>Rail starts at $${16 + 4 * t}</h3>
      <div class="loss-plot" id="world-${i}" role="group" aria-label="Loss by number of rail lots at a first bid of $${16 + 4 * t}">${scenarios[
        t
      ][0][8].scores
        .map(
          (a, x) =>
            `<button data-guess="${x}" style="--height:${(100 * a[2]) / 72}%" title="${split(x)} · $${a[2]} gap" aria-label="${split(x)}, gap $${a[2]}"><i></i><span>${x}</span></button>`,
        )
        .join('')}</div>
      <p id="loss-${i}"></p></div>`,
      )
      .join('')}</div>
    <div class="puzzle-control"><label id="guess-label" for="guess"></label><input id="guess" type="range" min="0" max="8" aria-label="Steel lots to rail in both worlds"/></div>
    <p class="puzzle-answer" id="puzzle-answer" aria-live="polite"></p>
    <p>Each bar shows the value forgone at that rail allocation. With the same report, a deterministic rule gives the same answer twice. This limit applies to a ministry and a company alike. A signal distinguishing the worlds breaks the premise.</p>
    ${proof('Calculation.indistinguishable_reports', 'Inspect the $8 bound')}
  </div>`
}
export function startEcp() {
  $('#main').innerHTML = `<div class="page wrap ecp cycle">
    <div class="crumb"><a href="#simulators">Simulators</a> / Economic calculation ${saveButton('ecp')}</div>
    <div class="steel-title"><h1>The Economic Calculation Problem</h1>
    <p>Eight lots of steel. Two competing uses. Can local reports do the work of prices?</p>
    <div><a href="#note/calculation">Follow the argument ${icon('ArrowRight', 15)}</a><a href="#read/calculation-debate">Academic critique ${icon('ArrowRight', 15)}</a></div></div>
    <div class="experiment">${board()}${levers()}</div>
    <section class="panel signals"><div class="panel-top"><h2>What each system knows</h2>${seal}</div>
    <p>These rules are hypothetical. Chile’s Cybersyn and Walmart illustrate different uses of information. The steel experiment simplifies both.</p>
    <div class="signal-grid">${systems.map(([name], i) => `<div><h3>${name}</h3><p id="explain-${i}"></p><div id="more-${i}"></div></div>`).join('')}</div></section>
    ${puzzle()}
    <details class="panel premises"><summary>Scoring, proof assumptions and limits</summary>
      <p>Use a common dollar yardstick. If x lots go to rail, the other 8 − x go to bridges. Sum the first x rail bids and first 8 − x bridge bids. Add the public benefit once per rail lot. The gap is the best feasible value minus the value of the chosen split. Transfers and the common stock cost do not change this ranking.</p>
      <p>Let t equal the first rail bid minus $16, divided by four. Let e equal the benefit per rail lot divided by four. Each additional lot used by either side earns $2 less than the last. With capacity c, the gain from moving one feasible lot to rail and the best rail quantity are</p>
      <div class="formula">${math(String.raw`\Delta V(x)=4(t+e-x)-2`)}</div>
      <div class="formula">${math(String.raw`x^*=\min(t+e,c,8)`)}</div>
      <p>Positive gains stop at the unique peak. No dynamics for finding the market quote are assumed. The quoted price supports the split if indifferent buyers decline extra units. A feedback round permits one reassignment, with no delay or manipulation of the comparisons. Rounds count messages and revisions, with no assumption about elapsed time or the cost of price discovery.</p>
      <p>These examples take the bids, outside benefit, feasible projects and common evaluation rule as given. Their discovery and legitimacy are at issue in the calculation debate. The score need not measure welfare. A public benefit is a stipulated weight, and bids reflect ability to pay. The setup omits complementary inputs, entrepreneurship and changing expectations.</p>
      <div class="proof-links">${proof('Calculation.marginal_change', 'Marginal gain')}${proof('Calculation.unique_best', 'Unique optimum')}${proof('Feedback.omitted_benefit', 'Missing benefits')}${proof('Feedback.local_direction', 'Local reports')}</div>
    </details>
    <a class="reading-banner" href="#read/calculation-debate">${icon('BookOpen', 24)}<div><strong>Can socialism solve the calculation problem?</strong><span>Lange, computational planning, shadow prices, worker councils and the Austrian response.</span></div>${icon('ArrowRight', 20)}</a>
  </div>`
  controls.forEach(
    (_, i) =>
      (input('ecp-' + i).oninput = () => {
        stopEcp()
        params[i] = input('ecp-' + i).valueAsNumber
        refresh()
      }),
  )
  systems.forEach(
    (_, i) =>
      (input('signal-' + i).onchange = () => {
        stopEcp()
        modes[i] = Number(input('signal-' + i).value)
        refresh()
      }),
  )
  setups.forEach((_, i) => ($('[data-setup="' + i + '"]').onclick = () => preset(i)))
  $('#reset-ecp').onclick = () => {
    guess = 4
    updateGuess()
    preset(0)
  }
  $('#ecp-data').onclick = table
  $('#prev-round').onclick = () => setRound(round - 1)
  $('#next-round').onclick = () => setRound(round + 1)
  input('round').oninput = () => setRound(input('round').valueAsNumber)
  $('#feedback-play').onclick = () => {
    if (timer) {
      stopEcp()
      return
    }
    if (round === 4) round = 0
    timer = window.setInterval(() => {
      round++
      if (round === 4) stopEcp()
      refresh()
    }, 1050)
    refresh()
  }
  input('guess').oninput = () => {
    guess = input('guess').valueAsNumber
    updateGuess()
  }
  document.querySelectorAll<HTMLElement>('[data-guess]').forEach(
    (b) =>
      (b.onclick = () => {
        guess = Number(b.dataset.guess)
        updateGuess()
      }),
  )
  refresh()
  updateGuess()
}

export function stopEcp() {
  clearInterval(timer)
  timer = 0
  if (document.querySelector('#feedback-play')) playIcon()
}
function playIcon() {
  const play = $('#feedback-play')
  play.innerHTML = icon(timer ? 'Pause' : 'Play', 15)
  play.title = timer ? 'Pause feedback' : 'Play feedback'
  play.setAttribute('aria-label', play.title)
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopEcp()
})
document.addEventListener('click', (e) => {
  if (timer && (e.target as Element).closest('[data-theorem-id],#about')) stopEcp()
})
function setRound(n: number) {
  stopEcp()
  round = n
  refresh()
}
function preset(i: number) {
  stopEcp()
  const [, t, e, c] = setups[i]
  params.splice(0, 3, t, e, c)
  modes.fill(0)
  round = i === 2 ? 4 : 1
  refresh()
}
function choices() {
  const { markets, reports, best, quota, frozen } = economy()
  const [x, , internal] = markets[modes[0]]
  return [
    x,
    [reports[0][round], quota, best][modes[1]],
    [quota, reports[1][round], reports[0][round]][modes[2]],
    modes[3] === 0 ? internal : frozen,
  ]
}
function refresh() {
  const { scores, markets, quota, best } = economy()
  const [t, e, c] = params
  const [, price] = markets[modes[0]]
  const active = modes[1] === 0 || modes[2] !== 0
  const values = ['$' + (16 + 4 * t), '$' + e * 4, String(c)]
  controls.forEach((_, i) => {
    slider('ecp-' + i, params[i])
    input('ecp-' + i).setAttribute('aria-valuetext', values[i])
    $('#param-' + i).textContent = values[i]
  })
  setups.forEach((a, i) =>
    $('[data-setup="' + i + '"]').setAttribute(
      'aria-pressed',
      String(params.every((v, k) => v === a[k + 1])),
    ),
  )
  choices().forEach((x, i) => {
    const [, value, gap] = scores[x]
    const rule = '#rule-' + i + ' '
    input('signal-' + i).value = String(modes[i])
    $(rule + '.steel-strip')
      .querySelectorAll('i')
      .forEach((bar, j) => bar.classList.toggle('rail', j < x))
    $(rule + '.split-count').innerHTML =
      split(x) +
      (i === 0 || i === 3 ? `<span> · $${i === 3 && modes[3] ? 24 : price} per lot</span>` : '')
    $(rule + '.split-value').textContent = '$' + value
    $(rule + '.split-loss').textContent = '$' + gap
    $(rule + '.split-loss').classList.toggle('met', gap === 0)
  })
  slider('round', round)
  $('#round-label').textContent = 'Feedback · ' + round + ' / 4'
  input('round').disabled = !active
  input('prev-round').disabled = !active || round === 0
  input('next-round').disabled = !active || round === 4
  input('feedback-play').disabled = !active
  playIcon()
  $('#adjustment').textContent = active
    ? 'Each feedback round moves at most one lot. Other rules apply immediately.'
    : 'Select a feedback rule above to play the revision process.'
  $('#ecp-result').innerHTML =
    `<strong>Best split · ${split(best)}</strong><p>Value totals bids plus any public benefit. The gap measures the loss against the best feasible split of $${scores[best][1]}.</p>`
  const [market, board, network, firm] = choices()
  const explanations = [
    [
      `${['Current rail and bridge bids', 'The old $32 starting bid for both uses', 'Rail bids including the public benefit'][modes[0]]} support a quote of $${price} per lot. Rail gets ${market}. ${scores[market][2] ? 'The chosen bids leave $' + scores[market][2] + ' of possible value unrealized.' : 'The split maximizes the selected score.'}`,
      'Calculation.market_clears',
      'Supporting price',
    ],
    [
      [
        `Starting from ${quota} rail lots, the board asks whether one reassignment improves the full score. After ${round} rounds it assigns ${board} to rail. Accurate answers suffice in four rounds.`,
        `The board keeps four lots for each side, rerouting the excess if capacity binds. It receives no news of changed priorities.`,
        `The board knows every bid, benefit and constraint. Enumerating all ${c + 1} feasible splits gives the maximum directly. Who supplies these inputs remains open.`,
      ][modes[1]],
      modes[1] === 0
        ? 'Feedback.convergence'
        : modes[1] === 1
          ? 'Calculation.indistinguishable_reports'
          : 'Calculation.optimal',
      ['Convergence', 'Missing information', 'Optimality'][modes[1]],
    ],
    [
      `A capacity alert diverts ${4 - quota} of the original four rail lots. ${['The network sees no further change in priorities.', 'Now add local comparisons of bids alone.', 'Now add local comparisons including the public benefit.'][modes[2]]} Rail ends up with ${network}. The added channels are hypothetical.`,
      '#note/cybersyn',
      'Chile’s telex network',
    ],
    [
      `A head office sees bridge returns and ${modes[3] ? 'a fixed $24 transfer price' : 'the market row’s $' + price + ' quote'}. It reserves bridge lots worth more than that, sends ${firm} to rail and redirects overflow. ${modes[3] ? 'The old price reproduces the quota.' : 'Try freezing the outside price.'}`,
      modes[3] ? 'Feedback.frozen_quote' : 'Feedback.external_quote',
      'Internal allocation',
    ],
  ]
  explanations.forEach(([text, id, label], i) => {
    $('#explain-' + i).textContent = text
    const more = $('#more-' + i)
    if (more.dataset.for !== id) {
      more.dataset.for = id
      more.innerHTML = id.startsWith('#')
        ? `<a href="${id}">${label} ${icon('ArrowRight', 14)}</a>`
        : proof(id, label)
      if (i === 3)
        more.insertAdjacentHTML(
          'beforeend',
          '<a href="#note/walmart">Walmart ' + icon('ArrowRight', 14) + '</a>',
        )
    }
  })
}
function updateGuess() {
  slider('guess', guess)
  $('#guess-label').textContent = split(guess)
  document
    .querySelectorAll<HTMLElement>('[data-guess]')
    .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.guess) === guess)))
  const gaps = [2, 6].map((t, i) => {
    const s = scenarios[t][0][8]
    const loss = s.scores[guess][2]
    $('#loss-' + i).innerHTML = `<strong>$${loss} gap</strong> · Best at ${s.best} rail lots`
    return loss
  })
  $('#puzzle-answer').textContent =
    guess === 4
      ? 'You found the smallest possible worst loss. Both worlds lose $8.'
      : `The larger loss is $${Math.max(...gaps)}. Try to get both gaps below $8 by picking another bar.`
}
function table() {
  stopEcp()
  const { scores, best } = economy()
  modal(
    'table',
    'Every feasible split',
    `<p>First rail bid $${16 + 4 * params[0]} · Benefit $${4 * params[1]} · Rail capacity ${params[2]}</p>
    <div class="data-scroll"><table><thead><tr><th>Rail</th><th>Bridges</th><th>Bids</th><th>Value</th><th>Gap</th></tr></thead><tbody>
    ${scores.map((a, x) => `<tr class="${x === best ? 'current' : ''}"><td>${x}</td><td>${8 - x}</td>${a.map((v) => `<td>$${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p>The highlight marks the best split under the selected benefit.</p>`,
  )
}
