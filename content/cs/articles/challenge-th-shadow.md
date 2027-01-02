---
title: Jak může plánovač vypočítat stínovou cenu?
topic: Economics
level: Intermediate
kind: Argument
summary: Stínová cena vyjadřuje, o kolik se změní nejlepší dosažitelný výsledek při malém uvolnění určitého omezení.
tags:
  - Shadow prices
  - Linear programming
  - Kantorovich
  - Hayek
  - Economic calculation
related:
  - calculation
  - economic-knowledge
sources:
  - author: Leonid V. Kantorovich
    title: "Mathematics in Economics: Achievements, Difficulties, Perspectives"
    year: "1975"
    url: https://www.nobelprize.org/prizes/economic-sciences/1975/kantorovich/lecture/
    note: Přednáška k udělení ceny, bod d), Qualitative analysis, indices. Stínové ceny vycházejí ze zadané optimalizační úlohy.
  - author: F. A. Hayek
    title: The Use of Knowledge in Society
    year: "1945"
    url: https://www.econlib.org/library/Essays/hykKnw.html
    note: Části III–VI o místních okolnostech a přizpůsobení změnám nabídky či poptávky po cínu.
  - author: Benjamin A. Olken
    title: "Direct Democracy and Local Public Goods: Evidence from a Field Experiment in Indonesia"
    year: "2010"
    url: https://www.povertyactionlab.org/sites/default/files/research-paper/42%20-%20Direct%20Democracy%20MIT%20Openspace.pdf
    note: American Political Science Review 104. Tabulka 7, společný sloupec a vysvětlení stupnice, s. 259–260, zejména poznámka 21 o výběru projektů.
notes:
  - shadow-prices
  - computation
  - calculation
challenges:
  question-shadow-prices: Váhy jednotlivých cílů lze určit politickým rozhodnutím.
  question-knowledge: Technici mohou plán upravit, kdykoli objeví nové využití.
  challenge-th-reports: S určením cílů mohou pomoci sami uživatelé.
  challenge-th-funds: Konkurenční technologie by mohlo prověřovat několik investičních týmů.
---

Hodnotu dodatečné hodiny provozu vytíženého stroje lze určit, i když se s provozním časem neobchoduje. Plánovač potřebuje měřítko výsledku, informace o proveditelných výrobních postupech a způsob, jak jednotlivá využití hodiny porovnat. Výsledek se vyjadřuje v jednotkách cílové funkce na hodinu. [1]

## Výpočet pro dvě činnosti

Označme x a y počty hodin věnovaných dvěma činnostem. Hodina první přináší 4 body, hodina druhé 2 body. Čas lze dělit spojitě od nuly, přičemž x smí činit nejvýše 3 hodiny a y nejvýše 4. Máme-li 5 hodin, nejlepší rozdělení je x = 3 a y = 2 s výsledkem 16 bodů. Přesun hodiny od první činnosti ke druhé by znamenal ztrátu 2 bodů.

Stejná úvaha platí pro celkový čas mezi 3 a 7 hodinami. První 3 hodiny připadnou na x a zbytek na y. Při kapacitě 5 hodin je tedy stínová cena 2 body za hodinu. Po dosažení obou stropů už další čas nic nepřidá. Pokud by činnosti vyžadovaly nedělitelné časové úseky, malé změny by se naopak nemusely projevit, dokud se neuvolní celý úsek.

## Kdo určí váhy?

Obyvatelé mohou o prioritách hlasovat. V randomizované studii v Indonésii Olken zjistil, že při přímém hlasování o místních projektech hodnotili lidé spravedlnost vybraného návrhu na stupnici od nuly do jedné o 0,060 bodu výše než při výběru na schůzi zástupců. Průzkum zachytil hodnocení návrhů před zahájením stavby. Větší legitimita má pro řadu lidí význam, sama však neurčuje číselný poměr, v jakém směňovat jeden výsledek za druhý. [3]

Hayekova námitka se týká i množiny uvažovaných možností. Pokud v modelu chybí třetí využití s přínosem 5 bodů za hodinu, vypočtená cena může vést k nevhodné investici. Také trh může příležitost přehlédnout, když její zastánci neseženou finance nebo nedokážou získat podíl na přínosech. Při srovnání proto záleží na tom, jak každý systém nové možnosti objevuje a ověřuje. [2]
