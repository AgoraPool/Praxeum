import { $, icon } from '../shared/ui'
import { keycaps } from '../shared/keys'
import { openSearch } from './search'
import { publications } from '../nostr/platform'
import { conclusion, premises, readingUrl } from '../library/path'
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
  if (location.hash !== '#debate') return
  const lang = document.documentElement.lang === 'cs' ? 'cs' : 'en'
  const live = publications(lang)
  const names: Record<string, string> = titles[lang]
  document.querySelectorAll('.premise-list strong').forEach((el, i) => {
    const id = premises[i]
    const title = live.get(id)?.article.title ?? names[id]
    if (el.textContent !== title) el.textContent = title
  })
}

export function premiseList() {
  $('#main').innerHTML = `<div class="premises wrap" data-no-definitions>
    <div class="premises-head">
      <div class="debate-caption">The case for anarcho-capitalism</div>
      <h1>Where do we disagree?</h1>
      <p>Choose the first claim you disagree with or want to question.</p>
    </div>
    <ol class="premise-list">
      ${premises
        .map(
          (id, i) => `<li><a href="${readingUrl(id)}" class="premise-option">
        <span aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <strong translate="no"></strong>${icon('ArrowRight', 19)}
      </a></li>`,
        )
        .join('')}
    </ol>
    <a class="debate-conclusion premise-option" href="${readingUrl(conclusion)}"><span>I agree so far. What follows?</span> ${icon('ArrowRight', 18)}</a>
  </div>`
  refreshPremises()
}
