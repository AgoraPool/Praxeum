import type { Evidence } from './archiveType.ts'

export const exitEvidence: Evidence[] = [
  {
    id: 'exit-neighbors',
    title: 'How far do the benefits of local government travel?',
    kind: 'Paper',
    author: 'Daron Acemoglu, Camilo García-Jimeno and James A. Robinson',
    year: '2015',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.20140044',
    locator: 'American Economic Review 105(8), pp. 2364–2409, published abstract.',
    finding:
      'The authors use variation in colonial administration and royal roads to estimate a model of Colombian municipalities. Spillovers account for about half the estimated effect of expanding local state capacity before allowing neighboring governments to respond.',
    limit:
      'The estimate depends on how historical infrastructure affects present development. It cannot say which services a voluntary association could replace.',
    notes: ['transition', 'tax-capacity'],
  },
  {
    id: 'exit-property',
    title: 'Which Czechoslovak assets followed the border?',
    kind: 'Historical document',
    author: 'Federálne zhromaždenie ČSFR',
    year: '1992',
    url: 'https://static.slov-lex.sk/static/SK/ZZ/1992/541/vyhlasene_znenie.html',
    locator: 'Constitutional Act 541/1992 Zb., articles 2–7, original Slovak version.',
    finding:
      'Domestic federal real estate went to the republic where it stood. The general fallback divided assets two to one in favor of the Czech Republic. Specific liabilities and agreements with creditors could change how borrowing was assigned.',
    limit:
      'The statute sets rules. It provides neither a final valuation of both shares nor evidence that all residents consented.',
    notes: ['secession', 'public-debt', 'transition'],
  },
]
