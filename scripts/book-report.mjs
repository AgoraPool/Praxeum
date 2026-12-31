import { writeFileSync } from 'node:fs'
import { bookRows } from '../src/brain/bookData.ts'
import { isFaq } from '../src/brain/sections.ts'

const status = { E: 'Covered', P: 'Partial', N: 'New' }
const anchor = (id) => id.toLowerCase()
const link = (row) => `[${row.id}](#${anchor(row.id)})`
const route = (id) => '`#note/' + id + '`'

// Keep citations such as 623[1] literal and avoid interpreting editorial text as Markdown.
function literal(text) {
  return text.replace(/[\\*`_\[\]<>|]/g, '\\$&')
}

function coverage(name, rows) {
  const count = (value) => rows.filter((row) => row.previous === value).length
  return `| ${name} | ${rows.length} | ${count('E')} | ${count('P')} | ${count('N')} |`
}

function section(row) {
  const { id, title, original, locator, previous, question, argument, examination } = row
  const lines = [
    `<a id="${anchor(id)}"></a>`,
    '',
    `#### ${id} · ${literal(title)}`,
    '',
    [
      original && `*${literal(original)}*`,
      locator !== title && locator,
      `**${status[previous]}**`,
      '`#books/' + id + '`',
      route(question),
    ]
      .filter(Boolean)
      .join(' · '),
    '',
    `**Argument**  ${literal(argument)}`,
    '',
    `**Examination**  ${literal(examination)}`,
    '',
  ]
  if (row.references) {
    for (const [work, pages] of Object.entries(row.references)) {
      lines.push(`- *${literal(work)}* · ${[...new Set(pages)].map(literal).join(', ')}`)
    }
    lines.push('')
  }
  return lines
}

export function renderBookReport() {
  const urza = bookRows.filter((row) => row.id.startsWith('U'))
  const rothbard = bookRows.filter((row) => row.id.startsWith('R'))
  const faq = urza.filter((row) => isFaq(row.id))
  const main = urza.slice(0, urza.indexOf(faq[0]))
  const closing = urza.slice(urza.indexOf(faq.at(-1)) + 1)
  const editors = rothbard.filter((row) => !row.references)
  const entries = rothbard.filter((row) => row.references)
  const alphabet = Object.groupBy(entries, (row) => row.title[0].toUpperCase())
  const byQuestion = Object.groupBy(bookRows, (row) => row.question)

  const lines = [
    '# Book coverage and critical readings',
    '',
    'The index examines ' +
      bookRows.length +
      ' sections from two books and connects them to ' +
      Object.keys(byQuestion).length +
      ' distinct Brain questions. Start with a section or use the [question index](#question-index) to compare passages across books.',
    '',
    'Each entry summarizes an argument in English, then gives a counterexample, a qualification or a test. These are editorial readings. The source references locate the author’s position. Criticisms and invented examples belong to the guide.',
    '',
    'In the running app, append a route such as `#books/U75` to the page address to open the book entry. Use `#note/fire-service` to follow the related question into the discussion and evidence. The section links within this report work offline.',
    '',
    '## What changed since version 6?',
    '',
    'The labels compare the earlier Brain with the subject of each section. **Covered** means a substantial discussion was already available. **Partial** means the earlier material addressed only part of the argument. **New** means the audit found no substantive prior treatment. These judgments concern coverage. They do not grade the argument’s truth or the strength of the evidence.',
    '',
    '| Source | Sections | Covered | Partial | New |',
    '| --- | ---: | ---: | ---: | ---: |',
    coverage('[Urza, main text](#main-text)', main),
    coverage('[Urza, questions and objections](#questions-and-objections)', faq),
    coverage('[Urza, closing texts](#closing-texts)', closing),
    coverage('[Gordon and Fuller](#editorial-texts)', editors),
    coverage('[Rothbard, alphabetical entries](#alphabetical-entries)', entries),
    coverage('**Total**', bookRows),
    '',
    'A section may contain several claims. The unit counted here is one named topic, including each objection in Urza’s question section, each alphabetical entry in the anthology and the two editorial texts. Multiple topics can lead to the same Brain question. The audit makes no claim to evaluate every sentence or independently verify every historical assertion.',
    '',
    '## Urza',
    '',
    '[Anarchokapitalismus](https://kniha.urza.cz/), first Czech edition, 2018, ISBN 978-80-270-1648-8. Each U number gives the first printed page. The English headings describe the topic. Czech headings let a reader find the original. Two topics can share a page, and the PDF viewer’s page number can differ from the printed number.',
    '',
    '### Main text',
    '',
    ...main.flatMap(section),
    '### Questions and objections',
    '',
    ...faq.flatMap(section),
    '### Closing texts',
    '',
    ...closing.flatMap(section),
    '## Rothbard A to Z',
    '',
    '[Rothbard A to Z](https://mises.org/library/book/rothbard-z), compiled by Edward W. Fuller and edited by David Gordon, Mises Institute, 2018, ISBN 978-1-61016-702-4. The web listing is dated 2019. The preface and introduction belong to their named authors.',
    '',
    'R numbers follow the anthology’s entry order. The lists below each examination give source works and page references as cited in the anthology. A range may use shortened end digits and an n marks a note. Identical locators under one work are shown once per entry. Page numbers refer to the editions cited there and can change in other editions.',
    '',
    '### Editorial texts',
    '',
    ...editors.flatMap(section),
    '### Alphabetical entries',
    '',
    Object.keys(alphabet)
      .map((letter) => `[${letter}](#entries-${letter.toLowerCase()})`)
      .join(' · '),
    '',
  ]
  for (const [letter, rows] of Object.entries(alphabet)) {
    lines.push(`### Entries ${letter}`, '', ...rows.flatMap(section))
  }
  lines.push(
    '## Question index',
    '',
    'The first column gives the route in the running app. Each section link opens its examination above.',
    '',
    '| Brain question | Urza | Rothbard A to Z |',
    '| --- | --- | --- |',
  )
  for (const id of Object.keys(byQuestion).sort()) {
    const list = (prefix) =>
      byQuestion[id]
        .filter((row) => row.id.startsWith(prefix))
        .map(link)
        .join(', ') || '—'
    lines.push(`| ${route(id)} | ${list('U')} | ${list('R')} |`)
  }
  lines.push(
    '',
    '## Rebuild this report',
    '',
    'The [section catalog](../src/brain/sections.ts) and [anthology references](../src/brain/anthology.json) supply the locators. The [book index](../src/brain/bookData.ts) joins them to the editorial assessments. Run `node scripts/book-report.mjs` with Node.js 24 and then `node --test tests/books.test.mjs` to check completeness, links and report freshness.',
    '',
  )
  return lines.join('\n')
}

if (import.meta.main) {
  writeFileSync(new URL('../docs/BOOKS.md', import.meta.url), renderBookReport())
}
