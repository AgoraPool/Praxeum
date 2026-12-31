import { caseNotesCs } from './caseNotesCs.ts'
import { builtinNotes, evidence, critiques } from '../brain/data.ts'
import { bookRows } from '../brain/bookData.ts'
import { questions } from './questions.ts'
import { answers } from './answers.ts'

export const brainCs: Record<string, string> = {
  'Does a wider income gap imply greater poverty?':
    'Znamenají větší příjmové rozdíly větší chudobu?',
  'Can discrimination persist among competing landlords?':
    'Může diskriminace přetrvat i v konkurenci pronajímatelů?',
  'What counts as consent to a neighborhood rule?': 'Co se počítá jako souhlas s pravidly čtvrti?',
  // Questions, navigation and reading
  'All questions': 'Všechny otázky',
  'From the library': 'Z knihovny',
  'Save to reading list': 'Uložit ke čtení',
  'Saved to reading list': 'Uloženo ke čtení',
  'Remove from saved': 'Odebrat z uložených',
  'Removed from saved': 'Odebráno z uložených',
  'Saved to reading list for this session': 'Uloženo ke čtení do zavření stránky',
  'Removed from saved for this session': 'Dočasně odebráno z uložených',
  Economics: 'Ekonomie',
  Ethics: 'Etika',
  Law: 'Právo',
  Philosophy: 'Filozofie',
  'Private justice': 'Soukromé soudnictví',
  'Austrian economics': 'Rakouská škola ekonomie',
  'Rights & duties': 'Práva a povinnosti',
  'Markets & welfare': 'Trhy a blahobyt',
  'No matching tag.': 'Žádný odpovídající štítek.',
  'Related tags': 'Související štítky',
  'Question unavailable': 'Otázka není dostupná',
  'The linked article may have been withdrawn or may still be loading. If the question arrives from Nostr, it will appear here.':
    'Odkazovaný článek mohl autor stáhnout nebo se článek ještě načítá. Jakmile otázka dorazí ze sítě Nostr, objeví se zde.',
  'Library article': 'Článek z knihovny',
  'Library article · Read article': 'Článek z knihovny · Přečíst článek',
  'Read article': 'Přečíst článek',
  Objection: 'Námitka',
  'The reply': 'Odpověď',
  'Where it stops': 'Meze argumentu',
  'Run the simulator': 'Spustit simulátor',
  'Run simulator': 'Spustit simulátor',
  'View Lean proof': 'Zobrazit důkaz v Leanu',
  'Map connections': 'Zobrazit vazby na mapě',
  'Still disagree?': 'Stále nesouhlasíte?',
  'Go deeper': 'Další četba',
  Backlinks: 'Zpětné odkazy',
  'No incoming links yet.': 'Zatím sem nevedou žádné odkazy.',
  'Select any connected question to trace its links. Open the center note to examine the objection and reply.':
    'Vyberte některou ze sousedních otázek a prozkoumejte její vazby. Uprostřed otevřete otázku a přečtěte si námitku i odpověď.',
  'Open note': 'Otevřít otázku',
  'Leads to': 'Navazující otázky',
  'Copy link': 'Kopírovat odkaz',
  'Copy this link': 'Zkopírujte tento odkaz',
  'Link copied': 'Odkaz zkopírován',
  Copied: 'Zkopírováno',
  Simulator: 'Simulátor',

  // Critiques and interactive examples
  Common: 'Časté',
  critiques: 'námitky',
  Critiques: 'Námitky',
  'Choose a question for a short answer. Open the argument to examine its assumptions, strongest objection and sources.':
    'Vyberte otázku a přečtěte si krátkou odpověď. V rozboru argumentu najdete jeho předpoklady, nejsilnější námitku a zdroje.',
  'Filter by subject': 'Filtrovat podle tématu',
  'All subjects': 'Všechna témata',
  'Search critiques': 'Hledat v námitkách',
  'Search critiques…': 'Hledat v námitkách…',
  'Type of dispute': 'Povaha sporu',
  'All disputes': 'Všechny spory',
  Logical: 'Logický',
  Institutional: 'Institucionální',
  Empirical: 'Empirický',
  Ethical: 'Etický',
  'Does the conclusion follow from the premises?': 'Plyne závěr z předpokladů?',
  'Who can enforce the rule, and at what cost?': 'Kdo může pravidlo vymáhat a s jakými náklady?',
  'What does the evidence tell us?': 'Co vyplývá z dostupných podkladů?',
  'Which rights and duties should we recognize?': 'Jaká práva a povinnosti bychom měli uznávat?',
  'Examine the argument': 'Prozkoumat argument',
  'Full reading': 'Celý text',
  'No questions match these filters.': 'Vybraným filtrům neodpovídá žádná otázka.',
  'Show all critiques': 'Zobrazit všechny námitky',
  'How we use sources': 'Jak pracujeme se zdroji',
  'We paraphrase public debates and questions raised by Urza and Rothbard. Forum posts identify objections. The linked readings distinguish those objections from evidence, moral premises and model results.':
    'Vlastními slovy shrnujeme veřejné debaty a otázky, které vznesli Urza a Rothbard. V diskusních fórech hledáme námitky. V odkazovaných textech je rozlišujeme od doložených poznatků, morálních předpokladů a výsledků modelů.',
  'Book references use the printed pages of Urza’s 2018 Czech edition and named entries in':
    'Odkazy na knihy uvádějí čísla stran tištěného českého vydání Urzovy knihy z roku 2018 a názvy hesel ve sborníku',
  ', compiled by Edward W. Fuller and edited by David Gordon. The EPUB carries a 2018 copyright. The Mises Institute lists it online in 2019.':
    ', který sestavil Edward W. Fuller a redigoval David Gordon. V souboru EPUB je uveden copyright 2018. Mises Institute uvádí u online vydání rok 2019.',
  'Browse the bibliography': 'Procházet bibliografii',
  'Check the sources': 'Ověřit zdroje',
  'Test the argument': 'Jak argument ověřit',
  'Worked example': 'Řešený příklad',
  'Inspect the Lean calculation': 'Prozkoumat výpočet v Leanu',
  'Why the rankings alone cannot decide': 'Proč samotné pořadí nestačí k rozhodnutí',
  'Read the full analysis': 'Přečíst celý rozbor',
  'What if more households cannot pay?': 'Co když si službu nebude moci dovolit více domácností?',
  '900 subscribers pay $100 each. That covers $90,000 for standby crews. A donor adds $20,000. Each unpaid call costs another $1,000. Other calls pay their own running costs.':
    'Každý z 900 předplatitelů platí 100 dolarů. Těchto 90 000 dolarů pokryje pohotovost hasičů. Dárce přidá 20 000 dolarů. Každý neuhrazený výjezd stojí dalších 1 000 dolarů. U ostatních výjezdů se provozní náklady uhradí z plateb za výjezd.',
  'Unpaid calls this year': 'Neuhrazené výjezdy letos',
  Costs: 'Náklady',
  'Available funds': 'Dostupné prostředky',
  'The crew has funds left for more calls.': 'Hasičům zbývají peníze na další výjezdy.',
  'The last call uses up the reserve.': 'Poslední výjezd vyčerpá rezervu.',
  'The promise to dispatch has a funding gap.': 'Na všechny slíbené výjezdy peníze nestačí.',
  'Can the sum change its verdict?': 'Může se výsledek součtu obrátit?',
  'Anna rates A at 2 and B at 0. Ben rates A at 0 and B at 1. Multiply both of Ben’s numbers by the same positive factor. Nobody changes their preference.':
    'Anna dává možnosti A 2 body a možnosti B 0 bodů. Ben dává možnosti A 0 bodů a možnosti B 1 bod. Vynásobte obě Benova hodnocení stejným kladným číslem. U nikoho se nezmění pořadí preferencí.',
  'Scale for Ben’s ratings': 'Násobek Benových hodnocení',
  'Sum for A': 'Součet pro A',
  'Sum for B': 'Součet pro B',
  'Adding the ratings now favors B. Only Ben’s unit has changed.':
    'Po sečtení bodů teď vítězí B. Změnilo se jen měřítko Benova hodnocení.',
  'Adding the ratings gives a tie. Both people still have a strict preference.':
    'Součty se rovnají. Oba přitom stále jednoznačně upřednostňují jednu možnost.',
  'Adding the ratings favors A.': 'Po sečtení bodů vítězí A.',
  'How long before rivals return?': 'Za jak dlouho se vrátí konkurence?',
  'A ferry line sacrifices $120 in profit to run a rival out. It earns an extra $30 a quarter until another boat arrives. Assume no interest or gains on other routes.':
    'Provozovatel přívozu oželí 120 dolarů zisku, aby vytlačil konkurenta. Než připluje další loď, vydělá každé čtvrtletí o 30 dolarů víc. Úroky i zisky na jiných trasách považujeme za nulové.',
  'Quarters without a rival': 'Čtvrtletí bez konkurence',
  'Extra profit': 'Dodatečný zisk',
  'Initial sacrifice': 'Počáteční ztráta',
  'The price war leaves a loss.': 'Cenová válka skončí ztrátou.',
  'The firm just recovers its loss.': 'Firma právě pokryje svou ztrátu.',
  'The price war pays in this example.': 'V tomto příkladu se cenová válka vyplatí.',
  'Would you cut the price?': 'Snížili byste cenu?',
  'Keep earning $6 each round or take $10 today and earn $2 each round after rivals retaliate. Compare discounted averages with immediate detection and permanent retaliation.':
    'Můžete vydělávat 6 dolarů v každém kole, nebo získat dnes 10 dolarů a po odvetě konkurence 2 dolary za kolo. Porovnejte diskontované průměry za předpokladu, že konkurenti odhalí porušení dohody okamžitě a odvetu už nikdy neodvolají.',
  'Weight on next round': 'Váha příštího kola',
  'Keep agreement': 'Dodržet dohodu',
  'Undercut once': 'Jednou snížit cenu',
  'Undercutting pays more.': 'Snížit cenu se vyplatí víc.',
  'Both choices pay the same.': 'Obě možnosti vynesou stejně.',
  'Keeping the agreement pays more.': 'Dodržet dohodu se vyplatí víc.',
  'What replaces the missing $100?': 'Co nahradí chybějících 100 dolarů?',
  'A town withdraws $100 in relief. Count only new cash after subtracting gifts diverted from other recipients. Existing donations stay in both budgets.':
    'Město zruší podporu ve výši 100 dolarů. Započítejte jen nové peníze po odečtení darů přesunutých od jiných příjemců. Původní dary zůstávají v obou rozpočtech.',
  'Additional gifts': 'Dodatečné dary',
  'New gifts': 'Nové dary',
  'Relief withdrawn': 'Zrušená podpora',
  'The cash budget shrinks.': 'Na pomoc zbývá méně peněz.',
  'The fund replaces the full amount.': 'Fond nahradí celou částku.',
  'The cash budget grows.': 'Na pomoc je více peněz.',
  'Will the premiums cover expected claims?': 'Pokryje pojistné očekávaná pojistná plnění?',
  'All 100 members expecting $900 in claims stay. Up to 100 members expecting $100 each renew. Everyone pays $600 a year. Ignore overhead and reserves.':
    'Všech 100 členů, z nichž každý očekává plnění 900 dolarů, zůstává. Z dalších 100 členů, kteří očekávají po 100 dolarech, může pojištění obnovit libovolný počet. Každý platí 600 dolarů ročně. Režii a rezervy zanedbejte.',
  'Lower-risk members renewing': 'Počet méně rizikových členů, kteří obnoví pojištění',
  'Annual premiums': 'Roční pojistné',
  'Expected claims': 'Očekávaná plnění',
  'Expected claims exceed revenue.': 'Očekávaná plnění převyšují příjmy.',
  'The pool just breaks even in expectation.': 'Očekávaná plnění se právě rovnají příjmům.',
  'Revenue exceeds expected claims.': 'Příjmy převyšují očekávaná plnění.',

  // Books, argument studies and evidence
  'The book index': 'Rejstřík knih',
  'The book': 'Rejstřík',
  index: 'knih',
  'Browse both books': 'Procházet obě knihy',
  'Full book index': 'Celý rejstřík knih',
  'Open the book index': 'Otevřít rejstřík knih',
  'Both books': 'Obě knihy',
  'Urza’s FAQ': 'Časté otázky u Urzy',
  'New topic': 'Nové téma',
  'Previously partial': 'Dříve jen částečně',
  'Already covered': 'Již zpracováno',
  'Copy section link': 'Kopírovat odkaz na oddíl',
  'The argument': 'Argument',
  'Critical reading': 'Kritický rozbor',
  'In depth': 'Podrobněji',
  'Page references follow the editions cited in the anthology. A repeated page can refer to different passages.':
    'Čísla stran odpovídají vydáním citovaným v antologii. Odkazy na stejnou stranu mohou mířit na různé pasáže.',
  'Follow a passage from Urza or Rothbard to its argument, the strongest objection and the evidence behind the reply.':
    'Vyberte pasáž z Urzy nebo Rothbarda a prozkoumejte argument, nejsilnější námitku a podklady pro odpověď.',
  'Browse by book': 'Procházet podle knihy',
  'How we assessed coverage': 'Jak jsme hodnotili rozsah zpracování',
  'Compared with version 6 of the Brain, 140 sections introduced new topics, 137 had partial answers and 65 already had substantial answers. The labels describe earlier coverage. Evidence quality is a separate question.':
    'Oproti šesté verzi sekce Brain přineslo 140 oddílů nová témata. U 137 oddílů už existovala částečná odpověď a u 65 podrobná. Tato označení popisují dřívější rozsah zpracování. Kvalitu podkladů je třeba posoudit zvlášť.',
  'We use the printed pages of Urza’s 2018 Czech edition, including the 23 questions in his FAQ. We index all 282 alphabetical entries in':
    'Vycházíme ze stran tištěného českého vydání Urzovy knihy z roku 2018 včetně 23 častých otázek. Rejstřík zahrnuje všech 282 abecedně řazených hesel z knihy',
  ', David Gordon’s preface and Edward W. Fuller’s introduction. The anthology’s copyright is 2018. The Mises Institute lists it online in 2019.':
    ', předmluvu Davida Gordona a úvod Edwarda W. Fullera. Antologie má copyright z roku 2018. Mises Institute uvádí u online vydání rok 2019.',
  'argument studies': 'rozbory argumentů',
  'revisit every partial and new topic in depth. Each unit gets a brief paraphrase and our critical reading. Repeated arguments share a question. Individual quotations, endnotes and acknowledgments are outside this count.':
    'podrobně probírají každé nové i dříve jen částečně zpracované téma. U každého oddílu najdete krátké shrnutí a náš kritický rozbor. Opakované argumenty odkazují na společnou otázku. Jednotlivé citace, závěrečné poznámky a poděkování nezapočítáváme.',
  'Find a section': 'Najít oddíl',
  'Search sections…': 'Hledat v oddílech…',
  'Search book entries': 'Hledat v rejstříku knih',
  'Previous coverage': 'Dřívější zpracování',
  'All coverage': 'Bez ohledu na zpracování',
  Sections: 'Oddíly',
  'Book section': 'Oddíl knihy',
  'No matching sections': 'Žádné odpovídající oddíly',
  'Try a shorter phrase or search both books.': 'Zkuste kratší výraz nebo prohledejte obě knihy.',
  'Clear filters': 'Zrušit filtry',
  studies: 'argumentů',
  'Start with a claim from either book. Examine the strongest challenge, check the evidence and see which conclusions follow.':
    'Vyberte tvrzení z jedné z knih. Prozkoumejte nejsilnější námitku, ověřte podklady a posuďte, které závěry z nich plynou.',
  'Select a subject': 'Vybrat téma',
  'With a Lean proof': 'S důkazem v Leanu',
  'Scope and sources': 'Rozsah a zdroje',
  'These studies expand the 137 partial and 140 previously missing sections in the original book audit. Each presents an editorial argument, an objection and a way to test or qualify the reply.':
    'Tyto rozbory doplňují 137 dříve jen částečně zpracovaných a 140 chybějících oddílů původního přehledu knih. U každého uvádíme vlastní formulaci argumentu, námitku a způsob, jak odpověď ověřit nebo zpřesnit.',
  'Source notes distinguish journal articles, theory, historical cases, surveys and primary documents. Some summarize published abstracts. A Lean proof checks a stated model. Its premises and the ethical conclusions still require argument.':
    'U zdrojů rozlišujeme odborné články, teoretické práce, historické případy, průzkumy a původní dokumenty. Některé poznámky shrnují zveřejněné abstrakty. Lean ověřuje konkrétní model. Jeho předpoklady i etické závěry je třeba zdůvodnit zvlášť.',
  'Search by topic, author or study…': 'Hledat podle tématu, autora nebo studie…',
  'Search studies': 'Hledat v rozborech',
  'Source book': 'Výchozí kniha',
  'The strongest objection': 'Nejsilnější námitka',
  'How to test it': 'Jak to ověřit',
  'Inspect the Lean proof': 'Prozkoumat důkaz v Leanu',
  'Lean verifies the stated model. The example illustrates how to apply it.':
    'Lean ověřuje uvedený model. Příklad ukazuje, jak jej použít.',
  'Sources and limits': 'Zdroje a omezení',
  'In the Brain': 'Otázky v sekci Brain',
  'Related studies': 'Související rozbory',
  'Evidence archive': 'Archiv pramenů a studií',
  'More reading': 'Další četba',
  'Full bibliography': 'Úplná bibliografie',
  'Essay library': 'Knihovna esejů',
  'Trace an argument to the original source and see what the evidence can establish.':
    'Dohledejte původní zdroj argumentu a posuďte, co z něj lze vyvodit.',
  'Search by topic, author, or year': 'Hledat podle tématu, autora či roku',
  'Search the archive': 'Hledat v archivu',
  'Clear search': 'Vymazat hledání',
  'Historical case notes': 'Poznámky k historickým případům',
  'Historical cases': 'Historické případy',
  Iceland: 'Island',
  'Record type': 'Druh záznamu',
  All: 'Vše',
  'Historical documents': 'Historické dokumenty',
  'Historical document': 'Historický dokument',
  'Historical studies': 'Historické studie',
  'Historical study': 'Historická studie',
  Papers: 'Odborné články',
  Statistics: 'Statistiky',
  Source: 'Zdroj',
  'No records match these filters.': 'Vybraným filtrům neodpovídá žádný záznam.',
  'Reset filters': 'Obnovit výchozí filtry',
  'Download data (.csv)': 'Stáhnout data (.csv)',
  'What the source tells us': 'Co ze zdroje vyplývá',
  'Limits of the evidence': 'Co podklady nedokládají',
  'Where to look': 'Kde hledat',
  'Open source': 'Otevřít zdroj',
  'Related arguments': 'Související argumenty',
  'Related questions': 'Související otázky',
  'Guided debate': 'Řízená debata',
  'Review debate': 'Znovu projít debatu',
  'Pick a case and decide what follows. Compare the reasoning behind each answer, then check it against the sources. Your choices stay in this browser.':
    'Vyberte případ a rozhodněte, co z něj vyplývá. Porovnejte zdůvodnění jednotlivých odpovědí a ověřte je ve zdrojích. Vaše volby zůstanou v tomto prohlížeči.',
  'Read the objection': 'Přečíst námitku',
  'Lean proof': 'Důkaz v Leanu',
  'Further reading': 'Další četba',
  Cases: 'Případy',
  Takeaways: 'Shrnutí',
  'Cases explored': 'Probrané případy',
  'What remains open?': 'Co zůstává otevřené?',
  'Review your choices': 'Projděte si své odpovědi',
  'Start over': 'Začít znovu',
  'More debates': 'Další debaty',
  'Compare answers': 'Porovnat odpovědi',
  'Check the argument': 'Ověřit argument',
  Previous: 'Předchozí',
  'All debates': 'Všechny debaty',
  'Clear your answers for this debate and start again?':
    'Smazat vaše odpovědi v této debatě a začít znovu?',
  'Leave for later': 'Nechat na později',
  'Skip for now': 'Zatím přeskočit',
  'Finish earlier cases': 'Dokončit předchozí případy',
  'Next case': 'Další případ',
  'What follows': 'Co z toho plyne',
  'Where the reasoning slips': 'Kde je chyba v úvaze',

  // Questions as voiced in common critiques
  'If I fire the people with the guns, who makes them leave?':
    'Když ozbrojence propustím, kdo je přiměje odejít?',
  'If every insurer has to join one network, haven’t we just reinvented government?':
    'Když se všechny pojišťovny musí přidat k jedné síti, nevynalezli jsme jen znovu stát?',
  'We each get two vetoes, but their lawyers know every judge. How is that fair?':
    'Každý smíme odmítnout dva soudce, ale jejich právníci všechny soudce znají. V čem je to spravedlivé?',
  'I’m broke and uninsured. Who takes my case if winning pays nothing?':
    'Nemám peníze ani pojištění. Kdo mě zastoupí, když ani výhra ve sporu nic nevynese?',
  'If no data could prove Mises wrong, why call this science?':
    'Když žádná data nemohou Misese vyvrátit, proč tomu říkat věda?',
  'People fall for the same tricks every day. How can Austrians call that rational?':
    'Lidé každý den naletí na stejné triky. Jak to mohou ekonomové rakouské školy považovat za racionální?',
  'If builders guessed wrong, why should the café across town have to fire anyone?':
    'Když se spletli stavbaři, proč by měla propouštět i kavárna na druhém konci města?',
  'If I know rates can go back up, why would professional lenders forget?':
    'Když i já vím, že sazby mohou zase růst, proč by na to zapomínali profesionální věřitelé?',
  'I never agreed to your fence. How did walking to the sea become aggression?':
    'S vaším plotem jsem nikdy nesouhlasil. Jak se z cesty k moři stala agrese?',
  'Work or starve sounds like a threat. Where’s the voluntary part?':
    'Pracuj, nebo hladov. To zní jako výhrůžka. Co je na tom dobrovolného?',
  'Does Rothbard really let a parent leave a baby to starve?':
    'Opravdu Rothbard připouští, aby rodič nechal dítě zemřít hlady?',
  'The baby is in danger behind a locked gate. Am I the aggressor if I go in?':
    'Za zamčenou bránou je miminko v nebezpečí. Budu agresorem, když vstoupím?',
  'Can’t a giant just sell at a loss until everyone else goes broke?':
    'Nemůže velká firma jednoduše prodávat pod náklady, dokud všichni ostatní nezkrachují?',
  'Why cheat on a cartel if we can keep getting rich together?':
    'Proč porušovat kartelovou dohodu, když můžeme dál bohatnout společně?',
  'Who feeds the poor if charity runs out?':
    'Kdo nasytí chudé, až dobročinným spolkům dojdou peníze?',
  'What happens if I’m already sick and no insurer will take me?':
    'Co když už jsem nemocný a žádná pojišťovna mě nechce pojistit?',
  'Why would I take a stranger’s coin if nobody makes the next shop accept it?':
    'Proč bych od cizího člověka bral minci, když ji v dalším obchodě nemusí přijmout?',
  'If gold keeps money honest, how did banks panic under gold?':
    'Když zlato zaručuje poctivé peníze, proč docházelo k bankovním panikám i za zlatého standardu?',
  'Do I have to be a currency trader just to buy lunch?':
    'To musím umět obchodovat s měnami, jen abych si koupil oběd?',
  'How can my money be available on demand if the bank has lent it out?':
    'Jak mi může banka vydat peníze na požádání, když je někomu půjčila?',
  'If my bank fails when people ask for their money, was it ever solvent?':
    'Když moje banka zkrachuje, jakmile lidé požádají o své peníze, byla vůbec někdy solventní?',
  'Why would I check what my bank does if someone else covers my loss?':
    'Proč bych hlídal, co moje banka dělá, když mi ztrátu uhradí někdo jiný?',
  'Without a central bank, what stops every bank printing endless notes?':
    'Co by bez centrální banky bránilo každé bance tisknout bankovky bez omezení?',
  'The central bank expanded its balance sheet. Why didn’t my grocery bill double?':
    'Centrální banka zvětšila svou bilanci. Proč teď za potraviny neplatím dvojnásobek?',
  'Is inflation just a way to make bankers rich at my expense?':
    'Je inflace jen způsob, jak na můj účet obohatit bankéře?',
  'Why should I fear cheaper groceries?': 'Proč bych se měl bát levnějších potravin?',
  'A trader bought up grain and sold it for more. How is that helping anyone?':
    'Obchodník skoupil obilí a prodal je dráž. Komu tím pomohl?',
  'Why should money earn anything just because a year passes?':
    'Proč by měly peníze něco vynášet jen proto, že uplynul rok?',
  'If citizens own the bonds, who actually loses when the government borrows?':
    'Když dluhopisy vlastní občané, kdo vlastně doplácí na to, že si stát půjčuje?',
  'Why leave a crew idle when the town has a bridge to fix?':
    'Proč nechat dělníky bez práce, když město potřebuje opravit most?',
  'My pay rose and everyone kept their jobs. Where are the layoffs?':
    'Přidali mi a všichni si udrželi práci. Kde je to propouštění?',
  'If another worker would earn the shop money, why leave a vacancy?':
    'Když by další zaměstnanec obchodu vydělal peníze, proč nechat místo volné?',
  'Why call our union a cartel when the company bargains as one team?':
    'Proč našim odborům říkat kartel, když firma také vyjednává jako jeden celek?',
  'Why should I open our market if the other country keeps theirs closed?':
    'Proč otevírat náš trh, když si druhá země nechává svůj uzavřený?',
  'How can a new factory catch up if established exporters beat it on price?':
    'Jak může nová továrna dohnat zavedené vývozce, když ji porazí cenou?',
  'Why count my cheaper shirt but ignore the job I lost making shirts?':
    'Proč počítáte mou úsporu za levnější košili, ale přehlížíte, že jsem přišel o práci při šití košil?',
  'If a transfer can feed a family today, why oppose sending it?':
    'Pokud může příspěvek nasytit rodinu ještě dnes, proč ho neposlat?',
  'If the mills were such a blessing, why did families work so long for so little?':
    'Když byly továrny takovým požehnáním, proč v nich celé rodiny pracovaly tak dlouho za tak málo?',
  'If a robot does my job, who will pay me to buy what it makes?':
    'Když mou práci převezme robot, kdo mi dá peníze, abych si mohl koupit to, co vyrobí?',
  'What good is a price signal if we discover the damage too late?':
    'K čemu je nám cenový signál, když škodu odhalíme příliš pozdě?',
  'Why should I skip a shower while my rich neighbor fills a pool?':
    'Proč si mám odepřít sprchu, když si bohatý soused napouští bazén?',
  'If welfare really traps people, why do cash grants sometimes help them find work?':
    'Pokud sociální dávky lidi opravdu drží v pasti, proč jim peněžitá pomoc někdy usnadní hledání práce?',
  'If my contributions pay today’s retirees, who saved the money for my pension?':
    'Když se z mých odvodů platí dnešní důchodci, kdo naspořil na můj důchod?',
  'Why punish me for taking time to find a job that fits?':
    'Proč mě trestat za to, že si chci dát čas na hledání práce, která mi sedne?',
  'If my landlord owns the hall, can she pull the plug on my meeting?':
    'Když pronajímatelce patří sál, může mi uprostřed schůze vypnout proud?',
  'If the mall replaced our main street, where can I collect signatures?':
    'Když naši hlavní ulici nahradilo obchodní centrum, kde mohu sbírat podpisy?',
  'I rented an apartment abroad. Who can stop me getting there?':
    'Pronajal jsem si byt v cizině. Kdo mi může zabránit se tam dostat?',
  'If prejudice costs money, why do equally qualified applicants get different treatment?':
    'Když předsudky stojí peníze, proč se stejně kvalifikovanými uchazeči zacházejí různě?',
  'If I recover my stolen $200, can I demand another $200 as punishment?':
    'Když dostanu zpět ukradených 200 dolarů, smím jako trest žádat dalších 200?',
  'I paid the repair bill willingly. What if the mechanic never installed the part?':
    'Účet za opravu jsem zaplatil dobrovolně. Co když mechanik díl vůbec nenamontoval?',
  'If prohibition causes so much harm, why stop at decriminalizing possession?':
    'Když zákaz působí tolik škody, proč skončit u zrušení trestnosti držení drog?',
  'If a restriction saves lives, can I still insist on owning a gun?':
    'Pokud omezení zachraňuje životy, smím přesto trvat na právu vlastnit zbraň?',
  'If I shelter behind other people’s courage, why shouldn’t I be made to take a turn?':
    'Když mě chrání odvaha ostatních, proč by mě nemohli přinutit, abych je vystřídal?',
  'What if the only way to save my town puts the next village at risk?':
    'Co když se naše město dá zachránit jedině za cenu ohrožení sousední vesnice?',
  'Our town voted to leave. Can my neighborhood vote to stay?':
    'Naše město odhlasovalo odtržení. Může si naše čtvrť odhlasovat, že zůstane?',
  'People need freedom to plan. How does that prove the first person at a spring owns all the water?':
    'Lidé potřebují svobodu, aby mohli plánovat. Jak to dokazuje, že první příchozí k prameni vlastní všechnu vodu?',
  'Why should a wolf have to respect my rights before I owe it anything?':
    'Proč by měl vlk nejdřív respektovat má práva, než vůči němu budu mít nějaké povinnosti?',
  'If I own myself, why can’t I sell myself to save my farm?':
    'Když patřím sám sobě, proč se nemohu prodat, abych zachránil svůj statek?',
  'If everyone prefers one outcome, how could liberty require the other?':
    'Pokud všichni dávají přednost jednomu výsledku, jak může svoboda vyžadovat ten druhý?',
  'A fire brigade will watch a house burn over a missed bill.':
    'Kvůli jednomu nezaplacenému účtu budou hasiči přihlížet, jak hoří dům.',
  'The lowest bidder will skimp on the quality I can’t inspect.':
    'Nejlevnější dodavatel ušetří na kvalitě tam, kde ji nedokážu zkontrolovat.',
  'Without a profit test, public oversight must be useless.':
    'Když úřad nemůžeme hodnotit podle zisku, veřejná kontrola musí být k ničemu.',
  'Privatization just hands a monopoly to political insiders.':
    'Privatizací jen předáme monopol lidem s politickými známostmi.',
  'Children at fee-paying schools score higher. Why argue about vouchers?':
    'Děti ze škol, kde se platí školné, mají lepší výsledky. Proč se přít o školní poukázky?',
  'Removing compulsory schooling leaves a child at the mercy of adults.':
    'Zrušení povinné školní docházky vydá dítě napospas dospělým.',
  'A common curriculum teaches citizens to approve of whoever writes it.':
    'Jednotné osnovy učí občany schvalovat počínání těch, kdo je sestavují.',
  'A masterpiece can disappear because nobody can charge its future admirers.':
    'Mistrovské dílo může zaniknout, protože od budoucích obdivovatelů dnes nikdo nevybere peníze.',
  'A firm cannot collect royalties on every later use of a discovery.':
    'Firma nemůže vybírat licenční poplatky za každé další využití svého objevu.',
  'A forest that matures in eighty years will never interest today’s investors.':
    'Les, který doroste za osmdesát let, dnešní investory nikdy nezaujme.',
  'If anarchy worked, someone would already have tried it.':
    'Kdyby anarchie fungovala, už by ji někdo vyzkoušel.',
  'The first group with weapons would inherit the tax office.':
    'Výběru daní by se ujala první ozbrojená skupina.',
  'Rational voters stay ignorant, so democracy cannot correct mistakes.':
    'Racionální voliči zůstávají neinformovaní, takže demokracie nemůže napravovat chyby.',
  'Taxing a corporation only costs its shareholders.':
    'Daň z příjmů firem platí jen jejich akcionáři.',
  'There is no frequency for a one-off election, so a forecast of 70% is meaningless.':
    'Tyto volby se konají jen jednou. Když nelze změřit četnost výsledku, co má znamenat předpověď 70 %?',
  'A dollar means more to someone poor, so a transfer necessarily raises welfare.':
    'Dolar má pro chudého člověka větší význam, takže přerozdělení musí zvýšit blahobyt.',
  'Human choices change. A mathematical model can never teach us economics.':
    'Lidská rozhodnutí se mění. Matematický model nás o ekonomii nikdy nic nenaučí.',

  // Tests and follow-up questions
  'Compare two feasible responses offering equal protection. If one exposes fewer bystanders, what could justify choosing the other?':
    'Porovnejte dva proveditelné zásahy, které poskytují stejnou ochranu. Pokud jeden z nich ohrozí méně nezúčastněných lidí, čím by se dala ospravedlnit volba druhého?',
  'Can the town force me to take part?':
    'Může mě město přinutit, abych se zapojil do obrany?',
  'Can an outside force impose a new border to stop violence?':
    'Smí někdo zvenčí vnutit lidem novou hranici, aby zastavil násilí?',
  'What if carrying a weapon protects me but endangers others?':
    'Co když mě nošení zbraně chrání, ale ostatní ohrožuje?',
  'Ask whether the new majority will let its losing district withdraw under the precise conditions it demanded from the old government.':
    'Dovolí nová většina přehlasovanému obvodu, aby se odtrhl za přesně stejných podmínek, jaké sama požadovala od původní vlády?',
  'Can the breakaway district bar my invited visitors?':
    'Může odtržený obvod zakázat vstup lidem, které pozvu na návštěvu?',
  'Must I serve in an army I voted to leave?':
    'Musím sloužit v armádě, i když jsem hlasoval pro vystoupení z ní?',
  'Compare exposure to dissent, ability to restate a rival argument and lasting attitudes across cohorts. Track common gatekeepers in both systems.':
    'Porovnejte mezi ročníky, jak často žáci slyší odlišné názory, zda umějí vlastními slovy vystihnout argument protistrany a které postoje jim vydrží. V obou systémech sledujte, kdo může rozhodovat o přístupu k výuce ve více školách najednou.',
  'Who can appeal a parent’s decision?':
    'Kdo se může proti rozhodnutí rodiče odvolat?',
  'Who controls a forum?':
    'Kdo rozhoduje o pravidlech diskusního fóra?',
  'Track open results, independent replication and eventual health outcomes alongside private spending and forgone alternatives.':
    'Vedle soukromých výdajů a obětovaných příležitostí sledujte, které výsledky jsou veřejně dostupné, zda je nezávislé týmy dokázaly zopakovat a jak se výzkum časem projevil na zdraví lidí.',
  'Can grants attract more donors?':
    'Mohou granty přilákat další dárce?',
  'Is a patent necessary?':
    'Je patent nezbytný?',
  'Can a dissenter keep title, move a claim and obtain review without buying the incumbent’s protection? Try the case before authority is transferred.':
    'Může si člověk, který se systémem nesouhlasí, zachovat vlastnické právo, předat svůj nárok k vyřízení jinam a domoci se přezkumu, aniž si koupí ochranu dosavadního poskytovatele? Vyzkoušejte to ještě před předáním pravomocí.',
  'Who inherits public assets?':
    'Komu připadne veřejný majetek?',
  'What restrains a new ruler?':
    'Co zabrání novému vládci ve svévoli?',
  'Do forecasts near 70% resolve positively about seven times in ten? Can they also separate high-risk from low-risk cases out of sample?':
    'Nastanou události s odhadovanou pravděpodobností kolem 70 % přibližně v sedmi případech z deseti? Dokáže postup rozlišit vysoké a nízké riziko i u nových případů mimo původní vzorek?',
  'Does formal precision imply empirical accuracy?':
    'Zaručuje formální přesnost i shodu se skutečností?',
  'How do firms learn from errors?':
    'Jak se firmy učí z chyb?',

  // Debate titles, summaries and cases
  'Who builds the roads?': 'Kdo postaví silnice?',
  'Decide whether to pay for a repair, then face a neighbor who controls the only way out.':
    'Rozhodněte se, zda zaplatíte za opravu. Pak jednejte se sousedem, který ovládá jedinou cestu ven.',
  'Covering the bill': 'Úhrada nákladů',
  'What must she establish before counting on the toll?':
    'Co musí provozovatelka zjistit, než začne spoléhat na příjem z mýta?',
  'The last pledge': 'Poslední příslib',
  'What does your $100 pledge change for you?': 'Co pro vás změní příslib 100 dolarů?',
  'When someone else pays': 'Když platí někdo jiný',
  'How do your incentives change?': 'Jak se změní vaše motivace?',
  'A stalled campaign': 'Kampaň uvázla',
  'Could this standstill be a Nash equilibrium?':
    'Může být tato patová situace Nashovou rovnováhou?',
  'The only route': 'Jediná cesta',
  'Which term most directly addresses that risk?': 'Které ustanovení řeší toto riziko nejpříměji?',
  'Can we plan without prices?': 'Dá se plánovat bez cen?',
  'Compare Walmart, Project Cybersyn and a planning board that learns from its mistakes.':
    'Porovnejte Walmart, projekt Cybersyn a plánovací komisi, která se učí ze svých chyb.',
  'Two identical reports': 'Dvě totožné zprávy',
  'What can a rule using only the reports guarantee?':
    'Co může zaručit pravidlo, které vychází jen z těchto zpráv?',
  'Inside a large firm': 'Uvnitř velké firmy',
  'Which comparison would best test the Walmart analogy?':
    'Jakým srovnáním nejlépe ověříme přirovnání k Walmartu?',
  'An emergency in Chile': 'Nouzová situace v Chile',
  'Which claim does this example support most directly?':
    'Které tvrzení tento příklad podporuje nejpříměji?',
  'The strongest reply': 'Nejsilnější odpověď',
  'What does convergence in this model settle?': 'Co v tomto modelu vyplývá z konvergence?',
  'Did we consent to the state?': 'Souhlasili jsme se státem?',
  'Follow a disputed vote from an apartment building to the tax office and the courts.':
    'Sledujte sporné hlasování od bytového domu až po finanční úřad a soudy.',
  'A defensive vote': 'Hlasování na vlastní obranu',
  'What can an observer infer from your ballot alone?':
    'Co může pozorovatel vyvodit ze samotného hlasovacího lístku?',
  'A different majority': 'Jiná většina',
  'What makes this vote different from the town vote?':
    'Čím se toto hlasování liší od hlasování ve městě?',
  'The fair-share argument': 'Argument spravedlivého podílu',
  'Which additional premise does the town need?': 'Který další předpoklad město potřebuje?',
  'The alternative': 'Jiná možnost',
  'Which problem does the injured outsider still face?':
    'Jaký problém stále čeká poškozeného, který stojí mimo dohodu?',
  'Is wage labor exploitation?': 'Je námezdní práce vykořisťováním?',
  'Put Marx and Böhm-Bawerk in the same workshop. What does the gap between a wage and a sale tell us?':
    'Představte si Marxe a Böhm-Bawerka v jedné dílně. Co vyplývá z rozdílu mezi mzdou a tržbou z prodeje?',
  'The spinner’s day': 'Den přadláka',
  'Which objection actually engages Marx’s argument?':
    'Která námitka se skutečně vypořádává s Marxovým argumentem?',
  'A year of waiting': 'Rok čekání',
  'What does the £5 gap establish in this example?':
    'Co v tomto příkladu dokazuje rozdíl pěti liber?',
  'The only employer': 'Jediný zaměstnavatel',
  'What does accepting the job reveal?': 'Co se dozvíme z toho, že uchazeč práci přijme?',
  'The title behind the contract': 'Vlastnické právo a smlouva',
  'Which issue remains under a libertarian account of property?':
    'Jaká otázka zůstává při libertariánském pojetí vlastnictví otevřená?',
  'Can you own an idea?': 'Můžete vlastnit myšlenku?',
  'Test a patent argument against independent invention, confidentiality and the cost of the next discovery.':
    'Ověřte argument pro patenty na nezávislém vynálezu, dohodě o mlčenlivosti a nákladech na další objev.',
  'The second inventor': 'Druhý vynálezce',
  'Whose duty follows from the rule?': 'Komu z tohoto pravidla plyne povinnost?',
  'Paying for research': 'Financování výzkumu',
  'Which obstacle remains if the prototype fails?': 'Jaká překážka zůstává, když prototyp selže?',
  'The price of entry': 'Cena vstupu',
  'What can we infer from those figures alone?': 'Co můžeme vyvodit ze samotných čísel?',
  'The next invention': 'Další vynález',
  'Which evidence most directly tests that defense?':
    'Které podklady nejlépe prověří tuto obhajobu?',
  'Who can challenge a private police force?': 'Kdo se může postavit soukromé policii?',
  'Follow a port patrol from the end of its contract to a hearing where a courier needs a bicycle back.':
    'Sledujte přístavní hlídku od vypršení smlouvy až po jednání, při kterém chce kurýr získat zpět své kolo.',
  'The last day on duty': 'Poslední den ve službě',
  'Which observation would best distinguish a hired patrol from a protection racket?':
    'Podle čeho nejlépe poznáte, zda jde o najatou hlídku, nebo o výběr výpalného?',
  'A new provider': 'Nový poskytovatel',
  'What further fact would most strongly support the claim that the network governs the port?':
    'Která další skutečnost by nejvíc podpořila tvrzení, že síť vládne přístavu?',
  'Five names': 'Pět jmen',
  'What advantage could the warehouse have even if every judge is honest?':
    'Jakou výhodu může mít provozovatel skladu, i když jsou všichni soudci poctiví?',
  'Paying for a hearing': 'Úhrada nákladů na jednání',
  'Would this arrangement pay for the advocate’s work on average?':
    'Zaplatilo by toto uspořádání v průměru práci právního zástupce?',
  'Did stateless societies work?': 'Fungovaly společnosti bez státu?',
  'Read records from Cospaia and medieval Iceland. Separate the institutions they describe from the claims made about them.':
    'Přečtěte si prameny z Cospaie a středověkého Islandu. Odlište instituce popsané v pramenech od toho, co se o nich tvrdí.',
  'A village doctor': 'Vesnický lékař',
  'What does his account give us?': 'Co se z jeho svědectví dozvíme?',
  'Across the border': 'Za hranicemi',
  'Which assumption does the outside support challenge?':
    'Který předpoklad zpochybňuje podpora zvenčí?',
  'Changing chieftains': 'Změna náčelníka',
  'Which freedom does the passage document?': 'Jakou svobodu tato pasáž dokládá?',
  'When hearings break down': 'Když jednání selže',
  'What would you need to estimate how often cases ended violently?':
    'Co byste potřebovali k odhadu, jak často spory končily násilím?',

  // Related studies and source navigation
  'No studies match. Try a shorter search or clear the filters.':
    'Žádný rozbor neodpovídá zadání. Zkuste kratší výraz nebo zrušte filtry.',
  Limit: 'Omezení',
  'Evidence record': 'Záznam v archivu',
  'Study navigation': 'Navigace v rozborech',
  'All studies': 'Všechny rozbory',
  'Copy study link': 'Kopírovat odkaz na rozbor',
  'Original works and pages': 'Původní díla a strany',
  'Book entry': 'Heslo v knize',
  'Other studies': 'Další rozbory',
  Next: 'Další',
  Preface: 'Předmluva',
  Introduction: 'Úvod',

  // Questions linking the opening arguments
  'Could anyone disprove this argument?': 'Mohl by někdo tento argument vyvrátit?',
  'Why should I measure what we give up in money?':
    'Proč bych měl to, čeho se vzdáváme, měřit v penězích?',
  'What if I let public firms use prices?': 'Co když dovolím veřejným podnikům používat ceny?',
  'Could I give a computer enough information?': 'Mohl bych počítači dodat dostatek informací?',
  'If I create the product, why does an investor keep the profit?':
    'Proč si zisk ponechá investor, když výrobek vytvářím já?',
  'Can I meaningfully consent when my alternatives are terrible?':
    'Má můj souhlas váhu, když jsou ostatní možnosti hrozné?',
  'How could I negotiate better terms with other workers?':
    'Jak bych mohl spolu s ostatními pracovníky vyjednat lepší podmínky?',
  'What if I own the last strip of land the road needs?':
    'Co když vlastním poslední pruh půdy potřebný pro silnici?',
  'How could I challenge an owner who controls the only route?':
    'Jak se mohu bránit proti vlastníkovi jediné cesty?',
  'Why would I pay if others can use the road for free?':
    'Proč bych platil, když ostatní mohou silnici používat zdarma?',
  'Who would enforce my right of passage?': 'Kdo by vymohl mé právo průjezdu?',
  'Has a community ever maintained roads this way?':
    'Udržovala už někdy nějaká obec silnice tímto způsobem?',
  'Why shouldn’t I accept a democratic vote as consent?':
    'Proč bych neměl demokratické hlasování považovat za souhlas?',
  'What if a single protection agency takes over?':
    'Co když se vlády ujme jediná bezpečnostní agentura?',
  'Wouldn’t a rich client buy a more favorable judge?':
    'Nekoupí si bohatý klient příznivěji nakloněného soudce?',
  'Why can’t we plan production collectively?': 'Proč nemůžeme výrobu plánovat společně?',
  'What if I end up with one private supplier anyway?':
    'Co když mi nakonec stejně zbude jediný soukromý dodavatel?',
  'Can I see what changes when the outside quote disappears?':
    'Můžu se podívat, co se změní bez nabídky externího dopravce?',
  'Why can’t I value truck time from the dispatch plan?':
    'Proč nemohu čas nákladního auta ocenit podle plánu jízd?',
  'Would a judge favor a wealthy repeat client?': 'Nadržoval by soudce bohatému stálému klientovi?',
  'What can I recover if the offender is broke?': 'Jaké odškodnění získám, když pachatel nic nemá?',
  'Who protects me if a powerful agency ignores the judgment?':
    'Kdo mě ochrání, když mocná agentura rozsudek ignoruje?',
  'What if I never agreed to this court?': 'Co když jsem s tímto soudem nikdy nesouhlasil?',
  'How did enforcement work in medieval Iceland?':
    'Jak se vymáhaly rozsudky na středověkém Islandu?',
  'What if I add local priorities to the reports?': 'Co když do hlášení přidám místní priority?',
  'Can I find a mature example in modern retail?':
    'Existuje v dnešním maloobchodě příklad plně rozvinutého systému?',
  'Could I combine the network with accounting prices?':
    'Mohl bych síť propojit s účetními cenami?',
  'Why should I trust investors chasing profits?':
    'Proč bych měl důvěřovat investorům, kteří se ženou za ziskem?',
  'What if I use the values from an optimal plan?': 'Co když použiji hodnoty z optimálního plánu?',
  'Could I let competing worker councils run trials?':
    'Mohly by soupeřící rady zaměstnanců provádět vlastní pokusy?',
  'How do I fund research everyone can copy?':
    'Jak zaplatím výzkum, jehož výsledky může každý okopírovat?',
  'Why does my labor secure a physical tool but leave the design free?':
    'Proč mi práce zakládá nárok na hmotný nástroj, ale návrh zůstává volný?',
  'Would I still face monopolies without patents?': 'Setkával bych se s monopoly i bez patentů?',
  'Could I choose a judge today?': 'Mohl bych si dnes vybrat soudce?',
  'Does compensation really deter violence?':
    'Opravdu povinnost nahradit škodu odrazuje od násilí?',
  'How did another self-governing community work?': 'Jak fungovalo jiné samosprávné společenství?',
  'How could voluntary finance work for a highway?':
    'Jak by se dala dobrovolně financovat dálnice?',
  'What about people who never pay?': 'Co s lidmi, kteří nikdy nezaplatí?',
  'Is there a larger historical example?': 'Existuje větší historický příklad?',
}

// A pair of bars marks the translated span of an inline note link. The
// dictionary supports both the complete rendered paragraph and its text nodes.
const replies: Record<string, [string, string, string]> = {
  ...caseNotesCs,
  'civilian-immunity': [
    'Kdyby obránci nesměli nevinné lidi vystavit žádnému předvídatelnému riziku, mohli by jiní nevinní lidé zůstat bez ochrany. I rozhodnutí nezasáhnout má následky.',
    'Je rozdíl mezi útokem přímo na civilisty a tím, že je ohrozí útok na vojenský cíl. Mezinárodní humanitární právo první postup zakazuje. U druhého vyžaduje preventivní opatření a dodržení zásady přiměřenosti. V afrických konfliktech se větší nasazení vojáků a policistů OSN pojilo s menším počtem civilistů, kteří se stali terčem násilí.',
    'Touto souvislostí nelze ospravedlnit každý zásah. Ani právní zásada přiměřenosti sama neříká, jak velkému riziku smí obránce, třeba i |voják povolaný k povinné službě|, vystavit cizího člověka.',
  ],
  secession: [
    'Při každém dalším odtržení si může nová menšina dělat nárok na tentýž přístav, přehradu nebo jedinou silnici. Zajišťovat stejné služby pro každou skupinu zvlášť může stát víc než hledat kompromis.',
    'Rozlišujme právo jednotlivce vystoupit ze státního svazku a vlastnické právo k území. Hlasování může dát mandát k jednání, aniž zaniknou dosavadní práva průchodu, smlouvy či dluhy. Ekonomický model může porovnat úspory ze společných služeb s náklady, které vznikají, když nabídka neodpovídá místním potřebám.',
    'Když někdo |odmítne přistoupit k novému uspořádání|, zůstává sporné, komu co patří a kdo smí rozhodovat v nouzi. Model hledající hospodářsky výhodný průběh hranic nemůže nikomu přisoudit přístav.',
  ],
  curriculum: [
    'I majitelé soukromých škol a rodiče mohou rozhodovat, s jakými názory se děti setkají. Společné osnovy mohou žákům představit i názory, k nimž by je rodina nepustila.',
    'Po postupném zavádění nových učebnic v Číně se některé politické postoje žáků posunuly zamýšleným směrem. Vliv jednoho redaktora se v rozmanitém školství zmenšuje, pokud žáci mají |skutečný přístup| k jiným učitelům, učebnicím i způsobům zkoušení.',
    'Žáky lze přesvědčit o pravdivém i mylném tvrzení. Ze samotných odpovědí v dotazníku nezjistíme, jak dobře žáci dokážou uvažovat ani jak se později zachovají.',
  ],
  'research-grants': [
    'Z objevu mohou desítky let těžit další firmy. Právě obecný poznatek s nejširším využitím se může nejhůře prodávat.',
    'Vyčíslete, |kolik peněz chybí|, a porovnejte různé způsoby financování. Studie využívající pravidla amerických Národních ústavů zdraví (NIH) ukazuje, že díky dodatečným grantům získaly soukromé firmy více patentů z navazujícího výzkumu. To vážně zpochybňuje představu, že by soukromé peníze plně nahradily veřejné granty.',
    'Z počtu patentů nezjistíme hodnotu nových léčebných postupů, cenu slepých uliček, hodnotu výzkumu, na který už nezbyly prostředky, ani náklady na výběr peněz. Odhad navíc vychází z prostředí, kde platila konkrétní pravidla patentové ochrany.',
  ],
  transition: [
    'Dosavadní držitel moci může předání pravomocí ovládnout. Silná sdružení mohou zablokovat přístup konkurenci. Lidem pak zbude možnost odejít jen na papíře a území získá |nového vládce|.',
    'Začněte u služeb, o jejichž poskytování se uchází více zájemců a kde si uživatelé mohou ponechat i jiné možnosti. Umožněte předání spisu jinému poskytovateli a svěřte zajištění dosud nevypořádaných nároků nezávislé straně. Ještě než se stát stáhne, měly by se agentury dohodnout, jak budou řešit odvolání. Ověřte, zda lze odejít i od nejsilnějšího poskytovatele.',
    'Taková opatření předpokládají, že spolupráce stačí k tomu, aby pravidla zavazovala i mocné. Ani pečlivá volba pořadí kroků nezaručí, že dobrovolná sdružení dokážou pravidla vymoci i proti ozbrojené koalici, která dohodu poruší.',
  ],
  uncertainty: [
    'Prognostik si může přesné číslo vymyslet. Když se jeho tip nenaplní, může namítnout, že i málo pravděpodobný výsledek byl od začátku možný.',
    'Předem zaznamenejte, co přesně má nastat, s jakou pravděpodobností a do kdy. Vyhodnoťte větší soubor předpovědí. Porovnejte výsledky s odhadem založeným na dosavadní četnosti a ověřte, |jak si vedou ostatní prognostici|. V prognostické soutěži pomohly systematické postupy zpřesnit předpovědi geopolitických událostí.',
    'Ani dlouhá řada úspěšných předpovědí nedokazuje, že výsledek konkrétních voleb má pevně danou objektivní pravděpodobnost. Předpovědi mohou být dobře kalibrované a přitom sotva rozlišovat případy s vysokým a nízkým rizikem.',
  ],
  'rent-control': [
    'Jde mi právě o to zůstat blízko práce a školy mého dítěte. Proč by se odvrácené stěhování mělo počítat jako společenská ztráta?',
    'Pro vaši domácnost je to přínos. Zvlášť měřte, jak dlouho hledají bydlení noví zájemci a jaké možnosti si mohou dovolit. Srovnejte strop s dlouhými smlouvami, předem sjednanou valorizací a cíleným pojištěním. Která možnost ochrání rodinu při náhlé změně, aniž by ztížila |výstavbu nových bytů|?',
    'Samotný pokles počtu volných bytů nevypovídá o hodnotě stability. Z účetní rovnosti také nezjistíme, kolik majitelů by za konkrétního zákona prodávalo nebo stavělo.',
  ],
  'housing-supply': [
    'V naší ulici zmizely levné byty, aby uvolnily místo drahým. Řetězec stěhování na druhém konci města sotva pomůže rodinám, které se musí vystěhovat dnes.',
    'Odečtěte zbourané byty, sledujte původní nájemníky a porovnejte nájmy v okolí s obdobnými ulicemi, kde se dostavělo později. Řetězec může skončit i přistěhováním ze zahraničí. Ověřte, |kdo se může skutečně nastěhovat| a za jaké nájemné.',
    'Sledováním adres změříme stěhování. Zvlášť musíme odhadnout, jak by se bez výstavby změnilo nájemné nebo kolik ztratily vystěhované domácnosti.',
  ],
  'czech-housing': [
    'Pokud domácnosti vydávají na bydlení menší část příjmů, jak by se mohla krize zhoršovat?',
    'Představte si, že jedné domácnosti klesne podíl z 20 % na 10 % a druhé vzroste z 29 % na 31 %. Prostý průměr klesne, ale jedna domácnost překročí hranici 30 %. U českých údajů rozlišujte skutečné výdaje a pociťovanou zátěž a porovnejte |nově příchozí| s již usazenými domácnostmi.',
    'Oba rozpočty jsou ilustrační. Odpověď v šetření o zátěži je osobní hodnocení. Pevná hranice podílu výdajů a test dostupnosti hypotéky odpovídají na jiné otázky.',
  ],
  'private-zoning': [
    'Na všechny použitelné parcely u nádraží se vztahuje stejné omezení. Jak pomůže možnost koupit jinde někomu, kdo vlak potřebuje k cestě do práce?',
    'Prakticky nemusí existovat žádná alternativa. U každé parcely dohledávejte původ práva. Rozlište vlastníka, který právo výstavby prodal, a toho, kterého omezuje pozdější hlasování sousedů. Mohl by si někdo zvenčí vyjednat zrušení omezení za úplatu nebo se obrátit na |jiný soud| bez svolení sdružení?',
    'Platný řetězec převodů by vyřešil jednu námitku. Vyloučení nájemníků s nižšími příjmy, náklady odchodu a možnost diskriminace by stále vyžadovaly samostatné posouzení.',
  ],
  calculation: [
    'Dejme plánovací komisi přehled zásob oceli, kapacity všech závodů a seznam nutných oprav. Inženýři dokážou sestavit proveditelný plán.',
    'V příkladu s ocelí odpovídají stejné údaje o fyzických zdrojích dvěma situacím. V jedné by měla železnice dostat dvě dávky oceli, ve druhé šest. Každé pevné rozhodnutí založené jen na těchto údajích připraví v jedné ze situací plán nejméně o 8 dolarů z celkové hodnoty nabídek.',
    'Důkaz se vztahuje právě na tento nedostatek informací. Komise, která zjistí, na kterých opravách nejvíc záleží, ho může překonat.',
  ],
  exploitation: [
    'Marxova námitka platí i u dobrovolně podepsané smlouvy. Pracující bez přístupu k výrobním prostředkům musejí prodávat svou pracovní sílu. Vlastníci za ni mohou zaplatit tržní cenu a přesto si přivlastnit nadhodnotu, kterou pracující vytvoří.',
    'Představte si |dělnické družstvo|, které vlastní pec a na den si najme malíře keramiky. Členové dodají hlínu, vypálí keramiku a nesou náklady na neprodané zásoby. I kdyby tržby převýšily součet všech mezd, ze samotného výpočtu nezjistíme, jaký podíl si kdo zaslouží.',
    'Příklad zpochybňuje úsudek, že vznik přebytku dokazuje krádež. Otevřená zůstává otázka nerovného přístupu ke kapitálu i původu |zděděného bohatství|.',
  ],
  roads: [
    'Jakmile si rodina koupí dům, majitel jediné přístupové cesty může požadovat téměř libovolné mýtné. Postavit jinou silnici přitom může být fyzicky nemožné.',
    'Kupující by mohl trvat na tom, aby se k pozemku vázalo |trvalé právo průjezdu| a aby pravidla výpočtu příspěvků na údržbu zavazovala i budoucí vlastníky silnice. Pokud se most financuje jen z mýtného, roční náklady 60 000 dolarů vyžadují 30 000 placených přejezdů po 2 dolarech.',
    'Skutečný počet přejezdů může být nižší. Rodiny bez vyjednávací síly nebo bez zajištěného práva průjezdu zůstávají vydány na milost |majiteli jediné cesty|.',
  ],
  ancap: [
    'Bez autority s posledním slovem mohou soupeřící bezpečnostní agentury proměnit právní spor ve válku. Když státní soud udrží mír, těží z toho i lidé, kteří jeho pravidla odmítají.',
    'Dvě pojišťovny se mohou přít o viníka nehody a přitom se předem dohodnout, že spor svěří nezávislému rozhodci. Odmítání všech rozhodnutí zvenčí prodražuje vyřizování nároků oběma stranám. I monopol je ve střetu zájmů, když rozhoduje o stížnostech na vlastní jednání. Argument pro konkurenci závisí na tom, zda lidé mohou odejít od špatného poskytovatele a dál mít zajištěnou ochranu.',
    'Zásada souhlasu je morální předpoklad. Příklad pojišťoven ukazuje jednu z cest k dohodě. Otevřené zůstává, jak čelit kartelu, který používá nátlak, a jak chránit člověka, na něhož se nevztahuje žádná smlouva.',
  ],
  walmart: [
    'Miliony dodávek se uskuteční, aniž by prodejny mezi sebou dražily každou paletu. Proč by demokraticky řízená organizace nemohla používat stejné logistické nástroje?',
    'Mohla. V USA převáží Walmart většinu suchých potravin vlastními vozy a většinu zboží podléhajícího zkáze svěřuje externím dopravcům. Nabídka dopravce pomáhá dispečerovi rozhodnout, kdy se vyplatí vypravit další vlastní vůz. Pokud firma pohltí všechny dopravce, musí dispečer najít jiný způsob, jak odhadnout tyto |náklady|.',
    'Kombinace vlastních vozů a smluv s dopravci ukazuje, že různá uspořádání mohou fungovat vedle sebe. Ideální velikost firmy z toho nevyčteme.',
  ],
  courts: [
    'Pronajímatel vede stovky sporů, nájemník jediný. Soudce závislý na opakovaných zakázkách má finanční důvod stranit pronajímateli, zvlášť když každá nájemní smlouva určuje stejný soud.',
    'Sdružení nájemníků by mohlo vyjednávat za mnoho domácností najednou. Každá strana navrhne soudce, protistrana vyškrtne nepřijatelná jména a ze zbývajících se losuje. Zveřejněné rozsudky by oběma sdružením pomohly odhalit soustavné nadržování.',
    'Nájemní smlouva zavazuje lidi, kteří s ní souhlasili. Oběť napadení ale nemusela nikdy přijmout soud, který si vybral útočník. Vynucení rozsudku vůči lidem mimo dohodu vyžaduje |zvláštní zdůvodnění|.',
  ],
  cybersyn: [
    'Během stávky majitelů nákladních aut v roce 1972 úředníci využívali dálnopisné zprávy k přesměrování dodávek paliva a dopravy. Pro dispečera může být zpráva o nedostatku užitečnější než prudký růst ceny.',
    'Potřebuje-li nemocnice palivo ještě dnes večer, může dispečer poslat nejbližší volný nákladní vůz. Při rozhodování, zda koupit vozový park, postavit železniční vlečku, nebo rozšířit místní sklad paliva, je třeba odhadovat alternativní využití zdrojů na roky dopředu. Zprávy o nouzové situaci na velkou část těchto otázek neodpoví.',
    'Převrat v roce 1973 projekt ukončil. Jeho přerušení nám o tom, jak by fungoval plně rozvinutý systém, řekne jen málo.',
  ],
  'market-socialism': [
    'Langeho komise zvyšuje účetní ceny při nedostatku a snižuje je při přebytku. Manažeři mohou přejít na levnější vstupy a podniky přitom zůstanou ve veřejném vlastnictví.',
    'V modelu s ocelí dospěje komise s přesnými údaji pro srovnání k nejlepšímu rozdělení nejvýše po čtyřech úpravách. Teď si představte vynálezce, který navrhne spoj kolejnic s poloviční spotřebou oceli. Žádné hlášení nedostatku komisi neřekne, jak slibný je dosud nevyrobený spoj. |Nezávislí investoři| mohou mít různé názory a financovat konkurenční pokusy.',
    'Pokusy by mohlo financovat i několik samostatných veřejných investičních fondů. Na jejich nezávislosti záleží především tehdy, když politicky oblíbený projekt začne prodělávat.',
  ],
  ip: [
    'Výzkumný tým může strávit roky vývojem účinného čerpadla. Velký výrobce ho může levně okopírovat, nabídnout nižší cenu než konstruktéři a získat výnosy, které by zaplatily další vynález.',
    'Tým by mohl požádat zemědělce o závazné předobjednávky podmíněné úspěšnou zkouškou. Také výrobce, který podepíše dohodu o mlčenlivosti, na sebe bere povinnost. Tento |slib| zavazuje toho, kdo dohodu podepsal. Povinnost nezávislého vynálezce by vyžadovala další předpoklad.',
    'U drahého výzkumu s nejistým výsledkem nemusí předobjednávky fungovat. Ze smlouvy sice neplyne všeobecná povinnost, ale otázku, nakolik patenty v praxi podporují výzkum, tím nevyřešíme.',
  ],
  iceland: [
    'Když musela oběť sama vést spor, nemohl mocný náčelník chudého sedláka prostě ignorovat?',
    'David Friedman upozorňuje na převod nároků. Poškozený mohl získat pomoc někoho, kdo měl prostředky k vymáhání nároku a zájem na podílu z přiznané částky. Svobodný sedlák také mohl za určitých podmínek změnit náčelníka. Jde o dva různé způsoby, jak získat podporu proti mocnému protivníkovi.',
    'Povinnosti spojené se sněmem i omezení změny náčelníka přetrvávaly. Ari popisuje, jak násilí narušilo jednání. Pozdější boje mezi mocnými rody ukazují, jak vážným problémem pro toto přirovnání je |soustředění moci|.',
  ],
  cospaia: [
    'Malá enkláva mohla využívat veřejné služby placené sousedy. Těžko z toho vyvodit, že se bez daní obejde celá země.',
    'Podle zprávy Filippa Nataliho z roku 1892 se hlavy domácností každoročně scházely, aby si rozdělily náklady na lékaře podle majetkových poměrů a velikosti rodiny. Někteří platili v naturáliích. Obyvatelé se také střídali při opravách vedlejších cest. Jde o dva příklady, jak organizovat |místní spolupráci|.',
    'Průjezdní silnici udržovaly sousední úřady. Korespondence z roku 1825 zachycuje žádost o zachování přístupu ke školám a nemocnicím za hranicemi. Archiv tak dokládá oba příklady závislosti na sousedech.',
  ],
}

const claimLinks: Record<string, string> = {
  calculation: 'čeho se vzdává',
  ancap: 'soudů a policie',
  cybersyn: 'Problém ekonomické kalkulace',
  computation: 'další možná využití stejných zdrojů',
  monopoly: 'patentové překážky',
  profits: 'Zaměstnanci',
  inequality: 'vlastník',
  'public-goods': 'se k ní zaváže dost lidí',
  pollution: 'soudu',
  holdout: 'právo cesty',
  exclusion: 'prvního užití',
  predation: 'návrat konkurence na trh',
  cartels: 'konkurenci firem mimo dohodu',
  'voluntary-slavery': 'myšlenky, že člověk vlastní sám sebe',
}

const clean = (s: string) => s.trim().replace(/\s+/g, ' ')
export const linkedSegments = new Map<string, string>()
function paragraph(source: string, value: string) {
  const parts = source.split(/\[\[[a-z-]+\|([^\]]+)\]\]/g)
  const translations = value.split('|')
  brainCs[clean(parts.join(''))] = clean(translations.join(''))
  if (parts.length !== translations.length || parts.length === 1) return
  parts.forEach((s, i) => {
    if (s) linkedSegments.set(s, translations[i])
  })
}
for (const n of builtinNotes) {
  brainCs[clean(n.title)] = questions[n.id]
  const link = claimLinks[n.id]
  paragraph(n.claim, link ? answers[n.id].replace(link, '|' + link + '|') : answers[n.id])
  const text = replies[n.id]
  if (text) [n.objection, n.reply, n.limit].forEach((s, i) => paragraph(s, text[i]))
}

// Labels shared by the map, critique list and guided debates.
const levels = {
  Beginner: 'Začátečník',
  Intermediate: 'Středně pokročilý',
  Advanced: 'Pokročilý',
  Academic: 'Akademická úroveň',
}
for (const n of builtinNotes)
  brainCs[n.topic + ' · ' + n.level] = brainCs[n.topic] + ' · ' + levels[n.level]
for (const n of critiques) {
  const kind = brainCs[n.kind].toLowerCase() + ' spor'
  brainCs['Common critiques · ' + n.kind] = 'Časté námitky · ' + kind
  const label = n.level + ' · ' + n.kind
  brainCs[label] = levels[n.level] + ' · ' + kind
  brainCs[label + ' · Lean 4'] = brainCs[label] + ' · Lean 4'
}

const status = { E: 'Již zpracováno', P: 'Dříve jen částečně', N: 'Nové téma' }
const references = new Map<string, number>()
for (const r of bookRows) {
  const urza = r.id.startsWith('U')
  const book = urza ? 'Urza' : 'Rothbard'
  const loc = r.locator.replace(/^pp?\. /, 's. ').replace(/^Entry /, 'Heslo ')
  const translated = brainCs[loc] ?? loc
  const prev = { E: 'Already covered', P: 'Previously partial', N: 'New topic' }[r.previous]
  brainCs[book + ' · ' + r.locator] = book + ' · ' + translated
  brainCs[r.locator + ' · ' + prev] = translated + ' · ' + status[r.previous]
  references.set(r.question, 1 + (references.get(r.question) ?? 0))
  const pages = Object.values(r.references ?? {}).flat().length
  if (pages)
    brainCs['Original works and pages (' + pages + ')'] = 'Původní díla a strany (' + pages + ')'
  if (urza) brainCs[r.title] ??= r.original
}
for (const n of references.values())
  brainCs['Book references (' + n + ')'] = 'Odkazy na knihy (' + n + ')'
const count = (n: number, one: string, few: string, many: string) =>
  n + ' ' + (n === 1 ? one : n >= 2 && n <= 4 ? few : many)
for (let n = 0; n <= bookRows.length; n++) {
  brainCs[n + (n === 1 ? ' section' : ' sections')] = count(n, 'oddíl', 'oddíly', 'oddílů')
  brainCs[n + (n === 1 ? ' study' : ' studies')] = count(n, 'rozbor', 'rozbory', 'rozborů')
  if (n <= evidence.length)
    brainCs[n + (n === 1 ? ' record' : ' records')] = count(n, 'záznam', 'záznamy', 'záznamů')
  if (n <= builtinNotes.length)
    brainCs[n + (n === 1 ? ' question' : ' questions')] = count(n, 'otázka', 'otázky', 'otázek')
}
for (const n of builtinNotes) {
  const refs = evidence.filter((r) => r.notes.includes(n.id)).length
  brainCs['Evidence for the related question (' + refs + ')'] =
    'Podklady k související otázce (' + refs + ')'
}
for (const [level, cs] of Object.entries(levels)) {
  brainCs['Explore the objection · ' + level] = 'Prozkoumat námitku · ' + cs
  for (const size of [4, 5])
    brainCs[level + ' · ' + size + ' cases'] =
      cs + ' · ' + count(size, 'případ', 'případy', 'případů')
}
for (const size of [4, 5])
  for (let n = 0; n <= size; n++) {
    const step = n + ' of ' + size
    brainCs['Case ' + step] = 'Případ ' + n + ' z ' + size
    brainCs[step + ' explored'] = 'Probráno ' + n + ' z ' + size
    brainCs['Resume · ' + step + ' explored'] = 'Pokračovat · probráno ' + n + ' z ' + size
  }
for (const letter of 'ABC')
  brainCs['Better supported · ' + letter] = 'Lépe podložená odpověď · ' + letter
