import './browse.css'
import { loadIndex, matchingUrls } from '../brain/search'
import { readingUrl, steps } from './path'
import { definitions } from '../glossary/index'
import { definitionArticle, termFor } from '../glossary/reading'
import { caseIndex } from '../simulators/caseIndex'
import { claims } from '../brain/claimData'
import { caseText } from '../simulators/caseText'
import { written } from '../translation/origin'
import { collection } from '../collection'
import { normalize, tokens } from '../shared/normalize'
export { normalize, tokens }
import { notes, syncArticleNotes } from '../brain/data'
import { models } from '../simulators/models'
import { shelves } from './editions'
import { companionIds, compiledArticles, origins, english } from './base'
import csOnly from '../art/web/csOnly.json'
import type { Publication } from '../nostr/events'
import { syncEditorial } from './live'
export { origins, compiledArticles } from './base'
import { publications } from '../nostr/platform'
import { type Article, type CatalogEntry } from './types'
import { $, esc, icon } from '../shared/ui'
import { saveButton, saved } from './saved'

export const articles: Article[] = []
const readingsById = new Map<string, Article>()
export const articleById = (id: string) => {
  const d = termFor(id)
  return d ? definitionArticle(d, editionLanguage()) : readingsById.get(id)
}
export function readingEntries() {
  const lang = editionLanguage()
  return [
    ...Array.from(readingsById.values()).filter((a) => !termFor(a.id)),
    ...definitions.map((d) => definitionArticle(d, lang)),
  ]
}
export const allArticles = () => [
  ...articles,
  ...Array.from(compiledArticles.keys(), (id) => readingsById.get(id)!),
]
export const editionLanguage = () => (document.documentElement.lang === 'cs' ? 'cs' : 'en')
const published = new Map<string, Publication>()
// On an English visit only fetch Czech manuscripts that lack an English file.
// A language switch or Studio request loads the full Czech collection once.
const repositoryMaps = { en: english, cs: new Map((csOnly as Article[]).map((a) => [a.id, a])) }
let bilingual = false
export function prepareEditions() {
  if (bilingual || editionLanguage() !== 'cs') return
  return import('./repository').then((module) => {
    repositoryMaps.cs = module.repositoryMaps.cs
    bilingual = true
  })
}
export const activePublication = (id: string) => published.get(id)
export function isCzechEdition(id: string) {
  const d = termFor(id)
  if (d) return (d.only ?? editionLanguage()) === 'cs'
  const p = activePublication(id)
  return p
    ? p.event.tags.some((t) => t[0] === 'd' && t[1] === 'cs:' + id)
    : readingsById.has(id) && readingsById.get(id) === repositoryMaps.cs.get(id)
}
const simulations: CatalogEntry[] = [
  {
    id: 'ecp',
    level: 'Intermediate',
    title: 'The Economic Calculation Problem',
    topic: 'Economics',
    kind: 'Simulator',
    tags: [
      'ECP',
      'Market prices',
      'Steel',
      'Mises',
      'Hayek',
      'Socialism',
      'Central planning',
      'Project Cybersyn',
      'Walmart',
      'Feedback',
      'Opportunity cost',
      'Lean 4 proof',
    ],
    summary:
      'Divide eight lots of steel between railways and bridges. What can each system learn from prices and local reports?',
  },
  {
    id: 'cycle',
    level: 'Intermediate',
    title: 'Austrian Business Cycle Theory',
    topic: 'Economics',
    kind: 'Simulator',
    tags: [
      'ABCT',
      'Mises',
      'Hayek',
      'boom',
      'bust',
      'interest rates',
      'credit expansion',
      'malinvestment',
      'recession',
      'banking',
    ],
    summary:
      'See how cheap credit can set off a boom and leave projects unfinished when rates rise.',
  },
  {
    id: 'road-funding',
    level: 'Beginner',
    title: 'Who pays for the road?',
    topic: 'Economics',
    kind: 'Simulator',
    tags: [
      'Roads',
      'Public goods',
      'Pledges',
      'Free rider',
      'Refunds',
      'Assurance contracts',
      'Coordination',
      'Lean 4 proof',
    ],
    summary:
      'Nine neighbors have decided whether to chip in. Will your $100 repair the road, stay in your pocket, or pay for a repair you would get anyway?',
  },
  {
    id: 'rental-access',
    title: 'Who can move in?',
    topic: 'Economics',
    level: 'Beginner',
    kind: 'Simulator',
    tags: [
      'Housing',
      'Rental market',
      'Rent control',
      'Vacancies',
      'Construction',
      'bydlení',
      'nájemné',
      'Lean 4 proof',
    ],
    summary:
      'Can a growing neighborhood offer fewer homes to newcomers? Change renewals, withdrawals and construction on one block.',
  },
  {
    id: 'uncertain-choice',
    title: 'Should the workshop expand?',
    topic: 'Economics',
    level: 'Intermediate',
    kind: 'Simulator',
    tags: [
      'Uncertainty',
      'Probability',
      'Knight',
      'Mises',
      'Minimax',
      'nejistota',
      'pravděpodobnost',
      'Lean 4 proof',
    ],
    summary:
      'Compare expected profit, the worst case and regret. How much would a perfect forecast be worth?',
  },
  {
    id: 'exit-ledger',
    title: 'Who pays when a region leaves?',
    topic: 'Law',
    level: 'Advanced',
    kind: 'Simulator',
    tags: [
      'Secession',
      'Debt',
      'Czechoslovakia',
      'odtržení',
      'Československo',
      'dluh',
      'Lean 4 proof',
    ],
    summary:
      'Split a balance sheet between two regions. Can they afford the payment that would equalize net wealth per person?',
  },
  ...caseIndex.map(({ note, id }): CatalogEntry => {
    const n = notes.find((x) => x.id === note)!
    const t = caseText[id]
    return {
      id,
      title: t.title,
      summary: t.intro,
      topic: n.topic,
      level: n.level,
      kind: 'Simulator',
      tags: [...n.tags, 'Lean 4 proof'],
    }
  }),
  ...models.map(
    (m, i): CatalogEntry => ({
      id: m.id,
      level: i === 1 || i === 3 ? 'Intermediate' : 'Beginner',
      title: m.title,
      topic: 'Economics',
      kind: 'Simulator',
      tags: [m.topic, m.full, m.book, m.module, 'Lean 4 proof'],
      summary: m.intro,
    }),
  ),
]
const order = [
  'ecp',
  'road-funding',
  'roads',
  'cycle',
  'rental-access',
  'uncertain-choice',
  'exit-ledger',
  ...claims.filter((c) => c.featured).map((c) => c.id),
  ...caseIndex.flatMap((c) => [c.article, c.id]),
  'robust-choice',
  'dividing-assets',
  'civilian-protection',
  'education-standards',
  'science-funding',
  'orderly-exit',
  'rent-control',
  'housing-supply',
  'czech-housing',
  'private-zoning',
  'assurance-contracts',
  'calculation-debate',
  'warlords',
  'method',
  'exclusion',
  'market-power',
  'equal-justice',
  'cycle-critique',
  'guardianship',
  'safety-net',
  'cybersyn',
  'ip',
  'ancap',
  'walmart',
  'nap',
  'taxation',
  'calculation',
  'menger',
  'praxeology',
  'courts',
  'ownership',
  'cycle-paper',
  'pollution',
  'public-goods',
  'bohm-bawerk',
  'consent',
  'mises',
  'restitution',
  'argumentation',
  'hayek',
  'evidence',
  'rothbard',
  'service-contracts',
  'school-choice',
  'patronage',
  'state-origins',
  'economic-knowledge',
  'monetary-choice',
  'banking',
  'price-level',
  'saving-and-spending',
  'wage-floor',
  'trade-adjustment',
  'growth-and-scarcity',
  'income-security',
  'speech-and-access',
  'risk-and-punishment',
  'war-and-exit',
  'moral-boundaries',
]
export const catalog: CatalogEntry[] = []
export function refreshCatalog() {
  const lang = editionLanguage()
  const other = lang === 'cs' ? 'en' : 'cs'
  const live = publications(lang)
  const bundled = repositoryMaps[lang]
  // A signed translation replaces its own language only. For a new unpaired
  // item we still expose the other language and the on-device translator.
  published.clear()
  readingsById.clear()
  function signed(items: typeof live) {
    for (const [id, p] of items) {
      if (readingsById.has(id) || termFor(id)) continue
      published.set(id, p)
      readingsById.set(id, p.article)
    }
  }
  function include(items: typeof bundled) {
    for (const [id, a] of items) if (!readingsById.has(id)) readingsById.set(id, a)
  }
  signed(live)
  include(bundled)
  signed(publications(other))
  include(repositoryMaps[other])
  syncEditorial(new Map([...live].map(([id, p]) => [id, p.article])), lang)
  articles.splice(
    0,
    articles.length,
    ...Array.from(readingsById.values()).filter(
      (a) => !origins.has(a.id) && !companionIds.has(a.id),
    ),
  )
  syncArticleNotes(articles)
  catalog.splice(
    0,
    catalog.length,
    ...[...articles, ...simulations].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)),
  )
}
refreshCatalog()
export const entryUrl = (e: CatalogEntry) =>
  e.kind === 'Simulator' ? '#simulator/' + e.id : readingUrl(e.id)
export const minutes = (a: Article) =>
  Math.max(
    1,
    Math.ceil(
      [a.answer, ...a.sections.flatMap((s) => s.paragraphs)].join(' ').split(/\s+/).length / 210,
    ),
  )
const illustrations = [
  'cycle',
  'roads',
  'cybersyn',
  'ip',
  'courts',
  'walmart',
  'ancap',
  'public-goods',
  'calculation',
  'argumentation',
  'nap',
  'ownership',
  'taxation',
  'consent',
  'praxeology',
  'evidence',
  'restitution',
  'pollution',
]
const portraits = (id: string) =>
  id === 'cycle-paper' ? [models[2], models[3]] : models.filter((m) => m.id === id)
const sharedCovers = new Map([
  ...claims.filter((c) => c.featured).map((c): [string, string] => [c.id, c.cover]),
  ['premise-value', 'praxeology'],
  ['premise-choice', 'ownership'],
  ['premise-property', 'restitution'],
  ['premise-exchange', 'calculation'],
  ['premise-force', 'consent'],
  ['premise-law', 'courts'],
  ['premise-conclusion', 'ancap'],
  ['premise-reasons', 'argumentation'],
  ['premise-standing', 'nap'],
  ['premise-authority', 'taxation'],
  ['premise-scarcity', 'praxeology'],
  ['premise-prices', 'calculation'],
  ['premise-liability', 'restitution'],
  ['premise-comparison', 'evidence'],
  ['premise-provision', 'roads'],
  ['premise-access', 'public-goods'],
  ['premise-spillovers', 'pollution'],
  ['premise-security', 'courts'],
  ['premise-transition', 'consent'],
  ['service-contracts', 'roads'],
  ['school-choice', 'praxeology'],
  ['patronage', 'ip'],
  ['state-origins', 'courts'],
  ['economic-knowledge', 'argumentation'],
  ['monetary-choice', 'cycle'],
  ['banking', 'calculation'],
  ['price-level', 'walmart'],
  ['saving-and-spending', 'cycle'],
  ['wage-floor', 'ownership'],
  ['trade-adjustment', 'walmart'],
  ['growth-and-scarcity', 'pollution'],
  ['income-security', 'public-goods'],
  ['speech-and-access', 'consent'],
  ['risk-and-punishment', 'restitution'],
  ['war-and-exit', 'taxation'],
  ['moral-boundaries', 'nap'],

  ['road-funding', 'roads'],
  ['rental-access', 'ownership'],
  ['uncertain-choice', 'praxeology'],
  ['exit-ledger', 'courts'],
  ...caseIndex.flatMap(
    (c) =>
      [
        [c.id, c.cover],
        [c.article, c.cover],
      ] as [string, string][],
  ),
  ['robust-choice', 'calculation'],
  ['dividing-assets', 'ownership'],
  ['civilian-protection', 'nap'],
  ['education-standards', 'consent'],
  ['science-funding', 'public-goods'],
  ['orderly-exit', 'taxation'],
  ['rent-control', 'consent'],
  ['czech-housing', 'ancap'],
  ['housing-supply', 'public-goods'],
  ['private-zoning', 'courts'],
  ['assurance-contracts', 'public-goods'],
  ['warlords', 'courts'],
  ['equal-justice', 'restitution'],
  ['exclusion', 'ownership'],
  ['guardianship', 'nap'],
  ['method', 'praxeology'],
  ['cycle-critique', 'cycle'],
  ['market-power', 'walmart'],
  ['safety-net', 'public-goods'],
])
export function cover(id: string) {
  if (id === 'ecp' || id === 'calculation-debate')
    return `<div aria-hidden="true" class="engraving steel ${id === 'ecp' ? 'train' : 'ledger'}"></div>`
  const idx = illustrations.indexOf(sharedCovers.get(id) ?? id)
  if (idx < 0 && !portraits(id).length)
    return '<div class="engraving steel ledger" aria-hidden="true"></div>'
  const y = ['0.4%', '50%', '99.6%'][Math.floor((idx % 6) / 2)]
  const x = idx % 2 === 0 ? '0.5%' : '99.5%'
  return idx >= 0
    ? `<div aria-hidden="true" class="engraving ${idx > 11 ? 'third' : idx > 5 ? 'second' : ''}" style="background-position:${x} ${y}"></div>`
    : `<div class="historical" aria-hidden="true">${portraits(id)
        .map((m) => `<img class="${m.id}" src="${m.portrait}" alt="">`)
        .join('')}</div>`
}
const kinds = {
  Simulator: 'ChartSpline',
  Argument: 'MessageSquare',
  Paper: 'ScrollText',
  Explainer: 'BookOpen',
  Critique: 'FileText',
} as const
export function card(e: CatalogEntry, compact = false) {
  const a = articleById(e.id)
  const original = a
    ? isCzechEdition(a.id)
      ? 'data-written="cs"'
      : written(a.title + ' ' + a.answer)
    : ''
  if (compact) return row({ ...e, url: entryUrl(e) })
  return `<article class="card" data-id="${e.id}">
    <a class="card-link" href="${entryUrl(e)}">
      <div class="cover">${cover(e.id)}<span class="kind ${a ? '' : 'interactive'}">${icon(kinds[e.kind], 15)}${e.kind}</span></div>
      <div class="card-body">
       <div class="byline"><span>${e.topic}</span><b>·</b>${e.level}
       ${a ? `<b>·</b>${minutes(a)} min read` : `<b>·</b>${icon('ShieldCheck', 14)} Lean 4`}</div>
       <h2 ${original}>${esc(e.title)}</h2>
       <p ${original}>${esc(e.summary)}</p>
      </div>
    </a>${saveButton(e.id)}
  </article>`
}
export function cards(items: CatalogEntry[], compact = false) {
  return items.map((item) => card(item, compact)).join('')
}
export function hero(title: string, subtitle: string, search = false) {
  return `<div class="mast ${search ? '' : 'compact'}"><div class="skyline"></div><div class="wrap mast-copy">
     <h1>${title}</h1><p>${subtitle}</p>
     ${search ? searchBar('Search questions, topics, or authors') : ''}
  </div></div>`
}
export function searchBar(placeholder: string) {
  return `<div class="finder" role="search">${icon('Search', 21)}<input aria-label="${placeholder}" id="query" placeholder="${placeholder}…" autocomplete="off" type="search"/><kbd>/</kbd><button id="empty-input" aria-label="Clear search" hidden>${icon('X', 19)}</button></div>`
}
type Row = Pick<CatalogEntry, 'id' | 'title' | 'summary'> & { url: string }
function row({ id, title, summary, url }: Row) {
  const a = articleById(id)
  const original = a
    ? isCzechEdition(id)
      ? 'data-written="cs"'
      : written(title + ' ' + summary)
    : ''
  const source = a && /^(work|reference|evidence)-/.test(id) ? a.sources[0] : undefined
  const byline = source ? esc(source.author + ' · ' + source.year) : ''
  return `<article class="card catalog-row" data-id="${id}">
    <a class="card-link" href="${url}">
      <h2 ${byline ? 'translate="no"' : original}>${esc(title)}</h2>
      <p ${byline ? 'translate="no"' : original}>${byline || esc(summary)}</p>
    </a>${saveButton(id)}</article>`
}

// Older bookmarks identify an interactive view. Keep the saved link and
// deletion key intact, but render them in the same list as current readings.
function legacyBookmark(id: string): Row | undefined {
  const url = '#' + id
  if (id.startsWith('collection/')) {
    const w = collection.find((w) => 'collection/' + w.id === id)
    if (w) return { id, url, title: w.title, summary: w.author + ' · ' + w.year }
  } else if (id.startsWith('note/')) {
    const n = notes.find((n) => 'note/' + n.id === id)
    if (n)
      return {
        id,
        url,
        title: n.title,
        summary: n.claim.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1'),
      }
  } else if (/^studies\/[a-zA-Z0-9-]+$/.test(id)) {
    const study = articleById('study-' + id.slice(8).toLowerCase())
    if (study) return { id, url, title: study.title, summary: study.summary }
  }
}

const pageSize = 48
const savedList = { q: '', limit: pageSize }
const browse = { q: '', limit: pageSize, shelf: '' }
export function resetFilters() {
  browse.q = ''
  browse.limit = pageSize
}

export function showCatalog(section: string, shelf = '') {
  if (section !== 'library' && section !== 'saved') {
    $('#main').innerHTML =
      hero(
        'Simulators',
        'Run an experiment, inspect the assumptions, and follow the proof in Lean 4.',
      ) +
      `<div class="wrap results"><div class="catalog" id="grid">${cards(simulations)}</div></div>`
    return
  }
  const folder = section === 'saved'
  // Previous links to a shelf still open its subset. The default library and
  // #library/articles expose the same complete list.
  if (!Object.hasOwn(shelves, shelf)) shelf = ''
  if (shelf !== browse.shelf && !folder) {
    resetFilters()
    browse.shelf = shelf
  }
  const state = folder ? savedList : browse
  const title = folder ? 'Saved' : (shelves[shelf as keyof typeof shelves] ?? 'All texts')
  $('#main').innerHTML = `<div class="wrap browse">
    <div class="browse-head"><h1>${title}</h1>
      ${folder || shelf ? '<a href="#library">All texts ' + icon('ArrowRight', 16) + '</a>' : ''}
    </div>
    ${folder ? '' : searchBar(editionLanguage() === 'cs' ? 'Název, autor, téma' : 'Title, author, or topic')}
    <div id="results-label" aria-live="polite"></div>
    <div class="catalog reading-rows${folder ? ' saved-notes' : ''}" id="grid"></div>
  </div>`
  const grid = $('#grid')
  const count = $('#results-label')
  const entries = readingEntries().filter(
    (a) =>
      !shelf ||
      (shelf === 'reading'
        ? !origins.has(a.id) && !companionIds.has(a.id) && !a.id.startsWith('definition-')
        : origins.get(a.id)?.shelf === shelf),
  )
  const byId = new Map<string, CatalogEntry>(entries.map((e) => [e.id, e]))
  if (!shelf) for (const e of simulations) byId.set(e.id, e)
  const resolve = (id: string): Row | undefined => {
    const e = byId.get(id)
    return e ? { id, url: entryUrl(e), title: e.title, summary: e.summary } : legacyBookmark(id)
  }
  function display(ids: string[]) {
    const total = ids.length
    count.innerHTML = `<span data-total="${total}">${total} ${state.q ? (total === 1 ? 'result' : 'results') : total === 1 ? 'item' : 'items'}</span>`
    if (!total) {
      grid.innerHTML = `<div class="empty">${icon(folder ? 'Bookmark' : 'SearchX', 29)}
        <h2>${folder ? 'Your reading list is empty' : 'No matching items'}</h2>
        ${folder ? '<a class="action" href="#library">Browse the library</a>' : '<button id="clear-filters">Clear search</button>'}</div>`
      if (!folder) $('#clear-filters').onclick = () => $('#empty-input').click()
      return
    }
    const visible = ids.slice(0, state.limit)
    grid.innerHTML = visible.map((id) => row(resolve(id)!)).join('')
    if (visible.length < total) {
      grid.insertAdjacentHTML(
        'beforeend',
        `<button class="more-readings"><span data-cs="Zobrazit další">Show more</span> <small translate="no">${visible.length} / ${total}</small></button>`,
      )
      $('.more-readings').onclick = () => {
        state.limit += pageSize
        display(ids)
        grid.querySelectorAll<HTMLElement>('.card-link')[visible.length]?.focus()
      }
    }
  }
  if (folder) return display([...saved].reverse().filter((id) => resolve(id)))
  const alphabet = new Intl.Collator(editionLanguage(), { numeric: true })
  const priority = (a: Article) =>
    published.has(a.id) ? -1 : steps.includes(a.id) ? steps.indexOf(a.id) : steps.length
  const all = entries
    .sort((a, b) => priority(a) - priority(b) || alphabet.compare(a.title, b.title))
    .map((e) => e.id)
  let pending = false
  let openFirst = false
  const input = $('#query') as HTMLInputElement
  function render() {
    const query = state.q.trim()
    const matches = query ? matchingUrls(query) : []
    if (!matches) {
      if (pending) return
      pending = true
      count.textContent = 'Loading index…'
      grid.replaceChildren()
      void loadIndex().then(
        () => {
          pending = false
          if (grid.isConnected) render()
        },
        () => {
          pending = false
          if (!grid.isConnected || !state.q.trim()) return
          count.innerHTML = '<button data-cs="Zkusit znovu">Retry</button>'
          count.querySelector('button')?.addEventListener('click', render)
        },
      )
      return
    }
    const ids = query ? matches.map((url) => url.split('/')[1]).filter((id) => byId.has(id)) : all
    display(ids)
    if (openFirst && document.activeElement === input)
      grid.querySelector<HTMLAnchorElement>('.card-link')?.click()
    openFirst = false
  }
  initSearch(state.q, (q) => {
    state.q = q
    state.limit = pageSize
    openFirst = false
    render()
  })
  input.onkeydown = (event) => {
    if (event.key === 'Escape') openFirst = false
    if (event.isComposing || (event.key !== 'Enter' && event.key !== 'ArrowDown')) return
    event.preventDefault()
    const first = grid.querySelector<HTMLAnchorElement>('.card-link')
    if (event.key === 'ArrowDown') first?.focus()
    else if (first) first.click()
    else if (pending) openFirst = true
  }
  render()
}
function syncSearch(q: string) {
  $('#empty-input').hidden = !q
  $('.finder kbd').hidden = !!q
}
export function initSearch(initial: string, onChange: (q: string) => void) {
  const input = $('#query') as HTMLInputElement
  input.value = initial
  syncSearch(initial)
  input.oninput = () => {
    syncSearch(input.value)
    onChange(input.value)
  }
  $('#empty-input').onclick = () => {
    input.value = ''
    syncSearch('')
    onChange('')
    input.focus()
  }
}
