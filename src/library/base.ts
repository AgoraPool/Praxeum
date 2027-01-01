import { bookRows } from '../brain/bookData.ts'
import { claimArticles } from '../brain/claimData.ts'
import { guideArticles } from '../brain/debates.ts'
import { collection } from '../collection/index.ts'
import { textByWork } from '../brain/fullText.ts'
import { examples } from '../studies/examples.ts'
import { sources } from '../studies/index.ts'
import { reference } from '../studies/references.ts'
import { repositoryArticles } from '../nostr/seed.ts'
import { makeEditions } from './editions.ts'
import type { Article } from './types.ts'

export const { editions: compiledArticles, origins } = makeEditions(repositoryArticles)
export const exampleId = (proof: string) =>
  'example-' + proof.toLowerCase().replace(/[^a-z0-9]+/g, '-')
function companion(
  id: string,
  title: string,
  answer: string,
  fields: Partial<Article> = {},
): Article {
  return {
    id,
    title,
    answer,
    summary: answer,
    kind: 'Explainer',
    topic: 'Economics',
    level: 'Intermediate',
    tags: [],
    related: [],
    sources: [],
    sections: [],
    ...fields,
  }
}
// The short annotations have their own addresses in Studio. Keep them out of
// the reading count, since they already appear in books, studies and sources.
function companions() {
  const result = [...claimArticles(repositoryArticles), ...guideArticles]
  for (const row of bookRows)
    result.push(
      companion('book-' + row.id.toLowerCase(), row.title, row.argument, {
        notes: [row.question],
        kind: 'Argument',
        sections: [{ heading: 'Examination', paragraphs: [row.examination] }],
      }),
    )
  for (const key of Object.keys(sources)) {
    const s = reference(key)
    result.push(
      companion('reference-' + key, s.title, s.finding, {
        sections: [{ heading: 'Limits of the evidence', paragraphs: [s.limit] }],
        sources: [{ title: s.title, author: s.author, url: s.url, year: s.year, note: s.locator }],
      }),
    )
  }
  for (const [proof, example] of Object.entries(examples))
    result.push(companion(exampleId(proof), proof, example))
  return result
}
const supplemental = companions()
export const companionIds = new Set(supplemental.map((a) => a.id))
const collectionEntries = collection.filter((w) => !textByWork.get(w.id)?.notes)
for (const w of collectionEntries) companionIds.add('work-' + w.id)
export const editions = [...compiledArticles.values(), ...supplemental]
export function buildEdition(items: Article[], lang: 'en' | 'cs') {
  for (const w of collectionEntries) {
    items.push(
      companion('work-' + w.id, w.title, w[lang], {
        notes: w.notes,
        sources: [
          { author: w.author, title: w.title, year: w.year, url: w.url, note: w.publisher },
        ],
      }),
    )
  }
  if (new Set(items.map((a) => a.id)).size !== items.length)
    throw Error('A manuscript uses a reserved edition ID in ' + lang)
  return items
}
export const enEditions = buildEdition([...repositoryArticles, ...editions], 'en')
export const english = new Map(enEditions.map((a) => [a.id, a]))
