import assert from 'node:assert/strict'
import test from 'node:test'
import {
  afterPath,
  paths,
  pathFor,
  conclusion,
  debateContext,
  debateTrail,
  premises,
  readingUrl,
  steps,
} from '../src/library/path.ts'
import { builtinNotes } from '../src/brain/data.ts'
import { articleTemplate, asArticle } from '../src/nostr/events.ts'
import { parseBody } from '../src/nostr/article.ts'
import localNotes from '../src/art/web/localNotes.json' with { type: 'json' }
import { repositoryMaps } from '../src/library/repository.ts'
import { definitions } from '../src/glossary/index.ts'
import { definitionArticle, termFor } from '../src/glossary/reading.ts'
import titles from '../src/art/web/premises.json' with { type: 'json' }
import { auditRoutes } from '../scripts/debate-routes.mjs'
import { alternativeBranch } from '../src/library/branches.ts'

test('all guided branches have sources, a continuation and the same targets in both editions', () => {
  const { rows } = auditRoutes('en')
  const cs = auditRoutes('cs').rows
  for (const [id, row] of rows) {
    assert.deepEqual(cs.get(id)?.targets, row.targets, id)
    assert.ok(row.targets.length && row.sources && cs.get(id).sources, id)
    if (steps.includes(id) || id.startsWith('challenge-')) {
      const { en, cs: localized } = repositoryMaps
      assert.deepEqual(
        en.get(id).sources.map((s) => s.url),
        localized.get(id).sources.map((s) => s.url),
        id,
      )
    }
    assert.equal(row.ends, row.recovered, id)
    assert.equal(cs.get(id).ends, cs.get(id).recovered, id)
  }
})

test('branch suggestions skip exhausted parents and unavailable targets', () => {
  const trail = ['premise-law', 'first', 'second', 'third']
  const hash = trail.reduce((s, id) => readingUrl(id, s), '')
  const lookup = (id) => (id === 'missing' ? undefined : { id, title: id })
  const choices = ({ id }) =>
    new Map(
      (id === 'first' ? ['second', 'missing', 'fresh'] : ['first']).map((key) => [key, undefined]),
    )
  const alt = alternativeBranch(trail, hash, lookup, choices)
  assert.equal(alt.source.id, 'first')
  assert.deepEqual(alt.options, [{ label: 'fresh', url: '#read/fresh/from-law/via-first' }])
  assert.equal(
    alternativeBranch(trail, hash, lookup, () => new Map()),
    undefined,
  )
})

test('three paths start independently and converge on a separate conclusion', () => {
  assert.deepEqual(
    paths.map((p) => p.id),
    ['philosophy', 'theory', 'practice'],
  )
  assert.equal(new Set(steps).size, steps.length)
  paths.forEach((p, i) => {
    assert.ok(p.steps.length > 1)
    for (const id of p.steps) assert.equal(pathFor(id), p)
    assert.equal(afterPath(p), paths[i + 1]?.href ?? '#read/' + conclusion)
  })
})

test('language changes preserve the targets, order and reach of the debate', () => {
  const { en, cs } = repositoryMaps
  for (const a of en.values()) {
    if (!a.challenges && !cs.get(a.id)?.challenges) continue
    const localized = cs.get(a.id)
    assert.deepEqual(Object.keys(a.challenges), Object.keys(localized.challenges), a.id)
    for (const id of Object.keys(a.challenges))
      assert.notEqual(a.challenges[id], localized.challenges[id], a.id + ' → ' + id)
  }
  for (const n of builtinNotes) {
    if (n.sourceNumbers) {
      for (const texts of [en, cs]) {
        const refs = texts.get(n.readings[0]).sources
        assert.deepEqual(
          texts.get('question-' + n.id).sources.map((s) => s.url),
          n.sourceNumbers.map((i) => refs[i - 1].url),
          n.id,
        )
      }
    }
    const translated = localNotes[n.id].next
    assert.deepEqual(
      translated.map(([id]) => id),
      n.next.map(([id]) => id),
      n.id,
    )
    assert.ok(
      translated.every(([, label]) => label.trim()),
      n.id,
    )
  }
})

test('challenge tags reject unsafe destinations, ambiguous choices and malformed labels', () => {
  const make = (challenges) =>
    parseBody('offer', { title: 'Claim', challenges }, 'A short argument.')
  for (const invalid of [
    {},
    { offer: 'Self' },
    { '../x': 'Escape' },
    { a: ' ' },
    { a: '<b>HTML</b>' },
    { a: 'a'.repeat(241) },
  ])
    assert.throws(() => make(invalid))
  const article = make({ 'question-consent': 'Does a vote suffice?' })
  const event = articleTemplate(article)
  assert.deepEqual(asArticle(event).challenges, article.challenges)
  assert.equal(
    asArticle({
      ...event,
      tags: [...event.tags, ['challenge', 'question-consent', 'Different objection']],
    }),
    undefined,
  )
  assert.equal(
    asArticle({ ...event, tags: [...event.tags, ['challenge', 'incomplete']] }),
    undefined,
  )
})

for (const lang of ['en', 'cs']) {
  const texts = repositoryMaps[lang]
  test(
    lang + ' readers can follow every targeted objection and reach the whole question graph',
    () => {
      const pending = new Set(steps)
      const questions = new Map(
        builtinNotes.map((n) => ['question-' + n.id, n.next.map(([id]) => 'question-' + id)]),
      )
      for (const id of pending) {
        const a = texts.get(id)
        assert.ok(a, id)
        if (steps.includes(id) || id.startsWith('challenge-')) {
          assert.ok(Object.keys(a.challenges ?? {}).length >= (steps.includes(id) ? 3 : 2), id)
          assert.ok(a.sources.length && a.sections.length >= 2, id)
          const event = articleTemplate(a, undefined, 1234, undefined, lang)
          assert.deepEqual(asArticle(event)?.challenges, a.challenges, id)
        }
        for (const target of [...Object.keys(a.challenges ?? {}), ...(questions.get(id) ?? [])]) {
          assert.ok(texts.has(target), id + ' → ' + target)
          assert.ok(
            !steps.includes(target),
            'A challenge should stay on its original premise: ' + id + ' → ' + target,
          )
          pending.add(target)
        }
        if (!questions.has(id) && !a.challenges) {
          for (const note of a.notes ?? []) pending.add('question-' + note)
        }
      }
      for (const id of texts.keys())
        if (id.startsWith('challenge-') || questions.has(id))
          assert.ok(pending.has(id), 'Unreachable ' + id)
    },
  )
  test(lang + ' debate choices lead to readings with reachable objections', () => {
    assert.deepEqual(Object.keys(titles[lang]), [...premises, conclusion])
    for (const id of steps) {
      const reading = texts.get(id)
      assert.equal(reading.title, titles[lang][id])
      assert.ok(reading.notes?.length, id)
      for (const key of reading.notes) {
        const question = 'question-' + key
        assert.ok(texts.has(question), question)
        const branch = readingUrl(question, readingUrl(id))
        assert.equal(debateContext(branch), id)
        assert.equal(readingUrl(id, branch), '#read/' + id)
      }
    }
  })

  test(lang + ' definitions have unambiguous reading addresses and a related argument', () => {
    for (const term of definitions) {
      const a = definitionArticle(term, lang)
      assert.equal(texts.has(a.id), false, a.id)
      assert.equal(termFor(a.id), term)
      assert.equal(a.title, term[lang][0])
      assert.equal(a.answer, term[lang][1])
      assert.ok(texts.has('question-' + a.notes[0]), a.id)
    }
  })
}

test('sharing a follow-up preserves the original premise until the reader moves on', () => {
  const spring = readingUrl('question-ownership', '#read/premise-property')
  assert.equal(spring, '#read/question-ownership/from-property')
  const deeper = readingUrl('definition-property', spring)
  assert.equal(debateContext(deeper), 'premise-property')
  assert.deepEqual(debateTrail(deeper), [
    'premise-property',
    'question-ownership',
    'definition-property',
  ])
  assert.equal(readingUrl('question-ownership', deeper), spring)
  let url = deeper
  for (let i = 0; i < 100; i++) url = readingUrl('branch-' + i, url)
  assert.equal(debateTrail(url).length, 103)
  assert.equal(readingUrl('definition-property', url), deeper)
  assert.equal(readingUrl('premise-exchange', deeper), '#read/premise-exchange')
  assert.equal(debateContext('#read/premise-choice/part-2'), 'premise-choice')
  for (const hash of [
    '',
    '#debate',
    '#read/roads',
    '#read/roads/from-missing',
    '#read/roads/from-law/extra',
    '#read/roads/from-law/via-roads',
    '#read/roads/from-law/via-premise-choice',
    '#read/roads/from-law/via-<malformed>',
    '#library/from-law',
  ]) {
    assert.equal(debateContext(hash), undefined)
    assert.equal(readingUrl('question-ownership', hash), '#read/question-ownership')
  }
})
