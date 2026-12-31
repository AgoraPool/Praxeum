// Optional fully offline single file. Only model weights are fetched. The
// embedded executable code is the same pinned runtime as the ordinary app.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import models from '../src/translation/models.json' with { type: 'json' }
const directory = process.env.MODEL_CACHE || '.languages'
await mkdir(directory, { recursive: true })
const tags = []
for (const item of Object.values(models).flatMap(Object.values)) {
  const path = directory + '/' + item.hash
  let data = await readFile(path).catch(() => null)
  if (!data) {
    const response = await fetch(item.url)
    if (!response.ok) throw Error('Cannot fetch ' + item.url)
    data = Buffer.from(await response.arrayBuffer())
  }
  if (data.length !== item.bytes || createHash('sha256').update(data).digest('hex') !== item.hash)
    throw Error('Invalid model ' + item.url)
  await writeFile(path, data)
  tags.push(
    '<script type="application/octet-stream" id="pack-' +
      item.hash +
      '">' +
      gzipSync(data, { level: 6 }).toString('base64') +
      '</script>',
  )
}
const html = await readFile('dist/index.html', 'utf8')
await writeFile('dist/Praxeum-offline.html', html.replace('</body>', tags.join('\n') + '\n</body>'))
