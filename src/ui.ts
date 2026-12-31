import {
  createElement,
  type IconNode,
  Play,
  Pause,
  CodeXml,
  Check,
  X,
  RotateCcw,
  BookOpen,
  CircleHelp,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Minus,
  Plus,
  Info,
  LibraryBig,
  ChartSpline,
  Copy,
  Download,
  Table2,
  ExternalLink,
} from 'lucide'
import katex from 'katex'
import 'katex/dist/katex.min.css'

const icons = {
  Play,
  Pause,
  CodeXml,
  Check,
  X,
  RotateCcw,
  BookOpen,
  CircleHelp,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Minus,
  Plus,
  Info,
  LibraryBig,
  ChartSpline,
  Copy,
  Download,
  Table2,
  ExternalLink,
}

export function icon(name: keyof typeof icons, size = 18) {
  return createElement(icons[name] as IconNode, {
    width: size,
    height: size,
    'stroke-width': 1.8,
    'aria-hidden': 'true',
  }).outerHTML
}

export function math(formula: string) {
  return katex.renderToString(formula, { output: 'htmlAndMathml', throwOnError: true })
}
export function esc(s: string) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export function $(selector: string) {
  const element = document.querySelector<HTMLElement>(selector)
  if (!element) throw new Error('Missing element ' + selector)
  return element
}

export const seal = `<span class="seal">${icon('ShieldCheck', 16)} Lean 4 verified</span>`

export const brand = `<svg class="column" width="32" height="38" viewBox="0 0 38 44" fill="currentColor" aria-hidden="true">
  <path d="M1 9 19 1 37 9v1.7H1zM4 12h30v2H4zM5 35h28v2.2H5zM2 39h34V42H2z"/>
  <path fill-rule="evenodd" d="M6 16h6l-.6 2v13.6l.6 1.9H6l.6-1.9V18zm10 0h6l-.6 2v13.6l.6 1.9h-6l.6-1.9V18zm10 0h6l-.6 2v13.6l.6 1.9h-6l.6-1.9V18z"/>
</svg><span>Praxeum</span>`
