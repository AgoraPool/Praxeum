import { evidence } from './data.ts'
const ids = new Set(["exit-neighbors","exit-property"])
export const exitEvidence = evidence.filter((item) => ids.has(item.id))
