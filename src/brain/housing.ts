import type { Note } from './types.ts'

export const housingNotes: Note[] = [
  {
    id: 'rent-control',
    title: 'Can rent control help current tenants but hurt newcomers?',
    topic: 'Economics',
    level: 'Beginner',
    tags: ['Rent control', 'Tenants', 'Housing'],
    claim:
      'Yes. Keeping a lease can save a family a disruptive move. A family looking for its first flat needs an opening. Even if every building stays put, more renewals can mean fewer openings this year.',
    objection:
      'Staying near my job and my child’s school is the point. Why count the move we avoided as a social loss?',
    reply:
      'Count it as a benefit to your household. Separately, count how long new applicants search and what alternatives they can afford. Compare a cap with long leases, indexed increases agreed in advance and targeted insurance. Which protects a family after a shock without making [[housing-supply|new supply]] harder to obtain?',
    limit:
      'Reducing the number of openings says nothing by itself about the value of stability. Nor can an accounting identity tell us how many landlords would sell or build under a specific law.',
    next: [
      ['housing-supply', 'How could a flat I can’t afford help me?'],
      ['czech-housing', 'Is housing getting less affordable in Czechia?'],
      ['private-zoning', 'Could a private neighborhood ban affordable housing?'],
    ],
    readings: ['rent-control', 'housing-supply', 'czech-housing'],
    simulator: 'rental-access',
    proof: 'Housing.more_stock_fewer_openings',
  },
  {
    id: 'housing-supply',
    title: 'How could a flat I can’t afford help me?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['New construction', 'Housing', 'Moving chains'],
    claim:
      'A household moving into a new flat can leave a cheaper one behind. Someone moving into that flat can vacate another. The chain can cross income groups even if nobody on your street buys the new flat.',
    objection:
      'My block lost cheap homes to make way for expensive ones. A chain somewhere across the city does little for the families forced to move today.',
    reply:
      'Subtract demolished homes, follow the original tenants and compare nearby rents with similar streets where completion came later. A chain can also end with a household moving from abroad. Check [[rent-control|who can actually move in]] and at what rent.',
    limit:
      'Following addresses measures moves. It takes a separate comparison to establish how rents would have changed without construction, or how much the displaced households lost.',
    next: [
      ['rent-control', 'Can rent control help current tenants but hurt newcomers?'],
      ['private-zoning', 'Could a private neighborhood ban affordable housing?'],
      ['czech-housing', 'Is housing getting less affordable in Czechia?'],
    ],
    readings: ['housing-supply', 'rent-control', 'private-zoning'],
    simulator: 'rental-access',
    proof: 'Housing.flow_balance',
  },
  {
    id: 'czech-housing',
    title: 'Is housing getting less affordable in Czechia?',
    topic: 'Economics',
    level: 'Intermediate',
    tags: ['Czech housing', 'Affordability', 'Prague'],
    claim:
      'It depends on whose budget you mean. A buyer in Prague faces a purchase price and borrowing costs. A long-term tenant faces a monthly bill. A national average can fall while a growing share of households report serious difficulty.',
    objection:
      'If households spend a smaller share of their income on housing, how could the crisis be getting worse?',
    reply:
      'Suppose one household’s share falls from 20% to 10% and another’s rises from 29% to 31%. Their simple average falls, yet one now crosses a 30% threshold. For the Czech figures, separate measured spending from reported strain and compare [[housing-supply|new arrivals]] with established households.',
    limit:
      'The two budgets are illustrative. A survey response about burden is a personal assessment. A fixed spending threshold and a mortgage affordability test answer different questions.',
    next: [
      ['housing-supply', 'How could a flat I can’t afford help me?'],
      ['rent-control', 'Can rent control help current tenants but hurt newcomers?'],
      ['inequality', 'Does a wider income gap imply greater poverty?'],
    ],
    readings: ['czech-housing', 'housing-supply', 'rent-control'],
  },
  {
    id: 'private-zoning',
    title: 'Could a private neighborhood ban affordable housing?',
    topic: 'Law',
    level: 'Advanced',
    tags: ['Deed restrictions', 'Homeowners associations', 'Housing'],
    claim:
      'Yes. A one-dwelling-per-lot restriction can rule out a cheaper duplex without ever mentioning income. A property-rights defense must identify who acquired that power and how far it extends.',
    objection:
      'Every feasible site near the station carries the same restriction. How does the freedom to buy elsewhere help someone who needs that train to get to work?',
    reply:
      'It may offer no practical alternative. Trace the grant on each parcel. Distinguish an owner who sold a development right from one facing a later neighborhood vote. Then test whether an outsider could buy a release or appeal to [[courts|another court]] without the association’s permission.',
    limit:
      'A valid title history would answer one objection. It would leave the exclusion of lower-income renters, the cost of exit and the possibility of discrimination to be assessed separately.',
    next: [
      ['housing-supply', 'How could a flat I can’t afford help me?'],
      ['discrimination', 'Can discrimination persist among competing landlords?'],
      ['consent', 'What counts as consent to a neighborhood rule?'],
    ],
    readings: ['private-zoning', 'housing-supply', 'exclusion'],
  },
]
