import './translation-assets.mjs'
import { parseArticle } from '../src/nostr/article.ts'
import { validSlug } from '../src/nostr/events.ts'
import sharp from 'sharp'
import { mkdir, writeFile, readdir, readFile } from 'node:fs/promises'

// Package the original illustrations as compact browser assets.
await mkdir('src/art/web', { recursive: true })
for (const name of ['vienna', 'covers', 'more', 'debates', 'steel', 'brain']) {
  await sharp('src/art/' + name + '.png')
    .resize({ width: name === 'brain' ? 920 : 1240, withoutEnlargement: true })
    .webp({ quality: name === 'brain' ? 86 : 79 })
    .toFile('src/art/web/' + name + '.webp')
}

// Parse bundled manuscripts at build time. The home index needs the fields
// used by syncArticleNotes, without the body and bibliography of each article.
const folder = 'content/articles/'
const articles = await Promise.all(
  (await readdir(folder))
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map(async (file) => {
      const id = file.slice(0, -3)
      if (!validSlug(id)) throw new Error('Reserved or invalid article filename ' + file)
      return parseArticle(id, await readFile(folder + file, 'utf8'))
    }),
)
await writeFile('src/art/web/articles.json', JSON.stringify(articles))
const questions = articles
  .filter((a) => a.brain)
  .map(({ id, brain, notes, tags, level, topic }) => ({ id, brain, notes, tags, level, topic }))
await writeFile('src/art/web/questions.json', JSON.stringify(questions))
