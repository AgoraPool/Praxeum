// Fixed labels are also used inside SVGs, select options and screen-reader descriptions.
// Keep mathematical identifiers (MU, PV, Q and names of Lean declarations) intact.
const uses: Record<string, string> = {
  drinking: 'pití',
  cooking: 'vaření',
  washing: 'mytí',
  laundry: 'praní',
  'watering vegetables': 'zalévání zeleniny',
  'cleaning floors': 'mytí podlah',
  'watering flowers': 'zalévání květin',
  'washing the car': 'mytí auta',
  'filling a fountain': 'naplnění fontány',
  'sprinkling the lawn': 'zavlažování trávníku',
  bread: 'pečení chleba',
  porridge: 'příprava kaše',
  'seed for planting': 'osivo',
  'feeding hens': 'krmení slepic',
  'winter reserves': 'zásoby na zimu',
  'feeding goats': 'krmení koz',
  'baking cakes': 'pečení koláčů',
  brewing: 'vaření piva',
  'feeding wild birds': 'krmení volně žijících ptáků',
  crafts: 'ruční práce',
  'heating the home': 'vytápění domu',
  'heating water': 'ohřev vody',
  'drying clothes': 'sušení prádla',
  'warming the workshop': 'vytápění dílny',
  'smoking food': 'uzení potravin',
  'heating a guest room': 'vytápění pokoje pro hosty',
  baking: 'pečení',
  'a campfire': 'táborák',
  decoration: 'výzdoba',
}

export const modelCs: Record<string, string> = {
  ...uses,
  Simulator: 'Simulátor',
  Simulators: 'Simulátory',
  'Open simulator': 'Otevřít simulátor',
  'Run an experiment, inspect the assumptions, and follow the proof in Lean 4.':
    'Vyzkoušejte si model, prozkoumejte jeho předpoklady a projděte si důkaz v Leanu 4.',
  Economists: 'Ekonomové',
  'Carl Menger': 'Carl Menger',
  'Böhm-Bawerk': 'Böhm-Bawerk',
  'Eugen von Böhm-Bawerk': 'Eugen von Böhm-Bawerk',
  'Ludwig von Mises': 'Ludwig von Mises',
  'F. A. Hayek': 'F. A. Hayek',
  'Friedrich August Hayek': 'Friedrich August Hayek',
  'Murray Rothbard': 'Murray Rothbard',
  'Murray N. Rothbard': 'Murray N. Rothbard',
  'Ludwig von Mises & F. A. Hayek': 'Ludwig von Mises a F. A. Hayek',
  'Explore the Austrian business cycle model': 'Prozkoumat rakouský model hospodářského cyklu',
  'Visual Proof': 'Názorný důkaz',
  Reset: 'Obnovit',
  'Reset model': 'Obnovit výchozí hodnoty',
  'Play simulation': 'Spustit simulaci',
  'Pause simulation': 'Pozastavit simulaci',
  'Model assumptions': 'Předpoklady modelu',
  'Data table': 'Tabulka dat',
  'Model interpretation': 'Výklad modelu',
  Assumptions: 'Předpoklady',
  Scope: 'Meze platnosti',
  Source: 'Pramen',
  Use: 'Využití',
  'Decrease quantity': 'Snížit množství',
  'Increase quantity': 'Zvýšit množství',
  'Decrease years': 'Snížit počet let',
  'Increase years': 'Zvýšit počet let',
  'Decrease offer': 'Snížit nabídku',
  'Increase offer': 'Zvýšit nabídku',
  'Decrease price': 'Snížit cenu',
  'Increase price': 'Zvýšit cenu',
  'Decrease ceiling': 'Snížit cenový strop',
  'Increase ceiling': 'Zvýšit cenový strop',

  'Marginal utility': 'Mezní užitek',
  'Diminishing Marginal Utility': 'Klesající mezní užitek',
  'As supply grows, each additional unit can serve a less urgent need.':
    'S rostoucí zásobou může každá další jednotka uspokojit méně naléhavou potřebu.',
  'With equally ranked uses, marginal utility can stay the same as supply grows.':
    'U stejně důležitých potřeb může mezní užitek s růstem zásoby zůstat stejný.',
  'Quantity (units)': 'Množství (jednotky)',
  Quantity: 'Množství',
  Good: 'Statek',
  Water: 'Voda',
  Grain: 'Obilí',
  Firewood: 'Dříví',
  'Rank the uses': 'Seřaďte způsoby využití',
  'Add one unit': 'Přidejte jednotku',
  'Compare marginal utility': 'Porovnejte mezní užitek',
  'The two uses rank equally. Marginal utility stays the same.':
    'Obě využití jsou stejně důležitá. Mezní užitek se nemění.',
  'The new use ranks below every earlier use, so marginal utility falls.':
    'Nové využití má nižší prioritu než všechna předchozí. Mezní užitek proto klesá.',
  'Principles of Economics': 'Zásady ekonomie',
  'Chapter III, The Theory of Value': 'Kapitola III, Teorie hodnoty',
  'Adding one use cannot raise the priority of the least important use served. The decrease is strict precisely when the new use ranks below all previous ones.':
    'Uspokojením další potřeby nemůže vzrůst priorita nejméně důležité z uspokojených potřeb. Klesne právě tehdy, když má nová potřeba nižší prioritu než všechny dosavadní.',
  'One household assigns each interchangeable unit to one use in priority order.':
    'Domácnost přiděluje zaměnitelné jednotky po jedné podle naléhavosti potřeb.',
  'After losing a unit, the household can reassign the remaining units freely.':
    'Při ztrátě jednotky může domácnost ostatní jednotky libovolně přerozdělit.',
  'A higher score means a higher priority. The scores encode order only.':
    'Vyšší číslo značí vyšší prioritu. Čísla vyjadřují pouze pořadí.',
  'The example scores are invented. The gaps between them do not measure changes in happiness. Lean counts from index 0, which represents the first unit on the chart.':
    'Čísla jsou smyšlená. Jejich rozdíly neměří změny spokojenosti. Lean čísluje od nuly, která představuje první jednotku v grafu.',
  'If one unit is lost, the household can give up its lowest-ranked use. Its score is the minimum over the uses served.':
    'Při ztrátě jedné jednotky se domácnost může vzdát nejméně důležitého využití. Jeho hodnocení je nejnižší ze všech dosud uspokojených potřeb.',
  'One more unit adds exactly one score to this set. Only the old minimum and the new score can determine the new minimum.':
    'Další jednotka přidá do množiny právě jednu hodnotu. Nové minimum určíme porovnáním dosavadního minima s novou hodnotou.',
  'The minimum of two numbers never exceeds the first. It falls strictly when the new score is smaller than the old minimum.':
    'Minimum dvou čísel nikdy nepřevýší první číslo. Klesne, pokud je nová hodnota menší než původní minimum.',

  'Time preference': 'Časová preference',
  'Time Preference': 'Časová preference',
  'How does waiting change the present value of a future payment?':
    'Jak doba čekání mění současnou hodnotu budoucí platby?',
  'Waiting time (years)': 'Doba čekání (roky)',
  'Present value ($)': 'Současná hodnota ($)',
  'Present value': 'Současná hodnota',
  Years: 'Počet let',
  'Annual premium': 'Roční prémie',
  'Fix the future payment': 'Určete budoucí platbu',
  'Compare the same guaranteed $100 payment at two different dates.':
    'Porovnejte tutéž zaručenou platbu 100\u00a0$ ve dvou různých termínech.',
  'Discount each year': 'Diskontujte každý rok',
  'Compare present values': 'Porovnejte současné hodnoty',
  'Each extra year multiplies the exact value by a positive factor below one.':
    'Za každý další rok násobíme přesnou hodnotu kladným číslem menším než jedna.',
  'At zero percent the discount factor is one. Waiting makes no difference.':
    'Při nulové sazbě je diskontní faktor roven jedné. Čekání hodnotu nemění.',
  'The Positive Theory of Capital': 'Pozitivní teorie kapitálu',
  'Book V, Present and Future': 'Kniha V, Přítomnost a budoucnost',
  'For a positive future payment and a positive annual premium, a longer wait strictly lowers present value. A zero premium leaves the value unchanged.':
    'U kladné budoucí platby s kladnou roční prémií delší čekání vždy snižuje současnou hodnotu. Při nulové prémii se hodnota nemění.',
  'The future payment F is certain and fixed at $100 in the simulation.':
    'Budoucí platba F je jistá a v simulaci činí 100\u00a0$.',
  'The annual premium r is a constant whole percentage. Time t is measured in whole years.':
    'Roční prémie r je pevně dána v celých procentech. Čas t měříme v celých letech.',
  'Values compound annually. Lean compares exact fractions and rounds the display down to cents.':
    'Úročení je roční a složené. Lean porovnává přesné zlomky a zobrazené částky zaokrouhluje dolů na centy.',
  'The model assumes the premium. It illustrates one consequence of time preference without establishing why people value present goods more.':
    'Model bere prémii jako danou. Ukazuje jeden důsledek časové preference. Nevysvětluje, proč si lidé současných statků cení víc.',
  'The discount factor for one year is positive. For a nonnegative premium it is at most one.':
    'Roční diskontní faktor je kladný. Při nezáporné prémii je nejvýše roven jedné.',
  'Each extra year applies the same factor to a positive amount. The exact value is used before rounding.':
    'Za každý další rok násobíme kladnou částku stejným faktorem. Před zaokrouhlením používáme přesnou hodnotu.',
  'For any two dates in increasing order, the later value has extra factors. They are below one for a positive premium and equal to one for a zero premium.':
    'Pro pozdější termín násobíme více faktory. Při kladné prémii jsou menší než jedna, při nulové rovny jedné.',

  'Voluntary exchange': 'Dobrovolná směna',
  'Gains from Voluntary Exchange': 'Přínosy dobrovolné směny',
  'A trade can benefit both parties when their valuations differ.':
    'Směna může prospět oběma stranám, pokud statek hodnotí různě.',
  'Offer price ($)': 'Nabízená cena ($)',
  'Gain ($)': 'Přínos ($)',
  Offer: 'Nabídka',
  'Buyer max.': 'Max. kupujícího',
  'Seller min.': 'Min. prodejce',
  Buyer: 'Kupující',
  Seller: 'Prodejce',
  'Set the thresholds': 'Zadejte cenové meze',
  'Check both margins': 'Ověřte oba rozdíly',
  'Test for mutual gain': 'Vydělají obě strany?',
  'Both margins are positive. Each party prefers this trade.':
    'Oba rozdíly jsou kladné. Každá strana dá přednost směně.',
  'No whole-dollar price lies strictly between the two limits in the required order.':
    'Žádná cena v celých dolarech není zároveň nad minimem prodejce a pod maximem kupujícího.',
  'One party is indifferent at this price, so the gain is not strictly mutual.':
    'Jedné straně je při této ceně jedno, zda obchod proběhne. Přínos tedy není pro obě strany kladný.',
  'One party would lose at this price. Move the offer between the two limits.':
    'Jedna strana by při této ceně tratila. Posuňte nabídku mezi obě meze.',
  'Human Action': 'Lidské jednání',
  'Chapter XVI, §2, Valuation and Appraisement': 'Kapitola XVI, § 2, Hodnocení a oceňování',
  'Both parties strictly prefer the trade exactly when the price lies above the seller’s minimum and below the buyer’s maximum.':
    'Obě strany dají směně jednoznačně přednost právě tehdy, když je cena vyšší než minimum prodejce a nižší než maximum kupujícího.',
  'One buyer and one seller consider trading one indivisible good at a whole-dollar price p.':
    'Jeden kupující a jeden prodejce zvažují směnu jednoho nedělitelného statku za cenu p v celých dolarech.',
  'The buyer’s maximum B and the seller’s minimum S are fixed. A party is indifferent at their threshold.':
    'Maximum kupujícího B i minimum prodejce S jsou pevně dány. Při dosažení vlastní meze je dané straně jedno, zda ke směně dojde.',
  'Each person prefers a positive margin. Transaction costs and uncertainty are absent.':
    'Každá strana dává přednost kladnému rozdílu. Neuvažujeme transakční náklady ani nejistotu.',
  'Margins express differences in money. Their sum is an accounting identity and does not compare the two people’s satisfaction.':
    'Rozdíly vyjadřujeme v penězích. Jejich součet je účetní identita, z níž nelze porovnat spokojenost obou lidí.',
  'The first margin compares the buyer’s limit with the price. The second compares that price with the seller’s limit.':
    'První rozdíl porovnává mez kupujícího s cenou. Druhý porovnává cenu s mezí prodejce.',
  'Each margin is positive exactly when its first term exceeds the second. Both inequalities must hold.':
    'Rozdíl je kladný právě tehdy, když je první člen větší než druhý. Platit musí obě nerovnosti.',
  'Combining the two tests gives the open interval of acceptable prices. Each implication can be reversed.':
    'Spojením obou podmínek dostaneme otevřený interval přijatelných cen. Každá implikace platí i obráceně.',

  'Price signals': 'Cenové signály',
  'Prices as Signals': 'Ceny jako signály',
  'Two workshops respond to the same price using only local knowledge.':
    'Dvě dílny reagují na stejnou cenu jen podle vlastních místních znalostí.',
  'Input price ($)': 'Cena vstupu ($)',
  'Units demanded': 'Poptávané množství',
  Price: 'Cena',
  'A cutoff': 'Mez A',
  'B cutoff': 'Mez B',
  Total: 'Celkem',
  'Shop A': 'Dílna A',
  'Shop B': 'Dílna B',
  'Broadcast a price': 'Zveřejněte cenu',
  'Decide locally': 'Rozhodujte přímo v dílnách',
  'Compare total use': 'Porovnejte celkovou spotřebu',
  'The Use of Knowledge in Society': 'Využití znalostí ve společnosti',
  'American Economic Review, vol. 35, no. 4, pp. 519–530':
    'American Economic Review, roč. 35, č. 4, s. 519–530',
  'If the price of an input rises, total demand across the two workshops cannot increase. Each workshop needs only its own cutoff and the common price.':
    'Při růstu ceny vstupu nemůže celková poptávka obou dílen vzrůst. Každé dílně stačí znát vlastní cenovou mez a společnou cenu.',
  'Two independent workshops use the same material. Each sees the same price p and has its own cutoff vᵢ.':
    'Dvě nezávislé dílny používají stejný materiál. Obě vidí stejnou cenu p a každá má vlastní cenovou mez vᵢ.',
  'Each workshop uses one less unit for every dollar the price rises, until its demand reaches zero.':
    'S každým dolarem zdražení spotřebuje dílna o jednotku méně, až její poptávka klesne na nulu.',
  'Both cutoffs stay fixed as the price changes.':
    'Obě cenové meze zůstávají při změnách ceny stejné.',
  'This example illustrates how a price can coordinate local responses. It takes the price as given and makes no claim that the resulting allocation is optimal.':
    'Příklad ukazuje, jak může cena sladit místní rozhodování. Cenu bere jako danou a neprokazuje, že výsledné rozdělení je optimální.',
  'At any price p, each shop buys the positive part of the gap between its cutoff and p.':
    'Při ceně p koupí každá dílna tolik jednotek, kolik činí kladná část rozdílu mezi její cenovou mezí a p.',
  'When price rises from p to q each shop cuts its use by the price increase, capped at its old use.':
    'Zdraží-li vstup z p na q, každá dílna sníží spotřebu o velikost zdražení, nejvýše však o svou původní spotřebu.',
  'Both reductions are nonnegative. Adding the two local inequalities gives the same ordering for total demand.':
    'Obě snížení jsou nezáporná. Sečtením nerovností pro obě dílny dostaneme stejné uspořádání i pro celkovou poptávku.',

  'Price ceilings': 'Cenové stropy',
  'Price Ceilings and Shortages': 'Cenové stropy a nedostatek',
  'A binding ceiling puts the price below the market-clearing level.':
    'Závazný cenový strop sníží cenu pod rovnovážnou úroveň.',
  'Market price ($)': 'Tržní cena ($)',
  Ceiling: 'Cenový strop',
  Cap: 'Strop',
  'Clearing price': 'Rovnovážná cena',
  Demand: 'Poptávka',
  Supply: 'Nabídka',
  'Find the clearing price': 'Najděte rovnovážnou cenu',
  'Apply the ceiling': 'Uplatněte cenový strop',
  'Check for a shortage': 'Ověřte, zda vzniká nedostatek',
  'The cap allows the clearing price. All demand is met.':
    'Strop dovoluje rovnovážnou cenu. Veškerá poptávka je uspokojena.',
  'The highlight marks the posted price after applying the ceiling.':
    'Zvýraznění označuje cenu po uplatnění stropu.',
  'Power and Market': 'Moc a trh',
  'Chapter 3, §1, Price Control': 'Kapitola 3, § 1, Regulace cen',
  'With these schedules a ceiling below the clearing price creates a shortage of twice the price gap. A ceiling at or above the clearing price leaves the market in balance.':
    'Při těchto křivkách způsobí strop pod rovnovážnou cenou nedostatek ve výši dvojnásobku cenového rozdílu. Strop na rovnovážné ceně nebo nad ní zachová rovnováhu.',
  'The two fixed schedules have unit slopes in magnitude while quantities are positive.':
    'Dokud jsou množství kladná, mají obě pevně dané křivky sklon o absolutní hodnotě jedna.',
  'The clearing price is e. A ceiling c sets the highest legal price. The posted price is the smaller of e and c.':
    'Rovnovážná cena je e. Strop c určuje nejvyšší povolenou cenu. Platí nižší z hodnot e a c.',
  'The shortage equals unmet demand at the posted price.':
    'Nedostatek se rovná neuspokojené poptávce při stanovené ceně.',
  'The factor of two comes from the chosen slopes. The model omits rationing, informal markets, changes in quality and long-run adjustment.':
    'Dvojnásobek plyne ze zvolených sklonů. Model pomíjí příděly, neformální trhy, změny kvality a dlouhodobé přizpůsobení.',
  'Only price e makes the two schedules equal. Below e demand exceeds supply. Above e supply exceeds demand.':
    'Nabídka se rovná poptávce pouze při ceně e. Pod ní převyšuje poptávka nabídku, nad ní nabídka poptávku.',
  'The posted price stays at equilibrium whenever the ceiling permits it. Otherwise it falls to the ceiling.':
    'Pokud to strop dovolí, cena zůstane rovnovážná. Jinak klesne na úroveň stropu.',
  'Since p is at most e, demand is 2e minus p and supply is p. Subtracting gives twice the gap, including zero when the ceiling does not bind.':
    'Protože p nepřesáhne e, poptávka je 2e minus p a nabídka p. Rozdíl je dvojnásobkem cenové mezery. Neomezuje-li strop cenu, vyjde nula.',

  '/ Business cycles': '/ Hospodářské cykly',
  'Business cycles': 'Hospodářské cykly',
  'Austrian Business Cycle Theory': 'Rakouská teorie hospodářského cyklu',
  'An illustrative model of credit and investment': 'Názorný model úvěrů a investic',
  'See how cheap credit can set off a boom and leave projects unfinished when rates rise.':
    'Jak může levný úvěr vyvolat rozmach a proč po zvýšení sazeb zůstanou některé projekty nedokončené?',
  'From boom to bust': 'Od rozmachu k propadu',
  'Loan rate': 'Sazba úvěru',
  'Saving-based rate': 'Sazba dle úspor',
  'Active projects': 'V běhu',
  'Saving capacity': 'Kryto úsporami',
  'Funding assumptions': 'Financování',
  'Temporary credit': 'Dočasný úvěr',
  'Extra bank lending that expires in Q9–12.': 'Dodatečné úvěry banky, které končí v Q9–12.',
  'Voluntary saving': 'Dobrovolné úspory',
  'Extra funds backed by deferred consumption.': 'Další prostředky kryté odloženou spotřebou.',
  'Later saving': 'Pozdější úspory',
  'New saving that arrives as credit expires.':
    'Nové úspory, které přicházejí při splatnosti úvěrů.',
  'Credit boom': 'Růst úvěrů',
  'Savings boom': 'Růst úspor',
  'Soft landing': 'Měkké přistání',
  'Starting point': 'Začátek',
  Expansion: 'Rozmach',
  'Funding phase': 'Růst financování',
  'Peak funding': 'Vrchol financování',
  Peak: 'Vrchol',
  Rollover: 'Obnova',
  'Loan rollover': 'Obnova úvěrů',
  'Pause cycle': 'Pozastavit cyklus',
  'Play cycle': 'Spustit cyklus',
  Quarter: 'Čtvrtletí',
  'Previous quarter': 'Předchozí čtvrtletí',
  'Next quarter': 'Další čtvrtletí',
  'Four projects have funding at the start. Compare temporary bank credit with loans backed by real saving.':
    'Na začátku mají financování čtyři projekty. Porovnejte dočasný bankovní úvěr s půjčkami krytými skutečnými úsporami.',
  'Project viability': 'Stav projektů',
  'Project rule': 'Výběr',
  'Each tile shows a project’s annual yield. Only yields strictly above the loan rate qualify.':
    'Každé políčko ukazuje roční výnos projektu. Projde jen projekt s výnosem vyšším než úroková sazba úvěru.',
  'Why the projects fail or survive': 'Proč projekty končí nebo pokračují',
  'Model assumptions and limits': 'Předpoklady a meze modelu',
  'There are twelve long projects, one per yield from 1% to 12%. Each project needs one equal loan, renewed every quarter. Rates are comparable annual quotes. Firms rank projects by yield and act as if the current quote will persist. A loan at a project’s own yield gives zero margin, so the firm passes.':
    'V modelu je dvanáct dlouhodobých projektů s ročními výnosy od 1\u00a0% do 12\u00a0%, vždy po jednom projektu na každý procentní bod. Všechny potřebují stejně velký úvěr, který se obnovuje každé čtvrtletí. Sazby se uvádějí na roční bázi. Firmy řadí projekty podle výnosu a počítají s tím, že nynější úroková sazba vydrží. Při sazbě rovné výnosu projektu by firma nic nezískala, a proto ho odmítne.',
  'Four lots of real saving are available initially. At each date the bank posts the lowest nonnegative whole percentage rate at which enough loans are available for the projects that qualify. With F lots the quote is max(0, 12 − F)%. For the saving-based benchmark, omit temporary credit. This is a stylized rate schedule, not an estimate of a real economy’s natural rate.':
    'Na začátku stačí reálné úspory na čtyři úvěry. Banka vždy vyhlásí nejnižší nezápornou sazbu v celých procentech, při které má dost úvěrů pro všechny vyhovující projekty. Je-li k dispozici F úvěrů, sazba činí max(0, 12 − F)\u00a0%. Referenční sazbu založenou na úsporách vypočteme bez dočasného úvěru. Toto zjednodušené pravidlo neurčuje přirozenou úrokovou sazbu v reálné ekonomice.',
  'From Q0 to Q4, voluntary saving and temporary credit rise in four steps. The funding mix holds through Q8. Between Q8 and Q12, temporary lending falls to zero and later saving takes its place. The model rounds funding to whole lots. At each rollover the highest yields get priority. Entry stops at Q4. New capacity beyond the original cohort stays idle.':
    'Od Q0 do Q4 rostou dobrovolné úspory i dočasný úvěr ve čtyřech krocích. Do Q8 se skladba financování nemění. Od Q8 do Q12 dočasný úvěr klesá k nule a nahrazují ho nové úspory. Model zaokrouhluje objem prostředků na celé úvěry. Při každé obnově mají přednost projekty s nejvyšším výnosem. Po Q4 už nové projekty nepřibývají. Případná přebytečná kapacita pak zůstane nevyužita.',
  'The shaded gap shows plans that depend on temporary finance. Abandonment is the model’s proxy for realized malinvestment. It assumes no outside refinancing, no conversion of projects to other uses, and no rescue by higher future yields. A bust here means a contraction in this cohort. The model makes no forecast of GDP, employment or total losses.':
    'Vystínovaná oblast ukazuje projekty závislé na dočasném financování. Za projev chybné investice v modelu považujeme ukončení rozpracovaného projektu. Předpokládáme, že projekty nelze refinancovat jinde, změnit jejich účel ani je zachránit vyššími budoucími výnosy. Propad zde znamená úbytek projektů v původní skupině. Model nepředpovídá vývoj HDP, zaměstnanosti ani celkových ztrát.',
  'When does cheap credit mislead investors?': 'Kdy levný úvěr mate investory?',
  'Read the paper, objections, and sources from Mises, Hayek, and their critics.':
    'Přečtěte si studii, námitky i prameny od Misese, Hayeka a jejich kritiků.',
  'No project relies on temporary funding at the peak.':
    'Na vrcholu nezávisí na dočasném financování žádný projekt.',
  'The interest rate signal': 'Co říká úroková sazba',
  'Exposure to malinvestment': 'Riziko chybných investic',
  'The rollover test': 'Zkouška při obnově úvěrů',
  'Backed by saving': 'Kryto úsporami',
  Exposed: 'V ohrožení',
  Abandoned: 'Ukončeno',
  'Not started': 'Nezahájeno',
  'At 8%, only the four projects with yields of 9% through 12% qualify. Press play or drag either chart to trace the cohort.':
    'Při sazbě 8\u00a0% projdou jen čtyři projekty s výnosy od 9 do 12\u00a0%. Sledujte jejich vývoj po spuštění simulace nebo tažením v jednom z grafů.',
  'Quarterly data': 'Čtvrtletní údaje',
  Benchmark: 'Referenční sazba',
  Rate: 'Sazba',
  Capacity: 'Kapacita',
  Active: 'Aktivní',
  Closed: 'Ukončeno',
  'Starts to date': 'Dosud zahájeno',

  '/ Economic calculation': '/ Ekonomická kalkulace',
  'Economic calculation': 'Ekonomická kalkulace',
  'The Economic Calculation Problem': 'Problém ekonomické kalkulace',
  'Divide eight lots of steel between railways and bridges. What can each system learn from prices and local reports?':
    'Rozdělte osm dávek oceli mezi železnici a mosty. Co může každý systém zjistit z cen a místních hlášení?',
  'Rail boom': 'Růst železnice',
  'Capacity cut': 'Nižší kapacita',
  'Public benefit': 'Přínos pro okolí',
  'Rail’s first bid': 'První nabídka železnice',
  'Bridges start at $32. Each successive lot is worth $2 less to its buyer.':
    'Mosty začínají na 32\u00a0$. Každé další dávky si kupující cení o 2\u00a0$ méně.',
  'Public benefit per rail lot': 'Přínos pro okolí za dávku',
  'An assumed benefit to others, omitted from private bids.':
    'Předpokládaný přínos železnice pro okolí, který soukromé nabídky nezahrnují.',
  'Rail capacity': 'Kapacita železnice',
  'Bridges can use all the steel that rail cannot take.':
    'Na mosty lze použít všechnu ocel, kterou železnice nevyužije.',
  'Market prices': 'Tržní ceny',
  'Current bids': 'Aktuální nabídky',
  'Old bids': 'Staré nabídky',
  'Price the benefit': 'Započíst přínos',
  'Central planning': 'Centrální plán',
  'Local feedback': 'Místní hlášení',
  'Fixed quota': 'Pevná kvóta',
  'Full information': 'Úplné informace',
  'Project Cybersyn': 'Projekt Cybersyn',
  'Capacity alerts': 'Limity kapacity',
  'Bid feedback': 'Hlášení nabídek',
  'Full feedback': 'Úplná hlášení',
  Walmart: 'Walmart',
  'Outside quote': 'Vnější cena',
  'Frozen at $24': 'Pevně 24\u00a0$',
  'Market prices signal': 'Informace pro trh',
  'Central planning signal': 'Informace pro plánovací komisi',
  'Project Cybersyn signal': 'Informace pro projekt Cybersyn',
  'Walmart signal': 'Informace pro Walmart',
  'Who gets the steel?': 'Kdo získá ocel?',
  'Change the information each system receives using the menus below.':
    'V nabídkách níže zvolte, jaké informace každý systém dostává.',
  'System & signal': 'Systém a signál',
  Rail: 'Dráha',
  Bridges: 'Mosty',
  Value: 'Hodnota',
  Gap: 'Ztráta',
  Bids: 'Nabídky',
  'Feedback round': 'Kolo zpětné vazby',
  'Previous round': 'Předchozí kolo',
  'Next round': 'Další kolo',
  'Pause feedback': 'Pozastavit úpravy',
  'Play feedback': 'Spustit úpravy',
  Scenario: 'Scénář',
  'Same inventory, different demand': 'Stejná zásoba, jiná poptávka',
  'Try a separate test. You know there are eight lots and either crew can use all eight. You have to choose one split for two possible worlds. The bridge bid starts at $32 in both. There’s no extra public benefit.':
    'Zkuste další úlohu. K dispozici je osm dávek oceli a každý tým dokáže využít všech osm. Zvolte jediné rozdělení pro dva možné světy. V obou začíná nabídka na mosty na 32\u00a0$. Dodatečný přínos pro okolí je nulový.',
  'Steel lots to rail in both worlds': 'Počet dávek oceli pro železnici v obou světech',
  'Each bar shows the value forgone at that rail allocation. With the same report, a deterministic rule gives the same answer twice. This limit applies to a ministry and a company alike. A signal distinguishing the worlds breaks the premise.':
    'Sloupec ukazuje ztrátu hodnoty při daném přídělu pro železnici. Ze stejného hlášení odvodí deterministické pravidlo pokaždé stejný výsledek. To platí pro ministerstvo i podnik. Signál odlišující oba světy tento předpoklad ruší.',
  'Inspect the $8 bound': 'Ověřit mez 8\u00a0$',
  'Eight lots of steel. Two competing uses. Can local reports do the work of prices?':
    'Osm dávek oceli. Dvě možnosti využití. Mohou místní hlášení nahradit ceny?',
  'Follow the argument': 'Sledovat argument',
  'Academic critique': 'Odborná kritika',
  'What each system knows': 'Co který systém ví',
  'These rules are hypothetical. Chile’s Cybersyn and Walmart illustrate different uses of information. The steel experiment simplifies both.':
    'Pravidla jsou hypotetická. Chilský Cybersyn a Walmart ilustrují různá využití informací. Pokus s ocelí oba příklady zjednodušuje.',
  'Scoring, proof assumptions and limits': 'Hodnocení, předpoklady a meze důkazu',
  'Use a common dollar yardstick. If x lots go to rail, the other 8 − x go to bridges. Sum the first x rail bids and first 8 − x bridge bids. Add the public benefit once per rail lot. The gap is the best feasible value minus the value of the chosen split. Transfers and the common stock cost do not change this ranking.':
    'Vše hodnotíme v dolarech. Dostane-li železnice x dávek, na mosty připadne zbývajících 8 − x. Sečtěte prvních x nabídek za ocel na železnici a prvních 8 − x nabídek na mosty. Za každou dávku pro železnici jednou přičtěte přínos pro okolí. Ztrátu získáte odečtením hodnoty zvoleného rozdělení od nejvyšší dosažitelné hodnoty. Převody peněz ani společné náklady na zásobu oceli pořadí nezmění.',
  'Let t equal the first rail bid minus $16, divided by four. Let e equal the benefit per rail lot divided by four. Each additional lot used by either side earns $2 less than the last. With capacity c, the gain from moving one feasible lot to rail and the best rail quantity are':
    'Od první nabídky železnice odečtěte 16\u00a0$ a výsledek vydělte čtyřmi. Tím získáte t. Přínos pro okolí za jednu dávku pro železnici vydělte čtyřmi a dostanete e. U obou využití má každá další dávka o 2\u00a0$ nižší hodnotu než předchozí. Následující vzorce udávají přírůstek hodnoty při přesunu jedné dávky na železnici, pokud to dovolí kapacita c, a optimální počet dávek pro železnici.',
  'Positive gains stop at the unique peak. No dynamics for finding the market quote are assumed. The quoted price supports the split if indifferent buyers decline extra units. A feedback round permits one reassignment, with no delay or manipulation of the comparisons. Rounds count messages and revisions, with no assumption about elapsed time or the cost of price discovery.':
    'Hodnota roste až do jediného maxima. Model neurčuje, jak trh dospěje k dané ceně. Při uvedené ceně vznikne dané rozdělení, pokud kupující odmítnou další dávku v případě, že jim na jejím nákupu nezáleží. Každé kolo zpětné vazby dovoluje přesun jedné dávky. Porovnání přicházejí bez zpoždění a zkreslení. Počítáme výměny zpráv a úpravy plánu. Dobu trvání ani náklady na zjištění ceny model neurčuje.',
  'These examples take the bids, outside benefit, feasible projects and common evaluation rule as given. Their discovery and legitimacy are at issue in the calculation debate. The score need not measure welfare. A public benefit is a stipulated weight, and bids reflect ability to pay. The setup omits complementary inputs, entrepreneurship and changing expectations.':
    'Příklady vycházejí ze známých nabídek, přínosu pro okolí, proveditelných projektů a společného pravidla hodnocení. Právě o to, jak je zjistit a odůvodnit, se vede spor o ekonomickou kalkulaci. Výsledná hodnota nemusí měřit blahobyt. Váhu přínosu pro okolí volíme předem a nabídky odrážejí i schopnost platit. Model opomíjí vstupy, které se vzájemně doplňují, podnikatelské rozhodování i změny očekávání.',
  'Marginal gain': 'Mezní přínos',
  'Unique optimum': 'Jediné optimum',
  'Missing benefits': 'Opomenuté přínosy',
  'Local reports': 'Místní hlášení',
  'Can socialism solve the calculation problem?':
    'Může socialismus vyřešit problém ekonomické kalkulace?',
  'Lange, computational planning, shadow prices, worker councils and the Austrian response.':
    'Lange, počítačové plánování, stínové ceny, dělnické rady a odpověď rakouské školy.',
  'Each feedback round moves at most one lot. Other rules apply immediately.':
    'V každém kole zpětné vazby se přesune nejvýše jedna dávka. Ostatní pravidla se uplatní hned.',
  'Select a feedback rule above to play the revision process.':
    'Pro přehrání úprav zvolte výše pravidlo se zpětnou vazbou.',
  'Supporting price': 'Cena pro dané rozdělení',
  'The board keeps four lots for each side, rerouting the excess if capacity binds. It receives no news of changed priorities.':
    'Komise přiděluje každé straně čtyři dávky a při překročení kapacity přesouvá přebytek. O změnách priorit se nedozví.',
  Convergence: 'Konvergence',
  'Missing information': 'Chybějící údaje',
  Optimality: 'Optimalita',
  'Chile’s telex network': 'Chilská dálnopisná síť',
  'Internal allocation': 'Vnitřní rozdělení',
  'You found the smallest possible worst loss. Both worlds lose $8.':
    'Nejhorší možnou ztrátu už nelze snížit. V obou světech činí 8\u00a0$.',
  'Every feasible split': 'Všechna přípustná rozdělení',
  'The highlight marks the best split under the selected benefit.':
    'Zvýraznění označuje nejlepší rozdělení při zvoleném přínosu pro okolí.',

  '/ Road funding': '/ Financování silnice',
  'Road funding': 'Financování silnice',
  'Who pays for the road?': 'Kdo zaplatí silnici?',
  'Nine neighbors have decided whether to chip in. Will your $100 repair the road, stay in your pocket, or pay for a repair you would get anyway?':
    'Devět sousedů se už rozhodlo. Rozhodne vašich 100\u00a0$ o opravě silnice, zůstane vám v kapse, nebo zaplatíte za opravu, která by proběhla i bez vás?',
  Pivotal: 'Rozhodujete',
  'Free ride': 'Černý pasažér',
  Shortfall: 'Chybí peníze',
  'Neighbors pledging': 'Přispívající sousedé',
  'Each can commit $100.': 'Každý může přislíbit 100\u00a0$.',
  'Sponsor pledge': 'Příslib sponzora',
  'A fixed offer from a local business.': 'Pevná částka od místní firmy.',
  'Value to you': 'Hodnota pro vás',
  'What the repair is worth to your household.': 'Jakou hodnotu má oprava pro vaši domácnost.',
  You: 'Vy',
  'Our street': 'Naše ulice',
  Pledged: 'Přislíbili',
  Passed: 'Odmítli',
  'Your decision': 'Vaše volba',
  Pass: 'Nepřispět',
  'Pledge $100': 'Přislíbit 100\u00a0$',
  'When does paying help you?': 'Kdy se vám vyplatí přispět?',
  'Each bar shows how much you gain or lose by pledging instead of passing. Select a number of neighbors to try that case.':
    'Každý sloupec ukazuje, kolik příslibem získáte nebo ztratíte oproti odmítnutí. Zvolte počet sousedů a zkuste si daný případ.',
  'Net change from pledging, by neighbors who pledge':
    'Čistá změna po vašem příslibu podle počtu přispívajících sousedů',
  'Below the target': 'Pod cílem',
  'If your pledge still leaves a gap, everyone gets a refund. Even someone who values the repair highly can be indifferent about paying.':
    'Pokud ani s vaším příslibem není peněz dost, všem se vrátí. I člověku, který si opravy vysoce cení, pak může být jedno, zda přispěje.',
  'Refund rule': 'Vrácení peněz',
  'At the tipping point': 'Na hranici',
  'Your pledge makes the difference. You gain if the repair is worth more to you than the payment.':
    'Váš příslib rozhodne. Získáte, pokud má pro vás oprava vyšší hodnotu než platba.',
  'Pivotal pledge': 'Rozhodující příslib',
  'Already covered': 'Už je zaplaceno',
  'You can use the repaired road either way. Passing saves you the entire pledge. This is the free-rider incentive.':
    'Opravenou silnici můžete používat v obou případech. Odmítnutím ušetříte celý příspěvek. To vás motivuje být černým pasažérem.',
  'Free riding': 'Černé pasažérství',
  'Road repair outcomes': 'Výsledky financování opravy',
  Neighbors: 'Sousedé',
  'Pass net': 'Čistě bez příslibu',
  'Pledge net': 'Čistě s příslibem',
  Change: 'Změna',
  'Repair if you pledge': 'Oprava při příslibu',
  Yes: 'Ano',
  No: 'Ne',
  'Repair funded': 'Na opravu je dost',
  'No repair': 'Bez opravy',
  'Goal met': 'Cíl splněn',
  'Everyone gets a full refund. You pay nothing and the potholes remain.':
    'Všem se vrátí celá částka. Neplatíte nic a výmoly zůstanou.',
  'You can ride for free': 'Můžete jezdit zdarma',
  'One pledge falls short': 'Jeden příslib nestačí',
  'Your pledge decides it': 'Váš příslib rozhodne',
  'The repair is worth exactly what you would pay. You break even either way.':
    'Oprava má pro vás přesně hodnotu platby. V obou případech jste na nule.',
  'What if everyone decides at once?': 'Co když se všichni rozhodují současně?',
  'Now fix the value at $150 for every household and remove the sponsor. Choose a total number of pledges. Would anyone gain by changing their own decision while the other nine stay put?':
    'Teď každá domácnost oceňuje opravu na 150\u00a0$ a sponzor nepřispívá. Zvolte celkový počet příslibů. Polepší si někdo změnou vlastního rozhodnutí, pokud ostatních devět volbu nezmění?',
  'Total pledges from all ten households': 'Počet příslibů všech deseti domácností',
  'Total pledges': 'Počet příslibů',
  'Nash equilibria': 'Nashovy rovnováhy',
  'Strict equilibria': 'Ostré rovnováhy',
  'Nobody pledged': 'Nikdo nepřislíbil',
  'Everybody pledged': 'Všichni přislíbili',
  'Strict Nash equilibrium': 'Ostrá Nashova rovnováha',
  'Weak Nash equilibrium': 'Slabá Nashova rovnováha',
  'A household can gain by switching': 'Změnou volby si domácnost může polepšit',
  'Any one signer would lose $50 by pulling out. Either passer would lose $100 by joining. Any eight households can be the signers.':
    'Každý přispěvatel by odstoupením ztratil 50\u00a0$. Každý ze dvou ostatních by připojením přišel o 100\u00a0$. Přispět může libovolných osm domácností.',
  'One more pledge would still fall short. Nobody can gain by switching alone, even though all ten would benefit from a funded repair.':
    'Ani další příslib nestačí. Jednostrannou změnou si nikdo nepolepší, ačkoli by z hrazené opravy mělo prospěch všech deset domácností.',
  'One more pledge would fund the repair. A passer can gain $50 by joining.':
    'Další příslib by zajistil opravu. Kdo se teď přidá, může získat 50\u00a0$.',
  'The repair still happens if one signer pulls out. That household would save $100.':
    'I když jeden přispěvatel odstoupí, oprava proběhne. Jeho domácnost ušetří 100\u00a0$.',
  'One signer withdraws': 'Jeden příslib odpadne',
  'One passer joins': 'Jeden soused se přidá',
  'Ten households share a road. The repair costs $800. If pledges fall short, everyone gets their money back.':
    'Deset domácností užívá společnou silnici. Oprava stojí 800\u00a0$. Pokud přísliby nestačí, všem se peníze vrátí.',
  'Who builds roads?': 'Kdo staví silnice?',
  'The free-rider problem': 'Problém černého pasažéra',
  'Copy scenario': 'Kopírovat scénář',
  'Link copied': 'Odkaz zkopírován',
  'Copy the scenario link': 'Zkopírujte odkaz na scénář',
  'Contract terms and limits of the proof': 'Smluvní podmínky a meze důkazu',
  'Each household can pledge $100 or pass. A sponsor adds a fixed pledge. If total promises reach $800, the organizer collects every pledge in full. Any surplus stays in a maintenance reserve with no extra value in this exercise. Otherwise all pledges are refunded in full.':
    'Každá domácnost může přislíbit 100\u00a0$, nebo příspěvek odmítnout. Sponzor přislíbí pevnou částku. Dosáhne-li součet příslibů alespoň 800\u00a0$, vybere organizátor každý příspěvek v plné výši. Přebytek zůstává v rezervě na údržbu a v této úloze nepřináší žádný další užitek. Pokud se potřebná částka nesejde, vrátí se všem celý příspěvek.',
  'Your net benefit equals your dollar value for a completed repair minus your actual payment. You know everyone else’s pledges and can use the road for free. The model omits uncertainty, generosity, reputation, repeated dealings and the cost of enforcing a contract.':
    'Čistý přínos získáte tak, že od hodnoty dokončené opravy v dolarech pro vás odečtete skutečnou platbu. Znáte všechny ostatní přísliby a silnici můžete používat zdarma. Model ponechává stranou nejistotu, štědrost, pověst, opakované jednání a náklady na vymáhání smlouvy.',
  'A larger sponsor pledge can only help reach the target when household pledges stay fixed. It can also remove your reason to pay. These results leave open how many neighbors would actually contribute and how a community would organize or maintain its roads.':
    'Při nezměněných příslibech domácností může vyšší příslib sponzora dosažení cíle jen usnadnit. Může ale také odstranit váš důvod přispět. Z těchto výsledků neplyne, kolik sousedů by ve skutečnosti přispělo ani jak by obec zajišťovala správu a údržbu silnic.',
  'How do assurance contracts work?': 'Jak fungují smlouvy s podmíněnými příspěvky?',
  'Explore what a refund can change when neighbors share the benefits.':
    'Zjistěte, jak vrácení peněz mění rozhodování sousedů, kteří sdílejí přínos opravy.',

  'Lean proofs': 'Důkazy v Leanu',
  'Lean proof': 'Důkaz v Leanu',
  'Lean 4 proof': 'Důkaz v Leanu 4',
  'Lean 4 verified': 'Ověřeno v Leanu 4',
  'Lean 4': 'Lean 4',
  'With a Lean proof': 'S důkazem v Leanu',
  'View Lean proof': 'Zobrazit důkaz v Leanu',
  'Inspect the Lean proof': 'Prozkoumat důkaz v Leanu',
  'Inspect the Lean calculation': 'Prozkoumat výpočet v Leanu',
  'Inspect the proof': 'Prozkoumat důkaz',
  'Worked example': 'Řešený příklad',
  'Lean verifies the stated model. The example illustrates how to apply it.':
    'Lean ověřuje uvedený model. Příklad ukazuje, jak jej použít.',
  'Lean module': 'Modul Leanu',
  Theorem: 'Věta',
  'Verification details': 'Podrobnosti ověření',
  'Source SHA-256': 'SHA-256 zdrojového kódu',
  'Lean reports these standard foundations for each theorem in this model.':
    'U každé věty v modelu uvádí Lean tyto použité standardní axiomy.',
  'Copy file': 'Kopírovat soubor',
  'Download Lean file': 'Stáhnout soubor Leanu',
  Copied: 'Zkopírováno',
  'Press Ctrl/Cmd+C': 'Stiskněte Ctrl/Cmd+C',
  'What does verification mean?': 'Co znamená ověření?',
  'Lean checks each proof against its statement. The build rejects warnings, unfinished proofs and dependencies beyond Lean’s standard foundations. The charts use values computed in Lean. Browser rendering and written interpretations are separate from this check.':
    'Lean kontroluje, zda každý důkaz dokazuje příslušné tvrzení. Sestavení odmítne varování, nedokončené důkazy i závislosti mimo standardní základy Leanu. Grafy používají hodnoty vypočtené v Leanu. Ověření se nevztahuje na vykreslení v prohlížeči ani na slovní výklad.',
  'The historical claims, ethical premises and economic assumptions are open to debate. Select a theorem to see the definitions, hypotheses, proof, and audit details.':
    'Historická tvrzení, etické premisy a ekonomické předpoklady zůstávají předmětem diskuse. Výběrem věty si zobrazíte definice, předpoklady, důkaz a podrobnosti kontroly.',
  'How many tolls pay the bill?': 'Kolik placených průjezdů pokryje náklady?',
  'At a fixed positive toll, annual toll revenue covers cost precisely when paid crossings reach the cost divided by the toll, rounded up. This calculation leaves demand open.':
    'Při pevném kladném mýtném pokryje roční výnos náklady právě tehdy, když počet placených průjezdů dosáhne alespoň podílu nákladů a mýtného zaokrouhleného nahoru. Poptávka zůstává otevřená.',
  'Can one promise bind a stranger?': 'Může slib zavazovat cizího člověka?',
  'A counterexample with two people satisfies the rule that all signatories are bound while leaving a non-signatory free. A general restriction needs an additional premise, for example a statute.':
    'V protipříkladu se dvěma lidmi závazek platí pro všechny podepsané. Člověk, který nepodepsal, zůstává volný. Všeobecné omezení vyžaduje další předpoklad, například zákon.',
  'When does the cheaper design change?': 'Kdy se změní pořadí návrhů podle ceny?',
  'Design A uses two extra beams and saves two hours. If the beam price rises from below the hourly wage to above it, the cheaper design switches from A to B.':
    'Návrh A spotřebuje o dva nosníky více a ušetří dvě hodiny práce. Stoupne-li cena nosníku z úrovně pod hodinovou mzdou nad ni, levnějším návrhem se místo A stane B.',
  'Prices and local feedback': 'Ceny a místní zpětná vazba',
  'Incentives, funding and welfare': 'Pobídky, financování a blahobyt',
  'Incentives and identification': 'Pobídky a identifikace',
  'Money and capital': 'Peníze a kapitál',
  'Markets and labor': 'Trhy a práce',
  'Rights, authority and risk': 'Práva, pravomoci a riziko',
  'Open study': 'Otevřít studii',
  'Read the argument': 'Přečíst argument',
  'Explore critiques': 'Prozkoumat námitky',
  'How marginal bids support an allocation, and why identical physical reports can hide different opportunity costs.':
    'Jak mezní nabídky vedou k určitému rozdělení a proč mohou stejná hlášení o množství skrývat různé náklady obětované příležitosti.',
  'When a board converges on the best split, what a firm can infer from a quote, and when private bids omit a benefit.':
    'Kdy komise dospěje k nejlepšímu rozdělení, co firma zjistí z ceny a kdy soukromé nabídky opomíjejí přínos pro ostatní.',
  'Rate compression, commitments beyond sustainable funding, and the conditions for abandonment at rollover.':
    'Pokles sazeb, závazky nad rámec udržitelného financování a podmínky, za nichž projekty při obnově úvěrů končí.',
  'How a refund changes the risk of pledging, when one household can tip a repair into funding and when it can ride for free.':
    'Jak vrácení peněz mění riziko příslibu, kdy může jedna domácnost rozhodnout o opravě a kdy se může svézt zdarma.',
  'Compare incentives to undercut, test three funding promises and see why ordinal preferences cannot determine a sum of utilities.':
    'Porovnejte pobídky k podbízení cen, vyzkoušejte tři přísliby financování a zjistěte, proč z pořadí preferencí nelze odvodit součet užitků.',
  'What an observed outcome can identify, how an incentive can reward a hidden loss and when a voluntary project can cover its costs.':
    'Co lze vyčíst z pozorovaného výsledku, jak může pobídka odměňovat skrytou ztrátu a kdy dobrovolný projekt pokryje náklady.',
  'How a loan changes a balance sheet, what redemption requires and why the same technologies can change rank twice.':
    'Jak úvěr změní rozvahu, co je třeba k proplacení závazku a proč mohou stejné technologie dvakrát změnit pořadí.',
  'How market power, freight, information and bargaining change comparisons of feasible choices.':
    'Jak tržní síla, přepravné, informace a vyjednávání mění srovnání dostupných možností.',
  'Examples about remedies, vetoes, voting and enforcement. The choice of rights and duties is a separate argument.':
    'Příklady nápravy újmy, práva veta, hlasování a vymáhání. Volba práv a povinností vyžaduje vlastní zdůvodnění.',
  'Portraits and credits': 'Portréty a autorství',
  'The editorial illustrations were generated for Praxeum.':
    'Ilustrace byly vygenerovány pro Praxeum.',
  'Local translation and model licenses': 'Místní překlad a licence modelů',
  'Fonts and software licenses': 'Licence písem a softwaru',
  'Source and build changes': 'Změny zdrojového kódu a sestavení',
}

const price = (s: string) =>
  s
    .replace('$', '')
    .replace(/,(?=\d{3})/g, '\u00a0')
    .replace('.', ',') + '\u00a0$'
const split = (x: string, y: string) => 'Dráha ' + x + ' · mosty ' + y
const unit = (n: string) => (n === '1' ? 'jednotku' : +n >= 2 && +n <= 4 ? 'jednotky' : 'jednotek')
const goodsCases: Record<string, string> = { water: 'vodu', grain: 'obilí', firewood: 'dříví' }
const marketPhrases: Record<string, string> = {
  'Current rail and bridge bids': 'Aktuální nabídky pro železnici a mosty',
  'The old $32 starting bid for both uses': 'Původní nabídky 32\u00a0$ pro obě využití',
  'Rail bids including the public benefit': 'Nabídky železnice včetně přínosu pro okolí',
}
const networkPhrases: Record<string, string> = {
  'The network sees no further change in priorities.': 'Síť se o dalších změnách priorit nedozví.',
  'Now add local comparisons of bids alone.': 'Přidejme místní porovnání samotných nabídek.',
  'Now add local comparisons including the public benefit.':
    'Přidejme místní porovnání včetně přínosu pro okolí.',
}

// Called with a single normalized DOM string. Unrecognized prose falls through
// to the general translator. No labels or numbers are read back into model state.
export function modelTextCs(value: string): string | undefined {
  if (Object.hasOwn(modelCs, value)) return modelCs[value]
  let m: RegExpMatchArray | null
  if (value.startsWith('/ ') && Object.hasOwn(modelCs, value.slice(2)))
    return '/ ' + modelCs[value.slice(2)]
  if (
    (m = value.match(
      /^(\d+) theorems checked in Lean 4\. Each result depends on the assumptions in its model\.$/,
    ))
  )
    return (
      'Počet vět ověřených v Leanu 4 je ' +
      m[1] +
      '. Každý výsledek závisí na předpokladech svého modelu.'
    )
  if ((m = value.match(/^Standard foundations used by this theorem — (.+)$/)))
    return 'Standardní axiomy použité v této větě — ' + (m[1] === 'none' ? 'žádné' : m[1])
  if (value === '— none') return '— žádné'
  if (
    (m = value.match(
      /^(Lean \(version .+\))\. (Trust level 0\. No unfinished proofs or custom axioms\.|Checked at trust level 0 with warnings as errors\. No custom axioms or unfinished proofs\.)$/,
    ))
  )
    return (
      m[1] +
      '. Úroveň důvěry 0. ' +
      (m[2].startsWith('Checked') ? 'Varování se považují za chyby. ' : '') +
      'Bez vlastních axiomů a nedokončených důkazů.'
    )
  if (
    /^(?:Carl Menger|Eugen von Böhm-Bawerk|Ludwig von Mises|Friedrich August Hayek|Murray N\. Rothbard) · \d{4}$/.test(
      value,
    )
  )
    return value
  if (/^(?:PV|MU) = \$?[\d.]+$|^Q\d+$/.test(value)) return value
  if ((m = value.match(/^(Offer|Price) \$(\d+)$/))) return modelCs[m[1]] + ' ' + m[2] + '\u00a0$'
  if ((m = value.match(/^Total = (\d+)$/))) return 'Celkem = ' + m[1]
  if (
    (m = value.match(
      /^The household uses (water|grain|firewood) for its most urgent needs first\. Higher scores mean higher priority\.$/,
    ))
  )
    return (
      'Domácnost využívá ' +
      goodsCases[m[1]] +
      ' nejprve na nejnaléhavější potřeby. Vyšší číslo značí vyšší prioritu.'
    )
  if (
    (m = value.match(
      /^Unit (\d+) goes to (.+) \((\d+)\)\. The next unit goes to (.+) \((\d+)\)\.$/,
    )) &&
    Object.hasOwn(uses, m[2]) &&
    Object.hasOwn(uses, m[4])
  )
    return (
      'Jednotka č. ' +
      m[1] +
      ' slouží pro ' +
      uses[m[2]] +
      ' (' +
      m[3] +
      '). Další pro ' +
      uses[m[4]] +
      ' (' +
      m[5] +
      ').'
    )
  if (
    (m = value.match(
      /^At (\d+)% a year, its value today is (\$[\d.]+) for year (\d+) and (\$[\d.]+) for year (\d+)\.$/,
    ))
  )
    return (
      'Při roční sazbě ' +
      m[1] +
      '\u00a0% má dnes platba v roce ' +
      m[3] +
      ' hodnotu ' +
      price(m[2]) +
      ' a platba v roce ' +
      m[5] +
      ' hodnotu ' +
      price(m[4]) +
      '.'
    )
  if (
    (m = value.match(
      /^The buyer will pay up to \$(\d+)\. The seller will accept at least \$(\d+)\.$/,
    ))
  )
    return (
      'Kupující zaplatí nejvýše ' + m[1] + '\u00a0$. Prodejce přijme nejméně ' + m[2] + '\u00a0$.'
    )
  if (
    (m = value.match(
      /^At \$(\d+), the buyer’s margin is (−?\$\d+) and the seller’s is (−?\$\d+)\.$/,
    ))
  )
    return (
      'Při ceně ' +
      m[1] +
      '\u00a0$ vychází kupujícímu rozdíl ' +
      price(m[2]) +
      ' a prodejci ' +
      price(m[3]) +
      '.'
    )
  if (
    (m = value.match(
      /^Both workshops see \$(\d+)\. Only A knows its cutoff of \$(\d+), and only B knows its cutoff of \$(\d+)\.$/,
    ))
  )
    return (
      'Obě dílny vidí cenu ' +
      m[1] +
      '\u00a0$. Jen dílna A zná svou mez ' +
      m[2] +
      '\u00a0$ a jen dílna B svou mez ' +
      m[3] +
      '\u00a0$.'
    )
  if (
    (m = value.match(
      /^A demands (\d+) units and B demands (\d+)\. Together they use (\d+) units\.$/,
    ))
  )
    return (
      'Dílna A poptává ' +
      m[1] +
      ' ' +
      unit(m[1]) +
      ', dílna B ' +
      m[2] +
      '. Dohromady spotřebují ' +
      m[3] +
      ' ' +
      unit(m[3]) +
      '.'
    )
  if (
    (m = value.match(
      /^As the price rises from \$(\d+) to \$(\d+), total demand (?:stays at zero|falls from (\d+) to (\d+) units)\.$/,
    ))
  )
    return (
      'Při zdražení z ' +
      m[1] +
      '\u00a0$ na ' +
      m[2] +
      '\u00a0$ celková poptávka ' +
      (m[3] ? 'klesne z ' + m[3] + ' na ' + m[4] + ' ' + unit(m[4]) : 'zůstává nulová') +
      '.'
    )
  if ((m = value.match(/^At \$(\d+), buyers demand (\d+) units and sellers supply (\d+) units\.$/)))
    return (
      'Při ceně ' +
      m[1] +
      '\u00a0$ kupující poptávají ' +
      m[2] +
      ' ' +
      unit(m[2]) +
      ' a prodejci nabízejí ' +
      m[3] +
      ' ' +
      unit(m[3]) +
      '.'
    )
  if (
    (m = value.match(
      /^The \$(\d+) cap (lowers|leaves) the posted price (?:to|at) \$(\d+)\. Demand is (\d+) units and supply is (\d+)\.$/,
    ))
  )
    return (
      'Strop ' +
      m[1] +
      '\u00a0$ ' +
      (m[2] === 'lowers' ? 'sníží' : 'ponechá') +
      ' cenu na ' +
      m[3] +
      '\u00a0$. Kupující poptávají ' +
      m[4] +
      ' ' +
      unit(m[4]) +
      ' a prodejci nabízejí ' +
      m[5] +
      '.'
    )
  if (
    (m = value.match(
      /^Buyers want (\d+) more units than sellers offer\. Both sides contribute to the gap\.$/,
    ))
  )
    return (
      'Kupující chtějí o ' +
      m[1] +
      ' ' +
      unit(m[1]) +
      ' více, než prodejci nabízejí. K rozdílu přispívají obě strany.'
    )
  // Text inside data tables and the chart’s accessible description.
  if (
    /^(?:Diminishing Marginal Utility|Time Preference|Gains from Voluntary Exchange|Prices as Signals|Price Ceilings and Shortages) · /.test(
      value,
    ) ||
    /^(?:Quantity \(units\)|Waiting time \(years\)|Offer price \(\$\)|Input price \(\$\)|Market price \(\$\)) \d+\. /.test(
      value,
    )
  ) {
    return value.replace(
      /Diminishing Marginal Utility|Time Preference|Gains from Voluntary Exchange|Prices as Signals|Price Ceilings and Shortages|Quantity \(units\)|Waiting time \(years\)|Offer price \(\$\)|Input price \(\$\)|Market price \(\$\)|Annual premium|Buyer max\.|Seller min\.|A cutoff|B cutoff|Clearing price|Good|Water|Grain|Firewood|Marginal utility|Present value|Buyer|Seller|Total|Shop A|Shop B|Demand|Supply/g,
      (key) => modelCs[key],
    )
  }

  if (
    (m = value.match(
      /^Q(\d+) · (Starting point|Expansion|Peak funding|Rollover|Project viability)$/,
    ))
  )
    return 'Q' + m[1] + ' · ' + (m[2] === 'Peak funding' ? 'Vrchol' : modelCs[m[2]])
  if ((m = value.match(/^(\d+)% yield, (Backed by saving|Exposed|Abandoned|Not started)$/)))
    return 'Výnos ' + m[1] + '\u00a0%, ' + modelCs[m[2]].toLowerCase()
  if ((m = value.match(/^(Backed by saving|Exposed|Abandoned|Not started) \((\d+)\)$/)))
    return modelCs[m[1]] + ' (' + m[2] + ')'
  if (
    (m = value.match(
      /^Quarter (\d+)\. The loan rate is (\d+) percent\. (\d+) projects are active\. (\d+) have been abandoned\.$/,
    ))
  )
    return (
      'Čtvrtletí ' +
      m[1] +
      '. Úroková sazba je ' +
      m[2] +
      '\u00a0%. V běhu je projektů ' +
      m[3] +
      ', ukončeno ' +
      m[4] +
      '.'
    )
  if (value === 'All projects survive by Q12') return 'Do Q12 vydrží všechny projekty'
  if ((m = value.match(/^(\d+) projects? abandoned by Q12$/)))
    return 'Do Q12 skončí ' + projects(m[1])
  if (
    (m = value.match(
      /^At the peak, (\d+) projects? rel(?:ies|y) on temporary funding\. (?:Later saving covers (\d+)|No new saving arrives at rollover)\.$/,
    ))
  )
    return (
      'Na vrcholu ' +
      forms(m[1], 'závisí', 'závisejí', 'závisí') +
      ' na dočasných zdrojích ' +
      projects(m[1]) +
      '. ' +
      (m[2]
        ? 'Pozdější úspory pokryjí ' + projects(m[2]) + '.'
        : 'Při obnově úvěrů nepřibydou žádné úspory.')
    )
  if (
    (m = value.match(
      /^The benchmark is (\d+)%\. The bank quotes (\d+)%\. (Firms assume cheap loans will last and commit labor and equipment to long projects\.|Both rates coincide\. Temporary credit creates no extra opening here\.)$/,
    ))
  )
    return (
      'Sazba podle úspor je ' +
      m[1] +
      '\u00a0%. Banka nabízí ' +
      m[2] +
      '\u00a0%. ' +
      (m[3].startsWith('Firms')
        ? 'Firmy očekávají trvale levné úvěry a vážou práci i zařízení v dlouhodobých projektech.'
        : 'Obě sazby se rovnají. Dočasný úvěr tu žádný další projekt neumožní.')
    )
  if (
    (m = value.match(
      /^(\d+) projects? qualify\. (?:Yields above (\d+)% through (\d+)% depend on cheap credit\. Equal lending backed by saving would support all (\d+)|All can be supported by voluntary saving\. A low rate alone does not establish a mistake)\.$/,
    ))
  )
    return (
      'Kritérium ' +
      forms(m[1], 'splňuje', 'splňují', 'splňuje') +
      ' ' +
      projects(m[1]) +
      '. ' +
      (m[2]
        ? 'Na levném úvěru závisí výnosy nad ' +
          m[2] +
          '\u00a0% až do ' +
          m[3] +
          '\u00a0% včetně. Stejný objem úvěrů krytých úsporami by stačil na všech ' +
          m[4] +
          ' projektů.'
        : 'Úspory stačí na všechny. Nízká sazba sama o sobě nedokazuje chybu.')
    )
  if (
    (m = value.match(
      /^At Q12 the rate is (\d+)%\. (?:(\d+) projects? fails? to qualify as credit expires\. The unfinished projects represent malinvestment|No commitment is lost\. Remaining funding covers every project already started)\.$/,
    ))
  )
    return (
      'V Q12 je sazba ' +
      m[1] +
      '\u00a0%. ' +
      (m[2]
        ? 'Po skončení úvěru už ' +
          forms(m[2], 'neprojde', 'neprojdou', 'neprojde') +
          ' ' +
          projects(m[2]) +
          '. Nedokončené projekty představují chybné investice.'
        : 'Všechny zahájené projekty mají dál dostatek prostředků.')
    )
  if (
    (m = value.match(
      /^(\d+) projects? (?:is|are) active\. (?:The (project|\d+) in gold needs? continued cheap finance or more saving to survive\.|Current saving can support all active projects\.)(?: So far (\d+) projects? (?:has|have) lost funding\.)?$/,
    ))
  )
    return (
      'V běhu ' +
      (+m[1] >= 2 && +m[1] <= 4 ? 'jsou ' : 'je ') +
      projects(m[1]) +
      '. ' +
      (m[2]
        ? (m[2] === 'project'
            ? 'Zlatě označený projekt potřebuje'
            : 'Zlatě označené projekty potřebují') + ' další levné úvěry nebo více úspor.'
        : 'Současné úspory pokryjí všechny aktivní projekty.') +
      (m[3]
        ? ' O financování dosud ' +
          forms(m[3], 'přišel', 'přišly', 'přišlo') +
          ' ' +
          projects(m[3]) +
          '.'
        : '')
    )
  if ((m = value.match(/^Temporary credit (\d+) · Voluntary saving (\d+) · Later saving (\d+)$/)))
    return 'Dočasný úvěr ' + m[1] + ' · Dobrovolné úspory ' + m[2] + ' · Pozdější úspory ' + m[3]

  if (
    (m = value.match(
      /^(Best split · )?(\d+) rail · (\d+) bridges?(?:(?:, gap \$(\d+))|(?: · \$(\d+) gap))?$/,
    ))
  )
    return (
      (m[1] ? 'Nejlépe · ' : '') +
      split(m[2], m[3]) +
      (m[4] || m[5] ? ' · ztráta ' + (m[4] || m[5]) + '\u00a0$' : '')
    )
  if ((m = value.match(/^· \$(\d+) per lot$/))) return '· ' + m[1] + '\u00a0$ za dávku'
  if ((m = value.match(/^Feedback · (\d+) \/ 4$/))) return 'Kolo · ' + m[1] + ' / 4'
  if ((m = value.match(/^Rail starts at \$(\d+)$/))) return 'Dráha začíná na ' + m[1] + '\u00a0$'
  if ((m = value.match(/^Loss by number of rail lots at a first bid of \$(\d+)$/)))
    return 'Ztráta podle počtu dávek pro železnici při první nabídce ' + m[1] + '\u00a0$'
  if ((m = value.match(/^\$(\d+) gap$/))) return 'Ztráta ' + m[1] + '\u00a0$'
  if ((m = value.match(/^· Best at (\d+) rail lots$/))) return '· Optimum pro dráhu ' + m[1]
  if (
    (m = value.match(
      /^The larger loss is \$(\d+)\. Try to get both gaps below \$8 by picking another bar\.$/,
    ))
  )
    return (
      'Větší ztráta je ' +
      m[1] +
      '\u00a0$. Zkuste jiný sloupec, aby obě ztráty klesly pod 8\u00a0$.'
    )
  if ((m = value.match(/^First rail bid \$(\d+) · Benefit \$(\d+) · Rail capacity (\d+)$/)))
    return (
      'První nabídka dráhy ' +
      m[1] +
      '\u00a0$ · Přínos ' +
      m[2] +
      '\u00a0$ · Kapacita dráhy ' +
      m[3]
    )
  if (
    (m = value.match(
      /^Value totals bids plus any public benefit\. The gap measures the loss against the best feasible split of \$(\d+)\.$/,
    ))
  )
    return (
      'K součtu nabídek přičteme případný přínos pro okolí. Ztrátu měříme vůči nejlepšímu proveditelnému rozdělení v hodnotě ' +
      m[1] +
      '\u00a0$.'
    )
  if (
    (m = value.match(
      /^(Current rail and bridge bids|The old \$32 starting bid for both uses|Rail bids including the public benefit) support a quote of \$(\d+) per lot\. Rail gets (\d+)\. (?:The chosen bids leave \$(\d+) of possible value unrealized|The split maximizes the selected score)\.$/,
    ))
  )
    return (
      marketPhrases[m[1]] +
      ' odpovídají ceně ' +
      m[2] +
      '\u00a0$ za dávku. Počet dávek pro železnici je ' +
      m[3] +
      '. ' +
      (m[4]
        ? 'Při těchto nabídkách zůstává nevyužita hodnota ' + m[4] + '\u00a0$.'
        : 'Rozdělení je podle zvoleného kritéria nejlepší.')
    )
  if (
    (m = value.match(
      /^Starting from (\d+) rail lots, the board asks whether one reassignment improves the full score\. After (\d+) rounds it assigns (\d+) to rail\. Accurate answers suffice in four rounds\.$/,
    ))
  )
    return (
      'Komise začíná s přídělem ' +
      m[1] +
      ' pro dráhu a zjišťuje, zda přesun jedné dávky zvýší celkovou hodnotu. Počet kol je ' +
      m[2] +
      ', příděl pro dráhu ' +
      m[3] +
      '. Při přesných odpovědích stačí čtyři kola.'
    )
  if (
    (m = value.match(
      /^The board knows every bid, benefit and constraint\. Enumerating all (\d+) feasible splits gives the maximum directly\. Who supplies these inputs remains open\.$/,
    ))
  )
    return (
      'Komise zná všechny nabídky, přínosy i omezení. Maximum určí porovnáním všech přípustných rozdělení, kterých je ' +
      m[1] +
      '. Zbývá otázka, kdo jí tyto údaje poskytne.'
    )
  if (
    (m = value.match(
      /^A capacity alert diverts (\d+) of the original four rail lots\. (.+) Rail ends up with (\d+)\. The added channels are hypothetical\.$/,
    )) &&
    Object.hasOwn(networkPhrases, m[2])
  )
    return (
      (m[1] === '0'
        ? 'Kapacita dovoluje využít všechny čtyři dávky pro železnici.'
        : 'Kapacitní limit sníží původní příděl pro železnici ze čtyř dávek na ' +
          (4 - Number(m[1])) +
          '.') +
      ' ' +
      networkPhrases[m[2]] +
      ' Konečný příděl pro železnici je ' +
      m[3] +
      '. Dodatečné informační kanály jsou hypotetické.'
    )
  if (
    (m = value.match(
      /^A head office sees bridge returns and (?:a fixed \$24 transfer price|the market row’s \$(\d+) quote)\. It reserves bridge lots worth more than that, sends (\d+) to rail and redirects overflow\. (?:The old price reproduces the quota|Try freezing the outside price)\.$/,
    ))
  )
    return (
      'Centrála zná výnosy z mostů a ' +
      (m[1] ? 'tržní cenu ' + m[1] + '\u00a0$' : 'pevnou vnitropodnikovou cenu 24\u00a0$') +
      '. Pro mosty vyhradí dávky s vyšší hodnotou. Železnici přidělí ' +
      m[2] +
      ' a přebytek přesune. ' +
      (m[1]
        ? 'Zkuste zafixovat vnější cenu.'
        : 'Původní cena vede ke stejnému výsledku jako kvóta.')
    )

  if ((m = value.match(/^(\d+) of 9$/))) return m[1] + ' z 9'
  if ((m = value.match(/^(\d+) neighbors?, ([+−]?\$[\d,]+) change$/)))
    return 'Počet sousedů ' + m[1] + ', změna ' + price(m[2])
  if (
    (m = value.match(
      /^(\d+) neighbors pledged\. You (pledged|passed)\. (Road repaired|Potholes remain)\.$/,
    ))
  )
    return (
      'Počet příslibů od sousedů je ' +
      m[1] +
      '. ' +
      (m[2] === 'pledged' ? 'Přidáváte se. ' : 'Nepřidáváte se. ') +
      (m[3] === 'Road repaired' ? 'Silnice opravena.' : 'Výmoly zůstávají.')
    )
  if ((m = value.match(/^(\$[\d,]+) pledged · (\$[\d,]+) goal$/)))
    return 'Přislíbeno ' + price(m[1]) + ' · cíl ' + price(m[2])
  if ((m = value.match(/^(\$[\d,]+) short$/))) return 'Chybí ' + price(m[1])
  if ((m = value.match(/^(\$[\d,]+) in reserve$/))) return 'Rezerva ' + price(m[1])
  if ((m = value.match(/^([+−]?\$[\d,]+) net$/))) return 'Čistě ' + price(m[1])
  if ((m = value.match(/^You pay (\$\d+) and get a repair worth (\$\d+) to you\.$/)))
    return 'Platíte ' + price(m[1]) + '. Oprava má pro vás hodnotu ' + price(m[2]) + '.'
  if (
    (m = value.match(
      /^Others cover the bill\. Passing saves you (\$\d+) without changing the repair\.$/,
    ))
  )
    return (
      'Ostatní pokryjí náklady. Odmítnutím ušetříte ' + price(m[1]) + ' a oprava proběhne stejně.'
    )
  if (
    (m = value.match(
      /^Even with your pledge, the fund is (\$\d+) short\. Either choice leaves you with \$0 net\.$/,
    ))
  )
    return 'I s vaším příslibem chybí ' + price(m[1]) + '. V obou případech jste na nule.'
  if (
    (m = value.match(
      /^Pledging gets the road fixed\. You (gain|lose) (\$\d+) compared with passing\.$/,
    ))
  )
    return (
      'Díky příslibu se silnice opraví. Oproti odmítnutí ' +
      (m[1] === 'gain' ? 'získáte ' : 'ztratíte ') +
      price(m[2]) +
      '.'
    )
  if ((m = value.match(/^Sponsor (\$\d+) · Value to you (\$\d+)$/)))
    return 'Sponzor ' + price(m[1]) + ' · Hodnota pro vás ' + price(m[2])
  return undefined
}

function forms(n: string, one: string, few: string, many: string) {
  return n === '1' ? one : +n >= 2 && +n <= 4 ? few : many
}

function projects(n: string) {
  return n + ' ' + forms(n, 'projekt', 'projekty', 'projektů')
}
