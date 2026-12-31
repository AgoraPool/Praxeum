import models from './models.json'
import type { Language } from '../collection/types'

export type Pair = keyof typeof models
type Config = { sourceLanguage: Language; targetLanguage: Language }
type Native = {
  translate: (s: string, opts: { signal: AbortSignal }) => Promise<string>
  destroy: () => void
}
type Preferences = {
  availability: (config: Config) => Promise<string>
  create: (config: Config) => Promise<Native>
}
type Asset = typeof models.encs.model
type Progress = (loaded: number, total: number) => void
const cacheName = 'praxeum-local-translation-v1'
const native = (globalThis as typeof globalThis & { Translator?: Preferences }).Translator
const config = (pair: Pair): Config =>
  pair === 'encs'
    ? { sourceLanguage: 'en', targetLanguage: 'cs' }
    : { sourceLanguage: 'cs', targetLanguage: 'en' }

export function languageOf(text: string): Language {
  const words = text.toLowerCase().match(/[\p{L}]+/gu) ?? []
  const en = words.filter((w) =>
    /^(the|is|it|a|an|in|to|be|for|and|or|would|who|of|that|from|what|how|are|market|without|with|on|by|if|why|do|does|this|as)$/.test(
      w,
    ),
  ).length
  const cs = words.filter(
    (w) =>
      /[ěščřžýáíéóúůďťň]/.test(w) ||
      /^(co|se|si|je|jsou|ve|na|jak|kdo|podle|bez|nebo|pro|neni|trh|ceny|by|tohle|stat|vlada|penize|kdy|proc|v|do|stavet|dobry|den|ahoj|svoboda)$/.test(
        w,
      ),
  ).length
  return cs > en ? 'cs' : 'en'
}

const offline = (key: string) => document.getElementById('pack-' + key)
const cached = async (item: Asset) => {
  try {
    return await (await caches.open(cacheName)).match(item.url)
  } catch {
    return undefined
  }
}
async function nativeReady(pair: Pair) {
  try {
    return (await native?.availability(config(pair))) === 'available'
  } catch {
    return false
  }
}
export async function downloadSize(pair: Pair) {
  if (pair === active?.pair || (await nativeReady(pair))) return 0
  const sizes = await Promise.all(
    Object.values(models[pair]).map(async (item) =>
      offline(item.hash) || (await cached(item)) ? 0 : item.bytes,
    ),
  )
  return sizes.reduce((n, x) => n + x, 0)
}

function ungzip(base64: string) {
  const raw = atob(base64.trim())
  const bytes = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
  return new Response(
    new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')),
  ).arrayBuffer()
}
async function verified(buf: ArrayBuffer, item: Asset) {
  if (buf.byteLength !== item.bytes) return false
  const digest = await crypto.subtle.digest('SHA-256', buf)
  return (
    Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join('') ===
    item.hash
  )
}
async function loadAsset(item: Asset, signal: AbortSignal, notify: (bytes: number) => void) {
  const embedded = offline(item.hash)
  const local = embedded
    ? await ungzip(embedded.textContent ?? '')
    : await (await cached(item))?.arrayBuffer()
  if (local && (await verified(local, item))) {
    signal.throwIfAborted()
    notify(local.byteLength)
    return local
  }
  const res = await fetch(item.url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
  if (!res.ok || !res.body) throw Error('download')
  const reader = res.body.getReader()
  const buffer = new Uint8Array(item.bytes)
  let offset = 0
  for (;;) {
    const { value, done } = await reader.read()
    if (done) break
    buffer.set(value, offset)
    offset += value.length
    notify(value.length)
  }
  if (offset !== item.bytes || !(await verified(buffer.buffer, item))) throw Error('integrity')
  try {
    await (await caches.open(cacheName)).put(item.url, new Response(buffer))
  } catch {
    /* Storage is optional. */
  }
  return buffer.buffer
}

// A session uses one worker and at most one language pair. Stop CPU work on
// cancellation. Release the model after a period without a translation request.
type Engine = {
  pair: Pair
  translate: (strings: string[], signal: AbortSignal) => Promise<string[]>
  close: () => void
}
let active: Engine | undefined
let timer: number | undefined
function dispose() {
  window.clearTimeout(timer)
  active?.close()
  active = undefined
}
export function stopTranslation() {
  if (loading) loading.abort()
  if (busy) dispose()
}
let loading: AbortController | undefined
let busy = false

async function createWorker(pair: Pair, signal: AbortSignal, progress: Progress): Promise<Engine> {
  const assets = models[pair]
  const total = Object.values(assets).reduce((a, b) => a + b.bytes, 0)
  let received = 0
  const get = (item: Asset) => loadAsset(item, signal, (n) => progress((received += n), total))
  const [binary, { default: runtime }, model, shortlist, vocab] = await Promise.all([
    import('../art/web/translator.b64?raw').then((m) => ungzip(m.default)),
    import('../art/web/bergamot.txt?raw'),
    get(assets.model),
    get(assets.lex),
    get(assets.vocab),
  ])
  signal.throwIfAborted()
  const url = URL.createObjectURL(new Blob([runtime], { type: 'text/javascript' }))
  const worker = new Worker(url)
  URL.revokeObjectURL(url)
  let serial = 0
  let fail: ((err: Error) => void) | undefined
  const close = () => {
    worker.terminate()
    fail?.(new Error('stopped'))
  }
  // The reader issues one batch at a time. Transfer the large input buffers
  // into the worker once instead of cloning them for every paragraph.
  const call = <T>(name: string, args: unknown[], transfers: ArrayBuffer[] = []) =>
    new Promise<T>((resolve, reject) => {
      const id = ++serial
      const timeout = setTimeout(() => {
        close()
      }, 90000)
      function end() {
        clearTimeout(timeout)
        fail = undefined
      }
      fail = (err: Error) => {
        end()
        reject(err)
      }
      worker.onerror = () => fail?.(new Error('worker'))
      worker.onmessage = ({ data }) => {
        if (id !== data.id) return
        end()
        if (data.error) reject(new Error(data.error.message))
        else resolve(data.result)
      }
      worker.postMessage({ id, name, args }, transfers)
    })
  const { sourceLanguage: from, targetLanguage: to } = config(pair)
  const direction = { from, to }
  signal.addEventListener('abort', close, { once: true })
  try {
    await call('initialize', [{ cacheSize: 4096, binary }], [binary])
    await call(
      'loadTranslationModel',
      [direction, { model, shortlist, vocabs: [vocab] }],
      [model, shortlist, vocab],
    )
  } catch (e) {
    close()
    throw e
  } finally {
    signal.removeEventListener('abort', close)
  }
  return {
    pair,
    close,
    async translate(strings) {
      const result = await call<{ target: { text: string } }[]>('translate', [
        {
          models: [direction],
          texts: strings.map((text) => ({ text, html: false, qualityScores: false })),
        },
      ])
      return result.map((r) => r.target.text)
    },
  }
}

async function start(pair: Pair, signal: AbortSignal, progress: Progress): Promise<Engine> {
  if (active?.pair === pair) return active
  dispose()
  if (native && (await nativeReady(pair))) {
    signal.throwIfAborted()
    try {
      const session = await native.create(config(pair))
      if (signal.aborted) {
        session.destroy()
        signal.throwIfAborted()
      }
      return {
        pair,
        close: () => session.destroy(),
        translate: (lines, s) =>
          Promise.all(lines.map((line) => session.translate(line, { signal: s }))),
      }
    } catch {
      signal.throwIfAborted()
    }
  }
  return createWorker(pair, signal, progress)
}

// Cache only a bounded set of public reading passages in memory. Pasted
// text never goes to the persistent model cache.
const memory = new Map<string, string>()
export async function translate(
  pair: Pair,
  lines: string[],
  remember: boolean,
  progress: Progress,
  add: (text: string, index: number) => void,
) {
  stopTranslation()
  const controller = (loading = new AbortController())
  const signal = controller.signal
  busy = true
  window.clearTimeout(timer)
  try {
    let i = 0
    while (i < lines.length) {
      signal.throwIfAborted()
      const key = pair + lines[i]
      const known = remember && memory.get(key)
      if (known) {
        add(known, i++)
        continue
      }
      if (!active || active.pair !== pair) {
        const session = await start(pair, signal, progress)
        if (signal.aborted) {
          session.close()
          signal.throwIfAborted()
        }
        active = session
      }
      const batch = [lines[i]]
      // Finish the first heading promptly, then group short paragraphs.
      while (
        i > 0 &&
        i + batch.length < lines.length &&
        batch.length < 5 &&
        batch.join('').length + lines[i + batch.length].length < 850
      )
        batch.push(lines[i + batch.length])
      const results = await active.translate(batch, signal)
      signal.throwIfAborted()
      if (results.length !== batch.length) throw Error('incomplete')
      for (const text of results) {
        if (!text.trim()) throw Error('empty')
        if (remember) {
          memory.set(pair + lines[i], text)
          if (memory.size > 600) memory.delete(memory.keys().next().value!)
        }
        add(text, i++)
      }
    }
  } catch (e) {
    if (signal.aborted) return
    controller.abort()
    dispose()
    throw e
  } finally {
    if (loading === controller) {
      busy = false
      loading = undefined
      timer = window.setTimeout(dispose, 180000)
    }
  }
}
