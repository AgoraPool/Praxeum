import { builtinNotes } from './data.ts'
const ids = new Set(["rent-control","housing-supply","czech-housing","private-zoning"])
export const housingNotes = builtinNotes.filter((item) => ids.has(item.id))
