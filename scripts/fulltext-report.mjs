import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { fitLabels, fullTexts, versionLabels } from '../src/brain/fullText.ts'
import { rankedReviews, reviewRecords } from '../src/brain/review.ts'
import { translateCzech as cs } from '../src/translation/czech.ts'
import { articles } from '../tests/repository.mjs'
import { textBySource } from '../src/collection/index.ts'

const versions = {
  published: versionLabels.published + ' · Publikovaný článek',
  accepted: versionLabels.accepted + ' · Přijatý rukopis',
}
const fits = {
  direct: fitLabels.direct + ' · Přímé ověření',
  partial: fitLabels.partial + ' · Dílčí ověření',
  analogy: fitLabels.analogy + ' · Analogie',
}
const languages = {
  en: 'English · angličtina',
  cs: 'Czech · čeština',
  fr: 'French · francouzština',
  ru: 'Russian · ruština',
}
const mentionsAbstract = (record) => /abstract/i.test(record.locator)
const outstanding = (record) => mentionsAbstract(record) && !textBySource.has(record.url)
const both = (s) => s + ' · ' + cs(s)

// One row per earlier citation. The checked title can be a different work,
// so the two URL columns should never be used as evidence of replication.
export function fullTextCsv() {
  const rows = [
    [
      'debate',
      'question_en',
      'question_cs',
      'earlier_record',
      'earlier_title',
      'earlier_url',
      'earlier_locator_en',
      'earlier_locator_cs',
      'mentions_abstract',
      'same_work_checked',
      'abstract_follow_up',
      'relevance_en',
      'relevance_cs',
      'checked_title',
      'checked_doi',
      'full_text',
      'version',
      'language',
      'locator_en',
      'locator_cs',
      'limit_en',
      'limit_cs',
      'further_test_en',
      'further_test_cs',
    ],
  ]
  for (const r of rankedReviews) {
    const s = fullTexts[r.id]
    const a = articles.find((item) => item.id === r.id)
    for (const e of reviewRecords(r)) {
      rows.push([
        '#claims/review/' + r.id,
        r.title,
        cs(r.title),
        e.id,
        a.sources.find((source) => source.url === e.url).title,
        e.url,
        e.locator,
        cs(e.locator),
        Number(mentionsAbstract(e)),
        Number(textBySource.get(e.url) === s),
        Number(outstanding(e)),
        fitLabels[s.fit],
        cs(fitLabels[s.fit]),
        s.title,
        s.doi,
        s.url,
        s.version,
        s.lang,
        ...s.locator,
        ...s.limit,
        r.test,
        cs(r.test),
      ])
    }
  }
  const quote = (value) => '"' + String(value).replaceAll('"', '""') + '"'
  return '\uFEFF' + rows.map((row) => row.map(quote).join(',')).join('\n') + '\n'
}

function originalSource(record, article, app) {
  const { title } = article.sources.find((source) => source.url === record.url)
  let flag = mentionsAbstract(record)
    ? 'Abstract mentioned · Zmínka o abstraktu'
    : 'No abstract mention · Bez zmínky o abstraktu'
  if (textBySource.has(record.url)) flag += ' · Revisited in full · Nově ověřen plný text'
  return `- ${record.author} (${record.year}). [${title}](<${record.url}>) · [${flag}](${app}#archive/${record.id})\\\n  ${both(record.locator)}`
}

function reading(review, study, i) {
  const cz = i === 1
  const tr = cz ? cs : (s) => s
  return [
    '### ' + study.heading[i],
    `**${cz ? 'Námitka' : 'Objection'}** — ${tr(review.objection)}`,
    `**${cz ? 'Co původní dvojice studií nechává otevřené' : 'What the original pair leaves open'}** — ${study.gap[i]}`,
    `**${cz ? 'Kde hledat v textu' : 'Where to look'}** — ${study.locator[i]}`,
    study.finding[i],
    `**${cz ? 'Meze důkazů' : 'Limits'}** — ${study.limit[i]}`,
    `**${cz ? 'Co z toho plyne' : 'What follows'}** — ${study.verdict[i]}`,
    `**${tr('What would help decide?')}** ${tr(review.test)}`,
  ]
}

export function fullTextReport(app = 'http://localhost:3000/') {
  const rows = rankedReviews.map((review) => ({
    review,
    study: fullTexts[review.id],
    pair: reviewRecords(review),
  }))
  const earlier = rows.flatMap(({ pair }) => pair)
  const mentioned = earlier.filter(mentionsAbstract).length
  const cases = rows.filter(({ pair }) => pair.some(mentionsAbstract)).length
  const twice = rows.filter(({ pair }) => pair.every(mentionsAbstract)).length
  const revisited = earlier.filter((e) => textBySource.has(e.url))
  const flagged = revisited.filter(mentionsAbstract).length
  const priority = rows.filter(
    ({ study, pair }) => study.fit === 'analogy' && pair.every(outstanding),
  )
  const csv = app.startsWith('http') ? 'fulltext.csv' : 'Praxeum-audit.csv'
  const count = (field, key) => rows.filter(({ study }) => study[field] === key).length
  const lines = [
    '# Full-text evidence audit · Co ukazují plné texty studií',
    `For each of ${rows.length} objections we compared the original pair of studies with a passage in a full journal article or manuscript. Sometimes we return to one of the same papers. A closer reading of the same sample adds detail without providing independent confirmation.`,
    `U každé z ${rows.length} námitek jsme původní dvojici studií porovnali s konkrétní pasáží v plném znění článku nebo rukopisu. Někdy se vracíme k jedné z původních studií. Podrobnější rozbor téhož vzorku přináší další informace, ale k nezávislému ověření by bylo třeba dalších dat.`,
    `Of ${earlier.length} original source notes, **${mentioned}** mention an abstract. This occurs in **${cases}** cases, including **${twice}** where both notes do. The flag checks the English source note for the word “abstract”. A note can also cite tables or pages. Silence about an abstract does not establish how much was read.`,
    `Z ${earlier.length} původních poznámek k pramenům zmiňuje **${mentioned}** abstrakt. Týká se to **${cases}** případů, z toho u **${twice}** jej zmiňují obě poznámky. Označujeme výskyt slova „abstract“ v anglické poznámce. Ta může zároveň odkazovat na tabulky či stránky. Ani z absence tohoto slova nelze poznat, kolik textu kdo četl.`,
    `Of the ${rows.length} full texts, **${revisited.length}** revisit a paper in the original pair and **${rows.length - revisited.length}** draw on another paper. The first group includes **${flagged}** earlier citations mentioning an abstract. The other **${mentioned - flagged}** such citations were outside this full-text check. See the flags under each pair before relying on an earlier finding.`,
    `Z celkem ${rows.length} plných textů se **${revisited.length}** vrací ke studii z původní dvojice a **${rows.length - revisited.length}** pracuje s jinou studií. V první skupině je **${flagged}** dřívějších citací zmiňujících abstrakt. U zbývajících **${mentioned - flagged}** takových citací jsme při této kontrole neověřovali celý text. U každé dvojice uvádíme, kterých prací se to týká.`,
    [
      '| Version checked · Ověřená verze | Cases · Případy |',
      '| --- | ---: |',
      ...Object.entries(versions).map(([key, label]) => `| ${label} | ${count('version', key)} |`),
    ].join('\n'),
    'The published version carries the journal’s final edits. An accepted manuscript has passed peer review and may use different page numbers. The DOI identifies the journal article. The linked text and page references identify the version checked.',
    'Vydaná verze zahrnuje konečné redakční úpravy. Přijatý rukopis prošel recenzním řízením a může mít jiné stránkování. DOI označuje článek v časopise. Odkaz na text a údaje o umístění pasáže se vztahují k ověřené verzi.',
    '<a id="index"></a>',
    '## How closely does the study address the objection? · Jak přímo studie zkoumá námitku?',
    `[Audit table · Tabulka citací](${csv}) · ${earlier.length} citations · ${earlier.length} citací`,
    'For a list of earlier citations to revisit, filter the table by `abstract_follow_up = 1`. Start with the cases below. Both earlier notes mention an abstract, and the full study examines an analogous setting. Each case ends with a proposed test in the relevant setting.',
    'Dřívější citace k dalšímu prověření vyberete v tabulce filtrem `abstract_follow_up = 1`. Začněte případy níže. Obě původní poznámky zmiňují abstrakt a ověřený plný text zkoumá obdobnou situaci v jiném prostředí. Každý rozbor končí návrhem, jak ověřit sporné tvrzení v daných podmínkách.',
    priority.map(({ review }) => `- [${both(review.title)}](#fulltext-${review.id})`).join('\n'),
    'A direct test examines the disputed mechanism in its setting. Partial evidence addresses one step in the same setting or institution. An analogy transfers a result from a different setting or a model. These labels concern relevance. Even a direct test can leave rival explanations open.',
    'Přímé ověření zkoumá sporný mechanismus přímo v daných podmínkách. Dílčí důkazy se týkají jednoho kroku ve stejném prostředí nebo instituci. Analogie přenáší poznatek z jiných podmínek či z modelu. Toto členění vyjadřuje vztah studie k námitce. I po přímém ověření mohou zbývat jiná vysvětlení.',
  ]
  for (const [key, label] of Object.entries(fits)) {
    const group = rows.filter(({ study }) => study.fit === key)
    lines.push(
      `### ${label} (${group.length})`,
      group.map(({ review }) => `- [${both(review.title)}](#fulltext-${review.id})`).join('\n'),
    )
  }
  for (const { review, study, pair } of rows) {
    const { id } = review
    const article = articles.find((a) => a.id === id)
    const doi = study.doi ? ` · [DOI ${study.doi}](<https://doi.org/${study.doi}>)` : ''
    lines.push(
      `<a id="fulltext-${id}"></a>`,
      '## ' + both(review.title),
      `[Debate · Debata](${app}#claims/review/${id}) · [Reading · Rozbor](${app}#read/${id}/evidence) · **${fits[study.fit]}**`,
      '**Original pair · Původní dvojice studií**',
      pair.map((record) => originalSource(record, article, app)).join('\n'),
      '**Full text checked · Ověřený plný text**',
      `${study.author} (${study.year}). [${study.title}](<${study.url}>). ${study.journal}${doi}`,
      `${versions[study.version]} · ${study.format === 'pdf' ? 'PDF' : 'HTML'} · ${languages[study.lang]}`,
      ...reading(review, study, 0),
      ...reading(review, study, 1),
      '[Index · Rejstřík](#index)',
    )
  }
  return lines.join('\n\n') + '\n'
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  writeFileSync(new URL('../docs/FULLTEXT.md', import.meta.url), fullTextReport())
  writeFileSync(new URL('../docs/fulltext.csv', import.meta.url), fullTextCsv())
}
