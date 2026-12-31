import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { claims } from '../src/brain/claimData.ts'
import { evidence } from '../src/brain/data.ts'
import { translateCzech as cs } from '../src/translation/czech.ts'
import { articles } from '../tests/repository.mjs'

export function claimReport(app = 'http://localhost:3000/') {
  const number = (i) => String(i + 1).padStart(2, '0')
  const lines = [
    '# Socialism & the state · Socialismus a stát',
    'The headings paraphrase positions in debates. Each reply addresses a particular inference. The source underneath tests one part of the argument. Open the full reading for competing accounts, methods and additional references.',
    'Nadpisy shrnují postoje v debatách vlastními slovy. Každá odpověď zkoumá konkrétní úsudek. Uvedený pramen se týká jedné části argumentu. Celý rozbor nabízí i odlišné výklady, metodiku a další zdroje.',
    app.startsWith('http')
      ? 'App links work with Praxeum running locally on port 3000. · Odkazy do aplikace fungují při místním spuštění na portu 3000.'
      : 'Keep Praxeum.html beside this guide to open the full readings. · Pro otevření celých článků ponechte soubor Praxeum.html ve stejné složce.',
    '[Debate guide · Průvodce debatou](' + app + '#claims)',
    claims
      .map((c, i) => `- ${number(i)} · [${c.title} / ${cs(c.title)}](#case-${c.id})`)
      .join('\n'),
  ]
  claims.forEach((c, i) => {
    const a = articles.find((a) => a.id === c.id)
    const e = evidence.find((e) => e.id === c.record)
    const s = a.sources.find((s) => s.url === e.url)
    const reply = c.reply ?? a.answer
    lines.push(
      `<a id="case-${c.id}"></a>`,
      `## ${number(i)} · ${c.title}`,
      `*${c.group} · ${c.subject}*`,
      `**The strongest case**\n\n${c.defense}`,
      `**Reply**\n\n${reply}`,
      `> ${c.question}`,
      `**Evidence and limits**\n\n${e.finding} ${e.limit}`,
      `### ${cs(c.title)}`,
      `*${cs(c.group)} · ${cs(c.subject) ?? c.subject}*`,
      `**Nejsilnější obhajoba**\n\n${cs(c.defense)}`,
      `**Odpověď**\n\n${cs(reply)}`,
      `> ${cs(c.question)}`,
      `**Doklady a jejich meze**\n\n${cs(e.finding)} ${cs(e.limit)}`,
      `**Source · Pramen**\n\n${e.author} (${e.year}). [${s.title}](<${e.url}>)`,
      `${e.locator} / ${cs(e.locator)}`,
      `[Debate · Debata](${app}#claims/${c.id}) · [Full reading · Celý rozbor](${app}#read/${c.id}) · [Evidence · Doklady](${app}#archive/${e.id})`,
    )
  })
  return lines.join('\n\n') + '\n'
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  writeFileSync(new URL('../docs/CLAIMS.md', import.meta.url), claimReport())
