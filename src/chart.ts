import type { Model, View } from './models'

const colors = ['#17624e', '#c37834', '#6e82a1']
const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(n, hi))
const pos = (n: number) => Math.round(n * 100) / 100
type XY = [number, number]

// Shape-preserving cubic interpolation for the single, decreasing series.
// Only the circles represent computed outcomes. Linear markets use straight lines.
function path(points: XY[], smooth: boolean) {
  const slope = (i: number) => {
    const y = points[i][1]
    if (i === 0) return points[1][1] - y
    if (i === points.length - 1) return y - points[i - 1][1]
    const a = y - points[i - 1][1],
      b = points[i + 1][1] - y
    return a * b > 0 ? (2 * a * b) / (a + b) : 0
  }
  return points
    .map(([x, y], i) => {
      if (!i) return `M${x} ${y}`
      if (!smooth) return `L${x} ${y}`
      const [px, py] = points[i - 1],
        dx = (x - px) / 3
      return `C${pos(px + dx)} ${pos(py + slope(i - 1) / 3)} ${pos(x - dx)} ${pos(y - slope(i) / 3)} ${x} ${y}`
    })
    .join(' ')
}

function bounds(w: number) {
  return w < 420 ? [43, w - 14] : [57, w - 21]
}

export function nearest(el: HTMLElement, pointer: number, model: Model) {
  const box = el.getBoundingClientRect()
  const [left, right] = bounds(box.width)
  const fraction = clamp((pointer - box.left - left) / (right - left), 0, 1)
  return Math.round((model.max - model.min) * fraction) + model.min
}

export function chart(el: HTMLElement, model: Model, v: View, selection: number, compare: boolean) {
  const w = el.clientWidth,
    h = el.clientHeight
  if (!w || !h) return
  const [left, right] = bounds(w)
  const small = w < 420
  const top = 18,
    bottom = h - 48
  const { points, labels, yTicks } = v
  const count = points.length,
    single = labels.length === 1
  const idx = selection - model.min,
    cur = v.posted ?? idx
  const yMin = yTicks[0],
    yMax = yTicks[yTicks.length - 1]
  const x = (i: number) => pos(left + ((right - left) * i) / (count - 1))
  const y = (n: number) => pos(bottom - ((n / (v.scale || 1) - yMin) / (yMax - yMin)) * (bottom - top))
  const selectedX = x(cur),
    selectedY = y(points[cur][0])
  const text = (x: number, y: number, msg: string, anchor = 'middle', attrs = '') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" ${attrs}>${msg}</text>`
  const line = (x1: number, y1: number, x2: number, y2: number, attrs = '') =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" ${attrs}/>`
  const dot = (cx: number, cy: number, r: number, attrs: string) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" ${attrs}/>`
  const svg: string[] = []
  const description = labels.map((t, i) => t + ' ' + (v.format || String)(points[cur][i])).join(', ')
  svg.push(`<svg width="100%" height="100%" viewBox="0 0 ${w} ${h}" role="img" aria-label="${model.xLabel} ${cur + model.min}. ${description}">
    <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#57a484" stop-opacity=".29"/><stop offset="1" stop-color="#64aa8a" stop-opacity=".045"/>
    </linearGradient></defs>`)
  if (!single) {
    const space = small ? 76 : 94,
      start = (w + left - right + w - space * labels.length) / 2
    labels.forEach((s, j) => {
      const ax = start + space * j
      svg.push(
        line(ax, 6, ax + 15, 6, `stroke="${colors[j]}" stroke-width="2.6"`),
        text(ax + 21, 10, s, 'start'),
      )
    })
  }
  yTicks.forEach((t) => {
    const yy = y(t * (v.scale || 1))
    svg.push(
      line(
        left,
        yy,
        right,
        yy,
        t === 0 ? 'stroke="#aab5ac"' : 'stroke="#d9e1d9" stroke-dasharray="4 4"',
      ),
      text(left - 10, yy + 4, String(t), 'end'),
    )
  })
  svg.push(line(left, top, left, bottom, 'stroke="#b9c3ba"'))
  const stride = count > 11 ? (w < 480 ? 4 : 2) : 1
  for (let i = 0; i < count; i += stride) {
    svg.push(
      text(x(i), bottom + 21, String(i + model.min), 'middle', i === idx ? 'class="active-tick"' : ''),
    )
  }
  const mid = (top + bottom) / 2,
    off = small ? 10 : 12
  svg.push(
    text((left + right) / 2, h - 3, model.xLabel, 'middle', 'class="axis-title"'),
    text(off, mid, model.yLabel, 'middle', `class="axis-title" transform="rotate(-90 ${off} ${mid})"`),
  )

  const series = labels.map((_, j) => points.map((p, i): XY => [x(i), y(p[j])]))
  if (single) {
    svg.push(
      `<path d="${path(series[0], true)} L${right} ${bottom} L${left} ${bottom}Z" fill="url(#wash)"/>`,
    )
    svg.push(
      line(
        left,
        selectedY,
        selectedX,
        selectedY,
        'stroke="#22785f" stroke-dasharray="4 4" opacity=".65"',
      ),
    )
  }
  svg.push(
    line(
      selectedX,
      single ? selectedY : top + 5,
      selectedX,
      bottom,
      'stroke="#277860" stroke-width="1.25" stroke-dasharray="4 4"',
    ),
  )
  if (cur !== idx) {
    svg.push(
      line(
        x(idx),
        top + 9,
        x(idx),
        bottom,
        'stroke="#a86827" stroke-width="1.4" stroke-dasharray="4 4"',
      ),
      text(x(idx), top + 5, 'Cap', 'middle', 'style="fill:#985917;font-weight:600"'),
    )
  }
  if (compare && cur !== v.reference) {
    svg.push(
      line(
        x(v.reference),
        top,
        x(v.reference),
        bottom,
        'stroke="#a26828" stroke-width="1.3" stroke-dasharray="4 4"',
      ),
    )
  }
  for (const [j, ps] of series.entries()) {
    const color = colors[j]
    svg.push(
      `<path d="${path(ps, single)}" stroke="${color}" fill="none" stroke-width="${single ? 3.1 : 2.6}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    if (single)
      ps.forEach(([px, py], i) => {
        if (i !== cur)
          svg.push(dot(px, py, small ? 3.1 : 4.15, `stroke="${color}" stroke-width="2.1" fill="#fff"`))
      })
    if (compare && cur !== v.reference) {
      svg.push(dot(...ps[v.reference], 5, 'stroke="#fff" stroke-width="2" fill="#b46b23"'))
    }
    const [cx, cy] = ps[cur]
    svg.push(
      dot(cx, cy, single ? 12 : 9, `fill="${color}" fill-opacity=".16"`),
      dot(cx, cy, single ? 7 : 5.3, `stroke="white" stroke-width="2" fill="${color}"`),
    )
  }
  const tip = v.tip(cur),
    tw = tip.length * 7.7 + 20,
    th = 29
  const highest = Math.min(...series.map((s) => s[cur][1]))
  const offset = single && (small || cur < 3) ? tw * 0.41 : 0
  const tx = clamp(selectedX - tw / 2 + offset, left - 4, right - tw + 6)
  const below = highest < th + 18 + (single ? 0 : 15)
  const ty = below ? highest + 16 : highest - th - 18
  // At the top edge, place the label beside the dot so that it
  // does not obscure the steep part of a descending curve.
  const beside = single && below && right - selectedX > tw + 20
  const bx = beside ? selectedX + 17 : tx
  const by = beside ? highest - th / 2 : ty
  const arrowX = clamp(selectedX, tx + 8, tx + tw - 8)
  const arrowY = below ? ty : ty + th
  svg.push(`<g class="value-tag">
      <rect x="${bx}" y="${by}" width="${tw}" height="${th}" rx="6"/>
      <path display="${beside ? 'none' : 'inline'}" d="M${arrowX - 5} ${arrowY}l5 ${below ? -5 : 5}l5 ${below ? 5 : -5}Z"/>
      ${text(bx + tw / 2, by + 19, tip)}
    </g></svg>`)
  el.innerHTML = svg.join('')
}
