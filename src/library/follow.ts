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
import { afterPath, conclusion, debateTrail, pathFor, readingUrl } from './path'
import type { Article } from './types'
import { branchChoices, alternativeBranch } from './branches'

const proofNames = new Map(Object.keys(examples).map((p) => [exampleId(p), p]))
const arrow = icon('ArrowRight', 17)
const back = icon('ArrowLeft', 15)
const option = (url: string, title: string) =>
  `<a href="${url}"><span translate="no">${esc(title)}</span>${arrow}</a>`
const link = (id: string, title: string) => option(readingUrl(id), title)
const choicesFor = (a: Article) =>
  branchChoices(
    a,
    origins.get(a.id)?.shelf === 'question' ? findNote(a.id.slice(9)) : undefined,
    notes,
  )

// Use the label on the edge the reader selected, which can be more specific
// than the title of the destination. The source of both is the active edition.
function challengeLabel(from: Article, id: string) {
  if (from.challenges && Object.hasOwn(from.challenges, id)) return from.challenges[id]
  if (origins.get(from.id)?.shelf === 'question') {
    return findNote(from.id.slice(9))?.next.find(([key]) => 'question-' + key === id)?.[1]
  }
}

function routeThrough(ids: string[], current: Article) {
  const ancestors = ids
    .slice(0, -1)
    .map(articleById)
    .filter((a): a is Article => !!a)
  const previous = ancestors.at(-1)
  const label = previous && challengeLabel(previous, current.id)
  const history =
    ancestors.length < 2
      ? ''
      : `<details class="debate-history" data-no-definitions>
    <summary><span>Your path</span> · ${ancestors.length} ${icon('ChevronDown', 14)}</summary>
    <ol>${ancestors.map((a) => `<li><a href="${readingUrl(a.id)}" translate="no">${esc(a.title)}</a></li>`).join('')}</ol>
  </details>`
  const objection =
    label && label !== current.title
      ? `<div class="selected-objection" data-no-definitions>
    <span>Selected objection</span><em translate="no">${esc(label)}</em></div>`
      : ''
  return { history, objection, previous }
}

// Search, a direct URL, and a branch of the debate all end in the same
// reading. Only the return link and the next step depend on how we got here.
export function follow(a: Article) {
  const ids = debateTrail(location.hash)
  const root = ids[0]
  const path = pathFor(root)
  const isStep = root === a.id
  const i = path?.steps.indexOf(root) ?? -1
  const next = path?.steps[i + 1]
  const end = root === conclusion
  const { history, objection, previous } = routeThrough(ids, a)
  const term = termFor(a.id)
  const origin = origins.get(a.id)
  const companion = companionIds.has(a.id)
  const key = a.id.slice(a.id.indexOf('-') + 1)
  const book = bookBySlug.get(a.id)
  const work = companion && a.id.startsWith('work-') && editions.get(key)
  const question = origin?.shelf === 'question' ? findNote(key) : undefined
  const step = path
    ? `<span>Premise</span> ${i + 1} / ${path.steps.length}`
    : '<span>Conclusions</span>'
  const trail = root
    ? `<a href="${path?.href ?? '#debate'}">${back} ${path?.title ?? 'All paths'}</a>${isStep ? '' : `<span aria-hidden="true">/</span><a href="${readingUrl(root)}">${step}</a>`}`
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
  const revisits = new Map<string, string>()
  function add(id: string, text?: string) {
    const target = articleById(id)
    if (!target || id === a.id) return
    // A cross-reference can lead back to an earlier disagreement. Keep that
    // option, but distinguish revisiting it from exploring a new question.
    const choices = ids.includes(id) ? revisits : forks
    if (!choices.has(id)) choices.set(id, text ?? target.title)
  }
  for (const [id, label] of choicesFor(a)) add(id, label)
  const explicit = !!a.challenges && forks.size + revisits.size > 0
  // A relay revision may refer to a target that has yet to arrive.
  if (a.challenges && !explicit && !question)
    for (const [id, label] of choicesFor({ ...a, challenges: undefined })) add(id, label)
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
  const alternative =
    root && !options.length
      ? alternativeBranch(ids, location.hash, articleById, choicesFor)
      : undefined
  const otherBranch = alternative
    ? `<a class="branch-parent" href="${readingUrl(alternative.source.id)}" translate="no">${esc(alternative.source.title)}</a>`
    : ''
  if (alternative)
    for (const { url, label } of alternative.options) options.push(option(url, label))
  const earlier = !revisits.size
    ? ''
    : `<details class="revisit" ${options.length ? '' : 'open'}>
    <summary>Revisit an earlier question</summary>
    ${Array.from(revisits, ([id, title]) => link(id, title)).join('')}
  </details>`
  const shown = explicit ? options.length : 4
  const more =
    options.length > shown
      ? `<details><summary data-cs="Další otázky">More questions</summary>${options.slice(shown).join('')}</details>`
      : ''
  const advance = next ? readingUrl(next) : path ? afterPath(path) : '#debate'
  const nextLabel = next ? 'Next premise' : (path?.nextLabel ?? 'All paths')
  const backLabel =
    previous?.id !== root
      ? 'Back one step'
      : end
        ? 'Back to the conclusion'
        : 'Return to this premise'
  const action = !root
    ? ''
    : `<div class="next-step">
    ${previous ? `<a class="return-step" href="${readingUrl(previous.id)}">${back} ${backLabel}</a>` : ''}
    <a class="advance" href="${advance}">${nextLabel} ${arrow}</a>
  </div>`
  const choiceTitle = alternative
    ? 'Other branches of an earlier question'
    : isStep
      ? 'Which point do you dispute?'
      : root && (question || explicit)
        ? 'Which question would you like to explore?'
        : 'Follow the argument'
  const branch =
    options.length || root
      ? `<section id="follow" class="fork" data-no-definitions>
    ${options.length || earlier ? `<h2>${choiceTitle}</h2>${otherBranch}<div class="fork-options">${options.slice(0, shown).join('')}${more}${earlier}</div>` : ''}
    ${root ? `<button class="other-objection" type="button" aria-haspopup="dialog">${icon('Search', 15)} Find a different objection</button>` : ''}
    ${action}</section>`
      : ''
  // Preserve the author's order. A related text always opens in this reader.
  const related = a.related
    .map((id) => articleById(id) ?? catalog.find((e) => e.id === id))
    .filter((e) => e && !ids.includes(e.id) && e.id !== a.id && !forks.has(e.id))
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
  return { trail, byline, choiceTitle, branch, related, detail, proof, root, history, objection }
}
