import type { Article } from '../library/types'
import compiled from '../art/web/articles.json'
import { parseArticle } from './article'
import { validSlug } from './events'

function devArticles() {
  const files = import.meta.glob<string>('../../content/articles/*.md', {
    eager: true,
    query: '?raw',
    import: 'default',
  })
  return Object.entries(files).map(([path, markdown]) => {
    const id = path.split('/').pop()!.slice(0, -3)
    if (!validSlug(id)) throw new Error('Reserved or invalid article filename ' + id)
    return parseArticle(id, markdown)
  })
}
export const repositoryArticles: Article[] = import.meta.env.DEV
  ? devArticles()
  : (compiled as Article[])
