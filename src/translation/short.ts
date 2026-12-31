import { answers } from './answers'
import { questions } from './questions'
import { esc, icon } from '../shared/ui'
export const shortAnswers = answers
export function czechAnswer(id: string) {
  if (!shortAnswers[id]) return ''
  let open = false
  try {
    open = localStorage.getItem('praxeum.collection.language') === 'cs'
  } catch {}
  return `<details class="quick-czech" lang="cs" ${open ? 'open' : ''}>
    <summary>${icon('Languages', 17)} Stručně česky ${icon('ChevronDown', 14)}</summary>
    <h3>${esc(questions[id])}</h3>
    <p>${esc(shortAnswers[id])}</p>
    <button id="tr-question">Přeložit celý argument ${icon('ArrowRight', 16)}</button>
  </details>`
}
