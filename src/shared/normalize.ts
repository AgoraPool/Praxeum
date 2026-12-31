export function normalize(q: string) {
  return q
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}
const stopwords = new Set(
  'a and was are were would does it do the without how when what which is why solution solutions arent isnt gov government similar question subjects build at did to of who for can could in if this about with on or be by as similar you tell me explain than there'.split(
    ' ',
  ),
)
export function tokens(q: string) {
  const raw = normalize(q).split(' ').filter(Boolean)
  const relevant = raw.filter((t) => !stopwords.has(t))
  return [...new Set(relevant.length ? relevant : raw)]
}
