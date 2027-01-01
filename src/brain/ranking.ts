import type { Article } from '../library/types.ts'
import { normalize, tokens } from '../shared/normalize.ts'

// Common names for the introductory reading or model on a topic.
const introductions = new Map([
  ['economic calculation', 'calculation'],
  ['ekonomicka kalkulace', 'calculation'],
  ['intellectual property', 'ip'],
  ['dusevni vlastnictvi', 'ip'],
  ['project cybersyn', 'cybersyn'],
  ['projekt cybersyn', 'cybersyn'],
  ['abct', 'cycle'],
  ['nonaggression principle', 'nap'],
  ['non aggression principle', 'nap'],
  ['princip neagrese', 'nap'],
])
const aliases: Record<string, string> = {
  ip: 'intellectual property IP idea patents copying copyright anti IP piracy duševní vlastnictví',
  nap: 'nonaggression principle princip neagrese',
  taxation: 'tax taxes theft daně krádež',
  pollution: 'environment climate tort externalities',
  ancap: 'anarchist AnCap libertarianism libertarian anarchokapitalismus',
  roads:
    'private roads without the government gov street highway road privatize privatise privatization infrastructure pavement silnice dálnice',
  walmart: 'wallmart wal mart ecp central planning socialism project',
  cybersyn: 'project cybersyn central planning ecp',
  cycle:
    'austrian business cycle theory artificial low interest credit boom or bust ABCT economic crisis hospodářský cyklus',
}

// Reuse the normalized prose across language switches and relay updates. Each new
// signed edition has its own Article object and replaces just that part of the index.
const passages = new WeakMap<Article, string>()
export function searchableText(a: Article) {
  let text = passages.get(a)
  if (text === undefined) {
    // Normalize only the punctuation and accents needed in running prose. The
    // shorter title and tag fields use the stricter shared token normalization.
    text = [
      a.answer,
      a.summary === a.answer ? '' : a.summary,
      ...a.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ...a.sources.map((s) => [s.author, s.year, s.title, s.note, s.url].join(' ')),
      ...Object.values(a.brain ?? {}),
      ...Object.values(a.challenges ?? {}),
    ]
      .join(' ')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, ' ')
    passages.set(a, text)
  }
  return text
}

type Entry = {
  url: string
  title: string
  description: string
  otherTitle?: string
  spellings?: string[]
  tags: string
  text?: string
  priority?: number
}

// A small prefix filter keeps each keystroke from scanning every paragraph
// in both languages. A hit always requires a second, exact check in the text.
function prefix(text: string, i: number) {
  return ((text.charCodeAt(i) * 31 + text.charCodeAt(i + 1)) * 31 + text.charCodeAt(i + 2)) & 2047
}
function prefixes(text: string) {
  const flags = new Uint32Array(64)
  for (let i = text.indexOf(' '); i >= 0 && i + 3 < text.length; i = text.indexOf(' ', i + 1)) {
    const code = prefix(text, i + 1)
    flags[code >>> 5] |= 1 << (code & 31)
  }
  return flags
}

export function prepare(entry: Entry) {
  const { url, title, description, otherTitle, tags, priority = 0 } = entry
  const text = ' ' + (entry.text ?? '') + ' '
  const id = url.slice(url.lastIndexOf('/') + 1)
  const slug = normalize(id)
  const names = [title, otherTitle ?? '', ...(entry.spellings ?? [])].map(normalize)
  const name = ' ' + names.join('  ') + ' '
  const alias = Object.hasOwn(aliases, id) ? aliases[id] : ''
  const key = ' ' + normalize([id, alias, tags].join(' ')) + ' '
  return {
    url,
    title,
    description: description
      .replace(/\s*\[[\d, ]+\]/g, '')
      .replace(/\s+/g, ' ')
      .slice(0, 200),
    slug,
    priority,
    names,
    name,
    key,
    text,
    prefixes: prefixes(text),
    terms: [...new Set((name + slug).split(' ').filter((s) => s.length >= 3))],
  }
}
export type SearchRow = ReturnType<typeof prepare>

// One omission, insertion, substitution or transposition in a title.
function distanceOne(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  if (a.length === b.length)
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
    )
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i)
}

const stop = new Set(
  'will should kdo kdoze co je jsou jak kde kdy proc ci nebo by byl byla se si pro ve na bez aby ale to'.split(
    ' ',
  ),
)
export function ranked(rows: SearchRow[], query: string): SearchRow[] {
  const term = normalize(query)
  if (!term) return rows
  const raw = tokens(term)
  const keywords = raw.filter((s) => !stop.has(s))
  // Very long pasted passages should not require rescanning every word.
  const words = (keywords.length ? keywords : raw).slice(0, 12).map((w) => ({
    code: prefix(w, 0),
    word: w,
    start: ' ' + w + (w.length < 3 ? ' ' : ''),
    whole: ' ' + w + ' ',
  }))
  const min = Math.ceil(words.length * 0.55)
  const intro = introductions.get(term)
  const intent = keywords.join(' ')
  const result: { row: SearchRow; score: number }[] = []
  for (const row of rows) {
    const exact = row.slug === term || row.slug === intro || row.names.includes(term)
    let score = row.priority
    let hits = 0
    for (const { word, code, start, whole } of words) {
      if (row.name.includes(whole)) score += 15
      else if (row.name.includes(start)) score += 12
      else if (row.key.includes(whole)) score += 10
      else if (row.key.includes(start)) score += 8
      else if (word.length >= 4 && row.terms.some((s) => distanceOne(word, s))) score += 6
      else if (
        word.length >= 3 &&
        row.prefixes[code >>> 5] & (1 << (code & 31)) &&
        row.text.includes(start)
      )
        score += 2
      else continue
      hits++
    }
    if (!exact && hits < min) continue
    if (row.slug === term || row.slug === intro) score += 100
    else if (!exact && row.slug === intent) score += 34
    if (row.names.includes(term)) score += 60
    else if (row.name.includes(' ' + term + ' ')) score += 18
    else if (words.length > 1 && row.key.includes(' ' + term + ' ')) score += 11
    else if (words.length > 1 && row.text.includes(term)) score += 8
    result.push({ row, score })
  }
  return result.sort((a, b) => b.score - a.score).map(({ row }) => row)
}
