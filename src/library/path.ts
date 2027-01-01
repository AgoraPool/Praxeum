// The only ordering is here. Titles and links come from ordinary bilingual
// Markdown articles, including any signed edition in the reader's language.
export const premises = ['value', 'choice', 'property', 'exchange', 'force', 'law'].map(
  (slug) => 'premise-' + slug,
)
export const conclusion = 'premise-conclusion'
export const steps = [...premises, conclusion]

// Keep the chosen point in the URL while following an objection. A shared
// link works in a new tab without storing or inferring the reader's views.
export function debateContext(hash: string) {
  const [, id, from] =
    /^#read\/([a-z0-9-]+)(?:\/(?:from-([a-z0-9-]+)|part-\d+|review|evidence))?$/.exec(hash) ?? []
  if (steps.includes(id)) return id
  if (from && steps.includes('premise-' + from)) return 'premise-' + from
  return undefined
}

export function readingUrl(id: string, hash = globalThis.location?.hash ?? '') {
  const premise = debateContext(hash)
  return '#read/' + id + (premise && !steps.includes(id) ? '/from-' + premise.slice(8) : '')
}
