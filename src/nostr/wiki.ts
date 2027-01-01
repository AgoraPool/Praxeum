import type { EventTemplate } from 'nostr-tools/pure'
import type { Definition } from '../glossary/types.ts'
import { entry, validTermId } from '../glossary/entry.ts'
import { topics } from '../library/types.ts'
import { SITE, seconds } from './constants.ts'

export const WIKI = 30818

/** NIP-54 addresses use the displayed title, including its non-ASCII letters. */
export function wikiSlug(title: string): string {
  const d = title
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\p{White_Space}\uFEFF]+/gu, '-')
    .replace(/[^\p{L}\p{M}\p{N}-]/gu, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .normalize('NFC')
  if (!d) throw new Error('Empty NIP-54 address for ' + title)
  return d
}

// Each definition is a literal paragraph. Avoid accidental Djot links,
// emphasis, raw markup, lists and smart punctuation in future entries.
function paragraph(text: string) {
  const line = text.trim().replace(/\s+/gu, ' ')
  if (!line) throw new Error('Empty wiki definition')
  return line
    .replace(/[\\`*_^~[\]{}<>#|!$:+@&"'=]|-(?=-)|\.(?=\.)/g, '\\$&')
    .replace(/^(\d*)([-.)])(?=\s)/, '$1\\$2')
}

type Language = 'en' | 'cs'

export function wikiTemplates(
  definitions: readonly Definition[],
  now = seconds(),
): EventTemplate[] {
  const used = new Set<string>()
  const templates: EventTemplate[] = []
  for (const term of definitions) {
    // A publisher gets only one replaceable event per d, even across languages.
    const groups = new Map<string, Language[]>()
    for (const language of ['en', 'cs'] as const) {
      if (term.only && term.only !== language) continue
      const d = wikiSlug(term[language][0])
      const languages = groups.get(d) ?? []
      languages.push(language)
      groups.set(d, languages)
    }
    for (const [d, languages] of groups) {
      if (used.has(d)) throw new Error('Duplicate NIP-54 address: ' + d)
      used.add(d)
      const title = term[languages[0]][0]
      const aliases = new Set<string>()
      const paragraphs = languages.map((language) => {
        const [name, text, ...variants] = term[language]
        if (name !== title) aliases.add(name)
        for (const alias of variants) if (alias !== title) aliases.add(alias)
        const body = paragraph(text)
        if (languages.length === 1) return body
        return (language === 'en' ? 'English — ' : 'Česky — ') + body
      })
      templates.push({
        kind: WIKI,
        created_at: now,
        content: paragraphs.join('\n\n'),
        tags: [
          ['d', d],
          ['title', title],
          ['t', SITE],
          ['term-id', term.id],
          ['topic', term.topic],
          ['question', term.note],
          ...languages.map((language) => ['lang', language]),
          ...[...aliases].map((alias) => ['alias', alias]),
          // Preserve language-specific spelling and aliases even when both
          // translations normalize to the same replaceable NIP-54 address.
          ...(languages.length === 2
            ? languages.flatMap((lang) => [
                ['term-title', lang, term[lang][0]],
                ...term[lang].slice(2).map((alias) => ['term-alias', lang, alias]),
              ])
            : []),
        ],
      })
    }
  }
  return templates
}

export type WikiEdition = Pick<Definition, 'id'> & Partial<Omit<Definition, 'id'>>

// checked() verifies signatures and wire limits in the feed before this
// parser sees an event. Only accept the site's literal-paragraph wiki format.
export function asWiki(event: EventTemplate): WikiEdition | undefined {
  if (event.kind !== WIKI || event.content.length > 10_000) return
  const fields = (name: string) => event.tags.filter(([key]) => key === name)
  const one = (name: string) => {
    const rows = fields(name)
    if (rows.length > 1 || (rows.length && rows[0].length !== 2))
      throw new Error('Ambiguous wiki metadata')
    return rows[0]?.[1]
  }
  try {
    const id = one('term-id')
    const title = one('title')
    const d = one('d')
    const note = one('question')
    const topic = one('topic') as Definition['topic'] | undefined
    const labels = fields('lang')
    if (labels.some((row) => row.length !== 2 || !['en', 'cs'].includes(row[1]))) return
    const languages = labels.map(([, lang]) => lang).join(',')
    if (
      !validTermId(id) ||
      !title ||
      !d ||
      d !== wikiSlug(title) ||
      !fields('t').some(([, value]) => value === SITE) ||
      (topic !== undefined && !topics.includes(topic)) ||
      (note !== undefined && !validTermId(note)) ||
      !['en', 'cs', 'en,cs'].includes(languages)
    )
      return
    const result: WikiEdition = { id, topic, note }
    const parts = event.content.split('\n\n')
    const bilingual = languages === 'en,cs'
    if (parts.length !== (bilingual ? 2 : 1)) return
    for (const lang of ['en', 'cs'] as const) {
      if (!bilingual && languages !== lang) continue
      const part = parts[bilingual && lang === 'cs' ? 1 : 0]
      const prefix = bilingual ? (lang === 'en' ? 'English — ' : 'Česky — ') : ''
      if (!part.startsWith(prefix)) return
      const written = part.slice(prefix.length)
      const text = written.replace(/\\(.)/gu, '$1')
      if (paragraph(text) !== written) return
      const named = fields('term-title').filter(([, code]) => code === lang)
      if (named.length > 1) return
      const name = named[0]?.[2] ?? title
      if (wikiSlug(name) !== d) return
      const aliases = named.length
        ? fields('term-alias')
            .filter(([, code]) => code === lang)
            .map(([, , a]) => a)
        : fields('alias').map(([, a]) => a)
      result[lang] = entry(name, text, aliases)
    }
    return result
  } catch {
    return
  }
}
