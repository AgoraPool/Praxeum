import { builtinNotes } from '../brain/data'
import { wikiPublications } from '../nostr/platform'
import { localize } from '../translation/language'
import { syncDefinitions } from './index'

const notes = new Set(builtinNotes.map((n) => n.id))
export const refreshDefinitions = () => syncDefinitions(wikiPublications(), notes)
refreshDefinitions()
window.addEventListener('nostr-content', (event) => {
  if (!(event as CustomEvent<boolean>).detail || !refreshDefinitions()) return
  window.dispatchEvent(new Event('praxeum-definitions'))
  // Rebuild visible links after additions, alias changes and withdrawals.
  localize()
})
