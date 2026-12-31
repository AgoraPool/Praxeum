export type Language = 'en' | 'cs'
export type Format = 'book' | 'paper' | 'study' | 'document'
export type Edition = {
  title: string
  url: string
  publisher: string
  access: 'text' | 'pdf' | 'record'
}
export type Work = Edition & {
  id: string
  author: string
  year: string
  kind: Format
  lang: Language
  notes: string[]
  en: string
  cs: string
  alternate?: Edition
}
