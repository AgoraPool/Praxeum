import { caseIndex } from '../simulators/caseIndex'
import { caseText } from '../simulators/caseText'
import { math } from '../shared/math'
import { $, icon, esc, seal } from '../shared/ui'
import { models } from '../simulators/models'
import { showCode, modal } from './reference'
import { hero } from '../library/catalog'
import meta from '../verified/audit.json'

const audit: Record<string, string[]> = meta.audit
export const capsules: Record<
  string,
  { name: string; title: string; result: string; formula: string }
> = {
  roads: {
    name: 'toll_break_even',
    title: 'How many tolls pay the bill?',
    result:
      'At a fixed positive toll, annual toll revenue covers cost precisely when paid crossings reach the cost divided by the toll, rounded up. This calculation leaves demand open.',
    formula: String.raw`q\ \geq\ \left\lceil C/t\right\rceil`,
  },
  ip: {
    name: 'contract_counterexample',
    title: 'Can one promise bind a stranger?',
    result:
      'A counterexample with two people satisfies the rule that all signatories are bound while leaving a non-signatory free. A general restriction needs an additional premise, for example a statute.',
    formula: String.raw`(\forall x,\ A(x)\to R(x))\not\Rightarrow\forall x,\ R(x)`,
  },
  calculation: {
    name: 'bridge_reversal',
    title: 'When does the cheaper design change?',
    result:
      'Design A uses two extra beams and saves two hours. If the beam price rises from below the hourly wage to above it, the cheaper design switches from A to B.',
    formula: String.raw`A-B=2(p_{\rm steel}-w)`,
  },
}
const names = Object.keys(audit)
export function inspect(theorem: string) {
  if (!Object.hasOwn(audit, theorem)) return
  const module = theorem.split('.')[0]
  modal(
    'proof',
    'Lean proof',
    `<div class="proof-select">
      <label for="file">Theorem</label><div class="field"><select id="theorem">${names
        .filter((n) => n.startsWith(module + '.'))
        .map(
          (n) =>
            `<option value="${n}" ${n === theorem ? 'selected' : ''}>${n.split('.')[1]}</option>`,
        )
        .join('')}</select>${icon('ChevronDown', 16)}</div>
      ${seal}</div><input hidden id="file" value="${module}"/>
      <div id="code-view" data-theorem="${theorem}"></div>
      <details class="audit"><summary>Verification details</summary>
      <p>${esc(meta.version)}. Trust level 0. No unfinished proofs or custom axioms.</p>
      <p id="deps"></p><p>Source SHA-256</p><code>${meta.sourceHash}</code></details>`,
  )
  const select = $('#theorem') as HTMLSelectElement
  const update = () => {
    $('#code-view').dataset.theorem = select.value
    $('#deps').textContent =
      'Standard foundations used by this theorem — ' + (audit[select.value].join(', ') || 'none')
    showCode()
  }
  select.onchange = update
  update()
}
export function capsule(id: string) {
  const c = capsules[id]
  if (!c) return ''
  return `<aside class="capsule"><div>${seal}</div><h3>${c.title}</h3>
    <p>${c.result}</p><div class="formula">${math(c.formula)}</div>
    <button class="action" data-theorem-id="Institutions.${c.name}">${icon('CodeXml')}Inspect the proof</button></aside>`
}

export function showProofs() {
  const groups = [
    {
      title: 'The Economic Calculation Problem',
      module: 'Calculation',
      url: '#simulator/ecp',
      summary:
        'How marginal bids support an allocation, and why identical physical reports can hide different opportunity costs.',
    },
    {
      title: 'Prices and local feedback',
      module: 'Feedback',
      url: '#simulator/ecp',
      summary:
        'When a board converges on the best split, what a firm can infer from a quote, and when private bids omit a benefit.',
    },
    {
      title: 'Austrian Business Cycle Theory',
      module: 'Cycle',
      url: '#simulator/cycle',
      summary:
        'Rate compression, commitments beyond sustainable funding, and the conditions for abandonment at rollover.',
    },
    {
      title: 'Who pays for the road?',
      module: 'Roads',
      url: '#simulator/road-funding',
      summary:
        'How a refund changes the risk of pledging, when one household can tip a repair into funding and when it can ride for free.',
    },
    {
      title: 'Rental homes and openings',
      module: 'Housing',
      url: '#simulator/rental-access',
      summary: 'When can rental stock grow while fewer homes become available to new tenants?',
    },
    {
      title: 'Choice under uncertainty',
      module: 'Ambiguity',
      url: '#simulator/uncertain-choice',
      summary: 'When do decision rules disagree, and how much is perfect information worth?',
    },
    {
      title: 'Dividing a balance sheet',
      module: 'Division',
      url: '#simulator/exit-ledger',
      summary: 'Which payment achieves equal net wealth per person, and when is it affordable?',
    },
    {
      title: 'Incentives, funding and welfare',
      module: 'Debate',
      url: '#critiques',
      summary:
        'Compare incentives to undercut, test three funding promises and see why ordinal preferences cannot determine a sum of utilities.',
    },
    {
      title: 'Incentives and identification',
      module: 'Reasoning',
      url: '#studies/R58',
      summary:
        'What an observed outcome can identify, how an incentive can reward a hidden loss and when a voluntary project can cover its costs.',
    },
    {
      title: 'Money and capital',
      module: 'Money',
      url: '#studies/R10',
      summary:
        'How a loan changes a balance sheet, what redemption requires and why the same technologies can change rank twice.',
    },
    {
      title: 'Markets and labor',
      module: 'Markets',
      url: '#studies/R170',
      summary:
        'How market power, freight, information and bargaining change comparisons of feasible choices.',
    },
    {
      title: 'Rights, authority and risk',
      module: 'Liberties',
      url: '#studies/R6',
      summary:
        'Examples about remedies, vetoes, voting and enforcement. The choice of rights and duties is a separate argument.',
    },
    ...caseIndex.map((item) => ({
      title: caseText[item.id].title,
      module: item.module,
      url: '#simulator/' + item.id,
      summary: caseText[item.id].method,
      prefix: item.prefix,
    })),
    ...models.map((m) => ({
      title: m.title,
      module: m.module,
      url: '#simulator/' + m.id,
      summary: m.claim,
    })),
    ...Object.entries(capsules).map(([id, c]) => ({
      title: c.title,
      module: 'Institutions',
      url: '#read/' + id,
      summary: c.result,
      proof: c.name,
    })),
  ]
  $('#main').innerHTML =
    hero(
      'Lean proofs',
      `${names.length} theorems checked in Lean 4. Each result depends on the assumptions in its model.`,
    ) +
    `<div class="wrap page proof-list">
    <details class="methods"><summary>What does verification mean?</summary>
       <p>Lean checks each proof against its statement. The build rejects warnings, unfinished proofs and dependencies beyond Lean’s standard foundations. The charts use values computed in Lean. Browser rendering and written interpretations are separate from this check.</p>
       <p>The historical claims, ethical premises and economic assumptions are open to debate. Select a theorem to see the definitions, hypotheses, proof, and audit details.</p></details>
    ${groups
      .map((g) => {
        const list = names.filter((n) => {
          const [mod, id] = n.split('.')
          if ('prefix' in g) return n.startsWith(g.prefix)
          if (g.module === 'Institutions' && 'proof' in g)
            return id === g.proof || (g.proof === 'bridge_reversal' && id === 'bridge_comparison')
          return mod === g.module || (g.module === 'Marginal' && mod === 'Examples')
        })
        return `<article class="panel proof-row"><div><h2>${g.title}</h2><p>${g.summary}</p><a class="read-link" href="${g.url}">${g.url.startsWith('#studies/') ? 'Open study' : g.module === 'Institutions' ? 'Read the argument' : g.module === 'Debate' ? 'Explore critiques' : 'Open simulator'} ${icon('ArrowRight', 15)}</a></div>
       <div class="lemmas">${list.map((n) => `<button data-theorem-id="${n}">${icon('CodeXml', 16)}${n.split('.')[1]}${icon('ArrowUpRight', 14)}</button>`).join('')}</div></article>`
      })
      .join('')}</div>`
}
