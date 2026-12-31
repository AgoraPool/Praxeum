// Explanations use one-based units for the chart. The Lean source
// uses zero-based indices for the same nonempty prefix.
const tex = String.raw
type Explanation = [string, string]
export const derivations: Record<string, [Explanation, Explanation, Explanation]> = {
  Marginal: [
    [
      'If one unit is lost, the household can give up its lowest-ranked use. Its score is the minimum over the uses served.',
      tex`MU(q)=\min_{1\le i\le q}s_i`,
    ],
    [
      'One more unit adds exactly one score to this set. Only the old minimum and the new score can determine the new minimum.',
      tex`MU(q+1)=\min(MU(q),s_{q+1})`,
    ],
    [
      'The minimum of two numbers never exceeds the first. It falls strictly when the new score is smaller than the old minimum.',
      tex`MU(q+1)\le MU(q)`,
    ],
  ],
  Capital: [
    [
      'The discount factor for one year is positive. For a nonnegative premium it is at most one.',
      tex`d=\frac{100}{100+r},\quad 0<d\le1`,
    ],
    [
      'Each extra year applies the same factor to a positive amount. The exact value is used before rounding.',
      tex`PV(t+1)=d\cdot PV(t)`,
    ],
    [
      'For any two dates in increasing order, the later value has extra factors. They are below one for a positive premium and equal to one for a zero premium.',
      tex`t<u\implies PV(u)\le PV(t)`,
    ],
  ],
  Exchange: [
    [
      'The first margin compares the buyer’s limit with the price. The second compares that price with the seller’s limit.',
      tex`G_B=B-p,\quad G_S=p-S`,
    ],
    [
      'Each margin is positive exactly when its first term exceeds the second. Both inequalities must hold.',
      tex`B-p>0,\quad p-S>0`,
    ],
    [
      'Combining the two tests gives the open interval of acceptable prices. Each implication can be reversed.',
      tex`G_B>0\ \land\ G_S>0\iff S<p<B`,
    ],
  ],
  Prices: [
    [
      'At any price p, each shop buys the positive part of the gap between its cutoff and p.',
      tex`d_i(p)=\max(0,v_i-p)`,
    ],
    [
      'When price rises from p to q each shop cuts its use by the price increase, capped at its old use.',
      tex`d_i(p)-d_i(q)=\min(q-p,d_i(p))`,
    ],
    [
      'Both reductions are nonnegative. Adding the two local inequalities gives the same ordering for total demand.',
      tex`p\le q\implies D(q)\le D(p)`,
    ],
  ],
  Ceiling: [
    [
      'Only price e makes the two schedules equal. Below e demand exceeds supply. Above e supply exceeds demand.',
      tex`D(p)=S(p)\iff p=e`,
    ],
    [
      'The posted price stays at equilibrium whenever the ceiling permits it. Otherwise it falls to the ceiling.',
      tex`p=\min(e,c)`,
    ],
    [
      'Since p is at most e, demand is 2e minus p and supply is p. Subtracting gives twice the gap, including zero when the ceiling does not bind.',
      tex`D(p)-S(p)=2(e-p)`,
    ],
  ],
}
