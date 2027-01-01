import { evidence } from './data.ts'
const ids = new Set(["protocol-civilian-review","local-peacekeeping","exit-exam-earnings","school-autonomy-panel"])
export const rightsEvidence = evidence.filter((item) => ids.has(item.id))
