import { $, icon } from '../shared/ui'
import { modal, dialog } from '../proofs/reference'
import { downloadSize, languageOf, stopTranslation, translate, type Pair } from './engine'
import './panel.css'

function reading() {
  // Translate only the reading. Exclude signatures, citations, discussion,
  // proof code, editable drafts and navigation, even after a live revision.
  const selector = [
    '.node-columns article > h1',
    '.node-columns article > .first-claim',
    '.node-columns article > section > :is(h2,p)',
    '.reader article > h1',
    '.reader article > .lead',
    '.reader article > section[id^="part-"] > :is(h2,p)',
    '.study-page article > :is(h1,.study-intro)',
    '.study-page article > section:not(.study-sources) > :is(h2,p)',
    '.archive-record > h1',
    '.archive-record .archive-body section > :is(h2,p)',
    '#folio-body > :is(h2,h3,p:not(.folio-original))',
  ].join(',')
  return Array.from(document.querySelectorAll<HTMLElement>(selector))
    .map((el) => el.innerText.trim())
    .filter(Boolean)
    .join('\n\n')
}
function segments(s: string) {
  const blocks: string[] = []
  for (let line of s.trim().split(/\n+/)) {
    line = line.trim()
    while (line.length > 1100) {
      const part = line.slice(0, 1100)
      const end = Math.max(part.lastIndexOf('. '), part.lastIndexOf('? '), part.lastIndexOf('! '))
      let at = end > 300 ? end + 1 : part.lastIndexOf(' ')
      if (at < 1) at = 1100
      blocks.push(line.slice(0, at))
      line = line.slice(at).trim()
    }
    if (line) blocks.push(line)
  }
  return blocks
}
export function openTranslate() {
  const initial = reading()
  let page = !!initial
  let pair: Pair = languageOf(initial) === 'cs' ? 'csen' : 'encs'
  let run = 0,
    working = false
  modal(
    'language',
    'English ↔ Čeština',
    `<section class="translator">
    ${initial ? `<div class="language-tabs"><button id="tr-page">This reading · Článek</button><button id="tr-paste">Own text · Vlastní text</button></div>` : ''}
    <div class="tr-direction"><strong id="tr-from"></strong><button id="tr-swap" title="Swap languages · Prohodit jazyky" aria-label="Swap languages · Prohodit jazyky">${icon('ArrowLeftRight', 18)}</button><strong id="tr-to"></strong></div>
    <textarea id="tr-input" aria-label="Text to translate · Text k překladu" placeholder="Paste text here… / Vložte text…" maxlength="30000" rows="5"></textarea>
    <div id="tr-preview"></div>
    <div class="tr-controls"><button id="tr-start"></button><span id="tr-status" aria-live="polite"></span></div>
    <div id="tr-result" hidden><div><span id="tr-label"></span><button id="tr-copy">${icon('Copy', 15)} Copy</button></div><article id="tr-output"></article></div>
    <p id="tr-privacy"></p>
  </section>`,
  )
  const input = $('#tr-input') as HTMLTextAreaElement
  const start = $('#tr-start') as HTMLButtonElement
  const output = $('#tr-output')
  const result = $('#tr-result')
  const status = $('#tr-status')
  const preview = $('#tr-preview')
  const copy = $('#tr-copy')
  const cs = () => pair === 'encs'
  const t = (en: string, cz: string) => (cs() ? cz : en)
  function cancel() {
    run++
    stopTranslation()
    working = false
    start.disabled = false
  }
  function update() {
    cancel()
    const seq = run
    result.hidden = true
    output.replaceChildren()
    copy.innerHTML = icon('Copy', 15) + ' ' + t('Copy', 'Kopírovat')
    input.hidden = page
    preview.hidden = !page
    preview.textContent = initial.split('\n')[0]
    if (initial) {
      $('#tr-page').setAttribute('aria-pressed', String(page))
      $('#tr-paste').setAttribute('aria-pressed', String(!page))
    }
    $('#tr-from').textContent = t('Čeština', 'English')
    $('#tr-to').textContent = t('English', 'Čeština')
    output.lang = t('en', 'cs')
    input.lang = t('cs', 'en')
    start.textContent = 'Translate · Přeložit'
    $('#tr-privacy').textContent = t(
      'Your text stays on this device. The first use may download a language model from Mozilla. Check the original before quoting.',
      'Text zůstává ve vašem zařízení. Při prvním použití se může stáhnout jazykový model od Mozilly. Před citováním ověřte originál.',
    )
    $('#tr-label').textContent = t('Machine translation', 'Strojový překlad')
    status.textContent = ''
    downloadSize(pair).then((n) => {
      if (seq === run && start.isConnected)
        status.textContent = n
          ? t('First download', 'První stažení') + ' · ' + Math.ceil(n / 1000000) + ' MB'
          : t('On device', 'V zařízení')
    })
  }
  if (initial) {
    $('#tr-page').onclick = () => {
      page = true
      pair = languageOf(initial) === 'cs' ? 'csen' : 'encs'
      update()
    }
    $('#tr-paste').onclick = () => {
      page = false
      update()
      input.focus()
    }
  }
  $('#tr-swap').onclick = () => {
    if (!page && !working && output.childElementCount) input.value = output.innerText
    pair = cs() ? 'csen' : 'encs'
    update()
  }
  input.addEventListener('paste', () => {
    requestAnimationFrame(() => {
      if (input.isConnected && input.value.trim()) {
        pair = languageOf(input.value) === 'cs' ? 'csen' : 'encs'
        update()
      }
    })
  })
  input.onkeydown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      start.click()
    }
  }
  input.oninput = () => {
    if (working || !result.hidden) update()
  }
  start.onclick = async () => {
    if (working) {
      cancel()
      status.textContent = t('Stopped', 'Zastaveno')
      start.textContent = 'Translate · Přeložit'
      return
    }
    const lines = segments(page ? initial : input.value)
    if (!lines.length) {
      input.focus()
      status.textContent = t('Enter text first', 'Nejdřív vložte text')
      return
    }
    const seq = ++run
    working = true
    copy.innerHTML = icon('Copy', 15) + ' ' + t('Copy', 'Kopírovat')
    start.textContent = t('Stop', 'Zastavit')
    output.replaceChildren()
    result.hidden = true
    status.textContent = t('Preparing…', 'Příprava…')
    try {
      await translate(
        pair,
        lines,
        page,
        (n, total) => {
          if (run === seq)
            status.textContent =
              n === total
                ? t('Translating…', 'Překládám…')
                : t('Loading ', 'Načítám ') + Math.floor((100 * n) / total) + '%'
        },
        (text, i) => {
          if (seq !== run) return
          const p = document.createElement(page && i === 0 ? 'h3' : 'p')
          p.textContent = text
          output.append(p)
          result.hidden = false
          status.textContent = i + 1 + ' / ' + lines.length
        },
      )
    } catch {
      if (seq === run)
        status.textContent = t(
          'Translation unavailable. Check your connection or use the offline edition.',
          'Překlad se nezdařil. Zkontrolujte připojení nebo použijte offline verzi.',
        )
    } finally {
      if (seq === run) {
        working = false
        start.textContent = 'Translate · Přeložit'
      }
    }
  }
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(output.innerText)
      copy.textContent = t('Copied', 'Zkopírováno')
    } catch {
      window.prompt(t('Copy translation', 'Kopírovat překlad'), output.innerText)
    }
  }
  dialog.addEventListener('close', cancel, { once: true })
  update()
  if (!page) input.focus()
}
