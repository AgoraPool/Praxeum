export const decisionCs: Record<string, string> = {
  'Perfect forecast minus best fixed decision':
    'Zisk s dokonalou předpovědí po odečtení zisku z nejlepší volby předem',
  'Transfer from the departing region in millions of Kč. A negative result reverses the payment.':
    'Platba odcházejícího regionu v milionech Kč. Při záporném výsledku jde platba opačným směrem.',
  'Cash needed beyond the limit, in millions of Kč':
    'Kolik hotovosti chybí nad rámec limitu v milionech Kč',
  'Should the workshop expand?': 'Má se dílna rozšířit?',
  'Compare expected profit, the worst case and regret. How much would a perfect forecast be worth?':
    'Porovnejte očekávaný zisk, nejhorší výsledek a ušlý zisk. Kolik by měla cenu dokonalá předpověď?',
  'A small workshop can earn a sure 4,000 Kč or expand. Set its profit in each demand scenario and see when three ways of deciding disagree.':
    'Malá dílna má jistý zisk 4 000 Kč, nebo může rozšířit výrobu. Nastavte zisk pro oba scénáře poptávky a sledujte, kdy se doporučení tří rozhodovacích pravidel liší.',
  'Your forecast': 'Váš odhad',
  Cautious: 'Opatrný',
  Optimistic: 'Optimistický',
  'Break-even': 'Bod zvratu',
  'Weak demand': 'Slabá poptávka',
  'Strong demand': 'Silná poptávka',
  'Chance of strong demand': 'Pravděpodobnost silné poptávky',
  'Expected profit after expansion': 'Očekávaný zisk po rozšíření',
  'Value of a perfect forecast': 'Hodnota dokonalé předpovědi',
  Expand: 'Rozšířit výrobu',
  'Stay small': 'Nerozšiřovat',
  Tie: 'Nerozhodně',
  'Expected profit': 'Očekávaný zisk',
  'Maximin profit': 'Nejvyšší zaručený zisk',
  'Minimax regret': 'Nejnižší maximální lítost',
  'Maximum regret, expand / stay small': 'Nejvyšší ušlý zisk při rozšíření / bez rozšíření',
  'These are hypothetical profits in Kč. Expected profit weights each outcome by your stated chance. It assumes a risk-neutral owner. The graph varies that chance while holding both payoffs fixed.':
    'Zisky v korunách jsou smyšlené. Pravidlo očekávaného zisku váží každý výsledek vámi zadanou pravděpodobností. Předpokládá, že majitel je vůči riziku neutrální. Graf mění pravděpodobnost při stejných ziscích v obou scénářích.',
  'The second rule chooses the higher guaranteed profit. The third minimizes the largest missed gain relative to the better decision in each state. Both rules retain both scenarios even at a forecast of 0% or 100%. Only pure choices are allowed.':
    'Druhé pravidlo vybírá vyšší zaručený zisk. Třetí minimalizuje největší možnou lítost, tedy rozdíl proti zisku z lepší volby v dané situaci. Obě pravidla berou v úvahu oba scénáře i při odhadu 0 % nebo 100 %. Mezi možnostmi nelze losovat.',
  'A perfect forecast lets you expand only in strong demand. Its value is the most a risk-neutral owner would pay before learning the outcome. The calculation cannot supply a probability, measure the value of basic science or choose your decision rule.':
    'S dokonalou předpovědí rozšíříte výrobu jen při silné poptávce. Její hodnota odpovídá nejvyšší ceně, kterou by majitel neutrální vůči riziku předem zaplatil. Výpočet neurčí pravděpodobnost, nevyčíslí hodnotu základního výzkumu ani za vás nevybere pravidlo rozhodování.',
  'Compare regrets': 'Porovnat ušlý zisk',
  'Maximum forecast fee': 'Nejvyšší cena předpovědi',
  'When rules disagree': 'Kdy se pravidla rozcházejí',
  'Choosing under uncertainty': 'Volba za nejistoty',
  'One-off events': 'Jedinečné události',
  'Funding discovery': 'Financování výzkumu',
  'Who pays when a region leaves?': 'Kdo platí při odtržení regionu?',
  'Split a balance sheet between two regions. Can they afford the payment that would equalize net wealth per person?':
    'Rozdělte majetek a dluh mezi dva regiony. Mají na platbu, která by vyrovnala čisté jmění na obyvatele?',
  'Twelve equally populated districts share assets worth 120 million Kč and debt of 72 million Kč. Can each side keep the same net wealth per person?':
    'Dvanáct stejně lidnatých okresů má společný majetek za 120 milionů Kč a dluh 72 milionů Kč. Lze na obou stranách zachovat stejné čisté jmění na obyvatele?',
  'Departing region': 'Odcházející region',
  'Asset rich': 'Více majetku',
  Proportional: 'Poměrné dělení',
  'Debt heavy': 'Více dluhu',
  'Districts leaving': 'Odcházející okresy',
  'Assets assigned': 'Přidělený majetek',
  'Debt assigned': 'Přidělený dluh',
  'Cash shortfall': 'Chybějící hotovost',
  Departing: 'Odcházející',
  Remaining: 'Zbývající',
  Assets: 'Majetek',
  Debt: 'Dluh',
  'Millions of Kč': 'V milionech Kč',
  'Opening net assets': 'Výchozí čisté jmění',
  'Required change': 'Nutná změna',
  'Target net assets': 'Cílové čisté jmění',
  'Departing region pays': 'Platí odcházející region',
  'Remaining region pays': 'Platí zbývající region',
  'No payment required': 'Platba není nutná',
  'The payer needs more cash or a different division of assets.':
    'Plátce potřebuje více hotovosti nebo jiné rozdělení majetku.',
  'The payment fits the cash limit.': 'Na platbu stačí dostupná hotovost.',
  'All values are in millions of Kč. Each district gets a target of four, its share of total net assets. Take the assets assigned to the departing region, subtract its debt, then subtract its target. A positive remainder goes to the remaining region. A negative one reverses the payment.':
    'Všechny částky jsou v milionech korun. Každému okresu mají připadnout čtyři miliony z celkového čistého jmění. Od majetku přiděleného odcházejícímu regionu odečtěte jeho dluh a cílový podíl. Kladný zbytek dostane zbývající region. Při záporném výsledku jde platba opačným směrem.',
  'Each side can pay at most 12 in cash. This is a separate liquidity constraint. The last row shows the target even if the transfer cannot be made. A different asset split may remove the need for cash.':
    'Každá strana může zaplatit nanejvýš 12 milionů v hotovosti. Jde o samostatné omezení likvidity. Poslední řádek ukazuje cíl i tehdy, když platbu nelze provést. Jiné rozdělení majetku může potřebu hotovosti odstranit.',
  'This hypothetical settlement assumes agreed valuations, transferable claims and no transaction costs. It leaves creditor consent, restitution, minority rights and the justice of equal shares open. It does not reconstruct the Czech and Slovak settlement.':
    'Tento hypotetický příklad předpokládá shodu na ocenění, převoditelné nároky a nulové transakční náklady. Otázky souhlasu věřitelů, restitucí, práv menšin a spravedlnosti rovných podílů zůstávají otevřené. Nejde o rekonstrukci československého majetkového vypořádání.',
  'Cash constraint': 'Omezení hotovostí',
  'Reverse the split': 'Záměna stran',
  'Conservation of net assets': 'Zachování čistého jmění',
  'The Czechoslovak split': 'Rozdělení Československa',
  'Secession and dissent': 'Odtržení a nesouhlas',
  'Transition and restitution': 'Přechod a restituce',
  'Cash limit per side': 'Dostupná hotovost na každé straně',
  'Compare decision rules →': 'Porovnat rozhodovací pravidla →',
  'Divide assets and debt →': 'Rozdělit majetek a dluh →',
  'Choice under uncertainty': 'Rozhodování za nejistoty',
  'When do decision rules disagree, and how much is perfect information worth?':
    'Kdy se doporučení pravidel liší a jakou hodnotu má dokonalá informace?',
  'Dividing a balance sheet': 'Rozdělení majetku a dluhu',
  'Which payment achieves equal net wealth per person, and when is it affordable?':
    'Jaká platba vyrovná čisté jmění na obyvatele a kdy ji lze uhradit?',
  Minimax: 'Minimax',
  Secession: 'Odtržení',
  Czechoslovakia: 'Československo',
}
