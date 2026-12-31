import './rentalAccess.css'
import { $, icon } from '../shared/ui'
import { saveButton } from '../library/saved'
import data from '../verified/tables.json'

const cases = [
  ['Fewer openings', 12, 4, 9],
  ['Same access', 12, 4, 16],
  ['More openings', 6, 3, 21],
] as const
const controls = [
  ['renewals', 'Extra renewals', 20],
  ['withdrawals', 'Homes leaving the rental pool', 10],
  ['additions', 'New rental homes', 30],
] as const

// Ten windows per façade, counted from the ground up. Only the windows
// change when the controls move. The skyline is a fixed scale of 130.
function street() {
  const buildings = Array.from({ length: 13 }, (_, i) => {
    const height = [134, 147, 139, 145, 131, 141, 148][i % 7]
    const gable = i % 3 !== 1
    const windows = Array.from({ length: 10 }, (_, k) => {
      const x = k % 2 ? 31 : 9
      const y = height - 39 - Math.floor(k / 2) * 22
      return `<g transform="translate(${x} ${y})"><rect class="pane" width="12" height="15" rx=".7"/><path d="M-1 16h14M6 0v15M0 5H12" /></g>`
    }).join('')
    return `<g transform="translate(${6 + 52 * i} ${166 - height})">
      <path fill="#f3ecdc" d="M0 0h52v${height}H0Z"/>
      <path fill="url(#rent-hatch)" d="${gable ? 'M0 0L26 -16L52 0Z' : 'M0 0L5 -12H47L52 0Z'}"/>
      ${gable ? '<circle cx="26" cy="-6" r="2.9" fill="#fdf9f1"/>' : '<path d="M13 -12v12m26 -12v12M14 -9h24"/>'}
      <path d="M0 3H52M0 ${height - 21}h52M4 4V${height}M48 4V${height}"/>
      <path fill="#d2c4a8" d="M19 ${height}v-11a7 7 0 0 1 14 0v11M26 ${height}v-17" />
      ${windows}
    </g>`
  }).join('')
  return `<svg class="rental-street" aria-hidden="true" viewBox="0 0 688 174" fill="none" stroke="#92876e" stroke-width=".75">
    <defs><pattern id="rent-hatch" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0"/></pattern></defs>
    ${buildings}<path d="M0 166H688M4 169H684"/>
  </svg>`
}

function initialValues(step: string) {
  const v = step.split('-').map(Number)
  return /^\d{1,2}-\d{1,2}-\d{1,2}$/.test(step) && controls.every(([, , max], i) => v[i] <= max)
    ? v
    : cases[0].slice(1).map(Number)
}

export function startRentalAccess(step = '') {
  $('#main').innerHTML = `<div class="page wrap rental">
    <div class="crumb"><a href="#simulators">Simulators</a> / Housing ${saveButton('rental-access')}</div>
    <h1>Who can move in?</h1>
    <p class="rental-intro">Start with 100 rental homes. Normally 70 households renew their leases and 30 homes open up. What happens if more tenants stay?</p>
    <div class="rental-grid">
      <section class="rental-figure">
        <div class="rental-result" aria-live="polite" aria-atomic="true">
          <div><h2>Openings for newcomers</h2><strong id="rent-open"></strong><span>30 at baseline</span></div>
          <div><b id="rent-change"></b><span>Change from baseline</span></div>
        </div>
        ${street()}
        <div class="rental-key">
          <span><i></i><span>Renewed</span> <b id="rent-stay"></b></span>
          <span><i></i><span>Available</span> <b id="rent-free"></b></span>
          <span><i></i>Outside the rental pool</span>
        </div>
        <div class="rental-tally">
          <div><span>Rental homes</span><strong id="rent-stock"></strong></div>
          <div><span>New homes needed to keep 30 openings</span><strong id="rent-threshold"></strong></div>
        </div>
        <p id="rent-interpret"></p>
      </section>
      <section class="rental-inputs" aria-label="Rental assumptions">
        <h2>Change the block</h2>
        <div class="rental-cases">${cases.map(([text], i) => `<button data-rent-case="${i}">${text}</button>`).join('')}</div>
        ${controls
          .map(
            ([
              id,
              text,
              max,
            ]) => `<label for="rent-${id}"><span>${text}</span><output id="rent-${id}-value" for="rent-${id}"></output></label>
          <input type="range" min="0" max="${max}" id="rent-${id}">`,
          )
          .join('')}
        <button class="action" id="rent-match">Restore 30 openings</button>
        <button id="rent-reset">${icon('RotateCcw', 14)} Reset to baseline</button>
      </section>
    </div>
    <div class="rental-foot">
      <details>
        <summary>How the model works</summary>
        <p>Each window represents one potential rental home. Read from left to right, starting at the bottom of each building. Empty outlines are outside the rental pool. The picture counts units, without tracking individual addresses.</p>
        <p>One household occupies one home. Withdrawals come from homes without a renewal. All additions are ready this period and all remaining units are offered. The sliders describe a hypothetical scenario. They do not estimate how tenants or landlords respond to rent control.</p>
        <p>Openings equal 30 plus new homes, minus withdrawals and extra renewals. Maintaining 30 openings takes exactly one additional rental for each extra renewal and each withdrawal. A larger stock and fewer openings coexist when net additions are positive but smaller than extra renewals.</p>
        <p>The model leaves rents, affordability, displacement and the value of a stable lease open. Compare them in the linked research.</p>
        <button data-theorem-id="Housing.break_even">${icon('CodeXml', 16)} Construction threshold</button>
      </details>
      <button data-theorem-id="Housing.more_stock_fewer_openings">${icon('ShieldCheck', 16)} View Lean proof</button>
      <button id="rent-copy">${icon('Link', 15)} <span>Copy scenario</span></button>
    </div>
    <nav class="rental-reading" aria-label="Housing research">
      <a href="#read/rent-control">Who gains from rent control? ${icon('ArrowRight', 15)}</a>
      <a href="#read/housing-supply">Follow a moving chain ${icon('ArrowRight', 15)}</a>
      <a href="#read/czech-housing">Czech housing data ${icon('ArrowRight', 15)}</a>
      <a href="#read/private-zoning">Private zoning ${icon('ArrowRight', 15)}</a>
    </nav>
  </div>`
  const sliders = controls.map(([id]) => $('#rent-' + id) as HTMLInputElement)
  const panes = document.querySelectorAll('.rental-street .pane')
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-rent-case]')
  const values = () => sliders.map((slider) => slider.valueAsNumber)
  function draw() {
    const [extra, removed, added] = values()
    const [stock, renewed, openings, threshold] = data.housing[extra][removed][added]
    for (const slider of sliders) {
      slider.style.setProperty('--pos', (100 * slider.valueAsNumber) / Number(slider.max) + '%')
      $('#' + slider.id + '-value').textContent = slider.value
    }
    buttons.forEach((button, i) =>
      button.setAttribute(
        'aria-pressed',
        String(cases[i][1] === extra && cases[i][2] === removed && cases[i][3] === added),
      ),
    )
    panes.forEach((pane, i) =>
      pane.setAttribute('data-home', i < renewed ? 'stay' : i < stock ? 'open' : 'out'),
    )
    $('#rent-open').textContent = String(openings)
    $('#rent-change').textContent = (openings > 30 ? '+' : '') + (openings - 30)
    $('#rent-stay').textContent = String(renewed)
    $('#rent-free').textContent = String(openings)
    $('#rent-stock').textContent = String(stock)
    $('#rent-threshold').textContent = String(threshold)
    $('#rent-interpret').textContent =
      added === threshold
        ? threshold === 0
          ? 'The block matches the baseline.'
          : 'Construction exactly offsets withdrawals and extra renewals.'
        : added > threshold
          ? 'New homes more than offset withdrawals and extra renewals.'
          : stock > 100
            ? 'The block has more rental homes, yet fewer are available to newcomers.'
            : stock === 100
              ? 'The block has the same number of rental homes, but more households stay.'
              : 'The rental pool shrinks and fewer homes become available.'
    $('#rent-copy span').textContent = 'Copy scenario'
  }
  function apply(v: number[]) {
    sliders.forEach((el, i) => (el.valueAsNumber = v[i]))
    draw()
  }
  sliders.forEach((el) => (el.oninput = draw))
  buttons.forEach((b, i) => (b.onclick = () => apply(cases[i].slice(1).map(Number))))
  $('#rent-reset').onclick = () => apply([0, 0, 0])
  $('#rent-match').onclick = () => {
    const [extra, removed] = values()
    apply([extra, removed, data.housing[extra][removed][0][3]])
  }
  $('#rent-copy').onclick = async () => {
    const url = new URL(location.href)
    url.hash = 'simulator/rental-access/' + values().join('-')
    const status = $('#rent-copy span')
    try {
      await navigator.clipboard.writeText(url.href)
      status.textContent = 'Copied'
    } catch {
      window.prompt(status.textContent || '', url.href)
    }
  }
  apply(initialValues(step))
}
