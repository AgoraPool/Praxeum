// Each score concerns the earlier reading at fc2d22c. Keep this baseline
// separate from the reply and the journal evidence added after the audit.
export type Review = {
  id: string
  gap: 0 | 1 | 2
  evidence: 0 | 1 | 2
  title: string
  objection: string
  diagnosis: string
  test: string
  section: string
  reply: string
}
export const reviewCs: Record<string, string> = {}
function tr(en: string, cs: string) {
  reviewCs[en] = cs
  return en
}

export const reviews: Review[] = [
  {
    id: 'marx-value',
    gap: 2,
    evidence: 2,
    title: tr(
      'Can workers leave wage labor together?',
      'Mohou se zaměstnanci osamostatnit všichni najednou?',
    ),
    objection: tr(
      'Each worker might be able to set up shop if the others stay employed. A class can still depend on selling its labor because too few workers can exercise that option together.',
      'Každý pracovník by si mohl otevřít dílnu, kdyby ostatní zůstali zaměstnanci. Celá třída však může být dál závislá na prodeji pracovní síly, protože tuto možnost má současně jen málokdo.',
    ),
    diagnosis: tr(
      'Changing the spinner’s options clarifies one bargain. Neither that example nor correlations between prices and labor hours show how many people could secure independent livelihoods at once.',
      'Změnou možností přadláka lépe porozumíme jedné dohodě. Příklad ani korelace cen s odpracovanými hodinami nám neřeknou, kolik lidí by se současně dokázalo uživit ve vlastním.',
    ),
    test: tr(
      'Vary access to tools across entire local markets. Track durable earnings, customers lost by other producers and the wages available to people who stay in employment.',
      'V různých obcích zpřístupněme nástroje různému podílu obyvatel. Sledujme dlouhodobé výdělky, úbytek zákazníků u jiných výrobců a nabídky mezd pro ty, kdo zůstanou v zaměstnání.',
    ),
    section: 'Could the whole workshop leave?',
    reply: tr(
      'In northern Uganda, groups offered start-up grants earned 38% more after four years. By year nine the comparison group had caught up, although differences in assets and skilled work remained. The experiment leaves open what happens to customers and wages when everyone can leave.',
      'Na severu Ugandy vydělávaly skupiny, které dostaly nabídku grantu na rozjezd podnikání, po čtyřech letech o 38 % více. Do devátého roku srovnávací skupina náskok dohnala, i když rozdíly v majetku a kvalifikované práci zůstaly. Co se stane se zakázkami a mzdami, když mohou odejít všichni, pokus neřeší.',
    ),
  },
  {
    id: 'marx-history',
    gap: 1,
    evidence: 1,
    title: tr('Can a crop failure undo land reform?', 'Může neúroda zvrátit pozemkovou reformu?'),
    objection: tr(
      'Even an honest initial division can leave households more vulnerable if customary access becomes a plot that a creditor can seize. A shared crop failure may force many families to sell at once.',
      'I poctivé počáteční rozdělení může domácnosti ohrozit, když se zvykové právo užívání změní v parcelu, kterou může zabavit věřitel. Při plošné neúrodě musí mnoho rodin prodávat najednou.',
    ),
    diagnosis: tr(
      'The enclosure evidence covers yields and distribution at reorganization. The restitution argument asks who lost land then, leaving open how new rules redistribute it in a later crisis.',
      'Výzkum ohrazování sleduje výnosy a rozdělení půdy při změně uspořádání. Úvaha o restitucích se ptá, kdo tehdy přišel o půdu. Jak ji nová pravidla přerozdělí při pozdější krizi, zůstává otevřené.',
    ),
    test: tr(
      'Compare neighboring villages hit by the same bad harvest under different rights to mortgage land. Follow credit access, consumption and land concentration through recovery.',
      'Po stejné neúrodě porovnejme sousední vesnice s různými pravidly pro zastavení půdy. Až do zotavení sledujme dostupnost úvěru, spotřebu a koncentraci vlastnictví.',
    ),
    section: 'A deed in a drought',
    reply: tr(
      'Rainfall shocks increased land transactions in rural India, especially where banks were absent. Many buyers had once been landless. To distinguish opportunity from dispossession, follow sellers through recovery and check which rights they could pledge.',
      'Při výkyvech srážek přibývalo na indickém venkově převodů půdy, hlavně tam, kde chyběly banky. Mnozí kupující sami dříve půdu nevlastnili. Příležitost od ztráty obživy odlišíme lépe, když zjistíme, jak se prodávající zotavili a jaká práva směli zastavit.',
    ),
  },
  {
    id: 'marx-crisis',
    gap: 2,
    evidence: 1,
    title: tr(
      'Can a recovery fit Marx’s theory of crisis?',
      'Zapadá oživení do Marxovy teorie krizí?',
    ),
    objection: tr(
      'A temporary squeeze on profitability can stall accumulation. Bankruptcies can then cheapen assets enough for investment to resume, so recovery itself can fit a Marxian account of recurrent crises.',
      'Dočasný pokles ziskovosti může zastavit akumulaci. Úpadky pak mohou zlevnit aktiva natolik, že se investice obnoví. I oživení tedy může zapadat do marxovského výkladu opakovaných krizí.',
    ),
    diagnosis: tr(
      'The technology example and the profit series challenge an inevitable slide toward collapse. They do little to separate a cyclical profit squeeze from a fall in demand or tighter credit.',
      'Příklad s technologií a časová řada ziskovosti zpochybňují nevyhnutelný sestup ke kolapsu. Cyklický pokles ziskovosti však jen obtížně odliší od propadu poptávky či zpřísnění úvěru.',
    ),
    test: tr(
      'Across several cycles, test whether expected margins lead investment cuts among firms with similar orders, debt and borrowing costs. Check whether buyers of distressed assets restart investment first.',
      'V několika cyklech ověřme, zda u firem s podobnými zakázkami, dluhem a cenou úvěru předchází pokles očekávaných marží škrtům v investicích. Začínají jako první znovu investovat kupci zlevněných aktiv z konkurzu?',
    ),
    section: 'How a recovery can fit the theory',
    reply: tr(
      'A recovery fits a cycle in which lower asset prices restore expected returns. The US evidence shows profitability turning down before output, but the cause of the squeeze varies. Bankruptcy research shows that liquidated assets can remain idle longer than reorganized ones. Cheap equipment helps only when somebody can finance a productive use for it.',
      'Oživení zapadá do cyklu, v němž pokles cen aktiv obnoví očekávanou výnosnost. V amerických datech se ziskovost obrací dolů dříve než výroba, ale příčina tlaku na zisk se mění. Podle výzkumu úpadků může majetek po likvidaci zůstat ladem déle než po reorganizaci. Levné vybavení pomůže, jen když někdo dokáže financovat jeho produktivní využití.',
    ),
  },
  {
    id: 'lenin-retreat',
    gap: 1,
    evidence: 1,
    title: tr(
      'Could markets feed the poorest factory workers?',
      'Dokázaly trhy uživit nejchudší dělníky?',
    ),
    objection: tr(
      'The urgent constraint was getting food to workers with worthless wages. Traders could supply half the grain and still leave a factory unable to feed its poorest shift.',
      'Naléhavým úkolem bylo dostat jídlo k dělníkům, jejichž mzdy ztratily hodnotu. Obchodníci mohli dodat polovinu obilí, a přesto nemuselo zbýt na nejchudší dělníky v továrně.',
    ),
    diagnosis: tr(
      'The sack example explains a grower’s incentive and Lenin’s figures distinguish suppliers. Neither follows the bread into households with different purchasing power.',
      'Příklad s pytli vysvětluje motivaci zemědělců a Leninova čísla rozlišují dodavatele. Ani jeden zdroj nesleduje, jak se chléb dostal do domácností s různou kupní silou.',
    ),
    test: tr(
      'Compare days without food among low-paid workers with similar access to trains but different ration coverage. Check how much grain a fixed levy could have supported at the same time.',
      'Porovnejme počet dnů bez jídla u špatně placených dělníků se stejně dostupnou železnicí, ale různým přístupem k přídělům. Kolik obilí by tehdy vynesla předem stanovená dávka v naturáliích?',
    ),
    section: 'A sack in town and an empty lunch pail',
    reply: tr(
      'A bread card could protect a family when wages lost value, yet priority went to selected factories and promised supplies sometimes failed. A fixed levy could also fund rations if it raised enough grain after delivery losses. Compare actual days without bread in similar households alongside the food left to farming families.',
      'Když mzdy ztrácely hodnotu, mohl chlebový lístek rodinu chránit. Přednost ale dostávaly vybrané továrny a slíbené dodávky někdy nepřišly. Příděly mohla zajistit i pevná naturální daň, pokud by po ztrátách při přepravě vynesla dost obilí. Srovnejme skutečný počet dnů bez chleba v podobných domácnostech i to, kolik jídla zůstalo zemědělcům.',
    ),
  },
  {
    id: 'stalin-industry',
    gap: 2,
    evidence: 1,
    title: tr(
      'Who would have paid for spare wartime capacity?',
      'Kdo by zaplatil záložní kapacity pro případ války?',
    ),
    objection: tr(
      'A network of machine shops able to switch production after an invasion has insurance value. A peacetime buyer might never pay to keep that spare capacity alive.',
      'Síť strojíren, které dokážou po napadení země změnit výrobu, má hodnotu pojistky. V době míru se nemusí najít zákazník ochotný udržovat rezervní kapacitu.',
    ),
    diagnosis: tr(
      'Comparing investment with collectivization is essential. The tank totals tell us little about which prewar redundancies kept production going after plants were lost.',
      'Rozlišit investice a kolektivizaci je zásadní. Souhrnné počty tanků ale málo vypovídají o tom, které předválečné rezervy umožnily pokračovat ve výrobě po ztrátě závodů.',
    ),
    test: tr(
      'Trace substitute suppliers and restart dates for a component in short supply. Could long-term purchase contracts have kept the same fallback available without seizing farms?',
      'Dohledejme náhradní dodavatele nedostatkové součástky a data obnovení výroby. Dokázaly by dlouhodobé odběratelské smlouvy zajistit stejnou zálohu bez zabírání statků?',
    ),
    section: 'The insurance hidden in a small order',
    reply: tr(
      'Soviet orders gave civilian factories experience they could draw on during the invasion. That is a real case for paying to keep capacity available. Yet at one reassembled plant only 7% of tanks accepted in 1942 were recorded free of defects, so count usable deliveries and repairs as well as output. The evidence leaves open whether advance contracts could have secured comparable reserves without forced collectivization.',
      'Sovětské zakázky daly civilním továrnám zkušenosti, které mohly využít po napadení země. To je vážný důvod platit za udržování záložních kapacit. V jednom znovu sestaveném závodě však v roce 1942 prošlo přejímkou bez záznamu o závadě jen 7 % převzatých tanků, takže vedle objemu výroby sledujme i provozuschopnost a opravy. Zůstává otevřené, zda by předem uzavřené smlouvy zajistily srovnatelné rezervy bez nucené kolektivizace.',
    ),
  },
  {
    id: 'grain-famine',
    gap: 1,
    evidence: 0,
    title: tr(
      'Who got grain when transport was at risk?',
      'Kdo dostal obilí, když hrozilo ochromení dopravy?',
    ),
    objection: tr(
      'A government might favor industrial districts to keep railways and food distribution running. That could shift hunger toward producing areas even without an ethnic objective.',
      'Vláda mohla přednostně zásobovat průmyslové oblasti, aby udržela v chodu železnice a rozvoz potravin. Hlad by tak mohl postihnout více zemědělské oblasti i bez záměru zasáhnout konkrétní etnikum.',
    ),
    diagnosis: tr(
      'The reading already reports the ethnic gradient in grain retained beyond Ukraine. The unresolved issue is whether transport needs could explain the pattern alongside deliberate restrictions on escape.',
      'Rozbor už ukazuje, že i za hranicemi Ukrajiny souviselo množství ponechaného obilí s národnostním složením. Zbývá vysvětlit, zda tento vztah mohly vedle záměrného omezování útěku vyvolat i potřeby dopravy.',
    ),
    test: tr(
      'Match districts on harvest damage, rail access and urban provisioning obligations. A persistent disparity in both grain retained and permission to leave would weaken the logistics defense.',
      'Porovnejme okresy s obdobnými škodami na úrodě, přístupem k železnici i povinnostmi zásobovat města. Přetrvávající rozdíl v ponechaném obilí i povoleních k odjezdu by oslabil obhajobu založenou na potřebách dopravy.',
    ),
    section: 'What if the railway stops?',
    reply: tr(
      'Keeping railways running could justify priority deliveries, and food aid also favored some areas important for the next harvest. In February–July 1933 the recorded aid amounted to 22.3 kilograms per rural resident in Odesa region and 3.9 in Kyiv region. These averages cannot explain bans on escape. Compare retained food and freedom to leave among districts with similar transport obligations.',
      'Udržení železnic v provozu mohlo odůvodnit přednostní dodávky. Potravinová pomoc zvýhodňovala i některé oblasti důležité pro příští sklizeň. Od února do července 1933 připadlo v Oděské oblasti na obyvatele venkova 22,3 kilogramu evidované pomoci, v Kyjevské 3,9. Tyto průměry nevysvětlí zákaz útěku, proto u okresů s podobnými dopravními povinnostmi srovnejme ponechané potraviny i svobodu odejít.',
    ),
  },
  {
    id: 'real-socialism',
    gap: 1,
    evidence: 1,
    title: tr(
      'Who speaks for workers outside the factory?',
      'Kdo zastupuje pracovníky mimo podnik?',
    ),
    objection: tr(
      'Workers in one factory can defend their jobs by shifting costs to everyone else. Socialist control might therefore require consumers and workers elsewhere to share investment decisions.',
      'Dělníci jedné továrny mohou chránit svá místa přenesením nákladů na ostatní. Socialistická kontrola by proto mohla vyžadovat, aby o investicích spolurozhodovali i spotřebitelé a zaměstnanci jiných podniků.',
    ),
    diagnosis: tr(
      'The reading separates control from inheritance and asks who can remove a director. Recall by one workforce leaves open the standing of people who lose access to a scarce input.',
      'Rozbor odděluje rozhodovací pravomoc od dědictví a ptá se, kdo může ředitele odvolat. Možnost odvolání zaměstnanci jediného závodu neřeší hlas těch, kdo přijdou o přístup ke vzácnému vstupu.',
    ),
    test: tr(
      'Give two elected councils incompatible claims on one machine. Specify who can override the allocation and whether losing users can finance a replacement outside the federation.',
      'Dvě volené rady si nárokují týž stroj. Určeme, kdo může rozhodnutí o přídělu změnit a zda neúspěšní zájemci mohou financovat náhradní stroj mimo svaz.',
    ),
    section: 'Two majorities claim the same machine',
    reply: tr(
      'Consumers and workers can share authority. A review of four Québec cooperatives reports little conflict on three boards, with uneven attendance at some member meetings. To test a wider federation, give rival councils one machine and require a decision rule, an appeal and a way for the losing group to finance a substitute.',
      'Spotřebitelé a zaměstnanci se mohou o pravomoci dělit. Přehled čtyř québeckých družstev uvádí málo sporů ve třech představenstvech, ale také nerovnoměrnou účast na některých členských schůzích. Širší svaz prověřme na jediném stroji pro dvě soupeřící rady. Kdo rozhodne, ke komu se lze odvolat a jak si neúspěšná skupina může zaplatit náhradu?',
    ),
  },
  {
    id: 'cuba-health',
    gap: 1,
    evidence: 1,
    title: tr(
      'What protection does universal care buy?',
      'Před čím chrání všeobecná zdravotní péče?',
    ),
    objection: tr(
      'Universal care can buy insurance against losing access when a family loses income. A national infant mortality series might barely move even if that protection improves sharply.',
      'Všeobecná péče může rodinu chránit před ztrátou přístupu k lékaři při propadu příjmů. Celostátní kojenecká úmrtnost se přitom nemusí téměř změnit, i když se tato ochrana výrazně zlepší.',
    ),
    diagnosis: tr(
      'The reading compares survival trends and training within clinics. Patients already diagnosed with hypertension reveal little about who missed diagnosis when work or transport failed.',
      'Rozbor srovnává vývoj úmrtnosti i vzdělávání personálu ordinací. Z údajů o lidech s již zjištěným vysokým tlakem se mnoho nedozvíme o těch, kteří kvůli ztrátě práce či dopravy na vyšetření nedorazili.',
    ),
    test: tr(
      'Follow comparable households through income shocks and record missed diagnoses, treatment gaps and travel costs. Include patients who never reached a clinic in either system.',
      'Sledujme srovnatelné domácnosti při výpadku příjmů a zjišťujme nezachycená onemocnění, přerušení léčby i jízdné. V obou systémech zahrňme i lidi, kteří se do ordinace vůbec nedostali.',
    ),
    section: 'The illness that never reached the waiting room',
    reply: tr(
      'Coverage can insure a family against a sudden bill even without an immediate change in mortality. Cuban household screening found a third of hypertensive adults in the study lacked a diagnosis. A Colombian comparison suggests subsidized coverage can reduce financial risk, but testing Cuba’s protection requires following families through income shocks, including those missing care.',
      'I bez okamžité změny úmrtnosti může pojištění chránit rodinu před nečekaným účtem. Při vyšetření v kubánských domácnostech neměla třetina účastníků s vysokým tlakem stanovenou diagnózu. Kolumbijské srovnání naznačuje, že dotované pojištění může snížit finanční riziko. Ochranu na Kubě je třeba ověřit sledováním rodin během výpadků příjmu včetně těch, které péči nedostaly.',
    ),
  },
  {
    id: 'cuba-embargo',
    gap: 2,
    evidence: 1,
    title: tr(
      'Did isolation help create Cuba’s controls?',
      'Přispěla izolace Kuby k zavedení regulací?',
    ),
    objection: tr(
      'When an embargo cuts access to credit, a central importer may stretch scarce foreign exchange by pooling orders. Some domestic controls could be responses to isolation, so holding them fixed understates the cost of sanctions.',
      'Když embargo omezí přístup k úvěrům, společný dovozce může sdružováním objednávek šetřit nedostatkové devizy. Část domácí regulace může být reakcí na izolaci, takže předpoklad její neměnnosti podhodnotí dopady sankcí.',
    ),
    diagnosis: tr(
      'The two-barrier example shows why adding losses double counts a shipment. The trade scenarios leave open how Havana would change its rules after reliable credit returned.',
      'Příklad dvou překážek ukazuje, jak bychom mohli ztrátu jedné zásilky započítat dvakrát. Obchodní scénáře nechávají otevřené, jak by Havana změnila pravidla po obnovení spolehlivého úvěrování.',
    ),
    test: tr(
      'Track comparable inputs as financing restrictions ease at different dates. Do import permissions broaden first for the newly financeable goods, and do independent orders become cheaper than pooled purchases?',
      'Sledujme srovnatelné vstupy, u nichž se omezení financování uvolňují v různou dobu. Uvolní se dovoz nejprve u nově financovatelného zboží a vyjdou samostatné objednávky levněji než společné nákupy?',
    ),
    section: 'Why might a baker want a state buyer?',
    reply: tr(
      'Restrictions on payment made pooling scarce foreign exchange more attractive. Washington eased the timing rule in 2015, yet Cuba’s state buyer still held exclusive authority over US agricultural purchases in the 2016 trade report. Researchers find household consumption vulnerable to sanctions, but no study here isolates the savings from exclusive purchasing. Compare pooled and independent orders on equal credit terms, including delays and unmet demand.',
      'Omezení plateb zvýšilo přitažlivost společného hospodaření s nedostatkovými devizami. Washington v roce 2015 zmírnil pravidla pro termín úhrady, ale podle obchodní zprávy z roku 2016 měl na nákup amerických zemědělských produktů dál výhradní právo kubánský státní podnik. Výzkum ukazuje citlivost spotřeby domácností na sankce, žádná ze zdejších studií však nevyčísluje samotný přínos výhradního nákupu. Srovnejme společné a samostatné objednávky za stejných úvěrových podmínek včetně zpoždění a neuspokojené poptávky.',
    ),
  },
  {
    id: 'mao-leap',
    gap: 0,
    evidence: 0,
    title: tr(
      'Could local officials soften a disastrous plan?',
      'Mohli místní úředníci zmírnit následky zhoubného plánu?',
    ),
    objection: tr(
      'Local officials could use discretion to soften a bad central rule. Neighboring communes facing similar drought might therefore have very different survival prospects under the same plan.',
      'Místní funkcionáři mohli využít svou volnost ke zmírnění špatného ústředního pravidla. I při stejném plánu a podobném suchu se proto vyhlídky na přežití v sousedních komunách mohly velmi lišit.',
    ),
    diagnosis: tr(
      'The Sichuan comparison already finds substantial local variation and weighs weather. Unexplained differences do not identify which officials secured food or when it arrived.',
      'Srovnání v S’-čchuanu už ukazuje výrazné místní rozdíly a zvažuje vliv počasí. Nevysvětlené odchylky neurčí, kteří funkcionáři jídlo zajistili ani kdy přišlo.',
    ),
    test: tr(
      'Link dated appeals and grain releases to subsequent deaths among similarly exposed counties. Compare officials punished for reporting a shortfall with those granted relief.',
      'V podobně postižených okresech spojme data žádostí a uvolnění obilí s následnou úmrtností. Porovnejme funkcionáře potrestané za hlášení nedostatku s těmi, kteří získali pomoc.',
    ),
    section: 'The second decision about the same grain',
    reply: tr(
      'Provinces with more local cadres in leadership had lower famine mortality in one study. Another links hometown ties to senior officials with larger grain transfers back to counties. A release to a favored county can hurt another, so check the dispatch date, both destinations and the fate of officials who asked for help.',
      'V jedné studii měly provincie s větším zastoupením místních funkcionářů ve vedení nižší úmrtnost za hladomoru. Druhá spojuje vazby vysokých představitelů k rodnému kraji s většími zpětnými dodávkami obilí. Zvýhodnění jednoho okresu může poškodit druhý, proto ověřme datum odeslání, obě místa určení i osud funkcionářů, kteří požádali o pomoc.',
    ),
  },
  {
    id: 'china-poverty',
    gap: 2,
    evidence: 2,
    title: tr(
      'Did collective firms help rural China prosper?',
      'Pomohly kolektivní podniky čínskému venkovu k prosperitě?',
    ),
    objection: tr(
      'Collective ownership could give a rural workshop access to credit and customers while households kept more of their harvest. A village might need both institutions to make the jump into manufacturing.',
      'Kolektivní vlastnictví mohlo venkovské dílně otevřít přístup k úvěru a zákazníkům, zatímco domácnostem zůstávalo víc z úrody. K přechodu na průmyslovou výrobu mohla obec potřebovat obě instituce.',
    ),
    diagnosis: tr(
      'The reading tests crop incentives, tariff changes and support to larger firms. It misses the contested role of local collective ownership in creating jobs outside agriculture.',
      'Rozbor zkoumá motivaci pěstitelů, změny cel i podporu větších firem. Míjí spor o to, jakou úlohu mělo místní kolektivní vlastnictví při vytváření pracovních míst mimo zemědělství.',
    ),
    test: tr(
      'Compare firms facing similar competitors and credit terms before and after ownership changes. Track both output from the same equipment and what happens to household earnings and village debts.',
      'Porovnejme podniky s podobnou konkurencí a úvěrovými podmínkami před změnou vlastnictví a po ní. Sledujme výkon stejných strojů i vývoj příjmů domácností a dluhů obcí.',
    ),
    section: 'Who owned the workshop next door?',
    reply: tr(
      'Collective workshops could use equipment efficiently even if clearer claims to control and income improved financial performance. The measures answer different questions. Connecting either gain to poverty requires tracing wages, local budgets and who absorbed bad debts.',
      'Kolektivní dílny mohly využívat stroje efektivně, i když jasnější práva na řízení a příjem zlepšovala finanční výsledky. Ukazatele odpovídají na různé otázky. Chceme-li posoudit vliv na chudobu, musíme sledovat mzdy, obecní rozpočty a to, kdo nesl ztráty ze špatných úvěrů.',
    ),
  },
  {
    id: 'lange-prices',
    gap: 1,
    evidence: 1,
    title: tr(
      'Would a deposit make planners tell the truth?',
      'Přiměla by záloha plánovače k pravdivým hlášením?',
    ),
    objection: tr(
      'A public exchange could let workshops submit conditional bids for bundles and require a deposit when they reserve scarce parts. Managers would bear a cost for exaggerating demand even without private ownership.',
      'Veřejná burza by mohla přijímat podmíněné nabídky dílen na celé sady dílů a při rezervaci vybírat zálohu. I bez soukromého vlastnictví by vedoucí za nadsazenou poptávku něco zaplatili.',
    ),
    diagnosis: tr(
      'The repair shops illustrate how the size of a price adjustment affects convergence. Honest reports enter the example by assumption, so the example cannot assess a rule designed to elicit them.',
      'Opravny ukazují, jak velikost cenového kroku ovlivňuje přibližování k rovnováze. Příklad předpokládá pravdivá hlášení, a tak nelze posoudit pravidlo, které má k pravdivosti motivovat.',
    ),
    test: tr(
      'Repeat the exercise with complementary parts, uncertain orders and deposits charged to a binding budget. Count idle stocks, unfinished repairs and attempts to shift losses to the next budget.',
      'Zopakujme pokus se vzájemně se doplňujícími díly, nejistými zakázkami a zálohami hrazenými z pevného rozpočtu. Spočítejme ležící zásoby, nedokončené opravy a pokusy převést ztráty do dalšího rozpočtu.',
    ),
    section: 'A reservation costs the workshop something',
    reply: tr(
      'A workshop can bid for both parts together and forfeit a deposit on cancellation. That makes exaggeration costly if the budget binds, yet a speculative booking can still displace a certain repair. Course allocation and auction experiments support parts of this design while leaving truthful forecasts and investment in new capacity open.',
      'Dílna může nabídnout cenu za oba díly společně a při zrušení přijít o zálohu. Závazný rozpočet tak zdražuje nadsazování poptávky, ale spekulativní rezervace stále může vytlačit jistou opravu. Přidělování předmětů studentům a aukční experimenty podporují části návrhu. Pravdivost předpovědí a investice do nových kapacit zůstávají otevřené.',
    ),
  },
  {
    id: 'tito-enterprises',
    gap: 1,
    evidence: 1,
    title: tr(
      'Can worker control insure jobs?',
      'Může samospráva zaměstnanců ochránit pracovní místa?',
    ),
    objection: tr(
      'Worker control can act as insurance. Members might accept lower pay or shorter hours to keep jobs through a slump when households cannot buy comparable insurance elsewhere.',
      'Dělnická samospráva může sloužit jako pojištění. Členové mohou přijmout nižší odměnu či kratší úvazek, aby za propadu udrželi místa, pokud domácnosti jinde podobné pojištění neseženou.',
    ),
    diagnosis: tr(
      'The membership example explains reluctance to hire and the Yugoslav evidence tests firm behavior. The value of stability to households and the cost to applicants remain hard to see together.',
      'Příklad s členstvím vysvětluje neochotu nabírat a jugoslávské údaje zkoumají chování podniků. Hodnotu stability pro domácnosti a náklady pro uchazeče však těžko vyčteme současně.',
    ),
    test: tr(
      'After a similar demand shock compare hours, household earnings and job loss for members and outsiders. Include entry rates and the cost of any subsidized loans.',
      'Po podobném poptávkovém šoku porovnejme hodiny, výdělky domácností a ztráty míst u členů i nečlenů. Započtěme přístup k členství a cenu případných zvýhodněných úvěrů.',
    ),
    section: 'A vote on the next pay packet',
    reply: tr(
      'Sharing a pay cut can keep every household above its rent bill. Italian cooperatives had steadier employment and more variable wages. In Uruguay firms rescued by workers survived longer while their workers earned less. Judging Yugoslav councils still requires following applicants and temporary workers as well as members.',
      'Rozložení mzdového výpadku může všem domácnostem umožnit zaplatit nájem. Italská družstva vykazovala stabilnější zaměstnanost a proměnlivější mzdy. V Uruguayi podniky zachráněné zaměstnanci přežívaly déle, ale jejich pracovníci vydělávali méně. K posouzení jugoslávských rad je třeba vedle členů sledovat také uchazeče a dočasné pracovníky.',
    ),
  },
  {
    id: 'prague-reform',
    gap: 1,
    evidence: 1,
    title: tr(
      'Could Czech councils stand up to ministries?',
      'Dokázaly se podnikové rady postavit ministerstvům?',
    ),
    objection: tr(
      'Councils could curb ministerial patronage by contesting appointments and transfers. Such control could matter even while many prices remained regulated.',
      'Podnikové rady mohly omezit ministerský klientelismus tím, že by zpochybnily jmenování ředitelů a převody prostředků. Taková kontrola mohla mít význam i při regulaci řady cen.',
    ),
    diagnosis: tr(
      'The account separates Šik’s proposals from implementation and explains the short window for observation. Formal powers alone reveal little about who won a contested decision.',
      'Výklad odlišuje Šikovy návrhy od praxe a vysvětluje krátké období, které lze sledovat. Formální pravomoci málo vypovídají o tom, kdo prosadil své při skutečném sporu.',
    ),
    test: tr(
      'Match council minutes to ministerial correspondence, appointments and actual funding decisions. Look for reversals that survived political pressure and compare similar plants without councils.',
      'Spojme zápisy rad s korespondencí ministerstev, jmenováním ředitelů a skutečným přidělením peněz. Hledejme změny, které odolaly politickému tlaku, a porovnejme je s podobnými závody bez rad.',
    ),
    section: 'A contest at Škoda Plzeň',
    reply: tr(
      'At Škoda Plzeň the council dismissed three senior officials in March 1969 despite pressure to retain two. In October one of the three replaced the director the council had chosen. Workers could contest appointments, but that power proved fragile. Independent control over funding would require separate evidence.',
      'V plzeňské Škodě rada v březnu 1969 odvolala tři vedoucí pracovníky přes tlak na ponechání dvou z nich. V říjnu jeden z trojice vystřídal ředitele, kterého rada vybrala. Pracovníci mohli zasáhnout do obsazování funkcí, tato pravomoc však byla křehká. Nezávislou kontrolu financování je třeba doložit zvlášť.',
    ),
  },
  {
    id: 'cybersyn',
    gap: 2,
    evidence: 2,
    title: tr(
      'Could residents choose what to build?',
      'Mohli by obyvatelé rozhodovat, co se postaví?',
    ),
    objection: tr(
      'A network could report bottlenecks while affected residents choose among rival investments. A community can value fewer preventable deaths more than larger cash returns even if poor families have little purchasing power.',
      'Síť by mohla hlásit úzká místa a dotčení obyvatelé by vybírali mezi investicemi. Obec může dát přednost menšímu počtu odvratitelných úmrtí před vyšším peněžním výnosem, i když mají chudé rodiny nízkou kupní sílu.',
    ),
    diagnosis: tr(
      'The truck example shows why faster reports leave the choice of priorities open. It provides no evidence on whether deliberation can fill that gap in a real investment budget.',
      'Příklad s nákladními vozy ukazuje, proč rychlejší hlášení ponechává volbu priorit otevřenou. Nedokládá, zda ji dokáže v reálném investičním rozpočtu vyřešit veřejná diskuse.',
    ),
    test: tr(
      'Hold resources constant and change who selects projects. Compare which neighborhoods receive services, health outcomes, maintenance costs and benefits forgone elsewhere.',
      'Při stejných zdrojích změňme způsob výběru projektů. Porovnejme, které čtvrti získají služby, jak se změní zdraví obyvatel, kolik stojí údržba a o co lidé přijdou jinde.',
    ),
    section: 'What if residents set the priorities?',
    reply: tr(
      'Brazilian budgets link participation to health spending and lower infant mortality. Randomizing voting procedures in Indonesia changed satisfaction more clearly than project selection. Residents can help choose ends. Neither study tests Chile’s network or how to value scarce inputs across an entire economy.',
      'V Brazílii se zapojení veřejnosti pojilo s výdaji na zdraví a nižší kojeneckou úmrtností. Náhodné přidělení způsobu hlasování v Indonésii změnilo spokojenost zřetelněji než výběr projektů. Obyvatelé mohou pomoci zvolit cíle. Ani jedna studie nezkoumá chilskou síť či ocenění vzácných vstupů v celé ekonomice.',
    ),
  },
  {
    id: 'walmart',
    gap: 2,
    evidence: 2,
    title: tr(
      'Can a head office invest well without internal bids?',
      'Umí ústředí dobře investovat bez vnitřní dražby?',
    ),
    objection: tr(
      'Headquarters can move investment between plants without each plant bidding for capital on a market. If managers pool information and redirect scarce funding well, internal planning reaches beyond routine logistics.',
      'Ústředí může přesouvat investice mezi závody, aniž každý závod soutěží o kapitál na trhu. Dokážou-li vedoucí propojit informace a dobře přesměrovat vzácné zdroje, sahá vnitřní plánování za běžnou logistiku.',
    ),
    diagnosis: tr(
      'The dispatch example identifies outside prices and a profit constraint. It leaves the actual productivity of investment decisions inside that constraint untested.',
      'Příklad s dispečinkem ukazuje vnější ceny a požadavek ziskovosti. Produktivitu investičních rozhodnutí uvnitř těchto mezí však neověřuje.',
    ),
    test: tr(
      'Follow an unexpected opportunity at one plant. Measure the losses at plants that give up resources, total productivity and whether access to the chief executive also predicts funding.',
      'Sledujme nečekanou příležitost v jednom závodě. Změřme ztráty v závodech, které se vzdají zdrojů, celkovou produktivitu i to, zda financování předpovídají také vazby na vedení.',
    ),
    section: 'Can a head office invest well?',
    reply: tr(
      'US firms with limited financing shifted investment toward plants that became easier to supervise. Productivity rose overall. Personal connections can convey useful knowledge or reward favoritism. These studies of other firms support internal capital allocation while leaving open who corrects a mistake if every project has the same funder.',
      'Americké firmy s omezeným financováním přesunuly investice k závodům, na které se dalo snáze dohlížet. Celková produktivita vzrostla. Osobní vazby mohou přenášet užitečné znalosti i odměňovat protekci. Studie jiných firem podporují vnitřní přidělování kapitálu. Kdo napraví chybu, mají-li všechny projekty jediného investora, zůstává otevřené.',
    ),
  },
  {
    id: 'merchant-law',
    gap: 2,
    evidence: 2,
    title: tr(
      'Can repeat customers steer private justice?',
      'Mohou stálí klienti ovlivnit rozhodčí řízení?',
    ),
    objection: tr(
      'A merchant house that hires arbitrators every month knows whose name to strike. A worker who appears once cannot exert the same pressure, even if nobody pays a bribe.',
      'Obchodní dům, který vybírá rozhodce každý měsíc, ví, čí jméno vyškrtnout. Pracovník, který se řízení účastní jednou v životě, nemá stejný vliv, i když nikdo nikoho neuplatí.',
    ),
    diagnosis: tr(
      'The fair records show who could seize goods, and the collusion model explains when rivals might discipline a corrupt judge. Neither checks whether honest arbitrators lose work when they rule against the regular customer.',
      'Záznamy z trhů ukazují, kdo mohl zabavit zboží, a model tajné dohody vysvětluje, kdy mohou konkurenti usměrnit úplatného soudce. Nezjistíme z nich, zda i poctiví rozhodci přicházejí o práci, když rozhodnou proti stálému zákazníkovi.',
    ),
    test: tr(
      'Start with randomly drawn lists and compare who gets appointed with who was available. Does the advantage shrink when claimants share records or when neither side can veto a name?',
      'Začněme náhodně sestavenými seznamy a porovnejme skutečně jmenované rozhodce se všemi navrženými. Zmenší se výhoda firmy, když žalobci sdílejí záznamy nebo když žádná strana nemůže jména vetovat?',
    ),
    section: 'Who can afford to learn the judges?',
    reply: tr(
      'A repeat player can shape the pool of arbitrators as well as a particular appointment. Securities disputes give reason to take that risk seriously. Changing panel size also changes how awards are distributed, so appointment and voting rules need separate tests.',
      'Opakovaný účastník může vedle konkrétního jmenování ovlivnit i okruh rozhodců. Spory o cenné papíry dávají důvod brát riziko vážně. Velikost senátu rovněž mění rozložení náhrad, proto potřebujeme oddělené testy výběru a hlasování.',
    ),
  },
  {
    id: 'ujamaa-villages',
    gap: 2,
    evidence: 2,
    title: tr(
      'Did forced resettlement leave a legacy of cooperation?',
      'Vedlo nucené přesídlení k trvalejší spolupráci?',
    ),
    objection: tr(
      'Bringing families together might build habits of cooperation that outlast the first school or well. Children could inherit a stronger voice in public decisions even when their parents opposed relocation.',
      'Soustředění rodin mohlo vést k návykům spolupráce, které přetrvaly déle než první škola či studna. Děti mohly získat větší vliv na veřejné rozhodování, i když jejich rodiče přesídlení odmítali.',
    ),
    diagnosis: tr(
      'The reading establishes compulsion and describes later collective land claims. It offers no comparison of whether cooperation improved public services more broadly or who bore the long-term costs.',
      'Rozbor dokládá donucení a popisuje pozdější společné nároky na půdu. Chybí srovnání, zda spolupráce zlepšila i další veřejné služby a na koho dopadly dlouhodobé náklady.',
    ),
    test: tr(
      'Compare upkeep of schools and wells in districts with different relocation rates but similar earlier services. Follow displaced claimants and ask whether shared institutions could have formed without compulsory residence.',
      'Srovnejme péči o školy a studny v okresech s různou mírou přesídlení a obdobnými výchozími službami. Sledujme vysídlené žadatele o půdu a ptejme se, zda by společné instituce vznikly i bez povinného bydliště.',
    ),
    section: 'After the first school opens',
    reply: tr(
      'School funding proved resilient to ethnic diversity in a Tanzanian district. National institutions and compulsory relocation changed together, making attribution difficult. Land disputes reveal losses that a functioning school can easily hide.',
      'Financování škol v jednom tanzanském okrese obstálo i při etnické rozmanitosti. Celostátní instituce se měnily současně s nuceným stěhováním, takže příčinu určíme těžko. Spory o půdu odhalují ztráty, které může fungující škola snadno zakrýt.',
    ),
  },
  {
    id: 'science-funding',
    gap: 2,
    evidence: 2,
    title: tr(
      'Whose illnesses attract research funding?',
      'Na čí nemoci se najdou peníze na výzkum?',
    ),
    objection: tr(
      'Patients with the most to gain can offer the least revenue. Even a research industry rich in patents may systematically neglect their diseases.',
      'Pacienti, kterým by léčba pomohla nejvíc, mohou firmám přinést nejmenší tržby. I odvětví s mnoha patenty může jejich nemoci soustavně opomíjet.',
    ),
    diagnosis: tr(
      'The grant studies ask whether more patents or papers appear. They leave open which patients move to the front of the queue when purchasing power changes.',
      'Studie o grantech zjišťují, zda přibude patentů či článků. Neříkají, kteří pacienti dostanou přednost, když se změní kupní síla.',
    ),
    test: tr(
      'Track trials across diseases after a buyer promises to purchase a vaccine. Compare expected health gains with those of the projects losing scientists and funding.',
      'Sledujte vývoj klinických studií u různých nemocí poté, co se odběratel zaváže koupit vakcínu. Očekávané přínosy pro zdraví porovnejte s přínosy projektů, které o vědce a peníze přijdou.',
    ),
    section: 'Whose illness makes a good investment?',
    reply: tr(
      'Expected sales influence drug development. Public purchasing can redirect research, yet estimated benefits from extra vaccine trials vary sharply. A credible proposal must name both the neglected patients and the research that would lose resources.',
      'Očekávané tržby ovlivňují vývoj léčiv. Veřejné nákupy mohou výzkum přesměrovat, ale odhadované přínosy dodatečných zkoušek vakcín se značně liší. Věrohodný návrh musí určit opomíjené pacienty i výzkum, který přijde o zdroje.',
    ),
  },
  {
    id: 'warlords',
    gap: 1,
    evidence: 1,
    title: tr(
      'Can competing police firms serve the same landlords?',
      'Mohou si bezpečnostní firmy konkurovat ve službách stejných pronajímatelů?',
    ),
    objection: tr(
      'Landlords could buy a perfectly competitive policing service that keeps tenants from organizing. A change of contractor would leave that power intact.',
      'Majitelé domů si mohou na konkurenčním trhu objednat ostrahu, která bude nájemníkům bránit ve sdružování. Výměna firmy by na této moci nic nezměnila.',
    ),
    diagnosis: tr(
      'The port example recognizes that workers lack the owner’s say. Medellín shows how rival centers of force can coexist, but tells us little about an appeal against the paying client.',
      'Příklad přístavu ukazuje, že dělníci nemají stejné slovo jako vlastník. V Medellínu vedle sebe působí různé ozbrojené složky, o možnosti domoci se práva proti platícímu klientovi však víme málo.',
    ),
    test: tr(
      'Follow tenants who challenged a search ordered by the landlord. Could they secure an independent hearing, stay in their homes and collect damages against the client’s wishes?',
      'Sledujte nájemníky, kteří napadli prohlídku nařízenou majitelem domu. Mohli se i přes jeho odpor obrátit na nezávislý soud, zůstat v bytě a vymoci si odškodnění?',
    ),
    section: 'Three bids for the same search',
    reply: tr(
      'A change of guards can leave the landlord’s power intact. Milwaukee owners facing municipal sanctions discouraged emergency calls, while access to lawyers helped New York tenants resist eviction. Neither setting tests a private patrol directly. A tenant still needs a way to challenge the person paying the guard without losing the lease.',
      'Výměna strážných nemusí na moci pronajímatele nic změnit. V Milwaukee majitelé pod hrozbou městských sankcí odrazovali nájemníky od tísňového volání, zatímco v New Yorku pomohl nájemníkům právník bránit se vystěhování. Ani jeden případ přímo neprověřuje soukromou ostrahu. Nájemník musí mít možnost bránit se tomu, kdo strážné platí, aniž by přišel o nájem.',
    ),
  },
  {
    id: 'safety-net',
    gap: 1,
    evidence: 2,
    title: tr('Can a donor silence a striker?', 'Může dárce umlčet stávkujícího?'),
    objection: tr(
      'A meal can buy a donor influence over a hungry family. A right to relief matters most when the applicant has just joined a strike against the largest donor.',
      'Jídlem si může dárce koupit vliv na hladovějící rodinu. Na vymahatelném nároku na pomoc záleží nejvíc, když se žadatel právě přidal ke stávce proti největšímu dárci.',
    ),
    diagnosis: tr(
      'Church accounts measure how much money moved and the Oregon lottery measures protection against medical bills. Neither tracks retaliation against applicants after a labor dispute.',
      'Církevní účty zachycují objem peněz a oregonská loterie míru ochrany před účty za léčení. Ani jedna studie nesleduje odvetu vůči žadatelům po pracovním sporu.',
    ),
    test: tr(
      'Compare aid to strikers and equally needy neighbors before and after a walkout. Check whether an appeal restored payments in time under both public and charitable rules.',
      'Porovnejte pomoc stávkujícím a stejně potřebným sousedům před zahájením stávky a po něm. U úřadů i dobročinných spolků ověřte, zda se po odvolání podařilo výplaty včas obnovit.',
    ),
    section: 'When the donor owns the mill',
    reply: tr(
      'Corporate grants can serve political interests. In Britain outside donors helped striking miners, while in the US a law blocked extra food stamps for income lost on strike. These cases show how the source and terms of aid matter. They leave open how often a donor punishes a particular striker or how quickly an appeal restores a meal.',
      'Firemní dary mohou sloužit politickým zájmům. V Británii pomáhali stávkujícím horníkům dárci odjinud, zatímco v USA zákon bránil navýšení potravinové pomoci kvůli výpadku příjmu při stávce. Záleží tedy na zdroji a podmínkách pomoci. Nevíme však, jak často dárce trestá konkrétního stávkujícího ani jak rychle se rodina po odvolání dostane k jídlu.',
    ),
  },
  {
    id: 'swedish-funds',
    gap: 1,
    evidence: 1,
    title: tr(
      'Can a minority fund win without a vote?',
      'Může menšinový fond prosadit svou bez hlasování?',
    ),
    objection: tr(
      'A minority labor fund can organize a pivotal coalition. Managers might make concessions in advance, leaving little trace in recorded votes.',
      'I menšinový zaměstnanecký fond může sestavit rozhodující koalici. Vedení může ustoupit předem, takže se vliv v záznamech o hlasování téměř neprojeví.',
    ),
    diagnosis: tr(
      'The market share and voting limits bound formal ownership. Acknowledging a possible swing vote leaves its actual use and indirect effects unresolved.',
      'Podíl na trhu a limity hlasů vymezují formální vlastnictví. Připouštíme možnost rozhodujícího hlasu, ale jeho využití a nepřímý vliv zůstávají neprozkoumané.',
    ),
    test: tr(
      'Reconstruct coalitions in contested takeovers from correspondence and minutes. Look for changes in terms before votes where a fund could tip the balance, compared with similar bids where it could not.',
      'Z korespondence a zápisů rekonstruujme koalice při sporných převzetích. Porovnejme předhlasovací změny podmínek u podobných nabídek podle toho, zda fond mohl zvrátit výsledek.',
    ),
    section: 'The three votes that never get cast',
    reply: tr(
      'A fund can win a change in the proposed board before anyone votes by threatening to back a rival. Swedish nomination committees and private British negotiations show where such influence could surface. Proving a gain for Swedish workers requires an earlier proposal, a credible coalition and a concession linked to its intervention.',
      'Hrozbou podpory soupeře může fond prosadit změnu navrženého složení správní rady ještě před hlasováním. Švédské nominační výbory a neveřejná britská jednání ukazují, kde hledat stopy takového vlivu. Přínos pro švédské pracovníky vyžaduje doložit původní návrh, věrohodnou koalici a ústupek související s jejím zásahem.',
    ),
  },
  {
    id: 'market-power',
    gap: 2,
    evidence: 2,
    title: tr(
      'When does buying a rival make price hikes pay?',
      'Kdy se po koupi konkurenta vyplatí zdražit?',
    ),
    objection: tr(
      'Owners can buy a rival and keep both plants open. Once lost customers become sales for a sister brand, a price increase can pay without a cartel or a costly campaign to drive anyone out.',
      'Vlastníci mohou koupit konkurenta a oba závody nechat otevřené. Když ztracení zákazníci přejdou k sesterské značce, může se zdražení vyplatit i bez kartelu a nákladného vytlačování soupeře.',
    ),
    diagnosis: tr(
      'The ferry example asks how an incumbent recovers an initial sacrifice. The discussion recognizes common ownership but never measures how combining sellers changes prices once production savings are counted.',
      'Příklad s přívozem zkoumá, jak zavedená firma získá zpět počáteční ztrátu. Výklad sice zmiňuje společné vlastnictví, ale neměří, jak spojení prodejců změní ceny po započtení úspor ve výrobě.',
    ),
    test: tr(
      'Compare markets with different customer overlap and different delivery savings from the same merger. Did independent rivals raise prices too, and did entry eventually reverse those increases?',
      'Porovnejme trhy, na nichž se při stejné fúzi různě překrývá okruh zákazníků a různě se šetří na dopravě. Zdražili i nezávislí konkurenti a zvrátil nakonec zdražení vstup dalších firem?',
    ),
    section: 'When losing a customer starts to pay',
    reply: tr(
      'Savings on shipping can offset part of a merger’s effect on prices. The remaining competitors may also start pricing less aggressively. Both can happen in the same beer market, so the baseline for measuring a price increase matters.',
      'Úspory na dopravě mohou vyrovnat část cenového dopadu fúze. Zbývající konkurenti také mohou zmírnit cenový boj. Obojí se může stát na témže trhu s pivem, proto záleží na tom, vůči čemu růst ceny měříme.',
    ),
  },
  {
    id: 'wage-floor',
    gap: 0,
    evidence: 0,
    title: tr(
      'Can a minimum wage help fill vacancies?',
      'Může minimální mzda pomoci obsadit volná místa?',
    ),
    objection: tr(
      'Workers who cannot easily change employers may earn less than another hire would bring in. A common wage floor can make it profitable to fill vacancies.',
      'Kdo těžko mění zaměstnavatele, může vydělávat méně, než kolik by firmě přinesl další pracovník. Při jednotné minimální mzdě se může vyplatit obsadit volná místa.',
    ),
    diagnosis: tr(
      'The two applicants already show how this can happen. The retail study tests whether employment responds more favorably where a few firms account for much of the market.',
      'Příklad dvou uchazečů už ukazuje, jak k tomu může dojít. Studie maloobchodu zkoumá, zda si zaměstnanost vede lépe tam, kde značná část trhu připadá na několik firem.',
    ),
    test: tr(
      'Repeat the comparison where a new bus route opens access to other employers. If the hiring gain shrinks as alternatives improve, the explanation based on employer power gains support.',
      'Zopakujte srovnání tam, kde nová autobusová linka zpřístupní další zaměstnavatele. Slábne-li s lepší dostupností jiné práce přírůstek míst po zvýšení minimální mzdy, svědčí to pro výklad založený na tržní síle zaměstnavatelů.',
    ),
    section: 'Suppose a bus reaches the next shop',
    reply: tr(
      'A higher floor can make a vacancy worth filling or keep a worker from leaving in the first place. A US border study found fewer hires and departures with little change in total jobs. Ethiopian transport subsidies improved job search, but whether better transport changes the hiring effect of a wage floor remains open.',
      'Vyšší minimální mzda může vést k obsazení volného místa nebo zabránit odchodu dosavadního pracovníka. Studie z hranic amerických států zjistila méně nástupů i odchodů při malé změně celkové zaměstnanosti. Příspěvky na dopravu v Etiopii usnadnily hledání práce. Zda lepší doprava mění dopad minimální mzdy na nábor, zůstává otevřené.',
    ),
  },
  {
    id: 'income-security',
    gap: 2,
    evidence: 2,
    title: tr(
      'Does the power to refuse a job help other workers?',
      'Pomáhá možnost odmítnout práci i ostatním?',
    ),
    objection: tr(
      'Workers who can afford to turn down bad jobs may stop underbidding one another. A longer search for one claimant could improve another worker’s prospects.',
      'Lidé, kteří si mohou dovolit odmítnout špatnou práci, se nemusí předhánět v tom, kdo přijme nižší mzdu. Delší hledání jednoho uchazeče může zlepšit vyhlídky druhého.',
    ),
    diagnosis: tr(
      'The bus fare and severance examples explain a recipient’s decision. Following recipients alone misses the competing applicants and the offers employers make to people already on staff.',
      'Příklady s jízdným a odstupným vysvětlují rozhodování příjemce. Pokud sledujeme jen příjemce, unikne nám dopad na ostatní uchazeče i na nabídky pro stávající zaměstnance.',
    ),
    test: tr(
      'After an extension limited to one group, follow nearby jobseekers who did not qualify. Check separately whether raising the weekly payment changed wages for those still employed.',
      'Po prodloužení podpory jen pro jednu skupinu sledujte místní uchazeče, na které se změna nevztahovala. Zvlášť ověřte, zda se zvýšením týdenní dávky změnily mzdy těch, kdo dál pracovali.',
    ),
    section: 'One vacancy, two jobseekers',
    reply: tr(
      'In Austria some workers outside an extension of benefits found jobs faster. Separate reforms produced little evidence of a large wage gain. Less competition for a vacancy can improve the chance of being hired even when the employer offers the same pay.',
      'V Rakousku někteří pracovníci bez nároku na prodlouženou podporu našli práci rychleji. Jiné reformy poskytly jen málo důkazů pro výrazný růst mezd. Menší konkurence o místo může zvýšit šanci na přijetí, i když zaměstnavatel nabízí stejnou mzdu.',
    ),
  },
  {
    id: 'atlantic-slavery',
    gap: 1,
    evidence: 1,
    title: tr(
      'How quickly could free labor have supplied cotton?',
      'Jak rychle mohli bavlnu dodat svobodní pracovníci?',
    ),
    objection: tr(
      'An input with a small share of total income can be a bottleneck. A shortage of suitable raw cotton during the first wave of mechanization could have delayed learning and investment in related trades.',
      'I vstup s malým podílem na celkovém důchodu může být úzkým místem. Nedostatek vhodné bavlny v první vlně mechanizace mohl zpozdit získávání zkušeností i investice v návazných oborech.',
    ),
    diagnosis: tr(
      'The evidence on wealth and substitution shows real links and possible alternatives. It leaves the time needed to arrange credit, transport and a reliable supply of the right fiber uncertain.',
      'Doklady o majetku a zastupitelnosti ukazují skutečné vazby i možné alternativy. Není jasné, jak dlouho by trvalo zajistit úvěr, přepravu a spolehlivý přísun vhodného vlákna.',
    ),
    test: tr(
      'Match mill requirements to the costs and expansion rates of suppliers using free labor. When studying interruptions, separate cotton scarcity from wartime disruption to finance and shipping.',
      'Porovnejme požadavky přádelen s náklady a tempem růstu dodavatelů se svobodnou pracovní silou. U výpadků dodávek oddělme nedostatek bavlny od válečného narušení úvěrů a přepravy.',
    ),
    section: 'A substitute measured in yarn',
    reply: tr(
      'British engineers improved machinery for Indian cotton within a year of the US Civil War’s outbreak. Cotton towns still suffered a lasting setback in population relative to other towns. Earlier mills had less technical experience, and colonial India cannot stand in for a wholly free labor market.',
      'Britští konstruktéři vylepšili stroje pro indickou bavlnu už v prvním roce americké občanské války. Bavlnářská města přesto počtem obyvatel trvale zaostala za vývojem ostatních měst. Dřívější přádelny měly méně zkušeností a koloniální Indie nemůže posloužit jako vzor zcela svobodného trhu práce.',
    ),
  },
  {
    id: 'congo-concessions',
    gap: 1,
    evidence: 1,
    title: tr('Did buyers reward violence in the Congo?', 'Odměňovali odběratelé násilí v Kongu?'),
    objection: tr(
      'European buyers could keep a supplier violent by setting demanding terms and accepting cheap rubber without asking how it was collected. Abolishing a territorial privilege might leave the commercial reward for coercion intact.',
      'Evropští odběratelé mohli podporovat násilí přísnými podmínkami a nákupem levného kaučuku bez otázek po jeho původu. Obchodní odměna za donucení mohla přežít zrušení územní výsady.',
    ),
    diagnosis: tr(
      'Casement documents hostages and a commission on turnover. Harms follows falling output as vines ran out, which makes the end of one concession a poor test of whether a different buyer would have changed enforcement.',
      'Casement dokládá braní rukojmí a provizi z obratu. Harms sleduje pokles produkce při vyčerpání lián, takže ze zániku jedné koncese těžko poznáme, zda by jiný odběratel změnil způsob vymáhání dodávek.',
    ),
    test: tr(
      'Match purchase terms and guard records across posts with similar access to vines. Did coercion ease when buyers had to document the supplier’s conduct, even where local officials kept their powers?',
      'Srovnejme kupní podmínky a záznamy stráží na stanicích s podobnou dostupností lián. Ubylo donucování tam, kde odběratelé museli dokládat postup dodavatele a místní úředníci přitom neztratili pravomoci?',
    ),
    section: 'Can the buyer pay for violence without ordering it?',
    reply: tr(
      'Modern African mining data link high mineral prices to violence near mines. Discouraging purchases in eastern Congo also redirected some fighting toward gold and increased looting. A test of buyer responsibility at the rubber posts needs purchasing terms and testimony protected from the guards.',
      'Novodobá data z afrických dolů spojují vyšší ceny nerostů s násilím v okolí těžby. Omezení nákupů ve východním Kongu však také přesunulo část bojů za zlatem a přibylo rabování. K posouzení odpovědnosti kupců kaučuku potřebujeme nákupní podmínky a svědky chráněné před strážemi.',
    ),
  },
  {
    id: 'india-industry',
    gap: 2,
    evidence: 1,
    title: tr(
      'Could colonial buyers dictate prices to weavers?',
      'Mohli koloniální odběratelé diktovat tkalcům ceny?',
    ),
    objection: tr(
      'Colonial buyers could squeeze weavers through compulsory advances and exclusive delivery before British machinery won the price contest. Early losses might therefore be evidence of imperial power as well as local supply trouble.',
      'Koloniální odběratelé mohli tkalce tlačit do nevýhodných podmínek vnucenými zálohami a povinnými výhradními dodávkami dřív, než britské stroje zvítězily cenou. Rané ztráty tak mohou svědčit i o moci impéria vedle místních výrobních potíží.',
    ),
    diagnosis: tr(
      'Grain prices and the timing of mechanization challenge a simple import story. They say little about the gap between what a merchant received abroad and what a tied producer could keep.',
      'Ceny obilí a načasování mechanizace zpochybňují jednoduché vysvětlení dovozem. Málo ale vypovídají o rozdílu mezi zahraniční tržbou obchodníka a tím, co zůstalo vázanému výrobci.',
    ),
    test: tr(
      'Compare weavers of the same cloth before and after a buyer gained exclusive local rights. Track net payments, penalties for selling elsewhere and the cost of replacing advances with independent credit.',
      'Porovnejme tkalce stejné látky před získáním místních výhradních práv jedním odběratelem a po něm. Sledujme čisté platby, tresty za prodej jinam a cenu náhrady záloh nezávislým úvěrem.',
    ),
    section: 'An advance that buys a year at the loom',
    reply: tr(
      'In a 1767 inquiry a merchant working for the Dutch reported that weavers in Khattorah faced punishment for filling French orders. An advance could finance yarn, and a delivery contract could protect the buyer. Compelling artisans to accept an advance could also close off better offers. A loss of bargaining power is compatible with busy looms.',
      'Při šetření v roce 1767 popsal obchodník ve službách Nizozemců, jak v obci Khattorah trestali tkalce za práci na francouzských zakázkách. Záloha mohla zaplatit přízi a smlouva o dodávce chránit kupce. Vnucená záloha ale mohla tkalcům znemožnit přijetí lepší nabídky. Vyjednávací sílu mohli ztratit, i když stavy běžely naplno.',
    ),
  },
  {
    id: 'industrial-wages',
    gap: 1,
    evidence: 1,
    title: tr(
      'Did landlords capture industrial wage gains?',
      'Připadlo zvýšení průmyslových mezd majitelům domů?',
    ),
    objection: tr(
      'Owners can shift the cost of industrial growth onto workers through the rent on crowded housing. A stable national labor share can coexist with a local transfer to property owners.',
      'Vlastníci mohou náklady průmyslového růstu přenést na dělníky nájemným za přelidněné byty. I při stálém podílu práce na národním důchodu se mohou v konkrétním městě přesouvat příjmy k majitelům domů.',
    ),
    diagnosis: tr(
      'The family budgets and price indices capture some urban costs. They do not separate the rising cost of adding housing from the extra rent an owner can demand by blocking new homes.',
      'Rodinné rozpočty a cenové indexy zachycují část městských nákladů. Neodliší zdražení výstavby od přirážky k nájmu, kterou si může vynutit majitel bránící stavbě dalších domů.',
    ),
    test: tr(
      'Compare rents for similar rooms after mills hire at the same pace in towns with different access to building land. Check construction costs, crowding and which families moved away.',
      'Porovnejte nájmy podobných pokojů ve městech, kde továrny nabíraly stejně rychle, ale pozemky pro stavbu byly různě dostupné. Zohledněte stavební náklady, přelidnění i to, které rodiny odešly.',
    ),
    section: 'A raise that comes due on rent day',
    reply: tr(
      'Landowners can gain when better access to jobs raises the value of a location. A London railway model illustrates that gain, and later English data show house prices responding more to earnings where building is restricted. Neither measures how much of a mill worker’s raise went into the rent for an unchanged room.',
      'Lepší dostupnost práce může zvýšit cenu pozemků ve prospěch jejich vlastníků. Ukazuje to model londýnské železnice a novější anglická data zase dokládají silnější reakci cen domů na výdělky tam, kde je výstavba omezená. Ani jedna studie neměří, kolik ze zvýšení mzdy dělníka pohltil vyšší nájem za stejný pokoj.',
    ),
  },
  {
    id: 'factory-childhood',
    gap: 2,
    evidence: 1,
    title: tr(
      'Did cheap child labor keep adult wages low?',
      'Držela levná dětská práce mzdy dospělých nízko?',
    ),
    objection: tr(
      'Children working cheaply can depress adult wages enough to keep other children at work. A common age limit might raise adult earnings enough to let families keep their children in school.',
      'Levná dětská práce může srazit mzdy dospělých natolik, že do práce musejí i další děti. Jednotná věková hranice by mohla výdělky dospělých zvýšit natolik, aby si rodiny mohly dovolit nechat děti ve škole.',
    ),
    diagnosis: tr(
      'The cannery evidence separates legal pressure from new machinery. The sibling study measures a response at home, leaving the district’s adult wage response unresolved.',
      'Údaje z konzerváren rozlišují vliv zákona a nových strojů. Studie sourozenců měří reakci domácnosti, ale neříká, jak se v celém okrese změnily mzdy dospělých.',
    ),
    test: tr(
      'Compare adult pay, hours and family income across districts as enforcement spreads. Look for higher adult earnings even in families with no child directly covered by the rule.',
      'S postupným zaváděním kontrol porovnejte v jednotlivých okresech mzdy a pracovní dobu dospělých i příjmy rodin. Rostly výdělky dospělých i tam, kde se pravidlo přímo netýkalo žádného dítěte v rodině?',
    ),
    section: 'Can one family change the wage the next family earns?',
    reply: tr(
      'An age limit could raise adult pay if firms replace children with adults. Egyptian estimates suggest that children could substitute for women while working alongside men in complementary tasks. After India’s partial ban, relative child pay fell and some children became more likely to work. A rise in adult earnings large enough to keep children in school still needs to be demonstrated.',
      'Věková hranice může zvednout mzdy dospělých, pokud jimi firmy nahradí děti. Podle egyptských odhadů mohla práce dětí nahrazovat práci žen, zatímco s prací mužů se doplňovala. Po částečném zákazu v Indii klesly relativní mzdy dětí a u některých dětí vzrostla pravděpodobnost, že budou pracovat. Zda výdělky dospělých vzrostly natolik, aby děti mohly zůstat ve škole, je třeba teprve doložit.',
    ),
  },
  {
    id: 'irish-famine',
    gap: 1,
    evidence: 2,
    title: tr(
      'Did hunger help landlords take over farms?',
      'Usnadnil hlad statkářům získávání půdy?',
    ),
    objection: tr(
      'The threat of hunger could let landlords consolidate holdings cheaply. Tenants surrendering plots for food might lose the means of surviving the next harvest failure.',
      'Hrozba hladu mohla statkářům umožnit levně scelovat pozemky. Nájemci, kteří se kvůli jídlu vzdali půdy, mohli přijít o prostředky k přežití příští neúrody.',
    ),
    diagnosis: tr(
      'The debate on the quarter-acre clause records both the incentive and objections to it. County migration totals cannot tell us who ended up controlling the plots.',
      'Rozprava o pravidle čtvrt akru zachycuje motivaci i námitky proti němu. Z celkových počtů vystěhovalců v hrabstvích nepoznáme, kdo nakonec půdu ovládal.',
    ),
    test: tr(
      'Link relief applications to estate ledgers and subsequent leases near the acreage cutoff. Check whether loss of tenancy rose after the rule and whether landlords combined the surrendered plots.',
      'Propojte žádosti o pomoc s účty panství a novými smlouvami u pozemků těsně kolem rozhodné výměry. Zanikaly po zavedení pravidla nájmy častěji a slučovali vlastníci uvolněné pozemky?',
    ),
    section: 'Did leaving a field cancel the lease?',
    reply: tr(
      'Hunger could make surrender cheap for a landlord. In 1849 MPs heard of tenants returning with leases they claimed still applied after leaving their plots. Widespread evictions coincided with falling rental income. To count consolidations caused by the relief rule, match applications to the next leases on both sides of the quarter-acre cutoff.',
      'Za hladomoru mohl statkář získat půdu zpět levněji. V roce 1849 poslanci slyšeli o pachtýřích, kteří se na opuštěné pozemky vraceli se smlouvami v ruce. Za rozsáhlého vystěhovávání přitom klesaly příjmy z pachtovného. Kolik pozemků se kvůli pravidlu pro přiznání pomoci sloučilo, by pomohlo zjistit propojení žádostí s následnými smlouvami těsně nad hranicí čtvrt akru a pod ní.',
    ),
  },
  {
    id: 'bengal-famine',
    gap: 1,
    evidence: 1,
    title: tr(
      'Did wartime priorities divert rice from villages?',
      'Odčerpaly válečné priority rýži z vesnic?',
    ),
    objection: tr(
      'Wartime authorities could protect urban workers vital to production and leave rural laborers to absorb the shortage. A village might lose rice even when transport was available.',
      'Válečné úřady mohly chránit městské pracovníky nezbytné pro výrobu a nechat nedostatek dolehnout na venkovské nádeníky. Vesnice mohla přijít o rýži i tam, kde doprava fungovala.',
    ),
    diagnosis: tr(
      'The account explains purchasing power and the loss of boats. Ministers’ statements on exports give only indirect evidence about priority deliveries within Bengal.',
      'Rozbor vysvětluje změny kupní síly i ztrátu člunů. Výpovědi ministrů o vývozu vypovídají o přednostních dodávkách uvnitř Bengálska jen nepřímo.',
    ),
    test: tr(
      'Match procurement orders and urban ration records to deliveries in nearby villages sharing the same harvest shock. Did a change in priority redirect rice while the route remained open?',
      'Porovnejte příkazy k výkupu a městské přídělové záznamy s dodávkami do okolních vesnic se srovnatelnou neúrodou. Změnily nové priority směr dodávek rýže, přestože cesta zůstala průjezdná?',
    ),
    section: 'A job with a shop attached',
    reply: tr(
      'Two members of the 1945 inquiry reported that Calcutta kept 141,000 of the 206,000 tons the government handled there. Dissenters wanted more sent out, while the majority feared urban buyers would replace it by bidding up village prices. Count private purchases after each transfer and ask who could actually obtain rice through public or private relief.',
      'Podle vyšetřovací komise z roku 1945 zůstalo z 206 000 tun, které měla vláda v Kalkatě k dispozici, 141 000 tun ve městě. Část členů chtěla poslat víc mimo město, většina se obávala, že by městští kupci náhradními nákupy vyhnali ceny na venkově výš. Po každém přesunu započítejme i soukromé nákupy a zjistěme, kdo se k rýži skutečně dostal díky veřejné či soukromé pomoci.',
    ),
  },
  {
    id: 'business-hitler',
    gap: 2,
    evidence: 2,
    title: tr(
      'Who gave Hitler access to conservative leaders?',
      'Kdo Hitlerovi otevřel dveře k vůdcům konzervativců?',
    ),
    objection: tr(
      'A few financiers could bring Hitler into negotiations with conservative leaders while most firms stayed aloof. Access before the appointment could matter more than campaign cash afterward.',
      'Několik finančníků mohlo Hitlerovi otevřít cestu k jednání s konzervativními předáky, i když většina podniků zůstala stranou. Přístup k jednání před jmenováním mohl mít větší váhu než pozdější peníze na kampaň.',
    ),
    diagnosis: tr(
      'The February fundraiser comes too late to explain the appointment. The reading leaves the earlier petition and the banker who hosted talks in Cologne outside the inquiry.',
      'Únorová sbírka přišla příliš pozdě na to, aby vysvětlila jmenování. Stranou rozboru zůstává dřívější petice i bankéř, který v Kolíně nad Rýnem hostil jednání.',
    ),
    test: tr(
      'Trace who initiated each approach and what the politicians offered before and after it. Did business sponsors change a decision or provide a venue for an alliance already sought by politicians?',
      'Dohledejme, kdo dal podnět k jednotlivým schůzkám a co politici nabízeli před nimi a po nich. Změnili podnikatelé něčí rozhodnutí, nebo poskytli prostor ke spojenectví, o které už politici sami usilovali?',
    ),
    section: 'The request that came before the appointment',
    reply: tr(
      'A banker helped bring Hitler and Papen together before the appointment. The banking crisis and local associations also helped a mass movement grow. Those mechanisms can coexist. Inferring who controlled the final decision requires evidence about Hindenburg’s alternatives.',
      'Bankéř pomohl zprostředkovat setkání Hitlera s Papenem před jmenováním. Bankovní krize a místní spolky také napomohly růstu masového hnutí. Tyto mechanismy mohou působit současně. K určení, kdo ovládal konečné rozhodnutí, potřebujeme znát Hindenburgovy alternativy.',
    ),
  },
  {
    id: 'capital-coups',
    gap: 2,
    evidence: 2,
    title: tr(
      'How did firms influence covert intervention?',
      'Jak firmy ovlivňovaly tajné zásahy?',
    ),
    objection: tr(
      'A corporation can help choose an opponent, channel campaign funds and make intervention easier without issuing orders. Officials who share its priorities may even invite that cooperation.',
      'Firma může pomoci vybrat protikandidáta, směrovat peníze do kampaně a usnadnit zásah, aniž by vydávala rozkazy. Úředníci se stejnými prioritami ji mohou ke spolupráci sami přizvat.',
    ),
    diagnosis: tr(
      'The reading shows market gains and trade advantages after political decisions. Those outcomes miss the prior bargaining between firms and officials over who should act and pay.',
      'Rozbor dokládá burzovní zisky a obchodní výhody po politických rozhodnutích. Z těchto výsledků nevyčteme, jak předtím firmy s úředníky vyjednávaly o tom, kdo má jednat a platit.',
    ),
    test: tr(
      'Put corporate requests, government instructions and rejected offers on one timeline. Compare plans pursued despite business reluctance with those abandoned when firms withdrew backing.',
      'Seřaďme žádosti firem, vládní pokyny a odmítnuté nabídky podle data. Porovnejme plány prosazované přes neochotu podniků s těmi, které vláda opustila po odchodu firemních podporovatelů.',
    ),
    section: 'A company can help define the threat',
    reply: tr(
      'Before Chile’s 1970 election ITT offered funds to the CIA. The agency refused the money but advised on channeling support. After the election a CIA official sought ITT’s help. This exchange shows influence in both directions. It cannot tell us who directed the 1973 coup.',
      'Před chilskými volbami v roce 1970 nabídla ITT peníze CIA. Agentura je odmítla, ale poradila, kudy vést podporu. Po volbách pracovník CIA sám žádal ITT o pomoc. Vliv působil oběma směry. Z této výměny nezjistíme, kdo řídil převrat v roce 1973.',
    ),
  },
  {
    id: 'redlining',
    gap: 2,
    evidence: 2,
    title: tr(
      'Can wider access to mortgages deepen inequality?',
      'Může snazší přístup k hypotékám prohloubit nerovnost?',
    ),
    objection: tr(
      'Lenders can profit from segregation by offering costly loans to households excluded from cheaper channels. Approval can expand while fees and interest drain the equity that families hoped to build.',
      'Věřitelé mohou vydělávat na segregaci tím, že domácnostem bez přístupu k levnějším úvěrům nabídnou drahé půjčky. I při větším počtu schválených žádostí mohou poplatky a úroky ukrajovat z majetku, který si rodiny chtěly vytvořit.',
    ),
    diagnosis: tr(
      'The two map studies distinguish earlier segregation from subsequent neighborhood decline. Neither tracks which lender an approved applicant reaches or what comparable customers of that lender actually pay.',
      'Obě studie map rozlišují dřívější segregaci a následný úpadek čtvrtí. Ani jedna nesleduje, u kterého věřitele schválený žadatel skončí a kolik srovnatelní klienti téže společnosti skutečně platí.',
    ),
    test: tr(
      'Compare offers for equal loan risks across lenders and then within the same lender. Would giving every applicant a low-cost competing quote close the gap in total borrowing costs?',
      'Srovnejme nabídky při stejném úvěrovém riziku mezi věřiteli a pak uvnitř jedné společnosti. Uzavřel by se rozdíl v celkových nákladech, kdyby každý žadatel dostal i levnou konkurenční nabídku?',
    ),
    section: 'The expensive way into homeownership',
    reply: tr(
      'Which lender a household reaches explains much of the observed gap in high-cost loans. Online lending leaves some rate differences in place. Counting approvals misses unequal terms, and a residual rate gap alone cannot identify who steered a borrower.',
      'Velkou část pozorovaného rozdílu u drahých úvěrů vysvětluje to, ke kterému věřiteli se domácnost dostane. Část rozdílů v sazbách přetrvává i u půjček přes internet. Počet schválených žádostí přehlíží rozdílné podmínky a ze samotného rozdílu sazeb neurčíme, kdo žadatele nasměroval.',
    ),
  },
  {
    id: 'depression-slump',
    gap: 2,
    evidence: 1,
    title: tr(
      'Could installment debt spread the Depression?',
      'Mohly nákupy na splátky prohloubit velkou hospodářskou krizi?',
    ),
    objection: tr(
      'If wages lag behind productive capacity, households may sustain purchases with installment debt until layoffs force them to protect goods bought on credit. Spending can then contract fastest among families that still have jobs.',
      'Pokud mzdy zaostávají za výrobními možnostmi, domácnosti mohou nakupovat na splátky, dokud je hrozba propuštění nepřiměje chránit zboží koupené na úvěr. Nejrychleji pak mohou omezit nákupy i rodiny, které stále mají práci.',
    ),
    diagnosis: tr(
      'The decline in durable purchases fits precautionary delay, and emergency lending explains part of the later contraction. Neither comparison separates fear of future unemployment from the pressure of installments already due.',
      'Pokles nákupů zboží dlouhodobé spotřeby odpovídá opatrnému odkladu a nouzové úvěry objasňují část pozdějšího propadu. Ani jedno srovnání neodděluje strach z nezaměstnanosti od tlaku již splatných závazků.',
    ),
    test: tr(
      'Match families with similar earnings prospects but different debts contracted before the crash. Did spending fall most where creditors could repossess goods, and did repayments release spending even before jobs recovered?',
      'Porovnejme rodiny s podobnými vyhlídkami na výdělek, ale různými dluhy z doby před krachem. Klesly výdaje nejvíce tam, kde mohli věřitelé zboží odebrat, a ožily po splacení dluhu ještě před obnovou zaměstnanosti?',
    ),
    section: 'A promise against the next paycheck',
    reply: tr(
      'When a missed installment could wipe out a family’s stake in a purchase, cutting other spending made sense. Later US households spent more on everyday goods after a scheduled car loan ended. That supports the importance of payment timing. Explaining the whole slump also requires showing why creditors failed to spend or relend the proceeds promptly.',
      'Když vynechaná splátka mohla rodinu připravit o celý její podíl na koupené věci, škrty v jiných výdajích dávaly smysl. V pozdějších amerických datech domácnosti po řádném doplacení auta utrácely víc za běžné zboží. Na načasování splátek tedy záleží. K vysvětlení celé krize musíme také ukázat, proč věřitelé přijaté peníze rychle neutratili nebo znovu nepůjčili.',
    ),
  },
  {
    id: 'mortgage-crisis',
    gap: 2,
    evidence: 2,
    title: tr('Who hid the second mortgage?', 'Kdo zatajil druhou hypotéku?'),
    objection: tr(
      'A chain of paid intermediaries can sell a mortgage on terms that conceal another claim on the same house. Investors can reward volume even when the missing information is easy to state and costly to verify independently.',
      'Řetězec placených zprostředkovatelů může prodat hypotéku a přitom zamlčet další zástavní právo k témuž domu. Investoři mohou odměňovat objem obchodů i tehdy, když lze chybějící údaj snadno uvést, ale těžko nezávisle ověřit.',
    ),
    diagnosis: tr(
      'The credit score debate tests whether lenders worked less hard to screen some applicants. It never checks whether the facts passed to investors matched records that already existed.',
      'Spor o úvěrové skóre zkoumá, zda věřitelé některé žadatele prověřovali méně důkladně. Neověřuje, zda údaje předané investorům odpovídaly již existujícím záznamům.',
    ),
    test: tr(
      'Match loan disclosures to independent credit files at origination. Compare omissions on loans kept and sold, and identify which intermediary first had both records in hand.',
      'Porovnejme informace o úvěru s nezávislými úvěrovými záznamy v okamžiku jeho poskytnutí. Srovnejme chybějící údaje u ponechaných a prodaných půjček a zjistěme, který zprostředkovatel měl jako první oba záznamy v ruce.',
    ),
    section: 'The missing second claim on the house',
    reply: tr(
      'Undisclosed debt exposed investors to risks they appear to have underpriced. Yet loans kept by the lender also carried serious reporting problems. An incentive to conceal a weak loan can survive even if selling it is impossible.',
      'Zatajené dluhy vystavily investory rizikům, která zřejmě podcenili. Vážné nedostatky ve vykazování měly i úvěry, které si věřitel ponechal. Motivace skrývat slabý úvěr může přetrvat i bez možnosti prodeje.',
    ),
  },
  {
    id: 'chile-reforms',
    gap: 2,
    evidence: 1,
    title: tr(
      'Did repression decide who gained from reform?',
      'Určily represe, kdo na reformě vydělal?',
    ),
    objection: tr(
      'Repression can change which reforms survive even if open trade needs no dictator. Weakening collective bargaining before privatization could determine who captures later gains under democracy.',
      'Represe může změnit, které reformy přetrvají, i když otevřený obchod diktátora nepotřebuje. Oslabení kolektivního vyjednávání před privatizací mohlo určit, kdo za demokracie získá pozdější výnosy.',
    ),
    diagnosis: tr(
      'Plant productivity and sales to political allies address efficiency and ownership. The national income series does little to identify the wage consequences of restrictions on organizing.',
      'Produktivita závodů a prodeje politickým spojencům osvětlují efektivitu a vlastnictví. Z řady údajů o národním důchodu se málo dozvíme o dopadu omezení odborové činnosti na mzdy.',
    ),
    test: tr(
      'Compare sectors with similar import competition but different preexisting bargaining coverage. Did wages catch up with productivity where workers regained collective leverage?',
      'Srovnejme odvětví s podobným tlakem dovozu, v nichž se před reformou kolektivní smlouvy vztahovaly na různý podíl zaměstnanců. Doháněly mzdy růst produktivity tam, kde dělníci znovu získali vyjednávací sílu?',
    ),
    section: 'Who sat at the bargaining table?',
    reply: tr(
      'Chile’s 1979 decree barred bargaining across firms. Later reform debates reveal how difficult it was to rebuild wider bargaining, and one study estimates a wage premium near 20% for union members. That estimate cannot be read as the cost of the decree. Compare pay and productivity where bargaining power recovered with similar workplaces facing the same import competition.',
      'Chilský dekret z roku 1979 zakázal společné vyjednávání pracovníků více podniků. Pozdější spory o reformy ukazují, jak těžké bylo širší vyjednávání obnovit, a jedna studie odhaduje mzdovou výhodu členů odborů téměř na 20 %. Z tohoto odhadu nelze vyčíst cenu dekretu. Srovnejme mzdy a produktivitu tam, kde se vyjednávací síla zaměstnanců obnovila, s obdobnými pracovišti vystavenými stejnému tlaku dovozu.',
    ),
  },
  {
    id: 'russian-privatization',
    gap: 1,
    evidence: 0,
    title: tr(
      'Was alcohol part of the cost of privatization?',
      'Bylo pití alkoholu součástí ceny za privatizaci?',
    ),
    objection: tr(
      'A sudden loss of security can lead to heavier drinking. Controlling for alcohol could erase part of the damage a rapid sale caused.',
      'Náhlá ztráta jistot může vést k větší spotřebě alkoholu. Statistické zohlednění pití by pak mohlo zakrýt část škod vyvolaných rychlým prodejem.',
    ),
    diagnosis: tr(
      'The reading already compares models with and without drinking and identifies the earlier campaign’s end. The missing link is the timing of individual job losses relative to changes in drinking.',
      'Rozbor už srovnává modely s pitím i bez něj a zohledňuje konec dřívější kampaně. Chybí časová posloupnost ztráty práce a změn v pití u jednotlivých lidí.',
    ),
    test: tr(
      'Follow workers with similar prior consumption across fast and slow sales, including those who moved away. Did drinking diverge after layoffs or before the ownership decision?',
      'Sledujme pracovníky s podobnou předchozí spotřebou při rychlých i pomalých prodejích včetně těch, kteří se odstěhovali. Začalo se pití lišit až po propouštění, nebo už před rozhodnutím o prodeji?',
    ),
    section: 'Which drink belongs in the comparison?',
    reply: tr(
      'Layoffs could damage health by changing how people drink. In Izhevsk, earlier heavy drinking episodes also predicted losing regular work. In the 1998 crisis some newly unemployed men cut back. Follow workers before any sale announcement, then track layoffs, drinking patterns and deaths, including among movers.',
      'Alkohol mohl zprostředkovat část zdravotních dopadů propouštění. V Iževsku ale i dřívější několikadenní opilost předpovídala ztrátu pravidelné práce a za krize v roce 1998 někteří nově nezaměstnaní pití omezili. Sledujme pracovníky už před oznámením prodeje a poté zaznamenejme propuštění, změny v pití i úmrtí včetně lidí, kteří se odstěhovali.',
    ),
  },
  {
    id: 'unequal-exchange',
    gap: 1,
    evidence: 1,
    title: tr(
      'Can exporters gain while workers lose bargaining power?',
      'Mohou vývozci vydělat, i když pracovníci ztratí vyjednávací sílu?',
    ),
    objection: tr(
      'Exporters and foreign buyers can both gain while workers receive very little. Buyers may threaten to move orders when workers organize to claim a larger share.',
      'Vývozci i zahraniční odběratelé mohou vydělat, zatímco zaměstnancům připadne jen málo. Když se pracovníci spojí a žádají větší podíl, odběratelé mohou pohrozit přesunem zakázek.',
    ),
    diagnosis: tr(
      'The Egyptian export experiment measures producers’ profits. Neither those profits nor the hours embodied in trade tell us how a contract changes hired workers’ bargaining power.',
      'Egyptský vývozní experiment měří zisk výrobců. Ani zisk, ani práce obsažená ve vývozu neříkají, jak zakázka změní vyjednávací sílu zaměstnanců.',
    ),
    test: tr(
      'Link orders to payrolls before and after a bargaining reform. Compare wages, safety, hours and displaced jobs where a few buyers dominate and where suppliers can switch buyers.',
      'Propojme objednávky se mzdovými záznamy před reformou vyjednávání a po ní. Porovnejme mzdy, bezpečnost, hodiny a zaniklá místa tam, kde dominuje pár odběratelů, i tam, kde je možné je změnit.',
    ),
    section: 'Follow the order into the payroll',
    reply: tr(
      'Campaigns in Indonesia raised real wages in targeted factories, although smaller plants faced a higher risk of closure. In Bangladesh buyer enforcement strengthened safety committees and improved safety modestly, especially in better managed plants. Both results make the terms of trade worth contesting. Neither shows how many orders buyers moved in response to organizing.',
      'Kampaně v Indonésii zvedly reálné mzdy v dotčených továrnách, menším závodům však více hrozilo uzavření. V Bangladéši tlak odběratelů posílil výbory pro bezpečnost práce a mírně zlepšil bezpečnost, zvláště v lépe řízených závodech. Oba výsledky ukazují, že má smysl o podmínkách obchodu vyjednávat. Ani jeden neříká, kolik zakázek odběratelé přesunuli kvůli organizování pracovníků.',
    ),
  },
  {
    id: 'poverty-counts',
    gap: 1,
    evidence: 1,
    title: tr('What does an income poverty line miss?', 'Co nezachytí příjmová hranice chudoby?'),
    objection: tr(
      'A family can cross a cash poverty line while losing access to clinics or schooling. Public provision could also account for part of a gain credited to market income.',
      'Rodina může překročit peněžní hranici chudoby a současně ztratit přístup k lékaři či škole. Část zlepšení připisovaného tržním příjmům mohou rovněž vysvětlovat veřejné služby.',
    ),
    diagnosis: tr(
      'The reading compares long historical estimates and survey thresholds. Headcounts alone cannot separate market earnings, fiscal transfers and the actual services households receive.',
      'Text srovnává dlouhodobé historické odhady a hranice používané v šetřeních. Samotné počty chudých nerozliší pracovní příjmy, přerozdělení a skutečně dostupné služby.',
    ),
    test: tr(
      'Follow the same households across a service reform. Compare consumption after taxes and fees, treatment received, attendance and time in poverty, varying the value assigned to in-kind benefits.',
      'Sledujme stejné domácnosti při změně financování služeb. Porovnejme spotřebu po daních a poplatcích, poskytnutou léčbu, docházku a délku chudoby při různém ocenění nepeněžních plnění.',
    ),
    section: 'A clinic closes on payday',
    reply: tr(
      'Mexico’s insurance expansion reduced the risk of catastrophic expenses before researchers could detect a health improvement. In Oregon estimates of the value of insurance to recipients varied substantially with the method. Count the bills families avoid and the care they receive, then check whether the poverty trend survives different valuations.',
      'Rozšíření pojištění v Mexiku snížilo riziko finančně neúnosných výdajů, i když výzkumníci zatím nezjistili zlepšení zdraví. V Oregonu se odhady hodnoty pojištění pro příjemce výrazně lišily podle metody. Započítejme ušetřené výdaje i skutečně poskytnutou péči a ověřme, zda při různých oceněních vychází stejný trend chudoby.',
    ),
  },
  {
    id: 'wealth-dynasties',
    gap: 2,
    evidence: 2,
    title: tr(
      'Can wealth persist even as the richest families change?',
      'Dědí se majetková výhoda i při obměně nejbohatších rodin?',
    ),
    objection: tr(
      'Families can transmit an advantage through housing, credit and gifts even when the names at the very top change. A persistent head start needs no permanent monopoly by one dynasty.',
      'Rodiny mohou předávat výhodu díky bydlení, úvěrům a darům, i když se jména na špičce mění. Trvalý náskok nevyžaduje věčný monopol jedné dynastie.',
    ),
    diagnosis: tr(
      'The retention example and wealth shares show why a national ratio cannot identify heirs. They offer no family links with which to measure persistence or isolate transfers.',
      'Příklad se spořením a majetkové podíly ukazují, proč ze souhrnného poměru nepoznáme dědice. Chybí rodinné vazby, z nichž by šlo změřit přetrvávání výhody a rozlišit úlohu převodů.',
    ),
    test: tr(
      'Link the wealth ranks of several generations at similar ages. Compare adoptees with both sets of parents before and after bequests and check sensitivity to placement rules.',
      'Propojme majetkové pořadí několika generací v podobném věku. Porovnejme osvojence s oběma páry rodičů před dědictvím i po něm a prověřme vliv pravidel výběru rodin.',
    ),
    section: 'Follow a family through the distribution',
    reply: tr(
      'Swedish family records show persistence across generations. Adoptive parents’ wealth predicts children’s wealth even before inheritance. Turnover at the top is a weak defense of equal opportunity. The case for restricting gifts still needs a principle about which advantages violate others’ rights.',
      'Švédské záznamy dokládají přetrvávání výhody napříč generacemi. Majetek osvojitelů předpovídá majetek dětí i před dědictvím. Obměna na špičce je slabou obhajobou rovných příležitostí. Pro omezení darů je stále třeba určit, které výhody porušují práva ostatních.',
    ),
  },
  {
    id: 'carbon-growth',
    gap: 1,
    evidence: 1,
    title: tr(
      'Who gets to emit when carbon is scarce?',
      'Komu připadnou emise při omezeném uhlíkovém rozpočtu?',
    ),
    objection: tr(
      'A common carbon price can leave luxury emissions intact while poorer households ration heat. A planned phaseout of high-emission luxuries might preserve more essential services within the same budget.',
      'Při jednotné ceně uhlíku si bohatí mohou dál dopřávat emisně náročný luxus, zatímco chudší omezují topení. Cílené ukončení luxusní spotřeby s vysokými emisemi by mohlo při stejném limitu zachovat více základních služeb.',
    ),
    diagnosis: tr(
      'The country comparisons ask whether emissions fall fast enough and discuss liability. They leave the distribution of scarce emissions across uses open.',
      'Srovnání zemí zkoumá rychlost poklesu emisí a rozebírá odpovědnost za škody. Otevřené zůstává rozdělení omezeného množství emisí mezi různé účely.',
    ),
    test: tr(
      'Compare targeted restrictions with a carbon price rebated to households under the same cumulative cap. Track heating, mobility, imported emissions and substitution across income groups.',
      'Při stejném souhrnném stropu porovnejme cílená omezení se zpoplatněním emisí, jehož výnos se vrací domácnostem. Podle příjmů sledujme vytápění, mobilitu, emise z dovozu a přesun spotřeby.',
    ),
    section: 'A warm bedroom or another flight?',
    reply: tr(
      'A uniform price can induce a tenant to cut heating while a richer traveler keeps flying. In an 88-country model, taxing luxuries more heavily narrowed emissions inequality at a similar global household reduction. Compare both rules after returning revenues, measuring warmth, mobility and cumulative emissions including imports.',
      'Při jednotné ceně může nájemník omezit topení, zatímco bohatší cestující dál létá. V modelu 88 zemí vyšší zdanění luxusu zmírnilo nerovnost emisí při podobném celosvětovém snížení emisí domácností. Po vrácení výnosů porovnejme u obou pravidel teplo v bytech, mobilitu a souhrnné emise včetně dovozu.',
    ),
  },
  {
    id: 'unpaid-care',
    gap: 2,
    evidence: 2,
    title: tr('Who is on call when a shift changes?', 'Kdo drží pohotovost, když se změní směna?'),
    objection: tr(
      'An employer can keep a worker on call by relying on a relative to stand by for free. The firm may create the need for unpredictable care even if someone would have cared for the child anyway.',
      'Zaměstnavatel může počítat s pracovníkem na zavolání, pokud je příbuzný zdarma připraven hlídat. Dítě by hlídání potřebovalo tak jako tak, ale nutnost být neustále v pohotovosti může vznikat přímo ve firmě.',
    ),
    diagnosis: tr(
      'The household accounts put a price on work at home. They cannot show how often a manager’s last-minute decision forces a family to rearrange care.',
      'Účty domácností oceňují práci doma. Neukazují, jak často musí rodina kvůli rozhodnutí vedoucího na poslední chvíli měnit domluvené hlídání.',
    ),
    test: tr(
      'Change how far ahead shifts are announced and compare parents doing similar work. Count relatives’ canceled plans and children left alone as well as paid hours.',
      'Změňte předstih, s jakým se oznamují směny, a porovnejte rodiče s podobnou prací. Vedle placených hodin sledujte i zrušené plány příbuzných a případy, kdy děti zůstaly samy.',
    ),
    section: 'When a shift disappears, who was on call?',
    reply: tr(
      'Unstable shifts coincide with greater reliance on siblings for child care. After Seattle changed its rules, workers reported better sleep and fewer unpaid last-minute changes. The value of time relatives had to reserve remains unmeasured.',
      'Nestálé směny se pojí s častějším zapojením sourozenců do péče o děti. Po změně pravidel v Seattlu hlásili pracovníci lepší spánek a méně nekompenzovaných změn na poslední chvíli. Hodnotu času, který si museli vyhradit příbuzní, zatím neznáme.',
    ),
  },
  {
    id: 'care-penalty',
    gap: 2,
    evidence: 1,
    title: tr(
      'What happens to the caregiver after a separation?',
      'Co po rozchodu čeká toho, kdo pečoval?',
    ),
    objection: tr(
      'A mother can agree to specialize in care and still have little bargaining power once her experience falls behind. A partner’s promise to share may be worth least at separation.',
      'Matka může souhlasit s tím, že se ujme péče, a přesto ztratit vyjednávací sílu, jakmile začne zaostávat v praxi. Příslib partnera dělit se o příjem může mít nejmenší cenu právě při rozchodu.',
    ),
    diagnosis: tr(
      'Danish records track earnings and British data track spending on clothing. Neither measures what a caregiver could take away after a breakup or how long recovery took.',
      'Dánské záznamy sledují výdělky a britská data zachycují výdaje na oblečení. Ani jedna studie neměří, co pečujícímu rodiči po rozchodu zůstalo a jak dlouho trvalo, než se finančně vzpamatoval.',
    ),
    test: tr(
      'Compare parents with similar earnings before a birth across changes to pension splitting after divorce. Follow personal assets, housing security and the division of care before as well as after separation.',
      'Při změně pravidel dělení důchodových nároků po rozvodu porovnejte rodiče s podobnými výdělky před narozením dítěte. Sledujte osobní majetek, jistotu bydlení a rozdělení péče před rozchodem i po něm.',
    ),
    section: 'The family account on moving day',
    reply: tr(
      'In a West German sample, household income adjusted for household size fell about 40% for women in the year of separation. In a Swiss scenario most lawyers favored equal pension shares even when the mother faced years of rebuilding her career. The studies show what an equal split can leave unresolved. They cannot establish how a different rule would change the division of care before divorce.',
      'V roce rozchodu klesl ženám v západoněmeckém vzorku příjem domácnosti přepočtený podle počtu členů asi o 40 %. Ve švýcarském modelovém případu dala většina právníků přednost dělení důchodových úspor napůl, i když matku čekal dlouhý návrat k profesi. Studie ukazují, co může i rovné dělení nechat nevyřešené. Neurčují, jak by jiné pravidlo změnilo rozdělení péče před rozvodem.',
    ),
  },
  {
    id: 'care-services',
    gap: 1,
    evidence: 1,
    title: tr(
      'Can a nursery place make it easier to quit?',
      'Může místo ve školce usnadnit odchod z práce?',
    ),
    objection: tr(
      'A guaranteed nursery place can let a parent refuse an employer’s terms even if total hours stay unchanged. A place tied to the job may disappear just when the parent wants to leave.',
      'Jisté místo v jeslích může rodiči umožnit odmítnout podmínky zaměstnavatele i beze změny celkové pracovní doby. O místo vázané na zaměstnání může rodič přijít právě ve chvíli, kdy chce odejít.',
    ),
    diagnosis: tr(
      'The Norwegian and Quebec studies follow employment and family outcomes. They offer little evidence on keeping a place through a job change or on the terms of a replacement job.',
      'Norské a québecké studie sledují zaměstnanost a situaci rodin. O udržení místa při změně zaměstnavatele nebo o podmínkách v nové práci toho říkají málo.',
    ),
    test: tr(
      'Compare equally priced places with and without a condition of continued employment at one firm. Follow voluntary job changes, pay and interruptions in care.',
      'Porovnejte stejně drahá místa v jeslích podle toho, zda je podmínkou práce pro určitou firmu. Sledujte dobrovolné změny zaměstnání, výdělky a výpadky péče.',
    ),
    section: 'The nursery key goes back with the uniform',
    reply: tr(
      'Employees can value a workplace nursery and still feel unable to leave because they would lose the place. A US study of employer health insurance found fewer voluntary job changes when switching was costly. That comparison suggests a mechanism. Its estimate cannot tell us how often parents would change jobs if child care followed them.',
      'Zaměstnanci si mohou podnikových jeslí vážit a současně se bát změnit práci, aby o místo v jeslích nepřišli. Americká studie zdravotního pojištění přes zaměstnavatele zjistila méně dobrovolných změn práce tam, kde byl přechod nákladný. Srovnání ukazuje možný mechanismus. Neříká, jak často by rodiče měnili práci, kdyby si mohli místo v jeslích ponechat.',
    ),
  },
  {
    id: 'czech-leave',
    gap: 1,
    evidence: 0,
    title: tr(
      'Would job protection change the cost of longer leave?',
      'Změnila by ochrana místa náklady delší rodičovské?',
    ),
    objection: tr(
      'Parents can value a fourth year at home while facing an unnecessary choice between the allowance and a job. A longer payment may do less harm if a return to the same employer remains possible.',
      'Rodiče mohou o čtvrtý rok doma stát, a přitom zbytečně volit mezi příspěvkem a zaměstnáním. Delší výplata může mít menší nevýhody, pokud zůstává možnost vrátit se k témuž zaměstnavateli.',
    ),
    diagnosis: tr(
      'The Czech studies directly test what happened when benefits outlasted job protection. That comparison leaves the effect of extending both together unknown.',
      'České studie přímo zkoumají, co následovalo, když se příspěvek vyplácel déle, než trvala ochrana zaměstnání. Účinek souběžného prodloužení obojího z tohoto srovnání nevyčteme.',
    ),
    test: tr(
      'Compare otherwise similar parents entitled to the same payment but different periods of job protection. Count returns to the original employer and check whether hiring changes before a first birth.',
      'Porovnejte jinak podobné rodiče se stejným příspěvkem, ale různě dlouhou ochranou zaměstnání. Sledujte návraty k původnímu zaměstnavateli i případnou změnu náboru před narozením prvního dítěte.',
    ),
    section: 'What expires on the third birthday?',
    reply: tr(
      'Canadian leave protections helped mothers retain their original employer even when short entitlements barely changed time at home. Austrian estimates also suggest that protected leave and cash can work together. Neither study identifies what a fourth protected year in Czechia would do to hiring or the child’s later education.',
      'Kanadská ochrana zaměstnání usnadnila matkám návrat k původnímu zaměstnavateli i u krátkého volna, které dobu doma téměř nezměnilo. Také rakouské odhady naznačují, že se ochrana zaměstnání a peněžitá dávka mohou doplňovat. Ani jedna studie neurčuje, jak by čtvrtý rok ochrany v Česku ovlivnil nábor nebo pozdější vzdělání dětí.',
    ),
  },
  {
    id: 'hut-tax',
    gap: 1,
    evidence: 1,
    title: tr(
      'Who profited as the tax deadline approached?',
      'Kdo vydělal na blížící se splatnosti daně?',
    ),
    objection: tr(
      'When families sold crops to pay a levy, merchants could gain a rush of cheap produce as the deadline approached. The tax could help commercial buyers even where few farmers took plantation jobs.',
      'Když rodiny prodávaly úrodu na zaplacení daně, blížící se splatnost mohla obchodníkům přinést záplavu levného zboží. Daň tak mohla pomáhat výkupcům i tam, kde na plantáže nastoupilo málo zemědělců.',
    ),
    diagnosis: tr(
      'The Kenyan evidence shows that families with land could sell produce. It leaves the price of selling in a hurry largely out of the account of their alternatives.',
      'Keňské doklady ukazují, že rodiny s půdou mohly prodávat úrodu. Při posuzování jejich možností ale zůstává stranou, o kolik je připravil spěch s prodejem.',
    ),
    test: tr(
      'Look for a change in the collection date without a change in harvest timing. If a local price discount moves with the deadline and disappears where farmers have credit, the argument gains force.',
      'Hledejme změnu termínu výběru daně při stejném načasování sklizně. Pokud se propad místních výkupních cen přesune s termínem a zmizí tam, kde mají zemědělci přístup k úvěru, argument zesílí.',
    ),
    section: 'A farmer can pay without taking a job',
    reply: tr(
      'A cash deadline can make a family sell more grain to raise the same sum. Modern African markets show large seasonal price gaps that could obscure such an effect. Look for a local discount that moves with the collection date while harvest dates stay fixed.',
      'Kvůli splatnosti daně v hotovosti může rodina muset prodat více obilí za stejné peníze. Velké sezónní výkyvy cen známé z dnešních afrických trhů by takový vliv snadno zakryly. Hledejme místní propad cen, který se přesune s výběrem daně při stejné době sklizně.',
    ),
  },
  {
    id: 'labor-tax',
    gap: 1,
    evidence: 2,
    title: tr('Did tenants pay twice for a road?', 'Platili nájemci za cestu dvakrát?'),
    objection: tr(
      'A road paid for in compulsory work can raise the rent on nearby land. A tenant who helped build it may end up paying a landlord for the improved access.',
      'Silnice zaplacená povinnou prací může zvednout nájemné za okolní půdu. Nájemce, který ji pomohl postavit, tak může za lepší přístup nakonec platit majiteli.',
    ),
    diagnosis: tr(
      'The budget reconstruction values labor days and the investment study follows districts. Neither identifies who owned roadside land or whether higher rents absorbed the workers’ gains.',
      'Rekonstrukce rozpočtu oceňuje dny práce a studie investic sleduje okresy. Nezjišťují, komu patřila půda podél cest a zda přínos pro pracovníky nepohltil vyšší nájem.',
    ),
    test: tr(
      'Link labor rolls to leases and sales along completed and postponed routes. Compare families’ net income after rents, transport savings and any forced moves.',
      'Propojme seznamy povolaných osob s nájemními smlouvami a prodeji půdy u dokončených i odložených tras. Porovnejme čisté příjmy rodin po započtení nájmů, úspor na dopravě a případného nuceného stěhování.',
    ),
    section: 'The first rent payment after the road opens',
    reply: tr(
      'A Mexican paving experiment suggests landlords could collect some of the benefit through higher rents. Its working paper estimates a rise of about 36% from just 56 rental observations. African railway research shows lasting changes in where economic activity concentrated. Neither study traces the leases of families compelled to build French colonial roads.',
      'Pokus s asfaltováním ulic v Mexiku naznačuje, že pronajímatelé mohli část přínosu získat vyšším nájemným. Autoři v pracovní studii odhadli nárůst zhruba o 36 % na základě pouhých 56 údajů o nájemném. Výzkum afrických železnic ukazuje dlouhodobé změny v rozmístění hospodářské činnosti. Ani jedna studie nesleduje nájemní smlouvy rodin, které musely stavět silnice ve francouzských koloniích.',
    ),
  },
  {
    id: 'java-sugar',
    gap: 1,
    evidence: 1,
    title: tr(
      'Did sugar mills drain investment from nearby districts?',
      'Odlákaly cukrovary investice z okolních okresů?',
    ),
    objection: tr(
      'A mill can draw skilled workers and investment out of neighboring districts. Prosperity near a former factory may partly reflect displaced production that communities elsewhere lost.',
      'Cukrovar může odlákat kvalifikované pracovníky a investice ze sousedních okresů. Blahobyt v jeho okolí může zčásti odrážet přesun výroby, o kterou přišly obce jinde.',
    ),
    diagnosis: tr(
      'The simulated sites account for rivers and land suited to cane. Comparing local outcomes still leaves open how much manufacturing the wider region gained after workers and firms moved.',
      'Simulovaná stanoviště zohledňují řeky a půdu vhodnou pro třtinu. Z porovnání místních výsledků ale nepoznáme, kolik výroby po přesunech pracovníků a firem přibylo v širším regionu.',
    ),
    test: tr(
      'Trace where new firms and workers came from and measure output over progressively larger areas. A gain that vanishes as the comparison area expands would favor displacement.',
      'Zjistěme, odkud přišli pracovníci a firmy, a měřme výrobu na postupně větším území. Pokud by přínos s rozšiřováním oblasti zmizel, svědčilo by to pro přesun výroby.',
    ),
    section: 'A factory moves a workshop',
    reply: tr(
      'Repair shops may move toward a mill and also become more productive there. A US regional study found gains from infrastructure alongside clustering effects that canceled out nationwide. To measure Java’s net gain, include production in the districts workers left.',
      'Opravny se mohou k cukrovaru přestěhovat a zároveň tam zvýšit produktivitu. V americké studii přinesla infrastruktura užitek, zatímco vlivy soustředění firem se na úrovni celé země vyrovnaly. Pro zjištění čistého přínosu na Jávě započítejme i výrobu v okresech, odkud pracovníci odešli.',
    ),
  },
  {
    id: 'andean-mita',
    gap: 1,
    evidence: 1,
    title: tr(
      'Did selling ore help finance forced labor?',
      'Pomáhal prodej rudy financovat nucenou práci?',
    ),
    objection: tr(
      'Workers could be independent ore sellers on some days and compulsory laborers on others. What looks like a competing market could help a household cover the cost of serving the draft.',
      'Lidé mohli v některé dny samostatně prodávat rudu a jindy vykonávat nucenou práci. Zdánlivě konkurenční trh tak mohl domácnosti pomáhat nést náklady pracovní povinnosti.',
    ),
    diagnosis: tr(
      'Barragán establishes connections among labor arrangements, and Dell traces harm in sending communities. The accounts leave open how much independent work was possible for a family that refused the draft.',
      'Barragánová dokládá vazby mezi formami práce a Dellová sleduje škody v obcích, které horníky vysílaly. Otevřená zůstává otázka, kolik samostatné práce mohla získat rodina odmítající pracovní povinnost.',
    ),
    test: tr(
      'Link draft rolls to ore sales and family accounts across rotations. Did households retain access to ore and independent earnings once compulsory service ended?',
      'Propojme odvodní seznamy s prodeji rudy a rodinnými účty v jednotlivých obdobích povinné služby. Zachovaly si domácnosti přístup k rudě a vlastní výdělky i po skončení povinnosti?',
    ),
    section: 'One miner in three sets of accounts',
    reply: tr(
      'Some conscripts took paid shifts between compulsory turns or worked ore independently. Silver sales could cover the shortfall in a draft wage while also giving miners bargaining power. To separate those effects, trace what the same families earned after release where access to ore remained open.',
      'Někteří povolanci chodili mezi povinnými směnami na placené směny nebo těžili na vlastní účet. Prodej stříbra mohl doplnit nízkou odměnu za povinnou službu a zároveň posílit vyjednávací pozici horníků. Oba vlivy rozlišíme lépe podle výdělků stejných rodin po skončení služby tam, kde jim zůstal přístup k rudě.',
    ),
  },
  {
    id: 'convict-leasing',
    gap: 0,
    evidence: 0,
    title: tr(
      'Could paying a fine buy control of a worker?',
      'Šlo si zaplacením pokuty koupit moc nad pracovníkem?',
    ),
    objection: tr(
      'A planter who saves a worker from prison by paying a fine may acquire a dependent debtor. Employers can compete for control of labor while reinforcing the same racial order.',
      'Plantážník, který zaplacením pokuty uchrání pracovníka před vězením, si může vytvořit závislého dlužníka. Zaměstnavatelé mohou soupeřit o pracovní sílu a zároveň upevňovat stejný rasový řád.',
    ),
    diagnosis: tr(
      'The Georgia study already compares offenses with and without a fine option after the cotton shock. The contrast supports intervention by planters but leaves the terms of repayment obscure.',
      'Studie z Georgie už po propadu sklizně bavlny srovnává trestné činy s možností pokuty i bez ní. Rozdíl podporuje vysvětlení zásahem plantážníků, neobjasňuje však podmínky splácení.',
    ),
    test: tr(
      'Match the person paying each fine to later wage deductions and evidence of a worker trying to leave. Unconditional payments followed by free movement would weaken the debt argument.',
      'Zjistěme, kdo pokutu zaplatil, a dohledávejme pozdější srážky ze mzdy a pokusy pracovníka odejít. Platby bez podmínek následované svobodnou změnou práce by vysvětlení dluhovou závislostí oslabily.',
    ),
    section: 'A fine of one cent and another year of work',
    reply: tr(
      'An Alabama indictment described a worker arrested after leaving the man who paid his fine. A new one-cent fine and $87.05 in costs led to a longer labor contract. To measure this practice in Georgia, follow fine payments into wage books and warrants issued when workers quit.',
      'Podle obžaloby v Alabamě zatkli pracovníka po odchodu od muže, který za něj zaplatil pokutu. Nová pokuta jeden cent a náklady 87,05 dolaru vedly k delšímu pracovnímu závazku. Rozsah této praxe v Georgii by pomohlo zjistit propojení plateb pokut se mzdovými knihami a zatykači po odchodu z práce.',
    ),
  },
  {
    id: 'austerity-slump',
    gap: 2,
    evidence: 1,
    title: tr(
      'Can every country export its way out of cuts?',
      'Mohou všechny země překonat dopady škrtů vývozem?',
    ),
    objection: tr(
      'One country can offset lost orders by selling abroad while its trading partners spend. When creditors demand simultaneous cuts, each exporter can lose the foreign customers on whom its recovery plan depends.',
      'Jedna země může nahradit výpadek zakázek prodejem do zahraničí, dokud obchodní partneři utrácejí. Když věřitelé žádají souběžné škrty, mohou vývozci přijít o zahraniční zákazníky, na nichž stojí jejich plán oživení.',
    ),
    diagnosis: tr(
      'The comparisons separate spending cuts from tax rises and distinguish immediate forecasts from multiyear plans. They do not measure how much of a successful adjustment depended on borrowing or demand elsewhere.',
      'Srovnání rozlišují výdajové škrty od růstu daní a krátkodobé předpovědi od víceletých plánů. Neměří, nakolik úspěšná úprava rozpočtu závisela na půjčkách či poptávce v jiných zemích.',
    ),
    test: tr(
      'Hold the domestic package fixed and compare firms selling to countries with different consolidation dates. Use their export shares before the cuts and check for a common banking shock.',
      'Při stejných domácích opatřeních porovnejme firmy prodávající do zemí s různými termíny rozpočtových škrtů. Použijme podíly vývozu před škrty a prověřme, zda všechny nezasáhl stejný bankovní otřes.',
    ),
    section: 'Can all the depots win foreign orders?',
    reply: tr(
      'Net exports can improve even when sales abroad shrink, if imports fall faster. Goujard finds weaker growth and employment when export customers consolidate. In a separate model the central bank’s response can reverse the effect of foreign spending on Greek output. A successful adjustment in one country gives little guidance without its trading partners’ budgets and monetary conditions.',
      'Čistý vývoz se může zlepšit i při poklesu zahraničních tržeb, pokud dovoz klesne rychleji. Goujard zjišťuje slabší růst a zaměstnanost při škrtech v zemích odběratelů. V jiném modelu může reakce centrální banky obrátit směr vlivu zahraničních výdajů na řeckou produkci. Úspěch jedné země nám bez znalosti rozpočtů obchodních partnerů a měnových podmínek řekne málo.',
    ),
  },
  {
    id: 'austerity-inequality',
    gap: 1,
    evidence: 2,
    title: tr(
      'What jobs do workers accept after benefits fall?',
      'Jakou práci lidé přijímají po snížení dávek?',
    ),
    objection: tr(
      'A benefit cut can shorten unemployment by forcing people to accept jobs with lower pay and fewer guaranteed hours. Employers can capture the savings even while the headline employment rate improves.',
      'Krácení podpory může zkrátit nezaměstnanost tím, že lidi přiměje přijmout hůře placená místa s menším počtem zaručených hodin. Zaměstnavatelé mohou na úsporách vydělat, i když se vykazovaná zaměstnanost zlepší.',
    ),
    diagnosis: tr(
      'The picker’s shrinking cash reserve illustrates the mechanism. Income deciles and wage shares cannot distinguish a worse offer for the same worker from a change in who has a job.',
      'Příklad pracovnice skladu ukazuje, jak se jí tenčí rezerva. Příjmové decily ani podíl mezd neodliší horší nabídku pro tutéž pracovnici od změny ve složení zaměstnaných.',
    ),
    test: tr(
      'Compare workers just across a benefit eligibility threshold and follow earnings, guaranteed hours and job duration for a year. Faster hiring with equally good lasting matches would weaken this objection.',
      'Porovnejme pracovníky těsně po obou stranách hranice nároku na podporu a rok sledujme výdělky, zaručené hodiny a trvání práce. Rychlejší nástup na stejně dobrá a trvalá místa by námitku oslabil.',
    ),
    section: 'The wage on the next contract',
    reply: tr(
      'Longer benefit eligibility raised reemployment wages near an Austrian age cutoff and reduced them at German cutoffs. Extra time can help a worker find a better firm or leave her facing worse offers after a longer absence. Neither wage comparison establishes who gained from British cuts or how many hours the next contract guaranteed.',
      'Delší nárok na podporu zvýšil mzdu v novém zaměstnání u lidí kolem rakouské věkové hranice, zatímco u německých hranic ji snížil. Čas navíc může pomoci najít lepší firmu, ale po delší pauze mohou přicházet i horší nabídky. Ani jedno srovnání mezd neukazuje, kdo získal na britských škrtech a kolik hodin zaručovala nová smlouva.',
    ),
  },
  {
    id: 'austerity-health',
    gap: 2,
    evidence: 2,
    title: tr('Whose health suffers when care is cut?', 'Čí zdraví poškodí škrty v péči?'),
    objection: tr(
      'An older person can stay out of hospital because a relative has taken on exhausting daily care. The illness caused by a cut may appear in the caregiver’s record.',
      'Senior se může vyhnout nemocnici díky tomu, že někdo z rodiny převzal vyčerpávající každodenní péči. Zdravotní následky škrtů se pak mohou objevit v kartě pečujícího.',
    ),
    diagnosis: tr(
      'The English studies distinguish emergency visits from admissions. Neither count tells us how many relatives began providing long hours of care or what happened to their health.',
      'Anglické studie rozlišují návštěvy pohotovosti a přijetí na lůžko. Ani z jednoho počtu nevyčteme, kolik příbuzných začalo pečovat dlouhé hodiny a jak se změnilo jejich zdraví.',
    ),
    test: tr(
      'Compare families affected by a change in eligibility with families whose coverage stayed the same. Measure very long care days and carers’ health separately from the number of people helping.',
      'Porovnejte rodiny, kterým se změnil nárok na služby, s rodinami, jimž zůstal stejný. Vedle počtu pomáhajících zvlášť zjistěte, kolik lidí pečuje velkou část dne a jak na tom jsou zdravotně.',
    ),
    section: 'Whose medical record would show the cost?',
    reply: tr(
      'Japanese cuts shifted care toward long days and worsened caregivers’ health. Scottish provision drew more women into some informal care. A visit from a professional may relieve an exhausted carer while enabling a different family to start helping at home.',
      'Japonské škrty prodloužily péči a zhoršily zdraví pečujících. Skotské služby přivedly k neformální péči více žen. Návštěva profesionála může vyčerpanému člověku ulevit a jiné rodině umožnit, aby doma začala pomáhat.',
    ),
  },
  {
    id: 'greek-bonds',
    gap: 1,
    evidence: 1,
    title: tr(
      'Did creditors gain power even while losing money?',
      'Získali věřitelé vliv, i když prodělali?',
    ),
    objection: tr(
      'Creditor power can operate through conditions on refinancing even when banks take large losses. A government unable to refinance payroll has little room to reject demands about wages or pensions.',
      'Moc věřitelů se může projevovat v podmínkách dalších půjček, i když banky utrpí velké ztráty. Vláda bez peněz na příští výplaty má malý prostor odmítnout požadavky na změny mezd či důchodů.',
    ),
    diagnosis: tr(
      'The reading follows the bond exchange, bank capital and investors who exited. The distribution of influence over the accompanying budget choices receives less scrutiny.',
      'Rozbor sleduje výměnu dluhopisů, kapitál bank a odchod některých investorů. Menší pozornost věnuje tomu, kdo měl jaký vliv na související rozpočtová rozhodnutí.',
    ),
    test: tr(
      'Compare rejected and accepted plans with similar projected financing needs. Which terms changed at creditors’ insistence, and which groups lost income as a result?',
      'Porovnejme odmítnuté a přijaté plány s podobnou předpokládanou potřebou financování. Které podmínky se změnily na naléhání věřitelů a které skupiny tím přišly o příjem?',
    ),
    section: 'A wage clause in a rescue loan',
    reply: tr(
      'Private bondholders lost principal while official lenders made cuts to wage floors a condition for disbursement. Firms with more young workers saw smaller youth employment gains or even declines despite the deeper cut to the youth minimum. Draft agreements would help establish who insisted on that condition and which alternatives were available.',
      'Soukromí držitelé dluhopisů ztratili část jistiny, zatímco veřejní věřitelé podmínili vyplacení peněz snížením mzdových minim. Ve firmách s větším podílem mladých rostla jejich zaměstnanost pomaleji, nebo dokonce klesala i přes hlubší snížení jejich minima. Návrhy dohod by pomohly určit, kdo na podmínce trval a jaké byly alternativy.',
    ),
  },
]
