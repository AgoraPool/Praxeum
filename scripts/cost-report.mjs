import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { costGroup, costTopics, filterClaims } from '../src/brain/claimData.ts'
import { evidence } from '../src/brain/data.ts'
import { collection } from '../src/collection/index.ts'
import { translateCzech } from '../src/translation/czech.ts'
import { articles } from '../tests/repository.mjs'

const cs = (s) => {
  const result = translateCzech(s)
  if (!result) throw new Error('Missing translation for ' + s)
  return result
}

// The reader translates prose separately from citation markers. Preserve the
// source numbers in both editions, including grouped references such as [1, 3].
export function paragraph(id, text, tr) {
  return text
    .split(/(\[\d+(?:,\s*\d+)*\])/g)
    .map((part) => {
      if (!part.trim()) return part
      if (!part.startsWith('[')) return tr(part.trim())
      const refs = part.match(/\d+/g).map((n) => `[${n}](#${id}-ref-${n})`)
      return ' (' + refs.join(', ') + ')'
    })
    .join('')
}

export function references(a) {
  const lines = [`<a id="${a.id}-refs"></a>`, '### Sources · Prameny']
  a.sources.forEach((s, i) => {
    const alt = collection.find((w) => w.url === s.url)?.alternate
    lines.push(
      `<a id="${a.id}-ref-${i + 1}"></a>`,
      `**${i + 1}.** ${s.author} (${s.year}). [${s.title}](<${s.url}>)`,
      s.note + ' / ' + cs(s.note),
    )
    if (alt) lines.push(`[${alt.title}](<${alt.url}>)`)
  })
  return lines
}

export function costReport() {
  const rows = filterClaims(costGroup, '').map((c) => ({
    c,
    a: articles.find((a) => a.id === c.id),
    pair: [c.record, c.comparison.record].map((id) => evidence.find((e) => e.id === id)),
  }))
  const lines = [
    '<a id="index"></a>',
    '# Who pays? · Kdo platí?',
    'Read each case in English or Czech. The opening argument reconstructs a position in the debate. Each pair of journal studies tests part of that argument. The notes flag abstracts, working versions and results described in later papers. Numbers lead to the sources for that case.',
    'Každý rozbor si můžete přečíst česky nebo anglicky. Úvodní argument shrnuje jeden postoj v debatě. Dvojice časopiseckých studií prověřuje část tohoto argumentu. Poznámky upozorňují na abstrakty, pracovní verze a výsledky popsané v pozdějších článcích. Čísla odkazují na prameny daného případu.',
  ]
  for (const t of costTopics) {
    lines.push(`## ${t.label} · ${cs(t.label)}`)
    lines.push(
      rows
        .filter(({ c }) => c.topic === t.id)
        .map(({ a }) => `- [${a.title}](#${a.id}-en) · [${cs(a.title)}](#${a.id}-cs)`)
        .join('\n'),
    )
  }
  for (const { c, a, pair } of rows) {
    for (const lang of ['en', 'cs']) {
      const cz = lang === 'cs'
      const tr = cz ? cs : (s) => s
      lines.push(
        `<a id="${c.id}-${lang}"></a>`,
        `## ${tr(a.title)}`,
        `[${cz ? 'English' : 'Česky'}](#${c.id}-${cz ? 'en' : 'cs'}) · [${cz ? 'Prameny' : 'Sources'}](#${c.id}-refs) · [${cz ? 'Obsah' : 'Contents'}](#index)`,
        `**${tr('The strongest case')}**`,
        tr(c.defense),
        `**${tr(a.answer)}**`,
        ...a.sections.flatMap((s) => [
          '### ' + tr(s.heading),
          ...s.paragraphs.map((p) => paragraph(a.id, p, tr)),
        ]),
        '### ' + tr('Compare two studies'),
        tr(c.comparison.guide),
      )
      for (const r of pair) {
        const n = a.sources.findIndex((s) => s.url === r.url) + 1
        lines.push(
          `**[${tr(r.title)}](#${a.id}-ref-${n})**`,
          tr(r.finding),
          tr(r.limit),
          '*' + tr(r.locator) + '*',
        )
      }
      lines.push('> ' + tr(c.question))
    }
    lines.push(...references(a))
    lines.push('[Contents · Obsah](#index)')
  }
  return lines.join('\n\n') + '\n'
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  writeFileSync(new URL('../docs/COSTS.md', import.meta.url), costReport())
