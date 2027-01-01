import { parseDocument, stringify } from 'yaml'
import { topics } from '../library/types.ts'
import type { Definition, Entry } from './types.ts'
import { entry, validTermId } from './entry.ts'

type Language = 'en' | 'cs'
type Metadata = Pick<Definition, 'topic' | 'note'>
type Edition = Partial<Metadata> & { value: Entry }

export function parseDefinition(markdown: string): Edition {
  const text = markdown.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const header = /^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)/m.exec(text)
  if (text.length > 32_000 || !header || header.index !== 0)
    throw new Error('Use a short YAML header between two --- lines.')
  const doc = parseDocument(header[1], { resolveKnownTags: false, merge: false })
  const issue = doc.errors[0] ?? doc.warnings[0]
  if (issue) throw new Error('Invalid header. ' + issue.message)
  const data = doc.toJS({ maxAliasCount: 0 })
  if (!data || !Object.hasOwn(data, 'title')) throw new Error('Missing title.')
  for (const key of Object.keys(data))
    if (!['title', 'topic', 'note', 'aliases'].includes(key))
      throw new Error('Unsupported key ' + key)
  if (data.topic !== undefined && !topics.includes(data.topic)) throw new Error('Unknown topic.')
  if (data.note !== undefined && !validTermId(data.note)) throw new Error('Invalid question ID.')
  const value = entry(data.title, text.slice(header[0].length), data.aliases)
  return { value, topic: data.topic, note: data.note }
}

export function pairDefinition(id: string, en: Edition, cs: Edition): Definition {
  if (!validTermId(id)) throw new Error('Use lowercase letters, digits and hyphens for the ID.')
  const { topic, note } = en
  if (!topic || !note) throw new Error('Give the topic and note in the English file.')
  if ((cs.topic && cs.topic !== topic) || (cs.note && cs.note !== note))
    throw new Error('The Czech translation has a different topic or note.')
  return { id, topic, note, en: en.value, cs: cs.value }
}

export function formatDefinition(term: Definition, lang: Language) {
  const [title, text, ...aliases] = term[lang]
  const data = {
    title,
    ...(lang === 'en' ? { topic: term.topic, note: term.note } : {}),
    ...(aliases.length ? { aliases } : {}),
  }
  return '---\n' + stringify(data, { lineWidth: 0 }) + '---\n\n' + text + '\n'
}
