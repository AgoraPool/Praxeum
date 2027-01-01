import compiled from '../art/web/fullText.json' with { type: 'json' }

// Passages are paired in English and Czech. A work ID connects the study
// to the bilingual catalog. Only new catalog entries need note IDs here.
type Passage = [string, string]
export type FullText = {
  id: string
  title: string
  author: string
  journal: string
  year: string
  doi: string
  url: string
  format: 'text' | 'pdf'
  version: 'published' | 'accepted'
  lang: 'en' | 'cs' | 'fr' | 'ru'
  fit: 'direct' | 'partial' | 'analogy'
  heading: Passage
  gap: Passage
  locator: Passage
  finding: Passage
  limit: Passage
  verdict: Passage
  work?: string
  notes?: string[]
}

export const studies = compiled as FullText[]
