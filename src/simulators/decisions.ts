import './lab.css'
import './decisions.css'
import { $, icon } from '../shared/ui'
import { saveButton } from '../library/saved'
import data from '../verified/tables.json'

type Settings = [number, number, number]
interface Experiment {
  title: string
  intro: string
  controlsTitle: string
  cases: [string, Settings][]
  controls: [label: string, min: number, max: number, step: number, suffix: string][]
  figure: string
  steps: [string, string]
  draw: (values: Settings) => void
  notes: string[]
  proof: string
  extraProofs: [string, string][]
  reading: [string, string][]
}

const amount = (n: number) =>
  String(n)
    .replace('-', '−')
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
function show(id: string, value: string) {
  const node = $('#' + id)
  if (node.textContent !== value) node.textContent = value
}

const workshop: Experiment = {
  title: 'Should the workshop expand?',
  intro:
    'A small workshop can earn a sure 4,000 Kč or expand. Set its profit in each demand scenario and see when three ways of deciding disagree.',
  controlsTitle: 'Your forecast',
  steps: ['Expected profit after expansion', 'Perfect forecast minus best fixed decision'],
  cases: [
    ['Cautious', [1, 10, 20]],
    ['Optimistic', [1, 10, 60]],
    ['Break-even', [2, 6, 50]],
  ],
  controls: [
    ['Weak demand', 0, 4, 1, 'Kč'],
    ['Strong demand', 5, 14, 1, 'Kč'],
    ['Chance of strong demand', 0, 100, 5, '%'],
  ],
  figure: `<div class="decision-totals" aria-live="polite">
      <div><span>Expected profit after expansion</span><strong id="exp-profit"></strong></div>
      <div><span>Value of a perfect forecast</span><strong id="exp-info"></strong></div>
    </div>
    <div class="decision-key"><span>Expand</span><span>Stay small</span></div>
    <svg id="decision-plot" viewBox="0 0 510 192" aria-hidden="true" translate="no"></svg>
    <div class="decision-caption">Chance of strong demand</div>
    <div class="decision-rules" aria-live="polite">
      <div><span>Expected profit</span><strong id="exp-rule"></strong></div>
      <div><span>Maximin profit</span><strong id="exp-floor"></strong></div>
      <div><span>Minimax regret</span><strong id="exp-regret"></strong></div>
    </div>`,
  draw([lo, hi, p]) {
    // All points on the probability line use the same exported Lean row.
    const curve = data.ambiguity[lo][hi - 5]
    const [expected, info, stayRegret, expandRegret] = curve[p / 5]
    const win = (a: number, b: number) => (a > b ? 'Expand' : a < b ? 'Stay small' : 'Tie')
    show('exp-profit', amount(expected * 10) + ' Kč')
    show('exp-info', amount(info * 10) + ' Kč')
    show(
      'dec-first',
      `${100 - p}% × ${amount(lo * 1000)} + ${p}% × ${amount(hi * 1000)} = ${amount(expected * 10)} Kč`,
    )
    const informed = (100 - p) * 4 + p * hi
    show(
      'dec-second',
      `${amount(informed * 10)} − ${amount(Math.max(400, expected) * 10)} = ${amount(info * 10)} Kč`,
    )
    show('exp-rule', win(expected, 400))
    show('exp-floor', win(lo, 4))
    show('exp-regret', win(stayRegret, expandRegret))
    show('max-regret', amount(expandRegret * 1000) + ' / ' + amount(stayRegret * 1000) + ' Kč')
    const x = (pct: number) => 51 + 4.4 * pct
    const y = (v: number) => 157 - v / 10
    $('#decision-plot').innerHTML = `<g fill="currentColor">
      ${[0, 400, 800, 1200, 1400].map((v) => `<path d="M51 ${y(v)}h440" stroke="var(--line)"/><text x="43" y="${y(v) + 4}" text-anchor="end">${amount(v * 10)}</text>`).join('')}
      ${[0, 25, 50, 75, 100].map((v) => `<text x="${x(v)}" y="179" text-anchor="middle">${v}%</text>`).join('')}</g>
      <path d="M${x(p)} 10V157" stroke="currentColor" stroke-dasharray="3 4"/>
      <path d="M51 ${y(400)}h440" stroke="var(--ink)" stroke-width="2"/>
      <polyline stroke="#ad7916" fill="none" stroke-width="2.6" points="${curve.map(([v], i) => `${x(i * 5)},${y(v)}`).join(' ')}"/>
      <circle cx="${x(p)}" cy="${y(400)}" r="6" fill="var(--ink)"/>
      <circle cx="${x(p)}" cy="${y(expected)}" r="4.5" stroke="var(--white)" fill="#ad7916"/>`
  },
  notes: [
    'These are hypothetical profits in Kč. Expected profit weights each outcome by your stated chance. It assumes a risk-neutral owner. The graph varies that chance while holding both payoffs fixed.',
    'The second rule chooses the higher guaranteed profit. The third minimizes the largest missed gain relative to the better decision in each state. Both rules retain both scenarios even at a forecast of 0% or 100%. Only pure choices are allowed.',
    'A perfect forecast lets you expand only in strong demand. Its value is the most a risk-neutral owner would pay before learning the outcome. The calculation cannot supply a probability, measure the value of basic science or choose your decision rule.',
  ],
  proof: 'Ambiguity.weighted_tradeoff',
  extraProofs: [
    ['Ambiguity.minimax_choice', 'Compare regrets'],
    ['Ambiguity.fee_limit', 'Maximum forecast fee'],
    ['Ambiguity.disagreement', 'When rules disagree'],
  ],
  reading: [
    ['read/robust-choice', 'Choosing under uncertainty'],
    ['note/uncertainty', 'One-off events'],
    ['read/science-funding', 'Funding discovery'],
  ],
}

function districts() {
  return `<svg class="districts" viewBox="0 0 539 46" aria-hidden="true">
    ${Array.from(
      { length: 12 },
      (_, i) => `<g transform="translate(${i * 45} 0)" stroke="currentColor" fill="currentColor">
      <path d="M2 41h40M4 38h36M5 18h34L22 6Z" stroke-width="1.7"/>
      <path d="M9 35V21m9 14V21m8 14V21m9 14V21" stroke-width="5"/>
      <path d="M13 16 22 10 31 16Z" stroke="var(--white)" stroke-width=".8" fill="none"/>
    </g>`,
    ).join('')}
  </svg>`
}

const ledger: Experiment = {
  title: 'Who pays when a region leaves?',
  intro:
    'Twelve equally populated districts share assets worth 120 million Kč and debt of 72 million Kč. Can each side keep the same net wealth per person?',
  controlsTitle: 'Departing region',
  steps: [
    'Transfer from the departing region in millions of Kč. A negative result reverses the payment.',
    'Cash needed beyond the limit, in millions of Kč',
  ],
  cases: [
    ['Asset rich', [4, 60, 24]],
    ['Proportional', [4, 40, 24]],
    ['Debt heavy', [4, 20, 36]],
  ],
  controls: [
    ['Districts leaving', 1, 11, 1, ' / 12'],
    ['Assets assigned', 0, 120, 10, ''],
    ['Debt assigned', 0, 72, 6, ''],
  ],
  figure: `<div class="decision-totals" aria-live="polite">
      <div><span id="pay-direction"></span><strong id="pay-amount"></strong></div>
      <div><span>Cash shortfall</span><strong id="pay-short"></strong></div>
    </div>
    <div class="decision-key"><span>Departing</span><span>Remaining</span></div>
    ${districts()}
    <div class="share"><span>Assets</span><div><i id="share-assets"></i></div></div>
    <div class="share"><span>Debt</span><div><i id="share-debt"></i></div></div>
    <table class="decision-ledger">
      <thead><tr><th>Millions of Kč</th><th scope="col">Departing</th><th scope="col">Remaining</th></tr></thead>
      <tbody>${['Opening net assets', 'Required change', 'Target net assets'].map((name, i) => `<tr><th scope="row">${name}</th><td id="net-${i}-a"></td><td id="net-${i}-b"></td></tr>`).join('')}</tbody>
    </table>
    <p id="pay-status" role="status"></p>`,
  draw([n, assets, debt]) {
    const [a, b, t, finalA, finalB] = data.division[n - 1][assets / 10][debt / 6]
    const short = Math.max(0, Math.abs(t) - 12)
    show(
      'pay-direction',
      t > 0 ? 'Departing region pays' : t < 0 ? 'Remaining region pays' : 'No payment required',
    )
    show('pay-amount', amount(Math.abs(t)))
    show('pay-short', amount(short))
    show('dec-first', `${assets} − ${debt} − (4 × ${n}) = ${amount(t)}`)
    show('dec-second', `max(0, ${Math.abs(t)} − 12) = ${short}`)
    show(
      'pay-status',
      short
        ? 'The payer needs more cash or a different division of assets.'
        : 'The payment fits the cash limit.',
    )
    document
      .querySelectorAll('.districts g')
      .forEach((el, i) => el.classList.toggle('leaving', i < n))
    $('#share-assets').style.width = (100 * assets) / 120 + '%'
    $('#share-debt').style.width = (100 * debt) / 72 + '%'
    ;[
      [a, b],
      [-t, t],
      [finalA, finalB],
    ].forEach((row, i) =>
      row.forEach((v, j) =>
        show(`net-${i}-${j ? 'b' : 'a'}`, (i === 1 && v > 0 ? '+' : '') + amount(v)),
      ),
    )
  },
  notes: [
    'All values are in millions of Kč. Each district gets a target of four, its share of total net assets. Take the assets assigned to the departing region, subtract its debt, then subtract its target. A positive remainder goes to the remaining region. A negative one reverses the payment.',
    'Each side can pay at most 12 in cash. This is a separate liquidity constraint. The last row shows the target even if the transfer cannot be made. A different asset split may remove the need for cash.',
    'This hypothetical settlement assumes agreed valuations, transferable claims and no transaction costs. It leaves creditor consent, restitution, minority rights and the justice of equal shares open. It does not reconstruct the Czech and Slovak settlement.',
  ],
  proof: 'Division.unique_payment',
  extraProofs: [
    ['Division.cash_constraint', 'Cash constraint'],
    ['Division.swap_sides', 'Reverse the split'],
    ['Division.conservation', 'Conservation of net assets'],
  ],
  reading: [
    ['read/dividing-assets', 'The Czechoslovak split'],
    ['note/secession', 'Secession and dissent'],
    ['read/orderly-exit', 'Transition and restitution'],
  ],
}

export function startDecision(id: 'uncertain-choice' | 'exit-ledger', step = '') {
  const choice = id === 'uncertain-choice'
  const model = choice ? workshop : ledger
  $('#main').innerHTML = `<div class="page wrap lab decision">
    <div class="crumb"><a href="#simulators">Simulators</a> / ${choice ? 'Economics' : 'Law'} ${saveButton(id)}</div>
    <h1>${model.title}</h1>
    <p class="lab-intro">${model.intro}</p>
    <div class="lab-grid">
      <section class="lab-figure">${model.figure}</section>
      <section class="lab-inputs">
        <h2>${model.controlsTitle}</h2>
        <div class="lab-cases">${model.cases.map(([text], i) => `<button data-decision-case="${i}">${text}</button>`).join('')}</div>
        ${model.controls
          .map(
            (
              [text, min, max, step],
              i,
            ) => `<label for="dec-${i}"><span>${text}</span><output id="dec-${i}-value" for="dec-${i}" translate="no"></output></label>
          <input type="range" min="${min}" max="${max}" step="${step}" id="dec-${i}">`,
          )
          .join('')}
        <div class="decision-limit">${choice ? '<span>Maximum regret, expand / stay small</span><b translate="no" id="max-regret"></b>' : '<span>Cash limit per side</span><b>12</b><span>Millions of Kč</span>'}</div>
        <button id="decision-copy">${icon('Link', 15)} <span>Copy scenario</span></button>
      </section>
    </div>
    <div class="lab-foot">
      <details>
        <summary>How the model works</summary>
        <p>${model.notes[0]}</p>
        <dl class="dec-steps">
          <dt>${model.steps[0]}</dt><dd id="dec-first" translate="no"></dd>
          <dt>${model.steps[1]}</dt><dd id="dec-second" translate="no"></dd>
        </dl>
        ${model.notes
          .slice(1)
          .map((note) => `<p>${note}</p>`)
          .join('')}
        <div class="decision-proofs">${model.extraProofs.map(([proof, title]) => `<button data-theorem-id="${proof}">${icon('CodeXml', 16)} ${title}</button>`).join('')}</div>
      </details>
      <button data-theorem-id="${model.proof}">${icon('ShieldCheck', 16)} View Lean proof</button>
    </div>
    <nav class="lab-reading">${model.reading.map(([url, title]) => `<a href="#${url}">${title} ${icon('ArrowRight', 15)}</a>`).join('')}</nav>
  </div>`
  const sliders = model.controls.map((_, i) => $('#dec-' + i) as HTMLInputElement)
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-decision-case]')
  const values = () => sliders.map((s) => s.valueAsNumber) as Settings
  const copy = $('#decision-copy span')
  function draw() {
    const current = values()
    sliders.forEach((slider, i) => {
      const [, min, max, , suffix] = model.controls[i]
      slider.style.setProperty('--pos', ((current[i] - min) * 100) / (max - min) + '%')
      const display = suffix === 'Kč' ? amount(current[i] * 1000) + ' Kč' : current[i] + suffix
      show(slider.id + '-value', display)
      slider.setAttribute('aria-valuetext', display)
    })
    buttons.forEach((button, i) =>
      button.setAttribute(
        'aria-pressed',
        String(model.cases[i][1].every((v, k) => v === current[k])),
      ),
    )
    copy.textContent = 'Copy scenario'
    model.draw(current)
  }
  function apply(settings: number[]) {
    sliders.forEach((slider, i) => (slider.valueAsNumber = settings[i]))
    draw()
  }
  sliders.forEach((s) => (s.oninput = draw))
  buttons.forEach((b, i) => (b.onclick = () => apply(model.cases[i][1])))
  $('#decision-copy').onclick = async () => {
    const url = new URL(location.href)
    url.hash = 'simulator/' + id + '/' + values().join('-')
    try {
      await navigator.clipboard.writeText(url.href)
      copy.textContent = 'Copied'
    } catch {
      window.prompt(copy.textContent || '', url.href)
    }
  }
  const v = step.split('-').map(Number)
  const valid =
    /^\d{1,3}-\d{1,3}-\d{1,3}$/.test(step) &&
    model.controls.every(
      ([, min, max, step], i) => v[i] >= min && v[i] <= max && (v[i] - min) % step === 0,
    )
  apply(valid ? v : model.cases[0][1])
}
