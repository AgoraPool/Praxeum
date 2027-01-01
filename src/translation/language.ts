import { coreCs } from './coreCs'
import type { Language } from '../collection/types'
import './language.css'

const key = 'praxeum.language'
let language: Language = 'en'
try {
  if ((localStorage.getItem(key) ?? localStorage.getItem('praxeum.collection.language')) === 'cs')
    language = 'cs'
} catch {}

export function languageSwitch() {
  const button = (code: Language, label: string, name: string) =>
    `<button type="button" lang="${code}" data-lang="${code}" aria-pressed="${code === language}" aria-label="${name}" title="${name} (T)">${label}</button>`
  return `<div id="translate" class="languages" role="group" aria-label="Jazyk / Language" translate="no">${button('cs', 'CZ', 'Čeština')}<span aria-hidden="true">/</span>${button('en', 'ENG', 'English')}</div>`
}

const status = document.createElement('div')
status.id = 'language-message'
status.setAttribute('role', 'status')
status.setAttribute('translate', 'no')
let messageTimer = 0
function message(text = '', retry?: () => void) {
  clearTimeout(messageTimer)
  status.textContent = text
  if (retry) {
    const button = document.createElement('button')
    button.textContent = language === 'cs' ? 'Zkusit znovu' : 'Retry'
    button.onclick = () => {
      message()
      retry()
    }
    status.append(button)
    messageTimer = window.setTimeout(() => message(), 9000)
  }
}

let czech: typeof import('./czech') | undefined
let loading: Promise<void> | undefined
export function loadCzech(): Promise<void> | undefined {
  if (language !== 'cs' || czech) return
  return (loading ??= import('./czech')
    .then((module) => {
      czech = module
      if (language === 'cs') {
        localize()
      }
    })
    .catch(() => {
      loading = undefined
      if (language === 'cs') message('Český překlad se nepodařilo načíst.', loadCzech)
    }))
}

const normalize = (s: string) => s.trim().replace(/\s+/g, ' ')
function lookup(s: string) {
  return Object.hasOwn(coreCs, s) ? coreCs[s] : czech?.translateCzech(s)
}
export function searchCzech(s: string) {
  return language === 'cs' ? (lookup(normalize(s)) ?? '') : ''
}

const skip = [
  '[translate="no"]',
  '[data-defined]',
  'script',
  'style',
  '[contenteditable]',
  'pre',
  'code',
  'kbd',
  'math',
  '.katex',
  '.code-head',
  '#file',
  '#theorem',
  '.lemmas',
  '.wordmark',
  '.author-npub',
  '.comment-author',
  '[href^="nostr:"]',
  '.citation > span',
  '.citation > a',
  '.source-byline',
  '.case-source small',
  '.archive-author',
  '.archive-description > span',
  '.folio-original',
  '.folio-references dl',
  '.study-passage > span',
  '.saved-notes a[href^="#collection/"]',
  '.link-hint',
  '#key-sequence',
].join(',')
const attributes = ['aria-label', 'aria-valuetext', 'alt', 'placeholder', 'title']
type Version = { source: string; shown: string }
const originals = new WeakMap<Text, Version>()
const labels = new WeakMap<Element, Map<string, Version>>()
// The source is always the renderer's latest value. Never retranslate the
// previous output or change values that serve as identifiers in event handlers.
function format(source: string, translation?: string) {
  if (!translation) return source
  return (
    source.slice(0, source.length - source.trimStart().length) +
    translation +
    source.slice(source.trimEnd().length)
  )
}
function updateLabels(el: Element) {
  if (el.closest(skip)) return
  let attrs = labels.get(el)
  for (const name of attributes) {
    const value = el.getAttribute(name)
    if (!value) continue
    const saved = attrs?.get(name)
    const source = saved?.shown === value ? saved.source : value
    const shown = language === 'cs' ? format(source, lookup(normalize(source))) : source
    if (value === shown) continue
    if (!attrs) labels.set(el, (attrs = new Map()))
    attrs.set(name, { source, shown })
    el.setAttribute(name, shown)
  }
}

let worker: typeof import('./engine') | undefined
let revision = 0
let working = false
const queue = new Map<Text, string>()
// Enrich the finished text while the translation observer is paused.
// The original Text objects must survive a language change, including their
// source strings and the worker's references to untranslated passages.
let enrichment:
  | { reset(): void; visit(node: Node, pending: ReadonlyMap<Text, string>): void }
  | undefined
export function enrichText(hooks: NonNullable<typeof enrichment>) {
  enrichment = hooks
}
function cancel() {
  revision++
  queue.clear()
  worker?.stopTranslation()
  working = false
  message()
}
// New repository text, signed articles and public comments have no prebuilt
// entry. Batch those through the existing on-device worker in the background.
async function processQueue() {
  if (working || !queue.size) return
  working = true
  const run = revision
  let batch: [Text, string][] = []
  try {
    worker ??= await import('./engine')
    while (run === revision && queue.size) {
      const tasks = (batch = [...queue].filter(
        ([node, source]) => node.isConnected && node.data === source,
      ))
      queue.clear()
      if (!tasks.length) break
      const lines = tasks.map(([, source]) => source.trim())
      const pair = language === 'cs' ? 'encs' : 'csen'
      await worker.translate(
        pair,
        lines,
        true,
        (n, total) => {
          if (run === revision)
            message(
              (language === 'cs' ? 'Načítání překladu' : 'Loading translation') +
                ' · ' +
                Math.round((100 * n) / total) +
                '%',
            )
        },
        (result, i) => {
          if (run !== revision) return
          message()
          const [node, source] = tasks[i]
          if (!node.isConnected || node.data !== source) return
          const shown = format(source, result)
          originals.set(node, { source, shown })
          node.data = shown
          if (node.parentElement?.matches('h1')) title()
        },
      )
    }
  } catch {
    if (run === revision) {
      // The on-device pack may be unavailable offline. Link the original prose too.
      const fallback = [...batch, ...queue]
      queue.clear()
      for (const [node, source] of fallback)
        if (node.isConnected && node.data === source) enrichment?.visit(node, queue)
      message(
        language === 'cs'
          ? 'Překlad není dostupný. Zobrazen je originál.'
          : 'Translation unavailable. Showing the original.',
        localize,
      )
    }
  } finally {
    if (run === revision) working = false
  }
}

function updateText(node: Text) {
  const el = node.parentElement
  if (!el || el instanceof HTMLTextAreaElement || el.closest(skip)) return
  const saved = originals.get(node)
  if (!saved && !node.data.trim()) return
  const source = saved?.shown === node.data ? saved.source : node.data
  const text = normalize(source)
  const segment =
    language === 'cs' && el.closest('.node-columns article p, #map-center p')?.querySelector('a')
      ? czech?.linkedSegments.get(source)
      : undefined
  if (segment === undefined && !saved && !el.hasAttribute('data-cs') && !/[a-zá-ž]/iu.test(text))
    return
  const original = el.getAttribute('data-written') ?? 'en'
  let shown = source
  if (original !== language) {
    const translation = language === 'cs' ? (el.getAttribute('data-cs') ?? lookup(text)) : undefined
    if (segment !== undefined) shown = segment
    else if (translation) shown = format(source, translation)
    else if (el.hasAttribute('data-written') && (language === 'en' || czech)) {
      if (saved?.source === source && saved.shown !== source && saved.shown === node.data) return
      queue.set(node, source)
    }
  }
  if (node.data === shown) return
  if (el instanceof HTMLOptionElement && !el.hasAttribute('value')) el.value = el.value
  originals.set(node, { source, shown })
  node.data = shown
}
const labeled = attributes.map((a) => '[' + a + ']').join(',')
function visit(node: Node) {
  if (!node.isConnected) return
  if (node instanceof Text) return updateText(node)
  if (!(node instanceof Element) || node.matches(skip)) return
  if (node.matches(labeled)) updateLabels(node)
  node.querySelectorAll(labeled).forEach(updateLabels)
  const texts = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
  while (texts.nextNode()) updateText(texts.currentNode as Text)
}
function title() {
  const heading = document.querySelector('main h1,#model-title')
  if (heading) document.title = heading.textContent + ' · Praxeum'
}
function observe() {
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: attributes,
  })
}
// Work only on changed subtrees. Chart redraws, result lists, relay events and
// dialogs all use the same code, without replacing their interactive DOM.
const observer = new MutationObserver((records) => {
  observer.disconnect()
  try {
    let headingChanged = false
    for (const r of records) {
      if (r.type === 'attributes') {
        if (language === 'cs') updateLabels(r.target as Element)
        continue
      }
      for (const node of r.type === 'characterData' ? [r.target] : r.addedNodes) {
        if (!node.isConnected) continue
        if (language === 'en') {
          if (node instanceof Element) {
            if (node.matches('[data-written="cs"]')) visit(node)
            else node.querySelectorAll('[data-written="cs"]').forEach(visit)
          } else if (node.parentElement?.matches('[data-written="cs"]')) visit(node)
          enrichment?.visit(node, queue)
          continue
        }
        visit(node)
        enrichment?.visit(node, queue)
        if (
          node.parentElement?.closest('h1,#model-title') ||
          (node instanceof Element &&
            (node.matches('h1,#model-title') || node.querySelector('h1,#model-title')))
        )
          headingChanged = true
      }
    }
    if (headingChanged) title()
    if (
      language === 'cs' &&
      !czech &&
      document.querySelector('dialog[open]:not(.navigation-modal,.keys-modal),[data-written]')
    )
      void loadCzech()
    void processQueue()
  } finally {
    observe()
  }
})
export function localize() {
  observer.disconnect()
  try {
    enrichment?.reset()
    if (language === 'cs' && !czech && document.querySelector('[data-written]')) void loadCzech()
    visit(document.body)
    enrichment?.visit(document.body, queue)
    title()
  } finally {
    observe()
  }
  void processQueue()
}
function choose(next: Language) {
  if (next === language) return
  cancel()
  language = next
  document.documentElement.lang = language
  try {
    localStorage.setItem(key, language)
  } catch {}
  for (const button of document.querySelectorAll<HTMLElement>('#translate [data-lang]'))
    button.setAttribute('aria-pressed', String(button.dataset.lang === language))
  window.dispatchEvent(new Event('praxeum-language'))
  localize()
  if (!document.body.classList.contains('at-home') || document.querySelector('[data-written]'))
    void loadCzech()
}
export function installLanguage() {
  document.documentElement.lang = language
  document.body.append(status)
  document.getElementById('site-header')!.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-lang]')
    if (button) choose(button.dataset.lang === 'cs' ? 'cs' : 'en')
  })
  window.addEventListener('hashchange', cancel)
  observe()
}
