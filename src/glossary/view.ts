import './live'
import { readingUrl } from '../library/path'
import { $, esc, icon } from '../shared/ui'
import { normalize } from '../shared/normalize'
import { articleById, articles, cover } from '../library/catalog'
import { topics, type Article } from '../library/types'
import { findNote } from '../brain/data'
import { definitions, findTerms, termUrl } from './index'
import { names } from './match'
import type { Definition } from './types'
import './view.css'

const language = () => (document.documentElement.lang === 'cs' ? 'cs' : 'en')
const arrow = icon('ArrowRight', 16)
let query = '',
  topic = ''

export function definitionEntries() {
  const lang = language()
  return definitions.map((d) => ({
    title: d[lang][0],
    url: termUrl(d.id),
    kind: 'Definition',
    tags: [...names(d), 'definition definice slovník glossary'].join(' '),
    body: d.en[1] + ' ' + d.cs[1],
  }))
}

function entry(d: Definition) {
  return `<a class="term-item" href="${termUrl(d.id)}" translate="no"><span>${esc(d[language()][0])}</span>${arrow}</a>`
}

function directory() {
  const lang = language()
  $('#main').innerHTML = `<div class="wrap dictionary">
   <div class="dictionary-title"><div><a href="#library" class="up-link">${icon('ArrowLeft', 15)} All texts</a>
    <h1>Definitions</h1></div><div class="term-seal" aria-hidden="true">${cover('praxeology')}</div></div>
   <div class="term-controls">
    <label>${icon('Search', 19)}<input type="search" id="query" placeholder="Find a term in English or Czech…" aria-label="Find a term" autocomplete="off"><kbd>/</kbd></label>
    <select aria-label="Subject" id="term-subject"><option value="">All subjects</option>${topics.map((t) => `<option value="${t}">${t}</option>`).join('')}</select>
   </div>
   <div class="term-index"><nav id="alphabet" aria-label="Alphabet"></nav><span id="term-count" role="status" translate="no"></span></div>
   <div id="term-list"></div>
  </div>`
  const input = $('#query') as HTMLInputElement
  const picker = $('#term-subject') as HTMLSelectElement
  picker.value = topic
  input.value = query
  const order = new Intl.Collator(lang)
  const sorted = definitions
    .map((d) => ({
      d,
      title: normalize(names(d).join(' ')),
      text: normalize(d.en[1] + ' ' + d.cs[1]),
    }))
    .sort((a, b) => order.compare(a.d[lang][0], b.d[lang][0]))
  function refresh() {
    const words = normalize(query).split(' ').filter(Boolean)
    const groups = new Map<string, Definition[]>()
    let count = 0
    const scope = sorted.filter(({ d }) => !topic || d.topic === topic)
    const matches = scope.filter(({ title }) => words.every((w) => title.includes(w)))
    const rows = matches.length
      ? matches
      : scope.filter(({ text }) => words.every((w) => text.includes(w)))
    for (const { d } of rows) {
      const letter = d[lang][0][0].toLocaleUpperCase(lang)
      if (!groups.has(letter)) groups.set(letter, [])
      groups.get(letter)!.push(d)
      count++
    }
    $('#term-count').textContent = count + ' / ' + definitions.length
    $('#alphabet').innerHTML = [...groups.keys()]
      .map((k, i) => `<button data-index="${i}" translate="no">${esc(k)}</button>`)
      .join('')
    $('#term-list').innerHTML =
      [...groups]
        .map(
          ([k, terms], i) =>
            `<section id="initial-${i}"><h2 translate="no">${esc(k)}</h2><div>${terms.map(entry).join('')}</div></section>`,
        )
        .join('') ||
      '<div class="empty"><p>No matching terms.</p><button id="term-reset">Clear filters</button></div>'
    const reset = document.getElementById('term-reset')
    if (reset)
      reset.onclick = () => {
        topic = query = picker.value = input.value = ''
        refresh()
        input.focus()
      }
  }
  $('#alphabet').onclick = (e) => {
    const button = (e.target as Element).closest('button')
    if (!button) return
    const row = $('#initial-' + button.dataset.index)
    row.scrollIntoView({ block: 'start' })
    row.querySelector('a')?.focus({ preventScroll: true })
  }
  input.oninput = () => {
    query = input.value
    refresh()
  }
  input.onkeydown = (e) => {
    if (e.key === 'Enter') document.querySelector<HTMLAnchorElement>('#term-list a')?.click()
  }
  picker.onchange = () => {
    topic = picker.value
    refresh()
  }
  refresh()
}

// Quote real uses of the concept from the current library. Only editorial
// readings are searched here, so one study cannot supply several copies.
function examples(d: Definition) {
  const found: { a: Article; passage: string; section: number }[] = []
  const note = findNote(d.note)!
  const priority = note.readings.map(articleById).filter((a): a is Article => !!a)
  for (const a of new Set([...priority, ...articles])) {
    const parts = [a.answer, ...a.sections.flatMap((s) => s.paragraphs)]
    const p = parts.find((p) => p.length <= 540 && findTerms(p).some((h) => h.term === d))
    if (p) {
      found.push({ a, passage: p, section: a.sections.findIndex((s) => s.paragraphs.includes(p)) })
      if (found.length === 3) break
    }
  }
  return found
}
export function definitionExtras(d: Definition) {
  const lang = language()
  const related = new Set([
    ...findTerms(d[lang][1]).map((h) => h.term),
    ...definitions.filter((other) => other.note === d.note),
  ])
  related.delete(d)
  const uses = examples(d)
  const passages = uses
    .map(({ a, passage, section }) => {
      const locationLink = readingUrl(a.id)
      const href =
        section >= 0 && !locationLink.includes('/from-')
          ? locationLink + '/part-' + section
          : locationLink
      return `<section><a href="${href}"><span>${esc(a.title)}</span>${arrow}</a><p>${esc(passage.replace(/\s*\[[\d, ]+\]/g, ''))}</p></section>`
    })
    .join('')
  return `${uses.length ? '<section class="term-uses"><h2>In the articles</h2>' + passages + '</section>' : ''}
    ${related.size ? '<section class="next"><h2>Related definitions</h2>' + [...related].slice(0, 4).map(entry).join('') + '</section>' : ''}`
}

export function showDefinitions() {
  directory()
}
window.addEventListener('praxeum-language', () => {
  if (!document.querySelector('.dictionary')) return
  showDefinitions()
})

window.addEventListener('praxeum-definitions', () => {
  if (!document.querySelector('.dictionary')) return
  const input = document.activeElement?.id === 'query'
  showDefinitions()
  if (input) document.getElementById('query')?.focus({ preventScroll: true })
})
