import type { Evidence } from './archiveType.ts'

export const sovietEvidence: Evidence[] = [
  {
    id: 'war-income-path',
    title: 'How far did incomes recover under the New Economic Policy?',
    kind: 'Statistics',
    author: 'Andrei Markevich and Mark Harrison',
    year: '2011',
    url: 'https://warwick.ac.uk/fac/soc/economics/staff/mharrison/public/jeh2011_postprint.pdf',
    locator:
      'Journal of Economic History 71(3), authors’ manuscript, Table 6, Soviet interwar territory, percent column A.',
    finding:
      'Markevich and Harrison reconstruct net national income per person at 1913 market prices including military services. The low point in 1921 was followed by rapid recovery, still short of the prewar benchmark in 1927/28.',
    limit:
      'Selected calendar and economic years from the same reconstruction. War damage, disarmament, harvests and reform all changed, so the rebound cannot be assigned to one measure.',
    notes: ['transition', 'historical-comparison'],
    series: {
      unit: 'Real net national income per person, 1913 = 100',
      values: [
        ['1913', 100],
        ['1917', 76.8],
        ['1919', 40.5],
        ['1921', 37.2],
        ['1923/24', 62.6],
        ['1925/26', 88.5],
        ['1927/28', 96.9],
      ],
    },
  },
  {
    id: 'tank-production',
    title: 'How many tanks did Soviet factories build in 1942?',
    kind: 'Statistics',
    author: 'Mark Harrison',
    year: '2005',
    url: 'https://warwick.ac.uk/fac/soc/economics/staff/mharrison/public/totalwar2005.pdf',
    locator:
      'A World at Total War, author’s manuscript, Table 4, tank column, national production rows.',
    finding:
      'Harrison compiles national estimates of wartime manufacturing. Soviet plants produced almost four times as many tanks as German plants in 1942, despite the shock of invasion.',
    limit:
      'Factory output includes all fronts. It measures neither operational strength nor the number a different prewar policy would have produced.',
    notes: ['defense', 'historical-comparison'],
    series: {
      unit: 'Tanks produced in 1942, thousands',
      values: [
        ['USSR', 24.4],
        ['Germany', 6.2],
      ],
    },
  },
  {
    id: 'flight-order',
    title: 'What happened to villagers who left to find bread?',
    kind: 'Historical document',
    author: 'Ruslan Pyrih (ed.)',
    year: '2008',
    url: 'https://education.holodomor.ca/wp-content/uploads/2017/09/Pyrih-Holodomor-Book_ENG_June2011.pdf',
    locator:
      'Pyrih, Documents and Materials, HREC translation, nos. 50 and 54, pp. 40–41 and 44–45.',
    finding:
      'The 22 January 1933 order targeted mass departures from Ukraine and the North Caucasus. On 2 February Yagoda reported 24,961 detentions and 16,046 people returned to their places of residence for 22–30 January.',
    limit:
      'These are reported administrative counts. The disposition subtotals in the English text do not add exactly to the stated total. The report does not trace later survival.',
    notes: ['work-or-starve', 'historical-comparison'],
  },
  {
    id: 'yugoslav-firm-behavior',
    title: 'Did Yugoslav firms cut jobs when their products fetched more?',
    kind: 'Paper',
    author: 'Janez Prašnikar, Jan Svejnar, Dubravko Mihaljek and Vesna Prašnikar',
    year: '1994',
    url: 'https://ideas.repec.org/a/tpr/restat/v76y1994i4p728-41.html',
    locator:
      'Review of Economics and Statistics 76(4), pp. 728–741, abstract on enterprise data from the 1970s and 1980s.',
    finding:
      'A model with management, workers and public authorities suggests firms cared about both wages and jobs. A direct test found no statistically significant employment response to output price changes, challenging the prediction of falling employment as prices rose.',
    limit:
      'A noisy estimate is compatible with several responses. The firms operated under social ownership and political constraints that a voluntary cooperative need not share.',
    notes: ['market-socialism', 'workers', 'participation'],
  },
]
