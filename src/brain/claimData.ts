import { normalize, tokens } from '../shared/normalize.ts'
import { reviewTerms } from './review.ts'

// These are common positions reconstructed for debate, never quotations.
// The article slug also gives each position a permanent link.
export const claimCs: Record<string, string> = {
  'Related question': 'Související otázka',
  'Debate claims': 'Tvrzení v debatě',
  'Browse claims': 'Procházet tvrzení',
  'Find a claim': 'Najít tvrzení',
  'Search claims or names…': 'Hledat tvrzení či jména…',
  'All claims': 'Všechna tvrzení',
  'The strongest case': 'Nejsilnější obhajoba',
  'Where it falls short': 'Co tvrzení nedokládá',
  'A question to press': 'Na co se dál zeptat',
  'Read the full argument': 'Přečíst celý rozbor',
  'Check the evidence': 'Prověřit důkazy',
  'Copy case link': 'Kopírovat odkaz na tvrzení',
  'Case link copied': 'Odkaz na tvrzení zkopírován',
  'Previous claim': 'Předchozí tvrzení',
  'Next claim': 'Další tvrzení',
  'No matching claims.': 'Žádné tvrzení neodpovídá hledání.',
  'Clear filters': 'Zrušit filtry',
  'Claims are paraphrases. Follow each argument to the original sources.':
    'Tvrzení jsou parafráze. U každého rozboru najdete původní prameny.',
  'See the debate guide': 'Otevřít průvodce debatou',
  'Explore claims about socialism and the state': 'Prozkoumat tvrzení o socialismu a státu',
  'Compare two studies': 'Porovnat dvě studie',
  'Who bears the costs of care, forced labor and austerity?':
    'Kdo nese náklady péče, nucené práce a rozpočtových škrtů?',
  'What the evidence shows': 'Co ukazují důkazy',
  'Peer-reviewed studies of historical claims about capitalism':
    'Recenzované studie k historickým tvrzením o kapitalismu',
  'Source and limitations': 'Zdroj a meze důkazu',
}
function tr(en: string, cs: string) {
  claimCs[en] = cs
  return en
}
export const historyGroup = tr('Capitalism in history', 'Dějiny kapitalismu')
export const costGroup = tr('Who pays?', 'Kdo platí?')
export const costTopics = [
  { id: 'care', label: tr('Care work', 'Péče') },
  { id: 'forced-labor', label: tr('Forced labor', 'Nucená práce') },
  { id: 'austerity', label: tr('Austerity', 'Škrty') },
] as const
export type CostTopic = (typeof costTopics)[number]['id']
export const groups = [
  tr('Marx’s theory', 'Marxova teorie'),
  tr('Soviet history', 'Sovětské dějiny'),
  tr('Cuba & China', 'Kuba a Čína'),
  tr('Planning', 'Plánování'),
  tr('State power', 'Státní moc'),
  tr('Work & income', 'Práce a příjmy'),
  historyGroup,
  costGroup,
]
const focusRecords: Record<string, string> = {
  'marx-value': 'marx-chinese-sectors',
  'marx-history': 'marx-hawaii-cession',
  'marx-crisis': 'marx-profit-trend',
  'lange-prices': 'lange-price-spirals',
  'lenin-retreat': 'war-income-path',
  'stalin-industry': 'tank-production',
  'grain-famine': 'flight-order',
  'tito-enterprises': 'yugoslav-firm-behavior',
}
function claim(
  id: string,
  group: number,
  cover: string,
  subject: string,
  title: string,
  defense: string,
  question: string,
  aliases: string,
  record?: string,
  reply?: string,
  compare?: string,
  topic?: CostTopic,
) {
  return {
    id,
    group: groups[group],
    topic,
    cover,
    subject,
    title,
    defense,
    question,
    aliases,
    record: record ?? focusRecords[id] ?? 'evidence-' + id,
    comparison: compare ? { record: 'contrast-' + id, guide: compare } : undefined,
    featured: !record,
    reply,
  }
}
function historicalClaim(
  id: string,
  cover: string,
  subject: string,
  title: string,
  defense: string,
  question: string,
  compare: string,
  aliases: string,
  topic?: CostTopic,
) {
  return claim(
    id,
    groups.indexOf(topic ? costGroup : historyGroup),
    cover,
    subject,
    title,
    defense,
    question,
    aliases,
    undefined,
    undefined,
    compare,
    topic,
  )
}
export const claims = [
  claim(
    'marx-value',
    0,
    'ownership',
    'Karl Marx · 1867',
    tr(
      'A fair wage can still leave workers exploited',
      'I za férovou mzdu může být pracovník vykořisťován',
    ),
    tr(
      'A competitive wage can buy a full day of labor power while the worker reproduces the value of that wage in only part of the day. A fair exchange can therefore reproduce class power.',
      'I konkurenční mzda může koupit pracovní sílu na celý den, ačkoli dělník vytvoří hodnotu odpovídající mzdě už za část dne. I férová směna tak může upevňovat třídní moc.',
    ),
    tr(
      'If workers in a cooperative keep the same surplus for investment, what gives them a better claim to it than a private investor?',
      'Když si zaměstnanci v družstvu odloží stejný přebytek na investice, co jim na něj dává silnější nárok než soukromému investorovi?',
    ),
    'Marxism marxismus labor theory of value surplus value exploitation wage theft nadhodnota vykořisťování pracovní teorie hodnoty Profit is theft from workers Zisk je krádež na pracujících',
  ),
  claim(
    'marx-history',
    0,
    'restitution',
    'Karl Marx · 1867',
    tr('Wage labor requires dispossession', 'Námezdní práce se neobejde bez vyvlastnění'),
    tr(
      'Seizing land can deprive people of an independent livelihood. A labor contract signed after the seizure may carry its effects forward even when the employer never wields a weapon.',
      'Zábor půdy může lidem vzít nezávislou obživu. Pozdější pracovní smlouva může důsledky záboru přenášet dál, i když zaměstnavatel sám nikdy nepoužije zbraň.',
    ),
    tr(
      'Which present claims depend on the taking, and what would restore the victims’ options without dispossessing others?',
      'Které dnešní nároky závisejí na původním záboru a jak vrátit možnosti obětem bez vyvlastnění ostatních?',
    ),
    'primitive accumulation enclosure colonialism Hawaii prvotní akumulace ohrazování kolonialismus Havaj',
  ),
  claim(
    'marx-crisis',
    0,
    'cycle',
    'Karl Marx · 1894',
    tr('Automation can undermine profitability', 'Automatizace může snižovat ziskovost'),
    tr(
      'A firm that mechanizes first gains a temporary advantage. Once rivals catch up, competition cuts prices and a growing stock of machinery draws on a narrower base of living labor.',
      'Firma, která první zavede stroje, má dočasnou výhodu. Jakmile ji soupeři doženou, konkurence sníží ceny a rostoucí zásoba strojů se opírá o menší základnu živé práce.',
    ),
    tr(
      'Are we measuring a return on yesterday’s outlay or the cost of replacing the machinery today? What happens to real wages?',
      'Měříme výnos z původního výdaje, nebo jej vztahujeme k dnešním nákladům na obnovu strojů? Co se stane s reálnou mzdou?',
    ),
    'Okishio falling rate of profit temporal crisis capitalism akumulace pokles míry zisku krize automatizace Automation must drive profits to collapse Automatizace musí vést ke zhroucení zisků',
  ),
  claim(
    'lenin-retreat',
    1,
    'taxation',
    tr('Lenin · 1918–21', 'Lenin · 1918–1921'),
    tr('Civil war left Lenin no choice', 'Občanská válka nedala Leninovi na výběr'),
    tr(
      'Transport broke down, money bought little and the cities needed grain immediately. Requisition could serve as emergency rationing in conditions no peacetime market faces.',
      'Doprava kolabovala, peníze ztrácely kupní sílu a města naléhavě potřebovala obilí. Rekvizice mohly v mimořádných podmínkách sloužit k nouzovému zásobování.',
    ),
    tr(
      'If the cause was exclusively military, why did Lenin also reconsider the route to communist distribution?',
      'Pokud šlo výhradně o vojenskou nutnost, proč Lenin přehodnotil i cestu ke komunistickému rozdělování?',
    ),
    'NEP War Communism requisition bolshevik Russia nová ekonomická politika válečný komunismus bolševici Rusko',
  ),
  claim(
    'stalin-industry',
    1,
    'calculation',
    tr('Stalin · 1928–45', 'Stalin · 1928–1945'),
    tr('Only Stalin’s plan could defeat Hitler', 'Hitlera mohl porazit jen Stalinův plán'),
    tr(
      'A threatened country has little time. Concentrating investment in steel, machine tools and armaments can buy survival even if it depresses consumption in the short run.',
      'Ohrožená země má málo času. Soustředění investic do oceli, obráběcích strojů a výzbroje může zajistit přežití i za cenu krátkodobého poklesu spotřeby.',
    ),
    tr(
      'Which part required forced collectivization, as distinct from industrial investment or the movement of labor into cities?',
      'Která část vyžadovala nucenou kolektivizaci navíc k průmyslovým investicím a přesunu pracovních sil do měst?',
    ),
    'USSR Soviet Union WW2 five year plan tanks industrialization Stalinism Allen SSSR industrializace kolektivizace válka pětiletka tanky',
  ),
  claim(
    'grain-famine',
    1,
    'pollution',
    tr('Stalin · 1932–33', 'Stalin · 1932–1933'),
    tr('A bad harvest explains the Soviet famine', 'Sovětský hladomor vysvětluje neúroda'),
    tr(
      'If blight and poor weather cut the grain available, official estimates of output may exaggerate the food that could have been redistributed. A real shortage can coexist with serious policy errors.',
      'Jestliže choroby a špatné počasí snížily dostupné množství obilí, mohla úřední čísla nadhodnocovat možnosti přerozdělování potravin. Skutečný nedostatek se může pojit se závažnými politickými chybami.',
    ),
    tr(
      'Given the same poor harvest, who could keep grain, receive relief or leave in search of food?',
      'Kdo si při stejné neúrodě směl ponechat obilí, dostal pomoc nebo mohl odejít za jídlem?',
    ),
    'Holodomor Ukraine Soviet USSR hunger kulaks grain quotas hunger hladomor Ukrajina kulaci obilí kvóty SSSR',
  ),
  claim(
    'real-socialism',
    1,
    'argumentation',
    tr('Pannekoek & Trotsky · 1936', 'Pannekoek a Trockij · 1936'),
    tr(
      'State ownership alone falls short of socialism',
      'Samotné státní vlastnictví k socialismu nestačí',
    ),
    tr(
      'If workers cannot remove the people who command them, describing state assets as the property of everyone leaves a basic socialist demand unmet. Critics made this distinction before the Soviet Union existed.',
      'Pokud pracující nemohou odvolat ty, kdo jim přikazují, označení státního majetku za majetek všech nesplňuje základní socialistický požadavek. Kritici mezi oběma věcmi rozlišovali už před vznikem Sovětského svazu.',
    ),
    tr(
      'Which power over investment would workers hold, and how could they take it back from their representatives?',
      'Jaké pravomoci nad investicemi by měli pracující a jak by je mohli získat zpět od svých zástupců?',
    ),
    'USSR Soviet state capitalism Engels Anton Pannekoek Leon Trotsky not true socialism no true scotsman real communism SSSR nebyl pravý skutečný socialismus státní kapitalismus komunismus Lev Trockij Soviet history tells us nothing about real socialism Sovětské dějiny o skutečném socialismu nic neříkají',
  ),
  claim(
    'cuba-health',
    2,
    'public-goods',
    tr('Fidel Castro · Cuba', 'Fidel Castro · Kuba'),
    tr(
      'Cuba’s health record vindicates socialism',
      'Zdravotní výsledky Kuby potvrzují úspěch socialismu',
    ),
    tr(
      'A poor country can reach remote communities by training clinicians, extending primary care and organizing literacy campaigns. Income alone may miss what a family gained.',
      'I chudá země může vzděláváním zdravotníků, rozšířením primární péče a kampaněmi za gramotnost dosáhnout do odlehlých obcí. Samotný příjem nemusí zachytit, co rodina získala.',
    ),
    tr(
      'Which gains require state ownership of the wider economy, and which could travel with the public health intervention itself?',
      'Které přínosy vyžadují státní vlastnictví v celé ekonomice a které může přinést samo zdravotní opatření?',
    ),
    'Cuban healthcare health care literacy infant mortality revolution doctors Cuba Kuba kubánské zdravotnictví školství gramotnost úmrtnost revoluce',
  ),
  claim(
    'cuba-embargo',
    2,
    'walmart',
    tr('Cuba · US sanctions', 'Kuba · sankce USA'),
    tr(
      'The embargo can distort Cuba’s entire economy',
      'Embargo může narušit celé kubánské hospodářství',
    ),
    tr(
      'Restrictions by a large, nearby trading partner can raise financing, freight and search costs even when trade with other countries remains legal.',
      'Omezení ze strany velkého obchodního partnera v sousedství mohou zdražit financování, dopravu i hledání dodavatelů, přestože obchod s jinými zeměmi zůstává legální.',
    ),
    tr(
      'Holding US policy fixed, what changes when Cuban importers can choose different suppliers and terms?',
      'Co se při stejné politice USA změní, mohou-li kubánští dovozci volit jiné dodavatele a podmínky?',
    ),
    'Castro Cuba blockade sanctions trade imports blokáda embargo Kuba sankce dovoz obchod The embargo explains all of Cuba’s hardship Za všechny potíže Kuby může embargo',
  ),
  claim(
    'mao-leap',
    2,
    'pollution',
    tr('Mao Zedong · 1958–61', 'Mao Ce-tung · 1958–1961'),
    tr(
      'Natural disasters caused China’s great famine',
      'Čínský hladomor způsobily přírodní katastrofy',
    ),
    tr(
      'Local harvest failures can be severe. Foreign technical support also changed. A credible account should separate those shocks from the consequences of communal kitchens and state procurement.',
      'Místní neúroda může být vážná. Změnila se i zahraniční technická pomoc. Věrohodný výklad musí odlišit tyto otřesy od důsledků společných jídelen a státních výkupů.',
    ),
    tr(
      'If the harvest alone determined survival, why would some high-output areas have experienced higher mortality?',
      'Pokud o přežití rozhodovala jen sklizeň, proč v některých oblastech s vyšší produkcí více lidí umíralo?',
    ),
    'Great Leap Forward Maoism peasants communes Soviet withdrawal maoismus Čína velký skok vpřed hlad Číny komuny',
  ),
  claim(
    'china-poverty',
    2,
    'roads',
    tr('Deng Xiaoping · China', 'Teng Siao-pching · Čína'),
    tr(
      'Public institutions helped China escape poverty',
      'Veřejné instituce pomohly Číně z chudoby',
    ),
    tr(
      'Land institutions, schooling, infrastructure and a state able to run experiments may have made later reforms productive. Markets worked within a political system that retained extensive public ownership.',
      'Pozemkové uspořádání, školství, infrastruktura a stát schopný experimentovat mohly zvýšit účinnost pozdějších reforem. Trhy fungovaly v politickém systému s rozsáhlým veřejným vlastnictvím.',
    ),
    tr(
      'What changed when households could keep more of their extra output, and how much of the national trend can farm evidence explain?',
      'Co se změnilo, když si domácnosti mohly ponechat více dodatečné produkce? Jak velkou část celostátního vývoje lze vysvětlit údaji ze zemědělství?',
    ),
    '800 million Chinese reforms Deng Mao decollectivization world bank poverty China chudoba čínské reformy Čína dekolektivizace Teng Planning lifted China out of poverty Čínu vyvedlo z chudoby plánování',
  ),
  claim(
    'lange-prices',
    3,
    'calculation',
    'Oskar Lange · 1936–37',
    tr('A planning board can copy market prices', 'Plánovací úřad může napodobit tržní ceny'),
    tr(
      'Publish trial prices, let enterprises respond locally and adjust the price of each scarce good when demand exceeds supply. The center can learn without collecting every preference.',
      'Vyhlaste zkušební ceny, nechte podniky místně reagovat a upravte ceny statků, u nichž poptávka převyšuje nabídku. Centrum se může učit bez znalosti všech preferencí.',
    ),
    tr(
      'Who discovers an unlisted use for a machine, who finances the trial, and what happens if the board updates too quickly?',
      'Kdo objeví nové využití stroje, kdo zaplatí pokus a co se stane, když úřad upravuje ceny příliš rychle?',
    ),
    'market socialism trial and error Walras Hayek Mises ECP calculation tržní socialismus kalkulace plánovací komise',
  ),
  claim(
    'tito-enterprises',
    3,
    'ownership',
    tr('Tito & Kardelj · Yugoslavia', 'Tito a Kardelj · Jugoslávie'),
    tr(
      'Workers can govern firms without outside owners',
      'Pracovníci mohou řídit podniky bez vnějších vlastníků',
    ),
    tr(
      'Workers know the production process and have much to lose when an enterprise fails. An elected council can put that knowledge to use while competing in product markets.',
      'Zaměstnanci znají výrobu a při krachu podniku mnoho ztratí. Volená rada může tyto znalosti využít v soutěži na trhu výrobků.',
    ),
    tr(
      'When a profitable plant expands, who admits new members and who can reclaim the capital if it fails?',
      'Když ziskový závod rozšiřuje výrobu, kdo přijímá nové členy a kdo může získat kapitál zpět při neúspěchu?',
    ),
    'Josip Broz Tito Edvard Kardelj Yugoslav Illyrian cooperative self management samospráva družstva jugoslávský socialismus Worker councils solved the ownership problem Dělnické rady vyřešily problém vlastnictví',
  ),
  claim(
    'prague-reform',
    3,
    'praxeology',
    tr('Ota Šik · Prague, 1968', 'Ota Šik · Praha 1968'),
    tr(
      'The Prague Spring offered a route to market socialism',
      'Pražské jaro otevřelo cestu k tržnímu socialismu',
    ),
    tr(
      'Reform economists saw that plan targets distorted reports. They proposed real competition, more room for prices to adjust and managers answerable to employees. The invasion cut short the test.',
      'Reformní ekonomové věděli, že úkoly plánu zkreslují hlášení. Navrhovali skutečnou soutěž, pružnější ceny a vedení odpovědné zaměstnancům. Invaze pokus přerušila.',
    ),
    tr(
      'Which failing enterprises lost their assets to new entrants before the invasion?',
      'Které ztrátové podniky před invazí přišly o svůj majetek ve prospěch nových konkurentů?',
    ),
    'Czechoslovakia Karel Kouba Dubček socialism human face KSČ ČSSR Československo socialismus s lidskou tváří Pražské jaro The Prague Spring solved calculation Pražské jaro vyřešilo kalkulaci',
  ),

  claim(
    'cybersyn',
    3,
    'cybersyn',
    tr('Allende & Beer · Chile', 'Allende a Beer · Chile'),
    tr(
      'Cybersyn showed how planning could use local knowledge',
      'Cybersyn ukázal, jak při plánování využít místní znalosti',
    ),
    tr(
      'In an emergency the important knowledge may be which truck is free and which plant is about to run out. A network can relay those facts and leave ordinary choices to local managers.',
      'V nouzi může být rozhodující informace, které auto je volné a kterému závodu docházejí zásoby. Síť může předat tyto údaje a nechat běžná rozhodnutí na místních vedoucích.',
    ),
    tr(
      'Which records show the system choosing between building a new truck fleet and expanding the railways?',
      'Které záznamy ukazují, jak systém volil mezi pořízením nových nákladních aut a rozšířením železnice?',
    ),
    'Salvador Allende Stafford Beer Chile telex ECP planning 1972 kybernetika stávka kalkulace Cybersyn solved the calculation problem Cybersyn vyřešil problém kalkulace',
    'chilean-telex',
  ),
  claim(
    'walmart',
    3,
    'walmart',
    tr('Walmart · United States', 'Walmart · USA'),
    tr(
      'Walmart shows that planning can work at scale',
      'Walmart ukazuje, že plánování může fungovat ve velkém',
    ),
    tr(
      'A giant retailer can coordinate thousands of decisions by instructions, forecasts and inventory rules. No internal auction is needed for every shipment.',
      'Obří prodejce může sladit tisíce rozhodnutí pomocí pokynů, předpovědí a pravidel řízení zásob. Každá zásilka nevyžaduje vnitropodnikovou aukci.',
    ),
    tr(
      'After absorbing all suppliers and competitors, how would the firm learn whether to build another warehouse or sell the land?',
      'Jak by firma po pohlcení všech dodavatelů a konkurentů zjistila, zda má postavit další sklad, nebo pozemek prodat?',
    ),
    'Walmart Wallmart people’s republic planning logistics firm Coase Amazon socialist calculation podnik logistika plánování Walmart proves a planned economy works Walmart dokazuje funkčnost plánované ekonomiky',
    'walmart-distribution',
  ),
  claim(
    'merchant-law',
    4,
    'courts',
    tr('Hobbes · The Champagne fairs', 'Hobbes · Trhy v Champagne'),
    tr(
      'Trade between strangers needs credible enforcement',
      'Obchod mezi cizími lidmi vyžaduje věrohodné vymáhání dohod',
    ),
    tr(
      'A seller who delivers first risks losing everything. A court able to seize property can give both strangers a reason to proceed even if they will never meet again.',
      'Prodávající, který dodá jako první, riskuje vše. Soud s pravomocí zabavit majetek může oběma cizím lidem dát důvod k obchodu, i když se už nesetkají.',
    ),
    tr(
      'Who can enforce a judgment against the party that pays the judges?',
      'Kdo dokáže vymoci rozsudek proti tomu, kdo platí soudce?',
    ),
    'Hobbes statism monopoly violence contracts arbitration Lagny sovereign state etatismus stát vymahatelnost práva smluv soudy Every contract needs a sovereign Každá smlouva potřebuje svrchovaného vládce',
  ),
  claim(
    'ujamaa-villages',
    4,
    'ancap',
    tr('Julius Nyerere · Tanzania', 'Julius Nyerere · Tanzanie'),
    tr(
      'Ujamaa made shared services easier to provide',
      'Udžamá usnadnila poskytování společných služeb',
    ),
    tr(
      'Living nearby lowers the cost of wells, schools and clinics. Families may want to move together yet hesitate to go first. Common institutions also gave villagers a voice against plantation owners.',
      'Blízké bydlení snižuje náklady na studny, školy i ordinace. Rodiny se mohou chtít stěhovat společně, ale váhat s prvním krokem. Společné instituce také daly vesničanům hlas proti majitelům plantáží.',
    ),
    tr(
      'Could a family keep its plot, refuse to move and still use local services?',
      'Směla si rodina ponechat pole, odmítnout stěhování a dál využívat místní služby?',
    ),
    'African socialism ujamaa Arusha villagization communal land Nyerere Tanzania africký socialismus udžamá přesídlení půda Ujamaa was voluntary cooperation Udžamá byla dobrovolná spolupráce',
  ),
  claim(
    'science-funding',
    4,
    'public-goods',
    tr('Public research · US patents', 'Veřejný výzkum · Patenty v USA'),
    tr(
      'Public research fills gaps left by profit incentives',
      'Veřejný výzkum vyplňuje mezery, které zanechává motiv zisku',
    ),
    tr(
      'A basic discovery may help hundreds of firms. An investor who can collect only a small fraction of that value may rationally pass on an excellent project.',
      'Základní objev může pomoci stovkám firem. Investor, který získá jen zlomek této hodnoty, může zcela rozumně odmítnout výborný projekt.',
    ),
    tr(
      'Which discoveries would have been lost without the grant, and which projects were displaced to pay for it?',
      'Které objevy by bez grantu nevznikly a které projekty musely ustoupit, aby se zaplatil?',
    ),
    'entrepreneurial state industrial innovation internet NIH patents science public funding stát patenty inovace výzkum věda dotace Innovation depends on the state Inovace závisejí na státu',
    'nih-patenting',
    tr(
      'US research grants appear to generate additional private patents. That is evidence for a real contribution. A patent count leaves open the value of the discoveries, the cost of competing projects and whether tax finance was indispensable.',
      'Americké výzkumné granty zřejmě vedou k dalším soukromým patentům. To svědčí o skutečném přínosu. Počet patentů neříká, jakou měly objevy hodnotu, co stály konkurenční projekty ani zda bylo nutné financování z daní.',
    ),
  ),
  claim(
    'warlords',
    4,
    'nap',
    tr('Private security · Medellín', 'Soukromá bezpečnost · Medellín'),
    tr(
      'Private protection can turn into territorial rule',
      'Soukromá ochrana může přerůst v územní nadvládu',
    ),
    tr(
      'Protection firms have weapons, clients depend on them, and rivals may find it cheaper to divide a territory than to protect defectors.',
      'Bezpečnostní firmy mají zbraně, klienti na nich závisejí a pro soupeře může být levnější rozdělit si území než chránit ty, kdo přejdou jinam.',
    ),
    tr(
      'Can customers safely dismiss an armed provider? What happens when police and gangs both have reasons to govern a neighborhood?',
      'Mohou zákazníci bezpečně propustit ozbrojeného poskytovatele? Co se stane, když má policie i gang důvod řídit stejnou čtvrť?',
    ),
    'security police monopoly violence mafia feudalism warlords Colombia gangs anarchie mafie policie násilí ochrana ozbrojenci Without the state, gangs always rule Bez státu vždy vládnou gangy',
    'medellin-governance',
    tr(
      'Predation is a genuine danger for stateless security. Yet in parts of Medellín, closer state services went together with more gang governance. A public police force and a criminal protection racket can coexist. Neither arrangement guarantees a safe exit.',
      'Bezstátnímu zajištění bezpečnosti skutečně hrozí vydírání. V částech Medellínu však blízkost státních služeb provázela silnější správa ze strany gangů. Vedle veřejné policie může existovat i výpalné. Ani jedno uspořádání nezaručuje bezpečný odchod.',
    ),
  ),
  claim(
    'safety-net',
    4,
    'consent',
    tr('Poor relief · The New Deal', 'Pomoc chudým · New Deal'),
    tr('Private charity cannot protect the poor', 'Soukromá dobročinnost nedokáže ochránit chudé'),
    tr(
      'When a depression hits a whole town, donations fall just as claims rise. People outside the local religious or social network may have nowhere to turn.',
      'Když krize zasáhne celé město, dary klesají právě ve chvíli, kdy roste počet žádostí. Lidé mimo místní náboženské či společenské vazby možná nemají na koho se obrátit.',
    ),
    tr(
      'If public relief displaced some donations, what fraction of the public budget could the returning donations actually cover?',
      'Jestliže státní pomoc vytlačila část darů, jak velkou část veřejných výdajů by obnovené dary skutečně pokryly?',
    ),
    'welfare safety net private charity poverty mutual aid philanthropy sociální stát charita chudí pomoc nouze dobročinnost',
    'church-relief',
    tr(
      'Private relief reached real households. Evidence from six Christian denominations also suggests that reversing the estimated loss of church spending would replace only a small fraction of New Deal spending. A credible voluntary proposal still has to cover the gap.',
      'Soukromá pomoc se k domácnostem skutečně dostala. Údaje ze šesti křesťanských denominací však naznačují, že návrat vytlačených církevních výdajů by nahradil jen malý zlomek výdajů New Dealu. Věrohodný dobrovolný návrh musí vysvětlit, jak pokryje zbytek.',
    ),
  ),
  claim(
    'swedish-funds',
    5,
    'ip',
    tr('Rudolf Meidner · Sweden', 'Rudolf Meidner · Švédsko'),
    tr(
      'Worker funds can shift power in large companies',
      'Zaměstnanecké fondy mohou změnit poměr sil ve velkých firmách',
    ),
    tr(
      'When unions moderate pay claims, owners of productive firms keep more profit. Collective funds could give workers a share of the gains and a vote over future investment.',
      'Když odbory mírní mzdové požadavky, vlastníkům výkonných firem zbývá větší zisk. Společné fondy mohou zaměstnancům dát podíl na výnosu i hlas při dalších investicích.',
    ),
    tr(
      'How much voting power did workers gain under the enacted law, and how did it differ from the union proposal?',
      'Jakou hlasovací sílu zaměstnanci získali podle přijatého zákona a jak se lišil od návrhu odborů?',
    ),
    'Nordic welfare socialism Scandinavia social democracy wage earner funds taxes Sweden severský model sociální demokracie Skandinávie daně Švédsko Sweden proves worker control works at scale Švédsko prokázalo úspěch zaměstnanecké kontroly ve velkém',
  ),
  claim(
    'market-power',
    5,
    'walmart',
    tr('Market power · Cartels', 'Tržní síla · Kartely'),
    tr('Competition can create lasting market power', 'Konkurence může vést k trvalé tržní síle'),
    tr(
      'A firm with deep pockets can survive a price war. Firms that remain can coordinate, especially if new entrants need large sunk investments to challenge them.',
      'Bohatá firma může přežít cenovou válku. Zbylé firmy se mohou dohodnout, zejména když noví konkurenti potřebují velké nevratné investice.',
    ),
    tr(
      'After a rival leaves, what prevents entry or cheating on the agreement when prices rise?',
      'Když konkurent odejde a ceny stoupnou, co brání vstupu dalších firem nebo porušení dohody?',
    ),
    'Marx monopoly predatory pricing capitalism competition market power kapitalismus monopol konkurence kartel predátorské ceny Competition inevitably ends in monopoly Konkurence nevyhnutelně končí monopolem',
    'cartel-duration',
    tr(
      'A price war is costly. Recouping that cost takes durable barriers to entry. Cartel histories show both rapid failures and decades of persistence. Neither automatic collapse nor inevitable concentration fits those different outcomes.',
      'Cenová válka je drahá. Získat náklady zpět vyžaduje trvalejší překážky vstupu. Dějiny kartelů ukazují rychlé rozpady i desítky let trvání. Tuto rozmanitost nevysvětluje automatický rozpad ani nevyhnutelná koncentrace.',
    ),
  ),
  claim(
    'wage-floor',
    5,
    'ownership',
    tr('Minimum wages · US states', 'Minimální mzdy · Státy USA'),
    tr('A minimum wage can raise employment', 'Minimální mzda může zvýšit zaměstnanost'),
    tr(
      'If a dominant employer can hold down wages by limiting hiring, a moderate legal floor can raise pay and employment together. Many US increases produced little net job loss.',
      'Pokud dominantní zaměstnavatel drží mzdu nízko omezováním náboru, může mírná zákonná hranice zvýšit mzdu i zaměstnanost zároveň. Mnoho zvýšení v USA vedlo jen k malým čistým změnám zaměstnanosti.',
    ),
    tr(
      'At what wage would the last hire stop covering her cost, and do the data include a floor that high?',
      'Při jaké mzdě by se poslední přijatá pracovnice přestala vyplácet a zahrnují údaje tak vysokou hranici?',
    ),
    'minimum wage monopsony labor market employment workers regulation wages minimální mzda nezaměstnanost práce monopson Raising the wage floor costs no jobs Zvýšení minimální mzdy nestojí žádná místa',
    'wage-bins',
    tr(
      'The small average change after 138 increases challenges a prediction of large, universal job losses. It cannot guarantee zero harm at every level. Count hours and entrants as well as jobs retained by incumbents.',
      'Malá průměrná změna po 138 zvýšeních zpochybňuje předpověď velkých ztrát míst za všech okolností. Nezaručuje nulovou újmu při každé sazbě. Sledujte i hodiny a nové uchazeče vedle míst dosavadních pracovníků.',
    ),
  ),
  claim(
    'income-security',
    5,
    'public-goods',
    tr('Cash transfers · Work incentives', 'Peněžní dávky · Motivace k práci'),
    tr(
      'Cash benefits can help workers find better jobs',
      'Peněžní dávky mohou lidem pomoci najít lepší práci',
    ),
    tr(
      'Cash can pay for transport, childcare or a better job search. In several evaluated programs recipients did not systematically reduce work.',
      'Peníze mohou zaplatit dopravu, péči o děti nebo důkladnější hledání zaměstnání. V několika hodnocených programech příjemci práci soustavně neomezovali.',
    ),
    tr(
      'How much of one additional paycheck remains after the household loses eligibility for benefits?',
      'Kolik z další výplaty domácnosti zbude po ztrátě nároku na dávky?',
    ),
    'welfare trap universal basic income UBI work disincentives transfers poverty benefits dávky práce příjem chudoba sociální past Cash benefits never discourage work Peněžní dávky nikdy nesnižují motivaci pracovat',
    'transfer-work',
    tr(
      'A transfer that covers bus fare can make a job feasible. A benefit withdrawn in full when earnings cross a threshold can make a shift cost money. A program average cannot settle the incentive facing a particular household at that threshold.',
      'Dávka na jízdné může umožnit nástup do práce. Pokud ale při překročení hranice výdělku zmizí celá dávka, může domácnost na směně prodělat. Průměr programu neurčuje motivaci konkrétní domácnosti na této hranici.',
    ),
  ),
  historicalClaim(
    'atlantic-slavery',
    'ownership',
    tr('Britain · Atlantic slavery', 'Británie · Atlantické otroctví'),
    tr(
      'Britain’s industrial revolution depended on slavery',
      'Britská průmyslová revoluce závisela na otroctví',
    ),
    tr(
      'Slave labor supplied cotton at scale. Plantation markets bought manufactures, merchants invested profits at home and ports developed finance. Counting the slave traders’ profits alone misses those connections.',
      'Otrocká práce dodávala bavlnu ve velkém. Plantáže nakupovaly průmyslové zboží, obchodníci investovali zisky doma a v přístavech se rozvíjely finanční služby. Pouhý součet zisků obchodníků s otroky tyto vazby přehlíží.',
    ),
    tr(
      'Which input had no affordable substitute, and how long would replacing it have delayed industrialization?',
      'Kterou surovinu nešlo za přijatelnou cenu nahradit a o kolik by hledání náhrady zpozdilo industrializaci?',
    ),
    tr(
      'Trace how slave-grown inputs crossed empires, then compare the scale of these links with other industries.',
      'Sledujte pohyb surovin z otrocké práce mezi říšemi a pak porovnejte rozsah těchto vazeb s jinými odvětvími.',
    ),
    'Williams thesis Eric Williams Marx primitive accumulation triangular trade sugar cotton industrial revolution původní akumulace otroci cukr bavlna plantáže',
  ),
  historicalClaim(
    'congo-concessions',
    'defense',
    tr('Congo Free State · Rubber', 'Svobodný stát Kongo · Kaučuk'),
    tr(
      'The Congo shows what happens when firms control force',
      'Kongo ukazuje následky soukromé kontroly nad ozbrojenou mocí',
    ),
    tr(
      'A company paid for rubber could increase its take by coercing villagers. If its own guards imposed the quota, the people bearing the cost had no effective choice of protector.',
      'Firma placená podle množství kaučuku mohla výnos zvýšit donucením vesničanů. Jestliže kvóty vymáhaly její vlastní stráže, lidé nesoucí náklady si nemohli účinně zvolit ochránce.',
    ),
    tr(
      'Who could hear a complaint against the concession holder and enforce a ruling against its guards?',
      'Kdo mohl projednat stížnost na držitele koncese a vymoci rozhodnutí proti jeho strážím?',
    ),
    tr(
      'A border comparison tracks harm across generations. One concession’s production records help explain why extraction stopped.',
      'Srovnání podél hranice sleduje újmu napříč generacemi. Záznamy o produkci jedné koncese pomáhají vysvětlit, proč se těžba zastavila.',
    ),
    'Leopold II Belgium colonialism ABIR private army corporate violence imperialism Belgie kolonialismus koncese soukromá armáda nucená práce',
  ),
  historicalClaim(
    'india-industry',
    'ip',
    tr('India · Cotton textiles', 'Indie · Bavlněné tkaniny'),
    tr(
      'Britain destroyed Indian industry to sell its own cloth',
      'Británie zničila indický průmysl, aby prodala vlastní látky',
    ),
    tr(
      'Britain protected domestic producers and constrained Indian tariff policy. When Lancashire mills gained access to India, many artisans lost their livelihoods. Calling that outcome free trade assumes away empire.',
      'Británie chránila domácí výrobce a omezovala indickou celní politiku. Když továrny v Lancashiru získaly přístup do Indie, mnozí řemeslníci přišli o živobytí. Označení výsledku za volný obchod pomíjí koloniální moc.',
    ),
    tr(
      'Which decline began before British mills could undercut Indian producers on price?',
      'Který úpadek začal dřív, než britské továrny dokázaly cenou porazit indické výrobce?',
    ),
    tr(
      'Compare the timing of Indian supply shocks with the changing costs of labor and cotton in British mills.',
      'Porovnejte načasování výpadků indické nabídky s vývojem nákladů britských továren na práci a bavlnu.',
    ),
    'deindustrialization hand spinning Raj colonialism Bengal textiles Lancashire tariffs East India Company kolonialismus cla deindustrializace britská nadvláda textil',
  ),
  historicalClaim(
    'industrial-wages',
    'ownership',
    tr('Britain · Engels’s pause', 'Británie · Engelsova pauza'),
    tr(
      'Industrial growth left workers behind for decades',
      'Průmyslový růst po desetiletí míjel dělníky',
    ),
    tr(
      'Output per worker can rise while bread and rent absorb most of the pay increase. A family that works longer hours for a slightly better diet has a weak reason to celebrate aggregate growth.',
      'Výroba na pracovníka může růst, i když zdražení chleba a nájmu pohltí většinu přírůstku mzdy. Rodina, která déle pracuje za trochu lepší stravu, má malý důvod oslavovat celkový růst.',
    ),
    tr(
      'Did pay buy more for a family, and did labor receive a larger share of what factories produced?',
      'Mohla si rodina za mzdu více koupit a dostala práce větší díl hodnoty tovární výroby?',
    ),
    tr(
      'A household budget uses consumer prices. Labor’s share depends on what producers receive for output.',
      'Rozpočet domácnosti vychází ze spotřebitelských cen. Podíl práce závisí na cenách, které za svou produkci dostanou výrobci.',
    ),
    'industrial revolution living standards Friedrich Engels wage stagnation immiseration Feinstein Crafts průmyslová revoluce mzdy zbídačování životní úroveň',
  ),
  historicalClaim(
    'factory-childhood',
    'public-goods',
    tr('Britain & the US · Child labor', 'Británie a USA · Dětská práce'),
    tr('Only regulation got children out of factories', 'Teprve regulace dostala děti z továren'),
    tr(
      'A family may need a child’s earnings when every other family sends children to work. A common rule can change hiring practices across an entire market and open time for schooling.',
      'Rodina může potřebovat výdělek dítěte, když i všechny ostatní rodiny posílají děti pracovat. Společné pravidlo může změnit najímání v celém odvětví a uvolnit čas na školu.',
    ),
    tr(
      'Where did displaced children go, and what happened to family income after a ban?',
      'Kam odešly děti, které přišly o práci, a co se po zákazu stalo s příjmem rodiny?',
    ),
    tr(
      'One study checks who disappeared from the census. The other asks why employers stopped hiring children in a different industry.',
      'Jedna studie ověřuje, kdo vypadl ze sčítání lidu. Druhá zkoumá, proč zaměstnavatelé v jiném odvětví přestali najímat děti.',
    ),
    'child labour industrial revolution Factory Acts England canneries ban Dickens dětská práce zákaz továrny děti konzervárny',
  ),
  historicalClaim(
    'irish-famine',
    'roads',
    tr('Ireland · 1840s', 'Irsko · 40. léta 19. století'),
    tr(
      'Laissez-faire let Ireland starve while food left its ports',
      'Laissez-faire nechalo Irsko hladovět při vývozu potravin',
    ),
    tr(
      'Potato blight destroyed the poor’s staple food. Other food could go to paying customers abroad while relief wages lagged behind its price. The people with the greatest need could make the weakest bids.',
      'Plíseň zničila základní potravinu chudých. Jiné potraviny mohly jít za platícími zákazníky do ciziny, zatímco mzdy z podpůrných prací zaostávaly za cenami. Nejpotřebnější mohli nabídnout nejméně.',
    ),
    tr(
      'How quickly would extra food have reached households unable to pay for either a meal or a passage out?',
      'Jak rychle by se další potraviny dostaly k rodinám, které neměly ani na jídlo, ani na cestu pryč?',
    ),
    tr(
      'Compare purchasing power during relief works with the ability of families in different counties to emigrate.',
      'Porovnejte kupní sílu při podpůrných pracích s možností rodin v různých hrabstvích vystěhovat se.',
    ),
    'Irish famine potato blight Great Hunger 1847 exports British rule Trevelyan Corn Laws irský hladomor brambory vývoz hlad',
  ),
  historicalClaim(
    'bengal-famine',
    'public-goods',
    tr('Bengal · 1943', 'Bengálsko · 1943'),
    tr(
      'Market prices rationed food away from starving Bengalis',
      'Tržní ceny připravily hladovějící Bengálce o jídlo',
    ),
    tr(
      'War spending boosted some incomes while rice prices outran the earnings of vulnerable workers. If purchases determine access to food, a shift in purchasing power can kill even without a nationwide crop collapse.',
      'Válečné výdaje někomu zvýšily příjem, ale ceny rýže rostly rychleji než výdělky zranitelných pracovníků. Rozhoduje-li o přístupu k jídlu možnost nákupu, přesun kupní síly může zabíjet i bez celostátní neúrody.',
    ),
    tr(
      'How much rice could a laborer buy, and how much could actually reach that district?',
      'Kolik rýže si mohl koupit nádeník a kolik se jí do daného okresu skutečně mohlo dostat?',
    ),
    tr(
      'Soil moisture tests the drought hypothesis. Reconstructing rice availability also requires stocks, crop losses and trade.',
      'Půdní vlhkost umožňuje ověřit hypotézu o suchu. Odhad dostupnosti rýže vyžaduje také údaje o zásobách, ztrátách úrody a obchodu.',
    ),
    'Bengal famine India Churchill Amartya Sen Bowbrick entitlements imperialism British empire bengálský hladomor Indie Churchill kolonie rýže',
  ),
  historicalClaim(
    'business-hitler',
    'courts',
    tr('Germany · 1933', 'Německo · 1933'),
    tr(
      'Business leaders helped open Hitler’s path to office',
      'Podnikatelé pomohli Hitlerovi do kancléřského úřadu',
    ),
    tr(
      'Industrialists could finance the destruction of independent labor organizations and gain from access to the regime. Preserving private industrial ownership gave them something worth defending even under political direction.',
      'Průmyslníci mohli financovat likvidaci nezávislých dělnických organizací a těžit z přístupu k režimu. Zachování soukromého vlastnictví v průmyslu jim dávalo důvod režim podporovat i při politickém řízení.',
    ),
    tr(
      'What evidence predates the appointment, and what explains the consolidation of power afterward?',
      'Které doklady předcházejí jmenování a které vysvětlují následné upevnění moci?',
    ),
    tr(
      'Share prices measure expected gains from political ties. Radio coverage offers a different way to study how popular support changed.',
      'Ceny akcií měří očekávané přínosy politických vazeb. Dosah rozhlasu umožňuje jinak zkoumat změny podpory mezi voliči.',
    ),
    'Nazi Nazism fascism finance capital Dimitrov Reichstag industrialists Krupp Hitler capitalism fašismus nacismus nacisté Německo Hitler průmyslníci Big business put Hitler in power Velký kapitál dostal Hitlera k moci',
  ),
  historicalClaim(
    'capital-coups',
    'defense',
    tr('Guatemala & Chile · CIA', 'Guatemala a Chile · CIA'),
    tr('US firms helped shape covert intervention', 'Americké firmy ovlivňovaly tajné zásahy'),
    tr(
      'A plantation owner cannot move the land when reform threatens profits. Firms with political access can shift the cost of protecting their investments onto taxpayers and people living abroad.',
      'Majitel plantáže nemůže přemístit půdu, když reforma ohrozí zisky. Firmy s politickými kontakty mohou přenést náklady ochrany investic na daňové poplatníky a lidi v zahraničí.',
    ),
    tr(
      'Where did Washington decline to intervene despite large investments at risk?',
      'Kde Washington odmítl zasáhnout i přes ohrožení rozsáhlých investic?',
    ),
    tr(
      'Compare what investors expected at secret decisions with which suppliers actually gained orders later.',
      'Porovnejte očekávání investorů v době tajných rozhodnutí se skutečnými zakázkami, které dodavatelé získali později.',
    ),
    'United Fruit Árbenz Allende Nixon PBSUCCESS coup imperialism Lenin banana republic 1954 1973 Guatemala Chile převrat imperialismus banánová republika US corporations drove Cold War coups Americké korporace stály za převraty studené války',
  ),
  historicalClaim(
    'redlining',
    'restitution',
    tr('United States · Redlining', 'USA · Úvěrová diskriminace'),
    tr(
      'Housing markets reproduced racial inequality',
      'Trhy s bydlením reprodukovaly rasovou nerovnost',
    ),
    tr(
      'Lenders value homes partly by what future buyers can borrow. When exclusion depresses resale values, even lenders without racial prejudice can have a financial incentive to reproduce it.',
      'Věřitelé oceňují domy i podle toho, kolik si budou moci půjčit budoucí kupci. Pokud vylučování zájemců sráží prodejní ceny, mohou mít i věřitelé bez rasových předsudků finanční důvod v něm pokračovat.',
    ),
    tr(
      'Would another lender enter if most potential buyers still could not finance a purchase on that street?',
      'Vstoupil by další věřitel, kdyby většina možných kupců v té ulici dál nemohla nákup financovat?',
    ),
    tr(
      'Distinguish why an area received a poor grade from what that grade did to the neighborhood afterward.',
      'Rozlište důvody špatného hodnocení oblasti od jeho pozdějších dopadů na čtvrť.',
    ),
    'HOLC FHA Black racial capitalism wealth gap segregation redlining lending covenants mortgages Shelley USA rasismus rasová diskriminace segregace bydlení hypotéky',
  ),
  historicalClaim(
    'depression-slump',
    'cycle',
    tr('United States · 1929–33', 'USA · 1929–1933'),
    tr(
      'The Great Depression exposed a crisis of overproduction',
      'Velká hospodářská krize odhalila krizi z nadvýroby',
    ),
    tr(
      'Firms cut jobs when sales fall. A single firm saves wages, but widespread cuts destroy customers’ purchasing power and leave usable factories idle alongside unmet human needs.',
      'Při poklesu tržeb firmy propouštějí. Jedna firma ušetří na mzdách, ale plošné škrty ničí kupní sílu zákazníků. Vedle nenaplněných potřeb lidí stojí nevyužité továrny.',
    ),
    tr(
      'Why did otherwise similar banking districts experience different depths of collapse?',
      'Proč se jinak podobné bankovní oblasti lišily hloubkou propadu?',
    ),
    tr(
      'The first paper examines why durable purchases collapsed. The second asks how emergency lending affected the subsequent banking panic.',
      'První práce zkoumá propad nákupů zboží dlouhodobé spotřeby. Druhá sleduje vliv nouzových úvěrů na následnou bankovní paniku.',
    ),
    'Great Depression Wall Street crash Marx Keynes 1929 underconsumption demand bank runs Mississippi New Deal krach burzy hospodářská krize nadvýroba podspotřeba',
  ),
  historicalClaim(
    'mortgage-crisis',
    'cycle',
    tr('US mortgages · 2008', 'Americké hypotéky · 2008'),
    tr(
      'Selling mortgages rewarded reckless lending',
      'Prodej hypoték odměňoval nezodpovědné úvěrování',
    ),
    tr(
      'An originator earns a fee today while distant investors bear tomorrow’s defaults. If investors cannot see screening effort, volume can pay better than a careful check of a borrower’s income.',
      'Poskytovatel úvěru získá poplatek hned, zatímco vzdálení investoři ponesou budoucí ztráty z nesplácení. Nevidí-li investoři důkladnost prověřování, může objem vynášet víc než pečlivá kontrola příjmu žadatele.',
    ),
    tr(
      'Did the probability of selling a loan change at the very score where defaults jumped?',
      'Změnila se pravděpodobnost prodeje úvěru právě při skóre, kde skokově vzrostlo nesplácení?',
    ),
    tr(
      'Both papers examine credit score thresholds. The dispute is whether crossing one changes loan sales independently of screening rules.',
      'Obě práce zkoumají prahy úvěrového skóre. Spor se vede o to, zda překročení prahu mění prodej úvěrů nezávisle na pravidlech prověřování.',
    ),
    '2008 GFC housing crash subprime FICO 620 financial crisis securitization Lehman financialization velká recese finanční krize hypotéky sekuritizace',
  ),
  historicalClaim(
    'chile-reforms',
    'courts',
    tr('Chile · Pinochet', 'Chile · Pinochetův režim'),
    tr(
      'Chile’s market reforms relied on dictatorship',
      'Chilské tržní reformy závisely na diktatuře',
    ),
    tr(
      'Repression weakens the ability of workers to resist concentrated losses. If defenders credit the reforms with later gains, they must also count the transition, the banking crisis and who bore the costs.',
      'Represe oslabují schopnost pracujících bránit se ztrátám soustředěným na ně samotné. Připisují-li obhájci reformám pozdější zisky, musí započíst i přechod, bankovní krizi a rozložení nákladů.',
    ),
    tr(
      'Which reform required repression, and which gains persisted under elected governments?',
      'Která reforma vyžadovala represe a které přínosy přetrvaly za zvolených vlád?',
    ),
    tr(
      'Productivity in manufacturing plants and national income relative to a comparison economy can move in opposite directions.',
      'Produktivita průmyslových závodů a národní příjem vůči srovnávací ekonomice se mohou pohybovat opačným směrem.',
    ),
    'Pinochet Chile miracle Milton Friedman Chicago Boys Allende 1973 neoliberalism shock doctrine dictatorship chilský zázrak diktatura neoliberalismus represe',
  ),
  historicalClaim(
    'russian-privatization',
    'ownership',
    tr('Russia · 1990s', 'Rusko · 90. léta'),
    tr(
      'Shock privatization cost lives in Russia',
      'Šoková privatizace v Rusku stála lidské životy',
    ),
    tr(
      'A town’s largest employer often organized much of its social support. Abrupt ownership changes could destroy income, services and status simultaneously. A national average can conceal severe local harm.',
      'Největší zaměstnavatel ve městě často zajišťoval velkou část sociálních služeb. Náhlá změna vlastníka mohla lidi připravit najednou o příjem, služby i postavení. Celostátní průměr může místní škody skrýt.',
    ),
    tr(
      'How would mortality have changed under slower sales with the same end to alcohol controls?',
      'Jak by se vyvíjela úmrtnost při pomalejším prodeji podniků a stejném ukončení omezení alkoholu?',
    ),
    tr(
      'The town comparison varies the speed of privatization. The regional comparison varies exposure to an earlier anti-alcohol campaign.',
      'Srovnání měst pracuje s rychlostí privatizace. Srovnání regionů s mírou působení dřívější protialkoholní kampaně.',
    ),
    'shock therapy Yeltsin Gorbachev Russia transition deaths mortality oligarchs post Soviet šoková terapie privatizace Jelcin Gorbačov oligarchové úmrtnost',
  ),
  historicalClaim(
    'unequal-exchange',
    'walmart',
    tr('Global trade · Labor flows', 'Světový obchod · Toky práce'),
    tr(
      'Rich countries live off the South’s underpaid labor',
      'Bohaté země žijí z nedostatečně placené práce Jihu',
    ),
    tr(
      'A product can pass through several countries while the people making it receive a small share of the sale price. Exclusive access to customers and weak bargaining power can sustain unequal terms even when workers choose to export.',
      'Výrobek může projít několika zeměmi, zatímco jeho výrobci dostanou malý díl prodejní ceny. Výhradní přístup k zákazníkům a slabá vyjednávací pozice mohou udržet nerovné podmínky, i když se pracovníci pro vývoz rozhodnou sami.',
    ),
    tr(
      'What would producers earn with several competing buyers, and what would they earn without export access?',
      'Kolik by výrobci vydělali při soutěži několika odběratelů a kolik bez možnosti vyvážet?',
    ),
    tr(
      'Pricing international labor flows at Northern wages and giving Egyptian rug producers export orders answer different questions about the gains from trade.',
      'Ocenění mezinárodních toků práce mzdami Severu a přidělení vývozních zakázek egyptským výrobcům koberců odpovídají na různé otázky o výhodách obchodu.',
    ),
    'Jason Hickel unequal exchange Emmanuel dependency Prebisch imperialism Global South exploitation 826 billion nerovná směna globální jih vykořisťování závislost',
  ),
  historicalClaim(
    'poverty-counts',
    'evidence',
    tr('Global poverty · Long run', 'Světová chudoba · Dlouhé období'),
    tr(
      'Capitalism created the poverty it claims to have cured',
      'Kapitalismus vytvořil chudobu, jejíž odstranění si připisuje',
    ),
    tr(
      'A household that loses common land may earn more cash yet eat less. Applying modern money thresholds to subsistence economies can make the shift to paid work look like progress by construction.',
      'Domácnost, která ztratí přístup k obecní půdě, může získat víc peněz a přitom méně jíst. Použití dnešních peněžních hranic na samozásobitelské hospodářství může vykázat přechod k námezdní práci jako pokrok už ze samotné definice.',
    ),
    tr(
      'Do wages, nutrition and survival tell the same story for the same people over the same period?',
      'Ukazují mzdy, výživa a přežití stejný vývoj pro stejné lidi ve stejném období?',
    ),
    tr(
      'Compare historical wages and health with later household surveys. They cover different populations and centuries.',
      'Porovnejte historické mzdy a zdraví s pozdějšími průzkumy domácností. Zahrnují různé populace a různá staletí.',
    ),
    'Marx Jason Hickel Sullivan extreme poverty 1820 World Bank Ravallion enclosure capitalism global poverty chudoba extrémní chudoba ohrazování světová banka',
  ),
  historicalClaim(
    'wealth-dynasties',
    'taxation',
    tr('Piketty · Inheritance', 'Piketty · Dědictví'),
    tr(
      'High returns can entrench inherited advantage',
      'Vysoké výnosy mohou upevnit zděděnou výhodu',
    ),
    tr(
      'Large fortunes let families reinvest much of their income, ride out losses and finance their children’s ventures. When existing wealth grows faster than wages, years of saving may never close the gap.',
      'Velká jmění umožňují rodinám reinvestovat značnou část příjmu, překonat ztráty a financovat podnikání dětí. Pokud stávající majetek roste rychleji než mzdy, nemusí rozdíl smazat ani dlouholeté spoření.',
    ),
    tr(
      'How much of the return is reinvested, and do the same families remain at the top after inheritance?',
      'Jaká část výnosu se reinvestuje a zůstávají po předání dědictví na vrcholu stejné rodiny?',
    ),
    tr(
      'National balance sheets measure total wealth relative to income. Tax records help estimate who owns that wealth.',
      'Národní rozvahy měří celkové bohatství vůči příjmu. Daňové záznamy pomáhají odhadnout, komu toto bohatství patří.',
    ),
    'Thomas Piketty r > g r>g Capital twenty first century Zucman inequality top 1 percent wealth concentration dědictví majetková nerovnost koncentrace bohatství When returns beat growth, dynasties take over Když výnosy předčí růst, převládnou majetkové dynastie',
  ),
  historicalClaim(
    'carbon-growth',
    'pollution',
    tr('Climate · Growth', 'Klima · Růst'),
    tr(
      'Capitalism cannot grow within the carbon budget',
      'Kapitalismus nemůže růst v mezích uhlíkového rozpočtu',
    ),
    tr(
      'Firms face pressure to expand and reinvest. Efficiency can lower prices and stimulate new demand, while rich countries can shift emissions abroad. Even genuine cuts may arrive too slowly for a finite budget.',
      'Firmy čelí tlaku na růst a nové investice. Vyšší účinnost může snížit ceny a podnítit další poptávku, zatímco bohaté země mohou emise přesunout za hranice. I skutečné snížení může být pro omezený rozpočet příliš pomalé.',
    ),
    tr(
      'Do emissions fall fast enough after including imports, and whose share of the global budget is assumed?',
      'Klesají emise po započtení dovozu dost rychle a jaký podíl světového rozpočtu komu připisujeme?',
    ),
    tr(
      'One paper explains observed declines. The other compares their pace in a different sample with a proposed distribution of the remaining budget.',
      'Jedna práce vysvětluje pozorované poklesy. Druhá u jiného vzorku porovnává tempo poklesu s navrženým rozdělením zbývajícího rozpočtu.',
    ),
    'degrowth eco socialism Hickel green growth decoupling Paris climate change CO2 fossil fuels metabolic rift nerůst zelený růst klima emise uhlík Paříž',
  ),
  historicalClaim(
    'unpaid-care',
    'ownership',
    tr('Housework · Social reproduction', 'Domácí práce · Sociální reprodukce'),
    tr(
      'Employers depend on care they never pay for',
      'Zaměstnavatelé závisejí na péči, za kterou neplatí',
    ),
    tr(
      'Workers arrive fed and rested. Children grow up with skills the next employer can use. When households absorb the cost of this work, a pay slip can hide how much labor sustains production and who can afford to refuse it.',
      'Pracovníci přicházejí najedení a odpočatí. Děti získávají dovednosti, které využije budoucí zaměstnavatel. Když náklady této práce nesou domácnosti, z výplatní pásky nepoznáme, kolik práce udržuje výrobu ani kdo si může dovolit ji odmítnout.',
    ),
    tr(
      'If the household stopped providing this care, who would pay for the substitute and whose income would change?',
      'Kdyby domácnost tuto péči přestala poskytovat, kdo by zaplatil náhradu a čí příjem by se změnil?',
    ),
    tr(
      'Household accounts estimate the price of replacing services. Time diaries reveal how care differs from other work at home.',
      'Účty domácností odhadují cenu náhrady služeb. Časové deníky ukazují, čím se péče liší od ostatní práce doma.',
    ),
    'wages for housework Silvia Federici Marx feminist unpaid care work reproductive labor reproduction labour power GDP domestic work patriarchy mzda za domácí práci neplacená péče reprodukce pracovní síly HDP feminismus',
    'care',
  ),
  historicalClaim(
    'care-penalty',
    'consent',
    tr('Denmark & Britain · Parenthood', 'Dánsko a Británie · Rodičovství'),
    tr('The price of raising children falls on mothers', 'Cenu za výchovu dětí platí matky'),
    tr(
      'A couple can raise joint income by having the lower earner interrupt a career. The same choice can weaken that parent’s bargaining position if the partnership ends. Small differences in starting pay can compound for years.',
      'Pár může zvýšit společný příjem, když méně vydělávající rodič přeruší kariéru. Tatáž volba může oslabit jeho vyjednávací pozici při rozpadu vztahu. Malé rozdíly v počátečních mzdách se tak mohou po léta zvětšovat.',
    ),
    tr(
      'Whose money and job options would still be available if the couple separated tomorrow?',
      'Kdo by měl k dispozici jaké peníze a pracovní možnosti, kdyby se pár zítra rozešel?',
    ),
    tr(
      'Compare the earnings paths of Danish parents with a British change in who received the money for children.',
      'Porovnejte vývoj výdělků dánských rodičů s britskou změnou osoby, které stát vyplácel přídavky na děti.',
    ),
    'motherhood child penalty gender wage gap child benefit Engels bargaining Kleven discrimination mothers women mateřství mzdová nerovnost ženy přídavky na děti domácnost neplacená péče',
    'care',
  ),
  historicalClaim(
    'care-services',
    'public-goods',
    tr('Norway & Quebec · Child care', 'Norsko a Québec · Péče o děti'),
    tr(
      'Public child care can free women from dependence',
      'Veřejná péče o děti může ženy zbavit závislosti',
    ),
    tr(
      'Parents can turn down an employer or leave a partner more easily when care is available independently of either. A grandmother can regain her time even when the mother was already employed.',
      'Rodiče mohou snáze odmítnout zaměstnavatele nebo odejít od partnera, pokud mají péči dostupnou nezávisle na obou. Babička může získat čas pro sebe, i když matka už pracovala.',
    ),
    tr(
      'Did the new place replace good care, unsafe care or a relative’s unpaid shift?',
      'Nahradilo nové místo dobrou péči, nebezpečné hlídání, nebo neplacenou práci příbuzné?',
    ),
    tr(
      'Norway and Quebec expanded provision under different conditions. Compare which outcomes were measured and what care children would otherwise have received.',
      'Norsko a Québec rozšířily služby za odlišných podmínek. Porovnejte měřené výsledky a péči, kterou by děti jinak dostaly.',
    ),
    'Kollontai collective childcare kindergarten daycare subsidies mothers welfare universal Quebec Norway childcare jesle školky kolektivní výchova Kollontajová péče o děti dotace',
    'care',
  ),
  historicalClaim(
    'czech-leave',
    'public-goods',
    tr('Czechia · 1995 & 2008', 'Česko · 1995 a 2008'),
    tr(
      'A longer allowance can lock mothers out of paid work',
      'Delší příspěvek může matkám uzavřít cestu k výdělku',
    ),
    tr(
      'A benefit can make staying home affordable just as protection of the job expires. Employers can then recruit a replacement while the parent carries the risk of finding new work and losing experience.',
      'Příspěvek může umožnit rodiči zůstat doma právě ve chvíli, kdy končí ochrana zaměstnání. Zaměstnavatel může přijmout náhradu, zatímco rodič nese riziko hledání nové práce a ztráty praxe.',
    ),
    tr(
      'Would the same families have stayed home if they could keep both the payment and a kindergarten place?',
      'Zůstaly by stejné rodiny doma, kdyby si mohly ponechat příspěvek i místo ve školce?',
    ),
    tr(
      'The same authors follow mothers back to work and eligible children into adulthood. The second outcome can outlast the first.',
      'Stejné autorky sledují matky při návratu do práce a děti až do dospělosti. Druhý dopad může přetrvávat déle než první.',
    ),
    'Czech Republic parental leave benefit maternity allowance Bičáková Kalíšková 4 years rodičovská dovolená mateřská rodičovský příspěvek školka ČR čtyři roky neplacená péče',
    'care',
  ),
  historicalClaim(
    'hut-tax',
    'taxation',
    tr('East Africa · Cash taxes', 'Východní Afrika · Peněžní daně'),
    tr('Colonial taxes manufactured a labor market', 'Koloniální daně vytvořily trh práce'),
    tr(
      'A household that can live from its land can refuse a plantation wage. Demand cash by a deadline and punish nonpayment, and the same wage becomes harder to refuse. An employer can benefit without issuing an order.',
      'Domácnost schopná uživit se z vlastní půdy může odmítnout mzdu na plantáži. Když ale musí do určitého dne sehnat hotovost pod hrozbou trestu, stejná mzda se odmítá hůř. Zaměstnavatel může těžit z nátlaku, aniž sám vydá příkaz.',
    ),
    tr(
      'Who could pay by selling produce, and who had to travel to earn wages?',
      'Kdo mohl zaplatit prodejem úrody a kdo musel odejít za výdělkem?',
    ),
    tr(
      'Compare an official’s instructions about plantation jobs with the ways households found cash in a neighboring colony.',
      'Srovnejte úřední pokyny k práci na plantážích se způsoby, jak domácnosti získávaly peníze v sousední kolonii.',
    ),
    'hut tax poll tax Kenya Tanganyika Tanzania Njombe wage labour colonial taxation primitive accumulation head tax Africa forced labor Keňa Tanganika koloniální daně daň z chýší z hlavy nucená práce plantáže',
    'forced-labor',
  ),
  historicalClaim(
    'labor-tax',
    'roads',
    tr('French West Africa · Roads', 'Francouzská západní Afrika · Silnice'),
    tr(
      'Colonial budgets hid a tax paid in labor',
      'Koloniální rozpočty skrývaly daň placenou prací',
    ),
    tr(
      'A road built with compulsory service looks cheap in an account that records only cash. Farmers surrender time at the cost of food or wages, while officials and exporters can take credit for the new route.',
      'Silnice vybudovaná povinnou prací vypadá v peněžních účtech levně. Zemědělci obětují čas na úkor jídla či výdělku, zatímco úředníci a vývozci si mohou připsat zásluhy za novou trasu.',
    ),
    tr(
      'Who supplied the days of work, and did their households get the benefits counted decades later?',
      'Kdo odpracoval povinné dny a připadly jeho domácnosti i přínosy naměřené o desítky let později?',
    ),
    tr(
      'Reconstructing missing tax revenue and measuring lasting public investment answer different parts of the cost question.',
      'Dopočet chybějících daňových příjmů a měření trvalých účinků veřejných investic odpovídají na různé části otázky o nákladech.',
    ),
    'colonial taxation corvée labor tax unpaid labour French West Africa Côte d’Ivoire Ivory Coast Luxemburg infrastructure forced work roads robota nucená práce Pobřeží slonoviny koloniální daně silnice pracovní povinnost',
    'forced-labor',
  ),
  historicalClaim(
    'java-sugar',
    'roads',
    tr('Java · Dutch rule', 'Jáva · Nizozemská nadvláda'),
    tr(
      'Dutch sugar profits rested on forced cultivation',
      'Zisky z jávského cukru stály na nuceném pěstování',
    ),
    tr(
      'The authorities could compel households to deliver crops and work when they would otherwise be growing food. A factory that made its district richer later could still have transferred wealth from villagers to colonial interests.',
      'Úřady mohly domácnosti nutit odevzdávat plodiny a pracovat v době, kdy by si jinak pěstovaly potraviny. Továrna, která později přispěla k bohatství okresu, mohla zároveň přesouvat bohatství od vesničanů ke kolonizátorům.',
    ),
    tr(
      'Could a voluntary mill have delivered the same infrastructure without imposing the earlier losses?',
      'Mohl cukrovar s dobrovolnými dodávkami přinést stejnou infrastrukturu bez dřívějších ztrát?',
    ),
    tr(
      'The mortality estimates cover demands across crops. The later development comparison follows specific sugar factories and their supply areas.',
      'Odhady úmrtnosti pokrývají pracovní nároky u různých plodin. Srovnání pozdějšího rozvoje sleduje konkrétní cukrovary a jejich zásobovací oblasti.',
    ),
    'Java Indonesia Cultivation System cultuurstelsel forced cropping Dutch East Indies Multatuli Max Havelaar Dell Olken nucené pěstování práce cukrová třtina cukr Indonésie Nizozemsko',
    'forced-labor',
  ),
  historicalClaim(
    'andean-mita',
    'ownership',
    tr('Andes · Silver mining', 'Andy · Těžba stříbra'),
    tr(
      'Silver markets passed the cost of labor to villages',
      'Trh se stříbrem přenesl cenu práce na vesnice',
    ),
    tr(
      'A mine supplied with conscripts can pay less than it would need to attract workers. Even if a merchant pays the prevailing price for silver, the forced contribution may already be reflected in that price.',
      'Důl zásobovaný povolanými pracovníky může platit méně, než by musel nabídnout k jejich získání. I když obchodník zaplatí běžnou cenu stříbra, vynucený příspěvek se v ní už může odrážet.',
    ),
    tr(
      'What would a mine have offered if the villages could refuse both the draft and the bill for a substitute?',
      'Co by důl nabídl, kdyby obce mohly odmítnout odvod i účet za náhradníka?',
    ),
    tr(
      'One paper follows the villages that sent workers. The other reconstructs bargaining and trade at the mines.',
      'Jedna studie sleduje obce vysílající pracovníky. Druhá rekonstruuje vyjednávání a obchod u dolů.',
    ),
    'Mita Peru Bolivia Mariátegui Marx Potosí Dell Barragán Spain silver mining forced labor primitive accumulation Andean colonial trade hornická mita Bolívie stříbro nucená práce kolonialismus',
    'forced-labor',
  ),
  historicalClaim(
    'convict-leasing',
    'courts',
    tr('Georgia · After emancipation', 'Georgie · Po zrušení otroctví'),
    tr(
      'Prison leasing restored control over Black labor',
      'Pronájem vězňů obnovil kontrolu nad prací černochů',
    ),
    tr(
      'After emancipation a state could still sell the use of a prisoner’s labor. A firm might gain workers directly, while the prospect of prosecution could discourage free workers from challenging an employer.',
      'Po zrušení otroctví mohl stát stále prodat možnost využívat práci vězně. Firma tak mohla přímo získat pracovníky a hrozba stíhání mohla svobodné pracovníky odradit od odporu vůči zaměstnavateli.',
    ),
    tr(
      'Why might a planter prefer a worker to avoid prison while a railroad wanted more prisoners?',
      'Proč mohl mít plantážník zájem, aby pracovník do vězení nešel, zatímco železnice žádala víc vězňů?',
    ),
    tr(
      'The 1880 records describe leasing. A later cotton shock tests labor discipline after the state ended those contracts.',
      'Záznamy z roku 1880 popisují pronájem. Pozdější otřes v pěstování bavlny prověřuje pracovní kázeň po ukončení těchto smluv.',
    ),
    'United States USA 13th Amendment Du Bois Marx convict leasing Jim Crow racial capitalism peonage prison forced labor incarceration cotton Georgia otroctví vězeňská práce vězni nucená práce rasismus bavlna',
    'forced-labor',
  ),
  historicalClaim(
    'austerity-slump',
    'cycle',
    tr('Fiscal policy · Recessions', 'Rozpočtová politika · Recese'),
    tr(
      'Austerity can deepen the slump it is supposed to cure',
      'Úspory mohou prohloubit krizi, kterou mají řešit',
    ),
    tr(
      'A public spending cut is a lost order or paycheck for someone. If many households cut purchases together and businesses see fewer customers, investment may shrink even when borrowing becomes cheaper.',
      'Snížení veřejných výdajů znamená pro někoho ztrátu zakázky nebo výplaty. Omezí-li mnoho domácností nákupy naráz a firmám ubudou zákazníci, mohou investice klesnout i při levnějším úvěru.',
    ),
    tr(
      'What would replace the missing demand if interest rates could fall no further?',
      'Co by nahradilo chybějící poptávku, kdyby úrokové sazby už nemohly klesat?',
    ),
    tr(
      'Compare the average response to deliberate deficit cuts with the different effects of spending cuts and tax increases in multiyear plans.',
      'Srovnejte průměrnou reakci na záměrné snižování schodků s různými účinky výdajových škrtů a růstu daní ve víceletých plánech.',
    ),
    'austerity fiscal multiplier expansionary austerity Guajardo Alesina tax cuts stimulus deficit consolidation recession Mattei Keynes úsporná opatření škrty fiskální multiplikátor konsolidace recese schodek',
    'austerity',
  ),
  historicalClaim(
    'austerity-inequality',
    'taxation',
    tr('Income distribution · Employment', 'Rozdělení příjmů · Zaměstnanost'),
    tr(
      'Austerity disciplines workers by weakening their alternatives',
      'Rozpočtové škrty oslabují vyjednávací pozici pracujících',
    ),
    tr(
      'Cut benefits or public jobs and more people must accept an offer quickly. Employers can gain bargaining power even if national income falls. What looks like a failed recovery policy may serve a class interest.',
      'Po omezení dávek nebo veřejných pracovních míst musí víc lidí rychle přijmout nabídku práce. Zaměstnavatelé mohou získat vyjednávací sílu i při poklesu národního příjmu. Neúspěšná politika oživení může sloužit třídnímu zájmu.',
    ),
    tr(
      'Would the same deficit reduction with more protection for low incomes have shifted the balance of power as much?',
      'Změnilo by stejné snížení schodku při větší ochraně nízkých příjmů poměr sil stejnou měrou?',
    ),
    tr(
      'Separate changes in inequality observed during consolidation from the effects of unemployment, taxes and targeted protection.',
      'Oddělte změny nerovnosti pozorované během konsolidace od dopadů nezaměstnanosti, daní a cílené ochrany.',
    ),
    'Kalecki class discipline Marx austerity UK Britain IFS inequality wage share labor unemployment social transfers fiscal consolidation úspory škrty třídní boj nerovnost příjmy mzdy zaměstnanost',
    'austerity',
  ),
  historicalClaim(
    'austerity-health',
    'public-goods',
    tr('England · Social care', 'Anglie · Sociální péče'),
    tr('Care cuts send the bill back to families', 'Škrty v péči vracejí účet rodinám'),
    tr(
      'An older person still needs help eating or washing when a council cancels a visit. A daughter may work fewer hours, a hospital may treat a preventable injury or the person may go without help.',
      'Když obec zruší návštěvu pečovatelky, starší člověk dál potřebuje pomoc s jídlem či mytím. Dcera může omezit práci, nemocnice ošetřit zbytečné zranění nebo člověk zůstane bez pomoci.',
    ),
    tr(
      'Whose time and whose unmet needs are missing from the budget saving?',
      'Čí čas a čí nenaplněné potřeby se ve vykázané úspoře neobjeví?',
    ),
    tr(
      'One study counts visits to emergency departments. The other counts emergency admissions to hospital. Many visits end without admission.',
      'Jedna studie počítá návštěvy pohotovosti. Druhá sleduje akutní hospitalizace. Mnoho návštěv končí bez přijetí na lůžko.',
    ),
    'Nancy Fraser crisis of care austerity elderly England NHS hospitals unpaid care family social care health UK England adult social spending emergency admission neplacená péče škrty nemocnice zdravotnictví senioři rodina',
    'austerity',
  ),
  historicalClaim(
    'greek-bonds',
    'cycle',
    tr('Greece · 2012', 'Řecko · 2012'),
    tr(
      'The Greek rescue shifted creditors’ losses onto the public',
      'Záchrana Řecka přenesla ztráty věřitelů na veřejnost',
    ),
    tr(
      'Public loans can repay private claims at maturity. By the time a restructuring arrives, some investors have exited while taxpayers still guarantee fresh credit. People who depend on pensions or local jobs have fewer ways to leave.',
      'Veřejné půjčky mohou splatit soukromé pohledávky. Než dojde k restrukturalizaci, část investorů už odešla a daňoví poplatníci dál ručí za nový úvěr. Lidé závislí na důchodech nebo místní práci mají méně možností odejít.',
    ),
    tr(
      'Which creditors would have lost more under an earlier write-down, and how much would it have cost to protect depositors?',
      'Kteří věřitelé by při dřívějším odpisu ztratili víc a kolik by stála ochrana vkladatelů?',
    ),
    tr(
      'First reconstruct the Greek bond exchange. Then ask what earlier debt crises tell us about the difference between writing off debt and postponing payments.',
      'Nejprve rekonstruujte výměnu řeckých dluhopisů. Potom zkoumejte, co starší krize vypovídají o rozdílu mezi odpisem dluhu a odkladem plateb.',
    ),
    'Greek debt crisis sovereign restructuring Troika bank bailout private sector involvement IMF haircut austerity Luxemburg 2012 bondholders Eurozone Greece řecká dluhová krize dluhopisy záchrana bank restrukturalizace dluhu eurozóna věřitelé',
    'austerity',
  ),
]
export type Claim = (typeof claims)[number]
export const claimById = new Map(claims.map((c) => [c.id, c]))
export function claimKeywords(c: Claim) {
  const topic = costTopics.find((t) => t.id === c.topic)?.label
  return [
    topic,
    topic && claimCs[topic],
    c.aliases,
    c.title,
    c.group,
    c.subject,
    claimCs[c.title],
    claimCs[c.group],
    claimCs[c.subject],
  ].join(' ')
}

const search = new Map(
  claims.map((c) => [
    c,
    normalize(
      [
        claimKeywords(c),
        c.defense,
        claimCs[c.defense],
        c.question,
        claimCs[c.question],
        reviewTerms(c.id),
      ].join(' '),
    ),
  ]),
)
export function filterClaims(group: string, query: string, topic?: CostTopic) {
  const words = tokens(query)
  return claims.filter(
    (c) =>
      (!group || c.group === group) &&
      (!topic || c.topic === topic) &&
      words.every((w) => search.get(c)!.includes(w)),
  )
}
