import type { Evidence } from './archiveType.ts'

export const housingEvidence: Evidence[] = [
  {
    id: 'cz-flat-transactions',
    title: 'What Prague buyers paid per square metre',
    kind: 'Statistics',
    author: 'Český statistický úřad',
    year: '2025',
    url: 'https://csu.gov.cz/produkty/ceny-nemovitosti-2022-2024',
    locator:
      'Ceny nemovitostí, 2022–2024. Open table 2-1 under Byty. Use the three annual purchase price columns in the rows Celkem Hlavní město Praha and Celkem ČR.',
    finding:
      'Average flat prices per square metre fell in 2023 and rose in 2024 in both series. At the 2024 averages, a 60 m² flat would cost CZK 6,953,340 in Prague and CZK 3,811,260 nationally. With a hypothetical 20% deposit, the difference in cash needed up front is CZK 628,416.',
    limit:
      'The national figures include Prague. Different flats sell each year, so a change in the average can reflect a change in their location, condition or size. These transactions alone cannot isolate the effect of planning restrictions or tell us how many households could qualify for a mortgage.',
    notes: ['czech-housing', 'housing-supply'],
    series: {
      unit: 'Average flat purchase price in CZK per m²',
      values: [
        ['Prague 2022', 112676],
        ['Prague 2023', 103693],
        ['Prague 2024', 115889],
        ['Czechia 2022', 61742],
        ['Czechia 2023', 58641],
        ['Czechia 2024', 63521],
      ],
    },
  },
  {
    id: 'cz-housing-pressure',
    title: 'When households call housing costs a heavy burden',
    kind: 'Statistics',
    author: 'Český statistický úřad',
    year: '2026',
    url: 'https://csu.gov.cz/produkty/prijmy-a-zivotni-podminky-domacnosti-2025',
    locator:
      'Příjmy a životní podmínky domácností, 2025. In Stručný komentář read the two consecutive paragraphs on housing expenditure and financial burden. See also Metodické vysvětlivky, section 2.2.4.',
    finding:
      'The share of households reporting a heavy burden rose by 1.2 percentage points. Meanwhile, the reported share of net income spent on housing fell from 16.6% to 15.9%. The chart counts households. The second measure asks how much of a household budget goes to housing.',
    limit:
      'The 2025 survey relates housing costs in spring to income in the previous calendar year. Households judge the burden themselves. The published percentages do not track which particular families crossed a threshold, and the difference alone gives no test of statistical significance.',
    notes: ['czech-housing', 'poverty', 'welfare-comparisons'],
    series: {
      unit: 'Households reporting a heavy housing burden (%)',
      values: [
        ['2024 survey', 20.6],
        ['2025 survey', 21.8],
      ],
    },
  },
  {
    id: 'rasin-rent-example',
    title: 'Alois Rašín on old rents and new construction',
    kind: 'Historical document',
    author: 'Alois Rašín',
    year: '1922',
    url: 'https://cs.wikisource.org/wiki/K_bytov%C3%A9_krisi',
    locator:
      'K bytové krisi, Národní listy, January 1, 1922, p. 9. See the Wikisource transcription from the comparison of one room and a kitchen through the discussion of mortgage lenders.',
    finding:
      'Rašín compares 600 crowns in an old building with 3,000 in a new one. The tenant faces a fivefold difference. Taxes take half the old rent while the new property is exempt, giving a tenfold difference in receipts after tax. He argues that fear of extending low rents to new buildings could make lenders less willing to finance construction.',
    limit:
      'These are figures in a political argument. The after-tax rent still has to cover other costs. The example supplies no estimate of the number of homes forgone or the number of protected tenants who would have lost their homes under higher rents.',
    notes: ['rent-control', 'czech-housing', 'housing-supply'],
  },
  {
    id: 'asquith-nearby-rents',
    title: 'Rents next to large new apartment buildings',
    kind: 'Paper',
    author: 'Brian J. Asquith, Evan Mast and Davin Reed',
    year: '2023',
    url: 'https://ideas.repec.org/a/tpr/restat/v105y2023i2p359-375.html',
    locator:
      'Local Effects of Large New Apartment Buildings in Low-Income Areas, The Review of Economics and Statistics 105(2), pp. 359–375. The abstract reports both rent comparisons and the origins of people moving in.',
    finding:
      'The authors compare nearby apartments with those a little farther away or near sites where construction came later. They estimate that new market-rate housing in low-income areas reduced nearby rents by about 6% relative to those comparisons. They also find that more people moved in from low-income areas.',
    limit:
      'Rents may still have risen in cash terms. The estimate depends on how well the comparison streets capture what would have happened without the building. A newcomer’s previous neighborhood cannot establish that person’s income or whether an earlier tenant was displaced.',
    notes: ['housing-supply', 'rent-control', 'externalities'],
  },
  {
    id: 'nahrstedt-pets',
    title: 'Can an association ban three quiet indoor cats?',
    kind: 'Historical document',
    author: 'Supreme Court of California',
    year: '1994',
    url: 'https://law.justia.com/cases/california/supreme-court/4th/8/361.html',
    locator:
      'Nahrstedt v. Lakeside Village Condominium Assn., 8 Cal. 4th 361. See the complaint at pp. 367–368, the majority’s conclusion at p. 389 and Justice Arabian’s dissent from p. 390.',
    finding:
      'The owner said her cats stayed indoors and disturbed nobody. Under the California statute then in force, the majority assessed the recorded restriction across the development as a whole. It rejected a test based on the behavior of these particular pets and sent the case back for further proceedings.',
    limit:
      'Justice Arabian argued that the intrusion into the home outweighed the benefits of the rule. The majority applied a presumption to restrictions in a recorded declaration. The case supplies no general power for a board to add any rule it wants after a sale, and it does not describe current Czech law.',
    notes: ['private-zoning', 'ownership', 'consent'],
  },
  {
    id: 'shelley-enforcement',
    title: 'Who could stop a willing buyer and seller?',
    kind: 'Historical document',
    author: 'Supreme Court of the United States',
    year: '1948',
    url: 'https://supreme.justia.com/cases/federal/us/334/1/',
    locator:
      'Shelley v. Kraemer, 334 U.S. 1. Read pp. 13–14 on private agreements, pp. 18–20 on state intervention and pp. 22–23 on equal protection.',
    finding:
      'Black families bought homes from willing sellers. Other property owners sought to enforce racial restrictions against the buyers. The Supreme Court held that enforcement by state courts was state action denying the buyers equal protection under the Fourteenth Amendment. The origin of the covenant and the authority behind the order were separate questions.',
    limit:
      'The holding concerns judicial enforcement. To evaluate a proposal for private registries and courts, ask where these buyers could obtain a binding remedy if every local registry honored the restriction. The decision does not tell us how a competing registry would behave.',
    notes: ['private-zoning', 'discrimination', 'courts'],
  },
]
