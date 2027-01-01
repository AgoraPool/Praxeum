import './live'
import { enrichText } from '../translation/language'
import { definitionById, findTerms, termUrl } from './index'
import './links.css'

const original = new WeakMap<Element, Text>()
const prose =
  'p,h1,h2,h3,h4,h5,h6,blockquote,dd,dt,li,td,th,figcaption,caption,small,.lead,.annotation,.claim-study strong,.manual,.comment-text,.briefing,.case-feedback,.archive-locator'
const skip =
  'a,button,summary,form,input,textarea,select,script,style,pre,code,kbd,samp,svg,math,nav,[contenteditable],[aria-hidden=true],[data-defined],[data-no-definitions],.katex,.studio,.contents,.node-tags,.source-byline,.archive-author,.writer,.edition,.comment-author,.folio-original,.folio-references,.study-passage>span,.source-locator,.signature,.citation>span,.proof-code'
function decorate(node: Text, pending: ReadonlyMap<Text, string>) {
  const el = node.parentElement
  if (!el || pending.has(node) || node.length < 2 || !el.closest(prose) || el.closest(skip)) return
  const hits = findTerms(node.data).filter(
    (h) => termUrl(h.term.id) !== location.hash && location.hash !== '#definitions/' + h.term.id,
  )
  if (!hits.length) return
  // Keep the text independent of rules for UI labels such as #map-center span.
  const wrapper = document.createElement('glossary-text')
  wrapper.dataset.defined = ''
  original.set(wrapper, node)
  let offset = 0
  for (const { start, end, term } of hits) {
    wrapper.append(node.data.slice(offset, start))
    const link = document.createElement('a')
    link.className = 'definition-link'
    link.href = termUrl(term.id)
    link.dataset.term = term.id
    link.textContent = node.data.slice(start, end)
    wrapper.append(link)
    offset = end
  }
  wrapper.append(node.data.slice(offset))
  node.replaceWith(wrapper)
}

function refreshTerms() {
  const list = document.querySelector<HTMLDetailsElement>('.reader .reading-terms')
  if (!list) return
  const ids = new Set(
    Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        '.reader-layout > article .definition-link:not(#comments *)',
      ),
      (a) => a.dataset.term!,
    ),
  )
  const lang = document.documentElement.lang === 'cs' ? 'cs' : 'en'
  list.hidden = !ids.size
  list.querySelector('small')!.textContent = String(ids.size)
  list.querySelector('div')!.replaceChildren(
    ...Array.from(ids, (id) => {
      const a = document.createElement('a')
      a.href = termUrl(id)
      a.textContent = definitionById.get(id)![lang][0]
      return a
    }),
  )
}

let refreshQueued = false
function visit(node: Node, pending: ReadonlyMap<Text, string>) {
  if (node instanceof Text) {
    const translated = node.parentElement?.closest(
      '.reader-layout article [data-written]:not(#comments *)',
    )
    decorate(node, pending)
    if (translated && !refreshQueued) {
      refreshQueued = true
      queueMicrotask(() => {
        refreshQueued = false
        refreshTerms()
      })
    }
    return
  }
  if (!(node instanceof HTMLElement) || !node.isConnected || node.closest(skip)) return
  // Skip whole controls, charts and result links. Collect before replacing
  // so TreeWalker cannot re-enter a link or lose the next text node.
  const text: Text[] = []
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      if (n instanceof Element)
        return n.matches(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP
      return n.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
    },
  })
  while (walker.nextNode()) text.push(walker.currentNode as Text)
  for (const t of text) decorate(t, pending)
  if (node.querySelector('.reading-terms')) refreshTerms()
}

const tip = document.createElement('aside')
tip.id = 'definition-tip'
tip.hidden = true
tip.setAttribute('role', 'tooltip')
tip.translate = false
document.body.append(tip)
let active: HTMLAnchorElement | undefined
let timer = 0
function hide() {
  clearTimeout(timer)
  active?.removeAttribute('aria-describedby')
  active = undefined
  tip.hidden = true
}
function position() {
  if (!active?.isConnected) return hide()
  const r = active.getBoundingClientRect()
  if (r.bottom < 0 || r.top > innerHeight) return hide()
  const margin = 12,
    above = r.top - tip.offsetHeight - 8,
    below = r.bottom + 8
  const top = above >= margin ? above : below
  tip.style.top = Math.max(margin, Math.min(top, innerHeight - margin - tip.offsetHeight)) + 'px'
  tip.style.left =
    Math.max(
      margin,
      Math.min(r.left + (r.width - tip.offsetWidth) / 2, innerWidth - margin - tip.offsetWidth),
    ) + 'px'
}
function show(link: HTMLAnchorElement) {
  clearTimeout(timer)
  if (active === link) return
  hide()
  const d = definitionById.get(link.dataset.term!)
  if (!d) return
  const host = link.closest('dialog[open]') ?? document.body
  if (tip.parentElement !== host) host.append(tip)
  active = link
  const [name, meaning] = d[document.documentElement.lang === 'cs' ? 'cs' : 'en']
  const title = document.createElement('strong')
  title.textContent = name
  tip.replaceChildren(title, meaning)
  tip.hidden = false
  position()
  link.setAttribute('aria-describedby', tip.id)
}
function target(event: Event) {
  return (
    event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a.definition-link')
  )
}
document.addEventListener('pointerover', (event) => {
  if (event.pointerType === 'touch') return
  const el = target(event)
  if (el) show(el)
})
document.addEventListener('pointerout', (event) => {
  if (active && target(event) === active) timer = window.setTimeout(hide, 180)
})
tip.onpointerenter = () => clearTimeout(timer)
tip.onpointerleave = hide
document.addEventListener('focusin', (event) => {
  const el = target(event)
  if (el) show(el)
})
document.addEventListener('focusout', (event) => {
  if (target(event) === active) hide()
})
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && active) hide()
})
window.addEventListener(
  'scroll',
  () => {
    if (active) position()
  },
  true,
)
window.addEventListener('resize', () => {
  if (active) position()
})
window.addEventListener('hashchange', hide)
enrichText({
  reset() {
    hide()
    for (const wrapper of document.querySelectorAll('[data-defined]')) {
      const text = original.get(wrapper)
      if (text) wrapper.replaceWith(text)
    }
  },
  visit,
})
