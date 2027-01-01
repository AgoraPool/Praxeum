export const topics = ['Economics', 'Ethics', 'Philosophy', 'Law'] as const
export const levels = ['Beginner', 'Intermediate', 'Advanced', 'Academic'] as const
export const formats = ['Simulator', 'Explainer', 'Argument', 'Critique', 'Paper'] as const
export interface Source {
  author: string
  title: string
  year: string
  url: string
  note: string
}
export interface CatalogEntry {
  id: string
  title: string
  topic: (typeof topics)[number]
  kind: (typeof formats)[number]
  level: (typeof levels)[number]
  tags: string[]
  summary: string
}
export interface Article extends CatalogEntry {
  kind: Exclude<CatalogEntry['kind'], 'Simulator'>
  answer: string
  sections: { heading: string; paragraphs: string[] }[]
  sources: Source[]
  related: string[]
  notes?: string[]
  challenges?: Record<string, string>
  brain?: {
    title: string
    claim: string
    objection: string
    reply: string
    limit: string
  }
}

export type ArticleQuestion = Pick<Article, 'id' | 'brain' | 'notes' | 'tags' | 'level' | 'topic'>
