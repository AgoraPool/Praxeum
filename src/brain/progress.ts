import { debates, type Debate, type DebateCase } from './debates'

const key = 'praxeum.debates.v1'
type RecordOfChoices = Record<string, number>
function load(): RecordOfChoices {
  const clean: RecordOfChoices = {}
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    for (const d of debates)
      for (const c of d.cases) {
        const selection = data[d.id + '/' + c.note]
        if (Number.isInteger(selection) && c.options[selection])
          clean[d.id + '/' + c.note] = selection
      }
  } catch {
    /* Readers can still finish a debate without browser storage. */
  }
  return clean
}
export const choices = load()
export function save() {
  try {
    localStorage.setItem(key, JSON.stringify(choices))
  } catch {
    /* Keep this session in memory. */
  }
}
export const choice = (d: Debate, c: DebateCase) => choices[d.id + '/' + c.note]
export const count = (d: Debate) => d.cases.filter((c) => choice(d, c) !== undefined).length
export const route = (d: Debate, step: string) => '#debate/' + d.id + '/' + step
export function resume(d: Debate) {
  return route(d, d.cases.find((c) => choice(d, c) === undefined)?.note ?? 'recap')
}
