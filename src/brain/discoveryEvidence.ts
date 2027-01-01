import { evidence } from './data.ts'
const ids = new Set(["ambiguity-lotteries","dutch-grant-cutoff"])
export const discoveryEvidence = evidence.filter((item) => ids.has(item.id))
