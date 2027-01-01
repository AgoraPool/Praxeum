import { esc, icon } from '../shared/ui'
import { evidence } from './data'
import type { Claim } from './claimData'
import type { Evidence } from './archiveType'
import { impactLabels, supportLabels, reviewById, reviewRecords, rubric } from './review'

function scale(label: string, labels: string[], score: number) {
  return `<div><strong>${label}</strong>${labels.map((s, i) => `<span class="${score === i ? 'rated' : ''}"><b>${i}</b> ${s}</span>`).join('')}</div>`
}

export function reviewPanel(c: Claim, source: (e: Evidence, paired: boolean) => string) {
  const r = reviewById.get(c.id)!
  const studies = reviewRecords(r, c)
  return `<h2 tabindex="-1">${esc(r.title)}</h2>
 <h3>The objection</h3><p>${esc(r.objection)}</p>
 <h3>${r.gap || r.evidence ? 'What the earlier reading missed' : 'What the earlier reading covered'}</h3>
 <p>${esc(r.diagnosis)}</p>
 ${r.reply ? `<h3>Revised answer</h3><p class="review-reply">${esc(r.reply)}</p>` : ''}
 ${r.section ? `<a class="review-index" href="#read/${c.id}/review">Jump to the new section ${icon('ArrowRight', 16)}</a>` : ''}
 <div class="claim-question"><h3>What would help decide?</h3><p>${esc(r.test)}</p></div>
 <nav class="claim-links">
 <a class="claim-primary" href="#read/${c.id}">Read the full argument ${icon('ArrowRight', 16)}</a>
 <a href="#claims/${c.id}">${icon('ArrowLeft', 16)} ${esc(c.title)}</a>
 </nav>
 <details class="claim-source">
 <summary>${icon('BookOpen', 17)}<span>${r.reply ? 'Compare two studies' : 'Earlier evidence'}</span>${icon('ChevronDown', 16)}</summary>
 ${studies.map((id) => source(evidence.find((e) => e.id === id)!, true)).join('')}
 </details>
 <details class="claim-source review-method">
 <summary>${icon('LayoutGrid', 17)}<span>How we chose the cases</span><small translate="no">${r.gap} + ${r.evidence}</small>${icon('ChevronDown', 16)}</summary>
 <p>${rubric[0]}</p>
 <section>${scale('Impact on the argument', impactLabels, r.gap)}${scale('Gap in the evidence', supportLabels, r.evidence)}</section>
 <p>${rubric[1]}</p><p>${rubric[2]}</p>
 </details>`
}
