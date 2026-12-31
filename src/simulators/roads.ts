import './cycle.css'
import './roads.css'
import data from '../verified/tables.json'
import { $, icon, seal } from '../shared/ui'
import { saveButton } from '../library/saved'
import { modal } from '../proofs/reference'

const { cost, ticket, rows, values, seeds } = data.roads
const money = (dollars: number) => '$' + dollars.toLocaleString('en-US')
const signed = (amount: number) =>
  (amount > 0 ? '+' : amount < 0 ? '−' : '') + money(Math.abs(amount))
const presets = [
  ['Pivotal', 6, 1, 7, 1],
  ['Free ride', 7, 1, 7, 0],
  ['Shortfall', 4, 1, 7, 1],
] as const
const controls = [
  ['neighbors', 'Neighbors pledging', rows.length, 'Each can commit ' + money(ticket) + '.'],
  ['seed', 'Sponsor pledge', seeds.length, 'A fixed offer from a local business.'],
  ['value', 'Value to you', values.length, 'What the repair is worth to your household.'],
] as const

function proof(id: string, label: string) {
  return `<button class="lemma-link" data-theorem-id="Roads.${id}">${icon('CodeXml', 16)}${label} ${icon('ArrowUpRight', 14)}</button>`
}

// The ten roofs show promises. The road surface shows whether those promises clear.
function illustration() {
  const homes = rows.map((_, i) => {
    const x = 68 + (i % 5) * 126
    const y = i < 5 ? 13 : 144
    return `<g transform="translate(${x} ${y})" class="road-home">
      <path d="M-5 ${i < 5 ? '56v20h10v-20' : '5v-18h10v18'}" fill="#dbd6c6"/>
      <ellipse cx="0" cy="56" rx="43" ry="5" fill="#ddd8c9"/>
      <g stroke="#292923" stroke-width="1.7" stroke-linejoin="round">
        ${i % 3 === 1 ? '<use href="#road-tree" x="-46" y="12"/>' : ''}
        <path d="M-30 20H29V55H-30Z" fill="#fffdf6"/>
        <path d="M14 16v-13h8v15" fill="#e1decf"/>
        <path d="M-36 23L-20 6H21L36 23Z" class="road-roof"/>
        <path d="M-15 24L0 10 15 24V55H-15Z" fill="#fffdf6"/>
        <path d="M-19 25L0 7 19 25M-35 55H35" fill="none" stroke-width="2.8"/>
        <path d="M-6 55V35H6V55M-26 31h7v10h-7ZM19 31h7v10h-7Z" fill="#393934"/>
        <circle cy="25" r="4" class="road-roof"/>
        <path d="M-10 55H10M-26 36h7M19 36h7" stroke="#faf8ef"/>
        ${i % 3 === 0 ? '<use href="#road-tree" x="41" y="12"/>' : ''}
      </g>
      ${i === 9 ? '<rect x="-24" y="45" width="48" height="22" rx="6" fill="#1e1e1b"/><text y="61" fill="white" text-anchor="middle" font-size="16" font-weight="650">You</text>' : ''}
    </g>`
  })
  return `<svg id="road-map" viewBox="0 0 640 220" role="img">
    <defs>
      <g id="road-tree" stroke="#38382f" stroke-linecap="round">
        <path d="M0 29C-13 30-10 4 0 3C10 2 15 29 0 29Z" fill="#e9e5d6"/>
        <path d="M0 42V14M0 25L5 19M0 21L-4 17" fill="none"/>
      </g>
    </defs>
    ${homes.join('')}
    <rect y="84" width="640" height="52" fill="#d2cdbc"/>
    <rect y="88" width="640" height="44" fill="#363630"/>
    <path d="M0 110H640" stroke="#ffca31" stroke-width="3" stroke-dasharray="31 17"/>
    <g class="road-damage" fill="#1c1c18" stroke="#968f7c" stroke-width="1.8">
      <path d="M61 87l10 12-10 8 20 9-5 17M71 99l29 4 9-5M469 87l-7 12 16 6-14 8 14 19M464 113l-21 7-14-2" fill="none"/>
      <path d="M180 104l6-9 23 1 4 7-13 6zM326 119l11-8 22 5-6 9h-18zM534 119l17-7 21 3 6 8-24 3z"/>
    </g>
    <g transform="translate(238 112)" stroke="#24241f" stroke-width="1.6" stroke-linejoin="round">
      <rect x="0" y="0" width="43" height="17" rx="6" fill="#ffca31"/>
      <path d="M6 3H28L30 14H6Z" fill="#fff5c9"/><path d="M26 3H32L34 14H28ZM7 3H12V14H7Z" fill="#57564d"/>
    </g>
  </svg>`
}

function neighborhood() {
  return `<section class="panel road-scene">
    <div class="panel-top"><h2>Our street</h2><strong id="road-status"></strong></div>
    ${illustration()}
    <div class="road-key"><span> Pledged</span><span>Passed</span></div>
    <div class="road-total"><strong id="road-total"></strong><span id="road-gap"></span></div>
    <div class="road-meter" aria-hidden="true"><div></div></div>
    <div class="road-decision" role="group" aria-label="Your decision">
      ${['Pass', 'Pledge ' + money(ticket)]
        .map(
          (label, i) => `
        <button data-road-choice="${i}"><strong>${label}</strong><span id="road-net-${i}"></span></button>`,
        )
        .join('')}
    </div>
    <p id="road-settlement" aria-live="polite"></p>
  </section>`
}

function levers() {
  return `<section class="panel levers">
    <div class="panel-top"><h2>Scenario</h2><button class="reset" id="road-reset">${icon('RotateCcw', 15)}Reset</button></div>
    <div class="presets">${presets.map(([label], i) => `<button data-road-preset="${i}">${label}</button>`).join('')}</div>
    <div class="levers-body">${controls
      .map(
        ([id, label, count, help]) => `<div class="lever">
      <label for="road-${id}">${label}<output id="road-${id}-out" for="road-${id}"></output></label>
      <input id="road-${id}" type="range" min="0" max="${count - 1}" aria-describedby="road-${id}-help">
      <p id="road-${id}-help">${help}</p>
    </div>`,
      )
      .join('')}</div>
    <div class="outcome" id="road-result" aria-live="polite"></div>
  </section>`
}

function comparison() {
  return `<section class="panel projects road-comparison">
    <div class="panel-top"><h2>When does paying help you?</h2>
      <button class="reset" id="road-table">${icon('Table2', 16)}Data table</button></div>
    <p>Each bar shows how much you gain or lose by pledging instead of passing. Select a number of neighbors to try that case.</p>
    <div class="road-chart" role="group" aria-label="Net change from pledging, by neighbors who pledge">
      ${rows.map((_, n) => `<button data-road-count="${n}"><span><i></i><b></b></span><strong>${n}</strong></button>`).join('')}
    </div>
    <p class="road-axis">Neighbors pledging</p>
    <div class="road-breakdown">
      <div><h3>Below the target</h3><p>If your pledge still leaves a gap, everyone gets a refund. Even someone who values the repair highly can be indifferent about paying.</p>
      ${proof('refund_if_short', 'Refund rule')}</div>
      <div><h3>At the tipping point</h3><p>Your pledge makes the difference. You gain if the repair is worth more to you than the payment.</p>
      ${proof('pivotal_gain', 'Pivotal pledge')}</div>
      <div><h3>Already covered</h3><p>You can use the repaired road either way. Passing saves you the entire pledge. This is the free-rider incentive.</p>
      ${proof('free_rider', 'Free riding')}</div>
    </div>
  </section>`
}

function table(seed: number, value: number, neighbors: number) {
  modal(
    'table',
    'Road repair outcomes',
    `<p>Sponsor ${money(seeds[seed])} · Value to you ${money(values[value])}</p>
    <div class="data-scroll"><table><thead><tr><th>Neighbors</th><th>Pass net</th><th>Pledge net</th><th>Change</th><th>Repair if you pledge</th></tr></thead>
    <tbody>${rows
      .map((row, i) => {
        const {
          choices: [pass, pledge],
          gain,
        } = row[seed][value]
        return `<tr class="${i === neighbors ? 'current' : ''}"><td>${i}</td><td>${signed(pass.net)}</td><td>${signed(pledge.net)}</td><td>${signed(gain)}</td><td>${pledge.built ? 'Yes' : 'No'}</td></tr>`
      })
      .join('')}</tbody></table></div>`,
  )
}

function renderChart(seed: number, value: number, neighbors: number) {
  rows.forEach((row, n) => {
    const { gain } = row[seed][value]
    const button = $('[data-road-count="' + n + '"]')
    button.setAttribute('aria-pressed', String(n === neighbors))
    button.setAttribute(
      'aria-label',
      `${n} ${n === 1 ? 'neighbor' : 'neighbors'}, ${signed(gain)} change`,
    )
    button.style.setProperty('--height', (Math.abs(gain) / values.at(-1)!) * 100 + '%')
    button.dataset.sign = gain < 0 ? 'loss' : gain > 0 ? 'gain' : 'tie'
    button.querySelector('b')!.textContent = signed(gain)
  })
}

function refresh(state: number[]) {
  const [neighbors, seed, value, choice] = state
  const { choices, gain } = rows[neighbors][seed][value]
  const current = choices[choice]
  const labels = [neighbors + ' of 9', money(seeds[seed]), money(values[value])]
  controls.forEach(([id], i) => {
    const input = $('#road-' + id) as HTMLInputElement
    input.value = String(state[i])
    input.style.setProperty('--pos', (state[i] / +input.max) * 100 + '%')
    input.setAttribute('aria-valuetext', labels[i])
    $('#road-' + id + '-out').textContent = labels[i]
  })
  presets.forEach((preset, i) =>
    $('[data-road-preset="' + i + '"]').setAttribute(
      'aria-pressed',
      String(state.every((v, j) => v === preset[j + 1])),
    ),
  )
  const map = $('#road-map')
  map.classList.toggle('repaired', current.built)
  map.setAttribute(
    'aria-label',
    `${neighbors} neighbors pledged. You ${choice ? 'pledged' : 'passed'}. ${current.built ? 'Road repaired' : 'Potholes remain'}.`,
  )
  map
    .querySelectorAll('.road-home')
    .forEach((home, i) => home.classList.toggle('pledged', i === 9 ? !!choice : i < neighbors))
  $('#road-status').textContent = current.built ? 'Repair funded' : 'No repair'
  $('#road-total').textContent = `${money(current.promised)} pledged · ${money(cost)} goal`
  $('#road-gap').textContent = current.built
    ? current.reserve
      ? money(current.reserve) + ' in reserve'
      : 'Goal met'
    : money(current.short) + ' short'
  $('.road-meter div').style.width = Math.min(100, (100 * current.promised) / cost) + '%'
  choices.forEach(({ net }, i) => {
    $('[data-road-choice="' + i + '"]').setAttribute('aria-pressed', String(i === choice))
    $('#road-net-' + i).textContent = signed(net) + ' net'
  })
  $('#road-settlement').textContent = current.built
    ? `You pay ${money(current.paid)} and get a repair worth ${money(values[value])} to you.`
    : 'Everyone gets a full refund. You pay nothing and the potholes remain.'
  const [pass, pledge] = choices
  const [headline, reason] = pass.built
    ? [
        'You can ride for free',
        `Others cover the bill. Passing saves you ${money(ticket)} without changing the repair.`,
      ]
    : !pledge.built
      ? [
          'One pledge falls short',
          `Even with your pledge, the fund is ${money(pledge.short)} short. Either choice leaves you with ${money(0)} net.`,
        ]
      : [
          'Your pledge decides it',
          gain === 0
            ? 'The repair is worth exactly what you would pay. You break even either way.'
            : `Pledging gets the road fixed. You ${gain > 0 ? 'gain' : 'lose'} ${money(Math.abs(gain))} compared with passing.`,
        ]
  $('#road-result').innerHTML = `<strong>${headline}</strong><p>${reason}</p>`
  renderChart(seed, value, neighbors)
}

let listeners: AbortController | undefined
export function stopRoads() {
  listeners?.abort()
  listeners = undefined
}

function collectiveGame() {
  return `<section class="panel road-game">
    <h2>What if everyone decides at once?</h2>
    <p>Now fix the value at $150 for every household and remove the sponsor. Choose a total number of pledges. Would anyone gain by changing their own decision while the other nine stay put?</p>
    <h3>Total pledges from all ten households</h3>
    <div class="game-counts" role="group" aria-label="Total pledges">${data.roads.equilibria.map((_, k) => `<button data-pledges="${k}">${k}</button>`).join('')}</div>
    <div id="game-verdict" aria-live="polite"></div>
    <div class="proof-links">${seal}${proof('nash_iff', 'Nash equilibria')}${proof('strict_nash_iff', 'Strict equilibria')}</div>
  </section>`
}
function compareMoves(k: number) {
  const [stable, strict] = data.roads.equilibria[k]
  const payoffs = (neighbors: number, action: number) => {
    const row = rows[neighbors]?.[seeds.indexOf(0)][values.indexOf(150)]
    if (!row) return `<span>${action ? 'Nobody pledged' : 'Everybody pledged'}</span>`
    return `<strong>${signed(row.choices[action].net)} ${icon('ArrowRight', 17)} ${signed(row.choices[1 - action].net)}</strong>`
  }
  const status = strict
    ? 'Strict Nash equilibrium'
    : stable
      ? 'Weak Nash equilibrium'
      : 'A household can gain by switching'
  const explanation = strict
    ? 'Any one signer would lose $50 by pulling out. Either passer would lose $100 by joining. Any eight households can be the signers.'
    : stable
      ? 'One more pledge would still fall short. Nobody can gain by switching alone, even though all ten would benefit from a funded repair.'
      : k === 7
        ? 'One more pledge would fund the repair. A passer can gain $50 by joining.'
        : 'The repair still happens if one signer pulls out. That household would save $100.'
  document
    .querySelectorAll('[data-pledges]')
    .forEach((el, i) => el.setAttribute('aria-pressed', String(i === k)))
  $('#game-verdict').innerHTML = `<div class="game-payouts">
    <div>One signer withdraws${payoffs(k - 1, 1)}</div><div>One passer joins${payoffs(k, 0)}</div></div>
    <h3>${status}</h3><p>${explanation}</p>`
}

// Share stable dollar amounts. Array indices only make sense within this build.
function scenarioState(scenario?: string) {
  if (!scenario || !/^\d-\d{1,3}-\d{1,3}-[01]$/.test(scenario)) return
  const [neighbors, sponsor, amount, pledge] = scenario.split('-').map(Number)
  const seed = seeds.indexOf(sponsor)
  const value = values.indexOf(amount)
  if (neighbors >= rows.length || seed < 0 || value < 0) return
  return [neighbors, seed, value, pledge]
}

export function startRoads(scenario?: string) {
  stopRoads()
  listeners = new AbortController()
  const { signal } = listeners
  $('#main').innerHTML = `<div class="page wrap cycle roads">
    <div class="crumb"><a href="#simulators">Simulators</a> / Road funding ${saveButton('road-funding')}</div>
    <div class="cycle-title"><div><h1>Who pays for the road?</h1>
      <p>Ten households share a road. The repair costs ${money(cost)}. If pledges fall short, everyone gets their money back.</p>
      <div class="road-links"><a href="#note/roads">Who builds roads? ${icon('ArrowRight', 14)}</a>
      <a href="#note/free-rider">The free-rider problem ${icon('ArrowRight', 14)}</a>
      <button id="road-share">${icon('Link', 14)} Copy scenario</button></div>
    </div></div>
    <div class="experiment">${neighborhood()}${levers()}</div>
    ${comparison()}
    ${collectiveGame()}
    <details class="panel premises"><summary>Contract terms and limits of the proof</summary>
      <p>Each household can pledge ${money(ticket)} or pass. A sponsor adds a fixed pledge. If total promises reach ${money(cost)}, the organizer collects every pledge in full. Any surplus stays in a maintenance reserve with no extra value in this exercise. Otherwise all pledges are refunded in full.</p>
      <p>Your net benefit equals your dollar value for a completed repair minus your actual payment. You know everyone else’s pledges and can use the road for free. The model omits uncertainty, generosity, reputation, repeated dealings and the cost of enforcing a contract.</p>
      <p>A larger sponsor pledge can only help reach the target when household pledges stay fixed. It can also remove your reason to pay. These results leave open how many neighbors would actually contribute and how a community would organize or maintain its roads.</p>
      <div class="proof-links">${seal}${proof('seed_monotone', 'Sponsor pledge')}</div>
    </details>
    <a class="reading-banner" href="#read/assurance-contracts">${icon('BookOpen', 24)}<div><strong>How do assurance contracts work?</strong><span>Explore what a refund can change when neighbors share the benefits.</span></div>${icon('ArrowRight', 20)}</a>
  </div>`
  const initial = scenarioState(scenario)
  document
    .querySelectorAll<HTMLButtonElement>('[data-pledges]')
    .forEach((el, i) => (el.onclick = () => compareMoves(i)))
  compareMoves(
    initial && initial[1] === 0 && values[initial[2]] === 150 ? initial[0] + initial[3] : 8,
  )
  let state: number[] = []
  const share = $('#road-share')
  share.onclick = async () => {
    const [neighbors, seed, value, choice] = state
    const url = new URL(location.href)
    url.hash = 'simulator/road-funding/' + [neighbors, seeds[seed], values[value], choice].join('-')
    try {
      await navigator.clipboard.writeText(url.href)
      share.textContent = 'Link copied'
      window.setTimeout(() => (share.innerHTML = icon('Link', 14) + ' Copy scenario'), 1800)
    } catch {
      window.prompt('Copy the scenario link', url.href)
    }
  }
  function reset() {
    if (!initial) return preset(0)
    state = [...initial]
    refresh(state)
  }
  function preset(i: number) {
    const [, ...params] = presets[i]
    state = params
    refresh(state)
  }
  $('#road-reset').addEventListener('click', reset, { signal })
  $('#road-table').addEventListener('click', () => table(state[1], state[2], state[0]), { signal })
  controls.forEach(([id], i) => {
    const input = $('#road-' + id) as HTMLInputElement
    input.addEventListener(
      'input',
      () => {
        state[i] = input.valueAsNumber
        refresh(state)
      },
      { signal },
    )
  })
  for (const [attribute, param] of [
    ['preset', -1],
    ['count', 0],
    ['choice', 3],
  ] as const) {
    const key = 'data-road-' + attribute
    document.querySelectorAll('[' + key + ']').forEach((button) => {
      button.addEventListener(
        'click',
        () => {
          const selection = Number(button.getAttribute(key))
          if (param === -1) preset(selection)
          else {
            state[param] = selection
            refresh(state)
          }
        },
        { signal },
      )
    })
  }
  reset()
}
