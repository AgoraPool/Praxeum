# Research guide to the critique index

Open **Critiques** on the Brain homepage or visit `#critiques`. Filter by subject or type of dispute. Each everyday question is an original paraphrase. The short answer leads to a stronger objection, a reply, a limit and a concrete test. A reader can send a link to a single question or bookmark it. The associated readings include numbered references, source notes and a Nostr discussion.

## Where the questions came from

Urza’s [Anarchokapitalismus](https://kniha.urza.cz/) supplies a useful division between specific services and general objections. Page references use the printed numbers of the 2018 Czech edition, ISBN 978-80-270-1648-8. The numbers displayed by a PDF viewer may differ. The introductions to the questions are English explanations written for Praxeum.

[Murray Rothbard’s writings](https://mises.org/library/book/rothbard-z), collected by Edward W. Fuller and edited by David Gordon in *Rothbard A to Z*, provide a way to trace short statements back to longer arguments. The ebook copyright page gives 2018 and ISBN 978-1-61016-702-4. The Mises Institute web listing is dated February 28, 2019. Named entries identify the passages across formats.

For a strong test, start with the point on which a sympathetic critic and a defender can agree. Preserve it while changing one assumption. The readings distinguish an author's position from our own examples and extensions.

| Reading | Question from the debate | What could distinguish the answers? |
| --- | --- | --- |
| [Method](../content/articles/method.md) | [Bryan Caplan](https://econfaculty.gmu.edu/bcaplan/whyaust.htm) asks how far choice reveals a strict preference. | Switch a default without changing the offered payoffs. Does the prediction survive? Compare Urza p. 207 and Rothbard’s entries on demonstrated preference and praxeology. |
| [Business cycles](../content/articles/cycle-critique.md) | [Paul Krugman](https://web.mit.edu/krugman/www/hangover.html) asks why reversing an investment boom should cause widespread unemployment. | Give displaced workers immediate new jobs. Then introduce a hiring delay and ask which links in the story require evidence. See Rothbard’s Business Cycle entry. |
| [Private policing](../content/articles/warlords.md) | [Robert Murphy](https://mises.org/mises-daily/wouldnt-warlords-take-over) responds to the warlord objection. [An Anarchist FAQ](https://www.anarchistfaq.org/afaq/sectionF.html#secf64) challenges territorial power. | A quiet port is consistent with both protection and extortion. Follow a disputed handover. Compare Urza pp. 147–148 and Rothbard’s Police entry. |
| [Equal justice](../content/articles/equal-justice.md) | [The same FAQ](https://www.anarchistfaq.org/afaq/sectionF.html#secf61) questions who shapes legal rules. | Hold the strength of the claim fixed. Change who selects the judge and who can afford counsel. See Urza pp. 138–140 and 147–149 and Rothbard’s Judiciary entry. |
| [Property and wages](../content/articles/exclusion.md) | [An Anarchist FAQ §B.4.3](https://www.anarchistfaq.org/afaq/sectionB.html#secb43) asks about workers’ outside options. | Keep the boatyard operational and open a path to the sea. Which rights would this infringe? Compare Urza pp. 59–60 and Rothbard’s Property entry. |
| [Guardianship](../content/articles/guardianship.md) | [Matt Zwolinski](https://www.libertarianism.org/blog/six-reasons-libertarians-should-reject-non-aggression-principle) asks about reaching a neglected child. | Compare preventing rescue, abandoning someone dependent and taking over care. See Urza p. 218 and Rothbard’s Children entry. |
| [Market power](../content/articles/market-power.md) | [Economics Stack Exchange](https://economics.stackexchange.com/questions/39131/the-dumping-argument-and-trusts) raises the time horizon of a cartel member. | Vary the cost of future retaliation. Compare the result with actual cartel duration. See Urza pp. 195–196 and Rothbard’s Cartels entry. |
| [Welfare and insurance](../content/articles/safety-net.md) | [Scott Alexander §13.7](https://web.archive.org/web/20200222053906/http://slatestarcodex.com/2017/02/22/repost-the-non-libertarian-faq/) asks whether gifts could replace public spending. | Measure displacement relative to both private and public spending. Check who still receives care. Compare Urza pp. 105–113 and Rothbard’s Charity and Health Care entries. |

## Reading the evidence

This is a selection of substantive challenges, without a frequency ranking. Public questions and essays motivate the cases. A historical claim needs separate documentation. Each evidence record gives the setting, the source location, the finding and a restriction on generalizing it. Some journal links give access only to the abstract. Where only abstracts were available, the empirical summaries stay within the findings reported there. The site’s essays are original educational syntheses.

For example, the housing-court chart reports [the study’s two group rates](https://doi.org/10.2307/3185408). The difference of 29 percentage points refers to judgments against tenants. Inferring an effect of an offer of counsel requires checking who accepted. Inferring an effect on eviction requires a different outcome variable. Applying either estimate to a hypothetical private forum would require further evidence.

## What Lean checks

[Debate.lean](../Economics/Debate.lean) contains four statements. [Export.lean](../Export.lean) generates the chart data. [Independent tests](../tests/critiques.test.mjs) compare all 361 displayed input settings with the specified formulas.

| Question | Lean theorem | Condition | Outside the proof |
| --- | --- | --- | --- |
| `#note/predation` | `Debate.recoupment` | Four quarters of $30 extra profit cover $120 of sacrifice. | Entry, cost measurement, interest and harm to consumers |
| `#note/cartels` | `Debate.patience` | With normalized payoffs of 6 and 10(1−δ) + 2δ, the ranking changes at δ = ½, for whole percentages below 100. | Derivation of the infinite series, detection, credible retaliation and entry |
| `#note/charity` | `Debate.replacement` | With the same prior gifts, preserving the cash budget after a $100 cut requires at least $100 in additional gifts. | Donor behavior, service quality, reach and moral duty |
| `#note/insurance` | `Debate.enrollment` | At a $600 premium, 60 members with $100 expected claims cover the expected shortfall of 100 members with $900 expected claims. | Take-up, reserves, correlated claims, costs of administration and access |

## Maintaining the index

Each `Critique` extends a Brain note. Register its subject in [data.ts](../src/brain/data.ts), add links from existing questions and list the ID in the appropriate homepage group. Keep `readings[0]` pointed at the bundled Markdown analysis. The `sourceNumbers` array refers to that file’s one-based bibliography. If you reorder those sources, check the references in both the text and the short notes. Signed revisions can supersede an article in the reader, while the editorial note retains its original references. Run `npm run check` after changes.
