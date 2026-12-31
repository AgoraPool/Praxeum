import { normalize, tokens } from '../shared/normalize.ts'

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
  'Source and limitations': 'Zdroj a meze důkazu',
}
function tr(en: string, cs: string) {
  claimCs[en] = cs
  return en
}
export const groups = [
  tr('Marx’s theory', 'Marxova teorie'),
  tr('Soviet history', 'Sovětské dějiny'),
  tr('Cuba & China', 'Kuba a Čína'),
  tr('Planning', 'Plánování'),
  tr('State power', 'Státní moc'),
  tr('Work & income', 'Práce a příjmy'),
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
) {
  return {
    id,
    group: groups[group],
    cover,
    subject,
    title,
    defense,
    question,
    aliases,
    record: record ?? focusRecords[id] ?? 'evidence-' + id,
    featured: !record,
    reply,
  }
}
export const claims = [
  claim(
    'marx-value',
    0,
    'ownership',
    'Karl Marx · 1867',
    tr('Profit is theft from workers', 'Zisk je krádež na pracujících'),
    tr(
      'A competitive wage can buy a full day of labor power while the worker reproduces the value of that wage in only part of the day. A fair exchange can therefore reproduce class power.',
      'I konkurenční mzda může koupit pracovní sílu na celý den, ačkoli dělník vytvoří hodnotu odpovídající mzdě už za část dne. I férová směna tak může upevňovat třídní moc.',
    ),
    tr(
      'If workers in a cooperative keep the same surplus for investment, what gives them a better claim to it than a private investor?',
      'Když si zaměstnanci v družstvu odloží stejný přebytek na investice, co jim na něj dává silnější nárok než soukromému investorovi?',
    ),
    'Marxism marxismus labor theory of value surplus value exploitation wage theft nadhodnota vykořisťování pracovní teorie hodnoty',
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
    tr('Automation must drive profits to collapse', 'Automatizace musí vést ke zhroucení zisků'),
    tr(
      'A firm that mechanizes first gains a temporary advantage. Once rivals catch up, competition cuts prices and a growing stock of machinery draws on a narrower base of living labor.',
      'Firma, která první zavede stroje, má dočasnou výhodu. Jakmile ji soupeři doženou, konkurence sníží ceny a rostoucí zásoba strojů se opírá o menší základnu živé práce.',
    ),
    tr(
      'Are we measuring a return on yesterday’s outlay or the cost of replacing the machinery today? What happens to real wages?',
      'Měříme výnos z původního výdaje, nebo jej vztahujeme k dnešním nákladům na obnovu strojů? Co se stane s reálnou mzdou?',
    ),
    'Okishio falling rate of profit temporal crisis capitalism akumulace pokles míry zisku krize automatizace',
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
      'Soviet history tells us nothing about real socialism',
      'Sovětské dějiny o skutečném socialismu nic neříkají',
    ),
    tr(
      'If workers cannot remove the people who command them, describing state assets as the property of everyone leaves a basic socialist demand unmet. Critics made this distinction before the Soviet Union existed.',
      'Pokud pracující nemohou odvolat ty, kdo jim přikazují, označení státního majetku za majetek všech nesplňuje základní socialistický požadavek. Kritici mezi oběma věcmi rozlišovali už před vznikem Sovětského svazu.',
    ),
    tr(
      'Which power over investment would workers hold, and how could they take it back from their representatives?',
      'Jaké pravomoci nad investicemi by měli pracující a jak by je mohli získat zpět od svých zástupců?',
    ),
    'USSR Soviet state capitalism Engels Anton Pannekoek Leon Trotsky not true socialism no true scotsman real communism SSSR nebyl pravý skutečný socialismus státní kapitalismus komunismus Lev Trockij',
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
    tr('The embargo explains all of Cuba’s hardship', 'Za všechny potíže Kuby může embargo'),
    tr(
      'Restrictions by a large, nearby trading partner can raise financing, freight and search costs even when trade with other countries remains legal.',
      'Omezení ze strany velkého obchodního partnera v sousedství mohou zdražit financování, dopravu i hledání dodavatelů, přestože obchod s jinými zeměmi zůstává legální.',
    ),
    tr(
      'Holding US policy fixed, what changes when Cuban importers can choose different suppliers and terms?',
      'Co se při stejné politice USA změní, mohou-li kubánští dovozci volit jiné dodavatele a podmínky?',
    ),
    'Castro Cuba blockade sanctions trade imports blokáda embargo Kuba sankce dovoz obchod',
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
    tr('Planning lifted China out of poverty', 'Čínu vyvedlo z chudoby plánování'),
    tr(
      'Land institutions, schooling, infrastructure and a state able to run experiments may have made later reforms productive. Markets worked within a political system that retained extensive public ownership.',
      'Pozemkové uspořádání, školství, infrastruktura a stát schopný experimentovat mohly zvýšit účinnost pozdějších reforem. Trhy fungovaly v politickém systému s rozsáhlým veřejným vlastnictvím.',
    ),
    tr(
      'What changed when households could keep more of their extra output, and how much of the national trend can farm evidence explain?',
      'Co se změnilo, když si domácnosti mohly ponechat více dodatečné produkce? Jak velkou část celostátního vývoje lze vysvětlit údaji ze zemědělství?',
    ),
    '800 million Chinese reforms Deng Mao decollectivization world bank poverty China chudoba čínské reformy Čína dekolektivizace Teng',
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
      'Worker councils solved the ownership problem',
      'Dělnické rady vyřešily problém vlastnictví',
    ),
    tr(
      'Workers know the production process and have much to lose when an enterprise fails. An elected council can put that knowledge to use while competing in product markets.',
      'Zaměstnanci znají výrobu a při krachu podniku mnoho ztratí. Volená rada může tyto znalosti využít v soutěži na trhu výrobků.',
    ),
    tr(
      'When a profitable plant expands, who admits new members and who can reclaim the capital if it fails?',
      'Když ziskový závod rozšiřuje výrobu, kdo přijímá nové členy a kdo může získat kapitál zpět při neúspěchu?',
    ),
    'Josip Broz Tito Edvard Kardelj Yugoslav Illyrian cooperative self management samospráva družstva jugoslávský socialismus',
  ),
  claim(
    'prague-reform',
    3,
    'praxeology',
    tr('Ota Šik · Prague, 1968', 'Ota Šik · Praha 1968'),
    tr('The Prague Spring solved calculation', 'Pražské jaro vyřešilo kalkulaci'),
    tr(
      'Reform economists saw that plan targets distorted reports. They proposed real competition, more room for prices to adjust and managers answerable to employees. The invasion cut short the test.',
      'Reformní ekonomové věděli, že úkoly plánu zkreslují hlášení. Navrhovali skutečnou soutěž, pružnější ceny a vedení odpovědné zaměstnancům. Invaze pokus přerušila.',
    ),
    tr(
      'Which failing enterprises lost their assets to new entrants before the invasion?',
      'Které ztrátové podniky před invazí přišly o svůj majetek ve prospěch nových konkurentů?',
    ),
    'Czechoslovakia Karel Kouba Dubček socialism human face KSČ ČSSR Československo socialismus s lidskou tváří Pražské jaro',
  ),

  claim(
    'cybersyn',
    3,
    'cybersyn',
    tr('Allende & Beer · Chile', 'Allende a Beer · Chile'),
    tr('Cybersyn solved the calculation problem', 'Cybersyn vyřešil problém kalkulace'),
    tr(
      'In an emergency the important knowledge may be which truck is free and which plant is about to run out. A network can relay those facts and leave ordinary choices to local managers.',
      'V nouzi může být rozhodující informace, které auto je volné a kterému závodu docházejí zásoby. Síť může předat tyto údaje a nechat běžná rozhodnutí na místních vedoucích.',
    ),
    tr(
      'Which records show the system choosing between building a new truck fleet and expanding the railways?',
      'Které záznamy ukazují, jak systém volil mezi pořízením nových nákladních aut a rozšířením železnice?',
    ),
    'Salvador Allende Stafford Beer Chile telex ECP planning 1972 kybernetika stávka kalkulace',
    'chilean-telex',
  ),
  claim(
    'walmart',
    3,
    'walmart',
    tr('Walmart · United States', 'Walmart · USA'),
    tr('Walmart proves a planned economy works', 'Walmart dokazuje funkčnost plánované ekonomiky'),
    tr(
      'A giant retailer can coordinate thousands of decisions by instructions, forecasts and inventory rules. No internal auction is needed for every shipment.',
      'Obří prodejce může sladit tisíce rozhodnutí pomocí pokynů, předpovědí a pravidel řízení zásob. Každá zásilka nevyžaduje vnitropodnikovou aukci.',
    ),
    tr(
      'After absorbing all suppliers and competitors, how would the firm learn whether to build another warehouse or sell the land?',
      'Jak by firma po pohlcení všech dodavatelů a konkurentů zjistila, zda má postavit další sklad, nebo pozemek prodat?',
    ),
    'Walmart Wallmart people’s republic planning logistics firm Coase Amazon socialist calculation podnik logistika plánování',
    'walmart-distribution',
  ),
  claim(
    'merchant-law',
    4,
    'courts',
    tr('Hobbes · The Champagne fairs', 'Hobbes · Trhy v Champagne'),
    tr('Every contract needs a sovereign', 'Každá smlouva potřebuje svrchovaného vládce'),
    tr(
      'A seller who delivers first risks losing everything. A court able to seize property can give both strangers a reason to proceed even if they will never meet again.',
      'Prodávající, který dodá jako první, riskuje vše. Soud s pravomocí zabavit majetek může oběma cizím lidem dát důvod k obchodu, i když se už nesetkají.',
    ),
    tr(
      'Who can enforce a judgment against the party that pays the judges?',
      'Kdo dokáže vymoci rozsudek proti tomu, kdo platí soudce?',
    ),
    'Hobbes statism monopoly violence contracts arbitration Lagny sovereign state etatismus stát vymahatelnost práva smluv soudy',
  ),
  claim(
    'ujamaa-villages',
    4,
    'ancap',
    tr('Julius Nyerere · Tanzania', 'Julius Nyerere · Tanzanie'),
    tr('Ujamaa was voluntary cooperation', 'Udžamá byla dobrovolná spolupráce'),
    tr(
      'Living nearby lowers the cost of wells, schools and clinics. Families may want to move together yet hesitate to go first. Common institutions also gave villagers a voice against plantation owners.',
      'Blízké bydlení snižuje náklady na studny, školy i ordinace. Rodiny se mohou chtít stěhovat společně, ale váhat s prvním krokem. Společné instituce také daly vesničanům hlas proti majitelům plantáží.',
    ),
    tr(
      'Could a family keep its plot, refuse to move and still use local services?',
      'Směla si rodina ponechat pole, odmítnout stěhování a dál využívat místní služby?',
    ),
    'African socialism ujamaa Arusha villagization communal land Nyerere Tanzania africký socialismus udžamá přesídlení půda',
  ),
  claim(
    'science-funding',
    4,
    'public-goods',
    tr('Public research · US patents', 'Veřejný výzkum · Patenty v USA'),
    tr('Innovation depends on the state', 'Inovace závisejí na státu'),
    tr(
      'A basic discovery may help hundreds of firms. An investor who can collect only a small fraction of that value may rationally pass on an excellent project.',
      'Základní objev může pomoci stovkám firem. Investor, který získá jen zlomek této hodnoty, může zcela rozumně odmítnout výborný projekt.',
    ),
    tr(
      'Which discoveries would have been lost without the grant, and which projects were displaced to pay for it?',
      'Které objevy by bez grantu nevznikly a které projekty musely ustoupit, aby se zaplatil?',
    ),
    'entrepreneurial state industrial innovation internet NIH patents science public funding stát patenty inovace výzkum věda dotace',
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
    tr('Without the state, gangs always rule', 'Bez státu vždy vládnou gangy'),
    tr(
      'Protection firms have weapons, clients depend on them, and rivals may find it cheaper to divide a territory than to protect defectors.',
      'Bezpečnostní firmy mají zbraně, klienti na nich závisejí a pro soupeře může být levnější rozdělit si území než chránit ty, kdo přejdou jinam.',
    ),
    tr(
      'Can customers safely dismiss an armed provider? What happens when police and gangs both have reasons to govern a neighborhood?',
      'Mohou zákazníci bezpečně propustit ozbrojeného poskytovatele? Co se stane, když má policie i gang důvod řídit stejnou čtvrť?',
    ),
    'security police monopoly violence mafia feudalism warlords Colombia gangs anarchie mafie policie násilí ochrana ozbrojenci',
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
      'Sweden proves worker control works at scale',
      'Švédsko prokázalo úspěch zaměstnanecké kontroly ve velkém',
    ),
    tr(
      'When unions moderate pay claims, owners of productive firms keep more profit. Collective funds could give workers a share of the gains and a vote over future investment.',
      'Když odbory mírní mzdové požadavky, vlastníkům výkonných firem zbývá větší zisk. Společné fondy mohou zaměstnancům dát podíl na výnosu i hlas při dalších investicích.',
    ),
    tr(
      'How much voting power did workers gain under the enacted law, and how did it differ from the union proposal?',
      'Jakou hlasovací sílu zaměstnanci získali podle přijatého zákona a jak se lišil od návrhu odborů?',
    ),
    'Nordic welfare socialism Scandinavia social democracy wage earner funds taxes Sweden severský model sociální demokracie Skandinávie daně Švédsko',
  ),
  claim(
    'market-power',
    5,
    'walmart',
    tr('Market power · Cartels', 'Tržní síla · Kartely'),
    tr('Competition inevitably ends in monopoly', 'Konkurence nevyhnutelně končí monopolem'),
    tr(
      'A firm with deep pockets can survive a price war. Firms that remain can coordinate, especially if new entrants need large sunk investments to challenge them.',
      'Bohatá firma může přežít cenovou válku. Zbylé firmy se mohou dohodnout, zejména když noví konkurenti potřebují velké nevratné investice.',
    ),
    tr(
      'After a rival leaves, what prevents entry or cheating on the agreement when prices rise?',
      'Když konkurent odejde a ceny stoupnou, co brání vstupu dalších firem nebo porušení dohody?',
    ),
    'Marx monopoly predatory pricing capitalism competition market power kapitalismus monopol konkurence kartel predátorské ceny',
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
    tr('Raising the wage floor costs no jobs', 'Zvýšení minimální mzdy nestojí žádná místa'),
    tr(
      'If a dominant employer can hold down wages by limiting hiring, a moderate legal floor can raise pay and employment together. Many US increases produced little net job loss.',
      'Pokud dominantní zaměstnavatel drží mzdu nízko omezováním náboru, může mírná zákonná hranice zvýšit mzdu i zaměstnanost zároveň. Mnoho zvýšení v USA vedlo jen k malým čistým změnám zaměstnanosti.',
    ),
    tr(
      'At what wage would the last hire stop covering her cost, and do the data include a floor that high?',
      'Při jaké mzdě by se poslední přijatá pracovnice přestala vyplácet a zahrnují údaje tak vysokou hranici?',
    ),
    'minimum wage monopsony labor market employment workers regulation wages minimální mzda nezaměstnanost práce monopson',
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
    tr('Cash benefits never discourage work', 'Peněžní dávky nikdy nesnižují motivaci pracovat'),
    tr(
      'Cash can pay for transport, childcare or a better job search. In several evaluated programs recipients did not systematically reduce work.',
      'Peníze mohou zaplatit dopravu, péči o děti nebo důkladnější hledání zaměstnání. V několika hodnocených programech příjemci práci soustavně neomezovali.',
    ),
    tr(
      'How much of one additional paycheck remains after the household loses eligibility for benefits?',
      'Kolik z další výplaty domácnosti zbude po ztrátě nároku na dávky?',
    ),
    'welfare trap universal basic income UBI work disincentives transfers poverty benefits dávky práce příjem chudoba sociální past',
    'transfer-work',
    tr(
      'A transfer that covers bus fare can make a job feasible. A benefit withdrawn in full when earnings cross a threshold can make a shift cost money. A program average cannot settle the incentive facing a particular household at that threshold.',
      'Dávka na jízdné může umožnit nástup do práce. Pokud ale při překročení hranice výdělku zmizí celá dávka, může domácnost na směně prodělat. Průměr programu neurčuje motivaci konkrétní domácnosti na této hranici.',
    ),
  ),
]
export type Claim = (typeof claims)[number]
export const claimById = new Map(claims.map((c) => [c.id, c]))
export function claimKeywords(c: Claim) {
  return [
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
      [claimKeywords(c), c.defense, claimCs[c.defense], c.question, claimCs[c.question]].join(' '),
    ),
  ]),
)
export function filterClaims(group: string, query: string) {
  const words = tokens(query)
  return claims.filter(
    (c) => (!group || c.group === group) && words.every((w) => search.get(c)!.includes(w)),
  )
}
