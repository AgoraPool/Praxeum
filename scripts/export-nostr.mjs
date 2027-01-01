import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { definitions } from '../src/glossary/index.ts'
import { makeEditions } from '../src/library/editions.ts'
import { articleTemplate, seconds } from '../src/nostr/events.ts'
import { wikiTemplates } from '../src/nostr/wiki.ts'
import { articles } from '../tests/repository.mjs'

const directory = process.argv[2]
if (!directory || process.argv.length !== 3) {
  console.error('Usage: node scripts/export-nostr.mjs <directory>')
  process.exitCode = 1
} else {
  const now = seconds()
  const { editions } = makeEditions(articles)
  const readings = [...articles, ...editions.values()].map((article) =>
    articleTemplate(article, undefined, now),
  )
  const entries = wikiTemplates(definitions, now)
  mkdirSync(directory, { recursive: true })
  for (const [file, templates] of [
    ['articles.jsonl', readings],
    ['definitions.jsonl', entries],
  ]) {
    const path = join(directory, file)
    writeFileSync(path, templates.map((row) => JSON.stringify(row) + '\n').join(''), 'utf8')
    console.log(`Wrote ${templates.length} unsigned templates to ${path}`)
  }
}
