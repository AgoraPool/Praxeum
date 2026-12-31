import { $, esc, icon } from '../shared/ui'
import { normalize, tokens, cover } from '../library/catalog'
import { searchCzech } from '../translation/language'
import { repositoryArticles } from '../nostr/seed'
import { critiqueTopics } from './data'
import { critiqueKinds, type Critique } from './types'
import tables from '../verified/tables.json'
import './critiques.css'

const arrow = icon('ArrowRight', 16)
const bookFor = (n: Critique) => repositoryArticles.find((a) => a.id === n.readings[0])!
const plain = (s: string) => s.replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g, '$1')
const description = {
  Logical: 'Does the conclusion follow from the premises?',
  Institutional: 'Who can enforce the rule, and at what cost?',
  Empirical: 'What does the evidence tell us?',
  Ethical: 'Which rights and duties should we recognize?',
}
let topic = -1
let kind = ''
let query = ''
let opened: string | null = null

const searchHints: Record<string, string> = {
  warlords: 'wouldn’t warlords just take over private armies mafia feudalism',
  'protection-cartel': 'state government comes back private monopoly on violence',
  'rich-clients': 'wealthy buy judges biased bribery courts favor rich people',
  nonmembers: 'poor people afford justice lawyer',
  falsifiability: 'austrian economics unscientific unfalsifiable pseudoscience',
  rationality: 'humans aren’t rational irrational',
  recession: 'bad investments cause recessions keynesian depression business cycle',
  expectations: 'entrepreneurs fooled again predict anticipate boom bust',
  exclusion: 'land stolen homestead first appropriation',
  'work-or-starve': 'forced labor wage slavery coercion',
  neglect: 'starve children babies rothbard parental duties',
  'child-rescue': 'protect kids abuse rescue',
  predation: 'big companies corporations crush competition monopolies',
  cartels: 'price fixing collusion monopolies',
  charity: 'who takes care poor disabled welfare state',
  insurance: 'preexisting conditions sick medical treatment uninsured',
}
function matches(n: Critique) {
  if (kind && n.kind !== kind) return false
  if (!query.trim()) return true
  const refs = bookFor(n).sources
  const fields = normalize(
    [
      n.prompt,
      searchCzech(n.prompt),
      searchCzech(n.title),
      n.id,
      searchHints[n.id],
      n.title,
      n.topic,
      n.level,
      ...n.tags,
      n.claim,
      n.objection,
      n.reply,
      n.limit,
      n.test,
      ...n.sourceNumbers.map((i) => refs[i - 1].author + ' ' + refs[i - 1].title),
    ].join(' '),
  )
  const terms = tokens(query).filter((t) => t.length > 1)
  if (!terms.length) return fields.includes(normalize(query))
  return terms.filter((t) => fields.includes(t)).length >= Math.ceil(terms.length * 0.7)
}

function draw() {
  const groups = critiqueTopics.map((g) => g.items.filter(matches))
  // Mix subjects on the first screen. Preserve the editorial order within each.
  const results =
    topic === -1
      ? Array.from({ length: Math.max(...groups.map((g) => g.length)) }, (_, i) =>
          groups.flatMap((g) => g.slice(i, i + 1)),
        ).flat()
      : groups[topic]
  document.querySelectorAll<HTMLButtonElement>('[data-collection]').forEach((el, i) => {
    el.setAttribute('aria-pressed', String(i === topic + 1))
    el.querySelector('small')!.textContent = String(
      i === 0 ? groups.flat().length : groups[i - 1].length,
    )
  })
  $('#critique-count').textContent =
    results.length + (results.length === 1 ? ' question' : ' questions')
  const active = opened === '' ? '' : (results.find((n) => n.id === opened)?.id ?? results[0]?.id)
  $('#critique-rows').innerHTML =
    results
      .map(
        (
          n,
        ) => `<details class="quick-critique" data-critique="${n.id}" ${n.id === active ? 'open' : ''}>
    <summary><span><small>${n.level} · ${n.kind}${n.proof ? ' · Lean 4' : ''}</small>${esc(n.prompt)}</span>${icon('Plus', 19)}${icon('Minus', 19)}</summary>
    <div><p>${esc(plain(n.claim))}</p>
    <div class="critique-links"><a href="#note/${n.id}">Examine the argument ${arrow}</a><a href="#read/${n.readings[0]}">${icon('BookOpen', 16)} Full reading</a></div></div>
    </details>`,
      )
      .join('') ||
    '<p class="critique-empty">No questions match these filters. <button id="reset-critiques">Show all critiques</button></p>'
  const items = document.querySelectorAll<HTMLDetailsElement>('.quick-critique')
  items.forEach((item) => {
    item.ontoggle = () => {
      if (item.open) {
        opened = item.dataset.critique!
        for (const other of items) if (other !== item) other.open = false
        const rect = item.getBoundingClientRect()
        if (rect.top < 0 && item.querySelector('summary') === document.activeElement)
          item.scrollIntoView({ block: 'nearest' })
      } else if (opened === item.dataset.critique) opened = ''
    }
  })
  const reset = document.getElementById('reset-critiques')
  if (reset)
    reset.onclick = () => {
      query = kind = ''
      topic = -1
      opened = null
      critiqueIndex()
      $('#query').focus()
    }
}

export function critiqueIndex() {
  $('#main').innerHTML = `<div class="wrap cortex critique-index">
    <a class="up-link" href="#brain/questions">${icon('ArrowLeft', 15)} All questions</a>
    <h1>Common <em>critiques</em></h1>
    <a class="up-link" href="#claims">${icon('Scale', 17)} Explore claims about socialism and the state</a>
    <p>Choose a question for a short answer. Open the argument to examine its assumptions, strongest objection and sources.</p>
    <div class="critique-layout">
    <aside><div class="critique-topics" role="group" aria-label="Filter by subject">
      <button data-collection="-1"><span class="collection-all">${icon('LayoutGrid', 19)}</span> All subjects <small></small></button>
      ${critiqueTopics.map((g, i) => `<button data-collection="${i}"><span class="engraved-seal" aria-hidden="true"><span class="seal-print">${cover(g.art)}</span></span>${esc(g.title)} <small></small></button>`).join('')}
    </div>
    <a class="book-browse" href="#studies">${icon('LibraryBig', 16)} Argument studies ${arrow}</a>
    <a class="book-browse" href="#books">${icon('BookOpen', 16)} Browse both books ${arrow}</a>
    <details class="critique-method"><summary>How we use sources</summary><p>We paraphrase public debates and questions raised by Urza and Rothbard. Forum posts identify objections. The linked readings distinguish those objections from evidence, moral premises and model results.</p>
    <p>Book references use the printed pages of Urza’s 2018 Czech edition and named entries in <i>Rothbard A to Z</i>, compiled by Edward W. Fuller and edited by David Gordon. The EPUB carries a 2018 copyright. The Mises Institute lists it online in 2019.</p>
    <a href="#sources">Browse the bibliography ${arrow}</a></details></aside>
    <section aria-label="Critiques">
    <div class="critique-controls">
    <label>${icon('Search', 18)}<input type="search" autocomplete="off" aria-label="Search critiques" placeholder="Search critiques…" id="query"></label>
    <div class="brain-picker"><select id="critique-kind" aria-label="Type of dispute"><option value="">All disputes</option>${critiqueKinds.map((k) => `<option value="${k}">${k}</option>`).join('')}</select>${icon('ChevronDown', 15)}</div>
    </div>
    <div class="critique-results"><span id="critique-count" role="status"></span><span id="kind-hint"></span></div>
    <div id="critique-rows"></div>
    </section>
    </div>
    </div>`
  const field = $('#query') as HTMLInputElement
  const picker = $('#critique-kind') as HTMLSelectElement
  field.value = query
  picker.value = kind
  const refresh = () => {
    $('#kind-hint').textContent = description[kind as Critique['kind']] ?? ''
    draw()
  }
  field.oninput = () => {
    query = field.value
    opened = null
    refresh()
  }
  picker.onchange = () => {
    kind = picker.value
    opened = null
    refresh()
  }
  document.querySelectorAll<HTMLButtonElement>('[data-collection]').forEach((el) => {
    el.onclick = () => {
      topic = Number(el.dataset.collection)
      opened = null
      refresh()
    }
  })
  refresh()
}

export const critiqueHeader = (n: Critique) =>
  `<a class="critique-origin" href="#critiques">${icon('MessageSquare', 15)} Common critiques · ${n.kind} ${icon('ArrowUpRight', 15)}</a>`

export function critiqueSources(n: Critique) {
  const reading = bookFor(n)
  return `<h3>Check the sources</h3><div class="critique-sources">${n.sourceNumbers
    .map((i) => {
      const ref = reading.sources[i - 1]
      return `<details><summary>${esc(ref.title)} ${icon('ChevronDown', 15)}</summary><div>${esc(ref.author)} · ${esc(ref.year)}</div><p>${esc(ref.note)}</p><a href="${esc(ref.url).replaceAll('"', '&quot;')}" target="_blank" rel="noopener noreferrer">Open source ${icon('ExternalLink', 14)}</a></details>`
    })
    .join('')}</div>`
}

const exampleConfig = {
  'fire-service': {
    title: 'What if more households cannot pay?',
    context:
      '900 subscribers pay $100 each. That covers $90,000 for standby crews. A donor adds $20,000. Each unpaid call costs another $1,000. Other calls pay their own running costs.',
    label: 'Unpaid calls this year',
    start: 17,
    names: ['Costs', 'Available funds'],
    results: [
      'The crew has funds left for more calls.',
      'The last call uses up the reserve.',
      'The promise to dispatch has a funding gap.',
    ],
  },
  'welfare-comparisons': {
    title: 'Can the sum change its verdict?',
    context:
      'Anna rates A at 2 and B at 0. Ben rates A at 0 and B at 1. Multiply both of Ben’s numbers by the same positive factor. Nobody changes their preference.',
    label: 'Scale for Ben’s ratings',
    start: 0,
    names: ['Sum for A', 'Sum for B'],
    results: [
      'Adding the ratings now favors B. Only Ben’s unit has changed.',
      'Adding the ratings gives a tie. Both people still have a strict preference.',
      'Adding the ratings favors A.',
    ],
  },
  predation: {
    title: 'How long before rivals return?',
    context:
      'A ferry line sacrifices $120 in profit to run a rival out. It earns an extra $30 a quarter until another boat arrives. Assume no interest or gains on other routes.',
    label: 'Quarters without a rival',
    start: 2,
    names: ['Extra profit', 'Initial sacrifice'],
    results: [
      'The price war leaves a loss.',
      'The firm just recovers its loss.',
      'The price war pays in this example.',
    ],
  },
  cartels: {
    title: 'Would you cut the price?',
    context:
      'Keep earning $6 each round or take $10 today and earn $2 each round after rivals retaliate. Compare discounted averages with immediate detection and permanent retaliation.',
    label: 'Weight on next round',
    start: 65,
    names: ['Keep agreement', 'Undercut once'],
    results: [
      'Undercutting pays more.',
      'Both choices pay the same.',
      'Keeping the agreement pays more.',
    ],
  },
  charity: {
    title: 'What replaces the missing $100?',
    context:
      'A town withdraws $100 in relief. Count only new cash after subtracting gifts diverted from other recipients. Existing donations stay in both budgets.',
    label: 'Additional gifts',
    start: 35,
    names: ['New gifts', 'Relief withdrawn'],
    results: [
      'The cash budget shrinks.',
      'The fund replaces the full amount.',
      'The cash budget grows.',
    ],
  },
  insurance: {
    title: 'Will the premiums cover expected claims?',
    context:
      'All 100 members expecting $900 in claims stay. Up to 100 members expecting $100 each renew. Everyone pays $600 a year. Ignore overhead and reserves.',
    label: 'Lower-risk members renewing',
    start: 45,
    names: ['Annual premiums', 'Expected claims'],
    results: [
      'Expected claims exceed revenue.',
      'The pool just breaks even in expectation.',
      'Revenue exceeds expected claims.',
    ],
  },
}

function exampleFor(n: Critique) {
  if (!Object.hasOwn(exampleConfig, n.id)) return
  const id = n.id as keyof typeof exampleConfig
  return { ...exampleConfig[id], rows: tables.examples[id] }
}

export function critiqueTest(n: Critique) {
  const ex = exampleFor(n)
  return `<section class="critique-test"><h2>Test the argument</h2><p>${esc(n.test)}</p>
  ${
    ex
      ? `<div class="critique-example"><div class="model-eyebrow">${icon('ChartSpline', 16)} Worked example</div><h2>${ex.title}</h2><p>${ex.context}</p>
    <label for="example-input">${ex.label} <output for="example-input"></output></label>
    <input type="range" min="0" max="${ex.rows.length - 1}" step="1" value="${ex.start}" id="example-input">
    ${ex.names.map((name) => `<div class="amount-row"><span>${name}</span><b></b><div><i></i></div></div>`).join('')}
    <div id="example-result" role="status"></div>
    <button class="example-proof" data-theorem-id="${n.proof}">${icon('ShieldCheck', 16)} Inspect the Lean calculation ${arrow}</button>
    ${n.id === 'welfare-comparisons' ? `<button class="example-proof ordinal-proof" data-theorem-id="Debate.ordinal_conflict">${icon('ShieldCheck', 16)} Why the rankings alone cannot decide ${arrow}</button>` : ''}</div>`
      : ''
  }
    <a class="critique-reading" href="#read/${n.readings[0]}">${icon('BookOpen', 17)} Read the full analysis ${arrow}</a></section>`
}

export function activateExample(n: Critique) {
  const ex = exampleFor(n)
  if (!ex) return
  const range = $('#example-input') as HTMLInputElement
  const money = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: n.id === 'cartels' ? 2 : 0,
  })
  const maximum = Math.max(...ex.rows.flat())
  const update = () => {
    const x = Number(range.value)
    range.style.setProperty('--pos', (100 * x) / (ex.rows.length - 1) + '%')
    const row = ex.rows[x]
    const formatted =
      n.id === 'welfare-comparisons'
        ? x + 1 + '×'
        : n.id === 'cartels'
          ? x + '%'
          : n.id === 'charity'
            ? money.format(x)
            : String(x)
    $('.critique-example output').textContent = formatted
    range.setAttribute('aria-valuetext', formatted)
    document.querySelectorAll<HTMLElement>('.amount-row').forEach((el, i) => {
      el.querySelector('b')!.textContent =
        n.id === 'welfare-comparisons'
          ? String(row[i])
          : money.format(n.id === 'cartels' ? row[i] / 100 : row[i])
      el.querySelector('i')!.style.width = (100 * row[i]) / maximum + '%'
    })
    $('#example-result').textContent = ex.results[1 + Math.sign(row[0] - row[1])]
  }
  range.oninput = update
  update()
}
