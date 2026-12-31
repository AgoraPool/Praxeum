import { caseIndex } from '../simulators/caseIndex'
import { claims } from '../brain/claimData'
import { caseText } from '../simulators/caseText'
import { written } from '../translation/origin'
import { collection } from '../collection'
import { workLink } from '../collection/search'
import { libraryPanel } from '../collection/view'
import { normalize, tokens } from '../shared/normalize'
import { searchCzech } from '../translation/language'
export { normalize, tokens }
import { studies } from '../studies/index'
import { notes, syncArticleNotes } from '../brain/data'
import { models } from '../simulators/models'
import { repositoryArticles } from '../nostr/seed'
import { publications } from '../nostr/platform'
import { type Article, type CatalogEntry, levels, formats, topics } from './types'
import { $, esc, icon } from '../shared/ui'
import { saveButton, saved } from './saved'

export const articles: Article[] = []
export const articleById = (id: string) => articles.find((a) => a.id === id)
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
  const live = publications()
  articles.splice(
    0,
    articles.length,
    ...[...live.values()].map((item) => item.article),
    ...repositoryArticles.filter((a) => !live.has(a.id)),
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
  `#${e.kind === 'Simulator' ? 'simulator' : 'read'}/${e.id}`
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
  const original = a ? written(a.title + ' ' + a.answer) : ''
  if (compact)
    return `<article class="card catalog-row" data-id="${e.id}"><a class="card-link" href="${entryUrl(e)}">
      <span class="row-type">${icon(kinds[e.kind], 17)} ${e.kind}</span>
      <div><h2 ${original}>${esc(e.title)}</h2><p ${original}>${esc(e.summary)}</p></div>
      <small>${e.level}${a ? ` · ${minutes(a)} min` : ''}</small>
    </a>${saveButton(e.id)}</article>`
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
function picker(name: string, label: string, items: readonly string[]) {
  return `<div class="picker">${icon(name === 'level' ? 'ChartNoAxesColumn' : 'Layers', 16)}
    <select aria-label="${label}" id="${name}"><option value="">All ${label.toLowerCase()}s</option>${items.map((i) => `<option>${i}</option>`).join('')}</select>${icon('ChevronDown', 15)}</div>`
}

const scopeIcons = ['LayoutGrid', 'ChartNoAxesColumn', 'Scale', 'Brain', 'Landmark'] as const
const aliases: Record<string, string> = {
  ip: 'intellectual property IP idea patents copying copyright anti IP piracy',
  nap: 'nonaggression principle',
  taxation: 'tax taxes theft',
  pollution: 'environment climate tort externalities',
  ancap: 'anarchist AnCap libertarianism libertarian',
  roads:
    'private roads without the government gov street highway road privatize privatise privatization infrastructure pavement',
  walmart: 'wallmart wal mart ecp central planning socialism project',
  cybersyn: 'project cybersyn central planning ecp',
  cycle:
    'austrian business cycle theory artificial low interest credit boom or bust ABCT economic crisis',
}
function buildIndex() {
  return catalog.map((e) => {
    const a = articleById(e.id)
    const main = normalize(
      [e.id, e.title, e.topic, e.kind, e.level, ...e.tags, aliases[e.id] || ''].join(' '),
    )
    const rest = normalize(
      [
        e.summary,
        a?.answer,
        ...(a?.sources.map((s) => s.author + ' ' + s.title) ?? []),
        ...(a?.sections.flatMap((s) => [s.heading, ...s.paragraphs]) ?? []),
      ].join(' '),
    )
    return { e, main, rest }
  })
}
function score(keywords: string[], main: string, rest: string, e: CatalogEntry) {
  if (!keywords.length) return 1
  main += ' ' + normalize(searchCzech(e.title))
  rest += ' ' + normalize(searchCzech(e.summary))
  const term = keywords.join(' ')
  let rank = normalize(e.id) === term ? 32 : normalize(e.title).includes(term) ? 15 : 0
  // Prefer an exact editorial alias to an incidental tag on a narrower reading.
  if (normalize(aliases[e.id] || '') === term) rank += 16
  if (keywords.includes(e.id)) rank += 6
  let hits = 0
  for (const s of keywords) {
    const t = s.length > 4 ? s.replace(/s$/, '') : s
    const has = (field: string) =>
      t.length <= 2 ? (' ' + field + ' ').includes(' ' + t + ' ') : field.includes(t)
    const value = has(main) ? 7 : has(rest) ? 1 : 0
    rank += value
    if (value) hits++
  }
  return hits >= Math.ceil(keywords.length * 0.55) || rank >= 14 ? rank : 0
}

const defaults = () => ({ q: '', topic: '', level: '', kind: '' })
const filters = defaults()
export function resetFilters() {
  Object.assign(filters, defaults())
}
export function showCatalog(section: string) {
  const savedWorks = collection.filter((w) => saved.has('collection/' + w.id))
  const savedStudies = studies.filter(([id]) => saved.has('studies/' + id))
  const savedNotes = [...saved]
    .reverse()
    .map((key) => notes.find((n) => 'note/' + n.id === key))
    .filter((n) => !!n)
  const library = section === 'library',
    folder = section === 'saved'
  const top = library
    ? hero(
        'The Liberty Library',
        'Explore Austrian economics, libertarian philosophy, and the case for a free society.',
        true,
      )
    : folder
      ? hero('Saved items', 'Your reading list and simulations, saved in this browser.')
      : hero(
          'Simulators',
          'Run an experiment, inspect the assumptions, and follow the proof in Lean 4.',
        )
  $('#main').innerHTML =
    top +
    `<div class="wrap results">
    ${library ? '<div id="library-panel"></div><div class="shelf-links"><a href="#studies">Argument studies →</a><a href="#sources">Browse all sources →</a><a href="#archive">Evidence archive →</a><span data-nostr-status></span></div>' : ''}
    ${folder && savedWorks.length ? `<section class="saved-notes"><h2>Saved sources</h2>${savedWorks.map((w) => `<div><a href="${workLink(w)}" lang="${w.lang}">${esc(w.title)}</a>${saveButton('collection/' + w.id)}</div>`).join('')}</section>` : ''}
    ${folder && savedStudies.length ? `<section class="saved-notes"><h2>Saved studies</h2>${savedStudies.map(([id, title]) => `<div><a href="#studies/${id}">${esc(title)}</a>${saveButton('studies/' + id)}</div>`).join('')}</section>` : ''}
    ${folder && savedNotes.length ? `<section class="saved-notes"><h2>Saved questions</h2>${savedNotes.map((n) => `<div><a href="#note/${n.id}">${esc(n.title)}</a>${saveButton('note/' + n.id)}</div>`).join('')}</section>` : ''}
    ${
      library
        ? `<div class="tools">
      <div class="topics" role="group" aria-label="Topics">${['All topics', ...topics].map((t, i) => `<button data-topic="${i ? t : ''}">${icon(scopeIcons[i], 17)}${t}</button>`).join('')}</div>
      <div class="choices">${picker('level', 'Level', levels)}${picker('kind', 'Format', formats)}</div>
    </div>`
        : ''
    }
    <div id="results-label" aria-live="polite"></div><div class="catalog ${library || folder ? 'reading-rows' : ''}" id="grid"></div></div>`
  const index = buildIndex()
  const render = () => {
    const active = library && !!(filters.topic || filters.q || filters.level || filters.kind)
    const words = tokens(filters.q)
    const rows = folder
      ? [...saved]
          .reverse()
          .map((id) => catalog.find((e) => e.id === id))
          .filter((e): e is CatalogEntry => !!e)
      : library
        ? index
            .filter(
              ({ e }) =>
                (!filters.topic || filters.topic === e.topic) &&
                (!filters.level || filters.level === e.level) &&
                (!filters.kind || filters.kind === e.kind),
            )
            .map((row) => ({ ...row, score: score(words, row.main, row.rest, row.e) }))
            .filter((r) => r.score > 0)
            .sort((a, b) => b.score - a.score)
            .map((r) => r.e)
        : simulations
    document
      .querySelectorAll<HTMLElement>('[data-topic]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.topic === filters.topic)))
    const showSources = library && !filters.topic && !filters.kind && !filters.level
    const sources = showSources ? libraryPanel(filters.q) : ''
    if (library) {
      syncSearch(filters.q)
      $('#library-panel').innerHTML = sources
    }
    $('#grid').innerHTML = rows.length
      ? cards(rows, library || folder)
      : (folder && (savedNotes.length || savedStudies.length || savedWorks.length)) || sources
        ? ''
        : `<div class="empty">${icon(folder ? 'Bookmark' : 'SearchX', 32)}
      <h2>${folder ? 'Your reading list is empty' : 'No matching items'}</h2><p>${folder ? 'Use the bookmark button to keep an article or simulator here.' : 'Try a shorter query or clear the filters.'}</p>
      ${folder ? '<a class="action" href="#library">Browse the library</a>' : ''}</div>`
    $('#results-label').innerHTML = active
      ? `<div class="count">${rows.length} ${rows.length === 1 ? 'result' : 'results'}${sources ? ' in articles and simulators' : ''} <button id="clear-filters">Clear all ${icon('X', 14)}</button></div>`
      : ''
    if (active)
      $('#clear-filters').onclick = () => {
        resetFilters()
        showCatalog('library')
        $('#query').focus({ preventScroll: true })
      }
  }
  if (library) {
    initSearch(filters.q, (q) => {
      filters.q = q
      render()
    })
    document.querySelectorAll<HTMLElement>('[data-topic]').forEach(
      (b) =>
        (b.onclick = () => {
          filters.topic = b.dataset.topic!
          render()
        }),
    )
    for (const k of ['kind', 'level'] as const) {
      const sel = $('#' + k) as HTMLSelectElement
      sel.value = filters[k]
      sel.onchange = () => {
        filters[k] = sel.value
        render()
      }
    }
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
