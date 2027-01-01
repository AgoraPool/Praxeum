// Compile authored Markdown into small, typed inputs for the existing views.
// No Node filesystem access or YAML parsing is needed when browsing the site.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { parseDocument } from 'yaml'

const root = new URL('../content/', import.meta.url)
const out = new URL('../src/art/web/', import.meta.url)
mkdirSync(out, { recursive: true })
export const save = (name, value) =>
  writeFileSync(new URL(name + '.json', out), JSON.stringify(value))
const normalize = (s) => s.trim().replace(/\s+/g, ' ')
const plain = (s) => normalize(s.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1'))
const splitLinks = (s) => s.split(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g)
const translate = Object.create(null)
const linked = Object.create(null)
const questionTitles = Object.create(null)
const localNotes = Object.create(null)
const studyTitles = Object.create(null)
const parallel = Object.create(null)
function text(value, name) {
  if (typeof value !== 'string' || !value.trim() || /<[/!?a-z][^>]*>/i.test(value))
    throw new Error('Expected plain text for ' + name)
  return value.trim()
}
function file(path) {
  const raw = readFileSync(new URL(path, root), 'utf8')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
  const header = /^---[ \t]*\n([\s\S]*?)^---[ \t]*\n/m.exec(raw)
  if (header?.index !== 0) throw new Error('Expected YAML between two --- lines')
  const doc = parseDocument(header[1], { resolveKnownTags: false, merge: false })
  const error = doc.errors[0] ?? doc.warnings[0]
  if (error) throw error
  const meta = doc.toJS({ maxAliasCount: 0 })
  text(meta.title, 'title')
  const body = raw
    .slice(header[0].length)
    .trim()
    .split(/^##[ \t]+.+$/gm)
    .map((s, i) => text(s, 'section ' + i))
  return { meta, body }
}
const names = (dir) =>
  readdirSync(new URL(dir + '/', root))
    .filter((f) => f.endsWith('.md'))
    .sort()
const read = (path, fn) => {
  try {
    return fn()
  } catch (e) {
    throw new Error('content/' + path + ' — ' + e.message)
  }
}
function pairs(dir, prefix, count, convert) {
  const files = names(dir)
  const csFiles = new Set(names('cs/' + dir))
  const rows = files.map((name) =>
    read(dir + '/' + name, () => {
      const slug = name.slice(0, -3)
      const id = slug.slice(prefix.length + 1)
      if (
        !slug.startsWith(prefix + '-') ||
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) ||
        slug.length > 80
      )
        throw new Error('Expected ' + prefix + '-<slug>.md')
      const { meta, body } = file(dir + '/' + name)
      const cs = csFiles.delete(name)
        ? read('cs/' + dir + '/' + name, () => file('cs/' + dir + '/' + name))
        : { meta, body }
      const expected = typeof count === 'function' ? count(meta) : count
      if (body.length !== expected || cs.body.length !== expected)
        throw new Error(
          'Expected an opening paragraph and ' + (expected - 1) + ' sections in both languages',
        )
      for (const key of ['url', 'alternate']) {
        const url = key === 'url' ? meta.url : meta.alternate?.url
        if (
          url !== undefined &&
          (!/^https:\/\/[^/?#]/i.test(url) || /[\s"'<>\\]/.test(url) || !URL.canParse(url))
        )
          throw new Error('Expected an HTTPS URL for ' + key)
      }
      const { order, ...shared } = meta
      const csMeta = cs.meta
      if (dir !== 'works') {
        // Preserve localized text per ID as well as a lookup for UI fragments.
        // Shared titles can have distinct translations in different contexts.
        parallel[slug] = [csMeta.title, ...cs.body.map(plain)]
        for (const key of ['title', 'prompt', 'locator'])
          if (meta[key] && csMeta[key]) translate[normalize(meta[key])] = text(csMeta[key], key)
        for (const [i, en] of body.entries()) {
          const translated = cs.body[i]
          translate[plain(en)] = plain(translated)
          const parts = splitLinks(en)
          const targets = splitLinks(translated)
          if (parts.length > 1 && parts.length === targets.length)
            parts.forEach((s, j) => {
              if (s) linked[s] = targets[j]
            })
        }
      }
      return { order: order ?? Infinity, value: convert(id, shared, body, csMeta, cs.body) }
    }),
  )
  if (csFiles.size)
    throw new Error('Missing matching English file in ' + dir + '/' + [...csFiles][0])
  return rows.sort((a, b) => a.order - b.order).map((r) => r.value)
}
const notes = pairs(
  'questions',
  'question',
  (m) => (m.group ? 5 : 4),
  (id, m, b, cs, cz) => {
    const { next, group, ...rest } = m
    const fields = ([claim, objection, reply, limit, test]) => ({
      claim,
      objection,
      reply,
      limit,
      ...(test ? { test } : {}),
    })
    const links = Object.entries(next)
    const csNext = links.map(([key, s]) => {
      const label = text(cs.next?.[key] ?? s, key)
      translate[normalize(s)] = label
      return [key, label]
    })
    questionTitles[id] = cs.title
    localNotes[id] = {
      title: cs.title,
      ...fields(cz),
      next: csNext,
      ...(cs.prompt ? { prompt: cs.prompt } : {}),
    }
    return { id, ...rest, ...fields(b), next: links, group }
  },
)
save('notes', notes)
save('noteTitles', questionTitles)
save('localNotes', localNotes)
save(
  'evidence',
  pairs('evidence', 'evidence', 2, (id, m, [finding, limit]) => ({ id, ...m, finding, limit })),
)
save(
  'books',
  pairs('books', 'book', 2, (id, { section, ...m }, [argument, examination]) => {
    if (section.toLowerCase() !== id) throw new Error('Section ID must match filename')
    return { id: section, ...m, argument, examination }
  }),
)
save(
  'studies',
  pairs('studies', 'study', 4, (id, { field, section, title, citations, proof }, b, cs) => {
    if (section.toLowerCase() !== id) throw new Error('Section ID must match filename')
    studyTitles[title] = cs.title
    return { field, study: [section, title, ...b, citations, ...(proof ? [proof] : [])] }
  }),
)
save('studyTitles', studyTitles)
save(
  'references',
  Object.fromEntries(
    pairs('references', 'reference', 2, (id, m, b) => [
      id,
      [m.author, m.title, m.year, m.url, m.locator, m.kind, ...b],
    ]),
  ),
)
save(
  'examples',
  Object.fromEntries(pairs('examples', 'example', 1, (id, m, [body]) => [m.proof, body])),
)
save(
  'works',
  pairs('works', 'work', 1, (id, m, [en], cs, [value]) => ({ id, ...m, en, cs: value })),
)
save('linked', linked)
save('parallel', parallel)
save('translations', translate)
console.log('Compiled', Object.keys(parallel).length, 'paired argument, book and evidence records.')
