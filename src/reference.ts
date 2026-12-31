import './reference.css'
import { $, icon, esc, math, seal } from './ui'
import { models, type Model } from './models'
import meta from './verified/audit.json'
import portraits from '../public/portraits/credits.txt?raw'
import inter from '../node_modules/@fontsource-variable/inter/LICENSE?raw'
import serif from '../node_modules/@fontsource-variable/source-serif-4/LICENSE?raw'
import lucide from '../node_modules/lucide/LICENSE?raw'
import katex from '../node_modules/katex/LICENSE?raw'

const lean = import.meta.glob<string>('../Economics/*.lean', {
  eager: true,
  query: '?raw',
  import: 'default',
})
export const dialog = $('#dialog') as HTMLDialogElement
const audit: Record<string, string[]> = meta.audit
const names = Object.keys(audit)

function profile(m: Model) {
  return `<img alt="" class="portrait ${m.id}" src="${m.portrait}">`
}
function work(m: Model) {
  return `<div class="work"><h3>${m.full} · ${m.year}</h3>
    <a target="_blank" rel="noopener noreferrer" href="${m.url}">${m.book} ${icon('ExternalLink', 16)}</a>
    <p>${m.chapter}</p></div>`
}

export function library() {
  return `<section aria-label="Proof list" class="entries">${models
    .map(
      (m, i) => `
    <article class="panel entry">${profile(m)}<div class="detail">
    <div class="eyebrow">${m.full}</div><h2>${m.title}</h2><p>${m.claim}</p>
    <div class="entry-actions"><button data-open="proof" data-index="${i}">${icon('CodeXml', 17)}View Lean proof</button>
    <button data-open="model" data-index="${i}">${icon('Info', 16)}Assumptions</button>
    <button data-select="${i}">Open simulation ${icon('ArrowRight', 16)}</button></div></div>
    <div class="formula">${math(m.definition)}</div></article>`,
    )
    .join('')}</section>`
}

export function sources() {
  return `<section class="entries books" aria-label="Reading list">${models
    .map(
      (m, i) => `
    <article class="panel entry">${profile(m)}${work(m)}
      <div class="source-note"><p>${m.limit}</p><button data-select="${i}">${m.topic} ${icon('ArrowRight', 15)}</button></div></article>`,
    )
    .join('')}
    <details class="panel"><summary>Portraits and credits</summary>
      <p>The Alpine illustration was generated for Praxeum.</p>
      <pre class="credits">${esc(portraits).replace(/https?:\/\/\S+/g, (s) => `<a target="_blank" rel="noopener noreferrer" href="${s}">${s}</a>`)}</pre></details>
    <details class="panel"><summary>Fonts and software licenses</summary><pre class="credits">${esc(
      ['Inter', inter, 'Source Serif 4', serif, 'Lucide', lucide, 'KaTeX', katex].join('\n\n'),
    )}</pre></details></section>`
}

function manual() {
  return `<article class="manual">
    <h3>Choose an economist</h3><p>Each portrait opens a different model. The settings stay with that model until you reset it or reload the page.</p>
    <h3>Run an experiment</h3><p>Drag across the curve, move the slider, or press Play to advance one step at a time. The dots mark discrete outcomes. Lines between them are visual guides.</p>
    <h3>Try a boundary case</h3><p>Choose Firewood in Menger’s model. Move from four to five units. The two uses have equal priority, so marginal utility stays flat. Compare this with Water.</p>
    <h3>Inspect the proof</h3><p>Expand each numbered step to see the reasoning behind the chart. The formula evaluates the current example. Open <strong>View Lean proof</strong> to inspect the general result and proof source.</p>
    <div class="scope">${seal}<p>Lean 4 checked ${names.length} theorems when this version was built. All simulator values come from Lean tables. The browser displays those results without running a theorem prover.</p>
    <p>Each proof applies under the stated assumptions. The examples are modern illustrations of economic ideas and make no empirical predictions.</p></div></article>`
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

function showCode() {
  const module = ($('#file') as HTMLSelectElement).value
  const file = lean['../Economics/' + module + '.lean']
  const active = $('#code-view').dataset.theorem!
  const main =
    module === active.split('.')[0]
      ? active.split('.')[1]
      : names.find((n) => n.startsWith(module + '.'))?.split('.')[1]
  const parts = file.split(/(?=^theorem )/m)
  const rows = parts.map((p, i) => {
    const highlighted = p.startsWith('theorem ' + main + ' ')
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
    case 'help':
      title = 'How it works'
      content = manual()
      break
    default:
      return
  }
  dialog.className = mode + '-modal'
  dialog.innerHTML = `<div class="dialog-top"><h2 id="modal-heading">${title}</h2><button autofocus aria-label="Close dialog" id="close">${icon('X', 20)}</button></div><div class="dialog-content">${content}</div>`
  dialog.showModal()
  $('#close').onclick = () => dialog.close()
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
