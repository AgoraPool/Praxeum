import '../glossary/live'
import { definitionArticle, termFor } from '../glossary/reading'
import { counterpart, editions } from '../collection'
import {
  catalog,
  editionLanguage,
  prepareEditions,
  readingEntries,
  refreshCatalog,
} from '../library/catalog'
import { repositoryMaps } from '../library/repository'
import { paths } from '../library/path'
import { publications } from '../nostr/platform'
import { translateCzech } from '../translation/czech'
import { bookBySlug } from './bookData'
import { claimById, claimKeywords } from './claimData'
import { notes } from './data'
import { prepare, searchableText, type SearchRow } from './ranking'

// A small set of starting points for an empty query. Typing searches the
// complete collection, independently of where the editor keeps the source.
const starters = [
  'ancap',
  'question-roads',
  'calculation',
  'ip',
  'question-taxation',
  'question-exploitation',
]

export async function entries() {
  await prepareEditions()
  refreshCatalog()
  const cs = editionLanguage() === 'cs'
  const other = cs ? 'en' : 'cs'
  const live = publications(other)
  const readings: SearchRow[] = [
    prepare({
      url: '#debate',
      title: cs ? 'Začít debatu' : 'Start the debate',
      description: cs ? 'V čem se neshodneme?' : 'Where do we disagree?',
      tags: 'debate guided debate disagreement premises start debate základní předpoklady začít debatu debata nesouhlas',
    }),
    ...paths.map((p) =>
      prepare({
        url: p.href,
        title: cs ? (translateCzech(p.title) ?? p.title) : p.title,
        otherTitle: cs ? p.title : translateCzech(p.title),
        description: cs ? (translateCzech(p.question) ?? p.question) : p.question,
        tags: 'debate path premises debata cesta východiska',
      }),
    ),
  ]

  let lastYield = performance.now()
  for (const article of readingEntries()) {
    // Let keystrokes and paints through on a cold search, including slower phones.
    if (performance.now() - lastYield > 14) {
      await new Promise((resolve) => setTimeout(resolve, 0))
      lastYield = performance.now()
    }
    const { id, title, answer, sources, topic, tags, brain } = article
    const term = termFor(id)
    const alternate = term
      ? definitionArticle(term, other)
      : (live.get(id)?.article ?? repositoryMaps[other].get(id))
    const book = bookBySlug.get(id)
    const claim = id.startsWith('claim-') ? claimById.get(id.slice(6)) : undefined
    const work = id.startsWith('work-') ? editions.get(id.slice(5)) : undefined
    const primary = /^(work|reference|evidence)-/.test(id) ? sources[0] : undefined
    const credit = book
      ? (book.id.startsWith('U') ? 'Urza' : 'Rothbard') + ' · ' + book.locator
      : primary
        ? primary.author + ' · ' + primary.year
        : ''
    readings.push(
      prepare({
        url: '#read/' + id,
        title,
        otherTitle: alternate?.title,
        spellings: term ? tags : undefined,
        description: credit ? credit + ' · ' + answer : answer,
        tags: [
          topic,
          ...(term ? [] : tags),
          ...(term ? [] : (alternate?.tags ?? [])),
          credit,
          book?.original,
          work && counterpart(work)?.title,
          work?.alternate?.title,
          work?.publisher,
          claim && claimKeywords(claim),
          brain?.title,
          alternate?.brain?.title,
        ].join(' '),
        text:
          searchableText(article) +
          (alternate && alternate !== article ? ' ' + searchableText(alternate) : ''),
        priority: id.startsWith('question-')
          ? 5
          : /^(book|reference|work|study|example|evidence)-/.test(id)
            ? 0
            : 4,
      }),
    )
  }
  for (const entry of catalog) {
    if (entry.kind !== 'Simulator') continue
    const translated = translateCzech(entry.title) ?? entry.title
    const summary = cs ? (translateCzech(entry.summary) ?? entry.summary) : entry.summary
    readings.push(
      prepare({
        url: '#simulator/' + entry.id,
        title: cs ? translated : entry.title,
        otherTitle: cs ? entry.title : translated,
        description: (cs ? 'Interaktivní model' : 'Interactive model') + ' · ' + summary,
        tags: [
          'simulator simulátor model Lean',
          ...entry.tags,
          entry.summary,
          translateCzech(entry.summary),
        ].join(' '),
      }),
    )
  }

  // Map navigation only offers questions with an actual graph node. This
  // includes questions attached to new Markdown articles or signed revisions.
  const byId = new Map(readings.map((row) => [row.url, row]))
  const map = notes.map((n) => {
    const row = byId.get('#read/' + (n.article ?? 'question-' + n.id))
    return prepare({
      url: '#map/' + n.id,
      title: n.title,
      description: n.claim.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1'),
      tags: [...n.tags, row?.name, row?.key].join(' '),
      text: row?.text,
    })
  })
  const suggestions = [readings[0]]
  for (const id of starters) {
    const row = byId.get('#read/' + id)
    if (row) suggestions.push(row)
  }
  return { readings, map, suggestions }
}
