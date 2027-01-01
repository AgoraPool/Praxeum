import { normalize } from '../shared/normalize'
import { $ } from '../shared/ui'

export const filterField = `<label class="studio-filter">
  <span class="studio-sr" data-cs="Filtrovat podle názvu nebo identifikátoru">Filter by title or slug</span>
  <input id="editor-filter" type="search" autocomplete="off" aria-controls="editor-pick">
  <span class="studio-sr" id="editor-results" role="status"></span>
</label>`

// Accept a pasted GitHub file path as well as either title, with or without accents.
function query() {
  const value = ($('#editor-filter') as HTMLInputElement).value.trim()
  return normalize(/\.md$/i.test(value) ? value.split('/').pop()!.slice(0, -3) : value)
}

export const filterWords = () => query().split(' ').filter(Boolean)
export function attachFilter(refresh: () => void, open: (id: string) => void) {
  const search = $('#editor-filter') as HTMLInputElement
  const select = $('#editor-pick') as HTMLSelectElement
  search.placeholder = document.documentElement.lang === 'cs' ? 'Název nebo ID…' : 'Title or slug…'
  search.oninput = refresh
  search.onkeydown = (event) => {
    if (event.isComposing || event.key !== 'Enter' || !query()) return
    event.preventDefault()
    const options = Array.from(select.options).filter((option) => option.value)
    const value = query()
    const result =
      options.find((opt) => normalize(opt.value) === value) ??
      (options.length === 1 ? options[0] : undefined)
    if (result) open(result.value)
    else select.focus()
  }
}
