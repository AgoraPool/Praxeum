import latestBaseline from '../docs/coverage-328f123.json' with { type: 'json' }
import { caseIndex } from '../src/simulators/caseIndex.ts'
import { caseText } from '../src/simulators/caseText.ts'
import tables from '../src/verified/tables.json' with { type: 'json' }
import metadata from '../src/verified/audit.json' with { type: 'json' }

import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { builtinNotes, evidence } from '../src/brain/data.ts'
import { bookRows } from '../src/brain/bookData.ts'
import { byNote, editions } from '../src/collection/index.ts'
import { questions } from '../src/translation/questions.ts'
import { articles } from '../tests/repository.mjs'
import baseline from '../docs/coverage-baseline.json' with { type: 'json' }
import { translateCzech } from '../src/translation/czech.ts'

export function measureCoverage() {
  const available = new Set(articles.map((a) => a.id))
  return builtinNotes.map((n) => {
    const works = byNote.get(n.id) ?? []
    const readings = new Set([
      ...n.readings.filter((k) => available.has(k)),
      ...articles.filter((a) => a.notes?.includes(n.id)).map((a) => a.id),
    ])
    return {
      id: n.id,
      books: bookRows.filter((b) => b.question === n.id).length,
      readings: readings.size,
      records: evidence.filter((e) => e.notes.includes(n.id)).length,
      cs: works.filter((w) => w.lang === 'cs').length,
      en: works.filter((w) => w.lang === 'en').length,
      simulator: n.simulator ?? '',
      proof: n.proof ?? '',
    }
  })
}
export const thin = (r) => r.readings <= 1 && r.records <= 1 && !r.simulator && !r.proof

const compare = (a, b) =>
  b.books - a.books || a.cs - b.cs || a.en - b.en || a.id.localeCompare(b.id, 'en')
export const priority = baseline.filter((r) => thin(r) && r.books >= 5).sort(compare)
export const additions = {
  transition: 'orderly-exit',
  uncertainty: 'robust-choice',
  secession: 'dividing-assets',
  'civilian-immunity': 'civilian-protection',
  curriculum: 'education-standards',
  'research-grants': 'science-funding',
}
const studies = [
  'exit-capacity',
  'exit-scale',
  'study-ellsberg-lotteries',
  'study-ambiguity-portfolios',
  'study-nih-patenting',
  'study-nih-publications',
  'study-celera-access',
  'study-gene-patents',
  'study-dutch-grants',
  'rights-exam-signaling',
  'rights-school-autonomy',
  'rights-peacekeeping-presence',
]

const titles = new Map(builtinNotes.map((note) => [note.id, note.title]))
const renderLink = (id) =>
  `[${titles.get(id)}](http://localhost:3000/#note/${id})<br>${questions[id]}`
const model = (r) =>
  r.simulator ? `[${r.simulator}](http://localhost:3000/#simulator/${r.simulator})` : '—'
const fields = (r) =>
  `${r.books} | ${r.readings} | ${r.records} | ${r.cs} / ${r.en} | ${model(r)} | ${r.proof || '—'}`

// The list is bound to the second audit, independent of later improvements
// to the same questions. A journal article can be theoretical or a review.
const newWorks = [
  'markets-metals',
  'markets-pass-through',
  'markets-dominant-currency',
  'markets-income-channels',
  'markets-danish-rates',
  'markets-american-rates',
  'markets-harvest-loans',
  'markets-trader-entry',
  'markets-grain-reserves',
  'markets-scarcity-review',
  'markets-season-length',
  'markets-stock-indicators',
  'markets-fishing-rights',
  'markets-leaseholds',
  'markets-vesting',
  'markets-research-time',
  'markets-mill-trade',
  'markets-learning-model',
  'markets-tinplate',
  'markets-korea-industry',
  'cz-urza-prace',
  'labor-va-nurses',
  'labor-peer-pay',
  'cz-kolektivni-smlouva',
  'labor-union-safety',
  'labor-union-inequality',
  'cz-fs-dan-firem',
  'labor-europe-tax-bargain',
  'labor-dividend-reform',
  'cz-cssz-duchod',
  'labor-old-age-assistance',
  'labor-pension-accounts',
  'cz-urza-umeni',
  'labor-opera-match',
  'labor-arts-grants',
  'cz-csu-prace-cizincu',
  'labor-swiss-border',
  'labor-bracero',
  'ethics-bumblebee-choice',
  'ethics-happy-habeas',
  'ethics-czech-animal-protection',
  'ethics-urza-arms',
  'ethics-waiting-periods',
  'ethics-sen-liberal',
  'ethics-rothbard-welfare',
  'ethics-authority-game',
  'ethics-decision-rights',
  'ethics-coi-practices',
  'ethics-taxi-information',
  'ethics-expert-liability',
  'ethics-court-fees',
  'ethics-italian-clemency',
  'ethics-czech-mediation',
].map((id) => editions.get(id))
const journals = newWorks.filter(
  (w) =>
    ['paper', 'study'].includes(w.kind) &&
    !['cz-urza-prace', 'cz-urza-umeni', 'ethics-rothbard-welfare'].includes(w.id),
)
function recentCoverage(rows) {
  const before = latestBaseline.filter(thin).sort(compare)
  const totalStates = caseIndex.reduce((sum, c) => sum + tables.investigations[c.id].rows.length, 0)
  const totalProofs = Object.keys(metadata.audit).filter((t) =>
    caseIndex.some((i) => t.startsWith(i.prefix)),
  ).length
  const lines = [
    '## The remaining 17 questions · Zbývajících 17 otázek',
    '',
    `The [second snapshot](coverage-328f123.json) records the ${before.length} remaining questions at commit 328f123. Each now has a dedicated bilingual article, a model, a proof and source material in both languages. Counts include links from other articles. The models have ${totalStates} selectable states and ${totalProofs} formal results. A small example can overturn a universal claim without showing how often it fails.`,
    '',
    `[Druhý přehled](coverage-328f123.json) zachycuje ${before.length} zbývajících otázek ve verzi 328f123. Každá má nyní vlastní dvojjazyčný článek, model, důkaz a prameny v obou jazycích. Započítáváme také odkazy z jiných článků. Modely mají ${totalStates} možných nastavení a ${totalProofs} formálních výsledků. Protipříklad může vyvrátit obecný výrok, aniž bychom věděli, jak často selhává.`,
    '',
    '| Article · Článek | Readings · Články | Records · Doklady | CZ / EN | Simulator · Simulátor | Lean |',
    '|---|---:|---:|---:|---|---|',
  ]
  for (const old of before) {
    const row = rows.find((r) => r.id === old.id)
    const item = caseIndex.find((c) => c.note === row.id)
    const a = articles.find((a) => a.id === item.article)
    const t = caseText[item.id]
    const path = 'http://localhost:3000/#simulator/' + item.id
    lines.push(
      `| [${a.title}](../content/articles/${a.id}.md)<br>${translateCzech(a.title)} | ${old.readings} → ${row.readings} | ${old.records} → ${row.records} | ${row.cs} / ${row.en} | [${t.title}](${path})<br>${translateCzech(t.title)} | [${item.proof}](../Economics/${item.module}.lean) |`,
    )
  }
  lines.push(
    '',
    '### Journal articles by question · Časopisecké práce podle otázky',
    '',
    `The ${newWorks.length} new catalog records include ${journals.length} distinct journal articles. The list includes empirical studies, reviews and theory. Publication records may provide only an abstract. Read the source guide and the limitations before interpreting a numeric result. A paper cited more than once counts as one work.`,
    '',
    `Mezi ${newWorks.length} novými záznamy je ${journals.length} různých časopiseckých článků. Seznam zahrnuje empirické studie, přehledy a teoretické práce. U některých vydavatelů je dostupný jen abstrakt. Před výkladem čísel si přečtěte průvodce i omezení výsledku. Opakovaně citovanou práci počítáme jednou.`,
    '',
  )
  for (const item of caseIndex) {
    const a = articles.find((a) => a.id === item.article)
    const sources = new Set(a.sources.map((s) => s.url))
    lines.push(`#### ${titles.get(item.note)} · ${questions[item.note]}`, '')
    for (const w of journals.filter((w) => sources.has(w.url))) {
      lines.push(
        `- [${w.title}](COLLECTION.md#${w.id}) · ${w.publisher} (${w.year}) · ${w.access === 'record' ? 'record or abstract / záznam či abstrakt' : 'full text / plný text'}`,
      )
    }
    const record = evidence.find((r) => r.notes[0] === item.note && sources.has(r.url))
    if (record)
      lines.push(
        '',
        `[${record.title}](http://localhost:3000/#archive/${record.id}) · ${translateCzech(record.title)}`,
      )
    lines.push('')
  }
  return lines
}

export function coverageReport() {
  const rows = measureCoverage()
  const remaining = rows.filter(thin).sort(compare)
  function count(label, predicate) {
    return `| ${label} | ${baseline.filter(predicate).length} | ${latestBaseline.filter(predicate).length} | ${rows.filter(predicate).length} |`
  }
  const lines = [
    '# Brain coverage · Pokrytí otázek',
    '',
    'We checked every built-in question against both book indexes, the bundled readings, the evidence archive, the source catalog and direct links to simulators and proofs. This measures visible support. It cannot measure reader demand, truth or research quality.',
    '',
    'U všech vestavěných otázek jsme prověřili vazby na oba knižní rejstříky, články, archiv dokladů, katalog pramenů, simulátory a důkazy. Počet odkazů ukazuje rozsah podkladů. Nevypovídá o zájmu čtenářů, pravdivosti ani kvalitě výzkumu.',
    '',
    '| Questions with … · Otázky podle pokrytí | [c8eb498](coverage-baseline.json) | [328f123](coverage-328f123.json) | Current · Nyní |',
    '|---|---:|---:|---:|',
    count('At most one reading · Nejvýše jeden článek', (r) => r.readings <= 1),
    count('At most one evidence record · Nejvýše jeden doklad', (r) => r.records <= 1),
    count('No Czech source · Bez českého pramene', (r) => !r.cs),
    count('No English source · Bez anglického pramene', (r) => !r.en),
    count('Thin coverage · Slabé pokrytí', thin),
    '',
    ...recentCoverage(rows),
    '## First six questions · Prvních šest otázek',
    '',
    `We marked a question as thin when it had at most one reading, at most one evidence record and no direct simulator or proof. We took every such question linked to at least five of the ${bookRows.length} sections in [Rothbard A to Z and Anarchokapitalismus](BOOKS.md). This favors recurring questions in these books. Many sections can discuss just one argument.`,
    '',
    'Za slabě pokrytou považujeme otázku s nejvýše jedním článkem a jedním dokladem bez přímého odkazu na simulátor či důkaz. Vybrali jsme všechny takové otázky, k nimž vede alespoň pět oddílů dvou knih. Výběr tak zvýhodňuje častá témata v těchto knihách. Více oddílů může rozebírat jediný argument.',
    '',
    '| Question · Otázka | Sections · Oddíly | Readings · Články | Records · Doklady | New reading · Nový článek |',
    '|---|---:|---:|---:|---|',
    ...priority.map((r) => {
      const now = rows.find((x) => x.id === r.id)
      const a = articles.find((a) => a.id === additions[r.id])
      return `| ${renderLink(r.id)} | ${r.books} | ${r.readings} → ${now.readings} | ${r.records} → ${now.records} | [${a.title}](../content/articles/${a.id}.md)<br>${translateCzech(a.title)} |`
    }),
    '',
    'The transition reading and its sources also expand privatization. A cash constraint and a choice under uncertainty admit formal models. Whether a right exists, whether a transition is just and whether an observed association is causal require independent arguments.',
    '',
    'Článek o přechodu a jeho prameny rozšiřují i téma privatizace. Omezení hotovostí a rozhodování za nejistoty lze formalizovat. Existence práv, spravedlnost přechodu i příčinná souvislost mezi pozorovanými jevy vyžadují samostatné zdůvodnění.',
    '',
    '## Selected peer-reviewed research · Vybrané recenzované práce',
    '',
    'Links lead to bilingual guides with the original source. Findings drawn from abstracts are limited to what those abstracts report. The theoretical model of country size is separate from the empirical studies. The World Bank working paper, statutes and reference articles fall outside this list.',
    '',
    'Odkazy vedou na dvojjazyčné průvodce s původním pramenem. U abstraktů vycházíme jen z uvedených výsledků. Teoretický model velikosti zemí odlišujeme od empirických studií. Pracovní studii Světové banky, zákony a encyklopedická hesla sem nepočítáme.',
    '',
    ...studies.map((id) => {
      const w = editions.get(id)
      return `- [${w.title}](COLLECTION.md#${id}) · ${w.publisher} (${w.year}) · ${w.access === 'record' ? 'abstract / abstrakt' : 'full text / plný text'}`
    }),
    '',
    '## Next questions · Další otázky',
    '',
    remaining.length
      ? 'Sorted by book sections, then by fewer Czech and English sources. · Řazeno podle počtu oddílů a pak od nejnižšího počtu českých a anglických pramenů.'
      : 'No question still meets all four conditions for thin coverage. Some questions still have a single reading or lack a source in one language. See the table below. · Žádná otázka už nesplňuje všechny čtyři podmínky slabého pokrytí. Některé otázky však mají jediný článek nebo jim chybí pramen v jednom jazyce. Podrobnosti jsou v tabulce níže.',
    '',
    ...remaining.map((r) => `- ${renderLink(r.id)} · ${r.books} · CZ / EN ${r.cs} / ${r.en}`),
    '',
    `## All ${rows.length} questions · Všech ${rows.length} otázek`,
    '',
    'Readings count each article once across both directions of the link. Records are archive entries. CZ / EN counts editions by source language, regardless of the interface translation. Model and proof columns show direct question links only. Live relay articles are excluded. Open local links with the app running on port 3000.',
    '',
    'Každý článek započítáváme jen jednou bez ohledu na směr odkazu. Doklady jsou záznamy v archivu. CZ / EN udává počet vydání podle jazyka pramene bez ohledu na překlad rozhraní. Uvádíme jen přímé odkazy z otázky na model a důkaz. Články z relé se nezapočítávají. Místní odkazy fungují s aplikací na portu 3000.',
    '',
    '| Question · Otázka | Sections · Oddíly | Readings · Články | Records · Doklady | CZ / EN | Model | Proof · Důkaz |',
    '|---|---:|---:|---:|---:|---|---|',
    ...rows.sort(compare).map((r) => `| ${renderLink(r.id)} | ${fields(r)} |`),
    '',
    'Regenerate · Obnovit přehled — `node scripts/coverage.mjs`',
    '',
  ]
  return lines.join('\n')
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  writeFileSync(new URL('../docs/COVERAGE.md', import.meta.url), coverageReport())
