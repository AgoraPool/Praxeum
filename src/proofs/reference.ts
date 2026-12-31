import mpl from '../../docs/TRANSLATION-LICENSE.txt?raw'
import './reference.css'
import { $, icon, esc, math, seal } from '../shared/ui'
import type { Model } from '../simulators/models'
import meta from '../verified/audit.json'
import portraits from '../../public/portraits/credits.txt?raw'
import inter from '../../node_modules/@fontsource-variable/inter/LICENSE?raw'
import serif from '../../node_modules/@fontsource-variable/source-serif-4/LICENSE?raw'
import lucide from '../../node_modules/lucide/LICENSE?raw'
import katex from '../../node_modules/katex/LICENSE?raw'
import nostrTools from '../../node_modules/nostr-tools/LICENSE?raw'
import yaml from '../../node_modules/yaml/LICENSE?raw'
import noble from '../../node_modules/@noble/curves/LICENSE?raw'
import base from '../../node_modules/@scure/base/LICENSE?raw'

const lean = import.meta.glob<string>('../../Economics/*.lean', {
  eager: true,
  query: '?raw',
  import: 'default',
})
export const dialog = $('#dialog') as HTMLDialogElement
const audit: Record<string, string[]> = meta.audit
const names = Object.keys(audit)

function work(m: Model) {
  return `<div class="work"><h3>${m.full} · ${m.year}</h3>
    <a target="_blank" rel="noopener noreferrer" href="${m.url}">${m.book} ${icon('ExternalLink', 16)}</a>
    <p>${m.chapter}</p></div>`
}

export function credits() {
  return `<section class="entries books"><details class="panel"><summary>Portraits and credits</summary>
      <p>The editorial illustrations were generated for Praxeum.</p>
      <pre class="credits">${esc(portraits).replace(/https?:\/\/\S+/g, (s) => `<a target="_blank" rel="noopener noreferrer" href="${s}">${s}</a>`)}</pre></details>
    <details class="panel"><summary>Local translation and model licenses</summary>
      <p>Translation runs in the browser with <a target="_blank" rel="noopener noreferrer" href="https://github.com/browsermt/bergamot-translator">Bergamot</a> and <a target="_blank" rel="noopener noreferrer" href="https://github.com/mozilla/firefox-translations-models">Mozilla’s Czech and English models</a> when a local native translator is unavailable. The bundled worker adapts loading for standalone files. <a target="_blank" rel="noopener noreferrer" href="https://github.com/AgoraPool/AncapBrain/blob/main/scripts/translation-assets.mjs">Source and build changes</a></p>
      <pre class="credits">${esc(mpl)}</pre></details>
    <details class="panel"><summary>Fonts and software licenses</summary><pre class="credits">${esc(
      [
        'Inter',
        inter,
        'Source Serif 4',
        serif,
        'Lucide',
        lucide,
        'KaTeX',
        katex,
        'nostr-tools',
        nostrTools,
        'yaml',
        yaml,
        '@noble/curves and @noble/hashes',
        noble,
        '@scure/base',
        base,
      ].join('\n\n'),
    )}</pre></details></section>`
}

function assumptions(m: Model) {
  return `<div class="manual"><h3>${m.title}</h3><p>${m.claim}</p>
    <div class="formula">${math(m.definition)}</div>
    <h3>Assumptions</h3><ul>${m.assumptions.map((a) => `<li>${a}</li>`).join('')}</ul>
    <div class="scope"><h3>Scope</h3><p>${m.limit}</p></div>
    ${work(m)}</div>`
}

function table(m: Model, state: number[]) {
  const view = m.view(state)
  return `<p class="table-note">${m.title} · ${m.params.map((p, j) => p.name + ' ' + p.values[state[j + 1] - p.min]).join(' · ')}</p>
    <table><thead><tr><th>${m.xLabel}</th>${view.note ? '<th>Use</th>' : ''}${view.labels.map((n) => `<th>${n}</th>`).join('')}</tr></thead>
      <tbody>${view.points
        .map(
          (row, i) => `<tr class="${i === (view.posted ?? state[0] - m.min) ? 'current' : ''}">
        <td>${i + m.min}</td>${view.note ? `<td>${view.note(i)}</td>` : ''}
        ${row.map((v) => `<td>${(view.format || String)(v)}</td>`).join('')}</tr>`,
        )
        .join('')}</tbody></table>
      ${m.id === 'rothbard' ? '<p class="table-note">The highlight marks the posted price after applying the ceiling.</p>' : ''}`
}

function codeHtml(source: string) {
  return esc(source).replace(
    /(\/-[\s\S]*?-\/|--[^\n]*)|\b(import|namespace|set_option|theorem|def|end|instance|abbrev|by|have|let|obtain|exact|apply|rw|unfold|intro|constructor|omega|calc|induction|with|simp|fun|decide|refine|by_cases|show)\b/g,
    (match, comment) => (comment ? `<span class="comment">${match}</span>` : `<b>${match}</b>`),
  )
}

function proof(m: Model, state: number[]) {
  const theorem = m.view(state).theorem
  const files = m.module === 'Marginal' ? [m.module, 'Examples'] : [m.module]
  return `<h3>${m.title}</h3><p>${m.claim}</p>
    <div class="proof-select"><label for="file">Lean module</label><div class="field"><select id="file">
    ${files.map((f) => `<option value="${f}">${f}.lean</option>`).join('')}</select>${icon('ChevronDown', 16)}</div>
    ${seal}</div>
    <div id="code-view" data-theorem="${theorem}"></div>
    <details class="audit"><summary>Verification details</summary>
      <p>${esc(meta.version)}. Checked at trust level 0 with warnings as errors. No custom axioms or unfinished proofs.</p>
      <p>Lean reports these standard foundations for each theorem in this model.</p>
      <ul>${names
        .filter((n) => files.includes(n.split('.')[0]))
        .map((n) => `<li><code>${n}</code> — ${audit[n].join(', ') || 'none'}</li>`)
        .join('')}</ul>
      <p>Source SHA-256</p><code>${meta.sourceHash}</code></details>`
}

export function showCode() {
  const module = ($('#file') as HTMLSelectElement).value
  const file = lean['../../Economics/' + module + '.lean']
  const active = $('#code-view').dataset.theorem!
  const main =
    module === active.split('.')[0]
      ? active.split('.')[1]
      : names.find((n) => n.startsWith(module + '.'))?.split('.')[1]
  const parts = file.split(/(?=^theorem )/m)
  const rows = parts.map((p) => {
    const highlighted =
      p.startsWith('theorem ' + main + ' ') || p.startsWith('theorem ' + main + '\n')
    return `<span ${highlighted ? 'class="highlight"' : ''}>${codeHtml(p)}</span>`
  })
  $('#code-view').innerHTML = `<div class="code-head"><span>${module}.${main}</span>
    <button data-copy title="Copy file" aria-label="Copy file">${icon('Copy', 16)}</button>
    <button data-download title="Download Lean file" aria-label="Download Lean file">${icon('Download', 16)}</button></div>
    <pre tabindex="0" class="code"><code>${rows.join('')}</code></pre>`
  const pre = $('.code')
  const hl = pre.querySelector<HTMLElement>('.highlight')
  if (hl) pre.scrollTop = hl.offsetTop - 60
  $('[data-copy]').onclick = async () => {
    try {
      await navigator.clipboard.writeText(file)
      $('[data-copy]').innerHTML = icon('Check', 16) + ' Copied'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(pre)
      window.getSelection()?.removeAllRanges()
      window.getSelection()?.addRange(range)
      $('[data-copy]').textContent = 'Press Ctrl/Cmd+C'
    }
  }
  $('[data-download]').onclick = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([file], { type: 'text/plain;charset=utf-8' }))
    a.download = module + '.lean'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }
}

export function modal(mode: string, title: string, content: string) {
  dialog.className = mode + '-modal'
  dialog.innerHTML = `<div class="dialog-top"><h2 id="modal-heading">${title}</h2><button autofocus aria-label="Close dialog" id="close">${icon('X', 20)}</button></div><div class="dialog-content">${content}</div>`
  dialog.showModal()
  $('#close').onclick = () => dialog.close()
}
export function openDialog(mode: string, m: Model, state: number[]) {
  let title = '',
    content = ''
  switch (mode) {
    case 'proof':
      title = 'Lean proof'
      content = proof(m, state)
      break
    case 'model':
      title = 'Model assumptions'
      content = assumptions(m)
      break
    case 'source':
      title = 'Source'
      content = work(m) + `<div class="scope"><h3>Model interpretation</h3><p>${m.limit}</p></div>`
      break
    case 'table':
      title = 'Data table'
      content = table(m, state)
      break
    default:
      return
  }
  modal(mode, title, content)
  if (mode === 'proof') {
    showCode()
    $('#file').onchange = showCode
  }
}
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      dialog.close()
  }
})
