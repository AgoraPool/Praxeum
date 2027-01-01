// GitHub Pages serves main:/ without a Node build step. Install just the
// tested static entry and its relative assets, leaving source files alone.
import { copyFile, mkdir, readFile, readdir, unlink } from 'node:fs/promises'

const source = 'dist/site'
const html = await readFile(source + '/index.html', 'utf8')
const files = new Set(await readdir(source + '/assets'))
const entry = html.match(/<script[^>]+src="\.\/assets\/([^"]+\.js)"/)?.[1]
if (!files.has(entry) || html.includes('main.ts')) throw Error('Missing compiled Pages entry')

await mkdir('assets', { recursive: true })
for (const name of files) await copyFile(source + '/assets/' + name, 'assets/' + name)
await copyFile(source + '/index.html', 'index.html')
// Remove only obsolete Vite outputs with a content hash.
for (const name of await readdir('assets')) {
  if (!files.has(name) && /-[\w-]{8}\.[a-z0-9]+$/i.test(name)) await unlink('assets/' + name)
}
console.log('Prepared index.html and', files.size, 'assets for the root of main.')
