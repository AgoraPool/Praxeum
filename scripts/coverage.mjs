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

export function coverageReport() {
  const rows = measureCoverage()
  const remaining = rows.filter(thin).sort(compare)
  function count(label, predicate) {
    return `| ${label} | ${baseline.filter(predicate).length} | ${rows.filter(predicate).length} |`
  }
  const lines = [
    '# Brain coverage · Pokrytí otázek',
    '',
    'We checked every built-in question against both book indexes, the bundled readings, the evidence archive, the source catalog and direct links to simulators and proofs. This measures visible support. It cannot measure reader demand, truth or research quality.',
    '',
    'U všech vestavěných otázek jsme prověřili vazby na oba knižní rejstříky, články, archiv dokladů, katalog pramenů, simulátory a důkazy. Počet odkazů ukazuje rozsah podkladů. Nevypovídá o zájmu čtenářů, pravdivosti ani kvalitě výzkumu.',
    '',
    '| Questions with … · Otázky podle pokrytí | [c8eb498](coverage-baseline.json) | Current · Nyní |',
    '|---|---:|---:|',
    count('At most one reading · Nejvýše jeden článek', (r) => r.readings <= 1),
    count('At most one evidence record · Nejvýše jeden doklad', (r) => r.records <= 1),
    count('No Czech source · Bez českého pramene', (r) => !r.cs),
    count('No English source · Bez anglického pramene', (r) => !r.en),
    count('Thin coverage · Slabé pokrytí', thin),
    '',
    '## Selection · Výběr',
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
    'Sorted by book sections, then by fewer Czech and English sources. · Řazeno podle počtu oddílů a pak od nejnižšího počtu českých a anglických pramenů.',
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
