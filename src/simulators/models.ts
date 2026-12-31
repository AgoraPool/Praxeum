import menger from '../../public/portraits/menger.png'
import bohm from '../../public/portraits/bohm.png'
import mises from '../../public/portraits/mises.jpg'
import hayek from '../../public/portraits/hayek.jpg'
import rothbard from '../../public/portraits/rothbard.jpg'
import data from '../verified/tables.json'

// The JSON representation of a Lean triple (a, b, c) is [a, [b, c]].
const tables = data as {
  examples: typeof data.examples
  roads: typeof data.roads
  housing: typeof data.housing
  ambiguity: typeof data.ambiguity
  division: typeof data.division
  investigations: typeof data.investigations
  ecp: typeof data.ecp
  cycle: typeof data.cycle
  goods: [string, number][][]
  capital: number[][]
  exchange: [number, [number, boolean]][][][]
  prices: [number, [number, number]][][][]
  ceiling: [number, [number, [number, number]]][][]
}

export type Point = number[] // y values in legend order
export type Step = [string, string]
export type View = {
  scale?: number
  posted?: number
  points: Point[]
  labels: string[]
  yTicks: number[]
  steps: Step[]
  formula: string
  reference: number // zero-based point for comparison
  tip: (idx: number) => string
  format?: (v: number) => string
  note?: (i: number) => string
  theorem: string
}
export type Param = { name: string; values: string[]; min: number }
export type Model = {
  id: string
  portrait: string
  name: string
  full: string
  topic: string
  title: string
  intro: string
  module: string
  claim: string
  definition: string
  assumptions: string[]
  limit: string
  book: string
  chapter: string
  year: number
  url: string
  xLabel: string
  yLabel: string
  min: number
  max: number
  slider: string
  params: Param[]
  defaults: number[]
  view: (settings: number[]) => View
}

const hundred = [0, 20, 40, 60, 80, 100]
const prices = (name: string, min = 0, max = 20): Param => ({
  name,
  min,
  values: Array.from({ length: max - min + 1 }, (_, i) => '$' + (i + min)),
})
const prev = (i: number) => Math.max(0, i - 1)
const cents = (x: number) => '$' + (x / 100).toFixed(2)
const signed = (x: number) => (x < 0 ? '−$' : '$') + Math.abs(x)
const relation = (a: number, b: number) => (a < b ? '<' : a > b ? '>' : '=')
const goods = ['Water', 'Grain', 'Firewood']
const tex = String.raw

export const models: Model[] = [
  {
    id: 'menger',
    portrait: menger,
    name: 'Carl Menger',
    full: 'Carl Menger',
    topic: 'Marginal utility',
    title: 'Diminishing Marginal Utility',
    intro: 'As supply grows, each additional unit can serve a less urgent need.',
    module: 'Marginal',
    book: 'Principles of Economics',
    chapter: 'Chapter III, The Theory of Value',
    year: 1871,
    url: 'https://mises.org/library/book/principles-economics',
    claim:
      'Adding one use cannot raise the priority of the least important use served. The decrease is strict precisely when the new use ranks below all previous ones.',
    definition: tex`MU(q+1)=\min\{MU(q),s_{q+1}\}`,
    assumptions: [
      'One household assigns each interchangeable unit to one use in priority order.',
      'After losing a unit, the household can reassign the remaining units freely.',
      'A higher score means a higher priority. The scores encode order only.',
    ],
    limit:
      'The example scores are invented. The gaps between them do not measure changes in happiness. Lean counts from index 0, which represents the first unit on the chart.',
    xLabel: 'Quantity (units)',
    yLabel: 'Marginal utility',
    slider: 'Quantity',
    min: 1,
    max: 10,
    defaults: [4, 0],
    params: [{ name: 'Good', values: goods, min: 0 }],
    view: ([q, g]) => {
      const row = tables.goods[g]
      const b = Math.max(q, 2),
        a = b - 1
      const [oldUse, old] = row[a - 1],
        [newUse, next] = row[b - 1]
      const tied = old === next
      return {
        labels: ['Marginal utility'],
        points: row.map((r) => [r[1]]),
        yTicks: hundred,
        tip: (i) => `MU = ${row[i][1]}`,
        note: (i) => row[i][0],
        reference: q === 1 ? 1 : q - 2,
        steps: [
          [
            'Rank the uses',
            `The household uses ${goods[g].toLowerCase()} for its most urgent needs first. Higher scores mean higher priority.`,
          ],
          [
            'Add one unit',
            `Unit ${a} goes to ${oldUse} (${old}). The next unit goes to ${newUse} (${next}).`,
          ],
          [
            'Compare marginal utility',
            tied
              ? 'The two uses rank equally. Marginal utility stays the same.'
              : 'The new use ranks below every earlier use, so marginal utility falls.',
          ],
        ],
        formula: tex`MU(${b}) = ${next} ${tied ? '=' : '<'} ${old} = MU(${a})`,
        theorem: tied ? 'Marginal.diminishing' : 'Marginal.strict_iff',
      }
    },
  },
  {
    id: 'bohm-bawerk',
    portrait: bohm,
    name: 'Böhm-Bawerk',
    full: 'Eugen von Böhm-Bawerk',
    topic: 'Time preference',
    title: 'Time Preference',
    intro: 'How does waiting change the present value of a future payment?',
    module: 'Capital',
    book: 'The Positive Theory of Capital',
    chapter: 'Book V, Present and Future',
    year: 1889,
    url: 'https://www.econlib.org/library/BohmBawerk/bbPTC.html?chapter_num=33#book-reader',
    claim:
      'For a positive future payment and a positive annual premium, a longer wait strictly lowers present value. A zero premium leaves the value unchanged.',
    definition: tex`PV(t)=F\left(\frac{100}{100+r}\right)^t`,
    assumptions: [
      'The future payment F is certain and fixed at $100 in the simulation.',
      'The annual premium r is a constant whole percentage. Time t is measured in whole years.',
      'Values compound annually. Lean compares exact fractions and rounds the display down to cents.',
    ],
    limit:
      'The model assumes the premium. It illustrates one consequence of time preference without establishing why people value present goods more.',
    xLabel: 'Waiting time (years)',
    yLabel: 'Present value ($)',
    slider: 'Years',
    min: 0,
    max: 10,
    defaults: [5, 10],
    params: [
      { name: 'Annual premium', values: Array.from({ length: 21 }, (_, i) => i + '%'), min: 0 },
    ],
    view: ([t, r]) => {
      const row = tables.capital[r],
        a = prev(t),
        b = a + 1
      return {
        points: row.map((v) => [v]),
        yTicks: hundred,
        labels: ['Present value'],
        reference: t === 0 ? 1 : a,
        scale: 100,
        format: cents,
        tip: (i) => `PV = ${cents(row[i])}`,
        steps: [
          [
            'Fix the future payment',
            'Compare the same guaranteed $100 payment at two different dates.',
          ],
          [
            'Discount each year',
            `At ${r}% a year, its value today is ${cents(row[a])} for year ${a} and ${cents(row[b])} for year ${b}.`,
          ],
          [
            'Compare present values',
            r
              ? 'Each extra year multiplies the exact value by a positive factor below one.'
              : 'At zero percent the discount factor is one. Waiting makes no difference.',
          ],
        ],
        formula: tex`PV(${b}) ${r ? '<' : '='} PV(${a})`,
        theorem: r ? 'Capital.presentValue_strict' : 'Capital.zero_premium_exact',
      }
    },
  },
  {
    id: 'mises',
    portrait: mises,
    name: 'Ludwig von Mises',
    full: 'Ludwig von Mises',
    topic: 'Voluntary exchange',
    title: 'Gains from Voluntary Exchange',
    intro: 'A trade can benefit both parties when their valuations differ.',
    module: 'Exchange',
    book: 'Human Action',
    chapter: 'Chapter XVI, §2, Valuation and Appraisement',
    year: 1949,
    url: 'https://mises.org/online-book/human-action/chapter-xvi-prices/2-valuation-and-appraisement',
    claim:
      'Both parties strictly prefer the trade exactly when the price lies above the seller’s minimum and below the buyer’s maximum.',
    definition: tex`G_B=B-p,\qquad G_S=p-S`,
    assumptions: [
      'One buyer and one seller consider trading one indivisible good at a whole-dollar price p.',
      'The buyer’s maximum B and the seller’s minimum S are fixed. A party is indifferent at their threshold.',
      'Each person prefers a positive margin. Transaction costs and uncertainty are absent.',
    ],
    limit:
      'Margins express differences in money. Their sum is an accounting identity and does not compare the two people’s satisfaction.',
    xLabel: 'Offer price ($)',
    yLabel: 'Gain ($)',
    slider: 'Offer',
    min: 0,
    max: 20,
    defaults: [10, 16, 6],
    params: [prices('Buyer max.'), prices('Seller min.')],
    view: ([p, b, s]) => {
      const row = tables.exchange[b][s]
      const [buyer, [seller, mutual]] = row[p]
      return {
        points: row.map(([x, [y]]) => [x, y]),
        yTicks: [-20, -10, 0, 10, 20],
        labels: ['Buyer', 'Seller'],
        reference: b,
        tip: (i) => `Offer $${i}`,
        format: signed,
        steps: [
          [
            'Set the thresholds',
            `The buyer will pay up to $${b}. The seller will accept at least $${s}.`,
          ],
          [
            'Check both margins',
            `At $${p}, the buyer’s margin is ${signed(buyer)} and the seller’s is ${signed(seller)}.`,
          ],
          [
            'Test for mutual gain',
            mutual
              ? 'Both margins are positive. Each party prefers this trade.'
              : b <= s + 1
                ? 'No whole-dollar price lies strictly between the two limits in the required order.'
                : buyer === 0 || seller === 0
                  ? 'One party is indifferent at this price, so the gain is not strictly mutual.'
                  : 'One party would lose at this price. Move the offer between the two limits.',
          ],
        ],
        formula: tex`G_B=${buyer},\quad G_S=${seller}`,
        theorem: 'Exchange.mutualGain_iff',
      }
    },
  },
  {
    id: 'hayek',
    portrait: hayek,
    name: 'F. A. Hayek',
    full: 'Friedrich August Hayek',
    topic: 'Price signals',
    title: 'Prices as Signals',
    intro: 'Two workshops respond to the same price using only local knowledge.',
    module: 'Prices',
    book: 'The Use of Knowledge in Society',
    chapter: 'American Economic Review, vol. 35, no. 4, pp. 519–530',
    year: 1945,
    url: 'https://www.econlib.org/library/Essays/hykKnw.html',
    claim:
      'If the price of an input rises, total demand across the two workshops cannot increase. Each workshop needs only its own cutoff and the common price.',
    definition: tex`d_i(p)=\max(0,v_i-p)`,
    assumptions: [
      'Two independent workshops use the same material. Each sees the same price p and has its own cutoff vᵢ.',
      'Each workshop uses one less unit for every dollar the price rises, until its demand reaches zero.',
      'Both cutoffs stay fixed as the price changes.',
    ],
    limit:
      'This example illustrates how a price can coordinate local responses. It takes the price as given and makes no claim that the resulting allocation is optimal.',
    xLabel: 'Input price ($)',
    yLabel: 'Units demanded',
    slider: 'Price',
    min: 0,
    max: 20,
    defaults: [7, 12, 18],
    params: [prices('A cutoff'), prices('B cutoff')],
    view: ([p, a, b]) => {
      const row = tables.prices[a][b]
      const [x, [y, total]] = row[p]
      const lo = prev(p),
        hi = lo + 1,
        before = row[lo][1][1],
        after = row[hi][1][1]
      return {
        points: row.map(([A, [B, t]]) => [t, A, B]),
        labels: ['Total', 'Shop A', 'Shop B'],
        yTicks: [0, 10, 20, 30, 40],
        tip: (i) => `Total = ${row[i][1][1]}`,
        reference: p === 0 ? 1 : lo,
        steps: [
          [
            'Broadcast a price',
            `Both workshops see $${p}. Only A knows its cutoff of $${a}, and only B knows its cutoff of $${b}.`,
          ],
          [
            'Decide locally',
            `A demands ${x} units and B demands ${y}. Together they use ${total} units.`,
          ],
          [
            'Compare total use',
            `As the price rises from $${lo} to $${hi}, total demand ${before === after ? 'stays at zero.' : 'falls from ' + before + ' to ' + after + ' units.'}`,
          ],
        ],
        formula: tex`D(${hi})=${after} ${relation(after, before)} ${before}=D(${lo})`,
        theorem: 'Prices.total_nonincreasing',
      }
    },
  },
  {
    id: 'rothbard',
    portrait: rothbard,
    name: 'Murray Rothbard',
    full: 'Murray N. Rothbard',
    topic: 'Price ceilings',
    title: 'Price Ceilings and Shortages',
    intro: 'A binding ceiling puts the price below the market-clearing level.',
    module: 'Ceiling',
    book: 'Power and Market',
    chapter: 'Chapter 3, §1, Price Control',
    year: 1970,
    url: 'https://mises.org/online-book/man-economy-and-state-power-and-market/3-triangular-intervention/1-price-control',
    claim:
      'With these schedules a ceiling below the clearing price creates a shortage of twice the price gap. A ceiling at or above the clearing price leaves the market in balance.',
    definition: tex`D(p)=\max(0,2e-p),\quad S(p)=p`,
    assumptions: [
      'The two fixed schedules have unit slopes in magnitude while quantities are positive.',
      'The clearing price is e. A ceiling c sets the highest legal price. The posted price is the smaller of e and c.',
      'The shortage equals unmet demand at the posted price.',
    ],
    limit:
      'The factor of two comes from the chosen slopes. The model omits rationing, informal markets, changes in quality and long-run adjustment.',
    xLabel: 'Market price ($)',
    yLabel: 'Quantity (units)',
    slider: 'Ceiling',
    min: 0,
    max: 20,
    defaults: [6, 10],
    params: [prices('Clearing price', 5, 15)],
    view: ([c, e]) => {
      const row = tables.ceiling[e]
      const [p, short] = row[c][1][1],
        [d, [s]] = row[p]
      return {
        points: row.map(([d, [s]]) => [d, s]),
        labels: ['Demand', 'Supply'],
        yTicks: [0, 5, 10, 15, 20, 25, 30],
        posted: p,
        reference: e,
        tip: (i) => `Price $${i}`,
        steps: [
          [
            'Find the clearing price',
            `At $${e}, buyers demand ${e} units and sellers supply ${e} units.`,
          ],
          [
            'Apply the ceiling',
            `The $${c} cap ${c < e ? 'lowers' : 'leaves'} the posted price ${c < e ? 'to' : 'at'} $${p}. Demand is ${d} units and supply is ${s}.`,
          ],
          [
            'Check for a shortage',
            short
              ? `Buyers want ${short} more units than sellers offer. Both sides contribute to the gap.`
              : 'The cap allows the clearing price. All demand is met.',
          ],
        ],
        formula: tex`D(${p})-S(${p})=${d}-${s}=${short}`,
        theorem: short ? 'Ceiling.binding_shortage' : 'Ceiling.nonbinding_clears',
      }
    },
  },
]
