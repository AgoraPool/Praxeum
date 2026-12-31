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
  Languages,
  ArrowLeftRight,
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
  MessageSquare,
  Search,
  Bookmark,
  FileText,
  ScrollText,
  LayoutGrid,
  Layers,
  Scale,
  Landmark,
  Brain,
  Network,
  Link,
  ArrowLeft,
  ArrowUpRight,
  ChartNoAxesColumn,
  SearchX,
  ArrowUp,
  Table2,
  ExternalLink,
  Keyboard,
  Compass,
  MessagesSquare,
  FileSearch,
} from 'lucide'

const icons = {
  Play,
  Pause,
  CodeXml,
  Check,
  X,
  RotateCcw,
  BookOpen,
  CircleHelp,
  Languages,
  ArrowLeftRight,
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
  MessageSquare,
  Search,
  Bookmark,
  FileText,
  ScrollText,
  LayoutGrid,
  Layers,
  Scale,
  Landmark,
  Brain,
  Network,
  Link,
  ArrowLeft,
  ArrowUpRight,
  ChartNoAxesColumn,
  SearchX,
  ArrowUp,
  Table2,
  ExternalLink,
  Keyboard,
  Compass,
  MessagesSquare,
  FileSearch,
}

const rendered = new Map<string, string>()
export function icon(name: keyof typeof icons, size = 18) {
  const key = name + size
  const previous = rendered.get(key)
  if (previous) return previous
  const svg = createElement(icons[name] as IconNode, {
    width: size,
    height: size,
    'stroke-width': 1.8,
    'aria-hidden': 'true',
  }).outerHTML
  rendered.set(key, svg)
  return svg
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

export const brand = `<svg width="35" height="37" viewBox="0 0 34 36" aria-hidden="true">
<path fill="currentColor" d="M1 2l15 5v27L1 28zM18 7l15-5v7l-15 5zM18 17l15-5v7l-15 5zM18 27l15-5v6l-15 6z"/>
</svg><span>Praxeum</span>`
