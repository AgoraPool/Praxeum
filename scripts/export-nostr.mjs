import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { definitions } from '../src/glossary/index.ts'
import { articleTemplate, seconds, tag } from '../src/nostr/events.ts'
import { wikiTemplates } from '../src/nostr/wiki.ts'
import { repositoryEditions } from '../src/library/repository.ts'

const directory = process.argv[2]
if (!directory || process.argv.length !== 3) {
  console.error('Usage: node scripts/export-nostr.mjs <directory>')
  process.exitCode = 1
} else {
  const now = seconds()
  const readings = ['en', 'cs'].flatMap((lang) =>
    repositoryEditions(lang).map((article) =>
      articleTemplate(article, undefined, now, undefined, lang),
    ),
  )
  if (new Set(readings.map((row) => tag(row, 'd'))).size !== readings.length)
    throw new Error('Article address collision. Check the source file slugs.')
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
