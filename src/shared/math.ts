import katex from 'katex'
import 'katex/dist/katex.min.css'

export function math(formula: string) {
  return katex.renderToString(formula, { output: 'htmlAndMathml', throwOnError: true })
}
