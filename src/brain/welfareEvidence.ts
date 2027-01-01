import type { Evidence } from './archiveType.ts'

export const welfareEvidence: Evidence[] = [
  {
    id: 'review-science-funding',
    title: 'Does the age of potential patients steer drug development?',
    kind: 'Paper',
    author: 'Daron Acemoglu and Joshua Linn',
    year: '2004',
    url: 'https://ideas.repec.org/a/oup/qjecon/v119y2004i3p1049-1090..html',
    notes: ['research-grants', 'ip'],
    locator:
      'The Quarterly Journal of Economics 119(3), 2004, pp. 1049–1090. Published abstract on US market size and new molecular entities.',
    finding:
      'The authors use demographic changes to track potential demand. Larger potential markets attracted substantially more new drugs, including products with new molecular entities.',
    limit:
      'The study considers alternative explanations involving research technology and supply. Counting new products cannot establish whether the next research dollar would save more lives elsewhere.',
  },
  {
    id: 'reply-science-funding',
    title: 'Does using a vaccine today lead to better ones tomorrow?',
    kind: 'Paper',
    author: 'Amy Finkelstein',
    year: '2004',
    url: 'https://ideas.repec.org/a/oup/qjecon/v119y2004i2p527-564..html',
    notes: ['research-grants', 'public-goods'],
    locator:
      'The Quarterly Journal of Economics 119(2), 2004, pp. 527–564. Published abstract comparing gains from vaccination and from induced innovation.',
    finding:
      'Policies promoting existing vaccines were associated with 2.5 times as many trials for new vaccines. Estimated net gains from the extra innovation were slightly negative in several cases and large and positive in one.',
    limit:
      'A trial may fail or duplicate an existing treatment. The welfare comparison depends on what that trial costs and how much better a successful product would be.',
  },
  {
    id: 'review-income-security',
    title: 'Who finds work sooner when others can wait?',
    kind: 'Paper',
    author: 'Rafael Lalive, Camille Landais and Josef Zweimüller',
    year: '2015',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20131273',
    notes: ['unemployment-insurance', 'poverty'],
    locator:
      'American Economic Review 105(12), 2015, pp. 3564–3596. Published abstract on the Regional Extension Benefit Program in Austria.',
    finding:
      'Workers outside the extension in affected areas found jobs at higher rates, spent less time unemployed and faced less risk of long-term unemployment.',
    limit:
      'Faster hiring for one group can reflect a change in who gets a vacancy. To infer a gain in total employment we also need the outcome for eligible workers and the response of employers.',
  },
  {
    id: 'reply-income-security',
    title: 'How much of a higher prospective benefit reaches today’s pay?',
    kind: 'Paper',
    author: 'Simon Jäger, Benjamin Schoefer, Samuel Young and Josef Zweimüller',
    year: '2020',
    url: 'https://ideas.repec.org/a/oup/qjecon/v135y2020i4p1905-1963..html',
    notes: ['unemployment-insurance', 'monopsony'],
    locator:
      'The Quarterly Journal of Economics 135(4), 2020, pp. 1905–1963. Published abstract on workers employed before benefit changes.',
    finding:
      'Across four Austrian reforms the estimated wage response was less than one cent per additional dollar of unemployment benefits. The authors reject responses above three cents.',
    limit:
      'The study tests one route from a better fallback income to higher wages. It leaves open how extending the duration of eligibility affects other candidates for the same vacancy.',
  },
  {
    id: 'review-unpaid-care',
    title: 'Who watches the children of parents on call?',
    kind: 'Paper',
    author: 'Kristen Harknett, Daniel Schneider and Sigrid Luhr',
    year: '2022',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10634609/',
    notes: ['exploitation', 'opportunity-cost'],
    locator:
      'Social Problems 69(1), 2022, pp. 164–183. Author manuscript, Figure 1, estimates for children aged zero to nine.',
    finding:
      'In US retail and food service, estimated use of sibling care was 21% among parents with both on-call work and last-minute changes, against 16% among those with neither.',
    limit:
      'The survey compares different households at one point in time. Ready access to a sibling’s help might itself affect the kind of job a parent accepts.',
  },
  {
    id: 'reply-unpaid-care',
    title: 'What changed after Seattle adopted scheduling rules?',
    kind: 'Paper',
    author: 'Kristen Harknett, Daniel Schneider and Véronique Irwin',
    year: '2021',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8545454/',
    notes: ['opportunity-cost', 'workers'],
    locator:
      'Proceedings of the National Academy of Sciences 118(42), 2021, e2107828118. Figures 1B and 2, second year after implementation.',
    finding:
      'Relative to workers at the same companies elsewhere, the share reporting last-minute changes without extra pay fell by 13 percentage points and the share reporting good or very good sleep rose by 11 points.',
    limit:
      'Other changes specific to Seattle could affect the comparison. The ordinance combined several rules, and the surveys tracked workers’ sleep without measuring that of their relatives.',
  },
  {
    id: 'review-austerity-health',
    title: 'Did relatives spend longer caring after a cut in coverage?',
    kind: 'Paper',
    author:
      'Atsushi Miyawaki, Yasuki Kobayashi, Haruko Noguchi, Taeko Watanabe, Hideto Takahashi and Nanako Tamiya',
    year: '2020',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7291452/',
    notes: ['service-quality', 'welfare-comparisons'],
    locator:
      'BMC Geriatrics 20, 2020, article 207. Tables 2–3, matched samples before and after the Japanese reform of 2006.',
    finding:
      'Relative to caregivers for people with greater needs whose coverage was maintained at home, the share providing over three hours daily rose by 7.4 percentage points. The share reporting musculoskeletal symptoms rose by 4.7 points.',
    limit:
      'The surveys drew new samples each time. Changes in who could enter a nursing home may have altered the mix of relatives providing care at home.',
  },
  {
    id: 'reply-austerity-health',
    title: 'Can free personal care bring more relatives into caregiving?',
    kind: 'Paper',
    author: 'Sarah Karlsberg Schaffer',
    year: '2015',
    url: 'https://ideas.repec.org/a/wly/hlthec/v24y2015is1p104-117.html',
    notes: ['charity', 'service-quality'],
    locator:
      'Health Economics 24(S1), 2015, pp. 104–117. Published abstract comparing changes in informal care in Scotland and elsewhere in Britain.',
    finding:
      'Women became about six percentage points more likely to provide informal care. For both sexes, care hours shifted from both ends of the distribution toward the middle.',
    limit:
      'The estimate depends on comparable underlying trends. More people helping says little by itself about the total hours of work or the strain on the most involved relative.',
  },
]
