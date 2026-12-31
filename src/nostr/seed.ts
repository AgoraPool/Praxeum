import { parseArticle } from './article'
import { validSlug } from './events'

const files = import.meta.glob<string>('../../content/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})
export const repositoryArticles = Object.entries(files).map(([path, markdown]) => {
  const id = path.split('/').pop()!.slice(0, -3)
  if (!validSlug(id)) throw new Error('Reserved or invalid article filename ' + id)
  return parseArticle(id, markdown)
})
