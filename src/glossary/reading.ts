import type { Article } from '../library/types.ts'
import type { Definition } from './types.ts'
import { definitionById } from './index.ts'

export const termFor = (id: string) =>
  id?.startsWith('definition-') ? definitionById.get(id.slice('definition-'.length)) : undefined

// Adapt NIP-54 entries to the same in-memory reading as a NIP-23 article.
// The wiki event and the two Markdown files remain the editorial source.
export function definitionArticle(d: Definition, lang: 'en' | 'cs'): Article {
  const [title, answer] = d[lang]
  return {
    id: 'definition-' + d.id,
    title,
    answer,
    summary: answer,
    topic: d.topic,
    kind: 'Explainer',
    level: 'Beginner',
    tags: [d.en[0], ...d.en.slice(2), d.cs[0], ...d.cs.slice(2)],
    notes: [d.note],
    sources: [],
    sections: [],
    related: [],
  }
}
