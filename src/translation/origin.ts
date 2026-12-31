import type { Language } from '../collection/types'

// Signed events may arrive in either language. Estimate once per article
// rather than deciding the language of a heading from a single proper noun.
export function languageOf(text: string): Language {
  const words = text.toLowerCase().match(/[\p{L}]+/gu) ?? []
  const en = words.filter((w) =>
    /^(the|is|it|a|an|in|to|be|for|and|or|would|who|of|that|from|what|how|are|market|without|with|on|by|if|why|do|does|this|as)$/.test(
      w,
    ),
  ).length
  const cs = words.filter(
    (w) =>
      /[ěščřžýáíéóúůďťň]/.test(w) ||
      /^(co|se|si|je|jsou|ve|na|jak|kdo|podle|bez|nebo|pro|neni|trh|ceny|by|tohle|stat|vlada|penize|kdy|proc|v|do|stavet|dobry|den|ahoj|svoboda)$/.test(
        w,
      ),
  ).length
  return cs > en ? 'cs' : 'en'
}

export function written(text: string) {
  return `data-written="${languageOf(text)}"`
}
