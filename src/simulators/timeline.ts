// The SVG connects thirteen discrete Lean observations. Positions and
// shading are for display. The selected values never use interpolation.
export type Quarter = [
  benchmark: number,
  loanRate: number,
  capacity: number,
  active: number,
  exposed: number,
  closed: number,
  started: number,
]
const left = 36,
  right = 13
const ink = '#201f1b',
  gold = '#de9800'

export function atQuarter(el: HTMLElement, x: number) {
  const box = el.getBoundingClientRect()
  return Math.min(12, Math.max(0, Math.round(((x - box.left - left) * 12) / (box.width - right - left))))
}

export function timeline(el: HTMLElement, rows: Quarter[], q: number) {
  const width = el.clientWidth,
    height = el.clientHeight
  const dx = (width - left - right) / 12
  const x = (t: number) => left + t * dx
  const compact = width < 480
  const block = (height - 30) / 2
  const items: string[] = []
  const label = (px: number, py: number, text: string, extra = '') =>
    `<text x="${px}" y="${py}" ${extra}>${text}</text>`
  const path = (d: string, style: string) => `<path d="${d}" ${style}/>`
  const line = (i: number, j: number, k: number, l: number, style: string) =>
    path(`M${i},${j}L${k},${l}`, style)
  const dot = (px: number, py: number, r: number, fill: string) =>
    `<circle cx="${px}" cy="${py}" r="${r}" fill="${fill}" stroke="#fff" stroke-width="1.5"/>`
  items.push(
    `<svg width="100%" height="100%" role="img" aria-label="Quarter ${q}. The loan rate is ${rows[q][1]} percent. ${rows[q][3]} projects are active. ${rows[q][5]} have been abandoned." viewBox="0 0 ${width} ${height}">`,
  )
  for (const [index, text] of (compact
    ? ['Expansion', 'Peak', 'Rollover']
    : ['Funding phase', 'Peak funding', 'Loan rollover']
  ).entries()) {
    const hot = q < 5 ? index === 0 : q < 9 ? index === 1 : index === 2
    items.push(label(x(2 + 4 * index), 13, text, `class="${hot ? 'now' : 'phase'}"`))
  }
  for (const j of [0, 1]) {
    const top = 30 + j * block,
      base = top + block - (j === 0 ? 58 : 32)
    const max = j === 0 ? 8 : 12
    const y = (v: number) => base - ((base - top) * v) / max
    const market = j === 0 ? 1 : 3,
      backed = j === 0 ? 0 : 2
    const pts = (key: number) => rows.map((r, t) => `${x(t)},${y(r[key])}`)
    const solid = pts(market),
      dashed = pts(backed)
    for (let i = 0; i < 5; i++) {
      const n = (i * max) / 4
      items.push(line(left, y(n), x(12), y(n), 'stroke="#e1dfd7" stroke-dasharray="3 4"'))
      items.push(label(left - 9, y(n) + 4, n + (j === 0 ? '%' : ''), 'style="text-anchor:end"'))
    }
    items.push(
      path(
        'M' + solid.join('L') + 'L' + dashed.slice().reverse().join('L') + 'Z',
        'fill="#ffcc2d" opacity=".24"',
      ),
    )
    for (const i of [4, 8])
      items.push(line(x(i), top, x(i), base, 'stroke="#b8b2a1" stroke-dasharray="3 3"'))
    items.push(
      line(x(q), top - 6, x(q), base + 4, 'stroke="#292720" stroke-width="1.2" stroke-dasharray="3 3"'),
    )
    items.push(
      path(
        'M' + solid.join('L'),
        `fill="none" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"`,
      ),
    )
    items.push(
      path(
        'M' + dashed.join('L'),
        `fill="none" stroke="${gold}" stroke-width="2.7" stroke-dasharray="6 5"`,
      ),
    )
    for (let i = 0; i <= 12; i++) {
      if (i !== q) items.push(dot(x(i), y(rows[i][market]), 3, ink))
      if (i % (compact ? 3 : 2) === 0)
        items.push(label(x(i), base + 21, 'Q' + i, i === q ? 'class="now"' : ''))
    }
    if (rows[q][backed] !== rows[q][market]) items.push(dot(x(q), y(rows[q][backed]), 5, gold))
    items.push(dot(x(q), y(rows[q][market]), 5.5, ink))
  }
  items.push('</svg>')
  el.innerHTML = items.join('')
}
