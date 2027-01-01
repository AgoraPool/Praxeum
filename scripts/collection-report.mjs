import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { collection, byNote, counterpart, pairs } from '../src/collection/index.ts'
import { questions } from '../src/translation/questions.ts'
import { builtinNotes, findNote } from '../src/brain/data.ts'
import { textByWork } from '../src/brain/fullText.ts'
const kinds = {
  book: 'Books · Knihy',
  paper: 'Papers · Odborné články',
  study: 'Studies · Studie',
  document: 'Historical and primary documents · Historické a primární prameny',
}
const access = { text: 'Text', pdf: 'PDF', record: 'Record · Záznam' }
const link = (edition) => '[' + access[edition.access] + '](<' + edition.url + '>)'
const literal = (s) => s.replace(/[\\*`_\[\]<>|~]/g, '\\$&')
const work = (w) => '[' + literal(w.title) + '](#' + w.id + ')'
const marker = (s) => '<a id="' + s + '"></a>'
export function collectionReport() {
  const both = pairs.length + collection.filter((w) => w.alternate).length
  const lines = [
    '# Books and sources · Knihy a prameny',
    '',
    'The catalog contains ' +
      collection.length +
      ' entries, including ' +
      collection.filter((w) => w.lang === 'cs').length +
      ' in Czech and ' +
      collection.filter((w) => w.lang === 'en').length +
      ' in English. ' +
      both +
      ' works have links to editions in both languages. Counts include separate editions. A paired edition can have different supplementary material.',
    '',
    'Read the sources alongside the competing arguments. The guides are editorial summaries. A record link may lead to an abstract or a restricted publication. Dates refer to the work or the linked edition. Links to the Brain open a [local copy of Praxeum](../README.md#run-locally).',
    '',
    'Katalog nabízí české a anglické texty. Různá vydání stejného díla mohou mít samostatné záznamy i odlišné přílohy. Průvodce četbou shrnuje souvislost s argumentem. Odkaz na záznam může vést jen k abstraktu nebo k placené publikaci. Rok se vztahuje k dílu nebo uvedenému vydání.',
    '',
    '[Questions · Otázky](#questions) · ' +
      Object.keys(kinds)
        .map((k) => '[' + kinds[k] + '](#' + k + ')')
        .join(' · '),
    '',
    '## How the collection was assembled · Výběr pramenů',
    '',
    'We used the Brain questions as a reading list. For Czech editions we searched [Mises.cz](https://www.mises.cz/), [Liberální institut](https://libinst.cz/), [Institut liberálních studií](https://inlist.cz/) and [Politická ekonomie](https://polek.vse.cz/). English sources include the [Mises Institute](https://mises.org/), [Online Library of Liberty](https://oll.libertyfund.org/) and [Project Gutenberg](https://www.gutenberg.org/). We looked for empirical tests, alternative accounts and critiques in [RePEc](https://ideas.repec.org/), [Crossref](https://search.crossref.org/), journals and university repositories. Historical material includes [Czech Wikisource](https://cs.wikisource.org/), the [Czech National Bank](https://www.historie.cnb.cz/) and [US National Archives](https://www.archives.gov/).',
    '',
    'An entry must identify a source and explain what the reader can learn about a specific argument. A primary text can document a rule or contemporary claim without establishing its effects. A study can inform a comparison without settling the ethical question. Some guides use the published abstract. The selection includes competing views and remains open to additions. Counts refer to entries, not independent findings.',
    '',
    'Vycházeli jsme z otázek v sekci Brain. K textům o svobodě a trhu jsme hledali také námitky, empirické studie a dobové prameny. U každého zdroje uvádíme, kterou otázku pomáhá zkoumat. Samotné znění zákona například nedokládá jeho dopady. Některé anotace vycházejí ze zveřejněného abstraktu. Výběr není vyčerpávající.',
    '',
    '[Download the catalog as CSV · Stáhnout katalog ve formátu CSV](collection.csv)',
    '',
    marker('questions'),
    '',
    '## Questions · Otázky',
    '',
  ]
  for (const n of builtinNotes) {
    lines.push(
      '**[' +
        literal(n.title) +
        '](http://localhost:3000/#note/' +
        n.id +
        ')**  ' +
        literal(questions[n.id]),
      '',
      byNote.get(n.id).map(work).join(' · '),
      '',
    )
  }
  for (const k of Object.keys(kinds)) {
    lines.push(marker(k), '', '## ' + kinds[k], '')
    for (const w of collection.filter((w) => w.kind === k)) {
      lines.push(
        marker(w.id),
        '',
        '### ' + literal(w.title),
        '',
        '**' +
          literal(w.author) +
          '** · ' +
          literal(w.year) +
          ' · ' +
          literal(w.publisher) +
          ' · ' +
          w.lang.toUpperCase() +
          ' · ' +
          link(w),
        '',
        literal(w.en),
        '',
        literal(w.cs),
        '',
      )
      const other = counterpart(w)
      const study = textByWork.get(w.id)
      if (study)
        lines.push(
          `[Full study · Celá studie](<${study.url}>) · [DOI ${study.doi}](<https://doi.org/${study.doi}>) · [Counterarguments · Protiargumenty](http://localhost:3000/#claims/review/${study.id})`,
          '',
          study.locator.map(literal).join(' · '),
          '',
        )
      if (other)
        lines.push(
          '**' + other.lang.toUpperCase() + '** · ' + work(other) + ' · ' + link(other),
          '',
        )
      if (w.alternate)
        lines.push(
          '**' +
            (w.lang === 'cs' ? 'EN' : 'CS') +
            '** · ' +
            literal(w.alternate.title) +
            ' · ' +
            literal(w.alternate.publisher) +
            ' · ' +
            link(w.alternate),
          '',
        )
      lines.push(
        w.notes
          .map(
            (id) => '[' + literal(findNote(id).title) + '](http://localhost:3000/#note/' + id + ')',
          )
          .join(' · '),
        '',
        '[Back to questions · Zpět k otázkám](#questions)',
        '',
      )
    }
  }
  return lines.join('\n')
}
// Quote every field, including titles and lists of authors with commas.
// A BOM helps readers open the Czech edition names as UTF-8 in Excel.
export function collectionCsv() {
  const rows = [
    [
      'id',
      'title',
      'author',
      'year',
      'language',
      'format',
      'publisher',
      'access',
      'url',
      'other_title',
      'other_url',
      'guide_en',
      'guide_cs',
      'brain_routes',
      'checked_full_text',
      'checked_version',
      'doi',
      'locator_en',
      'locator_cs',
    ],
  ]
  for (const w of collection) {
    const other = counterpart(w) ?? w.alternate
    const study = textByWork.get(w.id)
    rows.push([
      w.id,
      w.title,
      w.author,
      w.year,
      w.lang,
      w.kind,
      w.publisher,
      w.access,
      w.url,
      other?.title ?? '',
      other?.url ?? '',
      w.en,
      w.cs,
      w.notes.map((id) => '#note/' + id).join(' '),
      study?.url ?? '',
      study?.version ?? '',
      study?.doi ?? '',
      study?.locator[0] ?? '',
      study?.locator[1] ?? '',
    ])
  }
  const cell = (value) => '"' + value.replaceAll('"', '""') + '"'
  return '\uFEFF' + rows.map((row) => row.map(cell).join(',')).join('\n') + '\n'
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('../docs/COLLECTION.md', import.meta.url), collectionReport())
  writeFileSync(new URL('../docs/collection.csv', import.meta.url), collectionCsv())
}
