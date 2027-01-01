// An ordered spine for each independent line of argument. The wording and
// objection links live in the ordinary bilingual articles, including revisions.
const path = (id: string, title: string, question: string, nextLabel: string, slugs: string[]) => ({
  id,
  title,
  question,
  nextLabel,
  href: '#debate/' + id,
  steps: slugs.map((slug) => 'premise-' + slug),
})
export const paths = [
  path(
    'philosophy',
    'Philosophy',
    'What gives anyone the right to use force?',
    'Continue to theory',
    ['reasons', 'standing', 'choice', 'property', 'force', 'authority'],
  ),
  path(
    'theory',
    'Theory',
    'How could markets and law work without a central authority?',
    'Continue to practice',
    ['scarcity', 'value', 'exchange', 'prices', 'liability', 'law'],
  ),
  path(
    'practice',
    'Practice',
    'Who provides essential services, and what if they fail?',
    'Test the conclusion',
    ['comparison', 'provision', 'access', 'spillovers', 'security', 'transition'],
  ),
]
export type DebatePath = (typeof paths)[number]
export const premises = paths.flatMap((p) => p.steps)
export const conclusion = 'premise-conclusion'
export const steps = [...premises, conclusion]
export const pathFor = (id: string) => paths.find((p) => p.steps.includes(id))
export const pathAt = (hash: string) => paths.find((p) => p.href === hash)
export const afterPath = (path: DebatePath) =>
  paths[paths.indexOf(path) + 1]?.href ?? '#read/' + conclusion

// Old /from-property links remain valid. /via-… records intermediate readings
// so a shared link can retrace the same argument without a browser session.
const readerId = /^[a-z0-9][a-z0-9-]{0,79}$/
export function debateTrail(hash: string): string[] {
  if (!hash.startsWith('#read/') || hash.length > 24000) return []
  const [, id, origin, ...via] = hash.split('/')
  if (!readerId.test(id)) return []
  if (steps.includes(id)) {
    return !via.length && (!origin || /^(part-\d+|review|evidence)$/.test(origin)) ? [id] : []
  }
  if (!origin?.startsWith('from-') || via.length > 256) return []
  const root = 'premise-' + origin.slice(5)
  if (!steps.includes(root)) return []
  const trail = [root]
  for (const entry of via) {
    const key = entry.slice(4)
    if (!entry.startsWith('via-') || !readerId.test(key) || steps.includes(key)) return []
    trail.push(key)
  }
  trail.push(id)
  return new Set(trail).size === trail.length ? trail : []
}
export const debateContext = (hash: string) => debateTrail(hash)[0] as string | undefined

export function readingUrl(id: string, hash = globalThis.location?.hash ?? '') {
  const url = '#read/' + id
  if (steps.includes(id)) return url
  const trail = debateTrail(hash)
  if (!trail.length) return url
  // Revisiting an earlier argument unwinds the trail instead of adding cycles.
  const at = trail.indexOf(id)
  const via = trail.slice(1, at < 0 ? undefined : at).slice(-256)
  return url + '/from-' + trail[0].slice(8) + via.map((key) => '/via-' + key).join('')
}
