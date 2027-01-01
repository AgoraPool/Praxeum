import compiled from '../art/web/guides.json' with { type: 'json' }
import type { Article } from '../library/types.ts'
import type { Note } from './types.ts'

export interface DebateCase {
  note: string
  label: string
  situation: string
  question: string
  options: [string, string][]
  best: number
  source?: string
  reading?: string
  proof?: string
  model?: string
  scenario?: string
}
export interface Debate {
  id: string
  title: string
  art: string
  level: Note['level']
  summary: string
  cases: DebateCase[]
  finding: string
  open: string
}

// Each option has its own explanation. "best" selects the inference justified
// by this case, not an opinion the reader is expected to adopt.
export const debates = compiled as (Debate & { topic: Article['topic'] })[]

export const guideArticles: Article[] = debates.map((d) => ({
  id: 'guide-' + d.id,
  title: d.title,
  topic: d.topic,
  level: d.level,
  kind: 'Argument',
  tags: ['Guided debate'],
  summary: d.summary,
  answer: d.summary,
  sections: [
    ...d.cases.map((c) => ({
      heading: c.label,
      paragraphs: [
        c.situation,
        c.question,
        ...c.options.flatMap(([label, explanation], i) => ['ABC'[i] + '. ' + label, explanation]),
      ],
    })),
    { heading: 'Takeaways', paragraphs: [d.finding, d.open] },
  ],
  sources: [],
  notes: d.cases.map((c) => c.note),
  related: [...new Set(d.cases.flatMap((c) => (c.reading ? [c.reading] : [])))],
}))
