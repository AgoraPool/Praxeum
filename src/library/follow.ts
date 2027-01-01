import { esc, icon } from '../shared/ui'
import { notes, findNote } from '../brain/data'
import { bookBySlug, bookName } from '../brain/bookData'
import { studies } from '../studies'
import { citations } from '../studies/references'
import { examples } from '../studies/examples'
import { editions, counterpart } from '../collection'
import { termFor } from '../glossary/reading'
import { articleById, entryUrl, origins, catalog, minutes } from './catalog'
import { companionIds, exampleId } from './base'
import { conclusion, debateContext, premises, readingUrl, steps } from './path'
import type { Article } from './types'

const proofNames = new Map(Object.keys(examples).map((p) => [exampleId(p), p]))
const arrow = icon('ArrowRight', 17)
const back = icon('ArrowLeft', 15)
const link = (id: string, title: string) =>
  `<a href="${readingUrl(id)}"><span>${esc(title)}</span>${arrow}</a>`

// Search, a direct URL, and a branch of the debate all end in the same
// reading. Only the return link and the next step depend on how we got here.
export function follow(a: Article) {
  const root = debateContext(location.hash)
  const isStep = root === a.id
  const i = root ? steps.indexOf(root) : -1
  const next = steps[i + 1]
  const end = root === conclusion
  const term = termFor(a.id)
  const origin = origins.get(a.id)
  const companion = companionIds.has(a.id)
  const key = a.id.slice(a.id.indexOf('-') + 1)
  const book = bookBySlug.get(a.id)
  const work = companion && a.id.startsWith('work-') && editions.get(key)
  const question = origin?.shelf === 'question' ? findNote(key) : undefined
  const premiseLabel = end ? 'Conclusions' : 'Premise'
  const step = `<span>${premiseLabel}</span>${end ? '' : ' ' + (i + 1) + ' / ' + premises.length}`
  const trail = root
    ? `<a href="#debate">${back} All premises</a>${isStep ? '' : `<span aria-hidden="true">/</span><a href="${readingUrl(root)}">${step}</a>`}`
    : `<a class="up-link" href="${term ? '#definitions' : '#library'}">${back} ${term ? 'All definitions' : 'Library'}</a>`
  const label = isStep
    ? step
    : term
      ? 'Definition'
      : book
        ? `<span translate="no">${esc(bookName(book.id))} · ${esc(book.locator)}</span>`
        : work
          ? `<span translate="no">${esc(work.author)} · ${esc(work.year)}</span>`
          : companion
            ? ''
            : `<span>${a.topic}</span>`
  const byline = `${label}${label ? ' <b>·</b> ' : ''}<span>${minutes(a)} min read</span>`
  const forks = new Map<string, string>()
  function add(id: string, text?: string) {
    const target = articleById(id)
    if (target && id !== a.id && id !== root && !forks.has(id)) forks.set(id, text ?? target.title)
  }
  if (question) {
    for (const [id, title] of question.next) add('question-' + id, title)
  } else {
    for (const id of a.notes ?? []) add('question-' + id)
    if (!isStep)
      for (const n of notes) if (!n.article && n.readings.includes(a.id)) add('question-' + n.id)
  }
  if (a.id.startsWith('reference-') || origin?.shelf === 'evidence') {
    for (const [id] of citations.get(key) ?? []) add('study-' + id.toLowerCase())
  }
  const proof = proofNames.get(a.id)
  if (proof)
    for (const [id, , , , , , , p] of studies) if (proof === p) add('study-' + id.toLowerCase())
  if (book) add('study-' + key)
  if (origin?.shelf === 'study') add('book-' + key)
  if (work) {
    const other = counterpart(work)
    if (other) add('work-' + other.id)
  }
  if (a.id.startsWith('claim-')) add('debate-' + key)
  if (origin?.shelf === 'debate') add('claim-' + key)
  const options = Array.from(forks, ([id, title]) => link(id, title))
  const more =
    options.length > 4
      ? `<details><summary data-cs="Další otázky">More questions</summary>${options.slice(4).join('')}</details>`
      : ''
  const action = !root
    ? ''
    : `<div class="next-step">
    ${!isStep ? `<a href="${readingUrl(root)}">${back} ${end ? 'Back to the conclusion' : 'Return to this premise'}</a>` : ''}
    ${next ? `<a class="advance" href="${readingUrl(next)}">${next === conclusion ? 'What follows?' : 'Next premise'} ${arrow}</a>` : `<a class="advance" href="#debate">All premises ${arrow}</a>`}
  </div>`
  const choiceTitle = isStep ? 'What would you challenge?' : 'Follow the argument'
  const branch =
    options.length || root
      ? `<section id="follow" class="fork" data-no-definitions>
    ${options.length ? `<h2>${choiceTitle}</h2><div class="fork-options">${options.slice(0, 4).join('')}${more}</div>` : ''}
    ${action}</section>`
      : ''
  // Preserve the author's order. A related text always opens in this reader.
  const related = a.related
    .map((id) => articleById(id) ?? catalog.find((e) => e.id === id))
    .filter((e) => e && e.id !== root && e.id !== a.id && !forks.has(e.id))
    .map((e) => `<a href="${entryUrl(e!)}">${esc(e!.title)} ${arrow}</a>`)
    .join('')
  const detail = book
    ? `<a class="reading-link" href="#books/${book.id}">Book index ${icon('ArrowUpRight', 15)}</a>`
    : work
      ? `<a class="reading-link" href="#collection/${work.id}">Reading guide ${icon('ArrowUpRight', 15)}</a>`
      : companion && a.id.startsWith('guide-')
        ? `<a class="reading-link" href="#debate/${key}">Guided debates ${arrow}</a>`
        : question
          ? `<a class="reading-link" href="#map/${question.id}">View on the map ${icon('Network', 16)}</a>`
          : ''
  return { trail, byline, choiceTitle, branch, related, detail, proof, root, isStep }
}
