# Editing debates

The same filename identifies both language editions. Choose the file for the text you want to change, keep its headings and paragraph order, then commit to `main`. Leave a blank line between paragraphs. The English header also holds the links, scores and answer keys used by both editions.

| Text | English | Česky |
| --- | --- | --- |
| Claim and strongest defense | [claim-marx-value.md](../content/debates/claim-marx-value.md) | [claim-marx-value.md](../content/cs/debates/claim-marx-value.md) |
| Counterargument and research findings | [debate-marx-value.md](../content/debates/debate-marx-value.md) | [debate-marx-value.md](../content/cs/debates/debate-marx-value.md) |
| Complete reading | [marx-value.md](../content/articles/marx-value.md) | [marx-value.md](../content/cs/articles/marx-value.md) |
| Interactive cases and feedback | [guide-roads.md](../content/guides/guide-roads.md) | [guide-roads.md](../content/cs/guides/guide-roads.md) |

A **claim** opens with the strongest case for the position. The response normally comes from the opening paragraph of the complete reading. Some claims supply a separate reply before the follow-up question. Claims that compare two studies end with a short comparison.

A **counterargument** opens with the objection, followed by the reply. The next section gives the comparison, finding, limitation and conclusion in four paragraphs. The three remaining sections explain how to test the argument, what the earlier text covered or missed and where to find the evidence. The linked reading includes the four research paragraphs automatically. Keep the study URL in the reading's bibliography. Praxeum calculates its citation numbers.

A **guided debate** has a summary, one section per case and two closing paragraphs. Each case has a situation, a question and three choices. Put each choice and its explanation in separate paragraphs. The English header lists the cases in the same order. The `best` field identifies the supported answer by letter.

To publish on Nostr, select the matching filename without `.md` in [Studio](https://agorapool.github.io/Praxeum/#studio), choose the language and edit or import that file. Keep the same section structure so the interactive view can use the revision. The editor expands shared replies and citations. Sign each language separately. The interactive view keeps its proof links, source links and answer keys from GitHub. To change those, edit the English header there.

## Úprava debat v češtině

V tabulce vyberte soubor ve sloupci **Česky**. Upravte text, zachovejte pořadí nadpisů a odstavců a změny uložte do větve `main`. Mezi odstavci ponechte prázdný řádek. Odkazy, hodnocení důkazů a správné odpovědi čerpají obě jazykové verze ze záhlaví anglického souboru.

- V souboru `claim-…` je tvrzení a jeho nejsilnější obhajoba. Odpověď se většinou přebírá z úvodu celého článku. Někdy má vlastní oddíl před doplňující otázkou. Případné srovnání studií patří na konec.
- V souboru `debate-…` je námitka a odpověď. Druhý oddíl obsahuje čtyři odstavce věnované srovnání, výsledku, omezení a závěru. Do celého článku se vloží automaticky i s odkazy na zdroje.
- V souboru `guide-…` má každý případ vlastní nadpis, popis situace, otázku a tři možnosti. Každá možnost i její vysvětlení mají samostatný odstavec. Písmeno správné odpovědi je v položce `best` v anglickém souboru.

Pro zveřejnění přes Nostr otevřete [Studio](https://agorapool.github.io/Praxeum/#studio), zvolte odpovídající název bez přípony `.md` a vyberte češtinu. Text můžete upravit přímo nebo soubor importovat. Zachovejte strukturu oddílů, aby se změny promítly i do interaktivní verze. Každou jazykovou verzi podepište zvlášť.
