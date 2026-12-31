import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { renderBookReport } from '../scripts/book-report.mjs'
import { assessments, bookById, bookRows } from '../src/brain/bookData.ts'
import { builtinNotes, evidence } from '../src/brain/data.ts'
import { isFaq, rothbardSections, urzaSections } from '../src/brain/sections.ts'

// Printed starts are independent of the catalog being checked. Some FAQ entries
// span two pages and overlap the next entry, so a contiguous sequence is wrong.
const starts = [
  11, 17, 23, 28, 34, 36, 42, 48, 53, 57, 63, 69, 75, 81, 87, 93, 99, 105, 111, 117, 123, 129, 135,
  141, 145, 151, 157, 163, 168, 173, 179, 185, 189, 195, 196, 197, 198, 199, 200, 202, 203, 204,
  205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 226, 229,
]
const expected = [
  ...starts.map((p) => 'U' + p),
  'RPref',
  'RIntro',
  ...Array.from({ length: 282 }, (_, i) => 'R' + (i + 1)),
]

test('all 342 source units have exactly one assessment, in book order after joining', () => {
  assert.equal(assessments.length, 342)
  assert.deepEqual(new Set(assessments.map(([id]) => id)), new Set(expected))
  assert.deepEqual(
    bookRows.map((row) => row.id),
    expected,
  )
  assert.equal(bookById.size, expected.length)
  for (const [id, previous, question, argument, examination] of assessments) {
    const row = bookById.get(id)
    assert.deepEqual(
      [row.previous, row.question, row.argument, row.examination],
      [previous, question, argument, examination],
      id,
    )
  }
})

test('the 58 Czech sections preserve original titles, printed page numbers and 23 FAQ entries', () => {
  assert.equal(urzaSections.length, starts.length)
  const faqStarts = starts.filter((page) => page >= 195 && page <= 218)
  assert.equal(faqStarts.length, 23)
  assert.deepEqual(
    bookRows.filter((row) => isFaq(row.id)).map((row) => row.id),
    faqStarts.map((page) => 'U' + page),
  )
  for (const [index, section] of urzaSections.entries()) {
    const row = bookById.get(section.id)
    assert.ok(row.original.trim() && row.title.trim(), row.id)
    assert.equal(row.original, section.original)
    const match = /^(?:p\. (\d+)|pp\. (\d+)–(\d+))$/.exec(row.locator)
    assert.ok(match, row.id)
    assert.equal(Number(match[1] ?? match[2]), starts[index])
    const end = Number(match[1] ?? match[3])
    assert.ok(end >= starts[index] && end <= (starts[index + 1] ?? 232), row.id)
  }
  assert.equal(bookById.get('U75').question, 'fire-service')
})

test('the anthology distinguishes its editors and retains page references for every topic', () => {
  assert.equal(rothbardSections.length, 284)
  assert.equal(bookById.get('RPref').original, 'David Gordon')
  assert.equal(bookById.get('RIntro').original, 'Edward W. Fuller')
  const entries = rothbardSections.slice(2)
  assert.equal(new Set(entries.map(({ title }) => title)).size, 282)
  for (const [index, section] of entries.entries()) {
    const row = bookById.get(section.id)
    assert.equal(row.locator, 'Entry ' + (index + 1))
    assert.ok(row.title.trim() && row.references && Object.keys(row.references).length, section.id)
    assert.deepEqual(row.references, section.references)
    for (const [work, pages] of Object.entries(row.references)) {
      assert.ok(work.trim() && Array.isArray(pages) && pages.length, row.id)
      for (const page of pages) {
        // The anthology includes roman numerals, ranges, note numbers and parallel editions.
        assert.match(page, /^(?:\d+|[ivxlcdm]+)(?:$|[–,;n\s-])/, row.id + ' ' + work + ' ' + page)
      }
    }
  }
})

test('editorial judgments, arguments, examinations and question routes resolve for every unit', () => {
  const ids = new Set(builtinNotes.map((n) => n.id))
  const argumentsSeen = new Set()
  const examinationsSeen = new Set()
  for (const row of bookRows) {
    assert.ok(['E', 'P', 'N'].includes(row.previous), row.id)
    assert.ok(ids.has(row.question), row.id + ' links to unknown question ' + row.question)
    assert.ok(row.argument.trim() && row.examination.trim(), row.id)
    assert.notEqual(row.argument, row.examination, row.id)
    assert.ok(!argumentsSeen.has(row.argument), 'Repeated argument at ' + row.id)
    assert.ok(!examinationsSeen.has(row.examination), 'Repeated examination at ' + row.id)
    argumentsSeen.add(row.argument)
    examinationsSeen.add(row.examination)
  }
})

test('the Markdown report is fresh and indexes every section in both directions', () => {
  const report = readFileSync(new URL('../docs/BOOKS.md', import.meta.url), 'utf8')
  assert.ok(
    report === renderBookReport(),
    'Run node scripts/book-report.mjs to update docs/BOOKS.md',
  )
  const anchors = [...report.matchAll(/^<a id="([a-z0-9]+)"><\/a>$/gm)].map((m) => m[1])
  assert.deepEqual(
    anchors,
    expected.map((id) => id.toLowerCase()),
  )
  const blocks = report.split(/^<a id="[a-z0-9]+"><\/a>$/m).slice(1)
  const index = new Map(
    [...report.matchAll(/^\| `#note\/([a-z0-9-]+)` \| (.*)$/gm)].map(([, id, links]) => [
      id,
      links,
    ]),
  )
  for (const [i, row] of bookRows.entries()) {
    const { id, question } = row
    const block = blocks[i].replace(/\\(.)/g, '$1')
    assert.ok(block.includes('`#books/' + id + '` · `#note/' + question + '`'), id)
    assert.ok(index.get(question)?.includes('[' + id + '](#' + id.toLowerCase() + ')'), id)
    for (const text of [row.title, row.locator, row.original, row.argument, row.examination]) {
      assert.ok(block.includes(text), 'Missing text for ' + id + ' — ' + text)
    }
    for (const [work, pages] of Object.entries(row.references ?? {})) {
      const citation = '- *' + work + '* · ' + [...new Set(pages)].join(', ')
      assert.ok(block.includes(citation), 'Missing citation for ' + id + ' ' + work)
    }
  }
})

test('every bundled question leads to the evidence archive, including all book discussions', () => {
  const subjects = new Set(evidence.flatMap((record) => record.notes))
  for (const note of builtinNotes) assert.ok(subjects.has(note.id), note.id)
})
