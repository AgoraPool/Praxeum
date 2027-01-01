// Passages are paired in English and Czech. A work ID connects the study
// to the bilingual catalog. Only new catalog entries need note IDs here.
type Passage = [string, string]
export type FullText = {
  id: string
  title: string
  author: string
  journal: string
  year: string
  doi: string
  url: string
  format: 'text' | 'pdf'
  version: 'published' | 'accepted'
  lang: 'en' | 'cs' | 'fr' | 'ru'
  fit: 'direct' | 'partial' | 'analogy'
  heading: Passage
  gap: Passage
  locator: Passage
  finding: Passage
  limit: Passage
  verdict: Passage
  work?: string
  notes?: string[]
}

export const studies: FullText[] = [
  {
    id: 'marx-value',
    title:
      'Generating Skilled Self-Employment in Developing Countries: Experimental Evidence from Uganda',
    author: 'Christopher Blattman, Nathan Fiala and Sebastian Martinez',
    year: '2014',
    journal: 'The Quarterly Journal of Economics 129, 697–752',
    doi: '10.1093/qje/qjt057',
    url: 'https://chrisblattman.com/documents/research/2014.GeneratingSkilledEmployment.QJE.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'The four-year and nine-year estimates follow the same Ugandan program. The later study tests whether the recipients kept their lead as other applicants caught up. Both estimates could hold even if some new customers came at the expense of nearby artisans.',
      'Odhady po čtyřech a devíti letech sledují tentýž ugandský program. Pozdější studie zkoumá, zda si příjemci udrželi náskok, když je ostatní žadatelé doháněli. Oba výsledky by platily i tehdy, kdyby část nových zákazníků přešla od okolních řemeslníků.',
    ],
    heading: [
      'Could everyone in one town open a shop?',
      'Mohli by si všichni v jednom městě otevřít dílnu?',
    ],
    locator: [
      'Pages 708–709, Figure II, Table III and section VI.D',
      'Strany 708–709, obrázek II, tabulka III a oddíl VI.D',
    ],
    finding: [
      'The lottery assigned 265 groups to grants and 270 to the comparison group. After four years the estimated gain from assignment was 18,186 Ugandan shillings a month in cash earnings after expenses, measured in 2008 prices. The comparison group earned about 47,800. Now look at the map. The groups were spread over 454 communities and comparison villages were typically far from funded villages.',
      'Losování přidělilo 265 skupinám dotaci a 270 zařadilo ke srovnání. Po čtyřech letech činil odhadovaný přírůstek měsíčního peněžního výdělku po odečtení výdajů díky zařazení do programu 18 186 ugandských šilinků v cenách roku 2008. Srovnávací skupina vydělávala asi 47 800 šilinků. Podívejme se na mapu. Skupiny pocházely ze 454 obcí a srovnávací vesnice byly zpravidla daleko od příjemců.',
    ],
    limit: [
      'Distance helps keep a new tailor from taking orders away from a control tailor. It also makes that comparison a poor test of what happens to other shops down the street. Cash earnings omit production for use at home.',
      'Vzdálenost snižuje riziko, že nový krejčí přebere zakázky krejčímu v kontrolní skupině. Právě proto srovnání špatně zachycuje dopad na ostatní dílny ve stejné ulici. Peněžní výdělky navíc nezahrnují výrobu pro vlastní domácnost.',
    ],
    verdict: [
      'The Marxist objection about an entire class leaving wage work survives this trial. The trial does weaken the claim that access to tools makes little difference to an individual. Vary the share of applicants funded in each town and follow incumbent profits and wages as well as entrants’ sales.',
      'Marxistická námitka týkající se odchodu celé třídy z námezdní práce tuto zkoušku přečkala. Pokus však oslabuje názor, že přístup k nástrojům jednotlivci příliš nepomůže. Měňme podíl podpořených žadatelů v jednotlivých městech a sledujme kromě tržeb nováčků také zisky zavedených dílen a mzdy.',
    ],
    lang: 'en',
    work: 'allocation-uganda',
  },
  {
    id: 'china-poverty',
    title:
      'Efficiency of Chinese Township and Village Enterprises in the 1990s Based on Micro Data for Wuxi City, 1991–97',
    author: 'Maho Shiraishi and Go Yano',
    year: '2004',
    journal: 'The Developing Economies 42 (3), 421–452',
    doi: '10.1111/j.1746-1049.2004.tb00946.x',
    url: 'https://www.ide.go.jp/library/English/Publish/Periodicals/De/pdf/04_03_05.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Yano and Shiraishi measure how effectively Wuxi workshops used inputs. Chang and colleagues follow returns to owners as contracts and control changed. Neither comparison tells us whether an otherwise identical workshop would have obtained a loan without village backing, or whether the guarantors came out ahead.',
      'Go Yano a Maho Shiraishi měří, jak efektivně dílny ve Wu-si využívaly vstupy. Chang a jeho kolegové sledují výnosy vlastníků při změnách smluv a rozhodovacích pravomocí. Ani jedno srovnání neříká, zda by jinak totožná dílna dostala úvěr bez záruky obce a zda na záruce obec vydělala.',
    ],
    heading: [
      'Was the workshop short of ownership rights or cash for materials?',
      'Chyběla dílně jasná vlastnická práva, nebo peníze na materiál?',
    ],
    locator: [
      'Pages 447–449, table V, specifications (c) for 1996 and 1997 and the conclusion.',
      'Strany 447–449, tabulka V, specifikace (c) pro roky 1996 a 1997 a závěr.',
    ],
    finding: [
      'In a separate paper on the same city and overlapping period, Shiraishi and Yano ask which collective enterprises fell furthest behind. They estimate output given inputs, then relate the unexplained difference to working capital. With 127 observations in 1996 and 104 in 1997, firms with more working capital relative to fixed capital performed better in both years, even after allowing for industry and working capital per employee. A workshop can own a lathe and lack money to buy the metal.',
      'V samostatné studii téhož města za částečně shodné období zkoumají Maho Shiraishi a Go Yano, které kolektivní podniky zaostávaly nejvíc. Odhadují výrobu při daných vstupech a zjišťují, jak nevysvětlený rozdíl souvisí s provozním kapitálem. Ve 127 pozorováních z roku 1996 i ve 104 z roku 1997 si lépe vedly podniky s větším provozním kapitálem v poměru k fixnímu. Vztah přetrval i po zohlednění odvětví a provozního kapitálu na zaměstnance. Dílna může vlastnit soustruh a nemít na kov.',
    ],
    limit: [
      'Lenders may supply more funds to workshops already doing well. Unmeasured demand can raise both cash balances and output. Reusing the Wuxi setting adds a financial mechanism but gives little independent evidence about other regions.',
      'Věřitelé mohou půjčovat víc dílnám, kterým se už daří. Nezachycená poptávka může zvýšit zásobu peněz i výrobu. Další rozbor Wu-si doplňuje finanční mechanismus, ale přináší málo nezávislých důkazů o jiných regionech.',
    ],
    verdict: [
      'A collective guarantee could unlock productive work that a new private owner could not finance. It could also divert scarce credit from an equally promising outsider. Compare guaranteed and independent borrowers around a change in bank access. Count defaults paid from village revenue alongside the extra wages before crediting the guarantee with reducing poverty.',
      'Společná záruka mohla umožnit produktivní práci, kterou by nový soukromý vlastník nezaplatil. Mohla také odvést vzácný úvěr od stejně nadějného zájemce bez vazeb na obec. Při změně dostupnosti bankovních úvěrů srovnejme dlužníky s obecní zárukou i bez ní. Než záruce připíšeme snížení chudoby, započítejme vedle dodatečných mezd i nesplacené úvěry uhrazené z obecních příjmů.',
    ],
    lang: 'en',
    work: 'regimes-wuxi',
  },
  {
    id: 'cybersyn',
    title: 'Direct Democracy and Local Public Goods: Evidence from a Field Experiment in Indonesia',
    author: 'Benjamin A. Olken',
    year: '2010',
    journal: 'American Political Science Review 104 (2), 243–267',
    doi: '10.1017/S0003055410000079',
    url: 'https://www.povertyactionlab.org/sites/default/files/research-paper/42%20-%20Direct%20Democracy%20MIT%20Openspace.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Gonçalves relates Brazilian budgeting reforms to spending and infant deaths. Olken changes the voting rule by lottery in Indonesia. These settings separate a possible health payoff from the effect of participation itself. Neither study of local decisions measures the alternatives displaced by a Chilean industrial plan.',
      'Gonçalvesová spojuje brazilské rozpočtové reformy s výdaji a úmrtími kojenců. Olken v Indonésii určuje pravidla hlasování losem. Jde o dvě různé otázky, možný zdravotní přínos a účinek samotné účasti. Ani jedna studie místního rozhodování neměří hodnotu možností, které vytlačil chilský průmyslový plán.',
    ],
    heading: [
      'Would people help build what they voted for?',
      'Pomohli by lidé vybudovat to, pro co hlasovali?',
    ],
    locator: [
      'Tables 7–8, pp. 259–260, pooled column and note 21 on the timing of the survey.',
      'Tabulky 7–8, s. 259–260, souhrnný sloupec a poznámka 21 k načasování průzkumu.',
    ],
    finding: [
      'Olken randomly assigned 49 Indonesian villages to choose proposals through meetings or direct votes. Pooling responses about general proposals and proposals selected by women, direct voting raised the proportion saying they would contribute something by an estimated 16.8 percentage points. For labor alone the increase was 15.5 points. The estimate for money was negative and statistically uncertain. A resident without spare cash could offer time and might be more willing to do so after voting.',
      'Olken v 49 indonéských vesnicích losem určil, zda se návrhy vyberou na schůzi, nebo přímým hlasováním. V souhrnu odpovědí na otázky o obecných návrzích i návrzích žen zvyšovalo přímé hlasování podíl lidí ochotných něčím přispět odhadem o 16,8 procentního bodu. U práce činil nárůst 15,5 bodu. U peněz byl odhad záporný a statisticky nejistý. Obyvatel bez volných peněz mohl nabídnout čas a po hlasování k tomu mohl být ochotnější.',
    ],
    limit: [
      'The survey recorded intentions before construction. An intervillage council determined actual funding. Comparing labor supplied only for winning proposals could select unusually popular or practical projects and undo the advantage of random assignment.',
      'Průzkum měřil úmysly před zahájením stavby. O skutečném financování rozhodovala společná rada vesnic. Kdybychom porovnali odvedenou práci jen u úspěšných návrhů, mohli bychom vybrat mimořádně oblíbené či proveditelné projekty a ztratit výhodu náhodného přiřazení.',
    ],
    verdict: [
      'Democratic choice might mobilize resources a cash budget overlooks. That strengthens the case for letting residents shape a project even when the network already knows which pump failed. Price the time people actually give up, follow maintenance through a second year and compare service to households outside the winning coalition before declaring a gain in allocation.',
      'Demokratická volba může zapojit zdroje, které peněžní rozpočet přehlíží. To posiluje důvod přizvat obyvatele k rozhodování i tehdy, když síť už ví, které čerpadlo selhalo. Než usoudíme, že se zdroje využily lépe, oceňme skutečně obětovaný čas, sledujme údržbu i ve druhém roce a porovnejme služby domácnostem mimo vítěznou koalici.',
    ],
    lang: 'en',
    work: 'allocation-villages',
  },
  {
    id: 'walmart',
    title: 'Capital and Labor Reallocation within Firms',
    author: 'Xavier Giroud and Holger M. Mueller',
    year: '2015',
    journal: 'The Journal of Finance 70, 1767–1804',
    doi: '10.1111/jofi.12254',
    url: 'https://www.columbia.edu/~xg2285/CL.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'The flight study tracks investment shifts and total productivity. The study of managers’ ties to executives shows that influence can help or hurt depending on governance. Their combination leaves a question about the same decision. Did personal access merely divert investment toward a favored plant?',
      'Studie leteckých spojení sleduje přesuny investic a celkovou produktivitu. Studie vazeb na vedení ukazuje, že vliv může podle způsobu správy prospět i škodit. Při spojení obou zůstává otázka ke konkrétnímu rozhodnutí. Přesměroval osobní přístup investice pouze do protežovaného závodu?',
    ],
    heading: [
      'Did the whole firm gain when one plant won?',
      'Získala s jedním závodem i celá firma?',
    ],
    locator: [
      'Giroud and Mueller, Tables III and XI, especially pp. 1798–1799',
      'Giroud a Mueller, tabulky III a XI, zejména s. 1798–1799',
    ],
    finding: [
      'A new airline route shortened the journey from head office to a plant. Across 33,695 firm-year observations from 1977 to 2005, the authors estimated an increase in firm productivity under two different ways of identifying financing constraints. Even in constrained firms, the estimated effect on the firm’s return on capital was positive under both classifications. At the plants losing resources, the estimated productivity decline was small and statistically uncertain.',
      'Nová letecká linka zkrátila cestu z ústředí do závodu. Na základě 33 695 ročních pozorování firem z let 1977 až 2005 odhadli autoři růst podnikové produktivity při dvou různých způsobech určení finančních omezení. I u firem s omezeným přístupem k financování byl v obou tříděních odhad dopadu na výnosnost kapitálu kladný. V závodech, které o zdroje přišly, byl odhadovaný pokles produktivity malý a statisticky nejistý.',
    ],
    limit: [
      'Better supervision and stronger lobbying can occur together. The aggregate gain weakens an explanation based entirely on favoritism. It does not show that the plant received the best possible budget or that the forgone projects had zero value.',
      'Lepší dohled a silnější prosazování vlastních zájmů mohou nastat současně. Celkový přínos oslabuje výklad založený výhradně na protekci. Nedokládá optimální rozpočet závodu ani nulovou hodnotu odmítnutých projektů.',
    ],
    verdict: [
      'The socialist has evidence that direction inside a firm can improve on leaving resources in place. The Austrian can ask which outside bid would have beaten the internal choice. These manufacturing firms faced external markets. To test the claim about Walmart itself we would need its rejected proposals and supplier offers.',
      'Socialista má doklad, že vnitropodnikové řízení může přinést více než ponechání zdrojů na místě. Ekonom rakouské školy se může ptát, která vnější nabídka by vnitřní volbu překonala. Tyto výrobní firmy působily na vnějších trzích. Pro ověření tvrzení přímo o Walmartu bychom potřebovali jeho zamítnuté návrhy a nabídky dodavatelů.',
    ],
    lang: 'en',
    work: 'allocation-capital',
  },
  {
    id: 'merchant-law',
    title: 'An Empirical Study of Employment Arbitration: Case Outcomes and Processes',
    author: 'Alexander J. S. Colvin',
    year: '2011',
    journal: 'Journal of Empirical Legal Studies 8 (1), 1–23',
    doi: '10.1111/j.1740-1461.2010.01200.x',
    url: 'https://ecommons.cornell.edu/server/api/core/bitstreams/b76cc3a0-0f00-447c-b157-157f603dfe3d/content',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    gap: [
      'One study simulates removing party choice in securities disputes. The other studies a change in panel size. Neither comparison directly measures whether a worker fares worse against the same employer appearing again before a familiar arbitrator.',
      'Jedna studie simuluje odebrání možnosti stran vybírat rozhodce ve sporech o cenné papíry. Druhá zkoumá změnu velikosti senátu. Ani jedno srovnání přímo neměří, zda má pracovník horší výsledek, když se zaměstnavatel znovu setká se známým rozhodcem.',
    ],
    heading: ['Does the same pairing matter?', 'Záleží na opakovaném setkání téže dvojice?'],
    locator: [
      'Cornell author manuscript marked forthcoming, Table 4, p. 38, and Table 7',
      'Autorský rukopis přijatý k vydání v archivu Cornellovy univerzity, tabulka 4 na s. 38 a tabulka 7',
    ],
    finding: [
      'Colvin restricts the comparison to employers appearing repeatedly in American Arbitration Association employment cases in 2003–07. Workers won 12.0% of 216 decisions involving an employer and arbitrator who appeared together repeatedly, against 18.6% of 628 others. That definition includes the first encounter in a recurring pair. Count only later encounters as repeats and the comparison becomes 11.4% against 17.9%, with weaker statistical support.',
      'Colvin omezuje srovnání na zaměstnavatele s opakovanou účastí v pracovních sporech u Americké arbitrážní asociace v letech 2003–2007. Pracovníci vyhráli 12,0 % z 216 rozhodnutí u opakovaných dvojic zaměstnavatele a rozhodce oproti 18,6 % z 628 ostatních. Tato definice zahrnuje i první setkání dvojice. Započteme-li jako opakování až další setkání, vychází 11,4 % proti 17,9 % se slabší statistickou oporou.',
    ],
    limit: [
      'Cases that settle never enter that win rate. Employers may select sympathetic arbitrators, but case strength and which disputes reach a decision may also differ. These were employer-designed procedures. Two merchants choosing a tribunal together may have more balanced alternatives.',
      'Spory skončené dohodou do podílu výher nevstupují. Zaměstnavatelé mohou vybírat vstřícné rozhodce, ale lišit se může také důvodnost nároků a výběr sporů, které dospějí k rozhodnutí. Postup určovali zaměstnavatelé. Dva obchodníci společně volící rozhodčí soud mohou mít vyrovnanější možnosti.',
    ],
    verdict: [
      'A socialist critic can now point to a disparity even among experienced employers. A defender of private arbitration needs a remedy that reaches the first-time claimant. Compare random rotation with mutual strikes, publishing the original lists and tracking settlements. A choice between providers helps only if the worker can exercise it.',
      'Socialistický kritik nyní může poukázat na rozdíl i mezi zkušenými zaměstnavateli. Obhájce soukromé arbitráže potřebuje řešení dostupné člověku při jeho prvním sporu. Srovnejme náhodné střídání se vzájemným vyškrtáváním jmen, zveřejněme původní seznamy a sledujme dohody. Výběr mezi poskytovateli pomůže jen tehdy, může-li jej pracovník využít.',
    ],
    lang: 'en',
    work: 'text-merchant-law',
    notes: ['courts', 'arbitration-blacklist', 'rich-clients'],
  },
  {
    id: 'ujamaa-villages',
    title: 'Tribe or Nation? Nation Building and Public Goods in Kenya versus Tanzania',
    author: 'Edward Miguel',
    year: '2004',
    journal: 'World Politics 56 (3), 327–362',
    doi: '10.1017/s0043887100004330',
    url: 'https://emiguel.econ.berkeley.edu/wordpress/wp-content/uploads/2021/03/Paper__Tribe_or_Nation_-_Nation_Building_and_Public_Goods_in_Kenya_versus_Tanzania.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Miguel compares ethnic diversity and school finance in a Kenyan and a Tanzanian district. Paresso documents unequal access to land restitution in another Tanzanian community. Neither comparison separates inherited habits of cooperation from obligations imposed by village councils or traces the children of displaced households.',
      'Miguel porovnává etnickou rozmanitost a financování škol v jednom keňském a jednom tanzanském okrese. Paresso dokládá nerovný přístup k navracení půdy v jiné tanzanské obci. Ani jedno srovnání neodděluje předávané návyky spolupráce od povinností uložených vesnickými radami ani nesleduje děti přesídlených rodin.',
    ],
    heading: [
      'Did more diverse villages spend less or join fewer groups?',
      'Souvisela větší etnická rozmanitost vesnic s nižšími výdaji nebo menším podílem členů spolků?',
    ],
    locator: [
      'Page 342 on required contributions and Table 3, panels A, C and D, with discussion on page 358',
      'Strana 342 o povinných příspěvcích a tabulka 3, části A, C a D, s výkladem na straně 358',
    ],
    finding: [
      'In 66 villages in Meatu, Tanzania, Miguel relates ethnic diversity to local funding, group membership and survey responses about trust. Councils could require households to contribute money, materials or labour. More diverse villages showed no clear shortfall in spending per household. Residents reported stronger cooperation across ethnic lines, yet they were less likely to belong to a community group. Meeting attendance showed no statistically clear association with diversity.',
      'V 66 vesnicích tanzanského okresu Meatu zkoumá Miguel souvislosti etnické rozmanitosti s místním financováním, členstvím ve spolcích a odpověďmi na otázky o důvěře. Rady mohly domácnostem uložit peněžní příspěvek, dodání materiálu nebo práci. V pestřejších vesnicích nebyly výdaje na domácnost průkazně nižší. Obyvatelé uváděli lepší spolupráci napříč etnickými skupinami, sami však bývali méně často členy místních spolků. U účasti na obecních schůzích se průkazná souvislost s rozmanitostí neukázala.',
    ],
    limit: [
      'The comparison varies ethnic composition, not the degree of forced resettlement. Local associations may also differ in purpose. Fewer memberships need not mean weaker cooperation if residents instead settle common business in open village meetings.',
      'Porovnání vychází z rozdílů v etnickém složení vesnic. Míru nuceného přesídlování nerozlišuje. Také účel místních spolků se může lišit. Menší podíl členů spolků nemusí znamenat horší spolupráci, pokud lidé místo toho vyřizují společné záležitosti na veřejných schůzích obce.',
    ],
    verdict: [
      'Reported trust deserves weight alongside the evidence of lost land. A council can collect contributions by rule, but cross-group confidence is harder to command. Compare voluntary repairs after a levy expires in otherwise similar villages formed by choice and by resettlement. Include families who left before measuring whose voice endured.',
      'Vedle dokladů o ztrátě půdy mají váhu i výpovědi o důvěře. Rada může příspěvky nařídit, vzájemnou důvěru mezi skupinami vyvolá příkazem těžko. Po skončení povinných odvodů porovnejme dobrovolné opravy v jinak podobných vesnicích vzniklých dobrovolně a přesídlením. Až budeme zjišťovat, čí hlas má nadále váhu, zahrňme i rodiny, které odešly.',
    ],
    lang: 'en',
    work: 'regimes-meatu',
  },
  {
    id: 'science-funding',
    title: 'Static and Dynamic Effects of Health Policy: Evidence from the Vaccine Industry',
    author: 'Amy Finkelstein',
    year: '2004',
    journal: 'The Quarterly Journal of Economics 119(2), 527–564',
    doi: '10.1162/0033553041382166',
    url: 'https://economics.mit.edu/research/publications/static-and-dynamic-effects-health-policy-evidence-vaccine-industry',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Demographic changes link potential sales to new medicines. The vaccine paper connects policy to clinical trials. Counting either products or trials gives equal weight to an improvement over an excellent vaccine and to a breakthrough against a poorly controlled disease.',
      'Demografické změny ukazují souvislost mezi možnými tržbami a novými léky. Studie vakcín spojuje politická opatření s klinickými zkouškami. Počet přípravků ani zkoušek nerozlišuje mezi vylepšením výborné vakcíny a průlomem v boji s obtížně zvládanou nemocí.',
    ],
    heading: [
      'How much room was there for a better vaccine?',
      'Jak velký prostor zbýval pro lepší vakcínu?',
    ],
    locator: [
      'Finkelstein, Tables VI–VII and footnote 19, especially pp. 554–555',
      'Finkelsteinová, tabulky VI–VII a poznámka 19, zejména s. 554–555',
    ],
    finding: [
      'Finkelstein separates the benefits of vaccinating more people with an existing product from the benefits of inducing a better one. Existing hepatitis B vaccines were already highly effective. Her upper estimate of the annual net innovation benefit of the recommendation there is negative $20 million. For Medicare coverage of flu vaccination even her lower estimate is positive $4,287 million. The difference hinges on how much efficacy could improve.',
      'Finkelsteinová odlišuje přínos očkování více lidí dosavadním přípravkem od přínosu vývoje lepšího přípravku. Stávající vakcíny proti hepatitidě B už byly velmi účinné. I horní odhad čistého ročního přínosu inovací vyvolaných doporučením pro tuto nemoc činí minus 20 milionů dolarů. U úhrady očkování proti chřipce z programu Medicare je i dolní odhad kladný a dosahuje 4 287 milionů dolarů. Rozhoduje prostor pro zvýšení účinnosti.',
    ],
    limit: [
      'These are modeled health valuations. Footnote 19 assumes regulatory approval for older people and complete replacement of their previous flu vaccine. Approval for that use was still pending in January 2004. The lower estimate is conditional on those assumptions.',
      'Jde o modelové ocenění zdravotních přínosů. Poznámka 19 předpokládá schválení pro starší lidi a úplné nahrazení jejich dosavadní vakcíny proti chřipce. V lednu 2004 se na schválení stále čekalo. I dolní odhad závisí na těchto předpokladech.',
    ],
    verdict: [
      'A public buyer can make previously weak demand credible. A socialist case for buying research is strongest where need, technical opportunity and weak purchasing power coincide. Compare a purchase guarantee with a charitable prize on the same health target, including research displaced elsewhere and how many patients actually receive the result.',
      'Veřejný odběratel může dát slabé poptávce váhu. Socialistický argument pro financování výzkumu je nejsilnější tam, kde se spojuje zdravotní potřeba, technická možnost a nízká kupní síla. Porovnejme záruku odběru s cenou vypsanou nadací na tentýž zdravotní cíl. Zahrňme výzkum vytlačený jinde i počet pacientů, kteří výsledek skutečně využijí.',
    ],
    lang: 'en',
    work: 'welfare-vaccine-use-trials',
  },
  {
    id: 'market-power',
    title: 'Understanding the Price Effects of the MillerCoors Joint Venture',
    author: 'Nathan H. Miller and Matthew C. Weinberg',
    year: '2017',
    journal: 'Econometrica 85 (6), 1763–1791',
    doi: '10.3982/ecta13333',
    url: 'https://www.nathanhmiller.org/mwbeer.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Both papers study the same beer combination. The first uses differences in overlap and freight savings across markets. The second asks whether the largest remaining rival also priced less aggressively. Their separate estimates cannot be added as independent costs.',
      'Obě studie rozebírají stejné spojení pivovarů. První využívá rozdíly v překryvu trhů a úsporách přepravy. Druhá zkoumá, zda i největší zbývající konkurent přestal tak ostře soutěžit cenou. Odhady nelze sečíst jako dva nezávislé náklady.',
    ],
    heading: [
      'What would an independent rival have charged?',
      'Kolik by účtoval nezávislý soupeř?',
    ],
    locator: [
      'Miller and Weinberg, Table X, columns i, iii and v, 2011 calculations',
      'Miller a Weinberg, tabulka X, sloupce i, iii a v, výpočty pro rok 2011',
    ],
    finding: [
      'The sales-weighted average price for twelve-packs of ABI’s flagship brands was $10.03. Miller and Weinberg estimate $9.43 without the merger and $9.38 with the merger and its cost savings if firms set prices independently. Across all products, their model puts the loss of consumer surplus at 3.7% relative to no merger. Keep the new ownership and efficiencies but remove coordinated pricing and the estimated loss shrinks to 0.2%.',
      'Průměrná cena balení dvanácti piv hlavních značek ABI vážená objemem prodeje činila 10,03 dolaru. Miller a Weinberg odhadují cenu bez fúze na 9,43 dolaru a po fúzi včetně úspor při nezávislém stanovení cen na 9,38 dolaru. Za všechny výrobky odhaduje model ztrátu spotřebitelského přebytku proti stavu bez fúze na 3,7 %. Ponecháme-li nové vlastnictví i úspory a odstraníme koordinaci cen, odhadovaná ztráta klesne na 0,2 %.',
    ],
    limit: [
      'Only the first price came from the checkout. The alternatives depend on estimated substitution between brands, costs and the pricing game. A pattern consistent with coordination cannot establish an explicit agreement or show how much a later entrant could undo.',
      'Jen první cena pochází z pokladen. Alternativy závisejí na odhadu přechodů mezi značkami, nákladů a způsobu cenové soutěže. Chování slučitelné s koordinací nedokazuje výslovnou dohodu ani neukazuje, kolik by později napravil vstup nového konkurenta.',
    ],
    verdict: [
      'Common ownership really can make a lost sale less costly. In this example the larger estimated harm depends on conduct beyond the merged firm. A market defense based on entry needs evidence on access to distributors and shelf space. Follow rival markups where new suppliers actually secure both.',
      'Při společném vlastnictví může ztráta zákazníka skutečně méně bolet. V tomto případě závisí větší část odhadované újmy na chování dalších firem. Tržní obhajoba založená na vstupu potřebuje doklady o přístupu k distributorům a do regálů. Sledujme marže konkurentů tam, kde noví dodavatelé získají obojí.',
    ],
    lang: 'en',
    work: 'structure-beer-coordination',
  },
  {
    id: 'income-security',
    title: 'Market Externalities of Large Unemployment Insurance Extension Programs',
    author: 'Rafael Lalive, Camille Landais and Josef Zweimüller',
    year: '2015',
    journal: 'American Economic Review 105(12), 3564–3596',
    doi: '10.1257/aer.20131273',
    url: 'https://eprints.lse.ac.uk/64566/1/Market%20externalities.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'direct',
    heading: [
      'Could an extension help on the other side of a county line?',
      'Mohlo prodloužení podpory pomoci i za hranicí okresu?',
    ],
    gap: [
      'The Austrian extension study follows people who could lose a rival for a vacancy without receiving another week of benefits themselves. The second Austrian study changes the weekly amount and examines existing wages. Those are different reforms, with different reasons for a worker to benefit.',
      'Rakouská studie prodloužení podpory sleduje lidi, kterým mohl ubýt konkurent při hledání práce, ačkoli sami nedostali ani týden podpory navíc. Druhá rakouská studie zkoumá změny výše týdenní dávky a mzdy zaměstnaných. Jde o dvě různé reformy, které mohly pracovníkům prospět z odlišných důvodů.',
    ],
    locator: [
      'Accepted manuscript, p. 37, Table 5, both measures of integration, columns 2–3 and 5.',
      'Přijatý rukopis, s. 37, tabulka 5, oba ukazatele propojenosti, sloupce 2–3 a 5.',
    ],
    finding: [
      'Lalive, Landais and Zweimüller compared Austrian counties outside the program. In some, over 15% of recruits normally came from participating regions. They studied men aged 50 to 54 with long work histories outside steel-related industries. During the extension, time on unemployment benefits in the more connected counties shortened by an estimated 3.5 weeks relative to less connected counties, after adjustment. The probability of a spell exceeding 26 weeks fell by 2.4 percentage points.',
      'Lalive, Landais a Zweimüller porovnali rakouské okresy mimo program. Do některých běžně přicházelo přes 15 % nových zaměstnanců ze zapojených oblastí. Zkoumali muže ve věku 50 až 54 let s dlouhou pracovní historií, kteří pracovali mimo odvětví spojená s ocelářstvím. Po zohlednění dalších rozdílů se během prodloužení podpory doba pobírání podpory v nezaměstnanosti v propojenějších okresech zkrátila oproti těm méně propojeným odhadem o 3,5 týdne. Pravděpodobnost, že přesáhne 26 týdnů, klesla o 2,4 procentního bodu.',
    ],
    limit: [
      'A benefit spell can end before work begins. The estimated reduction in total time without employment was only about one week and statistically uncertain in this comparison. Grouping workers by county, industry and education instead gives a statistically significant reduction of 2.5 weeks. A regional demand shock could also cross the county line.',
      'Výplata podpory může skončit ještě před nástupem do práce. Odhad zkrácení celkové doby bez zaměstnání činil v tomto srovnání jen zhruba týden a byl statisticky nejistý. Při rozdělení podle okresu, odvětví a vzdělání ale vychází statisticky významné zkrácení o 2,5 týdne. Hranici okresu mohl překročit také místní výkyv poptávky.',
    ],
    verdict: [
      'A union is right to count effects on neighbors when assessing what income protection buys. A shorter queue can help a particular applicant without creating another position. Match exits to payroll records on both sides of the border. More weeks in paid jobs across both groups would give stronger evidence of a shared gain than an earlier end to benefit payments.',
      'Odbory mají důvod při hodnocení příjmové ochrany počítat i dopady na sousedy. Kratší fronta může jednomu zájemci pomoci, i když žádné místo nepřibude. Propojme odchody z evidence se mzdovými záznamy na obou stranách hranice. Přesvědčivějším dokladem společného zisku než dřívější ukončení výplaty podpory by bylo více týdnů placené práce u obou skupin.',
    ],
    lang: 'en',
    work: 'welfare-austria-applicant-queue',
  },
  {
    id: 'business-hitler',
    title:
      "Financial Crises and Political Radicalization: How Failing Banks Paved Hitler's Path to Power",
    author: 'Sebastian Doerr, Stefan Gissler, José-Luis Peydró and Hans-Joachim Voth',
    year: '2022',
    journal: 'The Journal of Finance 77 (6), 3339–3372',
    doi: '10.1111/jofi.13166',
    url: 'https://www.econstor.eu/bitstream/10419/268939/1/Doerr_jf_fina.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    gap: [
      'Doerr and colleagues compare voting in cities with different bank connections. Satyanath and colleagues link civic associations to Nazi recruitment. Both investigate how Hitler acquired a mass following. Neither measures whether a financier put him in a room with someone who could deliver office.',
      'Doerr a jeho kolegové porovnávají volební výsledky měst podle vazeb na banky. Satyanath a jeho kolegové zkoumají souvislost mezi spolkovým životem a náborem do nacistické strany. Obě práce vysvětlují, jak Hitler získával masovou podporu. Ani jedna nezjišťuje, zda mu finančník zprostředkoval schůzku s člověkem, který mu mohl zajistit funkci.',
    ],
    heading: [
      'Did a banking collapse buy Hitler votes or access to office?',
      'Přinesl krach bank Hitlerovi hlasy, nebo přístup k moci?',
    ],
    locator: [
      'Accepted manuscript, section 4.1, Table 3, panel A, column 3 and Table 6, columns 2–4',
      'Přijatý rukopis, oddíl 4.1, tabulka 3, část A, sloupec 3 a tabulka 6, sloupce 2–4',
    ],
    finding: [
      'Across 196 German cities, the Nazi vote share rose 2.9 percentage points more between September 1930 and July 1932 in cities with a Danatbank branch or above-average corporate exposure to that bank before the crisis. The estimate adjusts for city characteristics and provincial differences. The revealing comparison is with another failing bank, Dresdner. Local incomes fell by similar amounts around the two banks. Yet when the authors include both connections together, only the Danat link clearly predicts the electoral swing.',
      'Ve vzorku 196 německých měst stoupl od září 1930 do července 1932 podíl hlasů pro nacisty o 2,9 procentního bodu víc tam, kde měla Danatbank už před krizí pobočku nebo kde na ni byly místní akciové společnosti nadprůměrně navázané. Odhad zohledňuje vlastnosti měst i rozdíly mezi provinciemi. Poučné je srovnání s další bankou v potížích, Dresdner Bank. Místní příjmy klesly v obou případech podobně. Když však autoři zohlední obě vazby současně, volební posun zřetelně předpovídá jen vazba na Danatbank.',
    ],
    limit: [
      'Bank ties were uneven before the crash. The comparison weakens a simple income explanation but cannot isolate which features of the bank or its public image mattered. The election studied here also preceded the decisive cabinet negotiations.',
      'Vazby na banky se lišily už před krachem. Srovnání oslabuje vysvětlení založené výhradně na propadu příjmů, ale nerozliší, která vlastnost banky či jejího veřejného obrazu rozhodovala. Zkoumané volby navíc předcházely rozhodujícím jednáním o vládě.',
    ],
    verdict: [
      'A financial crisis could create a constituency that a handful of well-connected businessmen then helped turn into power. The first step needs no conspiracy. To establish the second, look for a change in Papen’s willingness to deal with Hitler after their meeting at banker Schröder’s home, against the alternatives Papen had already explored.',
      'Finanční krize mohla rozšířit okruh voličů a několik podnikatelů s dobrými kontakty pak mohlo pomoci proměnit hlasy v moc. První krok se obejde bez spiknutí. U druhého je třeba zjistit, zda se po schůzce v domě bankéře Schrödera změnila Papenova ochota dohodnout se s Hitlerem a jaké jiné možnosti už Papen prověřil.',
    ],
    lang: 'en',
    work: 'regimes-bank-exposure',
  },
  {
    id: 'capital-coups',
    title:
      'Aux origines du coup d’État de 1954 au Guatemala : le rôle de la United Fruit Company dans la préparation du soulèvement contre Jacobo Arbenz',
    author: 'Étienne Dasso',
    year: '2008',
    journal: 'L’Ordinaire des Amériques 210, 175–192',
    doi: '10.4000/orda.2667',
    url: 'https://doi.org/10.4000/orda.2667',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Aidt and Albornoz model when investors stand to gain from intervention. Tuman and Emmert study US investment flows after political upheaval in a later period. Neither observes how a company might help make an intervention politically acceptable before officials authorize it.',
      'Aidt a Albornoz modelují, kdy se investorům vyplatí zásah do politiky jiné země. Tuman a Emmert sledují toky amerických investic po politických otřesech v pozdějším období. Ani jedna práce nesleduje, jak může firma připravit půdu pro zásah ještě předtím, než ho úřady schválí.',
    ],
    heading: [
      'How many independent sources stood behind the headlines?',
      'Kolik nezávislých zdrojů stálo za novinovými titulky?',
    ],
    locator: [
      'Sections on Edward Bernays and Thomas Corcoran, paragraphs 24–26',
      'Oddíly o Edwardu Bernaysovi a Thomasi Corcoranovi, odstavce 24–26',
    ],
    finding: [
      'Dasso reconstructs two routes from United Fruit to US audiences. He reports that its publicist Edward Bernays arranged distribution of 300,000 pamphlets through the American Legion. Once the coup began, Bernays also supplied information to three news agencies, including the Associated Press. Meanwhile Dasso describes company lobbyist Thomas Corcoran taking its case to CIA leaders. Officials could encounter a story through separate public and private channels that led back to one interested party.',
      'Dasso rekonstruuje dvě cesty, jimiž United Fruit oslovovala Američany. Podle jeho líčení zajistil firemní poradce pro styk s veřejností Edward Bernays distribuci 300 000 brožur prostřednictvím veteránské organizace American Legion. Po zahájení převratu dodával Bernays informace také třem tiskovým agenturám včetně Associated Press. Firemní lobbista Thomas Corcoran podle Dassa hájil zájmy společnosti u vedení CIA. Úředníci se tak mohli z tisku i při soukromých jednáních dozvídat stejný příběh, který měl jediný zdroj se zájmem na výsledku.',
    ],
    limit: [
      'This account relies partly on secondary reports. Circulation is neither readership nor persuasion. Officials who already wanted to remove Árbenz could welcome the same publicity, and the Guatemalan episode cannot establish who drove policy in Chile.',
      'Výklad se zčásti opírá o zprostředkované zprávy. Z počtu rozdaných výtisků nepoznáme, kolik lidí text četlo ani koho přesvědčil. Publicitu mohli vítat i činitelé, kteří už chtěli Árbenze sesadit. Z guatemalského případu nelze vyvodit, kdo určoval postup v Chile.',
    ],
    verdict: [
      'Influence may come from making a single allegation appear independently confirmed. Trace the first dated appearance of disputed claims in company bulletins, wire reports and intelligence assessments. If analysts had already verified them through independent contacts, the company’s reach would say much less about its power to steer policy.',
      'Vliv může spočívat ve vytvoření dojmu, že jediné obvinění potvrdilo několik nezávislých zdrojů. Dohledávejme, kdy se sporná tvrzení poprvé objevila ve firemních zprávách, agenturním zpravodajství a rozborech tajných služeb. Pokud je analytici už dříve ověřili přes nezávislé kontakty, dosah firemní kampaně by o její schopnosti určovat politiku vypovídal mnohem méně.',
    ],
    lang: 'fr',
  },
  {
    id: 'redlining',
    title:
      'Riding the Stagecoach to Hell: A Qualitative Analysis of Racial Discrimination in Mortgage Lending',
    author: 'Douglas S. Massey, Jacob S. Rugh, Justin P. Steil and Len Albright',
    year: '2016',
    journal: 'City & Community 15(2), 118–136',
    doi: '10.1111/cico.12179',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6335033/',
    format: 'text',
    version: 'accepted',
    fit: 'direct',
    heading: [
      'Who earned more when the customer paid more?',
      'Kdo vydělal víc, když klient zaplatil víc?',
    ],
    gap: [
      'Bayer and colleagues separate differences across lenders from those among borrowers using the same lender. Bartlett and colleagues compare rates across lending technologies. Both find disparities after accounting for risk. A rate on a completed loan cannot reveal whether a salesperson kept a cheaper offer out of sight.',
      'Bayer a jeho kolegové odlišují rozdíly mezi poskytovateli úvěrů od rozdílů mezi klienty téhož poskytovatele. Bartlett a jeho spoluautoři srovnávají sazby podle způsobu poskytování úvěru. Oba týmy nacházejí rozdíly i po zohlednění rizika. Ze sazby sjednaného úvěru nezjistíme, zda obchodník klientovi zamlčel levnější nabídku.',
    ],
    locator: [
      'Author manuscript, Data and Methods, Figure 1 and Table 2, examples 1–2 on commission incentives.',
      'Autorský rukopis, oddíl Data and Methods, obrázek 1 a tabulka 2, příklady 1–2 o motivaci k vyšší provizi.',
    ],
    finding: [
      'Massey and colleagues drew 220 statements from four US fair lending lawsuits, sampling randomly within geographic groups. Two researchers coded them independently. At least one coder identified a structural source of discrimination in 76% of the transactions described. One account explained how an officer could earn more by referring a customer who qualified for a standard mortgage to a higher-cost subprime channel. Another described a personal gain from charging higher interest.',
      'Massey a jeho kolegové vybrali 220 výpovědí ze čtyř amerických sporů o diskriminaci při poskytování úvěrů. V jednotlivých zeměpisných skupinách vybírali náhodně. Dva výzkumníci výpovědi nezávisle roztřídili. U 76 % popsaných transakcí rozpoznal alespoň jeden z nich příčinu diskriminace v samotných pravidlech a postupech. Podle jedné výpovědi mohl pracovník získat víc, když klienta splňujícího podmínky běžné hypotéky předal do oddělení dražších rizikových úvěrů. Další výpověď popisovala osobní prospěch z vyššího úroku.',
    ],
    limit: [
      'The researchers sampled testimony within disputes already selected for litigation. The percentage describes coded accounts in those cases. It cannot measure prevalence across lenders, establish each allegation in court or price the loan the customer would otherwise have received.',
      'Výzkumníci vybírali výpovědi ze sporů, které se už dostaly před soud. Procento popisuje hodnocení výpovědí v těchto případech. Neurčuje četnost u všech poskytovatelů, neprokazuje jednotlivá obvinění před soudem ani neurčí cenu úvěru, který by jinak klient dostal.',
    ],
    verdict: [
      'A sales incentive can turn unequal access to advice into profit without a manager ordering anyone to discriminate. Competition helps only if the cheaper alternative reaches the customer. Compare identical applications under flat fees and rate-linked commissions, giving some borrowers an independent quote. Record the offers disclosed as well as the loans signed.',
      'Odměňování za prodej může proměnit nerovný přístup k radám v zisk, aniž by vedoucí někomu nařizoval diskriminaci. Soutěž pomůže jen tehdy, když se levnější nabídka ke klientovi dostane. Porovnejme stejné žádosti při pevné odměně a při provizi závislé na sazbě. Části zájemců zajistěme nezávislou nabídku. Zaznamenejme předložené nabídky i podepsané úvěry.',
    ],
    lang: 'en',
    work: 'text-redlining',
    notes: ['discrimination', 'housing-supply', 'ownership'],
  },
  {
    id: 'mortgage-crisis',
    title: 'Who Facilitated Misreporting in Securitized Loans?',
    author: 'John M. Griffin and Gonzalo Maturana',
    year: '2016',
    journal: 'The Review of Financial Studies 29 (2), 384–419',
    doi: '10.1093/rfs/hhv130',
    url: 'https://www.jgriffin.info/_files/ugd/87bb7a_d9418c4b4dd649c2b5f4a228211ffac6.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'direct',
    gap: [
      'The first comparison identifies undisclosed debt in securities. The second finds omissions even when lenders retain loans. That weakens a simple story about selling the risk onward. Neither headline tells us whether a lender already held evidence contradicting the description supplied to investors.',
      'První srovnání odhaluje nepřiznaný dluh u cenných papírů. Druhé nachází opomenutí i u úvěrů ponechaných věřitelem. To oslabuje jednoduchý výklad založený na prodeji rizika. Ze souhrnných údajů se nedozvíme, zda už věřitel měl doklad odporující popisu předanému investorům.',
    ],
    heading: ['Did both loans come from one lender?', 'Vznikly obě půjčky u stejného věřitele?'],
    locator: [
      'Griffin and Maturana, pp. 402–403, Figure 3 and discussion of same-lender pairs',
      'Griffin a Maturana, s. 402–403, obrázek 3 a rozbor dvojic úvěrů od téhož věřitele',
    ],
    finding: [
      'Griffin and Maturana link loan disclosures to property records for privately securitized mortgages. An unreported second lien appeared on 10.2% of all loans in their sample. In 6.9% of all loans the omitted claim came from the very lender originating the first mortgage. Dividing those figures puts 67.6% of the omissions inside one lender’s own origination business. A borrower quietly visiting a second bank cannot explain that subset.',
      'Griffin a Maturana u soukromě sekuritizovaných hypoték propojují informace o úvěrech se záznamy o nemovitostech. Nepřiznané druhé zástavní právo zjistili u 10,2 % všech úvěrů ve vzorku. U 6,9 % všech úvěrů vznikl opomenutý nárok u stejného věřitele jako první hypotéka. Podíl obou čísel ukazuje, že 67,6 % opomenutí se týkalo úvěrů od téhož poskytovatele. Tajná návštěva druhé banky ze strany klienta tuto část nevysvětluje.',
    ],
    limit: [
      'The institution possessed both records. Different desks may have handled them. The match cannot alone identify an employee’s intent or distinguish a faulty data transfer from a deliberate omission by a lender or securities underwriter.',
      'Instituce měla oba záznamy. Mohla je však spravovat různá oddělení. Samotné propojení neodhalí úmysl pracovníka ani neodliší chybný přenos dat od záměrného zamlčení poskytovatelem úvěru či upisovatelem cenných papírů.',
    ],
    verdict: [
      'A critique of fees for volume now has a specific checkpoint. Compare the lender’s dated files, the tape received by the arranger and the final disclosure. A contractual warranty helps only if someone can check those versions and recover losses from the party responsible after defaults arrive.',
      'Kritika odměn podle objemu teď má konkrétní místo pro kontrolu. Porovnejme datované spisy věřitele, datový soubor předaný organizátorovi emise a konečné sdělení investorům. Smluvní záruka pomůže jen tehdy, dokáže-li někdo tyto verze porovnat a po nesplacení pohledávek vymoci náhradu od odpovědné strany.',
    ],
    lang: 'en',
    work: 'text-mortgage-crisis',
    notes: ['recession', 'fraud', 'bank-runs'],
  },
  {
    id: 'wealth-dynasties',
    title:
      'Intergenerational Wealth Mobility and the Role of Inheritance: Evidence from Multiple Generations',
    author: 'Adrian Adermon, Mikael Lindahl and Daniel Waldenström',
    year: '2018',
    journal: 'The Economic Journal 128, F482–F513',
    doi: '10.1111/ecoj.12535',
    url: 'https://www.dropbox.com/s/h4ctvy336oflhl7/Intergenerational%20Wealth%20Mobility%202018.pdf?dl=1',
    format: 'pdf',
    version: 'published',
    fit: 'direct',
    gap: [
      'The Swedish rank study follows family lines. The adoption comparison separates some effects of upbringing from genetic relatedness. Neither headline shows whose inheritances researchers could actually observe. That selection matters if the most fragile households leave no estates at all.',
      'Švédská studie majetkového pořadí sleduje rodové linie. Srovnání osvojenců odděluje část vlivu výchovy od genetické příbuznosti. Ze souhrnných výsledků nezjistíme, čí dědictví mohli badatelé skutečně pozorovat. Na tomto výběru záleží, pokud nejzranitelnější domácnosti nezanechají žádnou pozůstalost.',
    ],
    heading: ['Who enters the inheritance calculation?', 'Kdo vstupuje do výpočtu dědictví?'],
    locator: [
      'Adermon, Lindahl and Waldenström, Table 7 and pp. F502–F504',
      'Adermon, Lindahl a Waldenström, tabulka 7 a s. F502–F504',
    ],
    finding: [
      'The Malmö study’s inheritance regression includes 386 observations for people who received bequests from both parents. It compares their wealth ranks in 1991 with their parents’ ranks. The coefficient on parental rank falls from 0.310 to 0.144 after accounting for the size of the inheritance ranked by year of parental death. Ranking inheritances instead by the child’s birth cohort gives 0.149. The result survives that choice of comparison group.',
      'Regrese dědictví ve studii z Malmö zahrnuje 386 pozorování lidí, kteří dědili po obou rodičích. Porovnává jejich majetkové pořadí v roce 1991 s pořadím rodičů. Po zohlednění výše dědictví podle pořadí v roce úmrtí rodiče klesá koeficient u pořadí rodičů z 0,310 na 0,144. Při řazení dědictví podle ročníku narození dítěte vychází 0,149. Volba srovnávací skupiny na výsledku mění málo.',
    ],
    limit: [
      'The authors check whether incomplete wealth records near the bottom inflate the apparent role of bequests. A similar reduction survives comparable censoring of inheritance. This still describes a selected group, and other family advantages can travel with a bequest.',
      'Autoři zkoušejí, zda neúplné záznamy o nízkém majetku nenadsazují zdánlivý vliv dědictví. Podobný pokles přetrvá i po obdobném omezení údajů o dědictví. Stále však jde o vybranou skupinu a spolu s dědictvím se mohou přenášet i jiné rodinné výhody.',
    ],
    verdict: [
      'The strongest equality-of-opportunity concern survives changes in who tops the rich list. A defender of gifts can grant that point while defending an owner’s right to give. Removing half a statistical association by controlling for inheritance does not tell us how families would change saving, schooling or lifetime gifts under a tax.',
      'Nejsilnější námitka z hlediska rovnosti příležitostí přežije i změny na čele žebříčku bohatých. Obhájce darování to může uznat a hájit právo vlastníka darovat majetek. Klesne-li po zohlednění dědictví statistická souvislost na polovinu, stále nevíme, jak by rodiny při zdanění měnily spoření, vzdělávání nebo dary za života.',
    ],
    lang: 'en',
    work: 'allocation-malmo',
  },
  {
    id: 'unpaid-care',
    title: 'Improving health and economic security by reducing work schedule uncertainty',
    author: 'Kristen Harknett, Daniel Schneider and Véronique Irwin',
    year: '2021',
    journal: 'Proceedings of the National Academy of Sciences 118(42), e2107828118',
    doi: '10.1073/pnas.2107828118',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8545454/',
    format: 'text',
    version: 'published',
    fit: 'partial',
    heading: [
      'Can a grandparent safely make plans two weeks ahead?',
      'Může si babička bez obav plánovat čas dva týdny dopředu?',
    ],
    gap: [
      'The parental survey connects unstable shifts with siblings helping or children staying alone. The Seattle comparison asks whether a rule changes work schedules and workers’ health. It samples a broader workforce. Neither follows the same relatives from a manager’s change of plan to a canceled evening.',
      'Šetření mezi rodiči spojuje nepravidelné směny s hlídáním sourozenci nebo tím, že děti zůstanou samy. Srovnání v Seattlu zjišťuje u širšího okruhu pracovníků, zda předpis mění rozvrh směn a zdraví zaměstnanců. Ani jedna studie nesleduje stejné příbuzné od rozhodnutí vedoucího změnit směnu po zrušený večerní program.',
    ],
    locator: [
      'Figure 1B and the discussion of specific scheduling practices in year two.',
      'Obrázek 1B a rozbor jednotlivých způsobů plánování směn ve druhém roce.',
    ],
    finding: [
      'Harknett, Schneider and Irwin separated advance notice from other changes at large retail and food service firms. In Seattle, 57% initially got less than two weeks’ notice. By the second year that share had fallen eleven percentage points. At the same employers in comparison cities the initial 55% barely moved. The estimated relative decline in cancellations without pay was only three points and too imprecise to rule out no change.',
      'Harknettová, Schneider a Irwinová odlišili včasné oznámení směn od dalších změn ve velkých obchodních a stravovacích podnicích. V Seattlu se původně 57 % zaměstnanců dovídalo o směnách méně než dva týdny předem. Do druhého roku tento podíl klesl o jedenáct procentních bodů. U stejných zaměstnavatelů ve srovnávacích městech se původních 55 % téměř nezměnilo. Oproti těmto městům ubylo rušení směn bez náhrady mzdy odhadem jen o tři body a odhad byl příliš nepřesný, než aby vyloučil nulovou změnu.',
    ],
    limit: [
      'A worker may see a schedule two weeks ahead and still have to change plans the night before a shift. The surveys recruited workers online. Changes in who replied or which jobs survived could account for some of the improvement, even within a chain.',
      'Zaměstnanec může dostat rozpis dva týdny předem a přesto večer před směnou měnit plány. Do šetření se pracovníci hlásili přes internet. Část zlepšení i v rámci jednoho řetězce by mohla vysvětlit změna ve složení respondentů nebo v tom, která pracovní místa zůstala.',
    ],
    verdict: [
      'The household supplies something valuable when it keeps a second evening free in case the first shift moves. An employer could buy that flexibility explicitly through a standby payment. Compare guaranteed rosters with paid standby at the same weekly earnings. Ask the backup carers how many evenings they could use, including weeks when nobody called.',
      'Domácnost poskytuje cennou službu i tím, že si nechá volný další večer pro případ přesunu směny. Zaměstnavatel by mohl za tuto pružnost přímo platit formou odměny za pohotovost. Porovnejme pevný rozpis a placenou pohotovost při stejném týdenním výdělku. Zeptejme se těch, kdo mají v záloze hlídat, kolik večerů mohli využít podle svého i v týdnech, kdy jim nikdo nezavolal.',
    ],
    lang: 'en',
    work: 'welfare-seattle-shift-notice',
  },
  {
    id: 'austerity-health',
    title:
      'Effect of reduced formal care availability on formal/informal care patterns and caregiver health: a quasi-experimental study using the Japanese long-term care insurance reform',
    author:
      'Atsushi Miyawaki, Yasuki Kobayashi, Haruko Noguchi, Taeko Watanabe, Hideto Takahashi and Nanako Tamiya',
    year: '2020',
    journal: 'BMC Geriatrics 20, 207',
    doi: '10.1186/s12877-020-01588-7',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7291452/',
    format: 'text',
    version: 'published',
    fit: 'direct',
    heading: [
      'Does the carer’s age change the health cost of a cut?',
      'Závisí zdravotní dopady škrtů na věku pečujícího?',
    ],
    gap: [
      'Japan’s reform connects restricted services with long care days and carers’ health. Scotland’s expansion tells us who began helping and how hours shifted. Counting helpers in Scotland cannot establish whether an older spouse in Japan could safely take on the extra work.',
      'Japonská reforma spojuje omezení služeb s dlouhými hodinami péče a zdravím pečujících. Skotské rozšíření služeb ukazuje, kdo začal pomáhat a jak se změnilo rozložení hodin. Z počtu pomocníků ve Skotsku nezjistíme, zda starší manžel v Japonsku zvládl práci navíc bez zdravotního rizika.',
    ],
    locator: [
      'Results, Secondary analyses, age comparison following Table 3 and references to supplementary Tables S4–S5.',
      'Výsledky, oddíl Secondary analyses, porovnání podle věku za tabulkou 3 a odkazy na doplňkové tabulky S4–S5.',
    ],
    finding: [
      'Miyawaki and colleagues repeated the Japanese comparison separately for younger and older people caring for a relative at home. They matched caregivers in households facing cuts with those looking after people whose higher needs preserved coverage. Among carers aged 65 or older the relative rise in reports of poor health was 4.4 percentage points, with a 95% confidence interval from 1.6 to 7.1 points. This deterioration was significantly larger than among younger carers.',
      'Miyawaki a jeho kolegové zopakovali japonské srovnání zvlášť pro mladší a starší lidi pečující doma o příbuzného. K pečujícím z domácností zasažených škrty přiřadili podobné lidi, kteří pečovali o osoby s vyšší potřebou pomoci, jimž krytí zůstalo. U pečujících od 65 let se oproti srovnávací skupině zvýšil podíl těch, kteří hodnotili své zdraví jako špatné, o 4,4 procentního bodu. Pětadevadesátiprocentní interval spolehlivosti sahal od 1,6 do 7,1 bodu. Zhoršení bylo statisticky významně větší než u mladších pečujících.',
    ],
    limit: [
      'The researchers found no clear age difference in the change in care intensity. That weakens a simple explanation involving more hours for older people. Tasks may differ in difficulty, and successive surveys can capture different households.',
      'Autoři nezjistili jasný rozdíl mezi věkovými skupinami ve změně intenzity péče. To oslabuje jednoduché vysvětlení, že starším přibylo více hodin. Úkony se mohou lišit náročností a jednotlivá šetření mohou zachytit jiné domácnosti.',
    ],
    verdict: [
      'Two identical savings in a public budget can impose very different costs on two families. An insurer or mutual aid society should ask who can lift a patient safely before assuming that help at home is available. Compare injury and recovery after restoring a professional visit to households with similar tasks but carers of different ages.',
      'Stejná úspora ve veřejném rozpočtu může dvěma rodinám přinést velmi rozdílné náklady. Pojišťovna či svépomocný spolek by si měly ověřit, kdo dokáže pacienta bezpečně zvednout, než začnou spoléhat na domácí pomoc. Po obnovení odborné návštěvy porovnejme úrazy a zotavení v domácnostech s podobnými úkony, ale různě starými pečujícími.',
    ],
    lang: 'en',
    work: 'welfare-japan-relative-health',
  },
  {
    id: 'marx-crisis',
    title: 'Asset Allocation in Bankruptcy',
    author: 'Shai Bernstein, Emanuele Colonnelli and Benjamin Iverson',
    year: '2019',
    journal: 'The Journal of Finance 74 (1), 5–53',
    doi: '10.1111/jofi.12740',
    url: 'https://emanuele-colonnelli.squarespace.com/s/AssetAllocationBankruptcy.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'A falling profit share before recession and slower reuse after liquidation are observations at different scales. The first paper cannot tell us whether a sale revives a plant. The second can separate the disappearance of a business from the disappearance of work at its address.',
      'Klesající podíl zisků před recesí a pomalejší využití majetku po likvidaci jsou pozorování na různých úrovních. První studie neukáže, zda prodej oživí závod. Druhá dokáže odlišit zánik firmy od zániku práce na její adrese.',
    ],
    heading: ['Who returned to the bankrupt plant?', 'Kdo se vrátil do zkrachovalého závodu?'],
    locator: [
      'Bernstein, Colonnelli and Iverson, Table VI, columns 2 and 6, pp. 36–37',
      'Bernstein, Colonnelli a Iverson, tabulka VI, sloupce 2 a 6, s. 36–37',
    ],
    finding: [
      'US bankruptcy judges differ in their tendency to convert reorganization cases to liquidation. Using random assignment of judges within court divisions, the authors estimate that liquidation lowered the probability the original business was operating at a site five years later by 32.4 percentage points. Count any occupant employing at least one person there and the estimated gap falls to 17.4 points. New users made up part of the difference.',
      'Američtí insolvenční soudci se liší sklonem převádět případy reorganizace do likvidace. S využitím náhodného přidělování soudců v rámci soudních obvodů autoři odhadují, že likvidace snížila pravděpodobnost provozu původní firmy na daném místě po pěti letech o 32,4 procentního bodu. Započteme-li každého provozovatele alespoň s jedním zaměstnancem, odhadovaný rozdíl klesne na 17,4 bodu. Noví uživatelé část rozdílu vyrovnali.',
    ],
    limit: [
      'This comparison concerns cases where the assigned judge could change the procedure. It assumes judicial assignment affects later use through that choice. A property with one employee counts as occupied even if hundreds once worked there. A machine moved elsewhere also escapes a site measure.',
      'Srovnání se týká případů, u nichž mohl přidělený soudce změnit postup. Předpokládá, že přidělení soudce ovlivňuje pozdější využití právě touto volbou. Nemovitost s jedním pracovníkem se počítá jako obsazená i tam, kde jich kdysi pracovaly stovky. Stroj přemístěný jinam ukazateli rovněž unikne.',
    ],
    verdict: [
      'Both a Marxian account of cheaper capital and an Austrian account of resources finding better uses need buyers able to finance a restart. A discount can coexist with long vacancies. Compare investment by buyers and displaced competitors, especially where there are few potential bidders, before drawing a conclusion about recovery across the economy.',
      'Marxistický výklad zlevnění kapitálu i rakouský výklad přesunu zdrojů k lepšímu využití potřebují kupce schopné financovat obnovení provozu. Sleva se může pojit s dlouhou neobsazeností. Před závěrem o oživení celé ekonomiky porovnejme investice kupců i vytlačených konkurentů zejména tam, kde je málo možných zájemců.',
    ],
    lang: 'en',
    work: 'cycles-insolvency',
  },
  {
    id: 'stalin-industry',
    title: 'Quality, experience, and monopoly: the Soviet market for weapons under Stalin',
    author: 'Andrei Markevich and Mark Harrison',
    year: '2006',
    journal: 'The Economic History Review 59 (1), 113–142',
    doi: '10.1111/j.1468-0289.2005.00334.x',
    url: 'https://warwick.ac.uk/fac/soc/economics/staff/mharrison/public/ehr05postprint.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    gap: [
      'Harrison identifies a reserve of civilian suppliers. Markevich and Harrison show how quality varied among vehicles an inspector accepted. Together they make the case for measuring readiness at delivery. Neither study observes an otherwise similar network financed by advance purchase contracts under different ownership.',
      'Harrison popisuje zálohu civilních dodavatelů. Markevič a Harrison ukazují, jak se lišila kvalita vozidel, která prošla přejímkou. Společně dávají důvod měřit připravenost podle skutečných dodávek. Ani jedna studie nesleduje srovnatelnou síť v jiném vlastnictví financovanou předem uzavřenými smlouvami.',
    ],
    heading: [
      'Could a second inspector make reserve capacity more valuable?',
      'Mohl druhý kontrolor zvýšit užitek ze záložních kapacit?',
    ],
    locator: [
      'Authors’ manuscript, pp. 14–15, notes 62–66, party audit and factory inspection records.',
      'Autorský rukopis, s. 14–15, poznámky 62–66, záznamy stranické kontroly a přejímek v závodech.',
    ],
    finding: [
      'Markevich and Harrison distinguish inspection by the producer from inspection by its customer. At factory 184 in the first nine months of 1940, the internal quality department scrapped 2.74% of 6.6 million shell cases. The military inspector subsequently scrapped another 10.5%, according to the authors’ archival account. The same factory could report one quantity produced, a smaller one cleared by its own staff and a smaller one still available for delivery.',
      'Markevič a Harrison rozlišují kontrolu u výrobce a kontrolu provedenou odběratelem. V závodě č. 184 vyřadilo podnikové oddělení jakosti za prvních devět měsíců roku 1940 z 6,6 milionu nábojnic 2,74 %. Podle archivních podkladů autorů vyřadil vojenský přejímač následně dalších 10,5 %. Týž podnik mohl vykázat jedno množství vyrobených kusů, menší množství schválené vlastními zaměstnanci a ještě menší množství připravené k dodání.',
    ],
    limit: [
      'A rejection records a disagreement with a standard. These files cannot establish whether the inspector saved a user from a failure or held up adequate goods. The episode predates the invasion and measures no restart time.',
      'Vyřazení kusu zaznamenává nesoulad s požadavkem. Ze spisů nelze určit, zda přejímač uchránil uživatele před selháním, nebo zdržel dodávku vyhovujícího zboží. Případ předchází napadení země a neměří dobu obnovy výroby.',
    ],
    verdict: [
      'Public ownership allowed a buyer to challenge a factory inside the same state. That matters for a planner trying to verify reserves. A cooperative buyer could also pay an independent inspector. Compare the time to accepted replacement deliveries under each arrangement and charge both for the spare plant and rejected work before deciding who bought better insurance.',
      'Ve veřejném vlastnictví mohl odběratel zpochybnit postup továrny patřící témuž státu. Pro plánovače ověřujícího rezervy je to důležité. Nezávislého kontrolora by si mohlo najmout i družstvo odběratelů. Srovnejme dobu do převzetí náhradní dodávky v obou uspořádáních a oběma započítejme záložní závod i práci vynaloženou na zmetky. Teprve pak posuďme, kdo získal lepší pojistku.',
    ],
    lang: 'en',
    work: 'mobilization-acceptance',
  },
  {
    id: 'cuba-embargo',
    title:
      'An overview of the embargo against Cuba and its impact on the Island’s agricultural and food sectors',
    author: 'Cosimo Avesani',
    year: '2026',
    journal: 'Agriculture & Food Security 15, 27',
    doi: '10.1186/s40066-026-00618-8',
    url: 'https://doi.org/10.1186/s40066-026-00618-8',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Avesani tracks the agricultural supply squeeze. Vidal finds that tighter sanctions hurt household consumption even without a clear decline in government consumption. Neither estimates what a Cuban importer saves per order by combining purchases, or how much the resulting queue costs a grower.',
      'Avesani sleduje zhoršování zásobování v zemědělství. Vidal zjišťuje újmu na spotřebě domácností při zpřísnění sankcí i bez zřetelného poklesu vládní spotřeby. Ani jeden neodhaduje, kolik kubánský dovozce ušetří spojením objednávek ani kolik stojí pěstitele následné čekání.',
    ],
    heading: [
      'Who lends to whom while the farmer waits?',
      'Kdo komu půjčuje, když zemědělec čeká na zaplacení?',
    ],
    locator: [
      'Subsection e, Domestic policy constraints, immediately after figure 8. Discussion of producer payments and access to foreign exchange.',
      'Pododdíl e o omezeních daných domácí politikou hned za grafem 8. Rozbor plateb výrobcům a přístupu k devizám.',
    ],
    finding: [
      'Avesani’s review describes delays of six to twelve months between delivery of produce and payment to Cuban growers, citing earlier research. The article also describes foreign exchange going first to sectors outside agriculture. These constraints interact. A farm waiting for last season’s receipts may struggle to pay for fertilizer even if a central agency secures a cheaper shipment. Pooling orders can economize on bank charges while shifting part of the financing burden onto suppliers.',
      'Avesani s odkazem na dřívější výzkum popisuje prodlevy šest až dvanáct měsíců mezi dodáním produkce a platbou kubánským pěstitelům. Článek popisuje i přednostní přidělování deviz jiným odvětvím než zemědělství. Obě omezení se mohou navzájem zesilovat. Hospodářství čekající na tržby z minulé sezóny nemusí mít na hnojivo, i když ústřední nákupčí zajistí levnější dodávku. Spojením objednávek lze ušetřit na bankovních poplatcích a zároveň přesunout část nákladů financování na dodavatele.',
    ],
    limit: [
      'The reported delay concerns domestic purchases of produce. It is neither a measured delay on US imports nor a current average for every grower. The review does not identify how much faster competing buyers could settle bills under identical sanctions.',
      'Uváděná prodleva se týká domácího výkupu produkce. Nejde o změřenou délku čekání na dovoz z USA ani o dnešní průměr za všechny pěstitele. Přehled neurčuje, o kolik rychleji by za stejných sankcí platili konkurenční nákupčí.',
    ],
    verdict: [
      'A common buyer may be the only institution a foreign bank will serve during a crisis. That deserves weight. Give an independent cooperative access to the same payment channel when it reopens. Compare costs through the next planting date, including interest, late settlement and acreage left idle. Exclusive purchasing needs a benefit that survives that accounting.',
      'Za krize může být společný nákupčí jedinou institucí, kterou je zahraniční banka ochotna obsloužit. To má váhu. Až se platby obnoví, umožněme stejný přístup i nezávislému družstvu. Srovnejme náklady až do dalšího setí včetně úroků, opožděných úhrad a neoseté půdy. Výhradní nákup vyžaduje přínos, který obstojí i po tomto vyúčtování.',
    ],
    lang: 'en',
    work: 'mobilization-cuban-cereals',
  },
  {
    id: 'safety-net',
    title: 'Solidarity and Sexuality: Lesbians and Gays Support the Miners 1984–5',
    author: 'Diarmaid Kelliher',
    year: '2014',
    journal: 'History Workshop Journal 77(1), 240–262',
    doi: '10.1093/hwj/dbt012',
    url: 'https://eprints.gla.ac.uk/155165/1/155165.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    heading: [
      'Where could a striking community turn when union accounts were frozen?',
      'Kam se mohli stávkující obrátit po zmrazení odborových účtů?',
    ],
    gap: [
      'US corporate gifts can follow political interests without any household ever being turned away. The Welsh strike history shows a community securing money from sympathetic outsiders. These two examples leave the decisive comparison open. Did equally hungry families receive different treatment because one joined a strike?',
      'Politické zájmy mohou ovlivnit dary amerických firem, i když nikdo žádnou rodinu neodmítne. Historie stávky ve Walesu ukazuje, jak obec získala peníze od sympatizantů odjinud. Rozhodující srovnání zůstává otevřené. Dostaly dvě stejně hladové rodiny odlišnou pomoc kvůli tomu, že se jedna připojila ke stávce?',
    ],
    locator: [
      'Accepted manuscript, pp. 4–5, The Practice of Solidarity, notes xviii–xx and xxvi–xxix.',
      'Přijatý rukopis, s. 4–5, oddíl The Practice of Solidarity, poznámky xviii–xx a xxvi–xxix.',
    ],
    finding: [
      'Kelliher uses contemporary reports, activists’ accounts and collection records to reconstruct the route of a donation. When frozen accounts prevented direct gifts to the miners’ union, local partnerships gave supporters another address. London activists linked up with the Dulais support group. By the end of 1984 customers of a single pub, The Bell, had given about £1,500 to the London campaign, twice the amount collected at any other venue.',
      'Kelliher z dobových zpráv, svědectví aktivistů a záznamů o sbírkách rekonstruuje cestu daru. Když zmrazení účtů znemožnilo posílat peníze přímo hornickým odborům, místní partnerství nabídla dárcům jinou adresu. Londýnští aktivisté se spojili s podpůrnou skupinou v údolí Dulais. Do konce roku 1984 přispěli hosté jediné hospody The Bell na londýnskou kampaň asi 1 500 librami, dvojnásobkem částky vybrané na kterémkoli jiném místě.',
    ],
    limit: [
      'One pub collecting twice as much as the next tells us how uneven access to willing donors could be. The accounts document a route into the fund. They do not identify families that got nothing or how long applicants waited.',
      'Dvojnásobný výtěžek jedné hospody oproti druhé v pořadí ukazuje, jak nerovnoměrně mohli mít pořadatelé přístup k ochotným dárcům. Záznamy dokládají přítok peněz do fondu. Nezjistíme z nich, které rodiny nedostaly nic ani jak dlouho žadatelé čekali.',
    ],
    verdict: [
      'A strike fund can protect workers from a boss because other workers organize across towns. That supports the case for collective power and gives a libertarian a concrete example of voluntary provision. The harder case is a village without a partner. Would a federation share receipts with it under a rule agreed before anyone knew which pit would close?',
      'Stávkový fond může pracovníky chránit před zaměstnavatelem díky tomu, že se lidé v jiných městech spojí. To podporuje argument pro kolektivní sílu a libertariánovi nabízí příklad dobrovolně zajištěné pomoci. Těžším případem je obec bez partnera. Podělil by se s ní svaz spolků o výtěžek podle pravidla dohodnutého dřív, než se vědělo, který důl se zavře?',
    ],
    lang: 'en',
    work: 'bargaining-dulais-solidarity',
  },
  {
    id: 'india-industry',
    title: 'Contracts, Hold-Up, and Exports: Textiles and Opium in Colonial India',
    author: 'Rachel Kranton and Anand V. Swamy',
    year: '2008',
    journal: 'American Economic Review 98 (3), 967–989',
    doi: '10.1257/aer.98.3.967',
    url: 'https://sites.duke.edu/rachelkranton/files/2016/12/textilesandopium-kranton-and-swamy-aer2007.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'direct',
    gap: [
      'Prakash documents coercion after the East India Company gained political authority. Kranton and Swamy explain how enforcing delivery could make it easier to underpay a weaver. The accounts overlap in Bengal. Neither supplies a series of prices for identical cloth sold with and without a rival bidder.',
      'Prakash dokládá donucování poté, co Východoindická společnost získala politickou moc. Krantonová a Swamy vysvětlují, jak vymáhání dodávky mohlo usnadnit krácení odměny tkalci. Obě práce se zabývají Bengálskem. Ani jedna nenabízí řadu cen stejné látky v místech s konkurenčním kupcem i bez něj.',
    ],
    heading: [
      'Who decided the quality of a finished piece of cloth?',
      'Kdo rozhodoval o jakosti hotové tkaniny?',
    ],
    locator: [
      'Pages 978–980, especially the Sonargang example and notes 42–44 on page 980',
      'Strany 978–980, zejména příklad ze Sonargangu a poznámky 42–44 na straně 980',
    ],
    finding: [
      'Kranton and Swamy compare the incentives in an advance contract with historical accounts of procurement. A contractor in Sonargang expanded the grading scale to 24 categories in 1780. An intermediary could now justify a low payment to a weaver while claiming a better grade from the company. The 1783 Board of Trade proceedings also describe weavers buying cheaper yarn with advances and selling cloth elsewhere. Rules in 1787 and 1789 penalized late delivery.',
      'Krantonová a Swamy porovnávají motivace při smlouvě se zálohou s historickými zprávami o výkupu. Dodavatel v Sonargangu rozšířil roku 1780 stupnici jakosti na 24 tříd. Prostředník mohl snáze zdůvodnit nízkou platbu tkalci a u společnosti přitom vykázat vyšší jakost. Zápisy obchodní rady z roku 1783 popisují i tkalce, kteří za zálohy kupovali levnější přízi a látku prodávali jinde. Předpisy z let 1787 a 1789 zavedly postihy za pozdní dodávky.',
    ],
    limit: [
      'Finer grades might distinguish genuine quality differences. Complaints reveal room for abuse without telling us its frequency. Nor does an intermediary’s gain establish that the company itself received the difference or that the practice explains India’s later industrial decline.',
      'Jemnější stupnice mohla zachytit skutečné rozdíly v jakosti. Stížnosti ukazují prostor pro zneužití, jeho četnost z nich ale nevyčteme. Ze zisku prostředníka ani neplyne, že rozdíl získala sama společnost nebo že tento postup vysvětluje pozdější průmyslový úpadek Indie.',
    ],
    verdict: [
      'A freely agreed advance gives the buyer a legitimate claim to performance. Letting that same buyer bar competing offers and settle quality disputes can turn credit into a means of extraction. Match the company’s grade and payment to the weaver’s receipt for the same piece. A persistent discrepancy that shrinks under independent inspection would expose the mechanism.',
      'Dobrovolně sjednaná záloha zakládá oprávněný nárok kupce na plnění. Pokud ale týž kupec smí zakázat konkurenční nabídky a rozhodovat spory o jakost, může úvěr využít k obírání tkalců. Přiřaďme k jakosti a platbě evidované společností doklad tkalce za tutéž látku. Trvalý rozdíl, který se při nezávislé kontrole zmenší, by tento postup odhalil.',
    ],
    lang: 'en',
    work: 'tenure-contract-holdup',
  },
  {
    id: 'factory-childhood',
    title:
      'Beyond the male breadwinner: Life‐cycle living standards of intact and disrupted English working families, 1260–1850',
    author: 'Sara Horrell, Jane Humphries and Jacob Weisdorf',
    year: '2022',
    journal: 'The Economic History Review 75 (2), 530–560',
    doi: '10.1111/ehr.13105',
    url: 'https://researchonline.lse.ac.uk/id/eprint/110503/3/Horrell_beyond_the_male_breadwinner_published.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Diamond and Fayed estimate which adult workers might replace children in Egypt. Bharadwaj and colleagues find families adjusting to a partial ban in India. Neither tells us how large a wage gain English parents needed to keep children out of work or which parents could earn it.',
      'Studie z Egypta odhaduje, kteří dospělí pracovníci by tam mohli nahradit děti. Bharadwaj a jeho kolegové zjišťují, jak indické rodiny reagovaly na částečný zákaz dětské práce. Ani jedna studie neříká, o kolik víc by si museli angličtí rodiče vydělat, aby jejich děti nemusely pracovat, ani kdo z nich by na takový výdělek dosáhl.',
    ],
    heading: [
      'Whose wages could replace a child’s earnings?',
      'Čí mzda mohla nahradit výdělek dítěte?',
    ],
    locator: [
      'Figure 6, panels B2 and C2, calculation across pages 24–25 of the repository edition and note 102',
      'Obrázek 6, části B2 a C2, výpočet na stranách 24–25 verze v repozitáři a poznámka 102',
    ],
    finding: [
      'Horrell, Humphries and Weisdorf reconstruct family budgets from English wages, prices and household composition. Consider their illustration for 1801, when illness or disability limited a father’s earnings. If the children could find only 50 days of work each instead of roughly 100, their earnings would fill only half the modeled family shortfall. The missing 0.9 of an annual consumption basket would cost £6.30 per family at the authors’ assumed price of £7.',
      'Horrellová, Humphriesová a Weisdorf rekonstruují rodinné rozpočty podle anglických mezd, cen a složení domácností. Vezměme jejich příklad pro rok 1801, kdy otci ve výdělku bránil špatný zdravotní stav. Kdyby každé dítě sehnalo práci jen na 50 dní místo zhruba stovky, dětské výdělky by pokryly jen polovinu modelového schodku rodiny. Do ročního rozpočtu by chybělo 0,9 spotřebního koše. Při předpokládané ceně sedmi liber za koš to dělá šest liber a šest šilinků na rodinu.',
    ],
    limit: [
      'The budgets describe mainly rural workers. The authors vary days of work while valuing goods and labour at given prices. This measures a gap against a chosen living standard. It cannot predict how employers would bid for adults after a general ban.',
      'Rozpočty se týkají převážně venkovských pracovníků. Autoři mění počet pracovních dní při daných cenách zboží a práce. Měří tak rozdíl proti zvolené životní úrovni. Jak by se zaměstnavatelé po plošném zákazu přetahovali o dospělé, z toho nepoznáme.',
    ],
    verdict: [
      'A common rule might strengthen adults’ bargaining position where individual parents dare not withdraw a child. Yet even a substantial pay rise for healthy men bypasses some of the neediest homes. Check whether mothers’ earnings, relief or schooling grants actually bridged that gap in affected families as enforcement spread.',
      'Společné pravidlo může posílit vyjednávací pozici dospělých tam, kde se jednotliví rodiče neodváží stáhnout dítě z práce. Ani značné zvýšení mezd zdravých mužů však nepomůže některým nejpotřebnějším rodinám. Zjistěme, zda při rozšiřování dohledu výpadek v těchto rodinách skutečně pokryly příjmy matek, chudinská podpora nebo příspěvky na školní docházku.',
    ],
    lang: 'en',
    work: 'text-factory-childhood',
    notes: ['factory-wages', 'neglect'],
  },
  {
    id: 'irish-famine',
    title:
      '‘And this in thriving and prosperous Antrim!’: An Anglo-Irish landlord’s perspective on the Famine',
    author: 'Wesley Hutchinson',
    year: '2014',
    journal: 'Revue française de civilisation britannique 19 (2), 89–105',
    doi: '10.4000/rfcb.263',
    url: 'https://journals.openedition.org/rfcb/pdf/263',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Solar explains why comparing counties can miss common land rules. Goodspeed compares local access to loan funds in districts hit by blight. Credit could cushion a shock under many tenure systems. Neither analysis follows a landlord deciding what to do with a newly vacant plot.',
      'Solar vysvětluje, proč srovnání hrabství může přehlédnout společná pravidla držby půdy. Goodspeed porovnává přístup k úvěrovým fondům v oblastech zasažených plísní bramborovou. Úvěr ale může zmírnit dopady pohromy při různých režimech držby. Ani jedna práce nesleduje, jak majitel naložil s právě uvolněným pozemkem.',
    ],
    heading: [
      'Why would a landlord welcome the loss of a rent payer?',
      'Proč by statkář uvítal odchod někoho, kdo mu platí nájem?',
    ],
    locator: [
      'Consolidation and colonization, pages 100–102, especially note 33',
      'Oddíl o scelování a kolonizaci, strany 100–102, zejména poznámka 33',
    ],
    finding: [
      'Hutchinson reads Antrim landlord Alexander Shafto Adair’s appeal to Parliament alongside the rules financing poor relief. A provision dating to 1843 made landlords liable for the local levy on holdings valued at £4 or less. That gave them a reason to merge small farms even before the quarter-acre restriction on relief. Adair explicitly advocated absorbing undersized holdings into larger ones and sought government support for landlords who helped tenants emigrate.',
      'Hutchinson čte výzvu antrimského statkáře Alexandera Shafta Adaira parlamentu ve světle pravidel financování chudinské péče. Podle ustanovení z roku 1843 hradili místní dávku z hospodářství s odhadní hodnotou do čtyř liber včetně vlastníci půdy. Měli tak důvod slučovat malá hospodářství už před zavedením hranice čtvrt akru pro nárok na pomoc. Adair výslovně prosazoval přičleňování příliš malých hospodářství k větším a žádal vládní podporu pro statkáře, kteří pomáhali nájemcům vystěhovat se do zámoří.',
    ],
    limit: [
      'A policy appeal documents a preference. It supplies neither the rents actually forgone nor the destination of surrendered plots. The £4 valuation rule and the quarter-acre occupancy rule applied to different decisions and need separate tests.',
      'Výzva parlamentu dokládá, co si autor přál. Neříká, kolika peněz z nájmu se statkáři skutečně vzdali ani komu připadla opuštěná půda. Odhadní hranice čtyř liber a hranice čtvrt akru užívané půdy ovlivňovaly různá rozhodnutí a je třeba je zkoumat zvlášť.',
    ],
    verdict: [
      'A class interest in consolidation is visible even where landlords lost income during the famine. Public rules could make clearing tenants cheaper while weakening their ability to stay. Compare plots of similar area just above and below £4 in valuation. If mergers jump at that threshold even without relief applications, part of the incentive preceded the hunger test.',
      'Zájem statkářů jako skupiny na scelování půdy je patrný i tam, kde za hladomoru přišli o část příjmů. Zákony mohly zlevnit vystěhování nájemců a zároveň jim ztížit možnost zůstat. Porovnejme podobně velké pozemky oceněné těsně nad a pod čtyřmi librami. Pokud se u této hranice skokově měnila četnost slučování i bez žádostí o podporu, část motivace existovala už před zavedením podmínky pro pomoc hladovějícím.',
    ],
    lang: 'en',
    work: 'text-irish-famine',
    notes: ['poverty', 'charity', 'historical-comparison'],
  },
  {
    id: 'depression-slump',
    title: 'The Cost of Consumer Collateral: Evidence from Bunching',
    author: 'Benjamin L. Collier, Cameron M. Ellis and Benjamin J. Keys',
    year: '2025',
    journal: 'Econometrica 93 (3), 779–819',
    doi: '10.3982/ECTA22303',
    url: 'https://www.econometricsociety.org/publications/econometrica/2025/05/01/The-Cost-of-Consumer-Collateral-Evidence-from-Bunching/file/ecta200790.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Olney connects the 1930 contraction to the cost of default. The vehicle study tracks spending when scheduled payments end decades later. Neither comparison directly varies the risk of losing a pledged asset while holding the economic shock fixed. Disaster lending offers a separate test of that incentive.',
      'Olneyová spojuje propad v roce 1930 s náklady nesplácení. Studie půjček na auta sleduje výdaje po ukončení splátek o desítky let později. Ani jedno srovnání přímo nemění riziko ztráty zástavy při stejném hospodářském otřesu. Úvěry po katastrofách umožňují tuto pobídku vyzkoušet zvlášť.',
    ],
    heading: [
      'How far will borrowers go to avoid a lien?',
      'Co jsou dlužníci ochotni obětovat, aby se vyhnuli zástavě?',
    ],
    locator: [
      'Collier, Ellis and Keys, collateral thresholds and Table IV, column 4, pp. 802–803',
      'Collier, Ellis a Keys, hranice pro povinnou zástavu a tabulka IV, sloupec 4, s. 802–803',
    ],
    finding: [
      'US federal disaster loans above a threshold required homeowners to pledge their home. The threshold rose from $10,000 to $14,000 and then $25,000 over 2005–18. Borrowing clustered at the limit. The researchers use changes in how close eligible amounts were to the limit to distinguish collateral from borrower selection. Their preferred estimate puts the default hazard about 36% lower with collateral.',
      'U amerických federálních úvěrů po katastrofách museli vlastníci nad určitou hranicí zastavit dům. Mezi lety 2005 a 2018 se hranice zvýšila z 10 000 na 14 000 a poté na 25 000 dolarů. Výše půjček se soustředila u hranice. Badatelé využívají změny vzdálenosti nárokované částky od limitu k oddělení účinku zástavy od výběru dlužníků. Podle preferovaného odhadu byla u zajištěných úvěrů intenzita selhání asi o 36 % nižší.',
    ],
    limit: [
      'The estimate is a relative change in the risk of default among loans still at risk. Households might pay by cutting purchases, drawing on savings or working longer. The study does not observe 1930 installment buyers or distinguish those responses for them.',
      'Odhad vyjadřuje relativní změnu rizika nesplácení u dosud ohrožených úvěrů. Domácnosti mohly splácet omezením nákupů, čerpáním úspor nebo delší prací. Studie nesleduje zákazníky nakupující na splátky v roce 1930 a tyto reakce u nich nerozlišuje.',
    ],
    verdict: [
      'The threat of loss can protect the lender even while distress grows. That gives the demand argument a plausible first step. It also explains why security can make lending possible. The historical dispute turns on how much spending borrowers sacrificed to stay current and whether others spent the funds creditors recovered.',
      'Hrozba ztráty může chránit věřitele i při rostoucí tísni. Tím získává poptávkový argument věrohodný první krok. Zároveň je vidět, proč zajištění může umožnit samotnou půjčku. Historický spor závisí na tom, kolik výdajů dlužníci obětovali včasným splátkám a zda někdo další utratil peníze, které věřitelé získali zpět.',
    ],
    lang: 'en',
    work: 'text-depression-slump',
    notes: ['recession', 'bank-runs'],
  },
  {
    id: 'chile-reforms',
    title:
      'Why Is It So Difficult to Reform Collective Labour Law? Associational Power and Policy Continuity in Chile in Comparative Perspective',
    author: 'Pablo Pérez Ahumada',
    year: '2021',
    journal: 'Journal of Latin American Studies 53 (1), 81–105',
    doi: '10.1017/S0022216X20000978',
    url: 'https://pperezahumada.com/wp-content/uploads/2026/09/2021_perezahumada_jlas.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Pérez Ahumada documents resistance to changing bargaining rules. Landerretche and colleagues estimate the wage difference associated with membership among workers observed over time. One studies political power, the other individual pay. Neither follows the share of productivity gains reaching workers after similar tariff cuts.',
      'Pérez Ahumada dokládá odpor ke změně pravidel vyjednávání. Landerretche a jeho kolegové odhadují mzdový rozdíl spojený s členstvím v odborech u opakovaně sledovaných pracovníků. Jedna studie zkoumá politickou moc, druhá individuální mzdu. Ani jedna nesleduje podíl pracovníků na výnosech z vyšší produktivity po obdobném snížení cel.',
    ],
    heading: [
      'Could employers coordinate across industries more easily than employees?',
      'Mohli zaměstnavatelé koordinovat postup napříč odvětvími snáze než zaměstnanci?',
    ],
    locator: [
      'Pages 88–89 and 96–97, interviews, small-firm union rules and the structure of the CPC employer confederation.',
      'Strany 88–89 a 96–97, rozhovory, zakládání odborů v malých podnicích a uspořádání zaměstnavatelské konfederace CPC.',
    ],
    finding: [
      'Using interviews and legislative records, Pérez Ahumada describes a revealing asymmetry in the reform debate. The employers’ confederation coordinated six sectoral associations through an executive committee. Chile’s principal union federation struggled to agree on a common strategy. For a small workplace the new membership rule could also matter. Applying the article’s account to a hypothetical firm of thirty, eight supporters would meet the numerical minimum but fifteen would be needed to reach half the staff.',
      'Z rozhovorů a legislativních dokumentů vyvozuje Pérez Ahumada pozoruhodnou nerovnováhu v debatě o reformě. Zaměstnavatelská konfederace prostřednictvím výkonného výboru koordinovala šest odvětvových svazů. Hlavní chilská odborová ústředna se obtížně shodovala na společném postupu. Na malém pracovišti mohlo záležet i na novém pravidle pro počet členů. V modelové firmě se třiceti lidmi by podle popisu v článku osm zájemců splnilo početní minimum, ale k dosažení poloviny zaměstnanců by jich bylo třeba patnáct.',
    ],
    limit: [
      'That arithmetic illustrates a legal threshold. It does not count organizing drives that failed. The employers’ national lobbying body and a workplace union have different functions. Political unity could reflect shared interests as well as a regulatory advantage.',
      'Výpočet ilustruje zákonnou hranici. Neříká, kolik pokusů o založení odborů selhalo. Celostátní zaměstnavatelská organizace a podnikové odbory plní odlišné úkoly. Politická jednota může odrážet společné zájmy i výhodu danou pravidly.',
    ],
    verdict: [
      'An inherited constraint on organizing could shape bargaining long after elections return. A defender of free association should question restrictions that prevent willing workers from acting together while leaving open whether they can bind dissenters. Compare newly organized plants with close failures near a membership threshold, tracking hourly pay, output and hiring as import pressure changes.',
      'Zděděné omezení sdružování mohlo utvářet vyjednávání ještě dlouho po návratu voleb. Zastánce svobody sdružování by měl zpochybnit pravidla bránící zaměstnancům ve společném jednání. Zvlášť musí posoudit, zda mohou zavázat i nesouhlasící. Srovnejme závody, kde odbory právě vznikly, s těmi, kde těsně nedosáhly požadovaného počtu členů. Při změnách tlaku dovozu sledujme hodinové mzdy, výrobu a nábor.',
    ],
    lang: 'en',
    work: 'mobilization-labor-law',
  },
  {
    id: 'care-penalty',
    title:
      'Gender (in)equality in divorce in Switzerland: Lawyers’ formal-egalitarian vs. compensatory interpretations',
    author: 'Gaëlle Aeby, Michelle Cottier, Eric D. Widmer and Bindu Sahdeva',
    year: '2024',
    journal: 'Journal of Social Welfare and Family Law 46(4), 513–533',
    doi: '10.1080/09649069.2025.2454103',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11996061/',
    format: 'text',
    version: 'published',
    fit: 'partial',
    heading: [
      'What wage should a court assume a caregiver can earn tomorrow?',
      'S jakým výdělkem může soud u pečujícího rodiče počítat po rozvodu?',
    ],
    gap: [
      'The German panel follows actual incomes around separation but cannot attribute the loss to a particular pension rule. The Swiss lawyers face a specific division of pension rights in a fictional family. Their advice reveals competing standards of fairness without showing what a former spouse can collect.',
      'Německá panelová studie sleduje skutečné příjmy kolem rozchodu, nedokáže však ztrátu připsat určitému pravidlu dělení důchodových nároků. Švýcarští právníci rozhodují o konkrétním rozdělení nároků ve smyšlené rodině. Z jejich rad poznáme rozdílné představy o spravedlnosti, nikoli částku, kterou se po rozvodu podaří vymoci.',
    ],
    locator: [
      'Figures 1 and 2, pension division and the separate maintenance scenario. The article appeared online in February 2025 in the 2024 volume.',
      'Obrázky 1 a 2 o dělení důchodových nároků a samostatném příkladu s výživným. Článek vyšel online v únoru 2025 v ročníku za rok 2024.',
    ],
    finding: [
      'Aeby and colleagues also asked Swiss divorce lawyers about a chef planning a gradual return to paid work after divorce. How much should she be expected to earn when maintenance is set? In this second scenario 86% chose a figure below her former pay. The reasons split almost evenly. Some 42% selected the answer emphasizing lost opportunities during marriage and 44% the answer emphasizing the difficulty of combining a chef’s hours with continued care.',
      'Aebyová a její kolegové se švýcarských rozvodových právníků ptali také na kuchařku, která se po rozvodu plánuje postupně vrátit do zaměstnání. S jakým jejím výdělkem by měl soud počítat při stanovení výživného? V tomto druhém příkladu volilo 86 % nižší částku než dřívější mzdu. Důvody se rozdělily téměř rovnoměrně. Odpověď zdůrazňující ztracené příležitosti za manželství zvolilo 42 % právníků a obtížné sladění směn v kuchyni s další péčí zdůraznilo 44 %.',
    ],
    limit: [
      'The chef and the computer science graduate in the pension example have different jobs, children and circumstances. The change in answers cannot isolate a preference for maintenance over pension transfers. The survey measured judgments about earning capacity, leaving actual job offers unknown.',
      'Kuchařka a absolventka informatiky z příkladu s důchody mají různá povolání, děti i podmínky. Z rozdílných odpovědí nelze vyvodit, že právníci dávají přednost výživnému před převodem důchodových nároků. Posuzovali výdělečné možnosti. Skutečné nabídky práce neznáme.',
    ],
    verdict: [
      'Treating yesterday’s wage as available today can make the caregiver pay twice for a family decision. Even a precisely written support agreement can miss that risk. Ask employers for actual offers, once with school pickup fixed and once with the other parent covering it. The difference helps separate a continuing care obligation from a skill that needs rebuilding.',
      'Kdo považuje včerejší mzdu za dosažitelnou i dnes, může pečujícího rodiče nechat za rodinné rozhodnutí zaplatit dvakrát. I přesně sepsaná dohoda o výživném může toto riziko přehlédnout. Zjistěme skutečné nabídky práce, jednou s pevnou hodinou vyzvednutí dítěte ze školy a podruhé s vyzvedáváním druhým rodičem. Rozdíl pomůže odlišit trvající povinnost pečovat od nutnosti obnovit kvalifikaci.',
    ],
    lang: 'en',
    work: 'bargaining-swiss-pension-division',
  },
  {
    id: 'labor-tax',
    title: 'Paving Streets for the Poor: Experimental Analysis of Infrastructure Effects',
    author: 'Marco Gonzalez-Navarro and Climent Quintana-Domeque',
    year: '2016',
    journal: 'Review of Economics and Statistics 98 (2), 254–267',
    doi: '10.1162/rest_a_00553',
    url: 'https://ora.ox.ac.uk/objects/uuid:619295fc-5e73-4ad7-ab54-3754572b38d6/files/md902eceffbc606170b89ea82b0277965',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'The Mexican paving experiment measures how property values and rents respond to a road. Jedwab and Moradi track how African railways reshaped the location of towns. Neither connects individual households’ compulsory workdays to their subsequent rent bills in French colonies.',
      'Mexický experiment měří, jak se po zpevnění ulice změní ceny nemovitostí a nájemné. Jedwab a Moradi sledují, jak africké železnice ovlivnily rozmístění měst. Ani jedna studie nepropojuje dny povinné práce jednotlivých domácností ve francouzských koloniích s jejich pozdějším nájemným.',
    ],
    heading: [
      'Does the comparison follow the tenant or the house?',
      'Sleduje srovnání nájemníka, nebo dům?',
    ],
    locator: [
      'Table 5, log rent row and baseline controls in the table note, plus note 25',
      'Tabulka 5, řádek s logaritmem nájemného a výchozí hodnoty v poznámce pod tabulkou, dále poznámka 25',
    ],
    finding: [
      'Of 56 eligible street projects in Mexico, 28 won the lottery and 17 of those were finished before follow-up. The published paper estimates 0.18 log points higher rent from assignment and 0.31 from completed paving using assignment as an instrument. Both use 56 rental observations. Crucially, the baseline rent belongs to whoever occupied the same dwelling in 2006. A tenant priced out before the second survey could disappear from this comparison.',
      'Z 56 způsobilých projektů úpravy ulic v Mexiku vybrali losem 28 a z nich do dalšího šetření dokončili 17. Podle publikované studie zvedlo vylosování ulice logaritmus nájemného o 0,18. U dokončené úpravy činí odhad 0,31, když autoři používají výsledek losování jako instrumentální proměnnou. Oba výpočty vycházejí z 56 pozorování nájemného. Podstatné je, že výchozí nájem platil ten, kdo v daném bytě bydlel roku 2006. Nájemník, který se kvůli zdražení odstěhoval před druhým šetřením, se tak ze srovnání mohl vytratit.',
    ],
    limit: [
      'Random assignment strengthens the comparison between streets. The estimate for completed paving additionally requires that winning the lottery affected rent only through paving. Neither estimate values the time saved by tenants or the burden of forced construction elsewhere.',
      'Náhodný výběr posiluje věrohodnost srovnání ulic. Odhad pro dokončené úpravy navíc vyžaduje, aby výsledek losování ovlivnil nájemné pouze přes zpevnění ulice. Ani jeden odhad neoceňuje čas, který nájemníci ušetřili, ani břemeno nucené práce na stavbách jinde.',
    ],
    verdict: [
      'A landlord could collect part of an improvement made by tenants who had no right to refuse the work. Higher rent alone still leaves their net loss uncertain. Trace original workers, including movers, to their next leases and jobs. Compare travel savings and earnings against compulsory days, moving costs and extra rent.',
      'Majitel mohl získat část výnosu z práce nájemníků, kteří ji nemohli odmítnout. Samotné zdražení nájmu ale ještě nedokládá jejich čistou ztrátu. Dohledávejme další nájemní smlouvy a zaměstnání původních pracovníků včetně těch, kteří se odstěhovali. Úsporu na cestách a změnu výdělků poměřme s povinně odpracovanými dny, výdaji na stěhování a zvýšeným nájmem.',
    ],
    lang: 'en',
    work: 'tenure-street-paving',
  },
  {
    id: 'austerity-slump',
    title: 'Quantifying spillovers of coordinated investment stimulus in the EU',
    author: 'Philipp Pfeiffer, Janos Varga and Jan in ’t Veld',
    year: '2023',
    journal: 'Macroeconomic Dynamics 27 (7), 1843–1865',
    doi: '10.1017/S1365100522000487',
    url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/FFCCAAA20BD98AC50A93A4F24562EAD4/S1365100522000487a.pdf/div-class-title-quantifying-spillovers-of-coordinated-investment-stimulus-in-the-eu-div.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Goujard relates trading partners’ cuts to domestic outcomes. House and colleagues simulate what might have happened with different spending paths. One more comparison is useful. How much does an estimate change if the same national plans operate together rather than in isolation?',
      'Goujard spojuje škrty obchodních partnerů s domácími výsledky. House a kolegové simulují jiné dráhy výdajů. Pomůže další srovnání. O kolik se odhad změní, pokud se stejné národní plány uskuteční společně místo odděleně?',
    ],
    heading: [
      'How much passes through the trading partner?',
      'Kolik se přenese přes obchodního partnera?',
    ],
    locator: [
      'Pfeiffer, Varga and in ’t Veld, sections 5.2–5.3, Table 3 and Graph 7',
      'Pfeiffer, Varga a in ’t Veld, oddíly 5.2–5.3, tabulka 3 a graf 7',
    ],
    finding: [
      'A model of European recovery investment puts EU output in 2026 more than 1.2% above its no-policy baseline. Add up the domestic effects of 27 separate plans while ignoring spillovers and the gain is around 0.8–0.9%. In a six-year simulation the Spanish plan alone raises Portuguese output by 0.15%. An order can travel through an intermediate supplier before reaching the final producer.',
      'Model evropských investic na podporu oživení odhaduje pro rok 2026 produkt EU o více než 1,2 % nad scénářem bez zásahu. Sečteme-li domácí dopady 27 samostatných plánů bez přeshraničních účinků, vychází přírůstek kolem 0,8 až 0,9 %. V šestileté simulaci zvyšuje samotný španělský plán portugalský produkt o 0,15 %. Zakázka se může před dosažením konečného výrobce přenést přes další dodavatele.',
    ],
    limit: [
      'These are simulated gains from investment, conditional on productive public capital, financing and monetary policy. Reversing their signs would overlook the difference between canceling new orders, cutting transfers and raising taxes during a debt crisis.',
      'Jde o simulované přínosy investic podmíněné produktivitou veřejného kapitálu, financováním a měnovou politikou. Pouhým obrácením znamének bychom přehlédli rozdíl mezi rušením nových objednávek, krácením transferů a zvyšováním daní v dluhové krizi.',
    ],
    verdict: [
      'The coordination argument gains a concrete prediction. Even a supplier selling only at home could lose orders if its domestic customer exports to a country making cuts. A market reply about resources moving to better uses needs to follow subsequent contracts and costs. Compare both direct and indirect exporters with similar bank exposure.',
      'Argument pro koordinaci dává konkrétní předpověď. I dodavatel prodávající jen doma může přijít o zakázky, pokud jeho domácí odběratel vyváží do země provádějící škrty. Tržní odpověď o přesunu zdrojů k lepšímu využití vyžaduje sledovat další smlouvy a náklady. Srovnejme přímé i nepřímé vývozce podobně závislé na bankovním financování.',
    ],
    lang: 'en',
    work: 'text-austerity-slump',
    notes: ['stimulus', 'recession'],
  },
  {
    id: 'austerity-inequality',
    title:
      'The Impacts of Benefit Sanctions: A Scoping Review of the Quantitative Research Evidence',
    author:
      'Serena Pattaro, Nick Bailey, Evan Williams, Marcia Gibson, Valerie Wells, Mark Tranmer and Chris Dibben',
    year: '2022',
    journal: 'Journal of Social Policy 51(3), 611–653',
    doi: '10.1017/S0047279421001069',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7613403/',
    format: 'text',
    version: 'accepted',
    fit: 'partial',
    heading: [
      'How many tests of a benefit penalty follow the quality of the next job?',
      'Kolik studií sankcí u dávek sleduje kvalitu dalšího zaměstnání?',
    ],
    gap: [
      'The Austrian and German studies compare eligibility durations at age cutoffs. The opposite wage responses make a universal claim about search time hard to defend. Neither measures what a claimant loses by refusing an unsuitable offer under threat of a sanction or how reliably the next job supplies hours.',
      'Rakouská a německá studie porovnávají délku nároku na podporu kolem věkových hranic. Opačné reakce mezd ztěžují obhajobu obecného závěru o délce hledání práce. Ani jedna neměří, co uchazeč ztratí odmítnutím nevhodné nabídky pod hrozbou sankce ani s kolika hodinami práce může v dalším zaměstnání počítat.',
    ],
    locator: [
      'Author manuscript, Table 4, panel a, and the section on job stability and quality.',
      'Autorský rukopis, tabulka 4, část a, a oddíl o stabilitě a kvalitě zaměstnání.',
    ],
    finding: [
      'Pattaro and colleagues classified the outcomes reported in 103 studies of benefit sanctions. Their table counts 44 results for employment and only eleven for job quality. Of those eleven, six linked sanctions to worse quality, four found no effect and one found better quality. The contrast in methods matters. Seven experimental employment results pointed upward. None of the job quality results came from an experiment.',
      'Pattaro a kolektiv roztřídili výsledky 103 studií o sankcích při pobírání dávek. Jejich tabulka uvádí 44 výsledků pro zaměstnanost a jen jedenáct pro kvalitu práce. Z těchto jedenácti spojovalo šest sankce s horší kvalitou, čtyři nezjistily žádný vliv a jeden ukázal lepší kvalitu. Důležitý je rozdíl v metodách. Sedm experimentálních výsledků ukazovalo růst zaměstnanosti. U kvality práce nepocházel z experimentu ani jediný výsledek.',
    ],
    limit: [
      'Those counts combine different programs and can include several outcomes from one study. They give no average penalty in wages. Workers facing sanctions may already have worse prospects, and a penalty for breaking a rule differs from shortening everyone’s entitlement.',
      'Počty zahrnují různé programy a mohou obsahovat několik výsledků jediné studie. Nezjistíme z nich průměrnou mzdovou ztrátu. Lidé vystavení sankcím mohli mít horší vyhlídky už dříve a postih za porušení pravidla se liší od zkrácení podpůrčí doby pro všechny.',
    ],
    verdict: [
      'A claimant who must accept the first shift gives an employer room to offer fewer guarantees. The evidence makes that risk credible without showing the employer pocketed a saving. Where enforcement changes, compare a year of payrolls, canceled shifts and employer margins. Steady hours and rising annual pay would give the case for faster entry real force.',
      'Musí-li uchazeč přijmout první směnu, zaměstnavatel si může dovolit nabídnout méně záruk. Výsledky takové riziko podporují, ale nedokládají, že úspora skončila v kapse zaměstnavatele. Tam, kde se změní vymáhání podmínek, porovnejme za rok vyplacené mzdy, zrušené směny a marže firem. Pravidelné hodiny a růst ročního výdělku by výrazně podpořily argument pro rychlejší nástup.',
    ],
    lang: 'en',
    work: 'text-austerity-inequality',
    notes: ['workers', 'inequality', 'unemployment-insurance'],
  },
  {
    id: 'marx-history',
    title:
      'Local adaptation strategies in semi-arid regions: study of two villages in Karnataka, India',
    author: 'Ruth Kattumuri, Darshini Ravindranath and Tashina Esteves',
    year: '2017',
    journal: 'Climate and Development 9 (1), 36–49',
    doi: '10.1080/17565529.2015.1067179',
    url: 'https://researchonline.lse.ac.uk/id/eprint/64057/1/Climate%20resilience%20in%20India.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    gap: [
      'Deininger and colleagues link rainfall shocks and land transactions in India. Carter and Olinto show how poorer Paraguayan farmers changed what they invested in after gaining stronger rights. Neither tracks which productive assets a family would sacrifice if its land were protected from creditors.',
      'Deininger a jeho kolegové zkoumají souvislost mezi výkyvy srážek a obchody s půdou v Indii. Carter a Olinto ukazují, jak se po posílení vlastnických práv změnilo složení investic chudších paraguayských zemědělců. Ani jedna práce nesleduje, kterého výrobního majetku by se rodina vzdala, kdyby její pozemek byl před věřiteli chráněn.',
    ],
    heading: [
      'What can a land registry miss after a drought?',
      'Co po suchu nevyčteme z pozemkové knihy?',
    ],
    locator: [
      'Accepted manuscript, study design and page 16, subsection viii on distress sales',
      'Přijatý rukopis, popis výzkumu a strana 16, pododdíl viii o prodejích v tísni',
    ],
    finding: [
      'In summer 2013 the researchers surveyed every household in two villages in Karnataka and held group discussions. In Gundlapalli 38% of households reported selling livestock in distress during the preceding five years. In Saddapalli the share was 33%. Some also drew on standing timber. The shares reporting distress sales of trees were 13% and 12%, respectively. A land registry could show unchanged ownership while farms lost animals and trees that took years to raise.',
      'V létě 2013 výzkumnice oslovily všechny domácnosti ve dvou vesnicích v indické Karnátace a uspořádaly skupinové rozhovory. V Gundlapalli uvedlo 38 % domácností, že v uplynulých pěti letech v tísni prodaly dobytek. V Saddapalli to bylo 33 %. Další rezervou bylo dřevo. Prodej stromů v tísni uvedlo v první obci 13 % a ve druhé 12 % domácností. V pozemkové knize se majitelé nemuseli změnit, přesto mohla hospodářství přijít o zvířata a stromy, do nichž po léta investovala.',
    ],
    limit: [
      'The villages were chosen for their agricultural conditions. Recalled sales do not identify their order, whether the same households sold both assets, or whether lenders could seize land. The survey offers a measure of vulnerability rather than a comparison of mortgage laws.',
      'Výzkumnice vybraly vesnice podle zemědělských podmínek. Ze vzpomínek na prodeje nezjistíme jejich pořadí ani to, zda stejná domácnost prodala obojí či zda věřitelé mohli zabavit půdu. Šetření ukazuje zranitelnost rodin, rozdíly v zástavním právu nezkoumá.',
    ],
    verdict: [
      'Keeping communal land beyond a creditor’s reach can protect the means of recovery. But a ban on pledging it could also force sales of livestock that a small loan would have saved. Following the same families into the next good season, compare restored production and retained access to land under both rules.',
      'Pokud na společně užívanou půdu věřitel nedosáhne, může rodině zůstat základ pro obnovu hospodářství. Zákaz zástavy ji ale také může přimět k prodeji dobytka, který by jí díky malé půjčce zůstal. Sledujme tytéž rodiny do příští dobré sklizně a v obou režimech porovnejme obnovu produkce i to, komu zůstal přístup k půdě.',
    ],
    lang: 'en',
    work: 'text-marx-history',
    notes: ['exclusion', 'ownership', 'commons'],
  },
  {
    id: 'lenin-retreat',
    title: 'Организация работы по продналогу в Петроградской губернии в 1921 г.',
    author: 'Евгения Николаевна Старовойтова',
    year: '2020',
    journal: 'Манускрипт 13 (10), 68–72',
    doi: '10.30853/manuscript.2020.10.13',
    url: 'https://www.gramota.net/articles/issn_2618-9690_2020_10_13.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    lang: 'ru',
    gap: [
      'Khodyakov documents shortfalls against ration norms. Ryu shows why workers outside priority factories contested the rules. Both address distribution after procurement. To judge whether a predictable tax could support the same workers, first check whether local collectors raised what the food committee expected.',
      'Choďakov dokládá, že dodávky zaostávaly za přídělovými normami. Ryu vysvětluje, proč dělníci mimo zvýhodněné závody pravidla zpochybňovali. Oba zkoumají rozdělování po výběru dávek. Abychom posoudili, zda by předvídatelná daň uživila tytéž dělníky, ověřme nejprve, kolik se místním výběrčím podařilo z plánovaného množství vybrat.',
    ],
    heading: [
      'How much of the new levy did Petrograd collect?',
      'Kolik se v Petrohradské gubernii vybralo na nové dani?',
    ],
    locator: [
      'Russian full text, pp. 70–71, provincial food committee returns and the inspectorate’s staffing assessment.',
      'Plné znění v ruštině, s. 70–71, výkazy guberniálního zásobovacího výboru a hodnocení personálu inspektorátem.',
    ],
    finding: [
      'Starovoitova reconstructs the Petrograd province food committee’s transition to a tax in kind in 1921. Grain collections reached 84% of the target, the only levy she reports above half. Egg collections reached 43.4% even after officials roughly halved the target. Staff needed to explain the legal basis of each demand. The inspectorate judged 35–40% of inspectors inadequately trained for tax work. A levy fixed on paper still required local knowledge and trained staff.',
      'Starovojtovová rekonstruuje přechod zásobovacího výboru Petrohradské gubernie k naturální dani roku 1921. Výběr obilí dosáhl 84 % plánu. Jako jediný z uvedených odvodů překročil polovinu. U vajec se vybralo 43,4 %, ačkoli úřady plán snížily zhruba na polovinu. Pracovníci museli každý požadavek právně zdůvodnit. Inspektorát považoval 35–40 % inspektorů za nedostatečně připravené na daňovou práci. I předem stanovená dávka vyžadovala znalost místních poměrů a vyškolený personál.',
    ],
    limit: [
      'The denominator is the provincial target. It gives neither the share of the harvest taken nor the share of calories supplied to the city. Eggs and grain had different collection problems. The study does not reconstruct household meals.',
      'Základem výpočtu je plán gubernie. Neudává podíl odebrané úrody ani podíl kalorií dodaných městu. Sběr vajec měl jiné potíže než výběr obilí. Studie nerekonstruuje jídelníček domácností.',
    ],
    verdict: [
      'An emergency planner has a real objection to promising bread against the entire assessment. A fixed levy still leaves a farmer a reason to produce the next sack. Compare actual receipts after transport losses with the minimum ration bill, then check whether allowing extra purchases closed the gap without stripping farms of seed.',
      'Plánovač v nouzi má dobrý důvod neslibovat chléb podle celého daňového předpisu. Pevná dávka přesto ponechává zemědělci motivaci vypěstovat další pytel obilí. Porovnejme skutečné příjmy po odečtení přepravních ztrát s potřebou pro nejnižší příděly. Pak ověřme, zda povolení dalších nákupů pokrylo rozdíl, aniž hospodářství přišla o osivo.',
    ],
  },
  {
    id: 'real-socialism',
    title:
      'Multi-stakeholder Governance in Cooperative Organizations: Toward a New Framework for Research?',
    author: 'Catherine Leviten-Reid and Brett Fairbairn',
    year: '2011',
    journal: 'Canadian Journal of Nonprofit and Social Economy Research 2 (2), 25–36',
    doi: '10.22230/cjnser.2011v2n2a78',
    url: 'https://library.uniteddiversity.coop/Cooperatives/Multi-Stakeholder_Co-ops/Multi-stakeholder_Governance_in_Cooperative_Organizations.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'The Québec cases show that groups with different interests can govern together. Arando and colleagues compare sales and satisfaction across Eroski stores. A working board and rising sales leave the most difficult allocation question open. Who speaks for an outside group that loses access to equipment?',
      'Québecké případy ukazují, že skupiny s různými zájmy mohou rozhodovat společně. Arandová a její tým srovnávají tržby a spokojenost v prodejnách Eroski. Ani fungující představenstvo a rostoucí tržby neřeší nejtěžší otázku přidělování. Kdo hájí skupinu zvenčí, která přijde o přístup k zařízení?',
    ],
    heading: [
      'Which seat belongs to someone who both makes and uses the product?',
      'Kam patří hlas člověka, který výrobek vyrábí i užívá?',
    ],
    locator: [
      'Pages 27 and 33, Québec representation rules and the review of Chagnon’s findings on dual membership.',
      'Strany 27 a 33, pravidla zastoupení v Québecu a shrnutí poznatků o dvojím členství z průzkumu Jocelyne Chagnonové.',
    ],
    finding: [
      'Leviten-Reid and Fairbairn describe Québec rules requiring at least one director from each participating membership group. They also report a survey finding that roughly one in five cooperatives of this kind had people who belonged as both workers and consumers, with bylaws silent about their dual role. Consider a machinist who also needs a pump at home. Representing the factory and representing pump users might lead her to cast different votes.',
      'Leviten-Reidová a Fairbairn popisují québecká pravidla vyžadující alespoň jednoho člena představenstva z každé zastoupené skupiny členů. Podle průzkumu, který citují, mělo zhruba každé páté družstvo tohoto typu členy v roli pracovníků i spotřebitelů, aniž stanovy jejich dvojí postavení řešily. Představme si zaměstnankyni továrny, která doma potřebuje čerpadlo. Jako zástupkyně továrny by možná hlasovala jinak než jako zástupkyně uživatelů čerpadel.',
    ],
    limit: [
      'The reported share counts organizations. The share of individual members in both roles is unknown. Overlapping roles could facilitate compromise. A gap in written rules does not establish double voting, abuse or a failure to represent users. None of these cases reproduces Soviet investment planning.',
      'Podíl se počítá z organizací. Kolik členů má obě role, nevíme. Překryv rolí může usnadnit dohodu. Mezera ve stanovách nedokládá dvojí hlasování, zneužití ani zanedbání zájmů uživatelů. Žádný z případů nereprodukuje sovětské plánování investic.',
    ],
    verdict: [
      'Joint control can give people affected by production a voice beyond their workplace. To test its reach, publish how delegates with overlapping interests are chosen and who can challenge a vote. A losing group that can raise funds and rent a substitute elsewhere has a practical remedy even if its delegate never wins a majority.',
      'Společné řízení může dát lidem dotčeným výrobou hlas i mimo vlastní pracoviště. Abychom zjistili, kam až tento vliv sahá, zveřejněme pravidla výběru delegátů s více zájmy a určeme, kdo může hlasování napadnout. Skupina, která si může opatřit peníze a pronajmout náhradu jinde, má praktické východisko, i kdyby její zástupce nikdy nezískal většinu.',
    ],
    lang: 'en',
    work: 'transitions-quebec',
  },
  {
    id: 'cuba-health',
    title:
      'Risk Protection, Service Use, and Health Outcomes under Colombia’s Health Insurance Program for the Poor',
    author: 'Grant Miller, Diana Pinto and Marcos Vera-Hernández',
    year: '2013',
    journal: 'American Economic Journal: Applied Economics 5 (4), 61–91',
    doi: '10.1257/app.5.4.61',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4208673/',
    format: 'text',
    version: 'accepted',
    fit: 'analogy',
    gap: [
      'The Cuban household survey includes people missing a diagnosis. The Colombian insurance study compares financial exposure around an eligibility cutoff. Neither follows the same Cuban families from steady employment through an income loss. They help specify what such a follow-up would need to measure.',
      'Kubánské šetření domácností zahrnuje i lidi bez diagnózy. Kolumbijská studie pojištění srovnává finanční riziko v okolí hranice nároku. Ani jedna nesleduje stejné kubánské rodiny od pravidelného zaměstnání po výpadek příjmu. Pomáhají určit, co by takové sledování mělo měřit.',
    ],
    heading: [
      'Does a narrower range of bills mean a safer household budget?',
      'Znamenají menší rozdíly v účtech větší jistotu pro rodinný rozpočet?',
    ],
    locator: [
      'Author manuscript, construction of the spending measure immediately before figure 3 and table 3, panel A, columns 3 and 4.',
      'Autorský rukopis, konstrukce ukazatele výdajů bezprostředně před grafem 3 a tabulka 3, část A, sloupce 3 a 4.',
    ],
    finding: [
      'Miller and colleagues calculated how far each person’s spending lay from average spending among people with the same enrollment status, counting departures in either direction. Near the reconstructed Colombian eligibility thresholds, crossing to the eligible side raised enrollment by an estimated 26 percentage points. Using that shift, the authors found less dispersion in hospital payments among the insured. For outpatient spending the corresponding estimate was statistically inconclusive. The two types of care also had different reporting periods.',
      'Miller a jeho kolegové vypočítali, o kolik se výdaje každého člověka lišily od průměru jeho skupiny podle účasti v programu. Započítali odchylky oběma směry. U lidí těsně splňujících rekonstruované podmínky nároku na kolumbijské pojištění byla účast odhadem o 26 procentních bodů vyšší než u lidí, kteří je těsně nesplnili. Pomocí tohoto rozdílu autoři zjistili menší rozptýlení plateb za hospitalizaci u pojištěných. Odhad pro ambulantní péči byl statisticky neprůkazný. Výdaje za oba druhy péče se navíc zjišťovaly za různě dlouhá období.',
    ],
    limit: [
      'A comparison across people cannot measure how one family’s bills fluctuate from month to month. Low spending may mean good insurance, an inexpensive illness or care forgone. The result applies most closely to people whose enrollment depended on eligibility.',
      'Srovnání mezi lidmi neměří, jak jedné rodině kolísají výdaje mezi měsíci. Nízké platby mohou znamenat dobré pojištění, levnou léčbu i péči, které se člověk vzdal. Výsledek platí především pro ty, u nichž rozhodl o účasti vznik nároku.',
    ],
    verdict: [
      'Social insurance can offer valuable protection even before average survival improves. A voluntary alternative should show that protection continues after contributions stop. Compare refill gaps, unpaid bills and travel costs after a common income shock. Include families with zero spending and check directly whether they went without needed treatment.',
      'Sociální pojištění může nabídnout cennou ochranu ještě před zlepšením průměrných vyhlídek na přežití. Dobrovolná alternativa by měla ukázat, že ochrana trvá i po zastavení plateb příspěvků. Po společném výpadku příjmů porovnejme přerušení dodávek léků, nezaplacené účty a náklady na cestu. Zahrňme rodiny s nulovými výdaji a přímo ověřme, zda jim nechyběla potřebná léčba.',
    ],
    lang: 'en',
    work: 'transitions-colombia',
  },
  {
    id: 'lange-prices',
    title: 'Can Market Participants Report Their Preferences Accurately (Enough)?',
    author: 'Eric Budish and Judd B. Kessler',
    year: '2022',
    journal: 'Management Science 68 (2), 1107–1130',
    doi: '10.1287/mnsc.2020.3937',
    url: 'https://ericbudish.org/files/Can-Market-Participants-Report-Their-Preferences-Accurately-Enough.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Course Match assigns combinations without cash. The auction experiment shows that package bidding can reduce losses on incomplete sets. Both mechanisms rely on bids expressing what people want. A workshop may sincerely misstate its requirements even if the deposit makes deliberately inflated orders costly.',
      'Course Match přiděluje kombinace bez peněz. Aukční experiment ukazuje, že nabídky za sady mohou snížit ztráty z neúplných souborů. Oba mechanismy spoléhají na to, že nabídky vyjadřují skutečné potřeby. Dílna je může neúmyslně uvést chybně, i když záloha zdražuje úmyslné nadsazování objednávek.',
    ],
    heading: [
      'Would you choose what your own bid recommends?',
      'Zvolili byste to, co doporučuje vaše vlastní nabídka?',
    ],
    locator: [
      'Budish and Kessler, sections 2.1, 2.5 and 3.1, Table 1B',
      'Budish a Kessler, oddíly 2.1, 2.5 a 3.1, tabulka 1 část B',
    ],
    finding: [
      'Wharton recruited 132 MBA students to allocate course schedules in a laboratory. Researchers used the submitted preferences to predict which of two schedules a student would choose separately. For the 126 participants with comparison data, 84.41% of 1,661 comparisons agreed with the prediction. Agreement rose to 92.11% for strongly preferred alternatives. These are shares of choices. The same person could answer several questions.',
      'Škola Wharton získala pro laboratorní přidělování rozvrhů 132 studentů MBA. Z ohlášených preferencí badatelé předpovídali, který ze dvou rozvrhů by si student při samostatné volbě vybral. U 126 účastníků se srovnávacími údaji odpovídalo předpovědi 84,41 % z 1 661 porovnání. Při výrazné preferenci dosáhla shoda 92,11 %. Jde o podíly voleb. Jeden člověk mohl odpovídat vícekrát.',
    ],
    limit: [
      'An inconsistency could reflect a difficult interface, a change of mind or a mistake in the separate comparison. Students faced no uncertain repair orders and no cancellation deposits. The experiment cannot turn the discrepancy into a rate of deliberate deception.',
      'Nesoulad může vzniknout kvůli složitému rozhraní, změně názoru či omylu při samostatné volbě. Studenti neřešili nejisté zakázky ani storno zálohy. Z rozdílu nelze vypočítat podíl úmyslných klamání.',
    ],
    verdict: [
      'A market socialist can reasonably demand a chance to improve the reporting form. Let mechanics compare the proposed allocation with concrete alternatives before committing points. Then randomize the cancellation penalty. If the preview improves urgent repairs more than the penalty does, some supposed dishonesty was a problem of expressing local knowledge.',
      'Tržní socialista může oprávněně požadovat možnost vylepšit formulář. Nechme mechaniky porovnat navržené rozdělení s konkrétními alternativami ještě před závazným vydáním bodů. Poté náhodně měňme storno poplatek. Zlepší-li náhled vyřizování naléhavých oprav více než sankce, část domnělé nepoctivosti spočívala v obtížném vyjádření místních znalostí.',
    ],
    lang: 'en',
    work: 'text-lange-prices',
    notes: ['market-socialism', 'calculation'],
  },
  {
    id: 'tito-enterprises',
    title: 'Wages, Employment, and Capital in Capitalist and Worker-Owned Firms',
    author: 'John Pencavel, Luigi Pistaferri and Fabiano Schivardi',
    year: '2006',
    journal: 'Industrial & Labor Relations Review 60 (1), 23–44',
    doi: '10.1177/001979390606000102',
    url: 'https://www.researchgate.net/profile/Fabiano-Schivardi/publication/5119639_Wages_Employment_and_Capital_in_Capitalist_and_Worker-Owned_Firms/links/09e4150927bb5b65ee000000/Wages-Employment-and-Capital-in-Capitalist-and-Worker-Owned-Firms.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Pencavel and colleagues compare fluctuations in Italian employment and wages. Dean compares the survival of rescued Uruguayan enterprises with other firms. A surviving enterprise may still dismiss its newest hires. Neither comparison establishes which Yugoslav workers enjoyed security or which households paid for it.',
      'Pencavel a jeho kolegové srovnávají výkyvy zaměstnanosti a mezd v Itálii. Dean porovnává přežití zachráněných uruguayských podniků s jinými firmami. I přeživší podnik může propustit nejnovější zaměstnance. Ani jedno srovnání neurčuje, kteří pracovníci v Jugoslávii získali jistotu a které domácnosti ji zaplatily.',
    ],
    heading: [
      'How much did jobs move when sales surprised the firm?',
      'Jak zaměstnanost reagovala na nečekanou změnu tržeb?',
    ],
    locator: [
      'Table 5, p. 39, columns A and B, product market shock at sample means. See also the interpretation on p. 41.',
      'Tabulka 5, s. 39, sloupce A a B, odhad reakce na tržní šok při průměrných hodnotách vzorku. Výklad také na s. 41.',
    ],
    finding: [
      'Pencavel, Pistaferri and Schivardi measure a temporary market shock by the gap between a firm’s actual and predicted real sales in logarithms. Their estimates for Italy in 1982–94 imply that a 1% positive surprise went with about 0.38% more employment in conventional firms and 0.27% more in cooperatives, evaluated at sample means. The model estimates how employment responds. It does not count jobs saved in a particular downturn.',
      'Pencavel, Pistaferri a Schivardi měří přechodný tržní šok rozdílem mezi logaritmem skutečných a předpovězených reálných tržeb podniku. Z italských údajů za léta 1982–1994 při průměrných hodnotách vzorku odhadují, že když tržby převýšily očekávání o 1 %, bývala zaměstnanost vyšší přibližně o 0,38 % v běžných firmách a o 0,27 % v družstvech. Jde o reakce odvozené z modelu. Počet míst zachráněných při konkrétním propadu studie takto nesčítá.',
    ],
    limit: [
      'An unexpected sale is partly a result of how many people a firm employs. The estimate can therefore mix cause and response. The equations also condition on wages, one of the ways a cooperative may absorb losses.',
      'Nečekaný růst tržeb může zčásti záviset na tom, kolik lidí podnik zaměstnává. Odhad tak může směšovat příčinu s reakcí. Rovnice navíc zohledňují mzdy, jejichž změnou může družstvo část ztrát vstřebat.',
    ],
    verdict: [
      'A smaller response is consistent with workers protecting one another in recessions. It also suggests fewer openings when orders recover. A voluntary cooperative can choose that bargain. To evaluate a system of councils, track failed applicants and temporary workers as well as members and ask whether an independent employer can borrow to hire them.',
      'Slabší reakce odpovídá možnosti, že se pracovníci v recesi navzájem chrání. Naznačuje také méně volných míst při obnově zakázek. Dobrovolné družstvo takovou dohodu uzavřít může. Při hodnocení soustavy rad sledujme vedle členů i neúspěšné uchazeče a dočasné pracovníky. Může si nezávislý zaměstnavatel půjčit na jejich přijetí?',
    ],
    lang: 'en',
    work: 'institutions-job-stability',
  },
  {
    id: 'prague-reform',
    title: 'Samosprávný socialismus v československém průmyslu, 1968–1969',
    author: 'Jakub Šlouf',
    year: '2020',
    journal: 'Soudobé dějiny 27 (1), 9–57',
    doi: '10.51134/sod.2020.001',
    url: 'https://sd.usd.cas.cz/pdfs/sod/2020/01/01.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'direct',
    lang: 'cs',
    gap: [
      'Pravda follows changing constituencies for workplace councils. Šlouf traces the reversal of a personnel decision inside Škoda. Both illuminate political support. To tell whether a council could constrain a ministry, we need to see who could still act once that support disappeared.',
      'Pravda sleduje, kdo postupně podporoval podnikové rady. Šlouf rekonstruuje zvrat v personálním rozhodnutí uvnitř Škodovky. Oba objasňují politickou podporu rad. Máme-li zjistit, zda rada mohla omezit moc ministerstva, potřebujeme vědět, kdo mohl jednat i po ztrátě této podpory.',
    ],
    heading: [
      'Who approved the council’s final explanation?',
      'Kdo schválil poslední vysvětlení podnikové rady?',
    ],
    locator: [
      'Pages 54–55, notes 223–232, especially the November meeting in Plzeň and the comparison with Sázavan.',
      'Strany 54–55, poznámky 223–232, zejména listopadové jednání v Plzni a srovnání se Sázavanem.',
    ],
    finding: [
      'Šlouf’s archival reconstruction follows the Škoda council beyond the October change of director. On 11 November 1969 it decided to dissolve itself. Its presidium brought an explanatory resolution already approved by the regional party committee. Eight members refused to endorse the text and were outvoted. In Zruč nad Sázavou the Sázavan council had dissolved in October as reformist allies came under pressure and the director of the larger industrial grouping ignored the council.',
      'Šloufova rekonstrukce z archivních pramenů sleduje podnikovou radu Škodovky i po říjnové výměně ředitele. Dne 11. listopadu 1969 se rada rozhodla rozpustit. Předsednictvo přineslo vysvětlující rezoluci, kterou už schválil krajský výbor KSČ. Osm členů se s textem odmítlo ztotožnit a ostatní je přehlasovali. Ve Zruči nad Sázavou se rada Sázavanu rozpustila už v říjnu, když se její reformní spojenci dostali pod tlak a ředitel nadřazené výrobní hospodářské jednotky radu ignoroval.',
    ],
    limit: [
      'The recorded disagreement concerns the wording of a resolution. It gives no tally of how many wanted the council to continue. Both enterprises experienced the same political reversal, so neither provides an unaffected comparison.',
      'Doložený nesouhlas se týkal znění rezoluce. Neříká, kolik členů chtělo v činnosti rady pokračovat. Oba podniky zasáhl stejný politický zvrat, takže ani jeden neposkytuje srovnání s nezasaženým závodem.',
    ],
    verdict: [
      'A socialist can reasonably argue that suppressing elected bodies cut short an experiment in accountability. The episodes also show how little protection a vote provided once officials stopped cooperating. Look for an appeal that forced a superior to implement a disputed appointment or release funds. That would demonstrate authority beyond the goodwill of a temporary ally.',
      'Socialista může oprávněně namítnout, že potlačení volených orgánů předčasně ukončilo pokus o veřejnou kontrolu vedení. Případy také ukazují, jak malou ochranu poskytovalo hlasování, když úředníci přestali spolupracovat. Hledejme odvolání, které přimělo nadřízený orgán prosadit sporné jmenování nebo uvolnit prostředky. To by doložilo pravomoc přesahující dobrou vůli dočasného spojence.',
    ],
    work: 'institutions-slouf-skoda',
  },
  {
    id: 'warlords',
    title:
      'The effects of legal representation on tenant outcomes in housing court: Evidence from New York City’s Universal Access program',
    author: 'Mike Cassidy and Janet Currie',
    year: '2023',
    journal: 'Journal of Public Economics 222, 104844',
    doi: '10.1016/j.jpubeco.2023.104844',
    url: 'https://miketcassidy.com/files/cassidy-currie-2023-evictions-jpube.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    heading: [
      'How many evictions could an independent lawyer prevent?',
      'Kolika vystěhováním mohl nezávislý právník zabránit?',
    ],
    gap: [
      'In Milwaukee an official penalty encouraged landlords to deter calls for help. New York lawyers helped tenants defend possession. Both studies concern the risk of losing a home. Neither tests whether tenants can contest a search by the owner’s contractor without needing the owner’s consent.',
      'V Milwaukee vedla hrozba úřední sankce pronajímatele k tomu, aby nájemníky odrazovali od volání o pomoc. V New Yorku pomáhali právníci nájemníkům bránit právo užívat byt. Obě studie se týkají rizika ztráty domova. Ani jedna nezkoumá, zda se lze bez souhlasu majitele bránit prohlídce provedené jeho ostrahou.',
    ],
    locator: [
      'Page 14, Table 3, columns 2 and 4, and the discussion of the effect across all cases.',
      'Strana 14, tabulka 3, sloupce 2 a 4 a rozbor dopadu na všechny případy.',
    ],
    finding: [
      'Cassidy and Currie analyzed 727,692 New York housing court cases. As the legal aid program reached each postal district, the share of cases with tenant counsel rose by an estimated 12.4 percentage points. The probability of an eviction warrant being executed fell by about one point across all cases. For tenants who gained counsel because of the rollout, the estimated reduction was 8.4 points. The estimates answer different questions about the reach and effectiveness of representation.',
      'Cassidy a Currieová analyzovali 727 692 soudních sporů o bydlení v New Yorku. Při zavádění právní pomoci v jednotlivých poštovních obvodech vzrostl podíl případů, kdy měl nájemník právníka, odhadem o 12,4 procentního bodu. Pravděpodobnost uskutečnění nařízeného vystěhování klesla ve všech případech dohromady zhruba o jeden bod. U nájemníků, kteří díky programu získali právníka, činil odhadovaný pokles 8,4 bodu. Rozdíl mezi odhady ukazuje, proč je třeba odlišit dosah právní pomoci od její účinnosti.',
    ],
    limit: [
      'The larger estimate assumes that the program changed eviction through access to lawyers. Comparing repeated cases at the same address reduced the estimate to 5.8 points and made it statistically uncertain. That comparison also excludes many addresses.',
      'Větší odhad předpokládá, že program ovlivnil vystěhování prostřednictvím právního zastoupení. Při porovnání opakovaných případů na téže adrese se odhad snížil na 5,8 bodu a byl statisticky nejistý. Z takového srovnání ovšem mnoho adres vypadne.',
    ],
    verdict: [
      'A right on paper buys little if only a landlord can afford to invoke it. A tenant union could pool legal expenses independently of the patrol contract. The New York results give that proposal a reason to exist, while raising a question for its backers. Would the fund represent the person who could never afford to join?',
      'Právo na papíře je málo platné, může-li si jeho uplatnění dovolit jen pronajímatel. Sdružení nájemníků by mohlo společně hradit právní výdaje nezávisle na smlouvě s ostrahou. Výsledky z New Yorku takovému návrhu dávají smysl, zároveň ale kladou jeho zastáncům otázku. Zaplatil by fond zastoupení i tomu, kdo si členství nikdy nemohl dovolit?',
    ],
    lang: 'en',
    work: 'livelihoods-tenant-lawyers',
  },
  {
    id: 'swedish-funds',
    title: 'Shareholder Engagement on Environmental, Social, and Governance Performance',
    author: 'Tamas Barko, Martijn Cremers and Luc Renneboog',
    year: '2022',
    journal: 'Journal of Business Ethics 180, 777–812',
    doi: '10.1007/s10551-021-04850-z',
    url: 'https://link.springer.com/content/pdf/10.1007/s10551-021-04850-z.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Swedish nomination committees can settle disagreements before a meeting. The British fund’s confidential records show how easily public votes miss such work. A separate difficulty is defining what a fund won. A manager can answer questions without changing a single employment decision.',
      'Švédské nominační výbory mohou urovnat neshody před valnou hromadou. Neveřejné záznamy britského fondu ukazují, jak snadno tato práce uniká při sledování hlasování. Samostatnou obtíží je vymezit úspěch fondu. Vedení může zodpovědět dotazy beze změny jediného rozhodnutí o zaměstnancích.',
    ],
    heading: ['What counted as a concession?', 'Co se počítalo jako ústupek?'],
    locator: [
      'Barkó, Cremers and Renneboog, Table 1A and the example of palm oil disclosure',
      'Barkó, Cremers a Renneboog, tabulka 1 část A a příklad zveřejnění údajů o palmovém oleji',
    ],
    finding: [
      'An international activist fund recorded 847 cases. Around 60% closed successfully by the fund’s criteria. In one example an investor asked about palm oil. The firm explained that it already used very little and bought from sustainable sources, then published the information. The fund secured disclosure. Counting that case as a change in purchasing would give the same intervention credit twice.',
      'Mezinárodní aktivistický fond zaznamenal 847 případů. Podle kritérií fondu skončilo asi 60 % úspěšně. V jednom případě se investor ptal na palmový olej. Firma vysvětlila, že už nyní spotřebovává velmi málo a nakupuje z udržitelných zdrojů, a pak údaje zveřejnila. Fond prosadil zveřejnění. Započteme-li i změnu nákupu, připíšeme témuž zásahu zásluhu dvakrát.',
    ],
    limit: [
      'The fund chose its targets and evaluated its own requests. This success rate cannot measure the causal effect of holding shares, let alone the leverage of Sweden’s wage-earner funds in a contested merger. Disclosure may still help workers negotiate later.',
      'Fond si vybíral cíle a vyhodnocoval vlastní požadavky. Tato úspěšnost nezměří kauzální účinek držby akcií, tím méně vliv švédských zaměstnaneckých fondů při sporné fúzi. Zveřejnění údajů přesto může pracovníkům pomoci při dalším vyjednávání.',
    ],
    verdict: [
      'The socialist argument about influence before a vote deserves a search through correspondence. Separate access to information, revised terms and actual payments. A union may win the first without the second. A promise of severance becomes materially different for workers when it survives a change of owner and reaches their bank accounts.',
      'Socialistický argument o vlivu před hlasováním si zaslouží průzkum korespondence. Rozlišme přístup k informacím, změnu podmínek a skutečné platby. Odbory mohou získat první bez druhého. Pro zaměstnance má slib odstupného jinou váhu, když přečká změnu vlastníka a peníze dorazí na účet.',
    ],
    lang: 'en',
    work: 'text-swedish-funds',
    notes: ['inequality', 'workers'],
  },
  {
    id: 'atlantic-slavery',
    title: 'Cotton, climate and colonialism in Dharwar, western India, 1840–1880',
    author: 'Sandip Hazareesingh',
    year: '2012',
    journal: 'Journal of Historical Geography 38 (1), 1–17',
    doi: '10.1016/j.jhg.2011.10.003',
    url: 'https://oro.open.ac.uk/30685/12/Hazareesingh-final.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    gap: [
      'Hanlon’s two studies follow different British responses to the same American Civil War shock, invention in textile machinery and slower growth in cotton towns. The timing of both responses depends partly on how much alternative cotton farmers abroad could already supply when the war began.',
      'Obě Hanlonovy studie sledují různé britské reakce na stejný otřes za americké občanské války, totiž inovace textilních strojů a pomalejší růst bavlnářských měst. Rychlost obou reakcí závisela zčásti na tom, kolik náhradní bavlny mohli zahraniční pěstitelé dodávat už na začátku války.',
    ],
    heading: [
      'How much of India’s response was already under way in 1861?',
      'Co už indičtí pěstitelé zvládli před rokem 1861?',
    ],
    locator: [
      'Accepted manuscript, section on the decade of New Orleans cotton, notes 83–87',
      'Přijatý rukopis, oddíl o desetiletí bavlny New Orleans, poznámky 83–87',
    ],
    finding: [
      'Hazareesingh traces experiments with an American cotton variety in Dharwar through colonial reports and local cultivation figures. Between 1851 and 1861 the area planted with New Orleans cotton rose from 31,668 to 191,026 acres. Local mechanics helped develop a gin suited to the fibre, patented in 1856. Larger cultivators in relatively moist southern districts led the expansion. Lancashire mills looking for substitutes in wartime inherited a decade of work on seeds, processing and transport.',
      'Hazareesingh sleduje pokusy s americkou odrůdou v Dhárváru pomocí koloniálních zpráv a místních údajů o osevních plochách. Mezi lety 1851 a 1861 vzrostla výměra bavlníku odrůdy New Orleans z 31 668 na 191 026 akrů. Místní mechanici pomohli vyvinout vyzrňovací stroj vhodný pro tuto odrůdu, patentovaný roku 1856. V čele rozmachu stáli větší pěstitelé z vlhčích oblastí na jihu. Lancashirské přádelny shánějící za války náhradu tak těžily z deseti let práce s osivem, zpracováním a dopravou.',
    ],
    limit: [
      'Acreage measures planting, not fibre delivered at a specified price and quality. This district benefited from colonial investment and unusual growing conditions. Its experience cannot supply the cost of obtaining equivalent cotton from free producers during the first wave of mechanization.',
      'Z osevní plochy nevyčteme, kolik vlákna pěstitelé dodali za určitou cenu a v požadované jakosti. Oblast těžila z koloniálních investic a výjimečných podmínek pro pěstování. Její zkušenost neurčuje, kolik by srovnatelná bavlna od svobodných pěstitelů stála v první vlně mechanizace.',
    ],
    verdict: [
      'Quick substitution in the 1860s is weak evidence against an earlier bottleneck. Much of the preparation had already happened. Yet the same history shows suppliers responding before an emergency. The stronger necessity claim depends on whether earlier price incentives could have financed comparable adaptation soon enough to keep the first mills expanding.',
      'Rychlé nahrazení dodávek v šedesátých letech 19. století sotva vyvrací dřívější nedostatek vhodné suroviny. Velká část příprav už proběhla. Zároveň je ale vidět, že dodavatelé reagovali i před krizí. Tvrzení o nezbytnosti otroctví proto závisí na tom, zda by dřívější cenové pobídky zaplatily podobné úpravy dost včas, aby první přádelny mohly dál růst.',
    ],
    lang: 'en',
    work: 'text-atlantic-slavery',
    notes: ['historical-comparison', 'restitution', 'exploitation'],
  },
  {
    id: 'congo-concessions',
    title:
      'When it’s the slaves that pay: In search of a fair due diligence cost distribution in conflict mineral supply chains',
    author: 'Martin C. Schleper, Constantin Blome, Mark Stevenson, Matthias Thürer and Iu Tusell',
    year: '2022',
    journal: 'Transportation Research Part E: Logistics and Transportation Review 164, 102801',
    doi: '10.1016/j.tre.2022.102801',
    url: 'https://pure.au.dk/ws/files/356638956/When_it_s_the_slaves_that_pay.AM.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'analogy',
    gap: [
      'Berman and colleagues connect mineral prices to conflict near African mines. Parker and Vadheim trace shifts in militia activity after US disclosure rules. Both studies concern modern minerals. Neither follows the cost of complying with a buyer’s requirements back to the people doing the work.',
      'Berman a jeho kolegové dávají do souvislosti ceny nerostů a konflikty poblíž afrických dolů. Parker a Vadheim sledují změny v činnosti milicí po zavedení amerických pravidel pro zveřejňování informací. Obě práce se týkají novodobé těžby. Ani jedna nedohledává, jak náklady na splnění požadavků odběratele dopadly na samotné pracovníky.',
    ],
    heading: [
      'Who pays when a buyer demands proof of origin?',
      'Kdo zaplatí, když odběratel požaduje doklady o původu?',
    ],
    locator: [
      'Accepted manuscript, sections 3.2 and 4, interview MSI11 on tungsten',
      'Přijatý rukopis, oddíly 3.2 a 4, rozhovor MSI11 o wolframu',
    ],
    finding: [
      'Schleper and colleagues interviewed 46 people from 43 organizations in mineral supply chains in 2018 and 2019. Most interviews placed the costs of checking suppliers near the point of production. One respondent described a tungsten mine where compliance cost 5.5% of export value. Miners received only 55% of that value. Passing the whole charge back to them would consume a tenth of their share, even though the buyer could present the checks as a benefit to workers.',
      'Schleper a jeho kolegové v letech 2018 a 2019 vedli rozhovory se 46 lidmi ze 43 organizací zapojených do dodávek nerostů. Podle většiny rozhovorů nesli náklady prověřování dodavatelů především lidé a firmy na začátku řetězce. Jeden respondent popsal wolframový důl, kde splnění požadavků stálo 5,5 % vývozní hodnoty. Horníkům připadalo jen 55 % této hodnoty. Přenesení celého poplatku na ně by jim ukrojilo desetinu podílu, přestože odběratel mohl kontroly vydávat za přínos pro pracovníky.',
    ],
    limit: [
      'The numbers illustrate one respondent’s account. They do not measure average deductions or the effects of checks on violence. Modern mine audits differ sharply from buying rubber collected by armed concession companies in Leopold’s Congo.',
      'Čísla ilustrují výpověď jediného respondenta. Neměří průměrné srážky ani vliv kontrol na násilí. Dnešní audity dolů se značně liší od nákupu kaučuku, jehož sběr v Leopoldově Kongu vymáhaly ozbrojené složky koncesionářských společností.',
    ],
    verdict: [
      'A powerful buyer can demand better conduct while leaving producers to absorb the expense. That strengthens the case for examining purchase prices alongside formal safeguards. Responsibility for coercion still depends on what the buyer knew and could change. Compare posts where buyers funded independent checks with posts where suppliers recovered the cost through larger quotas.',
      'Silný odběratel může požadovat lepší zacházení a přitom nechat všechny výdaje na producentech. Vedle formálních pojistek má proto smysl zkoumat i výkupní ceny. Odpovědnost za násilí stále závisí na tom, co odběratel věděl a mohl změnit. Porovnejme stanice, kde nezávislé kontroly platili odběratelé, s těmi, kde dodavatelé náklady vyrovnávali vyššími kvótami.',
    ],
    lang: 'en',
    work: 'text-congo-concessions',
    notes: ['warlords', 'protection-cartel', 'historical-comparison'],
  },
  {
    id: 'industrial-wages',
    title: 'The Making of the Modern Metropolis: Evidence from London',
    author: 'Stephan Heblich, Stephen J. Redding and Daniel M. Sturm',
    year: '2020',
    journal: 'The Quarterly Journal of Economics 135(4), 2059–2133',
    doi: '10.1093/qje/qjaa014',
    url: 'https://researchonline.lse.ac.uk/id/eprint/104061/4/Making_of_the_modern_metropolis.pdf',
    format: 'pdf',
    version: 'accepted',
    fit: 'partial',
    heading: [
      'How could the center gain rental value while losing residents?',
      'Jak mohla nájemní hodnota centra vzrůst, když z něj lidé odcházeli?',
    ],
    gap: [
      'The London study reconstructs how rail changed access to work and the value of property. The later English comparison tests how building constraints affect sale prices. Neither tracks a spinner’s family paying for the same room as employment at a nearby mill expands.',
      'Londýnská studie rekonstruuje, jak železnice změnila dostupnost práce a hodnotu nemovitostí. Novější anglické srovnání zkoumá dopad omezení výstavby na prodejní ceny. Ani jedna práce nesleduje, kolik platila rodina přadleny za stále stejný pokoj, když blízká továrna nabírala lidi.',
    ],
    locator: [
      'Accepted manuscript, pp. 9 and 11, definition of rateable values and discussion of Figures II–III.',
      'Přijatý rukopis, s. 9 a 11, vymezení nájemní hodnoty pro účely zdanění a rozbor obrázků II–III.',
    ],
    finding: [
      'Heblich, Redding and Sturm compared census counts with assessed annual rental values. In the decades after 1851 the historic City of London lost residents as its daytime population grew. During part of that shift the City’s share of Greater London’s assessed rental value rose from about 9% to 11%. By 1921 the City had only 13,709 residents, down from roughly 130,000 at midcentury. This divergence appears in the historical records before any calculation of a city without trains.',
      'Heblich, Redding a Sturm porovnali údaje ze sčítání s úředními odhady ročního nájemného. V desetiletích po roce 1851 v historické londýnské City ubývalo obyvatel, zatímco přes den tam lidí přibývalo. Po část tohoto období vzrostl podíl City na celkové odhadnuté nájemní hodnotě Velkého Londýna přibližně z 9 na 11 %. Kolem poloviny století měla City zhruba 130 000 obyvatel, v roce 1921 už jen 13 709. Rozdíl je patrný z dobových záznamů ještě před jakýmkoli výpočtem pro město bez vlaků.',
    ],
    limit: [
      'The assessment covers shops and offices alongside homes. A workshop replacing bedrooms can increase the assessed total even at unchanged residential rents. The City’s share later fell again as the built area spread farther out.',
      'Ocenění zahrnuje vedle bytů i obchody a kanceláře. Dílna místo ložnic může celkovou odhadovanou hodnotu zvýšit i při nezměněném nájemném za bydlení. Podíl City pak s rozšiřováním zástavby opět klesal.',
    ],
    verdict: [
      'An owner can profit by converting rooms to business use while a former tenant spends more getting to work. A defender of open construction should ask whether cheaper rooms appeared within reach of the new train. Match households to rent books and fares after a conversion. Comparing only the people still in the district would lose the very families in dispute.',
      'Majitel může vydělat na přeměně pokojů v provozovnu, zatímco bývalému nájemníkovi zdraží cesta do práce. Obhájce volné výstavby by měl zjistit, zda se v dosahu nové trati objevily levnější pokoje. Dohledáme-li po přestavbě domácnosti, porovnejme nájemní knihy a jízdné. Kdybychom sledovali jen ty, kteří ve čtvrti zůstali, unikly by nám právě rodiny, o něž ve sporu jde.',
    ],
    lang: 'en',
    work: 'livelihoods-london-rail',
  },
  {
    id: 'bengal-famine',
    title: 'Colonial Biopolitics and the Great Bengal Famine of 1943',
    author: 'Senjuti Mallik',
    year: '2023',
    journal: 'GeoJournal 88 (3), 3205–3221',
    doi: '10.1007/s10708-022-10803-4',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9735018/',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Mallik identifies protected urban jobs and channels of supply. Sarkar examines discrimination in private relief. Together they explain why reaching a city or finding a charity need not secure a meal. Neither study follows a specific consignment from a village to an employer’s shop.',
      'Malliková označuje městská zaměstnání s přednostním zásobováním i cesty dodávek. Sarkar zkoumá diskriminaci v soukromé pomoci. Společně vysvětlují, proč cesta do města ani nalezení dobročinné organizace nezaručovaly jídlo. Ani jedna studie nesleduje konkrétní zásilku z vesnice do podnikové prodejny.',
    ],
    heading: [
      'Could a village family follow the rice into Calcutta?',
      'Mohla venkovská rodina jít za rýží do Kalkaty?',
    ],
    locator: [
      'Section The Great Bengal Famine of 1943, discussion beside figure 2, and the later account of the Chamber of Commerce scheme.',
      'Oddíl o velkém bengálském hladomoru roku 1943, pasáž u obrázku 2 a pozdější rozbor programu obchodní komory.',
    ],
    finding: [
      'Mallik brings together accounts of subsidized food for workers in war industries and of rural families moving to Calcutta in search of relief. Reaching the same city gave these families no automatic access to an employer’s supplies. Her discussion of charitable kitchens identifies a further restriction. Several served food at the same hour. Someone relying on these kitchens could have a choice of queues and still be unable to collect a second meal.',
      'Malliková porovnává zprávy o dotovaných potravinách pro dělníky ve válečném průmyslu s osudy venkovských rodin, které hledaly pomoc v Kalkatě. Příchod do téhož města těmto rodinám automaticky neotevřel přístup k podnikovým zásobám. V rozboru dobročinných vývařoven popisuje další překážku. Několik jich vydávalo jídlo ve stejnou hodinu. Člověk odkázaný na jejich pomoc si mohl vybrat frontu, a přesto se nedostal ke druhému jídlu.',
    ],
    limit: [
      'The account illustrates a barrier to access. It cannot say how many people missed meals for this reason. Serving simultaneously might spread a fixed number of portions among more families, leaving each one with less.',
      'Popis ukazuje překážku v přístupu k jídlu. Neříká, kolik lidí se z tohoto důvodu nenajedlo. Souběžný výdej mohl rozdělit pevný počet porcí mezi více rodin, přičemž na každou zbylo méně.',
    ],
    verdict: [
      'The class objection survives evidence that rice reached the city and private kitchens opened. Compare actual daily intake among equally poor households with and without employer access. A critic of state privilege must also ask whether independent relief accepted all comers. To establish diversion, match these records to purchases and deliveries in the supplying villages.',
      'Třídní námitka obstojí i tváří v tvář dokladům, že do města dorazila rýže a otevřely se soukromé vývařovny. Srovnejme skutečnou denní spotřebu stejně chudých rodin s přístupem k podnikovému zásobování i bez něj. Kritik státních výsad se musí ptát i na to, zda nezávislá pomoc přijímala všechny příchozí. Pro doložení odklonu dodávek spojme tyto záznamy s nákupy a dodávkami v zásobujících vesnicích.',
    ],
    lang: 'en',
    work: 'transitions-war-shops',
  },
  {
    id: 'unequal-exchange',
    title:
      'Learnings from the evaluation of HERrespect: a factory-based intervention to prevent intimate partner and workplace violence against female garment workers in Bangladesh',
    author:
      'Ruchira Tabassum Naved, Mahfuz Al Mamun, Kausar Parvin, Samantha Willan, Andrew Gibbs and Rachel Jewkes',
    year: '2021',
    journal: 'Global Health Action 14(1), 1868960',
    doi: '10.1080/16549716.2020.1868960',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7833044/',
    format: 'text',
    version: 'published',
    fit: 'partial',
    heading: [
      'What if an order deadline makes the safety meeting impossible?',
      'Co když kvůli termínu dodávky nezbude na školení čas?',
    ],
    gap: [
      'Indonesian campaigns moved wages and coincided with more closures among smaller plants. In Bangladesh buyers randomly strengthened enforcement of safety committee rules. These interventions show that conditions can change under pressure. Neither traces the orders a factory risks losing when workers demand a voice.',
      'Indonéské kampaně ovlivnily mzdy a provázel je častější zánik menších závodů. V Bangladéši odběratelé zpřísnili vymáhání pravidel pro bezpečnostní výbory v náhodně vybraných továrnách. Oba zásahy ukazují, že pod tlakem lze podmínky změnit. Ani jeden nesleduje zakázky, o něž může továrna přijít, když se zaměstnanci přihlásí o slovo.',
    ],
    locator: [
      'Sections on fidelity to the intervention design, questionnaire privacy and coerced participation, with Tables 1–2.',
      'Oddíly o dodržení původní podoby programu, ochraně dotazníků a vynucené účasti, tabulky 1–2.',
    ],
    finding: [
      'Naved and colleagues tried to evaluate a program against violence in eight garment factories around Dhaka. Buyers helped recruit factories. Managers in some plants cut the planned three-hour sessions to one or two hours. Production targets and holidays helped stretch six weeks of training over ten months. Managers worried about losing business obtained the questionnaire in advance. Some warned employees against damaging disclosures. The researchers judged the final reports too unreliable to establish whether violence fell.',
      'Navedová a její kolegové se pokusili vyhodnotit program proti násilí v osmi oděvních továrnách v Dháce a okolí. Se zapojením továren pomohli odběratelé. V některých závodech vedení zkrátilo plánované tříhodinové lekce na jednu až dvě hodiny. Kvůli výrobním plánům a svátkům se šest týdnů školení protáhlo na deset měsíců. Vedoucí z obavy o zakázky získali předem přístup k dotazníku. Někteří varovali zaměstnankyně před výpověďmi, které by mohly firmě uškodit. Závěrečné výpovědi proto výzkumníci nepovažovali za dost spolehlivé k posouzení, zda násilí ubylo.',
    ],
    limit: [
      'Factories chose whether to join the intervention or comparison group. They differed from the start. The investigators documented how management could frustrate the evaluation. They could neither quantify concealed incidents nor show that a buyer actually withdrew an order.',
      'Továrny si vybraly, zda přijmou program, nebo poslouží ke srovnání. Obě skupiny se lišily už na začátku. Výzkumníci doložili, jak mohlo vedení zmařit hodnocení. Nedokázali spočítat zatajené případy ani prokázat, že odběratel skutečně stáhl zakázku.',
    ],
    verdict: [
      'A brand can demand safer work and still reward managers who leave no paid time to discuss it. A voluntary purchasing agreement could give workers confidential reporting and pay suppliers for time released from production. Check whether buyers extend delivery dates when workers meet. A factory with fewer complaints and fewer chances to speak deserves closer scrutiny.',
      'Značka může požadovat bezpečnější práci a přitom odměňovat vedoucí, kteří na debatu o ní nenechají žádný placený čas. Dobrovolná odběratelská smlouva by mohla zajistit důvěrné hlášení problémů a dodavatelům uhradit čas uvolněný z výroby. Ověřme, zda odběratelé při schůzích zaměstnanců posouvají termíny dodávek. Továrna s menším počtem stížností a méně příležitostmi promluvit zasluhuje důkladnější prověření.',
    ],
    lang: 'en',
    work: 'text-unequal-exchange',
    notes: ['exploitation', 'trade-shock', 'inequality'],
  },
  {
    id: 'poverty-counts',
    title:
      'The Value of Medicaid: Interpreting Results from the Oregon Health Insurance Experiment',
    author: 'Amy Finkelstein, Nathaniel Hendren and Erzo F. P. Luttmer',
    year: '2019',
    journal: 'Journal of Political Economy 127(6), 2836–2874',
    doi: '10.1086/702238',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8081392/',
    format: 'text',
    version: 'accepted',
    fit: 'partial',
    heading: [
      'How much of a prescription bill comes out of the grocery budget?',
      'Kolik z účtu za léky ukrojí rodině z peněz na jídlo?',
    ],
    gap: [
      'Mexico’s trial measured how often a family faced overwhelming medical bills. Oregon’s study estimates the value people put on escaping that risk. Neither locates families on both sides of a cash poverty line while tracking the same family’s actual access to care.',
      'Mexický experiment měřil, jak často rodině hrozily neúnosné účty za léčení. Oregonská studie odhaduje, jak si lidé cení ochrany před tímto rizikem. Ani jedna nesleduje současně přechody stejných rodin přes příjmovou hranici chudoby a jejich skutečný přístup k péči.',
    ],
    locator: [
      'Author manuscript, section 4.2, Table 3, panel A, columns II–III and the discussion of the consumption measures.',
      'Autorský rukopis, oddíl 4.2, tabulka 3, část A, sloupce II–III a rozbor způsobů měření spotřeby.',
    ],
    finding: [
      'Finkelstein, Hendren and Luttmer valued the same Medicaid coverage two ways using results from Oregon’s lottery. Both calculations estimated an annual transfer of $661 per recipient. When the authors inferred consumption from medical bills, the additional value of insurance against risk came to $760. Using spending patterns observed in the Consumer Expenditure Survey instead put that component at $133. These are estimates of what people would pay for protection. Nobody handed recipients either amount.',
      'Finkelsteinová, Hendren a Luttmer ocenili stejné pojištění Medicaid dvěma způsoby s využitím výsledků oregonské loterie. V obou výpočtech vyšel odhad částky převedené ve prospěch příjemce na 661 dolarů ročně. Když autoři odvozovali spotřebu z výdajů na léčení, vyšla dodatečná hodnota ochrany před rizikem na 760 dolarů. Podle skutečné skladby výdajů v americkém spotřebitelském šetření Consumer Expenditure Survey vyšla tato část na 133 dolarů. Jde o odhady ochoty za ochranu zaplatit. Ani jednu z částek příjemci nedostali v hotovosti.',
    ],
    limit: [
      'One calculation tightly links medical expenses to other consumption. A family might borrow instead. The spending survey observes consumption more directly but covers different people. Its estimate of total annual value, $793, has a standard error of $417.',
      'První výpočet těsně váže výdaje za léčení na ostatní spotřebu. Rodina si ale může půjčit. Výdajové šetření měří spotřebu přímočařeji, jenže u jiných lidí. Odhad celkové roční hodnoty 793 dolarů má v tomto případě směrodatnou chybu 417 dolarů.',
    ],
    verdict: [
      'Someone who can borrow to buy medicine may still carry the debt for years. Counting only this month’s food misses that burden. Counting every dollar billed as a gain ignores how differently families manage it. Report arrears and skipped treatment alongside disposable income, then check whether the direction of the poverty trend depends on the assumed insurance value.',
      'Kdo si na lék může půjčit, může dluh splácet celé roky. Z výdajů za jídlo v daném měsíci tuto zátěž nepoznáme. Přičteme-li jako přínos každý vyúčtovaný dolar, přehlédneme, jak rozdílně si rodiny poradí. Vedle disponibilního příjmu uveďme dluhy po splatnosti a vynechanou léčbu. Pak ověřme, zda směr vývoje chudoby závisí na předpokládané hodnotě pojištění.',
    ],
    lang: 'en',
    work: 'livelihoods-oregon-valuation',
  },
  {
    id: 'carbon-growth',
    title: 'Luxury-focused carbon taxation improves fairness of climate policy',
    author:
      'Yannick Oswald, Joel Millward-Hopkins, Julia K. Steinberger, Anne Owen and Diana Ivanova',
    year: '2023',
    journal: 'One Earth 6 (7), 884–898',
    doi: '10.1016/j.oneear.2023.05.027',
    url: 'https://eprints.whiterose.ac.uk/id/eprint/202098/1/PIIS2590332223002610.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'A Swedish study estimates how transport CO₂ emissions responded to fuel taxes. The household model compares tax schedules around the world. The initial comparison leaves revenue unspent. The same paper also asks whether compensating poorer households would undo the estimated carbon saving.',
      'Švédská studie odhaduje, jak na zdanění paliv reagovaly emise CO₂ z dopravy. Model domácností porovnává sazby daní ve světě. V úvodním srovnání zůstávají výnosy nevyužité. Tatáž práce také zkoumá, zda náhrady chudším domácnostem zvrátí odhadovanou úsporu emisí.',
    ],
    heading: ['What changes when the revenue is spent?', 'Co se změní po využití výnosu?'],
    locator: [
      'Oswald and colleagues, Table 1 and Figure 5A–D, revenue recycling, pp. 888–890',
      'Oswald a kolegové, tabulka 1 a obrázek 5A–D, využití výnosů, s. 888–890',
    ],
    finding: [
      'In each country the simulation first restores consumption for the poorest percentile, then for progressively larger groups. The remainder funds home improvements. Compensation raises emissions relative to leaving the receipts untouched. Retrofitting lowers them. Aggregating the countries, the two effects roughly cancel near the 35th percentile. In that scenario about a third of households can be protected while preserving the original modeled emissions reduction.',
      'Simulace v každé zemi nejdříve obnovuje spotřebu nejchudšího procenta a postupně přidává další skupiny. Zbytek výnosu financuje úpravy bydlení. Náhrady zvyšují emise oproti nevyužití výnosu. Renovace je snižují. V souhrnu zemí se oba účinky přibližně vyrovnají kolem 35. percentilu. V tomto scénáři lze ochránit zhruba třetinu domácností a zachovat původní modelované snížení emisí.',
    ],
    limit: [
      'The crossover varies by country and depends on renovation costs and energy savings. Restoring previous consumption can still leave an underheated flat cold. This exercise neither guarantees an absolute floor for warmth nor tests an equal cash payment to everyone.',
      'Bod vyrovnání se mezi zeměmi liší a závisí na nákladech renovací a úsporách energie. Obnovení předchozí spotřeby může ponechat nedostatečně vytápěný byt studený. Výpočet nezaručuje minimální teplotu ani nezkouší stejnou peněžní platbu pro každého.',
    ],
    verdict: [
      'A social guarantee and price incentives can coexist under these assumptions. The harder comparison is between a guaranteed service and money people can spend differently. Measure winter temperatures, rent increases after renovations and the emissions of substitute purchases before treating either option as sufficient protection.',
      'Za těchto předpokladů lze spojit sociální záruku s cenovými pobídkami. Obtížnější je porovnat zaručenou službu s penězi, které mohou lidé utratit jinak. Než jednu možnost označíme za dostatečnou ochranu, změřme zimní teploty, růst nájmů po renovaci a emise z náhradních nákupů.',
    ],
    lang: 'en',
    work: 'institutions-luxury-emissions',
  },
  {
    id: 'care-services',
    title:
      'The Role of Work-Family Balance Policy for Enhancing Social Sustainability: A Choice Experiment Analysis of Koreans in their Twenties and Thirties',
    author: 'Inha Oh, Won-Sik Hwang and Hong Jun Yoon',
    year: '2019',
    journal: 'International Journal of Environmental Research and Public Health 16(14), 2553',
    doi: '10.3390/ijerph16142553',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6678399/',
    format: 'text',
    version: 'published',
    fit: 'partial',
    heading: [
      'How large a raise could a nursery outweigh?',
      'Jak velké přidání mohou převážit podnikové jesle?',
    ],
    gap: [
      'The survey of employees at three firms asks what a workplace center is worth. The US insurance study observes job changes when medical coverage is tied to work. A household that values a nursery highly could still change employers easily if nearby providers have spare places.',
      'Šetření ve třech firmách se ptá na hodnotu podnikové péče o děti. Americká studie pojištění sleduje změny zaměstnání při zdravotním pojištění vázaném na práci. I rodina, která si jeslí velmi cení, může snadno změnit zaměstnavatele, mají-li okolní zařízení volná místa.',
    ],
    locator: [
      'Tables 1–3 on the job choices and sample, Table 6 on annual pay equivalents and Table 8 on gender differences.',
      'Tabulky 1–3 o pracovních nabídkách a vzorku, tabulka 6 o přepočtu na roční plat a tabulka 8 o rozdílech mezi ženami a muži.',
    ],
    finding: [
      'Oh, Hwang and Yoon gave 373 South Koreans in their twenties and thirties eight choices among hypothetical workplaces. The offers varied in pay, hours, parental leave, company size and the availability of child care at work. From those choices the authors estimated that a center was worth about 4.83 million won in annual pretax pay on average. The estimates for women and men differed by about 590,000 won, a statistically uncertain gap.',
      'Oh, Hwang a Yoon nechali 373 Jihokorejců ve věku od dvaceti do devětatřiceti let osmkrát vybírat mezi smyšlenými pracovišti. Nabídky se lišily platem, pracovní dobou, rodičovskou dovolenou, velikostí firmy a dostupností podnikové péče o děti. Z voleb autoři odhadli, že zařízení pro děti mělo v průměru hodnotu odpovídající zhruba 4,83 milionu wonů ročního hrubého platu. Odhady pro ženy a muže se lišily asi o 590 000 wonů. Tento rozdíl byl statisticky nejistý.',
    ],
    limit: [
      'The choices required no one to sign a contract or give up a place. A center can signal a sympathetic employer or offer future insurance to someone without children. The model cannot assign the whole amount to the difficulty of leaving.',
      'Nikdo nemusel podepsat smlouvu ani se vzdát místa v jeslích. Podnikové zařízení může signalizovat vstřícnost firmy nebo představovat budoucí jistotu pro někoho, kdo zatím děti nemá. Model nedovoluje připsat celou částku obtížnosti odchodu.',
    ],
    verdict: [
      'A valued benefit gives an employer bargaining power only to the extent that a worker would lose something hard to replace. Offer families in the same center a portable place by lottery while keeping fees fixed. If recipients turn down worse shifts more often without quitting, a study counting only job changes would miss a gain in freedom.',
      'Ceněná výhoda posiluje při vyjednávání zaměstnavatele jen do té míry, nakolik by zaměstnanec přišel o něco obtížně nahraditelného. Nabídněme losem části rodin ve stejných jeslích možnost ponechat si místo i při změně práce za stejný poplatek. Budou-li tyto rodiny častěji odmítat horší směny, aniž podají výpověď, studie sledující jen změny práce přehlédne přírůstek svobody.',
    ],
    lang: 'en',
    work: 'text-care-services',
    notes: ['service-quality', 'poverty', 'school-choice'],
  },
  {
    id: 'hut-tax',
    title: 'Food price seasonality in Africa: Measurement and extent',
    author: 'Christopher L. Gilbert, Luc Christiaensen and Jonathan Kaminski',
    year: '2017',
    journal: 'Food Policy 67, 119–132',
    doi: '10.1016/j.foodpol.2016.09.016',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5384441/',
    format: 'text',
    version: 'published',
    fit: 'analogy',
    gap: [
      'Gilbert and colleagues estimate the seasonal spread in market prices. Negede and colleagues test whether better storage helps Ethiopian households postpone sales. Neither varies a colonial tax deadline. Both leave open whether the observed low price was the one a particular taxpayer actually received.',
      'Gilbert a jeho kolegové odhadují sezónní rozpětí tržních cen. Druhá studie zkoumá, zda lepší skladování umožní etiopským domácnostem odložit prodej. Ani jedna studie nepracuje se změnou splatnosti koloniální daně. Zůstává otevřené, zda konkrétní poplatník skutečně dostal zjištěnou nízkou cenu.',
    ],
    heading: [
      'Could the way we pick the cheapest month manufacture a discount?',
      'Může zdánlivá sleva vzniknout už výběrem nejlevnějšího měsíce?',
    ],
    locator: [
      'Table 1, simulations with no seasonality, and the gap definition at equation 2',
      'Tabulka 1, simulace bez sezónních vlivů a definice rozpětí u rovnice 2',
    ],
    finding: [
      'Gilbert and colleagues simulate prices with no annual pattern, then estimate a separate effect for each month and select the highest and lowest. Across 100,000 repetitions the five-year samples produce an average upward bias of 0.213 log points in the gap. Even ten years leave a bias of 0.150. Searching a short price record for its most dramatic spread can make random fluctuations look like a recurring bargain for merchants.',
      'Gilbert a jeho kolegové simulují ceny bez pravidelného ročního cyklu, pak odhadnou vliv každého měsíce zvlášť a vyberou nejvyšší a nejnižší hodnotu. Při 100 000 opakováních vychází u pětiletých řad rozpětí v průměru nadhodnocené o 0,213 logaritmického bodu. I u desetiletých řad zbývá zkreslení 0,150 bodu. Hledáme-li v krátkém záznamu co největší cenový rozdíl, mohou náhodné výkyvy vypadat jako pravidelná příležitost k levnému výkupu.',
    ],
    limit: [
      'This exercise tests an estimator under assumed random price changes. It says nothing about the exact bias in a colonial archive. A tax date established independently from collection records avoids the particular problem of choosing dates after seeing prices.',
      'Simulace prověřuje metodu odhadu při předpokládaných náhodných změnách cen. Velikost zkreslení v konkrétním koloniálním archivu neurčuje. Pokud datum splatnosti zjistíme nezávisle z daňových záznamů, vyhneme se alespoň výběru termínu podle už známých cen.',
    ],
    verdict: [
      'A levy could supply traders with desperate sellers. Fix the test window from notices issued before each harvest and compare farm receipts with resale prices net of transport and storage. A widening margin confined to places where the due date moved would make the case for merchant gains much stronger.',
      'Daň mohla obchodníkům přivést prodávající v tísni. Období pro srovnání určeme z vyhlášek vydaných před jednotlivými sklizněmi. Porovnejme částky vyplacené pěstitelům s cenami při dalším prodeji po odečtení dopravy a skladování. Kdyby marže rostla jen tam, kde se posunul termín splatnosti, byl by to mnohem silnější doklad zisku obchodníků.',
    ],
    lang: 'en',
    work: 'extraction-price-seasons',
  },
  {
    id: 'java-sugar',
    title: 'The Demographic Effects of Colonialism: Forced Labor and Mortality in Java, 1834–1879',
    author: 'Pim de Zwart, Daniel Gallardo-Albarrán and Auke Rijpma',
    year: '2022',
    journal: 'The Journal of Economic History 82 (1), 211–249',
    doi: '10.1017/s0022050721000577',
    url: 'https://doi.org/10.1017/S0022050721000577',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Widodo and colleagues link industrial specialization to productivity growth in modern Indonesia. Kline and Moretti model what happens outside the Tennessee Valley when activity clusters inside it. Neither measures how freely workers in colonial Java could move across districts when the mills first opened.',
      'Widodo a jeho kolegové zkoumají vztah mezi odvětvovou specializací a růstem produktivity v dnešní Indonésii. Kline a Moretti modelují, co se stane mimo údolí Tennessee, když se v něm soustředí výroba. Ani jedna studie neměří, jak snadno se dělníci na koloniální Jávě mohli stěhovat mezi oblastmi v době vzniku cukrovarů.',
    ],
    heading: [
      'Could workers follow the mills across colonial boundaries?',
      'Mohli pracovníci překračovat správní hranice a stěhovat se za prací v cukrovarech?',
    ],
    locator: [
      'Robustness tests, migration discussion after Table 4, and mortality estimates following Table 5',
      'Ověřování robustnosti výsledků, rozbor migrace za tabulkou 4 a odhady úmrtnosti za tabulkou 5',
    ],
    finding: [
      'De Zwart and colleagues compare annual forced labour demands and deaths across 16 administrative regions of Java in 1834–1879. They use Amsterdam coffee and sugar prices to isolate shifts in labour demands. Their models suggest mortality could have been roughly 10–30% higher by the late 1870s had the system continued. In checking whether migration distorted the comparison, they document restrictions on crossing even smaller administrative boundaries, alongside accounts of villagers fleeing compulsory work.',
      'De Zwart a jeho kolegové porovnávají roční požadavky na nucenou práci a úmrtnost v 16 správních oblastech Jávy v letech 1834–1879. Pomocí amsterodamských cen kávy a cukru se snaží oddělit změny v požadavcích na práci od ostatních vlivů. Podle jejich modelů mohla být koncem sedmdesátých let 19. století úmrtnost zhruba o 10 až 30 % vyšší, kdyby systém pokračoval. Při zkoumání možného zkreslení migrací dokládají omezení pohybu i přes hranice menších správních celků a zároveň útěky vesničanů před nucenou prací.',
    ],
    limit: [
      'Annual migration counts are missing. Restrictions cannot rule out moves within a district or later relocation. Export prices might also affect health through earnings. Regional mortality tells us little about where a particular mill’s mechanics came from.',
      'Roční počty migrantů chybějí. Omezení nevylučují přesuny uvnitř okresu ani pozdější stěhování. Vývozní ceny mohly zdraví ovlivnit i přes výdělky. Z regionální úmrtnosti stěží zjistíme, odkud přišli mechanici konkrétního cukrovaru.',
    ],
    verdict: [
      'A prosperous factory district could have drawn scarce skills from elsewhere and imposed severe costs locally. Travel controls weaken one specific story of immediate long-distance recruitment. Look first for losses in workshops within the same district, then for more distant losses as controls eased. Count deaths alongside any gains in output.',
      'Prosperující oblast kolem cukrovaru mohla odčerpat vzácné odborníky odjinud a přitom těžce poškodit vlastní obyvatele. Omezení pohybu oslabuje konkrétní představu okamžitého náboru pracovníků zdaleka. Hledejme úbytek výroby nejprve v dílnách téhož okresu a po uvolnění pravidel i ve vzdálenějších místech. Vedle případného růstu výroby započítejme i ztráty na životech.',
    ],
    lang: 'en',
    work: 'levies-java-mortality',
  },
  {
    id: 'andean-mita',
    title:
      'Dynamics of Continuity and Change: Shifts in Labour Relations in the Potosí Mines (1680–1812)',
    author: 'Rossana Barragán Romano',
    year: '2016',
    journal: 'International Review of Social History 61 (S24), 93–114',
    doi: '10.1017/s0020859016000511',
    url: 'https://doi.org/10.1017/s0020859016000511',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Barragán documents overlapping roles for conscripts and ore sellers at Potosí. Gil Montero follows migrants seeking cash for subsistence and tribute at another mining centre. Neither comparison establishes whether a worker who refused the draft could keep selling ore on the same terms.',
      'Barragánová dokládá, že v Potosí mohli být titíž lidé povoláni k nucené práci a zároveň prodávat rudu. Raquel Gil Montero sleduje migranty, kteří si v jiném hornickém středisku vydělávali na živobytí a odvádění tributu. Ani jedna práce nedokládá, zda ten, kdo odmítl pracovní povinnost, mohl dál prodávat rudu za stejných podmínek.',
    ],
    heading: [
      'Could a miner take his share of ore to a rival buyer?',
      'Mohl horník prodat svůj podíl rudy jinému kupci?',
    ],
    locator: [
      'Pages 105 and 107, owners’ petition and the access rule discussed at notes 30 and 38',
      'Strany 105 a 107, požadavky vlastníků a pravidla přístupu k rudě u poznámek 30 a 38',
    ],
    finding: [
      'Barragán compares petitions by mine and mill owners with colonial regulations and customary practice. In 1714 owners sought to cut the interval between compulsory turns from two weeks to one, reducing the time they would have to hire the same miners on paid terms outside the draft. Earlier rules under Viceroy Toledo reserved a quarter of the mines for workers on condition that they sell the resulting metal back to mine and refinery owners.',
      'Barragánová porovnává žádosti vlastníků dolů a úpraven s koloniálními předpisy a místními zvyklostmi. V roce 1714 vlastníci požadovali zkrácení přestávky mezi povinnými turnusy ze dvou týdnů na jeden. Zkrátila by se tak doba, po kterou museli tytéž horníky najímat za mzdu mimo povinnou službu. Dřívější předpisy místokrále Toleda vyhrazovaly pracovníkům čtvrtinu dolů pod podmínkou, že získaný kov prodají zpět vlastníkům dolů a hutí.',
    ],
    limit: [
      'A petition describes the owners’ desired change. An older rule describes a legal entitlement. Neither records how often miners sold elsewhere, whether officials enforced the condition or how much silver a family kept after processing costs.',
      'Žádost popisuje změnu, kterou si vlastníci přáli. Starší předpis zachycuje právní nárok. Ani jeden pramen neříká, jak často horníci prodávali jinam, zda úřady podmínku vymáhaly ani kolik stříbra rodině zůstalo po úhradě zpracování.',
    ],
    verdict: [
      'A customary share could keep conscript households solvent while preserving a captive supply of metal. It also gave workers a claim against owners who sought exclusive control. The decisive comparison is what independent mills actually paid, after fees, when workers could bypass the designated buyer without losing access on their next shift.',
      'Tradiční podíl mohl rodinám povolaných horníků umožnit platit účty a přitom vlastníkům zaručit přísun kovu. Horníkům zároveň dával do ruky nárok vůči majitelům usilujícím o výlučnou kontrolu. Rozhodující je, kolik po odečtení poplatků skutečně platily nezávislé úpravny tam, kde horníci mohli obejít určeného kupce a nepřijít při další směně o přístup k rudě.',
    ],
    lang: 'en',
    work: 'extraction-potosi-ledger',
  },
  {
    id: 'greek-bonds',
    title: 'Minimum wages and firm employment: Evidence from a minimum wage reduction in Greece',
    author: 'Andreas Georgiadis, Ioannis Kaplanis and Vassilis Monastiriotis',
    year: '2020',
    journal: 'Economics Letters 193, 109255',
    doi: '10.1016/j.econlet.2020.109255',
    url: 'https://eprints.whiterose.ac.uk/187127/1/1-s2.0-S0165176520301750-main.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Earlier IMF agreements link bargaining power to labor conditions. The Greek employment study follows firms after a specific wage change. The two tell us more about plausible influence and the distribution of consequences than about which alternatives creditors rejected in negotiations.',
      'Starší dohody s MMF spojují vyjednávací sílu s podmínkami na trhu práce. Řecká studie zaměstnanosti sleduje firmy po konkrétní změně mezd. Obě říkají více o možném vlivu a rozložení následků než o alternativách, které věřitelé odmítli při jednání.',
    ],
    heading: [
      'Which firms actually hired young workers?',
      'Které firmy skutečně přijímaly mladé lidi?',
    ],
    locator: [
      'Georgiadis, Kaplanis and Monastiriotis, Table 1, columns 2–6 and note 6',
      'Georgiadis, Kaplanis a Monastiriotis, tabulka 1, sloupce 2–6 a poznámka 6',
    ],
    finding: [
      'The authors compare changes between December 2011 and December 2012, adjusting for earlier trends. In the firm regressions with 22,392 observations, the estimated change in employment below age 25 becomes less favorable as the initial share of young employees increases. Note 6 shows how uncertain the sign is. Across a wide middle range, including firms with one-third young employees, a zero effect remains statistically plausible.',
      'Autoři porovnávají změny od prosince 2011 do prosince 2012 s korekcí o dřívější trendy. V podnikových regresích s 22 392 pozorováními vychází změna zaměstnanosti osob mladších 25 let tím méně příznivě, čím vyšší je původní podíl mladých zaměstnanců. Poznámka 6 ukazuje nejistotu znaménka. V širokém středním pásmu včetně firem s třetinou mladých zůstává statisticky možný nulový účinek.',
    ],
    limit: [
      'The comparison needs prior trends to remain informative through a severe recession. A collapse in demand concentrated in youth-intensive industries could alter the estimates. There was no otherwise identical Greece free of loan conditions against which to measure total employment.',
      'Srovnání vyžaduje, aby dřívější trendy měly vypovídací hodnotu i během hluboké recese. Propad poptávky soustředěný v odvětvích s vysokým podílem mladých může odhady změnit. K měření celkové zaměstnanosti chybí jinak totožné Řecko bez podmínek úvěru.',
    ],
    verdict: [
      'The deeper cut to the youth minimum did not guarantee the strongest youth hiring where employers already relied on young workers. That puts pressure on the employment rationale for the clause. Proving a transfer orchestrated by creditors still requires dated loan proposals, evidence of vetoes and a comparison of actual incomes under feasible alternatives.',
      'Hlubší snížení minima pro mladé nezaručilo jejich nejsilnější nábor tam, kde na nich už zaměstnavatelé záviseli. To oslabuje zdůvodnění podmínky tvorbou pracovních míst. Důkaz přerozdělení řízeného věřiteli dále vyžaduje datované návrhy úvěrů, doklady o vetech a srovnání skutečných příjmů při uskutečnitelných alternativách.',
    ],
    lang: 'en',
    work: 'institutions-greek-hires',
  },
  {
    id: 'grain-famine',
    title: 'Regional 1932–1933 Famine Losses: A Comparative Analysis of Ukraine and Russia',
    author: 'Nataliia Levchuk, Oleh Wolowyna, Omelian Rudnytskyi, Alla Kovbasiuk and Natalia Kulyk',
    year: '2020',
    journal: 'Nationalities Papers 48 (3), 492–512',
    doi: '10.1017/nps.2019.55',
    url: 'https://doi.org/10.1017/nps.2019.55',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Wolowyna and colleagues compare the timing of rural relief. Levchuk and colleagues compare grain collections and excess deaths across regions. Several authors and demographic reconstructions overlap. Neither paper measures how many extra food trains ran because a particular crew received a priority ration.',
      'Wolowyna a jeho kolegové porovnávají načasování pomoci venkovu. Levčuková a její tým srovnávají výkup obilí a nadúmrtí mezi regiony. Část autorů i demografických rekonstrukcí je společná. Ani jedna studie neměří, kolik vlaků s potravinami navíc vyjelo díky přednostnímu přídělu pro určitou směnu.',
    ],
    heading: [
      'Did similar grain collections imply similar losses?',
      'Znamenal podobný výkup obilí i podobné ztráty?',
    ],
    locator: [
      'Table 4, rural population denominators, and p. 507 on urban provisioning and relief priorities.',
      'Tabulka 4 s přepočtem na venkovské obyvatelstvo a s. 507 o zásobování měst a prioritách pomoci.',
    ],
    finding: [
      'Levchuk and colleagues report almost identical amounts of grain collected in 1932 from collective and independent farms per thousand rural residents in two Soviet regions. The North Caucasus supplied 197.1 tons and the Central Volga 197.4. Yet reconstructed rural excess deaths over 1932–34 were 111.2 per thousand in the first region and 34.4 in the second. Even a close match on recorded deliveries can hide a threefold difference in losses.',
      'Podle Levčukové a jejích kolegů se roku 1932 ve dvou sovětských regionech vykoupilo od kolchozů a samostatných hospodářů téměř stejné množství obilí na tisíc obyvatel venkova. Severní Kavkaz dodal 197,1 tuny a Střední Povolží 197,4 tuny. Za léta 1932–1934 však autoři odhadují v prvním regionu 111,2 nadúmrtí na tisíc venkovských obyvatel, ve druhém 34,4. I při téměř shodných evidovaných dodávkách se ztráty mohou lišit více než trojnásobně.',
    ],
    limit: [
      'These are regional totals divided by population. Neither the harvest remaining after collection nor rail obligations are held constant. The comparison cannot assign the gap to ethnicity, deliberate repression, disease or different access to other foods.',
      'Jde o regionální součty přepočtené na počet obyvatel. Nesrovnáváme stejný zbytek sklizně po výkupu ani stejné dopravní povinnosti. Rozdíl nelze z tohoto srovnání připsat národnosti, záměrné represi, nemocem ani rozdílnému přístupu k jiným potravinám.',
    ],
    verdict: [
      'Supplying essential transport could explain why some grain moved. It leaves the treatment of those who tried to leave unresolved. Check district stocks after collection and relief, then compare travel permits among families facing similar shortages. A disparity in permits even where no scarce train seat was requested would be especially difficult to explain by freight needs.',
      'Zásobování nezbytné dopravy může vysvětlit část přesunů obilí. Otevřené zůstává zacházení s lidmi, kteří se pokusili odejít. Zjistěme okresní zásoby po výkupu a dodávkách pomoci a srovnejme povolení k cestě u rodin v obdobné nouzi. Rozdílné povolování cest i tam, kde nikdo nežádal o nedostatkové místo ve vlaku, by se potřebami nákladní dopravy vysvětlovalo zvlášť těžko.',
    ],
    lang: 'en',
    work: 'transitions-regional-losses',
  },
  {
    id: 'russian-privatization',
    title: 'Drinking in transition: trends in alcohol consumption in Russia 1994–2004',
    author: 'Francesca J. A. Perlman',
    year: '2010',
    journal: 'BMC Public Health 10, 691',
    doi: '10.1186/1471-2458-10-691',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2997093/',
    format: 'text',
    version: 'published',
    fit: 'partial',
    gap: [
      'Perlman observes changes in drinking during a later financial crisis. Cook and colleagues start with employed men and test whether prior drinking predicts subsequent work status. These comparisons warn about opposite causal directions. Neither follows the workforce of a privatized plant from before the sale.',
      'Perlmanová sleduje změny pití během pozdější finanční krize. Cooková a její kolegové vycházejí ze souboru zaměstnaných mužů a zkoumají, zda dřívější pití předpovídá pozdější pracovní postavení. Srovnání upozorňují na oba směry příčinnosti. Ani jedno nesleduje osazenstvo privatizovaného závodu už před prodejem.',
    ],
    heading: ['What does it mean to stop drinking heavily?', 'Co znamená přestat hodně pít?'],
    locator: [
      'Table 3, right panel, model 3, 1996 employment followed by no work in 1998. See the discussion of survey exclusions.',
      'Tabulka 3, pravá část, model 3, práce v roce 1996 a bez práce roku 1998. Viz také rozbor osob nezachycených průzkumem.',
    ],
    finding: [
      'Perlman’s right-hand comparison starts with 593 men who frequently drank large quantities of spirits in 1996. How many had left that category by 1998? The results text says 90 and Table 3 says 98. The exact count is uncertain. Among men working at the start, the adjusted odds of leaving the category were 5.52 times as high for those without work in 1998 as for those still working. The 95% confidence interval runs from 2.64 to 11.51. Someone could still drink heavily on occasion after crossing that threshold.',
      'V pravé části tabulky vychází Perlmanová z 593 mužů, kteří roku 1996 často pili velké množství lihovin. Kolik jich v roce 1998 už tuto definici nesplňovalo? Text uvádí 90 mužů, tabulka 3 jich uvádí 98. Přesný počet je nejistý. U mužů pracujících na začátku činil upravený poměr šancí na opuštění této kategorie 5,52 při srovnání těch, kteří roku 1998 neměli práci, s těmi, kteří stále pracovali. Mezemi 95% intervalu spolehlivosti jsou 2,64 a 11,51. I po překročení hranice mohl člověk příležitostně vypít velké množství alkoholu.',
    ],
    limit: [
      'Odds and probabilities differ. The two interviews leave the ordering of events inside the interval uncertain. Men who died or disappeared from the survey could have behaved differently, and the sample starts with a particularly exposed group.',
      'Šance a pravděpodobnost se liší. Ze dvou rozhovorů nepoznáme přesné pořadí událostí mezi nimi. Muži, kteří zemřeli nebo z průzkumu vypadli, se mohli chovat jinak. Soubor navíc od počátku tvoří zvlášť ohrožená skupina.',
    ],
    verdict: [
      'Losing a factory job could still increase harmful drinking among men who previously drank little. Those already spending heavily might have to cut purchases. Compare both groups separately from the date of a sale announcement. Count deaths before the next interview and let later drinking vary when estimating the total health cost.',
      'Ztráta práce v továrně mohla zvýšit škodlivou spotřebu u mužů, kteří dříve pili málo. Ti, kdo už za alkohol hodně utráceli, mohli být nuceni nákupy omezit. Srovnávejme obě skupiny odděleně ode dne oznámení prodeje. Započítejme úmrtí před příštím rozhovorem a při odhadu celkové zdravotní újmy připusťme i změnu následného pití.',
    ],
    lang: 'en',
    work: 'transitions-russia-crash',
  },
  {
    id: 'czech-leave',
    title: 'Is longer maternal care always beneficial? The impact of a 4-year paid parental leave',
    author: 'Alena Bičáková and Klára Kalíšková',
    year: '2024',
    journal: 'Journal of Population Economics 37(2), 36',
    doi: '10.1007/s00148-024-01010-1',
    url: 'https://link.springer.com/article/10.1007/s00148-024-01010-1',
    format: 'text',
    version: 'published',
    fit: 'partial',
    heading: [
      'Did Czech mothers stay home longer where jobs were scarce?',
      'Zůstávaly české matky déle doma tam, kde chyběla práce?',
    ],
    gap: [
      'Canada’s comparison links protected leave to continuity with an employer. Austria separates payments from protection across reforms, then uses a model to compare other combinations. Neither country supplies the missing Czech comparison between two mothers with identical allowances whose return rights expire a year apart.',
      'Kanadské srovnání spojuje ochranu místa při mateřské dovolené se setrváním u zaměstnavatele. Rakouská studie odlišuje na několika reformách dávky od ochrany a další kombinace srovnává v modelu. Ani jedna země neposkytuje chybějící české srovnání dvou matek se stejnou dávkou, kterým nárok na návrat končí s ročním odstupem.',
    ],
    locator: [
      'Section 4.1 on mothers, Table 2, panels A and C, especially the first and fourth columns.',
      'Oddíl 4.1 o matkách, tabulka 2, části A a C, zejména první a čtvrtý sloupec.',
    ],
    finding: [
      'Bičáková and Kalíšková used Czech Labour Force Survey data from 1994 to 1997. They compared changes in mothers’ economic inactivity around the eligibility cutoff for an extra year of payments. The narrowest comparison estimated an increase of 8.8 percentage points, with a standard error of 6.7 points. The broadest gave 26.7 points. Did mothers respond more in regions where unemployment had exceeded the median in 1994? None of the four comparisons detected such a difference.',
      'Bičáková a Kalíšková využily údaje z českého výběrového šetření pracovních sil za roky 1994 až 1997. Porovnaly změny ekonomické neaktivity matek kolem hranice nároku na další rok příspěvku. Při nejužším vymezení byl odhad nárůstu 8,8 procentního bodu se směrodatnou chybou 6,7 bodu. Při nejširším vymezení činil 26,7 bodu. Reagovaly matky silněji v regionech, kde nezaměstnanost v roce 1994 přesahovala medián? Ani jedno ze čtyř srovnání takový rozdíl neprokázalo.',
    ],
    limit: [
      'A regional unemployment rate says little about whether a particular workshop still exists three years after a birth. The statutory period of protection stayed fixed. The estimates can miss a sizeable difference between permanent employees and parents whose contracts expired.',
      'Regionální míra nezaměstnanosti mnoho neříká o tom, zda konkrétní dílna tři roky po porodu ještě funguje. Zákonná doba ochrany se nezměnila. Odhady mohou přehlédnout značný rozdíl mezi zaměstnanci na dobu neurčitou a rodiči, jimž mezitím skončila smlouva.',
    ],
    verdict: [
      'Scarce local jobs alone look less convincing as an explanation for taking the fourth year. A parent can still fear losing a particular skilled position. Compare mothers whose firms guarantee an extra year with others in the same occupation, including new applicants. More returns to the same firm alongside fewer hires would expose a tradeoff hidden by the regional average.',
      'Samotný nedostatek míst v regionu se jako vysvětlení čerpání čtvrtého roku jeví méně přesvědčivě. Rodič se přesto může obávat ztráty konkrétní kvalifikované práce. Porovnejme matky, kterým podnik zaručuje místo o rok déle, s ostatními ve stejné profesi a zahrňme i nové uchazečky. Častější návraty při menším náboru by odhalily střet zájmů, který regionální průměr zakrývá.',
    ],
    lang: 'en',
    work: 'incidence-ages',
  },
  {
    id: 'mao-leap',
    title: 'The Institutional Causes of China’s Great Famine, 1959–1961',
    author: 'Xin Meng, Nancy Qian and Pierre Yared',
    year: '2015',
    journal: 'The Review of Economic Studies 82 (4), 1568–1611',
    doi: '10.1093/restud/rdv016',
    url: 'https://pierreyared.s3.us-east-2.amazonaws.com/famines.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Liu and colleagues compare the political connections of provincial leaders. Kung and Zhou examine hometown ties and grain returned for resale. Both find room for discretion, but neither directly links a dated plea from a threatened village to a delivery and the subsequent fate of its residents.',
      'Liu a jeho kolegové srovnávají politické vazby vedení provincií. Kung a Zhou zkoumají vztahy k rodnému kraji a obilí vracené ke zpětnému prodeji. Oba výzkumy nacházejí prostor pro vlastní rozhodování, ale ani jeden nespojuje datovanou prosbu ohrožené vesnice s dodávkou a následným osudem jejích obyvatel.',
    ],
    heading: [
      'How much did an old harvest still predict?',
      'Jak dobře předpovídala výkup sklizeň před dvěma lety?',
    ],
    locator: [
      'Page 1605, table 7, first two columns, procurement and production two years earlier, 1953–64.',
      'Strana 1605, tabulka 7, první dva sloupce, výkup a výroba o dva roky dříve v období 1953–1964.',
    ],
    finding: [
      'Meng, Qian and Yared compare reported procurement with grain production two years earlier. An extra kilogram produced per person predicted about 1.24 kilograms more collected per person in their first regression. Adding the urban population share and a combined measure of Great Leap policies leaves an estimate of 0.64 kilograms. Past harvests still predicted current collections after allowing for differences in political mobilization, including participation in communal kitchens.',
      'Meng, Qian a Yared srovnávají vykázaný výkup s produkcí obilí o dva roky dříve. Kilogram navíc vyrobený na osobu v první regresi předpovídal zhruba o 1,24 kilogramu vyšší výkup na osobu. Po zahrnutí podílu městského obyvatelstva a souhrnného ukazatele politik Velkého skoku činí odhad 0,64 kilogramu. Dřívější sklizně tedy předpovídaly současný výkup i po zohlednění rozdílů v politické mobilizaci včetně účasti na společném stravování.',
    ],
    limit: [
      'These coefficients describe a statistical relationship across provinces and years. They are not statutory collection rates. The sample falls from 228 observations to 216 when controls enter, so changes in sample composition may also explain part of the difference.',
      'Koeficienty popisují statistickou souvislost napříč provinciemi a roky. Nejde o předepsané sazby výkupu. Po přidání kontrolních proměnných klesne počet pozorování z 228 na 216, takže část rozdílu může vysvětlovat i změna složení vzorku.',
    ],
    verdict: [
      'A well-connected official could win a grain release despite a rigid first demand. That possibility strengthens the case for local discretion while exposing the cost of making survival depend on influence. Compare appeals filed after equally poor harvests, recording the original quota, later returns and deaths before relief arrived.',
      'Funkcionář s dobrými kontakty mohl získat obilí zpět i přes nepružný původní požadavek. Tato možnost posiluje argument pro místní rozhodování a zároveň ukazuje cenu závislosti přežití na vlivu. Srovnejme žádosti podané po stejně špatných sklizních. Zaznamenejme původní kvótu, pozdější zpětné dodávky a úmrtí před příchodem pomoci.',
    ],
    lang: 'en',
    work: 'reform-china-grain',
  },
  {
    id: 'wage-floor',
    title: 'Minimum Wage Shocks, Employment Flows, and Labor Market Frictions',
    author: 'Arindrajit Dube, T. William Lester and Michael Reich',
    year: '2016',
    journal: 'Journal of Labor Economics 34(3), 663–704',
    doi: '10.1086/685449',
    url: 'https://dl.dropboxusercontent.com/s/jp4ycsy6ncmumxk/DLR2016_JOLE.pdf',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    heading: [
      'Does a higher floor fill more restaurant vacancies?',
      'Přibude po zvýšení minimální mzdy nástupů do restaurací?',
    ],
    gap: [
      'The US comparison measures hiring and departures around minimum wage changes. The Ethiopian trial changes the cost of reaching a possible job for unemployed young people. Combining their results cannot tell us whether the same wage law would have a different effect after a bus route opens.',
      'Americké srovnání měří nástupy a odchody při změnách minimální mzdy. Etiopský experiment mění mladým nezaměstnaným náklady na cestu za možnou prací. Spojením výsledků nezjistíme, zda by tentýž mzdový předpis působil jinak po otevření autobusové linky.',
    ],
    locator: [
      'Page 687, Table 3, column 4, and p. 693, Table 5, restaurant workers by tenure.',
      'Strana 687, tabulka 3, sloupec 4 a s. 693, tabulka 5 o pracovnících restaurací podle délky zaměstnání.',
    ],
    finding: [
      'Dube, Lester and Reich compared neighboring US counties on opposite sides of state borders, allowing each pair its own time pattern. For restaurant workers, their estimates imply that a 10% increase in the minimum wage corresponded approximately to 2.1% higher earnings, 2.6% fewer hires and 2.3% fewer departures. The estimated change in employment was about minus 0.2% and statistically uncertain. Fewer hires therefore tell only half the story.',
      'Dube, Lester a Reich srovnávali sousední okresy na protilehlých stranách hranic amerických států. U každé dvojice zohlednili její vlastní vývoj v čase. V restauracích odpovídalo zvýšení minimální mzdy o 10 % podle odhadů přibližně o 2,1 % vyšším výdělkům, o 2,6 % menšímu počtu nástupů a o 2,3 % menšímu počtu odchodů. Odhad poklesu zaměstnanosti asi o 0,2 % byl statisticky nejistý. Samotné zpomalení náboru tedy zachycuje jen část změny.',
    ],
    limit: [
      'A hire can replace someone who just left. The county comparison does not count rejected applications, identify the wage offered by the next restaurant or tell us how many employees could reach it after closing time.',
      'Nový pracovník může vystřídat člověka, který právě odešel. Okresní srovnání nepočítá odmítnuté žádosti, nezjišťuje mzdu nabízenou v další restauraci ani kolik lidí by se tam po zavírací době dostalo.',
    ],
    verdict: [
      'Workers may gain because better pay makes staying worthwhile. A first applicant could then face fewer openings. The figures give little support to a broad promise of extra hiring. Ask restaurants how many vacancies went unfilled before the increase. A rise in first hires at previously understaffed shops with few rivals would favor the employer power explanation.',
      'Lidé mohou získat tím, že se jim při lepší mzdě vyplatí zůstat. Zájemce o první práci tak ale může najít méně volných míst. Čísla dávají slabou oporu obecnému příslibu většího náboru. Zjistěme, kolik míst zůstávalo v restauracích před zvýšením mzdy neobsazených. Kdyby v místech s malou konkurencí přijímaly restaurace, kterým dříve chyběli lidé, více začátečníků, podpořilo by to výklad založený na tržní síle zaměstnavatele.',
    ],
    lang: 'en',
    work: 'livelihoods-worker-flows',
  },
  {
    id: 'convict-leasing',
    title: 'The Political Economy of Incarceration in the Cotton South, 1910–1925',
    author: 'Christopher Muller and Daniel Schrage',
    year: '2021',
    journal: 'American Journal of Sociology 127 (3), 828–866',
    doi: '10.1086/718045',
    url: 'https://escholarship.org/content/qt5jb7286v/qt5jb7286v.pdf?download=1',
    format: 'pdf',
    version: 'published',
    fit: 'partial',
    gap: [
      'Schwarz explains how Georgia’s prison finances encouraged leasing. Naidu and Yuchtman connect British employers’ labour demand to criminal prosecutions for breach of contract. Neither directly measures how a Southern planter might use a payment to keep someone out of prison and under his control.',
      'Schwarzová vysvětluje, jak financování věznic v Georgii podporovalo pronájem vězňů. Naidu a Yuchtman spojují poptávku britských zaměstnavatelů po práci s trestním stíháním za porušení smlouvy. Ani jedna práce přímo neměří, jak mohl jižanský plantážník platbou uchránit člověka před vězením a zároveň ho udržet ve své moci.',
    ],
    heading: [
      'What happened to the option of a fine when cotton yields fell?',
      'Co se stalo s možností zaplatit pokutu, když klesly výnosy bavlny?',
    ],
    locator: [
      'Pages 839–840, especially note 17 on Hancock County Superior Court minutes, 1913–1923',
      'Strany 839–840, zejména poznámka 17 k zápisům soudu v okrese Hancock z let 1913–1923',
    ],
    finding: [
      'Muller and Schrage examined sentencing in Georgia’s Hancock County around the arrival of the cotton boll weevil. For property offences that ever drew prison in the records, the option to pay a fine went from the most common sentence in the five years before infestation to the least common in the five years after. Prison sentences moved the other way. A 1921 newspaper account also describes planters becoming less willing to pay defendants’ fines as demand for workers fell.',
      'Muller a Schrage zkoumali rozsudky v okrese Hancock v Georgii před příchodem květopasa bavlníkového a po něm. Vybrali majetkové delikty, za které v záznamech alespoň jednou padl trest vězení. V pěti letech před napadením bavlníků byla nejčastějším výsledkem možnost zaplatit pokutu. V následujících pěti letech byla nejvzácnější. U vězení se pořadí obrátilo. Také dobový tisk roku 1921 popisoval, že s poklesem poptávky po pracovnících klesá ochota plantážníků platit pokuty za obžalované.',
    ],
    limit: [
      'These records capture sentences in one county after Georgia ended convict leasing. They do not name every payer or show what a debtor owed in return. Changes in charges, judges or defendants could also alter the mix of sentences.',
      'Záznamy zachycují rozsudky jediného okresu z doby, kdy už Georgia pronájem vězňů zrušila. Neuvádějí všechny plátce ani to, co od dlužníků požadovali na oplátku. Skladbu trestů mohly měnit i změny v obžalobách, osobách soudců či složení obžalovaných.',
    ],
    verdict: [
      'A low imprisonment rate can coexist with severe private domination when employers have an incentive to pay fines. Abolishing a prison contract may leave this route open. To distinguish an advance from forced service, check what happened when workers tried to repay a new employer’s loan with wages earned elsewhere.',
      'Nízký podíl vězněných se může slučovat s tvrdou nadvládou soukromých zaměstnavatelů, pokud se jim vyplácí hradit pokuty. Zrušení pronájmu vězňů může tuto cestu ponechat otevřenou. Zálohu od nucené služby odlišíme podle toho, co následovalo, když se pracovník pokusil půjčku novému zaměstnavateli splatit ze mzdy vydělané jinde.',
    ],
    lang: 'en',
    work: 'incidence-weevil',
  },
]
