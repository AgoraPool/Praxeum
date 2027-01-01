import type { Article } from '../library/types.ts'

export type Entry = [term: string, definition: string, ...aliases: string[]]

export interface Definition {
  id: string
  topic: Article['topic']
  en: Entry
  cs: Entry
  note: string
  /** One signed edition arrived before its translation. */
  only?: 'en' | 'cs'
}
