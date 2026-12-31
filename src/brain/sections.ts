import anthology from './anthology.json' with { type: 'json' }

export type Section = {
  id: string
  title: string
  original: string
  locator: string
  references?: Record<string, string[]>
}

// Printed pages of the first Czech edition. A page may end one topic and open the next.
const urza: [number, number, string, string][] = [
  [11, 16, 'A robbery', 'Příběh první'],
  [17, 22, 'A protection racket', 'Příběh druhý'],
  [23, 27, 'A business and the authorities', 'Příběh třetí'],
  [28, 33, 'Anarcho-capitalism', 'Anarchokapitalismus'],
  [34, 35, 'How to read the examples', 'Pár slov úvodem'],
  [36, 41, 'Scarce resources and prices', 'Vzácné zdroje a systém cen'],
  [42, 47, 'Why central planning fails', 'Proč selhává centrální plánování?'],
  [
    48,
    52,
    'Calculation under central planning',
    'Nemožnost ekonomické kalkulace v centrálním plánování',
  ],
  [
    53,
    56,
    'Calculation from one person’s perspective',
    'Problém ekonomické kalkulace očima jednotlivce',
  ],
  [57, 62, 'The nonaggression principle', 'Princip neagrese'],
  [
    63,
    68,
    'Does protection encourage irresponsibility?',
    'Podpora nezodpovědnosti tvoří nezodpovědné',
  ],
  [69, 74, 'Money', 'Peníze'],
  [75, 80, 'Fire brigades', 'Hasiči'],
  [81, 86, 'Art and culture', 'Umění a kultura'],
  [87, 92, 'Schooling', 'Školství'],
  [93, 98, 'Schooling and freedom', 'Školství a svoboda'],
  [99, 104, 'Education and propaganda', 'Vzdělávání a propaganda'],
  [105, 110, 'The welfare system', 'Sociální systém'],
  [111, 116, 'Health care', 'Zdravotnictví'],
  [117, 122, 'Public space and free speech', 'Veřejná prostranství a svoboda slova'],
  [123, 128, 'Roads and traffic rules', 'Silnice a dopravní pravidla'],
  [129, 134, 'The environment', 'Životní prostředí'],
  [135, 140, 'Courts', 'Soudnictví'],
  [141, 144, 'Private courts and nonaggression', 'Svobodné soudnictví a princip neagrese'],
  [145, 150, 'Enforcing the law', 'Vymáhání práva'],
  [151, 156, 'Crime and punishment', 'Zločin a trest'],
  [157, 162, 'National defense', 'Armáda'],
  [163, 167, 'Common myths', 'Boření mýtů'],
  [168, 172, 'How could the transition happen?', 'Závěr; a co dál?'],
  [173, 178, 'Drugs', 'Drogy'],
  [179, 184, 'Guns', 'Zbraně'],
  [185, 188, 'Science', 'Věda'],
  [189, 194, 'Work', 'Práce'],
  [195, 196, 'Predatory prices', 'Dumpingové ceny'],
  [196, 197, 'Cartels', 'Kartely'],
  [197, 198, 'Monopolies', 'Monopoly'],
  [198, 199, 'Poor private services', 'Nekvalitní soukromé instituce'],
  [199, 200, 'Speculators', 'Spekulanti'],
  [200, 201, 'Public goods', 'Veřejné statky'],
  [202, 202, 'Has anarchy ever existed?', 'Existence anarchie'],
  [203, 203, 'Did it need unusual conditions?', 'Specifické podmínky anarchie'],
  [204, 204, 'Long-term goals', 'Dlouhodobé cíle'],
  [205, 205, 'Projects that never get built', 'Nerealizované projekty'],
  [206, 206, 'Inability to cooperate', 'Neschopnost kooperace'],
  [207, 207, 'Irresponsibility', 'Nezodpovědnost'],
  [208, 208, 'Banks', 'Banky'],
  [209, 209, 'Deregulating banks', 'Deregulace bankovnictví'],
  [210, 210, 'A gold standard', 'Zlatý standard'],
  [211, 212, 'Failures under anarcho-capitalism', 'Chyby anarchokapitalismu'],
  [212, 213, 'Social engineering', 'Sociální inženýrství'],
  [213, 213, 'Theory and practice', 'Teorie a praxe'],
  [214, 214, 'Why has the state lasted?', 'Tradice státu'],
  [215, 215, 'Must everyone be good?', 'Vlastnosti lidí'],
  [216, 217, 'Aggression', 'Agrese'],
  [217, 218, 'Is anarchy violent?', 'Anarchie je násilná'],
  [218, 218, 'Human rights', 'Lidská práva'],
  [226, 228, 'Voluntary associations', 'Kdo jsme?'],
  [229, 232, 'Alternatives in practice', 'Jiná cesta...'],
]
export const urzaSections: Section[] = urza.map(([p, end, title, original]) => ({
  id: 'U' + p,
  title,
  original,
  locator: p === end ? 'p. ' + p : 'pp. ' + p + '–' + end,
}))
export const rothbardSections: Section[] = [
  { id: 'RPref', title: 'Preface', original: 'David Gordon', locator: 'Preface' },
  { id: 'RIntro', title: 'Introduction', original: 'Edward W. Fuller', locator: 'Introduction' },
  ...anthology.map(([title, refs], index) => ({
    id: 'R' + (index + 1),
    title: String(title),
    original: '',
    locator: 'Entry ' + (index + 1),
    references: refs as Record<string, string[]>,
  })),
]
export function isFaq(id: string) {
  return id.startsWith('U') && Number(id.slice(1)) >= 195 && Number(id.slice(1)) <= 218
}
