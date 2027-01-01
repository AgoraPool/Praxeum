import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { parseDefinition, pairDefinition } from '../src/glossary/markdown.ts'
import { dictionary } from '../src/glossary/match.ts'
import { wikiTemplates } from '../src/nostr/wiki.ts'

const root = new URL('../', import.meta.url)
const files = (folder) =>
  readdirSync(new URL(folder, root))
    .filter((name) => name.endsWith('.md'))
    .sort()
const en = 'content/definitions/'
const cs = 'content/cs/definitions/'
const read = (file) => {
  try {
    const edition = parseDefinition(readFileSync(new URL(file, root), 'utf8'))
    if (edition.value[1].length < 30) throw new Error('Write at least 30 characters.')
    return edition
  } catch (error) {
    throw new Error(file + ' — ' + error.message)
  }
}
const definitions = Array.from(new Set([...files(en), ...files(cs)]), (file) => {
  try {
    return pairDefinition(file.slice(0, -3), read(en + file), read(cs + file))
  } catch (error) {
    throw new Error('Definitions / ' + file + ' — ' + error.message)
  }
})
// Detect aliases pointing to two definitions and overlapping NIP-54 addresses.
dictionary(definitions)
wikiTemplates(definitions, 0)
const folder = new URL('src/art/web/', root)
mkdirSync(folder, { recursive: true })
writeFileSync(new URL('definitions.json', folder), JSON.stringify(definitions))
