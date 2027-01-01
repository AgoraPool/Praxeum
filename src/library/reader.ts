import { searchCzech } from '../translation/language'
import { caseIndex } from '../simulators/caseIndex'
import { claimById } from '../brain/claimData'
import { reviewById } from '../brain/review'
import { fullTexts, textByWork } from '../brain/fullText'
import { written } from '../translation/origin'
import { collection, editions } from '../collection'
import { citations, reference } from '../studies/references'
import { studyById } from '../studies/index'
import { npubEncode } from 'nostr-tools/nip19'
import { commentsMarkup, bindComments } from '../nostr/comments'
import { naddr } from '../nostr/platform'
import { evidence } from '../brain/data'
import { $, icon, esc } from '../shared/ui'
import { capsule } from '../proofs'
import { credits } from '../proofs/reference'
import { models } from '../simulators/models'
import {
  articles,
  catalog,
  entryUrl,
  hero,
  searchBar,
  initSearch,
  normalize,
  tokens,
  cover,
} from './catalog'
import { saveButton } from './saved'
import { activePublication, origins, isCzechEdition } from './catalog'
import { readingUrl } from './path'
import { openSearch } from '../brain/search'
import { follow } from './follow'
import { termFor } from '../glossary/reading'
import { definitionEvents } from '../glossary'
import { definitionExtras } from '../glossary/view'
import { articleById, editionLanguage } from './catalog'
import { companionIds } from './base'
import './follow.css'
import type { Article, Source } from './types'

// Join only identical source links, retaining edition paths, queries and fragments.
const sourceKey = (url: string) => url.replace(/\/$/, '')
const guideLinks = new Map<string, string>()
for (const [id, s] of textByWork) guideLinks.set(sourceKey(s.url), id)
for (const work of collection) {
  guideLinks.set(sourceKey(work.url), work.id)
  if (work.alternate) guideLinks.set(sourceKey(work.alternate.url), work.id)
}
const evidenceLinks = new Map(evidence.map((record) => [sourceKey(record.url), record.id]))

function companionLinks(source: Source, id: string) {
  const key = sourceKey(source.url)
  const guide = guideLinks.get(key)
  const record = evidenceLinks.get(key)
  const guideId =
    guide &&
    (articleById('work-' + guide) ? 'work-' + guide : 'debate-' + textByWork.get(guide)?.id)
  const recordId = record && 'evidence-' + record
  if ((!guideId || guideId === id) && (!recordId || recordId === id)) return ''
  return `<div class="source-companions">
    ${recordId && recordId !== id ? `<a href="${readingUrl(recordId)}">${icon('ChartSpline', 15)} View evidence record</a>` : ''}
    ${guideId && guideId !== id ? `<a href="${readingUrl(guideId)}">${icon('BookOpen', 15)} Reading guide</a>` : ''}
  </div>`
}
function citation(s: Source) {
  return `<div class="citation"><span>${esc(s.author)} · ${esc(s.year)}</span>
    <a target="_blank" rel="noopener noreferrer" href="${esc(s.url).replaceAll('"', '&quot;')}">${esc(s.title)} ${icon('ExternalLink', 15)}</a><p>${esc(s.note)}</p></div>`
}
function jump(anchor: string, label: string, origin = '') {
  return `<a href="#${anchor}" data-anchor="${anchor}" ${origin}>${label}</a>`
}
function annotated(s: string) {
  return esc(s).replace(
    /\[(\d+(?:,\s*\d+)*)\]/g,
    (_, nums: string) =>
      `<sup>${nums
        .split(',')
        .map((n) => jump('cite-' + n.trim(), '[' + n.trim() + ']'))
        .join(' ')}</sup>`,
  )
}
export function read(a: Article) {
  const origin = origins.get(a.id)
  const headingAttrs = (text: string) =>
    origin?.shelf === 'study' && a.sources.some((s) => s.title === text)
      ? 'translate="no" data-no-definitions'
      : original
  const experiment = caseIndex.find((item) => item.article === a.id)
  const path = follow(a)
  const term = termFor(a.id)
  const lang = editionLanguage()
  const other = lang === 'en' ? 'cs' : 'en'
  const live = term
    ? definitionEvents.get(term.id)?.[term.only ?? lang]
    : activePublication(a.id)?.event
  const published = new Date((live?.created_at ?? 0) * 1000)
  const provenance = live
    ? `<details class="nostr-signature"><summary>${icon('ShieldCheck', 15)}Signed on Nostr · ${npubEncode(live.pubkey).slice(0, 12)}…${npubEncode(live.pubkey).slice(-5)} · <time data-cs="${published.toLocaleDateString('cs')}">${published.toLocaleDateString('en')}</time></summary><p>Author public key</p><code>${npubEncode(live.pubkey)}</code><p>Nostr address</p><a href="nostr:${naddr(live)}">${naddr(live)}</a><p>Event ID</p><code>${live.id}</code></details>`
    : ''

  const original = term
    ? 'translate="no"'
    : isCzechEdition(a.id)
      ? 'data-written="cs"'
      : written(a.title + ' ' + a.answer)
  const refs = a.sources
  const review = reviewById.get(a.id)
  const study = review && fullTexts[a.id]
  const claim = companionIds.has(a.id) && a.id.startsWith('claim-') ? a.id.slice(6) : undefined
  const proof = origin?.proof ?? path.proof
  const art = term
    ? { Law: 'courts', Ethics: 'ownership', Philosophy: 'praxeology', Economics: 'calculation' }[
        term.topic
      ]
    : (origin?.cover ?? a.id)
  $('#main').innerHTML =
    `<div class="page wrap reader${term ? ' term-page' : ''}${path.root ? ' discussing' : ''}">
    <div class="crumb">${path.trail} ${saveButton(a.id)}</div>
    <div class="reader-layout">
    <article>
      ${path.history}
      <div class="byline">${path.byline}</div>
      ${path.objection}
      <h1 ${original} ${term ? 'data-no-definitions' : ''}>${esc(a.title)}</h1>
      ${term && !term.only ? `<div class="translation-line" translate="no"><b>${other === 'en' ? 'EN' : 'CZ'}</b> ${esc(term[other][0])}</div>` : ''}
      ${provenance}
      <p class="lead${term ? ' term-meaning' : ''}" ${original}>${term ? esc(a.answer) : annotated(a.answer)}</p>
      ${path.root ? `<a class="skip-argument" data-anchor="follow" href="#follow">${path.choiceTitle} ${icon('ChevronDown', 16)}</a>` : ''}
      ${claimById.has(a.id) ? `<a class="reading-link" href="${readingUrl('claim-' + a.id)}">The strongest case ${icon('ArrowRight', 16)}</a>` : ''}
      ${experiment ? `<a class="action" href="#simulator/${experiment.id}">Test the argument in a model →</a>` : ''}
      ${['roads', 'public-goods', 'assurance-contracts'].includes(a.id) ? '<a class="action" href="#simulator/road-funding">Try the road funding simulator →</a>' : ''}
      ${['rent-control', 'housing-supply', 'czech-housing', 'private-zoning'].includes(a.id) ? '<a class="action" href="#simulator/rental-access">Test rental availability →</a>' : ''}
      ${['robust-choice', 'science-funding'].includes(a.id) ? '<a class="action" href="#simulator/uncertain-choice">Compare decision rules →</a>' : ''}
      ${['orderly-exit', 'dividing-assets'].includes(a.id) ? '<a class="action" href="#simulator/exit-ledger">Divide assets and debt →</a>' : ''}
      ${a.id === 'cycle-paper' ? '<a class="action" href="#simulator/cycle">Run the business cycle model →</a>' : ''}
      ${['calculation-debate', 'calculation', 'cybersyn', 'walmart'].includes(a.id) ? '<a class="action" href="#simulator/ecp">Run the calculation experiment →</a>' : ''}
      ${a.sections.map((s, i) => `<section id="part-${i}" ${s.heading === review?.section || (review && s.heading === searchCzech(review.section)) ? 'data-review-start tabindex="-1"' : study?.heading.includes(s.heading) ? 'data-evidence-start tabindex="-1"' : ''}><h2 ${headingAttrs(s.heading)}>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p ${original}>${annotated(p)}</p>`).join('')}</section>`).join('')}
      ${path.branch}
      ${a.brain ? `<a class="reading-link" href="#note/article-${a.id}">${esc(a.brain.title)} ${icon('Network', 16)}</a>` : ''}
      ${term ? definitionExtras(term) : ''}
      ${review ? `<section class="next"><h2>Counterarguments</h2><a href="${readingUrl('debate-' + a.id)}">${esc(articleById('debate-' + a.id)?.title ?? review.title)} ${icon('ArrowRight', 16)}</a></section>` : ''}
      ${capsule(a.id)}
      ${
        origin || path.detail || claim || proof
          ? `<div class="reading-actions">
        ${origin ? `<a class="reading-link" href="${origin.href}">${icon('ArrowUpRight', 16)} ${{ question: 'Open question', study: 'Open study', evidence: 'View evidence record', debate: 'See the debate guide' }[origin.shelf]}</a>` : ''}
        ${claim ? `<a class="reading-link" href="#claims/${claim}">See the debate guide ${icon('ArrowUpRight', 16)}</a>` : ''}
        ${path.detail}
        ${proof && !live ? `<button class="reading-link" data-theorem-id="${esc(proof)}">${icon('ShieldCheck', 16)} View Lean proof</button>` : ''}
      </div>`
          : ''
      }
      ${refs.length ? `<section id="bibliography"><h2>Sources &amp; notes</h2><ol class="bibliography">${refs.map((s, i) => `<li id="cite-${i + 1}">${citation(s)}${companionLinks(s, a.id)}<button class="return-link" hidden>${icon('ArrowLeft', 14)}Return to passage</button></li>`).join('')}</ol></section>` : ''}
      ${path.related ? `<section class="next"><h2>Related reading</h2>${path.related}</section>` : ''}
      ${commentsMarkup()}
    </article>
    <aside class="contents"><div class="cover">${cover(art)}</div>
      <details class="reading-terms" hidden><summary>${icon('BookOpen', 16)} <span>Terms in this article</span><small translate="no"></small></summary><div translate="no"></div></details>
      <h3>On this page</h3>
      ${a.sections.map((s, i) => jump('part-' + i, esc(s.heading), headingAttrs(s.heading))).join('')}
      ${path.branch ? jump('follow', path.choiceTitle) : ''}
      ${refs.length ? jump('bibliography', 'Sources & notes') : ''}
      ${jump('comments', 'Public comments')}
      <span data-nostr-status></span>
      <button data-up>${icon('ArrowUp', 15)} Back to top</button></aside>
    </div></div>`
  if (path.root) $('.other-objection').onclick = () => openSearch()
  bindComments(a.id)
}

export function bibliography() {
  const works = new Map<string, { s: Source; entries: string[] }>()
  function add(s: Source, id: string) {
    const key = sourceKey(s.url)
    if (!works.has(key)) works.set(key, { s, entries: [] })
    works.get(key)!.entries.push(id)
  }
  for (const a of articles) for (const s of a.sources) add(s, a.id)
  for (const m of models)
    add({ title: m.book, author: m.full, note: m.chapter, year: String(m.year), url: m.url }, m.id)

  for (const record of evidence) add({ ...record, note: record.locator }, 'archive/' + record.id)

  for (const w of collection) {
    add(
      { author: w.author, year: w.year, title: w.title, url: w.url, note: w.publisher },
      'collection/' + w.id,
    )
    if (w.alternate)
      add(
        {
          author: w.author,
          year: w.year,
          title: w.alternate.title,
          url: w.alternate.url,
          note: w.alternate.publisher,
        },
        'collection/' + w.id,
      )
  }
  for (const [key, passages] of citations) {
    const item = reference(key)
    for (const [id] of passages) add({ ...item, note: item.locator }, 'studies/' + id)
  }
  $('#main').innerHTML =
    hero(
      'Sources',
      `Browse ${works.size} linked sources, from original texts to empirical research and competing views.`,
    ) +
    `<div class="wrap page sources">
    ${searchBar('Search by author, title, or subject')}
    <div class="sources-list"></div>${credits()}</div>`
  const render = (q: string) => {
    const parts = tokens(q)
    const matching = [...works.values()]
      .filter(({ s, entries }) => {
        const text = normalize([s.author, s.title, s.note, s.year, ...entries].join(' '))
        return parts.every((p) => text.includes(p))
      })
      .sort((a, b) => {
        const priority = (s: Source) =>
          parts.filter((p) => normalize(s.author + ' ' + s.title).includes(p)).length
        return priority(b.s) - priority(a.s) || a.s.author.localeCompare(b.s.author)
      })
    $('.sources-list').innerHTML =
      matching
        .map(
          ({ s, entries }) => `<div class="source-row">${citation(s)}
      <div>${catalog
        .filter((e) => entries.includes(e.id))
        .map(
          (e) =>
            `<a class="read-link" href="${entryUrl(e)}">${esc(e.title)} ${icon('ArrowRight', 15)}</a>`,
        )
        .join('')}${evidence
        .filter((r) => entries.includes('archive/' + r.id))
        .map(
          (r) =>
            `<a class="read-link" href="#archive/${r.id}">View evidence record ${icon('ArrowRight', 15)}</a>`,
        )
        .join('')}${entries
        .filter((k) => k.startsWith('collection/'))
        .map(
          (k) =>
            `<a class="read-link" href="#${k}">Reading guide · ${esc(editions.get(k.slice(11))!.title)} ${icon('ArrowRight', 15)}</a>`,
        )
        .join('')}${entries
        .filter((k) => k.startsWith('studies/'))
        .map(
          (k) =>
            `<a class="read-link" href="#${k}">${esc(studyById.get(k.slice(8))![1])} ${icon('ArrowRight', 15)}</a>`,
        )
        .join('')}</div></div>`,
        )
        .join('') || '<p class="empty">No sources found. Try an author’s surname.</p>'
  }
  initSearch('', render)
  render('')
}
