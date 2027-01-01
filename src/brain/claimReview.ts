import { esc, icon } from '../shared/ui'
import type { Claim } from './claimData'
import type { Evidence } from './archiveType'
import { impactLabels, supportLabels, reviewById, reviewRecords, rubric } from './review'
import { fitLabels, fullTexts, versionLabels } from './fullText'

function fullStudy(id: string) {
  const s = fullTexts[id]
  return `<section class="full-study">
  <h3><span>Full study</span> · <span>${fitLabels[s.fit]}</span></h3>
  <h4>${esc(s.heading[0])}</h4>
  <p>${esc(s.verdict[0])}</p>
  <details>
    <summary>Check the comparison ${icon('ChevronDown', 15)}</summary>
    <p>${esc(s.gap[0])}</p>
    <h3>What the study measured</h3><p>${esc(s.finding[0])}</p>
    <h3>What remains open</h3><p>${esc(s.limit[0])}</p>
    <a class="review-index" href="#read/${id}/evidence">Read this passage in context ${icon('ArrowRight', 16)}</a>
  </details>
  <footer>
    <a target="_blank" rel="noopener noreferrer" href="${esc(s.url)}" translate="no" lang="${s.lang}">${esc(s.title)} ${icon('ExternalLink', 14)}</a>
    <small translate="no">${esc(s.author)} · ${s.year} · ${esc(s.journal)}</small>
    <small><span>${versionLabels[s.version]}</span> · <span translate="no">${s.lang.toUpperCase()} · <a target="_blank" rel="noopener noreferrer" href="https://doi.org/${esc(s.doi)}">DOI ${esc(s.doi)}</a></span></small>
    <small>${esc(s.locator[0])}</small>
  </footer>
  </section>`
}

function scale(label: string, labels: string[], score: number) {
  return `<div><strong>${label}</strong>${labels.map((s, i) => `<span class="${score === i ? 'rated' : ''}"><b>${i}</b> ${s}</span>`).join('')}</div>`
}

export function reviewPanel(c: Claim, source: (e: Evidence, paired: boolean) => string) {
  const r = reviewById.get(c.id)!
  const studies = reviewRecords(r)
  return `<h2 tabindex="-1">${esc(r.title)}</h2>
 <h3>The objection</h3><p>${esc(r.objection)}</p>
 <h3>${r.gap || r.evidence ? 'What the earlier reading missed' : 'What the earlier reading covered'}</h3>
 <p>${esc(r.diagnosis)}</p>
 <h3>Revised answer</h3><p class="review-reply">${esc(r.reply)}</p>
 <a class="review-index" href="#read/${c.id}/review">Jump to the new section ${icon('ArrowRight', 16)}</a>
 ${fullStudy(c.id)}
 <div class="claim-question"><h3>What would help decide?</h3><p>${esc(r.test)}</p></div>
 <nav class="claim-links">
 <a href="#read/debate-${c.id}">${icon('BookOpen', 16)} Read as article</a>
 <a class="claim-primary" href="#read/${c.id}">Read the full argument ${icon('ArrowRight', 16)}</a>
 <a href="#claims/${c.id}">${icon('ArrowLeft', 16)} ${esc(c.title)}</a>
 </nav>
 <details class="claim-source">
 <summary>${icon('BookOpen', 17)}<span>Compare two studies</span>${icon('ChevronDown', 16)}</summary>
 ${studies.map((e) => source(e, true)).join('')}
 </details>
 <details class="claim-source review-method">
 <summary>${icon('LayoutGrid', 17)}<span>How we chose the cases</span><small translate="no">${r.gap} + ${r.evidence}</small>${icon('ChevronDown', 16)}</summary>
 <p>${rubric[0]}</p>
 <section>${scale('Impact on the argument', impactLabels, r.gap)}${scale('Gap in the evidence', supportLabels, r.evidence)}</section>
 ${rubric
   .slice(1)
   .map((text) => `<p>${esc(text)}</p>`)
   .join('')}
 </details>`
}
