import './translation-assets.mjs'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// Package the original illustrations as compact browser assets.
await mkdir('src/art/web', { recursive: true })
for (const name of ['vienna', 'covers', 'more', 'debates', 'steel', 'brain']) {
  await sharp('src/art/' + name + '.png')
    .resize({ width: name === 'brain' ? 920 : 1240, withoutEnlargement: true })
    .webp({ quality: name === 'brain' ? 86 : 79 })
    .toFile('src/art/web/' + name + '.webp')
}
