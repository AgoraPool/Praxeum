import type { Evidence } from './archiveType.ts'

export const tenureEvidence: Evidence[] = [
  {
    id: 'review-india-industry',
    title: 'What could Bengal’s weavers still negotiate?',
    kind: 'Paper',
    author: 'Om Prakash',
    year: '2007',
    url: 'https://www.cambridge.org/core/journals/modern-asian-studies/article/from-negotiation-to-coercion-textile-manufacturing-in-india-in-the-eighteenth-century/9ECA84ADA531FC112E225221E773267D',
    locator: 'Modern Asian Studies 41(6), 2007, pp. 1331–1368, abstract.',
    finding:
      'Prakash compares procurement before and after the East India Company acquired political authority. His account finds coercion of merchants and weavers, particularly in Bengal, while questioning the scale of industrial ruin.',
    limit:
      'The evidence on bargaining cannot identify how much income weavers lost across India or how many looms stopped working.',
    notes: ['trade-shock', 'historical-comparison', 'tariffs'],
  },
  {
    id: 'reply-india-industry',
    title: 'Who risks losing the advance?',
    kind: 'Paper',
    author: 'Rachel Kranton and Anand V. Swamy',
    year: '2008',
    url: 'https://www.aeaweb.org/articles?id=10.1257/aer.98.3.967',
    locator: 'American Economic Review 98(3), 2008, pp. 967–989, abstract.',
    finding:
      'A model applied to colonial Bengal examines both a producer’s failure to deliver and an exporter’s or agent’s failure to pay. Securing delivery can leave the producer vulnerable to the buyer.',
    limit:
      'The model gives a reason to finance and monitor production. It cannot establish that an artisan could refuse a particular advance.',
    notes: ['trade-shock', 'historical-comparison', 'tariffs'],
  },
  {
    id: 'review-irish-famine',
    title: 'Can Irish counties reveal the effect of British land policy?',
    kind: 'Paper',
    author: 'Peter M. Solar',
    year: '2015',
    url: 'https://ideas.repec.org/a/sae/ieshis/v42y2015i1p62-75.html',
    locator: 'Irish Economic and Social History 42(1), 2015, pp. 62–75, abstract.',
    finding:
      'Solar argues that small differences within Ireland could hide causes shared across counties. He identifies an untested link between earlier changes in landownership and subsequent development.',
    limit:
      'This is a methodological critique of pre-famine comparisons. It supplies no count of farms consolidated under the later relief rule.',
    notes: ['poverty', 'charity', 'historical-comparison'],
  },
  {
    id: 'reply-irish-famine',
    title: 'Did a loan fund help farmers weather the blight?',
    kind: 'Paper',
    author: 'Tyler Beck Goodspeed',
    year: '2016',
    url: 'https://ideas.repec.org/a/eee/deveco/v121y2016icp258-277.html',
    locator: 'Journal of Development Economics 121, 2016, pp. 258–277, abstract.',
    finding:
      'Among badly affected districts, those with a loan fund experienced smaller relative population declines and built up greater livestock reserves during and immediately after the famine.',
    limit:
      'Fund access could track other advantages. District totals cannot tell us whether tenants who applied for food kept their leases.',
    notes: ['poverty', 'charity', 'historical-comparison'],
  },
  {
    id: 'review-labor-tax',
    title: 'How much did paving add to property values?',
    kind: 'Paper',
    author: 'Marco Gonzalez-Navarro and Climent Quintana-Domeque',
    year: '2016',
    url: 'https://ideas.repec.org/a/tpr/restat/v98y2016i2p254-267.html',
    locator: 'Review of Economics and Statistics 98(2), 2016, pp. 254–267, abstract.',
    finding:
      'The authors randomly assigned residential streets in Mexico to receive paving. They estimate that the gain reflected in property values roughly matched construction costs.',
    limit:
      'Asset values measure gains to owners. A tenant’s position also depends on rent changes, moving costs and savings on transport. The setting is urban Mexico.',
    notes: ['tax-incidence', 'taxation', 'roads'],
  },
  {
    id: 'reply-labor-tax',
    title: 'Did economic activity move when African railways declined?',
    kind: 'Paper',
    author: 'Remi Jedwab and Alexander Moradi',
    year: '2016',
    url: 'https://ideas.repec.org/a/tpr/restat/v98y2016i2p268-284.html',
    locator: 'Review of Economics and Statistics 98(2), 2016, pp. 268–284, abstract.',
    finding:
      'Over a century of railway and city data from Ghana and other African countries shows persistent effects on where economic activity took place, even after roads expanded and railways declined.',
    limit:
      'The data concern railways and cities. They cannot establish rents paid by the families ordered to build French colonial roads.',
    notes: ['tax-incidence', 'taxation', 'roads'],
  },
]
