import entries from '../art/web/books.json' with { type: 'json' }

export type Section = {
  id: string
  title: string
  original: string
  locator: string
  references?: Record<string, string[]>
}

const sections = entries.map(({ id, title, original, locator, references }) => ({
  id,
  title,
  original,
  locator,
  ...(references ? { references } : {}),
})) as Section[]
export const urzaSections = sections.filter((s) => s.id.startsWith('U'))
export const rothbardSections = sections.filter((s) => s.id.startsWith('R'))
export function isFaq(id: string) {
  return id.startsWith('U') && Number(id.slice(1)) >= 195 && Number(id.slice(1)) <= 218
}
