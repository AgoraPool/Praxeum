import type { EventTemplate } from 'nostr-tools/pure'
import type { Definition } from '../glossary/types.ts'
import { SITE, seconds } from './events.ts'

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
          ...languages.map((language) => ['lang', language]),
          ...[...aliases].map((alias) => ['alias', alias]),
        ],
      })
    }
  }
  return templates
}
