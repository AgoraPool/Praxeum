import { economics } from './economics.ts'
import { liberty } from './liberty.ts'
import { method } from './method.ts'
import { dictionary } from './match.ts'

export const definitions = [...economics, ...liberty, ...method]
export const definitionById = new Map(definitions.map((d) => [d.id, d]))
export const findTerms = dictionary(definitions)
export const termUrl = (id: string) => '#definitions/' + id
