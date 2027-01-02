# Edit Praxeum · Úpravy Praxea

**On GitHub** choose a folder below, open a file, click the pencil and commit to `main`. Every change runs [Publish Praxeum](https://github.com/AgoraPool/Praxeum/actions/workflows/pages.yml). To change both languages in one commit, press `.` on the repository page to open the web editor. The filename is the permanent ID.

**Na GitHubu** otevřete příslušnou složku, zvolte soubor, klikněte na tužku a uložte změny do větve `main`. Web se sestaví a zveřejní automaticky. Chcete-li upravit obě verze najednou, otevřete v repozitáři webový editor klávesou `.` a uložte obě změny v jednom commitu. Název souboru je trvalý identifikátor.

| What to edit · Co upravit | English | Česky | Example · Příklad |
| --- | --- | --- | --- |
| Articles · Články | [articles](articles/) | [články](cs/articles/) | [roads.md](articles/roads.md) |
| Questions and arguments · Otázky a argumenty | [questions](questions/) | [otázky](cs/questions/) | [question-roads.md](questions/question-roads.md) |
| Definitions and aliases · Definice a tvary slov | [definitions](definitions/) | [slovník](cs/definitions/) | [market-price.md](definitions/market-price.md) |
| Argument studies · Rozbory argumentů | [studies](studies/) | [rozbory](cs/studies/) | [study-u17.md](studies/study-u17.md) |
| Claims and objections · Tvrzení a námitky | [debates](debates/) | [námitky](cs/debates/) | [debate-marx-value.md](debates/debate-marx-value.md) |
| Guided cases · Řízené debaty | [guides](guides/) | [debaty](cs/guides/) | [guide-roads.md](guides/guide-roads.md) |
| Evidence and data · Důkazy a data | [evidence](evidence/) | [důkazy](cs/evidence/) | [evidence-cotton-expulsion-survey.md](evidence/evidence-cotton-expulsion-survey.md) |
| Book arguments · Argumenty z knih | [books](books/) | [knihy](cs/books/) | [book-u11.md](books/book-u11.md) |
| Study references · Prameny k rozborům | [references](references/) | [prameny](cs/references/) | [reference-i-liberty.md](references/reference-i-liberty.md) |
| Worked examples · Příklady | [examples](examples/) | [příklady](cs/examples/) | [example-calculation-indistinguishable-reports.md](examples/example-calculation-indistinguishable-reports.md) |
| Reading guides · Průvodce četbou | [works](works/) | [četba](cs/works/) | [work-en-human-action.md](works/work-en-human-action.md) |

**On Nostr** open [Studio](https://agorapool.github.io/Praxeum/#studio), choose the language, then search either title or paste the filename. Edit and preview the text. **Sign and publish** sends just that edition. **Edit source on GitHub** opens the corresponding Markdown file. Use [Definition Studio](https://agorapool.github.io/Praxeum/#studio-wiki) for terminology.

**Na Nostru** otevřete [Studio](https://agorapool.github.io/Praxeum/#studio), vyberte jazyk a vyhledejte český či anglický název nebo vložte jméno souboru. Zkontrolujte náhled a podepište vybranou verzi. Odkaz na GitHub vede přímo ke zdrojovému souboru. Pojmy upravíte v [editoru slovníku](https://agorapool.github.io/Praxeum/#studio-wiki).

### Edit the opening debate · Úpravy úvodní debaty

The [three paths](https://agorapool.github.io/Praxeum/#debate) use ordinary articles. Edit [a premise](articles/premise-property.md), [a reply](articles/challenge-ph-land.md) or [the conclusion](articles/premise-conclusion.md). The `title` is the claim readers choose. Each `challenges` key names a reading by filename without `.md` and its value is the objection shown to the reader. A short example from the property debate follows.

```yaml
challenges:
  question-ownership: "Why should first use give someone a lasting claim?"
  question-commons: "Users could hold resources in common."
  challenge-ph-land: "We each deserve a share of the value nobody created."
  challenge-ph-return: "A deed may trace back to a violent seizure."
```

Write the strongest version of each objection. Link to the reading that answers it directly. To go deeper, add an article in each language, give it its own objections and link it from the parent. Keep the same targets in the same order in both editions. A premise needs at least three choices, a focused reply at least two. The `notes` list still links the question index. Inside a [question](questions/question-ownership.md) the `next` links continue the argument. Only the order of the three paths and their starting claims is set in [path.ts](../src/library/path.ts).

In [Studio](https://agorapool.github.io/Praxeum/#studio) enter one line per choice in **Debate choices**, for example `question-commons | Users could hold resources in common.` Each choice is an optional application tag `["challenge", "question-commons", "Users could hold resources in common."]` on the language’s NIP-23 article. The Markdown body remains readable in other clients.

[Tři cesty](https://agorapool.github.io/Praxeum/#debate) tvoří běžné články. Otevřete [východisko](cs/articles/premise-property.md), [odpověď](cs/articles/challenge-ph-land.md) nebo [závěr](cs/articles/premise-conclusion.md). Pole `title` určuje znění tvrzení. V poli `challenges` zadejte název cílového souboru bez `.md` a přesnou námitku čtenáře. V obou jazycích zachovejte stejné cíle a jejich pořadí.

```yaml
challenges:
  question-ownership: "Proč by prvnímu uživateli měl vzniknout trvalý nárok?"
  question-commons: "Uživatelé by mohli zdroje vlastnit společně."
  challenge-ph-land: "Každému patří podíl na hodnotě, kterou nikdo nevytvořil."
  challenge-ph-return: "Na počátku řady převodů mohlo být násilné zabrání majetku."
```

Pro další větev přidejte článek v obou jazycích, propojte ho s výchozím textem a uveďte další námitky. Ke každému východisku patří nejméně tři námitky, k podrobné odpovědi alespoň dvě. U [otázek](cs/questions/question-ownership.md) určují pokračování odkazy `next`. Ve Studiu zadejte v poli **Debate choices** každou volbu na samostatný řádek, například `question-commons | Uživatelé by mohli zdroje vlastnit společně.`

### Keep links intact · Zachování odkazů

For a question with a specific argument, choose the most relevant sources from its first linked reading. In the English header, `sourceNumbers: [1, 3]` selects the first and third entries of that reading’s bibliography in each language. Keep sources in the same order across both editions. Check the selection if you reorder the bibliography. For an ordinary question without this field, the reader uses the first two evidence records indexed primarily under that question.

V anglické hlavičce otázky vyberte prameny z prvního článku uvedeného v poli `readings`. Zápis `sourceNumbers: [1, 3]` vybere v obou jazycích první a třetí pramen. Zachovejte stejné pořadí zdrojů v obou vydáních a po úpravě seznamu ověřte, že odkazy stále vedou ke správným pramenům.

An objection should make sense to a reader arriving directly from search. Explain the disputed inference and the strongest reason to reject it. For an empirical result, give the population, comparison, unit and limits of the estimate. Cite the section or table in the version you actually read. The [route audit](../docs/DEBATE-AUDIT.md) describes the checks for new branches.

- **Ordinary articles** can start in either language. To add the other edition, use the same filename in the other folder. Both files have their own text and bibliography. See the [copyable example](#edit-in-github).
- **Structured records** use the English header for shared IDs, proof links, source metadata, answer keys and ordering. Edit the text in either file. Keep the existing section order and paragraph layout. Question links use `[[roads|the road question]]`. Translate the label and preserve the ID. A `study-u17` links to `book-u17` and to sources by key. Each source and worked example has its own file.
- **Research checks** appear once in the [debate file](../docs/DEBATES.md). The matching article's `include: debate-…` line adds the final section and citation numbers automatically. Keep the cited studies in its bibliography. Fifteen reading guides share their findings with these checks.
- **Definitions** use one paragraph and optional aliases. Add both language files together for a new concept. See [the definition guide](../docs/DEFINITIONS.md).
- **Signed editions** take precedence only for the corresponding language. Studio downloads complete reading copies. Keep the original file's structure, shared metadata and `include` line when porting changes back to GitHub. Nostr edits never commit to GitHub, and GitHub edits never sign events.

U článků použijte shodný název souboru pro oba jazyky. U rozborů a otázek zachovejte pořadí oddílů i identifikátory. Zápis `[[roads|otázka silnic]]` mění jen popisek odkazu. Řádek `include` přidává závěrečný rozbor studie automaticky. Nové heslo ve slovníku vložte v obou jazycích společně. Podepsaná verze má v daném jazyce přednost. Změny na GitHubu a Nostru se mezi sebou automaticky nepřenášejí.

## Building the Czech and English collection

The [project mission](../README.md#mission) gives equal weight to answering questions and building a library readers can explore independently. Seek out original Czech and English works on libertarianism, anarcho-capitalism and Austrian economics, alongside translations, historical documents, peer-reviewed studies, datasets and serious critiques.

Keep the original title and language visible. When a translation is available, link the two editions and credit the translator. Identify the edition, relevant pages or tables and a stable source link. Distinguish full texts, excerpts, translations and editorial summaries. Link to the publisher or archive when redistribution rights are unclear.

## Publish from the studio

1. Open the app on HTTPS or localhost. Append `#studio` to the URL for a new draft, or use `#studio/roads` to edit the roads article. No editor link appears in the reader.
2. Select an article or enter a new title. Check its slug. The slug becomes its permanent link, such as `#read/roads`. Use a new slug for a separate article.
3. Put your short answer first. Add sections with `##` and separate paragraphs with blank lines. Put the sources in the order you cite them. Use `[1]` and `[1, 2]` in the text.
4. Choose **Preview** to check the reading and **Download .md** to save an editable copy. Drafts are local to the current tab and can survive a reload when session storage is enabled. Closing the tab can lose them.
5. Choose **Sign and publish** and confirm the exact event in a [NIP-07](https://github.com/nostr-protocol/nips/blob/master/07.md) browser extension. The app waits for the relay to accept the event before it reports success. Only the extension handles your private key. Never paste an nsec into the editor or repository.
6. Use **Open article** to see the result and share its URL. The reader shows the signer, event ID and Nostr address in the signed byline.

To revise, select the existing article and keep the same Nostr account and slug. To undo an edit, load the earlier text and sign a new revision. If another revision arrives during editing, download your draft before discarding it. Load the latest version and apply your changes there.

**Withdraw Nostr edition** requests deletion of the signed article. Only the original key can sign that request. Clients or other relays may retain a copy. A bundled copy becomes visible again if it exists. To remove an article from both places, also remove its file, update incoming links and rebuild the site.

## Add a question to the Brain

Expand **Brain questions** in the editor and select at least one related question. Enable **Include a new Brain question** and fill in the short answer, strongest objection, reply and limit. Preview the question alongside the article, then sign or download them together. Ordinary readings can still link to questions without adding one.

A question inherits its article’s level, topic and tags. An article called `tin-prices.md` creates `#note/article-tin-prices` and `#map/article-tin-prices`. It appears in search, the question index and the backlinks of the questions you selected. The article and question follow the same revision and withdrawal rules, including any bundled fallback.

## Edit in GitHub

1. Open [articles](articles/) and select a file, then click the pencil to edit it. For a new article, choose **Add file → Create new file** and enter a name such as `tin-prices.md`.
2. Edit the text or copy the example below. Choose **Commit changes** and commit to `main`, or merge a pull request into `main`.
3. Check [Publish Praxeum](https://github.com/AgoraPool/Praxeum/actions/workflows/pages.yml). Once it succeeds, open `https://agorapool.github.io/Praxeum/#read/tin-prices` with your own filename in place of `tin-prices`, omitting `.md`.

The filename without the extension is the slug. Use lowercase letters, digits and single hyphens, with at most 80 characters. All [simulator IDs](../src/nostr/events.ts) are reserved, including `rental-access`, `uncertain-choice` and `exit-ledger`. Keep published filenames stable so bookmarks and discussions keep working.

For a new file named `tin-prices.md`, the following sample is ready to copy.

```markdown
---
title: "What does a change in the price of tin tell us?"
topic: Economics
level: Beginner
kind: Explainer
tags: [Hayek, prices, knowledge]
related: [calculation, hayek]
notes: [calculation, knowledge]
brain:
  title: "Do I need to know why tin got scarce?"
  claim: "A price increase gives buyers a reason to use less even before they know its cause."
  objection: "If the cause is temporary, switching machinery today could waste money."
  reply: "A buyer can first economize on uses that are cheap to change, then investigate before replacing equipment."
  limit: "The price alone cannot tell the buyer how long the shortage will last."
sources:
  - author: F. A. Hayek
    title: The Use of Knowledge in Society
    year: 1945
    url: https://doi.org/10.2307/1809376
    note: Section VI gives the tin example and discusses substitution.
---

A higher price gives buyers a reason to economize on tin even if they have no idea which mine closed or which new use appeared. [1]

## What remains unknown?

A buyer seeing only the new price cannot tell which of these changes occurred. Whether the price reflects costs imposed on third parties is a separate question.
```

Only `title` and a lead paragraph are required. The summary defaults to the first 160 characters of the lead. Omitted classifications default to Economics, Beginner and Explainer.

| Field | Accepted values |
| --- | --- |
| `topic` | Economics, Ethics, Philosophy, Law |
| `level` | Beginner, Intermediate, Advanced, Academic |
| `kind` | Explainer, Argument, Critique, Paper |
| `tags` | Search terms. Reserve `ancap-brain` for the site tag. |
| `related` | Other file slugs or simulator IDs. See [the catalog](../src/library/catalog.ts). |
| `notes` | Question IDs from `#note/…`. These create links in both directions. |
| `brain` | Optional question with five plain text fields. Use up to 160 characters for `title` and 600 for each other field. Link one or more distinct built-in IDs in `notes`. |
| `sources` | Author, title, year, absolute HTTPS URL and a note identifying the relevant passage. Cite every listed source. |

The reader supports lead text, headings, paragraphs and numeric citations. Embedded HTML is rejected. Other Markdown formatting stays literal. Quote YAML strings that contain a colon followed by a space. For an academic paper, separate premises, derivations, evidence, objections and limitations, then link the relevant primary sources.

[GitHub Pages](../docs/PAGES.md) automatically picks up new articles and supplies default cover art. You only need to commit the Markdown file. If a check fails, open the failed step in the workflow log, correct the article and commit again.

**Which version do readers see?** A signed edition takes precedence over a file with the same slug and language. A Git commit never signs or broadcasts an event. To publish a GitHub change on Nostr too, load the rebuilt app, select that article, choose **Load repository version**, review the text and sign. Alternatively, use **Import .md** directly in the current studio. Download and commit the Markdown after signing if you want the offline edition to match.

See [the Nostr event format and relay policy](../docs/NOSTR.md) for details.
