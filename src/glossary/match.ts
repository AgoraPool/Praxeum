import type { Definition } from './types.ts'

export function names(d: Definition) {
  return [d.en[0], ...d.en.slice(2), d.cs[0], ...d.cs.slice(2)]
}

// Match whole Unicode words. Hyphenated variants and ordinary spaces share a
// key. Keep accents in prose, where dropping one may change a word's meaning.
const words = /[\p{L}\p{N}\p{M}_]+/gu
const gap = /^[\s\u00ad\u2010\u2011-]+$/u
const key = (s: string) => s.normalize('NFC').toLowerCase()
export const nameKey = (name: string) => (name.match(words) ?? []).map(key).join(' ')
type Branch = { next: Map<string, Branch>; definition?: Definition; exact?: string }
function branch(): Branch {
  return { next: new Map() }
}
export type Hit = { start: number; end: number; term: Definition }

export function dictionary(entries: Definition[]) {
  const root = branch()
  for (const term of entries) {
    for (const name of names(term)) {
      const parts = name.match(words)
      if (!parts) continue
      let node = root
      for (const part of parts) {
        const k = key(part)
        if (!node.next.has(k)) node.next.set(k, branch())
        node = node.next.get(k)!
      }
      if (node.definition && node.definition !== term)
        throw new Error('Ambiguous glossary term: ' + name)
      const acronym = /^[A-Z]{2,6}$/.test(name)
      if (!node.definition || !acronym) node.exact = acronym ? name : undefined
      node.definition = term
    }
  }
  // The longest available phrase wins. Never turn parts of URLs or email
  // addresses into navigation, even in plain-text relay content.
  return function match(text: string) {
    const hits: Hit[] = []
    const tokens = [...text.matchAll(words)]
    const addresses = /[.:@]/.test(text)
      ? [
          ...text.matchAll(
            /(?:\b(?:https?|nostr|wss?):|[\w.+-]{1,64}@|[\p{L}\d-]{1,63}\.[a-z]{2,63}\b)[^\s<>]*/giu,
          ),
        ]
      : []
    let address = 0
    for (let i = 0; i < tokens.length; i++) {
      const { index: start } = tokens[i]
      while (
        address < addresses.length &&
        start >= addresses[address].index + addresses[address][0].length
      )
        address++
      if (addresses[address] && start >= addresses[address].index) continue
      let node: Branch | undefined = root
      let hit: Hit | undefined
      let last = i,
        end = start
      for (let j = i; j < tokens.length; j++) {
        const token = tokens[j]
        if (addresses[address] && token.index >= addresses[address].index) break
        if (j > i && !gap.test(text.slice(end, token.index))) break
        node = node.next.get(key(token[0]))
        if (!node) break
        end = token.index + token[0].length
        if (node.definition && (!node.exact || text.slice(start, end) === node.exact)) {
          hit = { start, end, term: node.definition }
          last = j
        }
        if (!node.next.size) break
      }
      if (hit) {
        hits.push(hit)
        i = last
      }
    }
    return hits
  }
}
