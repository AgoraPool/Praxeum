import { workEntries } from '../collection/search'
import { questions } from '../translation/questions'
import { shortAnswers } from '../translation/short'
import { studySearch } from '../studies/view'
import { $, esc, icon } from '../shared/ui'
import { critiqueById, notes, evidence, noteFields } from './data'
import { articles, catalog, entryUrl, normalize, tokens } from '../library/catalog'
import { bookRows, bookName } from './bookData'
import { debates } from './debates'
import { modal, dialog } from '../proofs/reference'

function entries() {
  return [
    {
      title: 'Common critiques',
      url: '#critiques',
      kind: 'Index',
      tags: 'FAQ criticism critiques common objections counterarguments',
      body: 'Browse objections and replies',
    },
    {
      title: 'Book index',
      url: '#books',
      kind: 'Index',
      tags: 'book books index urza rothbard anthology anarchokapitalismus faq',
      body: 'Search both books',
    },
    {
      title: 'Argument studies',
      url: '#studies',
      kind: 'Index',
      tags: 'research advanced studies proofs academic',
      body: 'Read the detailed case and the critique',
    },
    {
      title: 'Books & sources',
      url: '#collection',
      kind: 'Index',
      tags: 'Czech English bilingual library knihovna česky knihy prameny',
      body: 'Browse the collection',
    },
    ...notes.map((n) => ({
      title: n.title,
      url: '#note/' + n.id,
      kind: 'Note',
      tags: [n.id, questions[n.id], ...n.tags, n.topic, critiqueById.get(n.id)?.prompt].join(' '),
      body: [...noteFields(n), shortAnswers[n.id]].join(' '),
    })),
    ...debates.map((d) => ({
      title: d.title,
      url: '#debate/' + d.id,
      kind: 'Debate',
      tags: ['guided debates', d.id, d.level, ...d.cases.map((c) => c.label)].join(' '),
      body: d.summary,
    })),
    ...catalog.map((c) => ({
      title: c.title,
      url: entryUrl(c),
      kind: c.kind,
      tags: c.tags.join(' '),
      body: [
        c.summary,
        ...(articles.find((a) => a.id === c.id)?.sources.map((s) => s.title + ' ' + s.author) ??
          []),
      ].join(' '),
    })),
    ...evidence.map((r) => ({
      title: r.title,
      url: '#archive/' + r.id,
      kind: r.kind,
      tags: [r.author, r.year, r.kind, ...r.notes].join(' '),
      body: r.finding,
    })),
    ...workEntries,
    ...studySearch,
    ...bookRows.map((r) => ({
      title: r.title + ' · ' + (r.id.startsWith('R') ? 'Rothbard' : 'Urza'),
      url: '#books/' + r.id,
      kind: 'Book',
      tags: [r.original, bookName(r.id), r.locator].join(' '),
      body: r.argument + ' ' + r.examination,
    })),
  ].map((e) => ({
    ...e,
    name: normalize(e.title),
    key: normalize(e.tags),
    copy: normalize(e.body),
  }))
}
function distanceOne(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  if (a.length === b.length)
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
    )
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i)
}
function matches(s: string, map: boolean, index: ReturnType<typeof entries>) {
  const words = tokens(s)
  const term = normalize(s)
  return index
    .filter((e) => !map || e.kind === 'Note')
    .map((e) => {
      const points = words.map((w) => {
        const has = (field: string) =>
          w.length < 3 ? (' ' + field + ' ').includes(' ' + w + ' ') : field.includes(w)
        if (has(e.name)) return 12
        if (has(e.key)) return 9
        if ((e.name + ' ' + e.key).split(' ').some((k) => distanceOne(w, k))) return 6
        return has(e.copy) ? 3 : 0
      })
      let score = points.reduce<number>((a, b) => a + b, 0)
      if (term && e.name.includes(term)) score += 10
      if (term && e.key.split(' ').includes(term)) score += 6
      if (!words.length) score = 1
      else if (points.filter(Boolean).length < words.length / 2) score = 0
      return { e, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
}
export function openSearch(map = false, initial = '') {
  modal(
    'lookup',
    map ? 'Find a question' : 'Search Praxeum',
    `
    <label class="lookup-box">${icon('Search', 19)}<input type="search" placeholder="${map ? 'Find a question…' : 'Search notes, simulations, papers, and evidence…'}" aria-label="Search" id="lookup" autocomplete="off"></label>
    <div class="lookup-items"></div>`,
  )
  const input = $('#lookup') as HTMLInputElement
  const items = $('.lookup-items')
  const searchIndex = entries()
  let index = 0
  function select(indexNew: number) {
    const choices = items.querySelectorAll('a')
    if (!choices.length) return
    index = (indexNew + choices.length) % choices.length
    choices.forEach((a, i) => a.classList.toggle('picked', i === index))
    choices[index].scrollIntoView({ block: 'nearest' })
  }
  function draw() {
    items.innerHTML =
      matches(input.value, map, searchIndex)
        .map(
          ({ e }) =>
            `<a href="${map ? e.url.replace('#note/', '#map/') : e.url}"><small>${e.kind}</small>${esc(e.title)}${icon('ArrowUpRight', 15)}</a>`,
        )
        .join('') || '<p>No matches. Try a topic like “markets” or “courts”.</p>'
    select(0)
  }
  items.onclick = (e) => {
    if ((e.target as Element).closest('a')) dialog.close()
  }
  input.value = initial
  input.oninput = draw
  input.onkeydown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      select(index + (e.key === 'ArrowDown' ? 1 : -1))
    } else if (e.key === 'Enter') {
      items.querySelectorAll('a')[index]?.click()
    }
  }
  draw()
  input.focus()
}
