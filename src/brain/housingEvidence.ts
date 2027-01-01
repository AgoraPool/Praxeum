import { evidence } from './data.ts'
const ids = new Set(["cz-flat-transactions","cz-housing-pressure","rasin-rent-example","asquith-nearby-rents","nahrstedt-pets","shelley-enforcement"])
export const housingEvidence = evidence.filter((item) => ids.has(item.id))
