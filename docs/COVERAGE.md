# Brain coverage · Pokrytí otázek

We checked every built-in question against both book indexes, the bundled readings, the evidence archive, the source catalog and direct links to simulators and proofs. This measures visible support. It cannot measure reader demand, truth or research quality.

U všech vestavěných otázek jsme prověřili vazby na oba knižní rejstříky, články, archiv dokladů, katalog pramenů, simulátory a důkazy. Počet odkazů ukazuje rozsah podkladů. Nevypovídá o zájmu čtenářů, pravdivosti ani kvalitě výzkumu.

| Questions with … · Otázky podle pokrytí | [c8eb498](coverage-baseline.json) | [328f123](coverage-328f123.json) | Current · Nyní |
|---|---:|---:|---:|
| At most one reading · Nejvýše jeden článek | 59 | 48 | 7 |
| At most one evidence record · Nejvýše jeden doklad | 47 | 38 | 8 |
| No Czech source · Bez českého pramene | 35 | 31 | 22 |
| No English source · Bez anglického pramene | 6 | 6 | 2 |
| Thin coverage · Slabé pokrytí | 24 | 17 | 0 |

## The remaining 17 questions · Zbývajících 17 otázek

The [second snapshot](coverage-328f123.json) records the 17 remaining questions at commit 328f123. Each now has a dedicated bilingual article, a model, a proof and source material in both languages. Counts include links from other articles. The models have 16330 selectable states and 37 formal results. A small example can overturn a universal claim without showing how often it fails.

[Druhý přehled](coverage-328f123.json) zachycuje 17 zbývajících otázek ve verzi 328f123. Každá má nyní vlastní dvojjazyčný článek, model, důkaz a prameny v obou jazycích. Započítáváme také odkazy z jiných článků. Modely mají 16330 možných nastavení a 37 formálních výsledků. Protipříklad může vyvrátit obecný výrok, aniž bychom věděli, jak často selhává.

| Article · Článek | Readings · Články | Records · Doklady | CZ / EN | Simulator · Simulátor | Lean |
|---|---:|---:|---:|---|---|
| [Why plant trees you will never harvest?](../content/articles/patient-investment.md)<br>Proč sázet stromy, které nikdy nepokácíte? | 1 → 3 | 1 → 4 | 1 / 9 | [Would a departing owner plant trees?](http://localhost:3000/#simulator/orchard-sale)<br>Vysadí odcházející majitel stromy? | [Allocation.horizon_wedge](../Economics/Allocation.lean) |
| [Can a shop take ten currencies and keep one price?](../content/articles/currency-networks.md)<br>Může obchod přijímat deset měn a mít jedinou cenu? | 1 → 3 | 1 → 3 | 3 / 5 | [Which coin would you spend?](http://localhost:3000/#simulator/coin-sale)<br>Kterou mincí zaplatíte? | [Allocation.coin_band](../Economics/Allocation.lean) |
| [Whose safety counts in a shared home?](../content/articles/defense-evidence.md)<br>Čí bezpečí se počítá ve společné domácnosti? | 1 → 2 | 1 → 2 | 1 / 3 | [Did the policy change the trend?](http://localhost:3000/#simulator/policy-trends)<br>Změnilo opatření dosavadní trend? | [Standing.trend_ambiguity](../Economics/Standing.lean) |
| [The money is back. Who can demand a penalty?](../content/articles/victims-remedies.md)<br>Peníze se vrátily. Kdo může žádat trest? | 1 → 5 | 1 → 6 | 1 / 19 | [Can a larger award deter more?](http://localhost:3000/#simulator/award-limit)<br>Odrazuje vyšší náhrada víc? | [Standing.remedy_threshold](../Economics/Standing.lean) |
| [Does the first borrower always win?](../content/articles/money-recipients.md)<br>Vydělá první dlužník vždycky? | 1 → 2 | 1 → 2 | 2 / 5 | [Does the first recipient win?](http://localhost:3000/#simulator/first-receipt)<br>Vydělá první příjemce nejvíc? | [Allocation.timing_reversal](../Economics/Allocation.lean) |
| [Can everyone agree and still leave a choice to you?](../content/articles/liberty-pareto.md)<br>Mohou se všichni shodnout a přesto nechat volbu na vás? | 1 → 3 | 1 → 2 | 3 / 6 | [Can everyone’s choices fit one ranking?](http://localhost:3000/#simulator/reading-rights)<br>Lze všechny volby spojit do jediného pořadí? | [Standing.liberty_orders](../Economics/Standing.lean) |
| [Will the last barrel be too expensive to burn?](../content/articles/scarcity-rents.md)<br>Bude poslední barel příliš drahý na spálení? | 1 → 5 | 1 → 3 | 1 / 6 | [Can efficient irrigation drain a basin?](http://localhost:3000/#simulator/basin-budget)<br>Může úsporná závlaha vyčerpat vodu? | [Allocation.water_rebound](../Economics/Allocation.lean) |
| [If my contributions pay today’s pensions, what do I own?](../content/articles/pension-promises.md)<br>Co mi patří, když se z mých odvodů platí dnešní důchody? | 1 → 2 | 1 → 3 | 1 / 4 | [Who pays the first pension?](http://localhost:3000/#simulator/pension-gap)<br>Kdo zaplatí první důchod? | [Bargaining.pension_buffer](../Economics/Bargaining.lean) |
| [When does a full granary help a hungry town?](../content/articles/storage-prices.md)<br>Kdy pomůže hladovému městu plná sýpka? | 1 → 3 | 1 → 5 | 1 / 11 | [Will the grain reach winter?](http://localhost:3000/#simulator/grain-carry)<br>Dostane se obilí na trh v zimě? | [Allocation.carry_threshold](../Economics/Allocation.lean) |
| [Who would save the last copy of an old film?](../content/articles/arts-patronage.md)<br>Kdo zachrání poslední kopii starého filmu? | 1 → 2 | 1 → 2 | 2 / 2 | [Does a grant replace gifts?](http://localhost:3000/#simulator/gallery-gifts)<br>Nahrazuje dotace dary? | [Bargaining.art_crowding](../Economics/Bargaining.lean) |
| [Can a company tax cost a worker a pay rise?](../content/articles/tax-and-pay.md)<br>Může kvůli dani ze zisku přijít zaměstnanec o přidání? | 1 → 6 | 1 → 11 | 4 / 14 | [Who bears the profit tax?](http://localhost:3000/#simulator/wage-bargain)<br>Kdo nese daň ze zisku? | [Bargaining.tax_overshift](../Economics/Bargaining.lean) |
| [Why would a hospital leave a profitable shift unfilled?](../content/articles/vacancy-wages.md)<br>Proč by nemocnice neobsadila směnu, která by se jí vyplatila? | 1 → 3 | 1 → 5 | 1 / 6 | [Why leave a productive job vacant?](http://localhost:3000/#simulator/hiring-cost)<br>Proč neobsadit produktivní místo? | [Bargaining.vacancy_gap](../Economics/Bargaining.lean) |
| [When does a misleading price become theft?](../content/articles/misleading-sales.md)<br>Kdy se z klamavé ceny stává krádež? | 1 → 3 | 1 → 6 | 1 / 10 | [Failure, breach or deception?](http://localhost:3000/#simulator/repair-invoice)<br>Porucha, porušení smlouvy, nebo podvod? | [Standing.invoice_test](../Economics/Standing.lean) |
| [Must someone lose a job for a union to win a raise?](../content/articles/union-bargaining.md)<br>Musí někdo přijít o práci, aby odbory vyjednaly vyšší mzdy? | 1 → 5 | 1 → 7 | 1 / 13 | [Fewer hires, more jobs?](http://localhost:3000/#simulator/job-openings)<br>Méně náborů, více práce? | [Bargaining.union_fewer_hires](../Economics/Bargaining.lean) |
| [Who could bring a claim for an animal?](../content/articles/animal-standing.md)<br>Kdo může uplatnit nárok za zvíře? | 1 → 4 | 1 → 3 | 3 / 3 | [Who can be wronged?](http://localhost:3000/#simulator/moral-patients)<br>Komu lze ukřivdit? | [Standing.standing_separation](../Economics/Standing.lean) |
| [Can a tariff teach a factory to compete?](../content/articles/learning-tariffs.md)<br>Může clo naučit továrnu obstát v konkurenci? | 1 → 4 | 1 → 3 | 2 / 9 | [Does learning pay for protection?](http://localhost:3000/#simulator/learning-cost)<br>Vyplatí se ochrana kvůli učení? | [Allocation.learning_window](../Economics/Allocation.lean) |
| [If the landlord says yes, who can stop a newcomer at the bridge?](../content/articles/invited-migrants.md)<br>Když pronajímatel souhlasí, kdo může příchozího zastavit na mostě? | 1 → 2 | 1 → 3 | 3 / 5 | [Does an invitation open the road?](http://localhost:3000/#simulator/invited-route)<br>Stačí pozvání k průjezdu? | [Standing.route_veto](../Economics/Standing.lean) |

### Journal articles by question · Časopisecké práce podle otázky

The 53 new catalog records include 38 distinct journal articles. The list includes empirical studies, reviews and theory. Publication records may provide only an abstract. Read the source guide and the limitations before interpreting a numeric result. A paper cited more than once counts as one work.

Mezi 53 novými záznamy je 38 různých časopiseckých článků. Seznam zahrnuje empirické studie, přehledy a teoretické práce. U některých vydavatelů je dostupný jen abstrakt. Před výkladem čísel si přečtěte průvodce i omezení výsledku. Opakovaně citovanou práci počítáme jednou.

#### Would rival currencies make trade impossible? · Znemožnila by konkurence měn obchod?

- [A Model of Bimetallism](COLLECTION.md#markets-metals) · Journal of Political Economy 108(6), 1210–1234 · IDEAS (2000) · record or abstract / záznam či abstrakt
- [Currency Choice and Exchange Rate Pass-Through](COLLECTION.md#markets-pass-through) · American Economic Review 100(1), 304–336 (2010) · record or abstract / záznam či abstrakt
- [Dominant Currency Paradigm](COLLECTION.md#markets-dominant-currency) · American Economic Review 110(3), 677–719 (2020) · record or abstract / záznam či abstrakt

[How much of a currency move reaches the importer?](http://localhost:3000/#archive/invoicing-prices) · Jak velká část pohybu kurzu se promítne do dovozní ceny?

#### Who benefits from getting new money first? · Kdo získá výhodu tím, že se k novým penězům dostane jako první?

- [Monetary Policy and the Redistribution Channel](COLLECTION.md#markets-income-channels) · American Economic Review 109(6), 2333–2367 (2019) · record or abstract / záznam či abstrakt
- [Monetary Policy and Inequality](COLLECTION.md#markets-danish-rates) · Journal of Finance 78(5), 2945–2989 · IDEAS (2023) · record or abstract / záznam či abstrakt
- [Innocent Bystanders? Monetary policy and inequality](COLLECTION.md#markets-american-rates) · Journal of Monetary Economics 88, 70–89 · IDEAS (2017) · record or abstract / záznam či abstrakt

[Whose income rises more when Danish rates fall?](http://localhost:3000/#archive/denmark-easing) · Komu při poklesu dánských sazeb více vzroste příjem?

#### Do speculators make shortages worse? · Prohlubují spekulanti nedostatek zboží?

- [Sell Low and Buy High: Arbitrage and Local Price Effects in Kenyan Markets](COLLECTION.md#markets-harvest-loans) · Quarterly Journal of Economics 134(2), 785–842 · IDEAS (2019) · record or abstract / záznam či abstrakt
- [Competition and Entry in Agricultural Markets: Experimental Evidence from Kenya](COLLECTION.md#markets-trader-entry) · American Economic Review 110(12), 3705–3747 (2020) · record or abstract / záznam či abstrakt

[Can a loan change the price of stored grain?](http://localhost:3000/#archive/kenya-grain) · Může půjčka změnit cenu uskladněného obilí?

#### Can rising prices prevent resource exhaustion? · Může růst cen zabránit vyčerpání zdrojů?

- [Nonrenewable Resource Scarcity](COLLECTION.md#markets-scarcity-review) · Journal of Economic Literature 36(4), 2065–2107 · IDEAS (1998) · record or abstract / záznam či abstrakt
- [Catch shares slow the race to fish](COLLECTION.md#markets-season-length) · Nature 544, 223–226 (2017) · record or abstract / záznam či abstrakt
- [Ecological indicators display reduced variation in North American catch share fisheries](COLLECTION.md#markets-stock-indicators) · Proceedings of the National Academy of Sciences 107(2), 754–759 · PubMed Central (2010) · full text / plný text

[Do catch shares rebuild fish stocks or stabilize harvests?](http://localhost:3000/#archive/catch-share-stability) · Obnovují podíly na úlovku rybí populace, nebo stabilizují výlov?

#### Can a market plan beyond the next quarter? · Dokáže trh plánovat dál než na příští čtvrtletí?

- [Very Long-Run Discount Rates](COLLECTION.md#markets-leaseholds) · Quarterly Journal of Economics 130(1), 1–53 · IDEAS (2015) · record or abstract / záznam či abstrakt
- [Equity Vesting and Investment](COLLECTION.md#markets-vesting) · Review of Financial Studies 30(7), 2229–2271 · London Business School (2017) · full text / plný text
- [Do Firms Underinvest in Long-Term Research? Evidence from Cancer Clinical Trials](COLLECTION.md#markets-research-time) · American Economic Review 105(7), 2044–2085 (2015) · record or abstract / záznam či abstrakt

[What do buyers pay for the years after a century?](http://localhost:3000/#archive/leasehold-century) · Kolik kupující zaplatí za období po uplynutí sta let?

#### Can an infant industry learn behind a tariff? · Může nové odvětví pod ochranou cel získat potřebné zkušenosti?

- [When and how should infant industries be protected?](COLLECTION.md#markets-learning-model) · Journal of International Economics 66(1), 177–196 · IDEAS (2005) · record or abstract / záznam či abstrakt
- [Did Late-Nineteenth-Century U.S. Tariffs Promote Infant Industries? Evidence from the Tinplate Industry](COLLECTION.md#markets-tinplate) · Journal of Economic History 60(2), 335–360 · IDEAS (2000) · record or abstract / záznam či abstrakt
- [Manufacturing Revolutions: Industrial Policy and Industrialization in South Korea](COLLECTION.md#markets-korea-industry) · Quarterly Journal of Economics 140(3), 1683–1741 · IDEAS (2025) · record or abstract / záznam či abstrakt

[Did a decade of earlier production pay for the tariff?](http://localhost:3000/#archive/tinplate-entry) · Vyplatilo se clo, které uspíšilo výrobu o deset let?

#### Can an employer profit from keeping a job vacant? · Může zaměstnavatel vydělat na tom, že nechá pracovní místo neobsazené?

- [Is There Monopsony in the Labor Market? Evidence from a Natural Experiment](COLLECTION.md#labor-va-nurses) · Journal of Labor Economics 28(2), 211–236 (2010) · record or abstract / záznam či abstrakt
- [Fairness and Frictions: The Impact of Unequal Raises on Quit Behavior](COLLECTION.md#labor-peer-pay) · American Economic Review 109(2), 620–663 (2019) · record or abstract / záznam či abstrakt

[How much did nurses respond to higher pay at one hospital?](http://localhost:3000/#archive/evidence-vacancy-wages) · Jak sestry reagovaly na zvýšení mezd v jedné nemocnici?

#### Do unions raise wages by excluding other workers? · Zvyšují odbory mzdy tím, že jiným brání získat práci?

- [Effects of Union Certification on Workplace-Safety Enforcement: Regression-Discontinuity Evidence](COLLECTION.md#labor-union-safety) · ILR Review 75(2), 373–401 (2022) · record or abstract / záznam či abstrakt
- [Unions and Inequality over the Twentieth Century: New Evidence from Survey Data](COLLECTION.md#labor-union-inequality) · The Quarterly Journal of Economics 136(3), 1325–1385 (2021) · record or abstract / záznam či abstrakt

[What changes after a close vote for a union?](http://localhost:3000/#archive/evidence-union-bargaining) · Co se změní po těsném vítězství odborů?

#### Can a tax on profits come out of wages? · Může se daň ze zisku promítnout do nižších mezd?

- [The direct incidence of corporate income tax on wages](COLLECTION.md#labor-europe-tax-bargain) · European Economic Review 56(6), 1038–1054 (2012) · record or abstract / záznam či abstrakt
- [Capital Tax Reform and the Real Economy: The Effects of the 2003 Dividend Tax Cut](COLLECTION.md#labor-dividend-reform) · American Economic Review 105(12), 3531–3563 (2015) · record or abstract / záznam či abstrakt

[How much of a company tax shows up in payroll?](http://localhost:3000/#archive/evidence-tax-and-pay) · Jak velká část firemní daně se projeví ve mzdách?

#### Is Social Security a Ponzi scheme? · Je americký důchodový systém Social Security Ponziho schéma?

- [Government Old-Age Support and Labor Supply: Evidence from the Old Age Assistance Program](COLLECTION.md#labor-old-age-assistance) · American Economic Review 108(8), 2174–2211 (2018) · record or abstract / záznam či abstrakt
- [Active vs. Passive Decisions and Crowd-Out in Retirement Savings Accounts: Evidence from Denmark](COLLECTION.md#labor-pension-accounts) · The Quarterly Journal of Economics 129(3), 1141–1219 (2014) · record or abstract / záznam či abstrakt

[How much of a retirement deposit is new saving?](http://localhost:3000/#archive/evidence-pension-promises) · Jak velká část vkladu na stáří je novou úsporou?

#### Would the arts survive without subsidies? · Přežilo by umění bez dotací?

- [Matched fundraising: Evidence from a natural field experiment](COLLECTION.md#labor-opera-match) · Journal of Public Economics 95(5–6), 351–362 (2011) · record or abstract / záznam či abstrakt
- [Does the NEA Crowd Out Private Charitable Contributions to the Arts?](COLLECTION.md#labor-arts-grants) · National Tax Journal 62(1), 57–75 (2009) · record or abstract / záznam či abstrakt

[How much of a lost arts grant came back?](http://localhost:3000/#archive/evidence-arts-patronage) · Kolik ze ztracené podpory umění se podařilo nahradit?

#### Can private owners close a border to invited guests? · Mohou soukromí vlastníci uzavřít hranici i pro pozvané hosty?

- [The Abolition of Immigration Restrictions and the Performance of Firms and Workers: Evidence from Switzerland](COLLECTION.md#labor-swiss-border) · American Economic Review 111(3), 976–1012 (2021) · record or abstract / záznam či abstrakt
- [Immigration Restrictions as Active Labor Market Policy: Evidence from the Mexican Bracero Exclusion](COLLECTION.md#labor-bracero) · American Economic Review 108(6), 1468–1487 (2018) · record or abstract / záznam či abstrakt

[Who gained when Swiss employers could hire across the border?](http://localhost:3000/#archive/evidence-invited-migrants) · Kdo získal, když švýcarské firmy mohly najímat lidi za hranicemi?

#### What does a victim have the right to demand? · Co má oběť právo požadovat?

- [Criminalizing Poverty: The Consequences of Court Fees in a Randomized Experiment](COLLECTION.md#ethics-court-fees) · American Sociological Review · UC Berkeley (2022) · full text / plný text
- [The Deterrent Effects of Prison: Evidence from a Natural Experiment](COLLECTION.md#ethics-italian-clemency) · Journal of Political Economy · RePEc (2009) · record or abstract / záznam či abstrakt

[When court debt leads to another warrant](http://localhost:3000/#archive/oklahoma-court-debt) · Když soudní dluh vede k dalšímu příkazu k zatčení

#### How can a voluntary exchange count as theft? · Jak může být dobrovolná směna krádeží?

- [What Drives Taxi Drivers? A Field Experiment on Fraud in a Market for Credence Goods](COLLECTION.md#ethics-taxi-information) · The Review of Economic Studies · RePEc (2013) · record or abstract / záznam či abstrakt
- [The Economics of Credence Goods: An Experiment on the Role of Liability, Verifiability, Reputation, and Competition](COLLECTION.md#ethics-expert-liability) · American Economic Review · RePEc (2011) · record or abstract / záznam či abstrakt

[Who faces a detour and who gets a false bill?](http://localhost:3000/#archive/athens-taxi-bills) · Koho čeká zajížďka a kdo dostane nesprávný účet?

#### Does the right to defend yourself settle gun policy? · Stačí právo na sebeobranu k rozhodnutí o pravidlech držení zbraní?

- [Handgun waiting periods reduce gun deaths](COLLECTION.md#ethics-waiting-periods) · Proceedings of the National Academy of Sciences (2017) · full text / plný text

[Did waiting periods change different causes of death alike?](http://localhost:3000/#archive/state-waiting-periods) · Ovlivnily čekací lhůty různé příčiny úmrtí stejně?

#### Must a creature understand duties to have rights? · Musí bytost chápat povinnosti, aby mohla mít práva?

- [Motivational trade-offs and modulation of nociception in bumblebees](COLLECTION.md#ethics-bumblebee-choice) · Proceedings of the National Academy of Sciences (2022) · full text / plný text

[What does a bumblebee give up to avoid discomfort?](http://localhost:3000/#archive/bumblebee-alternatives) · Čeho se čmelák vzdá, aby se vyhnul nepříjemnému podnětu?

#### Can personal rights conflict with unanimous preferences? · Mohou být práva jednotlivce v rozporu s tím, co si přejí všichni?

- [The Impossibility of a Paretian Liberal](COLLECTION.md#ethics-sen-liberal) · Journal of Political Economy · RePEc (1970) · record or abstract / záznam či abstrakt
- [The Lure of Authority: Motivation and Incentive Effects of Power](COLLECTION.md#ethics-authority-game) · American Economic Review (2013) · record or abstract / záznam či abstrakt
- [The Intrinsic Value of Decision Rights](COLLECTION.md#ethics-decision-rights) · Econometrica · RePEc (2014) · record or abstract / záznam či abstrakt

[Who keeps control when delegation would pay?](http://localhost:3000/#archive/authority-delegation) · Kdo si ponechá rozhodování, když se vyplatí je přenechat?

## First six questions · Prvních šest otázek

We marked a question as thin when it had at most one reading, at most one evidence record and no direct simulator or proof. We took every such question linked to at least five of the 342 sections in [Rothbard A to Z and Anarchokapitalismus](BOOKS.md). This favors recurring questions in these books. Many sections can discuss just one argument.

Za slabě pokrytou považujeme otázku s nejvýše jedním článkem a jedním dokladem bez přímého odkazu na simulátor či důkaz. Vybrali jsme všechny takové otázky, k nimž vede alespoň pět oddílů dvou knih. Výběr tak zvýhodňuje častá témata v těchto knihách. Více oddílů může rozebírat jediný argument.

| Question · Otázka | Sections · Oddíly | Readings · Články | Records · Doklady | New reading · Nový článek |
|---|---:|---:|---:|---|
| [How could a state relinquish power without leaving a vacuum?](http://localhost:3000/#note/transition)<br>Jak by se stát mohl vzdát moci, aniž by vzniklo mocenské vakuum? | 8 | 1 → 11 | 1 → 13 | [Who keeps the land register when the state leaves?](../content/articles/orderly-exit.md)<br>Kdo povede katastr, až stát odejde? |
| [Can a unique political event have a probability?](http://localhost:3000/#note/uncertainty)<br>Lze jedinečné politické události přiřadit pravděpodobnost? | 7 | 1 → 3 | 1 → 2 | [Can a one-off vote carry a 70% probability?](../content/articles/robust-choice.md)<br>Může mít výsledek jedinečného hlasování pravděpodobnost 70 %? |
| [Who can leave a newly independent territory?](http://localhost:3000/#note/secession)<br>Kdo se smí odtrhnout od území, které právě získalo nezávislost? | 6 | 1 → 4 | 1 → 2 | [Can a town leave and take the reservoir?](../content/articles/dividing-assets.md)<br>Může se obec odtrhnout i s přehradou? |
| [May defenders endanger innocent bystanders?](http://localhost:3000/#note/civilian-immunity)<br>Smějí obránci ohrozit nezúčastněné civilisty? | 5 | 1 → 4 | 1 → 3 | [Whose safety counts when a town asks for help?](../content/articles/civilian-protection.md)<br>Čí bezpečí se počítá, když město požádá o pomoc? |
| [Can schools manufacture political agreement?](http://localhost:3000/#note/curriculum)<br>Mohou školy uměle vytvořit politickou shodu? | 5 | 1 → 2 | 1 → 3 | [Who should decide what a pupil has to prove?](../content/articles/education-standards.md)<br>Kdo má rozhodovat o tom, co musí žák prokázat? |
| [Would markets underfund basic science?](http://localhost:3000/#note/research-grants)<br>Šlo by na volném trhu do základního výzkumu příliš málo peněz? | 5 | 1 → 2 | 1 → 4 | [Who pays for a discovery that saves other labs from failing?](../content/articles/science-funding.md)<br>Kdo zaplatí objev, který ostatní laboratoře ušetří nezdaru? |

The transition reading and its sources also expand privatization. A cash constraint and a choice under uncertainty admit formal models. Whether a right exists, whether a transition is just and whether an observed association is causal require independent arguments.

Článek o přechodu a jeho prameny rozšiřují i téma privatizace. Omezení hotovostí a rozhodování za nejistoty lze formalizovat. Existence práv, spravedlnost přechodu i příčinná souvislost mezi pozorovanými jevy vyžadují samostatné zdůvodnění.

## Selected peer-reviewed research · Vybrané recenzované práce

Links lead to bilingual guides with the original source. Findings drawn from abstracts are limited to what those abstracts report. The theoretical model of country size is separate from the empirical studies. The World Bank working paper, statutes and reference articles fall outside this list.

Odkazy vedou na dvojjazyčné průvodce s původním pramenem. U abstraktů vycházíme jen z uvedených výsledků. Teoretický model velikosti zemí odlišujeme od empirických studií. Pracovní studii Světové banky, zákony a encyklopedická hesla sem nepočítáme.

- [State Capacity and Economic Development: A Network Approach](COLLECTION.md#exit-capacity) · American Economic Review 105(8), 2364–2409 (2015) · abstract / abstrakt
- [On the Number and Size of Nations](COLLECTION.md#exit-scale) · Quarterly Journal of Economics 112(4), 1027–1056 · IDEAS (1997) · abstract / abstrakt
- [Ellsberg Revisited: An Experimental Study](COLLECTION.md#study-ellsberg-lotteries) · Econometrica 75(2), 503–536 (2007) · abstract / abstrakt
- [Ambiguity aversion and household portfolio choice puzzles: Empirical evidence](COLLECTION.md#study-ambiguity-portfolios) · Journal of Financial Economics 119(3), 559–577 (2016) · abstract / abstrakt
- [Public R&D Investments and Private-sector Patenting: Evidence from NIH Funding Rules](COLLECTION.md#study-nih-patenting) · The Review of Economic Studies 86(1), 117–152 (2019) · abstract / abstrakt
- [The impact of research grant funding on scientific productivity](COLLECTION.md#study-nih-publications) · Journal of Public Economics 95(9–10), 1168–1177 (2011) · abstract / abstrakt
- [Intellectual Property Rights and Innovation: Evidence from the Human Genome](COLLECTION.md#study-celera-access) · Journal of Political Economy 121(1), 1–27 (2013) · abstract / abstrakt
- [How Do Patents Affect Follow-On Innovation? Evidence from the Human Genome](COLLECTION.md#study-gene-patents) · American Economic Review 109(1), 203–236 (2019) · abstract / abstrakt
- [The Matthew effect in science funding](COLLECTION.md#study-dutch-grants) · Proceedings of the National Academy of Sciences 115(19), 4887–4890 (2018) · full text / plný text
- [The Signaling Value of a High School Diploma](COLLECTION.md#rights-exam-signaling) · Journal of Political Economy · RePEc (2014) · abstract / abstrakt
- [Does school autonomy make sense everywhere? Panel estimates from PISA](COLLECTION.md#rights-school-autonomy) · Journal of Development Economics · RePEc (2013) · abstract / abstrakt
- [Protection Through Presence: UN Peacekeeping and the Costs of Targeting Civilians](COLLECTION.md#rights-peacekeeping-presence) · International Organization · Cambridge University Press (2019) · abstract / abstrakt

## Next questions · Další otázky

No question still meets all four conditions for thin coverage. Some questions still have a single reading or lack a source in one language. See the table below. · Žádná otázka už nesplňuje všechny čtyři podmínky slabého pokrytí. Některé otázky však mají jediný článek nebo jim chybí pramen v jednom jazyce. Podrobnosti jsou v tabulce níže.


## All 122 questions · Všech 122 otázek

Readings count each article once across both directions of the link. Records are archive entries. CZ / EN counts editions by source language, regardless of the interface translation. Model and proof columns show direct question links only. Live relay articles are excluded. Open local links with the app running on port 3000.

Každý článek započítáváme jen jednou bez ohledu na směr odkazu. Doklady jsou záznamy v archivu. CZ / EN udává počet vydání podle jazyka pramene bez ohledu na překlad rozhraní. Uvádíme jen přímé odkazy z otázky na model a důkaz. Články z relé se nezapočítávají. Místní odkazy fungují s aplikací na portu 3000.

| Question · Otázka | Sections · Oddíly | Readings · Články | Records · Doklady | CZ / EN | Model | Proof · Důkaz |
|---|---:|---:|---:|---:|---|---|
| [Does waiting explain all interest?](http://localhost:3000/#note/time-preference)<br>Stačí k vysvětlení úroku samotné čekání? | 12 | 3 | 4 | 3 / 7 | [bohm-bawerk](http://localhost:3000/#simulator/bohm-bawerk) | Capital.presentValue_strict |
| [Does human nature uniquely imply libertarian rights?](http://localhost:3000/#note/natural-law)<br>Plynou z lidské přirozenosti právě libertariánská práva? | 11 | 4 | 3 | 4 / 9 | — | — |
| [Can Austrian economics use equations and experiments?](http://localhost:3000/#note/math-models)<br>Může rakouská ekonomie používat rovnice a experimenty? | 11 | 4 | 7 | 4 / 11 | — | — |
| [Can we add up gains and losses across people?](http://localhost:3000/#note/welfare-comparisons)<br>Lze sčítat přínosy a ztráty různých lidí? | 10 | 12 | 13 | 3 / 22 | — | Debate.ranking_switch |
| [Can public spending end a recession?](http://localhost:3000/#note/stimulus)<br>Mohou veřejné výdaje ukončit recesi? | 9 | 4 | 6 | 4 / 13 | — | — |
| [How could a state relinquish power without leaving a vacuum?](http://localhost:3000/#note/transition)<br>Jak by se stát mohl vzdát moci, aniž by vzniklo mocenské vakuum? | 8 | 11 | 13 | 2 / 25 | [exit-ledger](http://localhost:3000/#simulator/exit-ledger) | Division.cash_constraint |
| [Why do we need more than a list of materials and hours?](http://localhost:3000/#note/opportunity-cost)<br>Proč nestačí spočítat materiál a hodiny práce? | 8 | 5 | 5 | 7 / 9 | — | Institutions.bridge_reversal |
| [Can a unique political event have a probability?](http://localhost:3000/#note/uncertainty)<br>Lze jedinečné politické události přiřadit pravděpodobnost? | 7 | 3 | 2 | 2 / 8 | [uncertain-choice](http://localhost:3000/#simulator/uncertain-choice) | Ambiguity.weighted_tradeoff |
| [Why abolish the state?](http://localhost:3000/#note/ancap)<br>Proč zrušit stát? | 7 | 5 | 5 | 4 / 10 | — | — |
| [Is praxeology unfalsifiable?](http://localhost:3000/#note/falsifiability)<br>Je praxeologie nevyvratitelná? | 7 | 4 | 4 | 5 / 10 | — | — |
| [Does printing money always raise prices?](http://localhost:3000/#note/inflation)<br>Zvyšuje tisk peněz vždy ceny? | 7 | 2 | 2 | 11 / 8 | — | — |
| [Why study politics if my vote won’t decide?](http://localhost:3000/#note/voter-incentives)<br>Proč se zajímat o politiku, když můj hlas nerozhodne? | 6 | 2 | 2 | 2 / 5 | — | — |
| [Does behavioral economics refute Mises?](http://localhost:3000/#note/rationality)<br>Vyvrací behaviorální ekonomie Misesovu teorii? | 6 | 5 | 3 | 2 / 6 | — | — |
| [Has law ever worked without a state?](http://localhost:3000/#note/historical-comparison)<br>Fungovalo někdy právo bez státu? | 6 | 30 | 60 | 2 / 111 | — | — |
| [Who can leave a newly independent territory?](http://localhost:3000/#note/secession)<br>Kdo se smí odtrhnout od území, které právě získalo nezávislost? | 6 | 4 | 2 | 5 / 10 | [exit-ledger](http://localhost:3000/#simulator/exit-ledger) | Division.unique_payment |
| [Why should owners keep the profit?](http://localhost:3000/#note/profits)<br>Proč by si zisk měli nechat vlastníci? | 6 | 9 | 12 | 7 / 26 | [bohm-bawerk](http://localhost:3000/#simulator/bohm-bawerk) | — |
| [Did Portugal test the case for legalizing drugs?](http://localhost:3000/#note/drug-prohibition)<br>Ověřilo Portugalsko argumenty pro legalizaci drog? | 5 | 1 | 3 | 1 / 2 | — | — |
| [Can you sell the right to refuse future orders?](http://localhost:3000/#note/voluntary-slavery)<br>Může člověk prodat své právo odmítnout budoucí příkazy? | 5 | 1 | 2 | 1 / 2 | — | — |
| [May defenders endanger innocent bystanders?](http://localhost:3000/#note/civilian-immunity)<br>Smějí obránci ohrozit nezúčastněné civilisty? | 5 | 4 | 3 | 1 / 4 | — | — |
| [What stops a security firm from becoming a warlord?](http://localhost:3000/#note/warlords)<br>Co zabrání bezpečnostní agentuře, aby se chopila moci silou? | 5 | 12 | 7 | 1 / 16 | — | — |
| [Can schools manufacture political agreement?](http://localhost:3000/#note/curriculum)<br>Mohou školy uměle vytvořit politickou shodu? | 5 | 2 | 3 | 2 / 7 | — | — |
| [When does competition reward cutting corners?](http://localhost:3000/#note/service-quality)<br>Kdy se v soutěži vyplatí šetřit na kvalitě? | 5 | 7 | 13 | 2 / 26 | — | — |
| [Would markets underfund basic science?](http://localhost:3000/#note/research-grants)<br>Šlo by na volném trhu do základního výzkumu příliš málo peněz? | 5 | 2 | 4 | 3 / 8 | — | — |
| [Does free speech protect a critic from a private owner?](http://localhost:3000/#note/free-speech)<br>Chrání svoboda projevu kritika i před soukromým vlastníkem? | 5 | 3 | 3 | 5 / 4 | — | — |
| [Could a shared database solve the knowledge problem?](http://localhost:3000/#note/knowledge)<br>Mohla by problém rozptýlených znalostí vyřešit společná databáze? | 5 | 12 | 11 | 6 / 22 | — | — |
| [Why call taxes theft when society makes earnings possible?](http://localhost:3000/#note/taxation)<br>Proč říkat daním krádež, když nám společnost umožňuje vydělávat? | 5 | 14 | 12 | 6 / 26 | — | — |
| [Why should the first settler get the land?](http://localhost:3000/#note/ownership)<br>Proč má půda připadnout prvnímu osadníkovi? | 5 | 14 | 12 | 10 / 26 | — | — |
| [Can a market plan beyond the next quarter?](http://localhost:3000/#note/long-horizons)<br>Dokáže trh plánovat dál než na příští čtvrtletí? | 4 | 3 | 4 | 1 / 9 | [orchard-sale](http://localhost:3000/#simulator/orchard-sale) | Allocation.horizon_wedge |
| [Does a higher minimum wage cost jobs?](http://localhost:3000/#note/minimum-wage)<br>Připraví vyšší minimální mzda lidi o práci? | 4 | 2 | 4 | 2 / 4 | — | — |
| [Would a gold standard prevent crises?](http://localhost:3000/#note/gold-standard)<br>Zabránil by zlatý standard krizím? | 4 | 3 | 2 | 2 / 5 | — | — |
| [Who can hand out leaflets in a private town square?](http://localhost:3000/#note/public-square)<br>Kdo smí rozdávat letáky na soukromém náměstí? | 4 | 1 | 2 | 3 / 1 | — | — |
| [Would rival currencies make trade impossible?](http://localhost:3000/#note/exchange-rates)<br>Znemožnila by konkurence měn obchod? | 4 | 3 | 3 | 3 / 5 | [coin-sale](http://localhost:3000/#simulator/coin-sale) | Allocation.coin_band |
| [Is fractional reserve banking fraud?](http://localhost:3000/#note/fractional-reserves)<br>Je bankovnictví částečných rezerv podvod? | 4 | 1 | 2 | 3 / 6 | — | — |
| [Would rival banks keep each other honest?](http://localhost:3000/#note/free-banking)<br>Hlídaly by se konkurenční banky navzájem, aby nepodváděly? | 4 | 2 | 3 | 3 / 8 | — | — |
| [Is wage labor exploitation?](http://localhost:3000/#note/exploitation)<br>Je námezdní práce vykořisťováním? | 4 | 15 | 32 | 3 / 62 | [mises](http://localhost:3000/#simulator/mises) | — |
| [Who pays for a tariff on imports?](http://localhost:3000/#note/tariffs)<br>Kdo zaplatí dovozní clo? | 4 | 6 | 10 | 4 / 23 | — | — |
| [What stops a monopoly from raising prices forever?](http://localhost:3000/#note/monopoly)<br>Co brání monopolu zvyšovat ceny donekonečna? | 4 | 12 | 15 | 4 / 31 | — | — |
| [Can we plan without market prices?](http://localhost:3000/#note/calculation)<br>Dá se plánovat bez tržních cen? | 4 | 15 | 20 | 5 / 36 | [ecp](http://localhost:3000/#simulator/ecp) | Calculation.indistinguishable_reports |
| [Why tolerate inherited inequality?](http://localhost:3000/#note/inequality)<br>Proč tolerovat nerovnost, která se dědí? | 4 | 13 | 25 | 5 / 44 | — | — |
| [Didn’t we consent when we voted?](http://localhost:3000/#note/consent)<br>Nevyjádřili jsme souhlas už tím, že jsme šli volit? | 4 | 12 | 9 | 12 / 22 | — | — |
| [Isn’t eviction an act of aggression?](http://localhost:3000/#note/nap)<br>Není vystěhování projevem agrese? | 3 | 4 | 2 | 0 / 4 | — | — |
| [Does self-interest always break a cartel?](http://localhost:3000/#note/cartels)<br>Rozloží vlastní zájem členů každý kartel? | 3 | 4 | 3 | 0 / 5 | — | Debate.patience |
| [Did the Industrial Revolution quickly make workers richer?](http://localhost:3000/#note/factory-wages)<br>Zbohatli dělníci díky průmyslové revoluci rychle? | 3 | 4 | 15 | 0 / 22 | — | — |
| [Does the right to defend yourself settle gun policy?](http://localhost:3000/#note/guns)<br>Stačí právo na sebeobranu k rozhodnutí o pravidlech držení zbraní? | 3 | 2 | 2 | 1 / 3 | [policy-trends](http://localhost:3000/#simulator/policy-trends) | Standing.trend_ambiguity |
| [Can a parent have a legal duty to feed a child?](http://localhost:3000/#note/neglect)<br>Může mít rodič právní povinnost živit své dítě? | 3 | 9 | 5 | 1 / 10 | — | — |
| [What does a victim have the right to demand?](http://localhost:3000/#note/punishment)<br>Co má oběť právo požadovat? | 3 | 5 | 6 | 1 / 19 | [award-limit](http://localhost:3000/#simulator/award-limit) | Standing.remedy_threshold |
| [Who benefits from getting new money first?](http://localhost:3000/#note/cantillon)<br>Kdo získá výhodu tím, že se k novým penězům dostane jako první? | 3 | 2 | 2 | 2 / 5 | [first-receipt](http://localhost:3000/#simulator/first-receipt) | Allocation.timing_reversal |
| [Does school choice belong to parents or children?](http://localhost:3000/#note/school-freedom)<br>Mají školu vybírat rodiče, nebo děti? | 3 | 2 | 3 | 2 / 8 | — | — |
| [Can personal rights conflict with unanimous preferences?](http://localhost:3000/#note/utility)<br>Mohou být práva jednotlivce v rozporu s tím, co si přejí všichni? | 3 | 3 | 2 | 3 / 6 | [reading-rights](http://localhost:3000/#simulator/reading-rights) | Standing.liberty_orders |
| [Do we owe the national debt to ourselves?](http://localhost:3000/#note/public-debt)<br>Dlužíme v případě státního dluhu sami sobě? | 3 | 5 | 9 | 4 / 12 | — | — |
| [Can publicly owned firms use market prices?](http://localhost:3000/#note/market-socialism)<br>Mohou veřejné podniky využívat tržní ceny? | 3 | 10 | 16 | 4 / 32 | [ecp](http://localhost:3000/#simulator/ecp) | Feedback.convergence |
| [Does paying benefits keep people poor?](http://localhost:3000/#note/poverty)<br>Udržují sociální dávky lidi v chudobě? | 3 | 11 | 24 | 4 / 41 | — | — |
| [Can public agencies detect misuse of public money?](http://localhost:3000/#note/public-audits)<br>Dokážou úřady odhalit zneužití veřejných peněz? | 3 | 7 | 3 | 5 / 11 | — | — |
| [Will competition make discrimination disappear?](http://localhost:3000/#note/discrimination)<br>Odstraní konkurence diskriminaci? | 3 | 8 | 14 | 5 / 22 | — | — |
| [Who would accept money without a state?](http://localhost:3000/#note/money-origins)<br>Kdo by přijímal peníze bez státu? | 3 | 1 | 2 | 6 / 6 | — | — |
| [Does foreign aid help households or their rulers?](http://localhost:3000/#note/foreign-aid)<br>Pomáhá zahraniční pomoc domácnostem, nebo těm, kdo jim vládnou? | 2 | 3 | 3 | 0 / 4 | — | — |
| [Are falling prices bad for the economy?](http://localhost:3000/#note/deflation)<br>Škodí pokles cen ekonomice? | 2 | 2 | 2 | 1 / 2 | — | — |
| [Who gets covered when healthy people leave?](http://localhost:3000/#note/insurance)<br>Kdo zůstane pojištěný, když zdraví lidé odejdou? | 2 | 6 | 1 | 1 / 4 | — | Debate.enrollment |
| [Is Social Security a Ponzi scheme?](http://localhost:3000/#note/social-security)<br>Je americký důchodový systém Social Security Ponziho schéma? | 2 | 2 | 3 | 1 / 4 | [pension-gap](http://localhost:3000/#simulator/pension-gap) | Bargaining.pension_buffer |
| [Can rising prices prevent resource exhaustion?](http://localhost:3000/#note/resource-depletion)<br>Může růst cen zabránit vyčerpání zdrojů? | 2 | 5 | 3 | 1 / 6 | [basin-budget](http://localhost:3000/#simulator/basin-budget) | Allocation.water_rebound |
| [Do machines create enough jobs for displaced workers?](http://localhost:3000/#note/automation)<br>Vytvářejí stroje dost nových míst pro lidi, které připravily o práci? | 2 | 2 | 4 | 1 / 7 | — | — |
| [Does unemployment insurance pay people to stay idle?](http://localhost:3000/#note/unemployment-insurance)<br>Dostávají lidé díky podpoře v nezaměstnanosti zaplaceno za to, že nepracují? | 2 | 2 | 7 | 1 / 7 | — | — |
| [Do speculators make shortages worse?](http://localhost:3000/#note/speculation)<br>Prohlubují spekulanti nedostatek zboží? | 2 | 3 | 5 | 1 / 11 | [grain-carry](http://localhost:3000/#simulator/grain-carry) | Allocation.carry_threshold |
| [Do private schools teach more?](http://localhost:3000/#note/school-choice)<br>Naučí se děti v soukromých školách víc? | 2 | 6 | 9 | 1 / 15 | — | — |
| [Could voluntary aid replace welfare?](http://localhost:3000/#note/charity)<br>Mohla by dobrovolná pomoc nahradit státní sociální podporu? | 2 | 8 | 12 | 1 / 20 | — | Debate.replacement |
| [Would the arts survive without subsidies?](http://localhost:3000/#note/art-funding)<br>Přežilo by umění bez dotací? | 2 | 2 | 2 | 2 / 2 | [gallery-gifts](http://localhost:3000/#simulator/gallery-gifts) | Bargaining.art_crowding |
| [Why pay once my neighbors have covered the bill?](http://localhost:3000/#note/free-rider)<br>Proč platit, když už všechno zaplatili sousedé? | 2 | 7 | 3 | 2 / 4 | [road-funding](http://localhost:3000/#simulator/road-funding) | Roads.free_rider |
| [Would competing protection agencies recreate the state?](http://localhost:3000/#note/protection-cartel)<br>Nevytvořily by si konkurenční bezpečnostní agentury zase stát? | 2 | 12 | 6 | 2 / 14 | — | — |
| [What if free trade ruins a whole town?](http://localhost:3000/#note/trade-shock)<br>Co když volný obchod zruinuje celé město? | 2 | 4 | 10 | 2 / 17 | — | — |
| [Who stops a factory from poisoning my water?](http://localhost:3000/#note/pollution)<br>Kdo zabrání továrně, aby mi otrávila vodu? | 2 | 11 | 6 | 3 / 10 | [ecp](http://localhost:3000/#simulator/ecp) | — |
| [Why wouldn’t investors see cheap credit ending?](http://localhost:3000/#note/expectations)<br>Proč by investoři nepočítali s koncem levných úvěrů? | 2 | 3 | 3 | 4 / 9 | [cycle](http://localhost:3000/#simulator/cycle) | Cycle.bust_iff |
| [Can a tax on profits come out of wages?](http://localhost:3000/#note/tax-incidence)<br>Může se daň ze zisku promítnout do nižších mezd? | 2 | 6 | 11 | 4 / 14 | [wage-bargain](http://localhost:3000/#simulator/wage-bargain) | Bargaining.tax_overshift |
| [Who defends everyone without a state?](http://localhost:3000/#note/defense)<br>Kdo nás všechny ubrání bez státu? | 2 | 10 | 10 | 4 / 16 | — | — |
| [Why would bad investments cause a general recession?](http://localhost:3000/#note/recession)<br>Proč by chybné investice měly vyvolat recesi v celé ekonomice? | 2 | 6 | 18 | 7 / 38 | [cycle](http://localhost:3000/#simulator/cycle) | — |
| [What bargaining power would workers have?](http://localhost:3000/#note/workers)<br>Jakou vyjednávací sílu by měli zaměstnanci? | 2 | 14 | 31 | 7 / 60 | — | — |
| [Wouldn’t private judges favor the rich?](http://localhost:3000/#note/courts)<br>Nenadržovali by soukromí soudci bohatým? | 2 | 12 | 14 | 8 / 33 | — | — |
| [Does deposit insurance reward reckless banks?](http://localhost:3000/#note/deposit-insurance)<br>Odměňuje pojištění vkladů banky za nezodpovědné chování? | 1 | 1 | 3 | 0 / 2 | — | — |
| [Can’t an optimizer discover prices?](http://localhost:3000/#note/shadow-prices)<br>Nedokáže ceny najít optimalizační algoritmus? | 1 | 4 | 1 | 0 / 2 | — | — |
| [Can selling below cost pay off?](http://localhost:3000/#note/predation)<br>Může se vyplatit prodávat pod náklady? | 1 | 2 | 3 | 0 / 3 | — | Debate.recoupment |
| [Can defending freedom justify a draft?](http://localhost:3000/#note/conscription)<br>Lze obranou svobody ospravedlnit povinnou vojenskou službu? | 1 | 5 | 2 | 1 / 1 | — | — |
| [Can an employer profit from keeping a job vacant?](http://localhost:3000/#note/monopsony)<br>Může zaměstnavatel vydělat na tom, že nechá pracovní místo neobsazené? | 1 | 3 | 5 | 1 / 6 | [hiring-cost](http://localhost:3000/#simulator/hiring-cost) | Bargaining.vacancy_gap |
| [Why can’t workers plan production together?](http://localhost:3000/#note/participation)<br>Proč by zaměstnanci nemohli plánovat výrobu společně? | 1 | 6 | 3 | 1 / 7 | — | — |
| [Can a wealthy client tilt a hearing without bribing anyone?](http://localhost:3000/#note/rich-clients)<br>Může bohatý klient zvrátit spor ve svůj prospěch i bez úplatku? | 1 | 11 | 5 | 1 / 9 | — | — |
| [How can a voluntary exchange count as theft?](http://localhost:3000/#note/fraud)<br>Jak může být dobrovolná směna krádeží? | 1 | 3 | 6 | 1 / 10 | [repair-invoice](http://localhost:3000/#simulator/repair-invoice) | Standing.invoice_test |
| [Who represents someone with no money or membership?](http://localhost:3000/#note/nonmembers)<br>Kdo zastoupí člověka, který nemá peníze ani není nikde členem? | 1 | 13 | 3 | 1 / 11 | — | — |
| [Can the first owners close off an entire coast?](http://localhost:3000/#note/exclusion)<br>Mohou první vlastníci uzavřít celé pobřeží? | 1 | 8 | 4 | 1 / 13 | — | — |
| [Do unions raise wages by excluding other workers?](http://localhost:3000/#note/unions)<br>Zvyšují odbory mzdy tím, že jiným brání získat práci? | 1 | 5 | 7 | 1 / 13 | [job-openings](http://localhost:3000/#simulator/job-openings) | Bargaining.union_fewer_hires |
| [Who puts out a fire if I forgot to pay?](http://localhost:3000/#note/fire-service)<br>Kdo uhasí požár, když zapomenu zaplatit? | 1 | 1 | 1 | 2 / 0 | — | Debate.dispatch_cover |
| [Should the price of drinking water rise in a drought?](http://localhost:3000/#note/water)<br>Má pitná voda za sucha zdražit? | 1 | 8 | 2 | 2 / 2 | — | — |
| [Why can a corporation own an idea?](http://localhost:3000/#note/ip)<br>Jak může firma vlastnit myšlenku? | 1 | 3 | 2 | 2 / 8 | — | Institutions.contract_counterexample |
| [Can an infant industry learn behind a tariff?](http://localhost:3000/#note/infant-industries)<br>Může nové odvětví pod ochranou cel získat potřebné zkušenosti? | 1 | 4 | 3 | 2 / 9 | [learning-cost](http://localhost:3000/#simulator/learning-cost) | Allocation.learning_window |
| [What if a project benefits people who never pay?](http://localhost:3000/#note/externalities)<br>Co když z projektu těží i lidé, kteří za něj nikdy nezaplatí? | 1 | 9 | 8 | 2 / 15 | [ecp](http://localhost:3000/#simulator/ecp) | Feedback.omitted_benefit |
| [Can I freely accept a job if refusal means hunger?](http://localhost:3000/#note/work-or-starve)<br>Mohu práci přijmout svobodně, když mi při odmítnutí hrozí hlad? | 1 | 8 | 9 | 2 / 15 | — | — |
| [Could the rich just pay to hurt people?](http://localhost:3000/#note/restitution)<br>Mohli by bohatí ubližovat druhým, pokud by za to zaplatili? | 1 | 13 | 11 | 2 / 27 | — | — |
| [Must a creature understand duties to have rights?](http://localhost:3000/#note/animal-rights)<br>Musí bytost chápat povinnosti, aby mohla mít práva? | 1 | 4 | 3 | 3 / 3 | [moral-patients](http://localhost:3000/#simulator/moral-patients) | Standing.standing_separation |
| [Can private owners close a border to invited guests?](http://localhost:3000/#note/immigration)<br>Mohou soukromí vlastníci uzavřít hranici i pro pozvané hosty? | 1 | 2 | 3 | 3 / 5 | [invited-route](http://localhost:3000/#simulator/invited-route) | Standing.route_veto |
| [Who gets a road when the state sells it?](http://localhost:3000/#note/privatization)<br>Komu připadne silnice, když ji stát prodá? | 1 | 5 | 9 | 3 / 16 | — | — |
| [Does debating commit me to capitalism?](http://localhost:3000/#note/argumentation)<br>Zavazuji se už účastí v debatě k uznání kapitalismu? | 0 | 4 | 1 | 0 / 1 | — | — |
| [Who can step in if the guardian refuses help?](http://localhost:3000/#note/child-rescue)<br>Kdo smí zasáhnout, když opatrovník odmítá pomoc pro dítě? | 0 | 6 | 1 | 0 / 1 | — | — |
| [How did Cospaia pay for public services?](http://localhost:3000/#note/cospaia)<br>Jak Cospaia financovala veřejné služby? | 0 | 3 | 4 | 0 / 2 | — | — |
| [Does hiring guards just move theft to the next street?](http://localhost:3000/#note/crime-displacement)<br>Nevytlačí ostraha zloděje jen do vedlejší ulice? | 0 | 4 | 2 | 0 / 2 | — | — |
| [If land disputes turn less violent, is the settlement fairer?](http://localhost:3000/#note/informal-settlement)<br>Znamená méně násilí při sporech o půdu spravedlivější dohody? | 0 | 7 | 1 | 0 / 2 | — | — |
| [Can a private contract really make contributing strictly dominant?](http://localhost:3000/#note/refund-bonus)<br>Může soukromá smlouva zajistit, že se víc vyplatí přispět, ať ostatní udělají cokoli? | 0 | 2 | 3 | 0 / 2 | — | — |
| [Can a road owner lock me out of my home?](http://localhost:3000/#note/road-access)<br>Může mi vlastník silnice znemožnit přístup domů? | 0 | 6 | 1 | 0 / 2 | — | — |
| [Didn’t Chile’s Cybersyn make planning work?](http://localhost:3000/#note/cybersyn)<br>Neukázal chilský Cybersyn, že plánování funguje? | 0 | 2 | 3 | 0 / 3 | [ecp](http://localhost:3000/#simulator/ecp) | — |
| [Why risk my money on a road nobody else will fund?](http://localhost:3000/#note/pivotal-pledge)<br>Proč riskovat vlastní peníze na silnici, na kterou nikdo další nepřispěje? | 0 | 3 | 2 | 0 / 3 | [road-funding](http://localhost:3000/#simulator/road-funding) | Roads.pivotal_gain |
| [If Walmart can plan, why can’t society?](http://localhost:3000/#note/walmart)<br>Když dokáže plánovat Walmart, proč ne celá společnost? | 0 | 2 | 3 | 0 / 3 | [ecp](http://localhost:3000/#simulator/ecp) | Feedback.external_quote |
| [Does a poor street need a road any less?](http://localhost:3000/#note/funding-gap)<br>Potřebují lidé v chudé ulici silnici o něco méně? | 0 | 5 | 3 | 0 / 5 | [road-funding](http://localhost:3000/#simulator/road-funding) | Roads.seed_monotone |
| [Did medieval Iceland have private law?](http://localhost:3000/#note/iceland)<br>Bylo právo na středověkém Islandu v soukromých rukou? | 0 | 4 | 4 | 0 / 5 | — | — |
| [Could a private neighborhood ban affordable housing?](http://localhost:3000/#note/private-zoning)<br>Mohla by soukromá čtvrť zakázat dostupné bydlení? | 0 | 3 | 2 | 0 / 6 | — | — |
| [Can one lost arbitration shut a trader out of an entire industry?](http://localhost:3000/#note/arbitration-blacklist)<br>Může jediná prohraná arbitráž obchodníkovi zavřít dveře do celého odvětví? | 0 | 6 | 4 | 0 / 9 | — | — |
| [Can a city collect more by cutting a tax?](http://localhost:3000/#note/tax-capacity)<br>Může město po snížení daně vybrat víc? | 0 | 4 | 4 | 0 / 9 | — | — |
| [Could AI solve the calculation problem?](http://localhost:3000/#note/computation)<br>Dokázala by umělá inteligence vyřešit problém ekonomické kalkulace? | 0 | 5 | 2 | 1 / 2 | [ecp](http://localhost:3000/#simulator/ecp) | — |
| [Can rent control help current tenants but hurt newcomers?](http://localhost:3000/#note/rent-control)<br>Může regulace nájemného pomoci stávajícím nájemníkům a uškodit nově příchozím? | 0 | 3 | 2 | 1 / 5 | [rental-access](http://localhost:3000/#simulator/rental-access) | Housing.more_stock_fewer_openings |
| [How could a flat I can’t afford help me?](http://localhost:3000/#note/housing-supply)<br>Jak mi může pomoci byt, na který nemám? | 0 | 4 | 7 | 1 / 15 | [rental-access](http://localhost:3000/#simulator/rental-access) | Housing.flow_balance |
| [Can one owner block a road that thousands need?](http://localhost:3000/#note/holdout)<br>Může jediný vlastník zablokovat stavbu silnice, kterou potřebují tisíce lidí? | 0 | 6 | 2 | 2 / 1 | — | — |
| [Why describe my body as property?](http://localhost:3000/#note/self-ownership)<br>Proč o svém těle mluvit jako o majetku? | 0 | 9 | 1 | 2 / 4 | — | — |
| [Who would build the roads?](http://localhost:3000/#note/roads)<br>Kdo by stavěl silnice? | 0 | 6 | 8 | 3 / 8 | [road-funding](http://localhost:3000/#simulator/road-funding) | Institutions.toll_break_even |
| [Can people own resources together?](http://localhost:3000/#note/commons)<br>Mohou lidé vlastnit zdroje společně? | 0 | 12 | 9 | 3 / 14 | — | — |
| [Can a run destroy a solvent bank?](http://localhost:3000/#note/bank-runs)<br>Může hromadný výběr vkladů položit i solventní banku? | 0 | 4 | 13 | 4 / 28 | — | — |
| [Why would anyone pay if everyone benefits?](http://localhost:3000/#note/public-goods)<br>Proč by někdo platil za něco, z čeho mají užitek všichni? | 0 | 7 | 10 | 5 / 12 | [road-funding](http://localhost:3000/#simulator/road-funding) | Roads.refund_if_short |
| [Is housing getting less affordable in Czechia?](http://localhost:3000/#note/czech-housing)<br>Je bydlení v Česku stále méně dostupné? | 0 | 3 | 3 | 6 / 0 | — | — |

Regenerate · Obnovit přehled — `node scripts/coverage.mjs`
