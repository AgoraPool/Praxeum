import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { claims, costGroup, costTopics } from '../src/brain/claimData.ts'
import { evidence } from '../src/brain/data.ts'
import { reviewById } from '../src/brain/review.ts'
import { translateCzech as cs } from '../src/translation/czech.ts'
import { articles } from '../tests/repository.mjs'

export function claimReport(app = 'http://localhost:3000/') {
  const number = (i) => String(i + 1).padStart(2, '0')
  const lines = [
    '# Socialism & the state · Socialismus a stát',
    'The headings paraphrase positions in debates. Each reply addresses a particular inference. The historical cases and Who pays? pair peer-reviewed studies. Some findings rely on abstracts, earlier manuscripts or the authors’ later accounts. The readings give methods and additional references.',
    'Nadpisy shrnují postoje v debatách vlastními slovy. Každá odpověď zkoumá konkrétní úsudek. V historických případech a v oddílu Kdo platí? porovnáváme dvojice recenzovaných studií. Některá zjištění vycházejí z abstraktů, pracovních verzí nebo pozdějšího popisu autorů. Celé rozbory obsahují metodiku a další zdroje.',
    app.startsWith('http')
      ? 'App links work with Praxeum running locally on port 3000. · Odkazy do aplikace fungují při místním spuštění na portu 3000.'
      : 'Keep Praxeum.html beside this guide to open the full readings. · Pro otevření celých článků ponechte soubor Praxeum.html ve stejné složce.',
    '[Debate guide · Průvodce debatou](' + app + '#claims)',
    '[Counterarguments · Protiargumenty](' + app + '#claims/review)',
    '[Capitalism in history · Dějiny kapitalismu](' + app + '#claims/history)',
    `[${costGroup} · ${cs(costGroup)}](${app}#claims/costs)`,
    costTopics.map((t) => `[${t.label} · ${cs(t.label)}](${app}#claims/${t.id})`).join(' · '),
    claims
      .map((c, i) => `- ${number(i)} · [${c.title} / ${cs(c.title)}](#case-${c.id})`)
      .join('\n'),
  ]
  claims.forEach((c, i) => {
    const a = articles.find((a) => a.id === c.id)
    const e = evidence.find((e) => e.id === c.record)
    const studies = [e]
    if (c.comparison) studies.push(evidence.find((e) => e.id === c.comparison.record))
    function findings(tr) {
      return [
        ...(c.comparison ? [tr(c.comparison.guide)] : []),
        ...studies.map((r) => `**${tr(r.title)}** · ${tr(r.finding)} ${tr(r.limit)}`),
      ].join('\n\n')
    }
    const reply = c.reply ?? a.answer
    const audit = reviewById.get(c.id)
    lines.push(
      `<a id="case-${c.id}"></a>`,
      `## ${number(i)} · ${c.title}`,
      `*${c.group} · ${c.subject}*`,
      `**The strongest case**\n\n${c.defense}`,
      `**Reply**\n\n${reply}`,
      `> ${c.question}`,
      `**Evidence and limits**\n\n${findings((s) => s)}`,
      `### ${cs(c.title)}`,
      `*${cs(c.group)} · ${cs(c.subject) ?? c.subject}*`,
      `**Nejsilnější obhajoba**\n\n${cs(c.defense)}`,
      `**Odpověď**\n\n${cs(reply)}`,
      `> ${cs(c.question)}`,
      `**Doklady a jejich meze**\n\n${findings(cs)}`,
      '**Sources · Prameny**',
      ...studies.flatMap((r) => {
        const s = a.sources.find((s) => s.url === r.url)
        return [
          `${r.author} (${r.year}). [${s.title}](<${r.url}>)`,
          `${r.locator} / ${cs(r.locator)} · [Evidence · Doklady](${app}#archive/${r.id})`,
        ]
      }),
      `[Debate · Debata](${app}#claims/${c.id}) · [Full reading · Celý rozbor](${app}#read/${c.id})`,
      `[${audit.title} · ${cs(audit.title)}](${app}#claims/review/${c.id})`,
    )
  })
  return lines.join('\n\n') + '\n'
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  writeFileSync(new URL('../docs/CLAIMS.md', import.meta.url), claimReport())
