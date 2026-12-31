import { examples } from '../src/studies/examples.ts'
import { readFileSync, writeFileSync } from 'node:fs'
import { bookById, bookName } from '../src/brain/bookData.ts'
import { evidence } from '../src/brain/data.ts'
import { studies, sources } from '../src/studies/index.ts'

const archived = new Map(evidence.map((entry) => [entry.id, entry]))
const reading = (id) => '#study-' + id.toLowerCase()
const citation = (key) => '#source-' + key
const app = (route) => 'http://localhost:3000/#' + route
const marker = (id) => '<a id="' + id + '"></a>'

// Keep editorial text literal inside paragraphs, table cells and link labels.
const literal = (text) => text.replace(/[\\*`_\[\]<>|~]/g, '\\$&')

function reference(key) {
  if (Object.hasOwn(sources, key)) {
    const [author, title, year, url, locator, kind, finding, limit] = sources[key]
    return { author, title, year, url, locator, kind, finding, limit }
  }
  if (!archived.has(key)) throw new Error('Unresolved study reference ' + key)
  return archived.get(key)
}

// Assign numbers in order of first appearance. Each record links back to every study using it.
function citedWorks() {
  const works = new Map()
  for (const [id, , , , , , keys] of studies) {
    for (const key of keys) {
      if (!works.has(key)) {
        works.set(key, { ...reference(key), number: works.size + 1, sections: [] })
      }
      works.get(key).sections.push(id)
    }
  }
  return works
}

function proofLinks() {
  const lines = new Map()
  return (theorem) => {
    const [file, name] = theorem.split('.')
    const path = '../Economics/' + file + '.lean'
    if (!lines.has(file)) {
      lines.set(file, readFileSync(new URL(path, import.meta.url), 'utf8').split('\n'))
    }
    const line = lines.get(file).findIndex((s) => /^theorem (\w+)\b/.exec(s)?.[1] === name)
    if (line < 0) throw new Error('Missing Lean declaration ' + theorem)
    return '[`' + theorem + '`](' + path + '#L' + (line + 1) + ')'
  }
}

function contents(prefix) {
  const subset = studies.filter(([id]) => id.startsWith(prefix))
  return [
    marker('contents-' + prefix.toLowerCase()),
    '',
    '### ' + bookName(prefix),
    '',
    '| Section | Question |',
    '| --- | --- |',
    ...subset.map(([id, title]) => {
      const row = bookById.get(id)
      return (
        '| ' +
        id +
        ' · ' +
        literal(row.title) +
        ' | [' +
        literal(title) +
        '](' +
        reading(id) +
        ') |'
      )
    }),
    '',
  ]
}

function essay(study, works, proofLink) {
  const [id, title, reasoning, challenge, reply, test, keys, proof] = study
  const row = bookById.get(id)
  const original = row.original ? ' · ' + literal(row.original) : ''
  const refs = keys.map((key) => '[' + works.get(key).number + '](' + citation(key) + ')')
  const locations = Object.entries(row.references ?? {}).map(
    ([work, pages]) => '- *' + literal(work) + '* · ' + [...new Set(pages)].map(literal).join(', '),
  )
  const heading = row.previous === 'P' ? 'Previously partial' : 'Previously missing'
  return [
    marker(reading(id).slice(1)),
    '',
    '### ' + id + ' · ' + literal(title),
    '',
    '**' + literal(row.title) + '**' + original + ' · ' + literal(row.locator) + ' · ' + heading,
    '',
    '[Book entry](BOOKS.md#' +
      id.toLowerCase() +
      ') · [Open study](' +
      app('studies/' + id) +
      ') · [Open book section](' +
      app('books/' + id) +
      ')',
    '',
    literal(reasoning),
    '',
    '**Challenge**  ' + literal(challenge),
    '',
    '**Reply**  ' + literal(reply),
    '',
    '**Test or limit**  ' + literal(test),
    '',
    ...(proof ? ['**Worked example**  ' + literal(examples[proof]), ''] : []),
    ...(locations.length ? ['**Works cited in the anthology entry**', '', ...locations, ''] : []),
    '**Further sources**  ' + refs.join(' · ') + (proof ? ' · **Lean** ' + proofLink(proof) : ''),
    '',
    '[Back to ' + bookName(id) + ' contents](#contents-' + id[0].toLowerCase() + ')',
    '',
  ]
}

function bibliography(works) {
  const lines = [marker('references'), '', '## Bibliography', '']
  for (const [key, work] of works) {
    const { author, title, year, url, locator, kind, finding, limit, number, sections } = work
    const links = sections.map((id) => '[' + id + '](' + reading(id) + ')')
    lines.push(
      marker(citation(key).slice(1)),
      '',
      '### ' + number + '. ' + literal(title),
      '',
      '**' +
        literal(author) +
        '** · ' +
        literal(year) +
        ' · ' +
        literal(kind) +
        ' · [Source](<' +
        url +
        '>)',
      '',
      literal(locator),
      '',
      '**Contribution**  ' + literal(finding),
      '',
      '**Limit**  ' + literal(limit),
      '',
      '**Used in**  ' + links.join(' · '),
      '',
    )
  }
  return lines
}

export function renderStudyReport() {
  const works = citedWorks()
  const proofLink = proofLinks()
  const partial = studies.filter(([id]) => bookById.get(id).previous === 'P').length
  const proofs = new Set(studies.map((s) => s[7]).filter(Boolean))
  const lines = [
    '# Arguments under examination',
    '',
    '[Urza](#contents-u) · [Rothbard](#contents-r) · [Bibliography](#references) · [Complete book index](BOOKS.md)',
    '',
    'These ' +
      studies.length +
      ' studies revisit gaps in the [book audit](BOOKS.md). The audit found ' +
      partial +
      ' subjects with partial coverage and ' +
      (studies.length - partial) +
      ' with no substantial coverage in version 6. The labels describe the earlier collection. They say nothing about the truth of an argument.',
    '',
    'Each study develops a case, considers a challenge and offers a reply. The test paragraph identifies evidence that could distinguish the explanations or a limit on the inference. The cases and objections are editorial examples unless attributed to a source.',
    '',
    'Printed pages locate passages in Urza’s Anarchokapitalismus. Entry numbers identify headings in Rothbard A to Z. The page lists beneath those studies refer to works excerpted in the anthology. Numbered links lead to ' +
      works.size +
      ' further sources with findings, limitations and links back to the studies that use them.',
    '',
    'The ' +
      proofs.size +
      ' distinct [Lean proofs](../Economics/) establish conditional results under the assumptions written in the code. The worked examples illustrate how to apply the theorems. Deciding whether those assumptions fit a particular institution or historical episode requires independent evidence.',
    '',
    'Use the contents and book entry links to read offline. To use the app links, [start the local app](../README.md#run-locally) on port 3000. If it runs elsewhere, append the same route, such as `#studies/U75` or `#books/U75`, to its address.',
    '',
    '## Contents',
    '',
    ...contents('U'),
    ...contents('R'),
  ]
  for (const prefix of ['U', 'R']) {
    lines.push('## Studies on ' + bookName(prefix), '')
    for (const study of studies) {
      if (study[0].startsWith(prefix)) lines.push(...essay(study, works, proofLink))
    }
  }
  lines.push(
    ...bibliography(works),
    '## Rebuild this companion',
    '',
    'The [study catalog](../src/studies/index.ts) supplies the essays and the [evidence archive](../src/brain/data.ts) supplies additional references. With Node.js 24, run `node scripts/study-report.mjs` and then `node --test tests/studies.test.mjs` to check the coverage, references, proof links and report.',
    '',
  )
  return lines.join('\n')
}

if (import.meta.main) {
  writeFileSync(new URL('../docs/STUDIES.md', import.meta.url), renderStudyReport())
}
