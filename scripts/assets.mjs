import './translation-assets.mjs'
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

// Package the original illustrations as compact browser assets.
await mkdir('src/art/web', { recursive: true })
for (const name of ['vienna', 'covers', 'more', 'debates', 'steel', 'brain']) {
  await sharp('src/art/' + name + '.png')
    .webp({ quality: 86 })
    .toFile('src/art/web/' + name + '.webp')
}
