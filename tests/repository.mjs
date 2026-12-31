import { readFileSync, readdirSync } from 'node:fs'
import { parseArticle } from '../src/nostr/article.ts'
const folder = new URL('../content/articles/', import.meta.url)
export const articles = readdirSync(folder)
  .filter((name) => name.endsWith('.md'))
  .map((file) => parseArticle(file.slice(0, -3), readFileSync(new URL(file, folder), 'utf8')))
