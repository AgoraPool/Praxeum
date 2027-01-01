---
title: "Proč ani aukce nezaručí všechny zisky ze směny?"
topic: Economics
level: Advanced
kind: Argument
summary: "Číselný příklad ukazuje, proč může pravdivé hlášení a dobrovolná účast vyžadovat víc, než směna přinese."
tags: ["Mechanism design", "Myerson–Satterthwaite", "Information rents", "Bilateral trade"]
notes: [knowledge, calculation, public-goods]
challenges:
  question-public-goods: "Rozdíl by mohli pokrýt další lidé, kterým obchod prospívá."
  question-calculation: "Plánovač může cisterně prostě přidělit trasu."
related: [calculation-debate, lange-prices]
sources:
  - author: "Roger B. Myerson and Mark A. Satterthwaite"
    title: "Efficient Mechanisms for Bilateral Trading"
    year: "1983"
    url: https://ideas.repec.org/a/eee/jetheo/v29y1983i2p265-281.html
    note: "Journal of Economic Theory 29(2), s. 265–281. Bibliografický záznam původního výsledku o nemožnosti. Další zdroj nabízí volně přístupné odvození."
  - author: "Prize Committee of the Royal Swedish Academy of Sciences"
    title: "Mechanism Design Theory"
    year: "2007"
    url: https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf
    note: "Odborný podklad k ceně, oddíl 2.4, s. 9–13. Model dvoustranného obchodu, princip odhalení a podmínky účasti."
---

Náklady na cestu c zná pouze řidička. Hodnotu dodávky v zná jen obec. Obě čísla jsou dvě nezávislé veličiny s rovnoměrným rozdělením mezi 0 a 1. Každý zná svou hodnotu, rozhoduje se podle očekávaného peněžního zisku a po zjištění svého čísla může účast odmítnout. Předpokládejme pravidlo, které bez vnější dotace zajistí dodávku právě tehdy, když v převyšuje c. [1, 2]

## Kolik musí získat pravdomluvný kupující?

Kupující, který nahlásí x, dostane dodávku s pravděpodobností x. Označme U(v) jeho očekávaný zisk při pravdivém hlášení v. Pokud by se vydával za kupujícího s hodnotou x, získal by v průměru U(x) + (v − x)x. Každá dodávka má totiž pro něj o v − x vyšší hodnotu. Aby se vyplatila pravda, musí U(v) dosáhnout alespoň této částky. Po prohození rolí dostaneme i horní mez. Pro v > x tak dostáváme x ≤ (U(v) − U(x))/(v − x) ≤ v.

## Sečtěme obě strany

Nechme x blížit se k v. Pak U′(v) = v. Kupující s nejnižší hodnotou smí odmítnout, takže U(0) ≥ 0 a U(v) ≥ v²/2. Průměr pro všechna v činí alespoň 1/6. Obdobně musí prodávající s nákladem c získat alespoň (1 − c)²/2, v průměru také 1/6.

Dohromady potřebují alespoň 1/3. Jenže pro dané v je očekávaný společný zisk z dodávky roven ploše trojúhelníku se základnou i výškou v, tedy v²/2. Průměr pro všechna v je pouhá 1/6. Platby mezi stranami se v součtu vyruší.

## Co kdybychom vymysleli složitější postup?

Prostředník si může vyžádat obě hodnoty a sehrát za účastníky jejich rovnovážné strategie. Pokud by se vyplatilo lhát, stačilo by i v původním postupu napodobit jednání někoho jiného. To je princip odhalení. [2] Ověřitelné náklady, povinná účast, peníze zvenčí či konkurence mění předpoklady. Příklad neodhaduje velikost ztrát na skutečné trase.
