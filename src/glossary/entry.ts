import type { Entry } from './types.ts'

export function validTermId(id: unknown): id is string {
  return typeof id === 'string' && id.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)
}

// Keep the accepted spelling in sync with the word matcher. Silently
// dropping punctuation here would turn an alias such as "a/b" into "a b".
export function entry(title: unknown, text: unknown, aliases: unknown = []): Entry {
  if (!Array.isArray(aliases) || aliases.length > 64)
    throw new Error('Use a list of up to 64 aliases.')
  const names = [title, ...aliases].map((s) => {
    if (
      typeof s !== 'string' ||
      s.length > 160 ||
      !/^[\p{L}\p{M}\p{N}]+(?:[ \u2010\u2011-][\p{L}\p{M}\p{N}]+)*$/u.test(s)
    )
      throw new Error('Use letters, numbers, spaces and hyphens in the title and aliases.')
    return s
  })
  if (new Set(names).size !== names.length) throw new Error('Repeating a title or alias.')
  if (
    typeof text !== 'string' ||
    !text.trim() ||
    text.length > 2400 ||
    /\n\s*\n|[<>\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text.trim())
  )
    throw new Error('Write the definition as one plain paragraph of up to 2,400 characters.')
  return [names[0], text.trim().replace(/\s+/gu, ' '), ...names.slice(1)]
}
