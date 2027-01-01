import data from '../art/web/localNotes.json' with { type: 'json' }
export const answers: Record<string, string> = Object.fromEntries(
  Object.entries(data).map(([id, n]) => [
    id,
    n.claim.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1'),
  ]),
)
