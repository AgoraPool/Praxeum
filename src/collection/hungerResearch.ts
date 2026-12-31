import type { Work } from './types.ts'

export const hungerResearch: Work[] = [
  {
    id: 'hunger-irish-kitchens',
    title: 'State of Ireland',
    author: 'Lord John Russell',
    year: '1847',
    kind: 'document',
    lang: 'en',
    publisher: 'Hansard · House of Commons, vol. 89',
    access: 'text',
    url: 'https://api.parliament.uk/historic-hansard/commons/1847/jan/25/state-of-ireland',
    notes: ['poverty', 'charity'],
    en:
      'Russell proposes feeding families without a compulsory work test so they can plant the next crop. The speech records his reasoning but cannot establish timely delivery.',
    cs:
      'Russell navrhuje, aby lidé mohli dostat jídlo bez povinné účasti na veřejných pracích a měli čas osít pole. Projev dokládá jeho úvahy, včasnost dodávek z něj nezjistíme.',
  },
  {
    id: 'hunger-gregory',
    title: 'Poor Relief (Ireland) Bill',
    author: 'House of Commons',
    year: '1847',
    kind: 'document',
    lang: 'en',
    publisher: 'Hansard · House of Commons, vol. 91',
    access: 'text',
    url: 'https://api.parliament.uk/historic-hansard/commons/1847/mar/29/poor-relief-ireland-bill',
    notes: ['poverty', 'ownership'],
    en:
      'Follow Gregory’s quarter-acre proposal through the objections from MPs. Holding an asset and having food for the coming week could be very different things.',
    cs:
      'Sledujte návrh na omezení pomoci podle výměry půdy a námitky poslanců. Mít majetek a mít co jíst příští týden mohly být dvě docela odlišné věci.',
  },
  {
    id: 'hunger-public-works',
    title:
      '“Insufficient for the Support of a Family” - Wages on the Public Works During the Great Irish Famine',
    author: 'Pat McGregor',
    year: '2004',
    kind: 'study',
    lang: 'en',
    publisher: 'The Economic and Social Review 35(2), 219–239',
    access: 'record',
    url: 'https://ideas.repec.org/a/eso/journl/v35y2004i2p219-239.html',
    notes: ['poverty', 'historical-comparison'],
    en:
      'McGregor estimates how quickly relief wages followed rising prices. A nominal wage increase may still leave a family with fewer meals than before.',
    cs:
      'McGregor odhaduje, jak rychle doháněly mzdy na veřejných pracích růst cen. I po nominálním zvýšení mzdy mohlo rodině zbýt na méně jídla než dřív.',
  },
  {
    id: 'hunger-migration',
    title: 'Migration as disaster relief: Lessons from the Great Irish Famine',
    author: 'Cormac Ó Gráda and Kevin H. O’Rourke',
    year: '1997',
    kind: 'study',
    lang: 'en',
    publisher: 'European Review of Economic History 1(1), 3–25',
    access: 'record',
    url: 'https://ideas.repec.org/a/cup/ereveh/v1y1997i01p3-25_00.html',
    notes: ['poverty', 'immigration'],
    en:
      'Comparing emigrants with deaths across counties reveals the limits of escape for the poorest. A county-level ratio leaves individual survival chances uncertain.',
    cs:
      'Srovnání počtu vystěhovalců a úmrtí napříč hrabstvími ukazuje omezené možnosti úniku pro nejchudší. Z poměru za celé hrabství neurčíme vyhlídky jednotlivce na přežití.',
  },
  {
    id: 'hunger-shipping',
    title: 'Food Exports from Ireland 1846-47',
    author: 'Christine Kinealy',
    year: '1997',
    kind: 'paper',
    lang: 'en',
    publisher: 'History Ireland 5(1) · historical essay',
    access: 'text',
    url: 'https://historyireland.com/food-exports-from-ireland-1846-47/',
    notes: ['poverty', 'tariffs'],
    en:
      'Read port records alongside the seasonal pattern of grain imports. Annual totals can conceal an acute shortage before the first large shipments arrive.',
    cs:
      'Čtěte přístavní záznamy spolu s údaji o dovozu obilí během roku. Roční součty mohou zakrýt tíživý nedostatek před příjezdem prvních velkých zásilek.',
  },
  {
    id: 'hunger-bengal-debate',
    title: 'India (Food Situation)',
    author: 'House of Commons',
    year: '1943',
    kind: 'document',
    lang: 'en',
    publisher: 'Hansard · House of Commons, vol. 393',
    access: 'text',
    url: 'https://api.parliament.uk/historic-hansard/commons/1943/nov/04/india-food-situation',
    notes: ['speculation', 'historical-comparison'],
    en:
      'MPs challenge ministers about grain prices, exports and boats removed for military reasons. The admissions and disputes point to shipping records worth checking.',
    cs:
      'Poslanci se ptají ministrů na ceny obilí, vývoz a čluny odvezené z vojenských důvodů. Přiznání i spory napovídají, co ověřovat v záznamech o přepravě.',
  },
  {
    id: 'hunger-bengal-sen',
    title:
      'Starvation and Exchange Entitlements: A General Approach and Its Application to the Great Bengal Famine',
    author: 'Amartya K. Sen',
    year: '1977',
    kind: 'study',
    lang: 'en',
    publisher: 'Cambridge Journal of Economics 1(1), 33–59',
    access: 'record',
    url: 'https://ideas.repec.org/a/oup/cambje/v1y1977i1p33-59.html',
    notes: ['speculation', 'poverty'],
    en:
      'Sen asks what different groups can command through exchange. A laborer losing purchasing power may go hungry while rice remains on sale.',
    cs:
      'Sen se ptá, co si různé skupiny mohou opatřit směnou. Nádeník, který ztratil kupní sílu, může hladovět, i když je rýže stále na prodej.',
  },
  {
    id: 'hunger-bengal-rice',
    title: 'The causes of famine: A refutation of Professor Sen’s theory',
    author: 'Peter Bowbrick',
    year: '1986',
    kind: 'study',
    lang: 'en',
    publisher: 'Food Policy 11(2), 105–124',
    access: 'pdf',
    url: 'https://www.bowbrick.org.uk/publications/Bowbrick%201986%20The%20Causes%20of%20Famine%20FP.pdf',
    notes: ['speculation', 'poverty'],
    en:
      'Bowbrick challenges crop comparisons that depend on uncertain stocks. A shortage of physical supplies and unequal access to them can occur together.',
    cs:
      'Bowbrick zpochybňuje srovnání sklizní závislá na nejistých údajích o zásobách. Fyzický nedostatek potravin a nerovný přístup k nim se mohou projevit současně.',
  },
  {
    id: 'hunger-bengal-soil',
    title: 'Drought and Famine in India, 1870–2016',
    author: 'Vimal Mishra et al.',
    year: '2019',
    kind: 'study',
    lang: 'en',
    publisher: 'Geophysical Research Letters 46(4), 2075–2083 · DOAJ',
    access: 'record',
    url: 'https://doaj.org/api/articles/8f2d9a984ed14519b6991363533b5f42',
    notes: ['speculation', 'historical-comparison'],
    en:
      'Station observations and soil moisture simulations distinguish 1943 from several drought-related famines. The abstract in this data record leaves flood damage and food access open.',
    cs:
      'Údaje z meteorologických stanic a simulace půdní vlhkosti odlišují rok 1943 od několika hladomorů spojených se suchem. Abstrakt v tomto datovém záznamu neřeší škody po záplavách ani přístup k jídlu.',
  },
  {
    id: 'hunger-keating-owen',
    title: 'Keating-Owen Child Labor Act (1916)',
    author: 'United States Congress',
    year: '1916',
    kind: 'document',
    lang: 'en',
    publisher: 'US National Archives · legislative transcript',
    access: 'text',
    url: 'https://www.archives.gov/milestone-documents/keating-owen-child-labor-act',
    notes: ['neglect', 'factory-wages'],
    en:
      'The statute ties restrictions on shipments to employment conditions at the producing facility. Its later invalidation matters when choosing which years to compare.',
    cs:
      'Zákon váže omezení přepravy zboží na pracovní podmínky ve výrobním závodě. Při výběru let ke srovnání záleží i na tom, kdy zákon pozbyl platnosti.',
  },
  {
    id: 'hunger-cotton-census',
    title: 'Child labour and industrialization: Evidence from factory records and the 1851 British census',
    author: 'Xuesheng You and Alexander Tertzakian',
    year: '2026',
    kind: 'study',
    lang: 'en',
    publisher: 'Economic History Review 79(1), 163–188',
    access: 'record',
    url: 'https://ideas.repec.org/a/bla/ehsrev/v79y2026i1p163-188.html',
    notes: ['neglect', 'factory-wages', 'school-choice'],
    en:
      'Matching children across factory records and the census uncovers missing employment. A better headcount still cannot show how many hours each child lost or gained.',
    cs:
      'Propojení záznamů z továren a ze sčítání odhaluje nezachycenou práci dětí. Ani přesnější počet pracujících neukáže změnu pracovní doby jednotlivých dětí.',
  },
  {
    id: 'hunger-canneries',
    title: 'The Decline of Child Labor in the U.S. Fruit and Vegetable Canning Industry: Law or Economics?',
    author: 'Martin Brown, Jens Christiansen and Peter Philips',
    year: '1992',
    kind: 'study',
    lang: 'en',
    publisher: 'Business History Review 66(4), 723–770',
    access: 'record',
    url: 'https://ideas.repec.org/a/cup/buhirw/v66y1992i04p723-770_06.html',
    notes: ['neglect', 'factory-wages', 'automation'],
    en:
      'Technological change shifted canneries toward adult workers. Laws also constrained plants where the incentive to replace children was weaker.',
    cs:
      'Technologické změny zvýšily v konzervárnách zájem o práci dospělých. Zákony omezily zaměstnávání dětí i tam, kde byl hospodářský důvod k jejich nahrazení slabší.',
  },
  {
    id: 'hunger-siblings',
    title: 'Child Labor and the Labor Supply of Other Household Members: Evidence from 1920 America',
    author: 'Marco Manacorda',
    year: '2006',
    kind: 'study',
    lang: 'en',
    publisher: 'American Economic Review 96(5), 1788–1801',
    access: 'record',
    url: 'https://ideas.repec.org/a/aea/aecrev/v96y2006i5p1788-1801.html',
    notes: ['neglect', 'school-choice'],
    en:
      'The author uses different legal working ages to examine siblings’ employment and schooling. A family may change which child works when one becomes eligible.',
    cs:
      'Autor využívá rozdíly v zákonných věkových hranicích ke zkoumání práce a školní docházky sourozenců. Jakmile jedno dítě smí nastoupit do zaměstnání, může se v rodině změnit, kdo pracuje.',
  },
  {
    id: 'hunger-engels',
    title: 'The Condition of the Working Class in England — The Great Towns',
    author: 'Friedrich Engels',
    year: '1845',
    kind: 'document',
    lang: 'en',
    publisher: 'Marxists Internet Archive · English translation',
    access: 'text',
    url: 'https://www.marxists.org/archive/marx/works/1845/condition-working-class/ch04.htm',
    notes: ['factory-wages', 'pollution'],
    en:
      'Engels describes the housing, smoke and drainage of Manchester’s Little Ireland. Read the eyewitness detail alongside evidence from populations beyond the district.',
    cs:
      'Engels líčí bydlení, kouř a odvodnění v manchesterské čtvrti Little Ireland. Dobové svědectví porovnejte s údaji o obyvatelích jiných míst.',
  },
  {
    id: 'hunger-feinstein',
    title:
      'Pessimism Perpetuated: Real Wages and the Standard of Living in Britain during and after the Industrial Revolution',
    author: 'Charles H. Feinstein',
    year: '1998',
    kind: 'study',
    lang: 'en',
    publisher: 'The Journal of Economic History 58(3), 625–658',
    access: 'record',
    url: 'https://doi.org/10.1017/S0022050700021100',
    notes: ['factory-wages', 'inequality'],
    en:
      'Feinstein adjusts the purchasing power of earnings for household burdens and urban costs. His average over seven decades can conceal different occupational paths.',
    cs:
      'Feinstein při odhadu kupní síly výdělků zohledňuje výdaje na vyživované osoby a náklady života ve městech. Průměr za sedm desetiletí může skrývat odlišný vývoj v jednotlivých profesích.',
  },
  {
    id: 'hunger-crafts',
    title: 'Slow real wage growth during the Industrial Revolution: productivity paradox or pro-rich growth?',
    author: 'Nicholas Crafts',
    year: '2022',
    kind: 'study',
    lang: 'en',
    publisher: 'Oxford Economic Papers 74(1), 1–13',
    access: 'record',
    url: 'https://ideas.repec.org/a/oup/oxecpp/v74y2022i1p1-13..html',
    notes: ['factory-wages', 'inequality', 'exploitation'],
    en:
      'Crafts compares wages in consumption goods and in units of output. Slow gains at the shops can coexist with a stable share of income going to labor.',
    cs:
      'Crafts srovnává mzdy vyjádřené ve spotřebním zboží a v jednotkách produkce. Kupní síla může růst pomalu i při stálém podílu práce na důchodu.',
  },
  {
    id: 'hunger-davenport',
    title: 'Urbanization and mortality in Britain, c. 1800–50',
    author: 'Romola J. Davenport',
    year: '2020',
    kind: 'study',
    lang: 'en',
    publisher: 'Economic History Review 73(2), 455–485',
    access: 'text',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7186836/',
    notes: ['factory-wages', 'pollution'],
    en:
      'Young children’s mortality rose across varied environments. Davenport considers the spread and severity of scarlet fever alongside urban industrial conditions.',
    cs:
      'Úmrtnost malých dětí vzrostla v různých prostředích. Davenportová zkoumá vedle poměrů v průmyslových městech také šíření a závažnost spály.',
  },
  {
    id: 'hunger-voth',
    title: 'Time and Work in Eighteenth-Century London',
    author: 'Hans-Joachim Voth',
    year: '1998',
    kind: 'study',
    lang: 'en',
    publisher: 'The Journal of Economic History 58(1), 29–58',
    access: 'record',
    url: 'https://ideas.repec.org/a/cup/jechis/v58y1998i01p29-58_01.html',
    notes: ['factory-wages', 'workers'],
    en:
      'Witness statements offer a way to reconstruct working time. The distinction between annual earnings and hourly pay matters when the working year changes.',
    cs:
      'Svědecké výpovědi nabízejí možnost rekonstruovat pracovní dobu. Při změnách délky pracovního roku záleží na rozdílu mezi ročním výdělkem a hodinovou odměnou.',
  },
  {
    id: 'hunger-marx-soil',
    title: 'Capital, Volume I — Machinery and Modern Industry',
    author: 'Karl Marx',
    year: '1867',
    kind: 'document',
    lang: 'en',
    publisher: 'Marxists Internet Archive · English translation',
    access: 'text',
    url: 'https://www.marxists.org/archive/marx/works/1867-c1/ch15.htm',
    notes: ['pollution', 'externalities'],
    en:
      'Marx discusses the cost to soil and workers of increasing agricultural output. This is a historical argument about depletion, leaving the modern emissions question to be tested separately.',
    cs:
      'Marx líčí, jakou cenu za růst zemědělské produkce platí půda a pracovníci. Historický argument o vyčerpávání zdrojů je třeba odlišit od dnešního zkoumání emisí.',
  },
  {
    id: 'hunger-emissions-drivers',
    title: 'Drivers of declining CO2 emissions in 18 developed economies',
    author: 'Corinne Le Quéré et al.',
    year: '2019',
    kind: 'study',
    lang: 'en',
    publisher: 'Nature Climate Change 9, 213–217',
    access: 'record',
    url: 'https://www.nature.com/articles/s41558-019-0419-7',
    notes: ['pollution', 'externalities', 'historical-comparison'],
    en:
      'Renewable energy and reduced energy use contributed to falling emissions in selected economies. Slower growth also mattered, and global emissions rose over the period.',
    cs:
      'K poklesu emisí ve vybraných zemích přispěly obnovitelné zdroje a nižší spotřeba energie. Roli hrál i pomalejší hospodářský růst. Celosvětově v tomto období emise rostly.',
  },
  {
    id: 'hunger-carbon-budgets',
    title:
      'Is green growth happening? An empirical analysis of achieved versus Paris-compliant CO2–GDP decoupling in high-income countries',
    author: 'Jefim Vogel and Jason Hickel',
    year: '2023',
    kind: 'study',
    lang: 'en',
    publisher: 'The Lancet Planetary Health 7(9), e759–e769',
    access: 'record',
    url: 'https://europepmc.org/article/MED/37673546',
    notes: ['pollution', 'externalities', 'historical-comparison'],
    en:
      'The authors compare observed emissions reductions with their allocation of a remaining global carbon budget. Holding historical rates constant tests adequacy but cannot predict future policy.',
    cs:
      'Autoři porovnávají pozorované snižování emisí s vlastním rozdělením zbývajícího světového uhlíkového rozpočtu. Prodloužením dosavadního vývoje lze zkoumat dostatečnost tempa. Budoucí politiku tak předpovědět nelze.',
  },
  {
    id: 'hunger-ipcc-mitigation',
    title: 'Climate Change 2022: Mitigation of Climate Change — Summary for Policymakers',
    author: 'Intergovernmental Panel on Climate Change',
    year: '2022',
    kind: 'document',
    lang: 'en',
    publisher: 'IPCC Sixth Assessment Report · Working Group III',
    access: 'text',
    url: 'https://www.ipcc.ch/report/ar6/wg3/chapter/summary-for-policymakers/',
    notes: ['pollution', 'externalities'],
    en:
      'Paragraph B.3.5 distinguishes production and consumption accounting. Sustained falls in several countries have only partly offset increases elsewhere.',
    cs:
      'Odstavec B.3.5 rozlišuje výpočet emisí podle výroby a podle spotřeby. Trvalý pokles v několika zemích vyrovnal jen část nárůstu jinde.',
  },
  {
    id: 'hunger-paris-agreement',
    title: 'Paris Agreement',
    author: 'Parties to the Paris Agreement',
    year: '2015',
    kind: 'document',
    lang: 'en',
    publisher: 'Official Journal of the European Union L 282, 4–18',
    access: 'text',
    url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A22016A1019%2801%29',
    notes: ['pollution', 'externalities'],
    en:
      'Articles 2 and 4 set out climate goals and nationally determined contributions. Compare the treaty text with the numerical allocation assumptions made in empirical research.',
    cs:
      'Články 2 a 4 vymezují klimatické cíle a vnitrostátně stanovené příspěvky. Porovnejte znění dohody s číselnými předpoklady o rozdělení rozpočtu v empirických studiích.',
    alternate: {"title": "Pařížská dohoda", "publisher": "Úřední věstník Evropské unie L 282, 4–18", "url": "https://eur-lex.europa.eu/legal-content/CS/TXT/?uri=CELEX%3A22016A1019%2801%29", "access": "text"},
  },
]
