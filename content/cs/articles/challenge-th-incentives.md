---
title: Může aukce zajistit všechny přínosy ze směny?
topic: Economics
level: Advanced
kind: Argument
summary: Myersonova a Satterthwaiteova věta ukazuje rozpor mezi efektivní směnou, motivací uvádět pravdivé údaje, dobrovolnou účastí a vyrovnaným rozpočtem.
tags:
  - Mechanism design
  - Myerson–Satterthwaite
  - Information rents
  - Bilateral trade
related:
  - calculation-debate
  - lange-prices
sources:
  - author: Prize Committee of the Royal Swedish Academy of Sciences
    title: Mechanism Design Theory
    year: "2007"
    url: https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf
    note: Odborný podklad k ceně, oddíl 2.4, s. 9–13. Model dvoustranného obchodu, princip odhalení a podmínky účasti.
notes:
  - knowledge
  - calculation
  - public-goods
challenges:
  challenge-th-subsidy: Proč musí účastníci sami pokrýt všechny platby?
  challenge-th-reports: I bez důvodu něco zatajovat může být těžké přesně popsat vlastní preference.
  question-calculation: Plánovač může statky přidělit i bez dobrovolné účasti.
---

Uvažujme jeden nedělitelný statek a dvě strany neutrální vůči riziku. Hodnota pro kupujícího v a náklad prodávajícího c jsou nezávislé veličiny s rovnoměrným rozdělením od 0 do 1. Každá strana může odmítnout účast poté, co zjistí vlastní hodnotu či náklad, ale ještě nezná údaj druhé strany. Efektivní je obchodovat vždy, když v převyšuje c. Podle principu odhalení se můžeme omezit na přímé sdělování hodnot, protože pravidlo může na základě těchto údajů napodobit rovnovážné strategie složitějšího mechanismu. [1]

## Jaký přínos musí účastníkům zůstat

Při efektivní směně kupující, který nahlásí x, obchoduje s pravděpodobností x. Označme U(v) očekávaný čistý přínos při pravdivém hlášení. Kupující s hodnotou v by mohl uvést x a získat v průměru U(x) plus (v − x)x. Podobně by kupující s hodnotou x mohl uvést v. Má-li se oběma vyplatit pravdivé hlášení, musí pro v větší než x platit

(v − x)x ≤ U(v) − U(x) ≤ (v − x)v.

Limitním přechodem dostáváme U′(v) = v. Dobrovolná účast vyžaduje U(0) ≥ 0, takže U(v) ≥ v²/2. Po zprůměrování přes v vychází alespoň 1/6. Obdobně prodávajícímu při nákladu c musí zůstat alespoň (1 − c)²/2, v průměru také 1/6.

## Kolik lze uhradit z výnosu směny

Obě strany dohromady potřebují očekávaný čistý přínos alespoň 1/3. Pro dané v je však integrál rozdílu v − c od c = 0 do v jen v²/2, v průměru tedy 1/6. Vzájemné platby se při sčítání vyruší a chybí nejméně 1/6. Tento výpočet odvozuje výsledek pro zvláštní případ rovnoměrného rozdělení. [1]

Závěr závisí na předpokladech o informacích a účasti. Veřejně známé náklady, dotace zvenčí nebo více konkurenčních prodejců zadání mění. Plánovač odkázaný na stejné dobrovolné výpovědi a stejný rozpočet čelí témuž omezení.
