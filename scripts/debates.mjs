import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { parseDocument } from 'yaml'
import { levels, topics } from '../src/library/types.ts'

// These files feed both the editorial pages and their NIP-23 editions.
// The English front matter holds stable links, evidence ratings and answer keys.
const root = new URL('../content/', import.meta.url)
const output = new URL('../src/art/web/', import.meta.url)
const files = (folder) =>
  readdirSync(new URL(folder, root))
    .filter((f) => f.endsWith('.md'))
    .sort()
const claimCs = Object.create(null)
const reviewCs = Object.create(null)
export const debateTranslations = Object.create(null)

function check(value, message) {
  if (!value) throw new Error(message)
}
function text(s, name) {
  check(typeof s === 'string' && s.trim() && !/<[!?/a-z][^>]*>/i.test(s), 'Invalid text in ' + name)
  return s.trim()
}
function slug(s) {
  check(typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s), 'Invalid ID ' + s)
  return s
}
function read(file) {
  const raw = readFileSync(new URL(file, root), 'utf8')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
  const header = /^---\s*\n([\s\S]*?)\n---[ \t]*\n/.exec(raw)
  check(header, 'Expected YAML front matter')
  const doc = parseDocument(header[1], { resolveKnownTags: false, merge: false })
  const error = doc.errors[0] ?? doc.warnings[0]
  if (error) throw error
  const meta = doc.toJS({ maxAliasCount: 0 })
  const [lead, ...blocks] = raw
    .slice(header[0].length)
    .trim()
    .split(/^##[ \t]+/m)
  const paragraphs = (s) =>
    s
      .trim()
      .split(/\n(?:[ \t]*\n)+/)
      .map((p) => text(p, file).replace(/\s+/gu, ' '))
  const intro = paragraphs(lead)
  check(intro.length === 1, 'Expected one lead paragraph before the first ## heading')
  const sections = blocks.map((block) => {
    const [label, ...lines] = block.split('\n')
    return { heading: text(label, 'heading'), paragraphs: paragraphs(lines.join('\n')) }
  })
  return { meta, title: text(meta.title, 'title'), lead: intro[0], sections }
}
function pairs(folder, prefix, collect) {
  const names = new Set([...files(folder), ...files('cs/' + folder)])
  const result = []
  const valid = folder === 'guides' ? /^guide-/ : /^(?:claim|debate)-/
  for (const name of names) {
    check(valid.test(name) && name.length <= 83, 'Invalid filename ' + folder + '/' + name)
    if (!name.startsWith(prefix + '-')) continue
    const path = folder + '/' + name
    try {
      const id = slug(name.slice(prefix.length + 1, -3))
      const en = read(path)
      const cs = read('cs/' + path)
      function pair(a, b) {
        debateTranslations[a] = b
      }
      pair(en.title, cs.title)
      pair(en.lead, cs.lead)
      check(en.sections.length === cs.sections.length, 'Match English and Czech headings')
      en.sections.forEach(({ heading, paragraphs }, i) => {
        const right = cs.sections[i]
        check(
          paragraphs.length === right.paragraphs.length,
          'Match Czech paragraphs for ' + heading,
        )
        pair(heading, right.heading)
        paragraphs.forEach((s, j) => pair(s, right.paragraphs[j]))
      })
      result.push(collect(id, en, cs, pair))
    } catch (error) {
      throw new Error('content/' + path + ' or content/cs/' + path + ' — ' + error.message)
    }
  }
  check(result.length, 'No ' + prefix + ' manuscripts found')
  return result
}
function ordered(rows) {
  const used = new Set()
  for (const { order, id } of rows) {
    check(
      Number.isSafeInteger(order) && order > 0 && !used.has(order),
      'Invalid or duplicate order for ' + id,
    )
    used.add(order)
  }
  return rows.sort((a, b) => a.order - b.order).map(({ order, ...row }) => row)
}
function layout(sections, lengths) {
  check(
    sections.length === lengths.length &&
      sections.every((s, i) => s.paragraphs.length === lengths[i]),
    'Expected ' + lengths.length + ' sections with paragraph counts ' + lengths.join(', '),
  )
}
const claims = ordered(
  pairs('debates', 'claim', (id, en, cs, pair) => {
    const { order, group, costTopic, cover, record, featured, comparison, aliases, subject } =
      en.meta
    pair(text(subject, 'subject'), text(cs.meta.subject, 'subject'))
    const extra = comparison ? 1 : 0
    const reply = en.sections.length === 2 + extra
    layout(en.sections, Array(1 + extra + Number(reply)).fill(1))
    check(typeof featured === 'boolean', 'Expected true or false for featured')
    if (costTopic)
      check(['care', 'forced-labor', 'austerity'].includes(costTopic), 'Unknown cost topic')
    return {
      id,
      order,
      group: text(group, 'group'),
      topic: costTopic,
      cover: slug(cover),
      subject,
      title: en.title,
      defense: en.lead,
      record: slug(record),
      featured,
      aliases: text(aliases, 'aliases'),
      reply: reply ? en.sections[0].paragraphs[0] : undefined,
      question: en.sections[Number(reply)].paragraphs[0],
      comparison: comparison
        ? { record: slug(comparison), guide: en.sections.at(-1).paragraphs[0] }
        : undefined,
    }
  }),
)
const records = pairs('debates', 'debate', (id, en, cs, pair) => {
  layout(en.sections, [1, 4, 1, 1, 1])
  const { impact, evidence, section, study } = en.meta
  check(
    [impact, evidence].every((v) => [0, 1, 2].includes(v)),
    'Expected scores between 0 and 2',
  )
  pair(text(section, 'section'), text(cs.meta.section, 'section'))
  const { title, author, journal, year, doi, url, format, version, lang, fit, work, notes, order } =
    study
  for (const [k, v] of Object.entries({
    title,
    author,
    journal,
    doi,
    url,
    format,
    version,
    lang,
    fit,
  }))
    text(v, k)
  check(/^https:\/\/[^\s"'<>]+$/.test(url) && URL.canParse(url), 'Invalid full text URL')
  check(/^\d{4}$/.test(year), 'Expected a four-digit publication year')
  check(/^10\.\d{4,9}\/[^\s"'<>]+$/.test(doi), 'Invalid DOI')
  check(
    ['en', 'cs', 'fr', 'ru'].includes(lang) && ['pdf', 'text'].includes(format),
    'Unexpected source language or format',
  )
  check(
    ['published', 'accepted'].includes(version) && ['direct', 'partial', 'analogy'].includes(fit),
    'Unknown version or study type',
  )
  if (work) slug(work)
  if (notes) notes.forEach(slug)
  const [reply, , test, diagnosis] = en.sections
  const passage = (pick) => [pick(en.sections), pick(cs.sections)]
  return {
    review: {
      id,
      gap: impact,
      evidence,
      section,
      title: en.title,
      objection: en.lead,
      reply: reply.paragraphs[0],
      test: test.paragraphs[0],
      diagnosis: diagnosis.paragraphs[0],
    },
    fullText: {
      id,
      order,
      title,
      author,
      journal,
      year: String(year),
      doi,
      url,
      format,
      version,
      lang,
      fit,
      work,
      notes,
      heading: passage((s) => s[1].heading),
      gap: passage((s) => s[1].paragraphs[0]),
      finding: passage((s) => s[1].paragraphs[1]),
      limit: passage((s) => s[1].paragraphs[2]),
      verdict: passage((s) => s[1].paragraphs[3]),
      locator: passage((s) => s[4].paragraphs[0]),
    },
  }
})
const reviewsById = new Map(records.map(({ review }) => [review.id, review]))
check(claims.length === records.length, 'Expected one counterargument for every debate claim')
const reviews = claims.map(({ id }) => {
  check(reviewsById.has(id), 'Missing debate-' + id + '.md')
  return reviewsById.get(id)
})
const studies = ordered(records.map(({ fullText }) => fullText))
const guides = ordered(
  pairs('guides', 'guide', (id, en, cs, pair) => {
    const { topic, art, level, order, cases } = en.meta
    check(levels.includes(level) && topics.includes(topic), 'Unknown guide topic or level')
    check(Array.isArray(cases) && cases.length >= 2, 'Expected at least two cases')
    layout(en.sections, [...cases.map(() => 8), 2])
    const [finding, open] = en.sections.at(-1).paragraphs
    return {
      id,
      order,
      art: slug(art),
      topic,
      level,
      title: en.title,
      summary: en.lead,
      finding,
      open,
      cases: cases.map(({ note, source, reading, model, proof, scenario, best }, i) => {
        for (const k of [source, reading, model, scenario]) if (k !== undefined) slug(k)
        if (proof !== undefined)
          check(typeof proof === 'string' && /^[A-Za-z0-9_.]+$/.test(proof), 'Invalid proof name')
        check(['A', 'B', 'C'].includes(best), 'Use A, B or C for the best answer')
        const { heading, paragraphs } = en.sections[i]
        const [situation, question] = paragraphs
        const options = ['A', 'B', 'C'].map((letter, j) => {
          const key = letter + '. '
          const option = (s) => {
            const label = s.sections[i].paragraphs[2 + 2 * j]
            check(label.startsWith(key), 'Expected ' + key + 'answer in ' + heading)
            return label.slice(key.length)
          }
          pair(option(en), option(cs))
          return [option(en), paragraphs[3 + 2 * j]]
        })
        return {
          note: slug(note),
          label: heading,
          situation,
          question,
          options,
          best: 'ABC'.indexOf(best),
          source,
          reading,
          model,
          proof,
          scenario,
        }
      }),
    }
  }),
)
for (const c of claims)
  for (const s of [c.subject, c.title, c.defense, c.reply, c.question, c.comparison?.guide])
    if (s && s !== debateTranslations[s]) claimCs[s] = debateTranslations[s]
for (const r of reviews)
  for (const s of [r.title, r.objection, r.diagnosis, r.test, r.reply])
    reviewCs[s] = debateTranslations[s]
mkdirSync(output, { recursive: true })
for (const [file, value] of Object.entries({
  claims: { claims, claimCs },
  reviews: { reviews, reviewCs },
  fullText: studies,
  guides,
}))
  writeFileSync(new URL(file + '.json', output), JSON.stringify(value))
