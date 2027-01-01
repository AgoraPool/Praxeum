import type { Article } from '../library/types.ts'
import en from '../art/web/articles.json' with { type: 'json' }
export const repositoryArticles = en as Article[]
