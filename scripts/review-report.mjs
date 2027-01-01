import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { claimById } from '../src/brain/claimData.ts'
import {
  rankedReviews,
  impactLabels,
  supportLabels,
  priority,
  rubric,
  reviewModes,
  latestReview,
  reviewRecords,
} from '../src/brain/review.ts'
import { evidence } from '../src/brain/data.ts'
import { translateCzech as cs } from '../src/translation/czech.ts'
import { collection } from '../src/collection/index.ts'
import { articles } from '../tests/repository.mjs'
import { paragraph, references } from './cost-report.mjs'

const en = (s) => s
const both = (s) => s + ' · ' + cs(s)

export function reviewReport(app = 'http://localhost:3000/', { latestOnly = false } = {}) {
  const rows = latestOnly ? rankedReviews.filter(latestReview.includes) : rankedReviews
  const modes = latestOnly ? [latestReview] : reviewModes.slice(1)
  const lines = [
    latestOnly
      ? '# 13 research priorities · 13 výzkumných priorit'
      : '# Counterarguments · Protiargumenty',
    'We compared the debate cards, full readings and their cited evidence at `fc2d22c`. Each entry reconstructs one serious objection, explains what the original treatment covered and proposes a test. A direct test can leave important details unsettled. The scores refer to coverage before the new answers.',
    'Porovnali jsme stručná tvrzení, celé rozbory a citované důkazy ve verzi `fc2d22c`. U každé debaty formulujeme jednu závažnou námitku, hodnotíme dosavadní výklad a navrhujeme způsob ověření. I po přímém ověření mohou zůstat důležité podrobnosti otevřené. Skóre se vztahuje ke stavu před doplněním odpovědí.',
    '## Where the answer changed · Kde se odpověď změnila',
    '**When does a recovery fit a theory of crisis?** [Profitability](#audit-marx-crisis) can turn down before production. A cheaper factory can then stand idle for lack of buyers. [Installment debt](#audit-depression-slump) can suppress orders even from households still earning a wage. [Cuts abroad](#audit-austerity-slump) can make it harder to find a replacement customer. Each account predicts different timing for a recovery.',
    '**Kdy zapadá oživení do teorie krizí?** [Ziskovost](#audit-marx-crisis) může klesat ještě před výrobou. Levnější továrna pak může pro nedostatek zájemců zůstat prázdná. [Splátkový dluh](#audit-depression-slump) může omezit nákupy i v domácnostech, kterým stále chodí mzda. [Škrty v zahraničí](#audit-austerity-slump) mohou ztížit hledání náhradního odběratele. Každý výklad předpovídá jiné načasování oživení.',
    '**Who controls access?** [Weavers in Bengal](#audit-india-industry) had taken advances long before company officials could exclude competing buyers. An [Irish tenant](#audit-irish-famine) could lose a plot while seeking relief. [A road built with compulsory labor](#audit-labor-tax) could make a landlord’s property more valuable. In each case follow the agreement through enforcement and renewal to see who could still walk away.',
    '**Kdo rozhoduje o přístupu?** [Bengálští tkalci](#audit-india-industry) přijímali zálohy dávno předtím, než mohli úředníci společnosti vyloučit konkurenční kupce. [Irský nájemce](#audit-irish-famine) mohl při žádosti o pomoc přijít o půdu. [Silnice postavená nucenou prací](#audit-labor-tax) mohla zhodnotit majetek pronajímatele. U každé dohody sledujme vymáhání i obnovu, abychom poznali, kdo mohl ještě odejít.',
    '**How much choice does a worker have?** Compare a [striker seeking food](#audit-safety-net), a family deciding [whether a child works](#audit-factory-childhood), a [caregiver after separation](#audit-care-penalty) and a [job seeker approaching benefit expiry](#audit-austerity-inequality). Eligibility, access to savings and the offers still available can change which terms a household accepts.',
    '**Jakou má pracovník možnost volby?** Srovnejme [stávkujícího, který potřebuje jídlo](#audit-safety-net), rodinu rozhodující o [práci dítěte](#audit-factory-childhood), [pečujícího po rozchodu](#audit-care-penalty) a [uchazeče před koncem podpory](#audit-austerity-inequality). Nárok na pomoc, přístup k úsporám i dostupné nabídky mohou změnit podmínky, které domácnost přijme.',
    '**Which institutions could have done the same job?** The value of [wartime reserves](#audit-stalin-industry) leaves open how they could have been financed. Scarcity under [sanctions against Cuba](#audit-cuba-embargo) can favor pooling orders without settling who should be allowed to import. [Chile’s bargaining rules](#audit-chile-reforms) could affect the distribution of trade gains long after the political transition.',
    '**Které instituce by dokázaly splnit stejný úkol?** Hodnota [válečných rezerv](#audit-stalin-industry) ponechává otevřený způsob financování. Nedostatek při [sankcích proti Kubě](#audit-cuba-embargo) může zvýhodnit společné objednávky, aniž určí, kdo smí dovážet. [Chilská pravidla vyjednávání](#audit-chile-reforms) mohla ovlivňovat rozdělení přínosů obchodu dlouho po změně režimu.',
    ...(latestOnly
      ? []
      : [
          '**Individual choices and collective constraints.** [A single worker](#audit-marx-value) might be able to leave a job only because others stay. [A family](#audit-wealth-dynasties) can pass on a substantial advantage even when its children leave the top wealth bracket. In each case a demonstration of mobility leaves the distribution of opportunities unresolved.',
          '**Individuální volba a kolektivní omezení.** [Jeden pracovník](#audit-marx-value) se možná dokáže osamostatnit jen proto, že ostatní zůstanou. [Rodina](#audit-wealth-dynasties) může předat výrazný náskok i dětem, které se neudrží v nejbohatší skupině. V obou případech zůstává navzdory doložené mobilitě otevřené rozdělení příležitostí.',
          '**Who makes a decision and who can challenge it?** [Head offices](#audit-walmart) can reallocate capital productively. [Local votes](#audit-cybersyn) can confer legitimacy even when the project changes little. A comparison of planning institutions must also ask how a rejected alternative gets another hearing and who bears a forecast error.',
          '**Kdo rozhoduje a kdo se může ozvat?** [Podniková ústředí](#audit-walmart) dokážou produktivně přesměrovat kapitál. [Místní hlasování](#audit-cybersyn) může dodat rozhodnutí legitimitu i při malé změně projektu. Při srovnání plánovacích institucí se musíme také ptát, jak se zamítnutá alternativa dostane znovu na pořad a kdo zaplatí za chybnou prognózu.',
          '**Whose costs disappear from the records?** A [shift change](#audit-unpaid-care) can consume a relative’s evening. A [reduction in care](#audit-austerity-health) can show up in the health record of a caregiver. The employer’s payroll and the patient’s hospital use each omit a person whose time or health may have changed.',
          '**Čí náklady z výkazů mizí?** [Změna směny](#audit-unpaid-care) může připravit příbuzného o volný večer. [Omezení péče](#audit-austerity-health) se může projevit ve zdravotní dokumentaci pečujícího. Ve mzdové evidenci podniku i v údajích o hospitalizaci pacienta chybí někdo, komu mohlo ubýt času či zdraví.',
          '**Who influenced events before the outcome?** A later profit can motivate an investigation. It takes dated evidence of meetings, requests and refusals to reconstruct [access to German political leaders](#audit-business-hitler) or [a company’s role in US intervention](#audit-capital-coups). Even a documented meeting can leave the decisive alternative unknown.',
          '**Kdo zasahoval do dění před rozhodnutím?** Pozdější zisk může být podnětem k pátrání. K rekonstrukci [přístupu k německým politikům](#audit-business-hitler) či [úlohy firmy v americkém zásahu](#audit-capital-coups) potřebujeme datované záznamy o schůzkách, žádostech i odmítnutích. Ani doložené setkání nemusí odhalit, co by se stalo bez něj.',
        ]),
    '[Latest research · Nové rozbory](' +
      app +
      '#claims/next) · [Counterarguments · Protiargumenty](' +
      app +
      '#claims/review) · [Debate guide · Průvodce debatou](' +
      app +
      '#claims)',
    app.startsWith('http')
      ? 'App links use local port 3000. · Odkazy do aplikace používají místní port 3000.'
      : 'Keep Praxeum.html beside this file for the app links. · Odkazy do aplikace vyžadují soubor Praxeum.html ve stejné složce.',
    '## ' + both('How we chose the cases'),
    rubric.join(' '),
    rubric.map(cs).join(' '),
    '| | 0 | 1 | 2 |\n|---|---|---|---|\n' +
      [
        ['Impact on the argument', ...impactLabels],
        ['Gap in the evidence', ...supportLabels],
      ]
        .map((row) => '| ' + row.map(both).join(' | ') + ' |')
        .join('\n'),
    'The two journal papers in each expanded case address parts of the objection. They may study different countries, revisit the same sample or model a mechanism. Supporting documents appear in the full readings.',
    'Oba recenzované články v každém rozšířeném rozboru zkoumají dílčí otázky. Mohou se zabývat různými zeměmi, vracet se ke stejnému vzorku nebo modelovat mechanismus. Doplňující prameny jsou v celých rozborech.',
    '<a id="index"></a>',
  ]
  for (const mode of modes) {
    const rows = rankedReviews.filter(mode.includes)
    lines.push(
      `## ${both(mode.label)} (${rows.length})`,
      rows.map((r) => `- ${r.gap} + ${r.evidence} · [${both(r.title)}](#audit-${r.id})`).join('\n'),
    )
  }
  for (const r of rows) {
    const c = claimById.get(r.id)
    const a = articles.find((a) => a.id === r.id)
    const ids = reviewRecords(r, c)
    const studies = ids.map((id) => evidence.find((e) => e.id === id))
    lines.push(
      `<a id="audit-${r.id}"></a>`,
      '## ' + r.title,
      `**${r.gap} + ${r.evidence} = ${priority(r)}/4** · ${both(impactLabels[r.gap])} · ${both(supportLabels[r.evidence])}`,
    )
    for (const tr of [en, cs]) {
      if (tr === cs) lines.push('### ' + cs(r.title))
      lines.push(
        `*${tr(c.title)}*`,
        '**' + tr('The objection') + '** — ' + tr(r.objection),
        '**' +
          tr(priority(r) ? 'What the earlier reading missed' : 'What the earlier reading covered') +
          '** — ' +
          tr(r.diagnosis),
      )
      if (r.reply)
        lines.push(
          '**' + tr('Revised answer') + '** — ' + tr(r.reply),
          `[${tr('Jump to the new section')}](#${r.id}-new-${tr === en ? 'en' : 'cs'})`,
        )
      lines.push(
        '> **' + tr('What would help decide?') + '** ' + tr(r.test),
        '**' + tr(r.reply ? 'New evidence' : 'Earlier evidence') + '**',
        ...studies.map((e, i) => `${i + 1}. **${tr(e.title)}** — ${tr(e.finding)} ${tr(e.limit)}`),
      )
    }
    lines.push(
      '**Sources · Prameny**',
      ...studies.map((e, i) => {
        const source = a.sources.find((s) => s.url === e.url)
        const publication = collection.find((w) => w.url === e.url)?.publisher
        return `${i + 1}. ${e.author} (${e.year}). [${source.title}](<${e.url}>)${publication ? ' · ' + publication : ''}. ${both(e.locator)} · [Evidence · Doklady](${app}#archive/${e.id})`
      }),
      r.reply
        ? `[Full reading](#${r.id}-en) · [Celý rozbor](#${r.id}-cs) · [Audit](${app}#claims/review/${r.id}) · [Index · Rejstřík](#index)`
        : `[Audit](${app}#claims/review/${r.id}) · [Debate · Debata](${app}#claims/${r.id}) · [Full reading · Celý rozbor](${app}#read/${r.id}) · [Index · Rejstřík](#index)`,
    )
  }
  lines.push('# Expanded readings · Rozšířené rozbory')
  for (const r of rows.filter((r) => r.reply)) {
    const a = articles.find((a) => a.id === r.id)
    for (const tr of [en, cs]) {
      const cz = tr === cs
      lines.push(
        `<a id="${a.id}-${cz ? 'cs' : 'en'}"></a>`,
        '## ' + tr(a.title),
        `[${cz ? 'English' : 'Česky'}](#${a.id}-${cz ? 'en' : 'cs'}) · [${cz ? 'Prameny' : 'Sources'}](#${a.id}-refs) · [Audit](#audit-${a.id}) · [${cz ? 'Obsah' : 'Contents'}](#index)`,
        paragraph(a.id, a.answer, tr),
        ...a.sections.flatMap((s) => [
          ...(s.heading === r.section ? [`<a id="${a.id}-new-${cz ? 'cs' : 'en'}"></a>`] : []),
          '### ' + tr(s.heading),
          ...s.paragraphs.map((p) => paragraph(a.id, p, tr)),
        ]),
      )
    }
    lines.push(
      ...references(a),
      `[Audit](#audit-${a.id}) · [Debate · Debata](${app}#claims/${a.id}) · [Index · Rejstřík](#index)`,
    )
  }
  return lines.join('\n\n') + '\n'
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  writeFileSync(new URL('../docs/REVIEW.md', import.meta.url), reviewReport())
