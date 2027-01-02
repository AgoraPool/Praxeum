import { $, icon } from '../shared/ui'
import { keycaps } from '../shared/keys'
import { openSearch } from './search'
import { publications } from '../nostr/platform'
import { afterPath, conclusion, pathAt, paths, readingUrl } from '../library/path'
import titles from '../art/web/premises.json'

// Keep the entrance light enough to load separately from the article, search
// and simulation code. The debate only needs the titles of its premises.
export function brainHome() {
  $('#main').innerHTML = `<div class="home wrap">
    <section class="frontispiece" aria-labelledby="brain-title">
      <div class="front-art" aria-hidden="true"></div>
      <h1 id="brain-title" data-no-definitions>The Ancap <em data-cs="ankapu">Brain</em></h1>
      <button id="brain-find" class="front-choice" aria-label="Search the Brain" aria-haspopup="dialog">${icon('Search', 21)}<span>Search by question or topic…</span>${keycaps('/')}</button>
      <div class="entry-links">
        <a href="#debate" class="front-choice"><span>Start the debate</span> ${icon('ArrowRight', 18)}</a>
      </div>
    </section>
  </div>`
  $('#brain-find').onclick = () => openSearch()
}

// Incoming revisions and language changes must not interrupt keyboard selection.
export function refreshPremises() {
  const path = pathAt(location.hash)
  if (!path) return
  const lang = document.documentElement.lang === 'cs' ? 'cs' : 'en'
  const live = publications(lang)
  const names: Record<string, string> = titles[lang]
  document.querySelectorAll('.premise-list [data-premise]').forEach((el) => {
    const id = el.getAttribute('data-premise')!
    const title = live.get(id)?.article.title ?? names[id]
    if (el.textContent !== title) el.textContent = title
  })
}

export function premiseList() {
  const path = pathAt(location.hash)
  if (!path) {
    $('#main').innerHTML = `<div class="premises paths wrap" data-no-definitions>
      <div class="premises-head">
        <div class="debate-caption">The case for anarcho-capitalism</div>
        <h1>Where do we disagree?</h1>
        <p>Start with first principles or choose the question closest to yours.</p>
      </div>
      <ol class="premise-list path-list">
        ${paths
          .map(
            (p, i) => `<li><a href="${p.href}" class="premise-option">
          <span aria-hidden="true" translate="no">${'I'.repeat(i + 1)}</span>
          <div><strong>${p.title}</strong><small>${p.question}</small></div>
          ${icon('ArrowRight', 21)}
        </a></li>`,
          )
          .join('')}
      </ol>
      <a class="debate-conclusion premise-option" href="${readingUrl(conclusion)}"><span>What follows from these arguments?</span> ${icon('ArrowRight', 18)}</a>
    </div>`
    return
  }
  $('#main').innerHTML = `<div class="premises wrap" data-no-definitions>
    <div class="premises-head">
      <a class="debate-caption" href="#debate">${icon('ArrowLeft', 16)} All paths</a>
      <h1>${path.title}</h1>
      <p>Choose the first claim you disagree with or want to question.</p>
    </div>
    <ol class="premise-list">
      ${path.steps
        .map(
          (id, i) => `<li><a href="${readingUrl(id)}" class="premise-option">
        <span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <strong data-premise="${id}" translate="no"></strong>${icon('ArrowRight', 19)}
      </a></li>`,
        )
        .join('')}
    </ol>
    <a class="debate-conclusion premise-option" href="${afterPath(path)}"><span>${path.nextLabel}</span> ${icon('ArrowRight', 18)}</a>
  </div>`
  refreshPremises()
}
