import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'

// Bundle the MPL-2.0 Bergamot worker in the standalone file. Replace its two
// relative requests so the worker also works on file: and under a subpath.
const from = 'node_modules/@browsermt/bergamot-translator/worker/'
const target = 'src/art/web/'
await mkdir(target, { recursive: true })
const [worker, bindings, wasm] = await Promise.all([
  readFile(from + 'translator-worker.js', 'utf8'),
  readFile(from + 'bergamot-translator-worker.js', 'utf8'),
  readFile(from + 'bergamot-translator-worker.wasm'),
])
const fetchWasm = "await self.fetch(new URL('./bergamot-translator-worker.wasm', self.location))"
const loadBindings = "self.importScripts('bergamot-translator-worker.js');"
if (!worker.includes(fetchWasm) || !worker.includes(loadBindings))
  throw Error('Check Bergamot worker version')
const code =
  worker
    .replace(
      fetchWasm,
      "new Response(this.options.binary, {headers:{'Content-Type':'application/wasm'}})",
    )
    .replace(loadBindings, 'loadBergamot(Module);') +
  // Emscripten uses the global receiver of a non-strict function to bind
  // exports. Keep the glue outside the worker class (strict mode).
  '\nfunction loadBergamot(Module){\n' +
  bindings +
  '\n}\n'
await writeFile(target + 'bergamot.txt', code)
await writeFile(target + 'translator.b64', gzipSync(wasm, { level: 9 }).toString('base64'))
