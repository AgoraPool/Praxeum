import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { articles, repositoryEditions } from './repository.mjs'
import { makeEditions } from '../src/library/editions.ts'
import { claimArticles, claimById, filterClaims } from '../src/brain/claimData.ts'
import { reviewById } from '../src/brain/review.ts'
import { fullTexts } from '../src/brain/fullText.ts'
import { debates, guideArticles } from '../src/brain/debates.ts'
import { importDebateArticle, syncDebateEditions } from '../src/brain/debateSync.ts'
import { articleTemplate, asArticle } from '../src/nostr/events.ts'

const { editions } = makeEditions(articles)
const claims = claimArticles(articles)

test('Czech counterargument edits retain each citation and reset to the repository edition', () => {
  const a = repositoryEditions('cs').find((a) => a.id === 'debate-marx-value')
  const md = readFileSync(
    new URL('../content/cs/debates/debate-marx-value.md', import.meta.url),
    'utf8',
  )
  const changed = 'Upravené posouzení výsledků.'
  const fixture = md.replace(a.sections[1].paragraphs[3], changed)
  const article = importDebateArticle(a.id, fixture, 'cs', a)
  const before = fullTexts['marx-value'].verdict[0]
  assert.deepEqual(article.sources, a.sources)
  assert.equal(article.sections[0].paragraphs[0], a.sections[0].paragraphs[0])
  assert.equal(article.sections[1].paragraphs[1], a.sections[1].paragraphs[1])
  assert.throws(() => importDebateArticle(a.id, md + '\nExtra paragraph.', 'cs', a))
  const copy = asArticle(articleTemplate(article, undefined, 120, undefined, 'cs'))
  try {
    syncDebateEditions(new Map([[a.id, copy]]))
    assert.equal(fullTexts['marx-value'].verdict[0], changed)
  } finally {
    syncDebateEditions(new Map())
  }
  assert.equal(fullTexts['marx-value'].verdict[0], before)
})

test('in-memory debate edits change prose and search, preserve controls and revert on withdrawal', () => {
  const d = debates[0]
  const c = claimById.get('marx-value')
  const r = reviewById.get(c.id)
  const s = fullTexts[c.id]
  const original = structuredClone([c, r, s, d])
  const claim = structuredClone(claims.find((a) => a.id === 'claim-' + c.id))
  const review = structuredClone(editions.get('debate-' + r.id))
  const guide = structuredClone(guideArticles[0])
  const { proof, best, note } = d.cases[0]
  const url = s.url
  claim.title = 'New claim fixture'
  review.sections[1].paragraphs[3] = 'Updated assessment'
  review.sources[0].url = 'https://example.org/changed'
  guide.sections[0].paragraphs[1] = 'Kolik stojí oprava?'
  guide.notes.reverse()
  try {
    syncDebateEditions(new Map([claim, review, guide].map((a) => [a.id, a])))
    assert.equal(c.title, claim.title)
    assert.equal(filterClaims('', claim.title)[0], c)
    assert.equal(s.verdict[0], 'Updated assessment')
    assert.equal(s.url, url)
    assert.equal(d.cases[0].question, 'Kolik stojí oprava?')
    assert.equal(d.cases[0].note, note)
    assert.equal(d.cases[0].proof, proof)
    assert.equal(d.cases[0].best, best)
    guide.sections[0].paragraphs.pop()
    syncDebateEditions(new Map([[guide.id, guide]]))
    assert.deepEqual([c, r, s, d], original)
    assert.equal(filterClaims('', 'New claim fixture').length, 0)
  } finally {
    syncDebateEditions(new Map())
  }
})
