import type { Evidence } from './archiveType.ts'

export const cutsEvidence: Evidence[] = [
  {
    id: 'evidence-austerity-health',
    title: 'Emergency visits after English care cuts',
    kind: 'Paper',
    author: 'Rowena Crawford, George Stoye and Ben Zaranko',
    year: '2021',
    url: 'https://ifs.org.uk/journals/long-term-care-spending-and-hospital-use-among-older-population-england',
    locator:
      'Journal of Health Economics 78, 2021, article 102477. Published abstract via the Institute for Fiscal Studies, results for 2009–10 to 2017–18.',
    finding:
      'Using historical funding shares and national spending trends as an instrument, the authors attribute a quarter to half of the growth in emergency visits by people aged 65 and over to cuts in long-term care. Total hospital costs changed little.',
    limit:
      'The estimate depends on historical funding patterns having no other route to changing emergency use. Hospital spending leaves out unpaid family work.',
    notes: ['charity', 'service-quality'],
  },
  {
    id: 'contrast-austerity-health',
    title: 'Acute admissions across 132 English councils',
    kind: 'Paper',
    author: 'Paul Seamer and colleagues',
    year: '2019',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6501965/',
    locator:
      'BMJ Open 9, 2019, e024577. Methods and table 2, within-council estimates, April 2005 to March 2016.',
    finding:
      'A panel regression for residents aged 65 and over finds no significant association between changes in social care spending and emergency admissions. The estimated incidence rate ratio is 1.009 with a 95% confidence interval of 0.965 to 1.056.',
    limit:
      'People assessed and discharged without admission do not enter this outcome. Council averages can conceal losses for particular recipients.',
    notes: ['charity', 'service-quality'],
  },
  {
    id: 'evidence-austerity-inequality',
    title: 'When did income gaps widen during consolidation?',
    kind: 'Paper',
    author: 'Luca Agnello and Ricardo M. Sousa',
    year: '2014',
    url: 'https://ideas.repec.org/a/bla/revinw/v60y2014i4p702-726.html',
    locator:
      'Review of Income and Wealth 60(4), 2014, pp. 702–726. Abstract on a panel of 18 industrialized countries from 1978 to 2009.',
    finding:
      'The authors report rising income inequality during consolidation. Spending cuts tended to widen gaps, tax increases tended to narrow them and the estimates were larger following banking crises.',
    limit:
      'Crises affect income and the choice of policy together. The national estimates cannot identify a particular employer’s leverage or a deliberate attempt to discipline workers.',
    notes: ['inequality', 'workers', 'tax-incidence'],
  },
  {
    id: 'contrast-austerity-inequality',
    title: 'Can a smaller budget still protect low incomes?',
    kind: 'Paper',
    author: 'Jaejoon Woo, Elva Bova, Tidiane Kinda and Y. Sophia Zhang',
    year: '2017',
    url: 'https://link.springer.com/article/10.1057/s41308-016-0021-1',
    locator:
      'IMF Economic Review 65(2), 2017, pp. 273–307. Abstract on a panel of 17 OECD countries and selected cases.',
    finding:
      'Woo and colleagues identify unemployment as a channel for higher inequality. Their results suggest that progressive taxes and targeted transfers can offset part of the damage during wider spending reductions.',
    limit:
      'The study compares policy packages. It cannot establish that every eligible household receives the intended support or that protected income restores bargaining power.',
    notes: ['inequality', 'workers', 'unemployment-insurance'],
  },
  {
    id: 'evidence-austerity-slump',
    title: 'What followed deliberate deficit cuts?',
    kind: 'Paper',
    author: 'Jaime Guajardo, Daniel Leigh and Andrea Pescatori',
    year: '2014',
    url: 'https://ideas.repec.org/a/bla/jeurec/v12y2014i4p949-968.html',
    locator:
      'Journal of the European Economic Association 12(4), 2014, pp. 949–968. Abstract on policy documents and short-run outcomes in OECD economies.',
    finding:
      'The authors use policy records to isolate deficit cuts unrelated to expected economic conditions. They estimate contractions in private demand and GDP where conventional measures can suggest expansion.',
    limit:
      'Recorded motives help distinguish policy from automatic budget changes. They cannot rule out every simultaneous financial shock or identify the effect of each kind of cut.',
    notes: ['stimulus', 'recession'],
  },
  {
    id: 'contrast-austerity-slump',
    title: 'Does the composition of a multiyear plan matter?',
    kind: 'Paper',
    author: 'Alberto Alesina, Carlo Favero and Francesco Giavazzi',
    year: '2015',
    url: 'https://ideas.repec.org/a/eee/inecon/v96y2015is1ps19-s42.html',
    locator:
      'Journal of International Economics 96, supplement 1, 2015, pp. S19–S42. Abstract on simulations of 30 years of plans across 16 OECD countries.',
    finding:
      'Spending-based adjustments cost less output than tax-based plans in the simulations, particularly with lasting changes. The authors highlight different reactions of investment and business confidence.',
    limit:
      'A smaller output cost can still be a loss. Average results for entire plans cannot rank two individual services for the next budget.',
    notes: ['stimulus', 'public-debt', 'recession'],
  },
]
