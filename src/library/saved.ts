import { icon } from '../shared/ui'
const key = 'praxeum.reading-list.v1'
function restore(): string[] {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(ids) ? ids.filter((i) => typeof i === 'string') : []
  } catch {
    return []
  }
}
export const saved = new Set(restore())
export function saveButton(id: string) {
  const has = saved.has(id)
  const label = has ? 'Remove from saved' : 'Save to reading list'
  return `<button class="save" aria-pressed="${has}" aria-label="${label}" title="${label}" data-save="${id}">${icon('Bookmark', 18)}</button>`
}
export function changeSaved(id: string) {
  const was = saved.delete(id)
  if (!was) saved.add(id)
  let message = was ? 'Removed from saved' : 'Saved to reading list'
  try {
    localStorage.setItem(key, JSON.stringify([...saved]))
  } catch {
    message += ' for this session'
  }
  document.querySelectorAll<HTMLElement>('[data-save]').forEach((b) => {
    if (b.dataset.save === id) {
      const focused = document.activeElement === b
      const parent = b.parentElement
      b.outerHTML = saveButton(id)
      if (focused) parent?.querySelector<HTMLButtonElement>('.save')?.focus({ preventScroll: true })
    }
  })
  const live = document.querySelector<HTMLElement>('#notice')!
  live.textContent = message
  live.classList.add('visible')
  setTimeout(() => {
    if (live.textContent === message) live.classList.remove('visible')
  }, 1500)
}
