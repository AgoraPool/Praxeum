import type { Article } from './types.ts'
import { fullTexts } from '../brain/fullText.ts'
import { reviewById, reviewRecords } from '../brain/review.ts'
import { parseBody, splitManuscript } from '../nostr/article.ts'

// A study check is shared between the long reading and its counterargument.
// Recompute the citation numbers against this reading's actual bibliography.
export function readManuscript(id: string, markdown: string, lang: 'en' | 'cs'): Article {
  const { metadata, body } = splitManuscript(markdown)
  const article = parseBody(id, { ...metadata, title: metadata.title as string }, body)
  const include = metadata.include
  if (include === undefined) return article
  const study = fullTexts[id]
  const review = reviewById.get(id)
  if (!review || !study || include !== 'debate-' + id)
    throw Error('Expected the matching debate for ' + id)
  const cite = (s: { url: string }) => {
    const n = article.sources.findIndex((ref) => ref.url === s.url)
    if (n < 0) throw Error('Missing study source ' + s.url + ' in ' + id)
    return n + 1
  }
  const i = lang === 'cs' ? 1 : 0
  article.sections.push({
    heading: study.heading[i],
    paragraphs: [
      study.gap[i] + ' [' + reviewRecords(review).map(cite).join(', ') + ']',
      study.finding[i] + ' [' + cite(study) + ']',
      study.limit[i] + ' [' + cite(study) + ']',
      study.verdict[i],
    ],
  })
  return article
}
