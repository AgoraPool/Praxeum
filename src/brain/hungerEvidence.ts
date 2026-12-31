import type { Evidence } from './archiveType.ts'

export const hungerEvidence: Evidence[] = [
  {
    id: 'evidence-irish-famine',
    title: 'When Irish relief wages fell behind food prices',
    kind: 'Historical study',
    author: 'Pat McGregor',
    year: '2004',
    url: 'https://ideas.repec.org/a/eso/journl/v35y2004i2p219-239.html',
    locator: 'The Economic and Social Review 35(2), 2004, pp. 219–239. Abstract on wage adjustment.',
    finding:
      'McGregor’s model estimates a four-week lag in public works pay adjustments and an incomplete response to price changes.',
    limit:
      'The estimated wage rule cannot establish how many deaths faster payment or direct food relief would have prevented.',
    notes: ['poverty', 'historical-comparison'],
  },
  {
    id: 'contrast-irish-famine',
    title: 'Could the poorest Irish families afford to leave?',
    kind: 'Historical study',
    author: 'Cormac Ó Gráda and Kevin H. O’Rourke',
    year: '1997',
    url: 'https://ideas.repec.org/a/cup/ereveh/v1y1997i01p3-25_00.html',
    locator:
      'European Review of Economic History 1(1), 1997, pp. 3–25. Abstract on cross-county migration and mortality.',
    finding:
      'Richer Irish counties had more emigrants per death than poorer ones. The authors interpret this as evidence that poverty restricted access to emigration as relief.',
    limit:
      'County comparisons cannot isolate the survival effect of a ticket from differences in local deprivation and migrant networks.',
    notes: ['poverty', 'immigration'],
  },
  {
    id: 'evidence-bengal-famine',
    title: 'What was in Bengal’s rice stores?',
    kind: 'Historical study',
    author: 'Peter Bowbrick',
    year: '1986',
    url: 'https://www.bowbrick.org.uk/publications/Bowbrick%201986%20The%20Causes%20of%20Famine%20FP.pdf',
    locator: 'Food Policy 11(2), 1986, pp. 105–124. See pp. 111–114 on crop forecasts and stock carryover.',
    finding:
      'Bowbrick reexamines the supply comparison between 1941 and 1943. Uncertain opening stocks and errors in crop estimates could change which year had more food available.',
    limit:
      'The critique cannot reconstruct all missing stocks or rule out a collapse in purchasing power among vulnerable occupations.',
    notes: ['speculation', 'poverty'],
  },
  {
    id: 'contrast-bengal-famine',
    title: 'Was 1943 an agricultural drought?',
    kind: 'Historical study',
    author: 'Vimal Mishra et al.',
    year: '2019',
    url: 'https://doaj.org/api/articles/8f2d9a984ed14519b6991363533b5f42',
    locator: 'Geophysical Research Letters 46(4), 2019, pp. 2075–2083. Abstract in the DOAJ record.',
    finding:
      'Using station data and simulated soil moisture, Mishra and colleagues link five of six major Indian famines to drought. The 1943 famine is the exception.',
    limit:
      'A soil moisture test cannot measure cyclone damage, plant disease, rice inventories or a household’s ability to buy food.',
    notes: ['speculation', 'historical-comparison'],
  },
  {
    id: 'evidence-factory-childhood',
    title: 'Children missing from British factory employment counts',
    kind: 'Historical study',
    author: 'Xuesheng You and Alexander Tertzakian',
    year: '2026',
    url: 'https://ideas.repec.org/a/bla/ehsrev/v79y2026i1p163-188.html',
    locator: 'Economic History Review 79(1), 2026, pp. 163–188. Abstract on linked factory and census records.',
    finding:
      'Linking cotton mill records to the 1851 census, You and Tertzakian estimate that the census undercounted children’s factory employment by about one third.',
    limit:
      'A child remains in the employment count after a cut in hours. The study cannot by itself rule out gains from shorter shifts.',
    notes: ['neglect', 'factory-wages', 'school-choice'],
  },
  {
    id: 'contrast-factory-childhood',
    title: 'When canneries switched to adult labor',
    kind: 'Historical study',
    author: 'Martin Brown, Jens Christiansen and Peter Philips',
    year: '1992',
    url: 'https://ideas.repec.org/a/cup/buhirw/v66y1992i04p723-770_06.html',
    locator: 'Business History Review 66(4), 1992, pp. 723–770. Abstract on US fruit and vegetable canning.',
    finding:
      'Across states and over time, demand for adult workers rose with technological change. Employment and school laws still restricted child labor in plants using older methods.',
    limit:
      'The relative importance of law and technology in one industry cannot establish which mattered more for every child or sector.',
    notes: ['neglect', 'factory-wages', 'automation'],
  },
  {
    id: 'evidence-industrial-wages',
    title: 'How much more could working families buy?',
    kind: 'Historical study',
    author: 'Charles H. Feinstein',
    year: '1998',
    url: 'https://doi.org/10.1017/S0022050700021100',
    locator: 'The Journal of Economic History 58(3), 1998, pp. 625–658. Abstract on adjusted real earnings.',
    finding:
      'Feinstein estimates less than a 15% improvement for the average working-class family from the 1780s to the 1850s after adjusting for unemployment, dependants and urban costs.',
    limit:
      'Family purchasing power cannot establish how national income was divided between labor and capital or what happened to any one occupation.',
    notes: ['factory-wages', 'inequality'],
  },
  {
    id: 'contrast-industrial-wages',
    title: 'Did workers lose a share of national income?',
    kind: 'Historical study',
    author: 'Nicholas Crafts',
    year: '2022',
    url: 'https://ideas.repec.org/a/oup/oxecpp/v74y2022i1p1-13..html',
    locator:
      'Oxford Economic Papers 74(1), 2022, pp. 1–13. Abstract on consumption earnings and product wages.',
    finding:
      'Crafts finds that the purchasing power of earnings rose more slowly than productivity. At output prices, wages broadly kept pace and labor’s share changed little.',
    limit:
      'A stable aggregate share can coexist with longer working hours, costly housing and very different gains across households.',
    notes: ['factory-wages', 'inequality', 'exploitation'],
  },
  {
    id: 'evidence-carbon-growth',
    title: 'Why did emissions fall in 18 developed economies?',
    kind: 'Paper',
    author: 'Corinne Le Quéré et al.',
    year: '2019',
    url: 'https://www.nature.com/articles/s41558-019-0419-7',
    locator: 'Nature Climate Change 9, 2019, pp. 213–217. Abstract on emissions trends in 2005–15.',
    finding:
      'Renewables displaced fossil fuels and energy use declined, partly because GDP growth slowed. Global fossil and industrial carbon dioxide emissions rose by an average of 2.2% per year.',
    limit:
      'The authors selected economies with falling emissions. The sample cannot show how commonly growth and falling emissions coincide or isolate policy effects from correlations.',
    notes: ['pollution', 'externalities', 'historical-comparison'],
  },
  {
    id: 'contrast-carbon-growth',
    title: 'How far did green growth fall short of a carbon budget?',
    kind: 'Paper',
    author: 'Jefim Vogel and Jason Hickel',
    year: '2023',
    url: 'https://europepmc.org/article/MED/37673546',
    locator:
      'The Lancet Planetary Health 7(9), 2023, pp. e759–e769. Abstract, methods and findings for 2013–19.',
    finding:
      'Eleven high-income countries combined growth with lower consumption-based carbon dioxide emissions. Extending those rates implies more than 220 years on average for a 95% cut.',
    limit:
      'Actual rates may change. The authors’ division of the remaining global budget reflects equity assumptions beyond the Paris Agreement’s numerical temperature goals.',
    notes: ['pollution', 'externalities', 'historical-comparison'],
  },
]
