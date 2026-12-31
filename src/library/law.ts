import type { Article } from './types'

export const law: Article[] = [
  {
    id: 'restitution',
    title: 'Can restitution replace punishment?',
    summary:
      'A stolen toolbox puts the case for repayment first and reveals the limits of a money award.',
    topic: 'Law',
    level: 'Intermediate',
    kind: 'Argument',
    tags: [
      'restitution',
      'punishment',
      'restorative justice',
      'criminal law',
      'Randy Barnett',
      'Murray Rothbard',
    ],
    answer:
      'Restitution can give victims an immediate remedy and sometimes justify ending a case without further punishment. Repayment alone leaves open how to deter profitable theft, respond to deliberate violence and protect people at continuing risk.',
    sections: [
      {
        heading: 'Who gets the next $500?',
        paragraphs: [
          'A carpenter loses a $500 toolbox to theft. By the time the thief is caught, the tools have been sold. She has spent $80 renting replacements and lost a day of work. The thief has $500 left. Should that money go to the treasury as a fine or to the carpenter so she can get back to work?',
          'Restitution means returning property or compensating the person who suffered the loss. The case for giving her priority is straightforward. The thief created a specific obligation to her, and paying a fine leaves it unmet. Even $500 paid directly to her would leave a dispute about rental costs and earnings. Receipts and a canceled work order could help establish what she lost.',
        ],
      },
      {
        heading: 'Two libertarian answers',
        paragraphs: [
          'Randy Barnett argued for replacing punishment with enforced restitution. On that view, once the wrongdoer has fully repaired the wrong, anyone seeking to inflict an additional burden owes a separate justification. A critic can ask what full repair means. An accidental loss and a calculated betrayal might cost the same amount, yet only one calls for an acknowledgment of deliberate wrongdoing. [1]',
          'Murray Rothbard gives restitution priority but treats it as the first part of a possible penalty. In a theft case, he would allow an additional loss corresponding to what the thief took. He treats proportionality as a ceiling and lets the victim forgive the penalty. He also contemplates compulsory labor to repay a debt. That raises a further question for a theory of self-ownership. How much control over future work can a person forfeit by committing a wrong? [2]',
        ],
      },
      {
        heading: 'Would theft still pay?',
        paragraphs: [
          'Suppose a thief keeps $500 if undetected and returns exactly $500 if caught. With a one-in-four chance of detection, the expected gain is $375. Three times out of four the thief keeps $500, and one time out of four the gain is zero. This example assumes a person who cares only about expected money, faces no other costs and can repay.',
          'That arithmetic challenges a rule limited to returning the proceeds. It tells us little about the right sentence. Increasing detection, compensating additional losses and imposing a further penalty would each change the calculation. A theory of justice still has to explain which burdens someone may rightfully impose. [1] [2]',
        ],
      },
      {
        heading: 'What victims actually receive',
        paragraphs: [
          'US federal law requires restitution for certain offenses, often alongside other penalties. Collection poses a serious obstacle. At the end of fiscal year 2016, federal prosecutors identified $100 billion of $110 billion in outstanding restitution as uncollectible because offenders could not pay. Those figures describe dollars still owed across cases. They cannot tell us what fraction of victims received some payment. [3] [4]',
          'Restorative justice conferences offer another way to address harm. Willing victims and offenders meet to discuss what happened and how to repair it. A Campbell review of ten randomized studies found greater victim satisfaction and a modest average reduction in repeat offending. Effects on offending were strongest when conferences supplemented conventional proceedings. The studies tested meetings among willing participants, leaving the effect of repayment alone unresolved. [5]',
          'For the carpenter, a defensible starting point is to recover the tools or their value, document the remaining losses and let her decide whether to meet the offender. If the thief has threatened her, immediate protection deserves its own hearing. A paid invoice cannot establish that the threat has passed.',
        ],
      },
    ],
    sources: [
      {
        author: 'Zachary Hoskins and Antony Duff',
        title: 'Legal Punishment',
        year: '2024',
        url: 'https://plato.stanford.edu/archives/fall2024/entries/legal-punishment/',
        note: 'Stanford Encyclopedia of Philosophy, sections 3–7. Includes Barnett’s 1977 proposal and the distinction between repairing harm and answering a wrong.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'Punishment and Proportionality',
        year: '1982',
        url: 'https://mises.org/mises-daily/punishment-and-proportionality',
        note: 'Chapter 13 of The Ethics of Liberty, reprinted in 2014. See the theft example, forgiveness and compulsory repayment.',
      },
      {
        author: 'United States Congress',
        title: 'Mandatory Restitution to Victims of Certain Crimes, 18 USC § 3663A',
        year: '1996, as amended',
        url: 'https://www.law.cornell.edu/uscode/text/18/3663A',
        note: 'Subsections (a)–(c) specify the duty to order restitution, categories of loss, covered offenses and exceptions.',
      },
      {
        author: 'US Government Accountability Office',
        title:
          'Federal Criminal Restitution — Most Debt Is Outstanding and Oversight of Collections Could Be Improved',
        year: '2018',
        url: 'https://www.gao.gov/products/gao-18-203',
        note: 'GAO-18-203, highlights and findings on collection of outstanding federal restitution debt.',
      },
      {
        author: 'Heather Strang and colleagues',
        title: 'Restorative Justice Conferencing Using Face-to-Face Meetings of Offenders and Victims',
        year: '2013',
        url: 'https://www.campbellcollaboration.org/review/restorative-justice-conferencing-recidivism-victim-satisfaction/',
        note: 'Campbell systematic review of ten randomized studies in the UK, Australia and the US. The summary describes consent and follow-up.',
      },
    ],
    related: ['courts', 'nap', 'ownership'],
  },
  {
    id: 'pollution',
    title: 'How would private law handle pollution?',
    summary:
      'A cement plant tests the case for protecting clean air through property rights and lawsuits.',
    topic: 'Law',
    level: 'Advanced',
    kind: 'Critique',
    tags: [
      'air pollution',
      'environment',
      'nuisance',
      'property rights',
      'externalities',
      'Ronald Coase',
      'Murray Rothbard',
    ],
    answer:
      'An injured neighbor could sue the polluter for damages or seek an order stopping the emissions. That approach has real force when one plant causes visible harm. Diffuse pollution makes it harder to identify the responsible parties, divide liability and prevent damage in time.',
    sections: [
      {
        heading: 'The dust on the windowsill',
        paragraphs: [
          'A cement plant begins operating beside a row of houses. Each morning a gray film covers the windowsills. The owners need to establish where the dust came from, what it interferes with and what a court should do. Wind records, samples collected upwind and downwind, and a comparison with days when the plant shuts down could help distinguish cement dust from road dust.',
          'Private law governs claims between parties, including claims that a neighbor has unreasonably interfered with the use of land. Lawyers call that kind of interference a private nuisance. A public court can hear such a suit. Whether competing private courts could enforce the same rights is a further institutional question.',
        ],
      },
      {
        heading: 'What counts as an invasion?',
        paragraphs: [
          'Murray Rothbard proposes strict liability for proven invasions. A factory could take great care and still owe a remedy. He also demands proof of causation beyond a reasonable doubt. He treats perceptible pollution that invades another’s property differently from an invisible crossing, such as low-level radiation, for which he requires demonstrable harm. These are his proposed rules for a libertarian legal order. [1]',
          'The order of arrival matters to him. If emissions reached previously unowned land before anyone settled there, he argues the first user could acquire a limited right to continue that particular use, called an easement. Increasing the emissions raises a fresh question. A critic might ask why sending smoke over land should count as taking possession of a right over it, especially when the damage takes decades to discover. [1]',
        ],
      },
      {
        heading: 'A court faced this choice',
        paragraphs: [
          'In Boomer v. Atlantic Cement Co., neighboring owners complained of dirt, smoke and vibration from a New York plant. A trial court found a nuisance. In 1970 the state’s highest court directed the lower court to issue an injunction that the company could lift by paying permanent damages for present and future economic losses to the plaintiffs’ property. [2]',
          'The majority weighed the cost of closing a large operation and the limited reach of one lawsuit. Judge Jasen dissented in part. He would have given the company 18 months to abate the nuisance before the injunction took effect. His objection gets to the heart of the dispute. If the owner never agreed to sell the right to clean air, why should the factory be able to buy it at a price set by a judge? [2]',
        ],
      },
      {
        heading: 'Bargaining has a cost',
        paragraphs: [
          'Suppose a filter costs $60,000 and would prevent $100,000 of harm. If the plant can legally emit, neighbors could together offer $70,000 for the filter and still come out ahead. If they can halt emissions, the plant might install the filter at its own expense to stay open. The legal entitlement changes who pays even when both paths produce a filter.',
          'Now give 2,000 households a share of the harm. Some will wait for others to pay. Others may dispute the measurements. If organizing and enforcing the deal costs more than the $40,000 surplus, a mutually beneficial agreement can disappear. Ronald Coase emphasized comparing institutions with these costs included. [3]',
        ],
      },
      {
        heading: 'When no single chimney explains the damage',
        paragraphs: [
          'Rothbard would apportion responsibility among independent emitters according to the harm each caused. That protects defendants against paying for a stranger’s conduct. It can also leave a community exposed when scientists can measure a regional hazard more reliably than they can trace one illness to one plant. [1]',
          'The US Acid Rain Program offers a comparison. It capped sulfur dioxide emissions from power plants and allowed trading of emission allowances. The EPA reports that wet sulfate deposition, an indicator of acid rain, fell by more than 70% between 1989–1991 and 2020–2022. Other rules and energy markets changed too. The trend cannot isolate the effect of trading or settle what a lawsuit would have achieved. A cap addresses total emissions. A neighbor still needs a way to seek repair for a particular loss. [4] [5]',
        ],
      },
    ],
    sources: [
      {
        author: 'Murray N. Rothbard',
        title: 'Law, Property Rights, and Air Pollution',
        year: '1982',
        url: 'https://mises.org/articles-interest/law-property-rights-and-air-pollution',
        note: 'Cato Journal 2(1), pp. 55–99. See the sections on strict causality, prior use, nuisance and separate torts.',
      },
      {
        author: 'New York Court of Appeals',
        title: 'Boomer v. Atlantic Cement Co.',
        year: '1970',
        url: 'https://www.nycourts.gov/reporter/archives/boomer_atlantic.htm',
        note: '26 NY2d 219. The majority and Judge Jasen’s partial dissent explain the competing remedies.',
      },
      {
        author: 'Ronald H. Coase',
        title: 'The Institutional Structure of Production',
        year: '1991',
        url: 'https://www.nobelprize.org/prizes/economic-sciences/1991/coase/lecture/',
        note: 'Prize lecture revisiting The Problem of Social Cost and the importance of positive transaction costs.',
      },
      {
        author: 'US Environmental Protection Agency',
        title: 'Acid Rain Program',
        year: '2026',
        url: 'https://www.epa.gov/acidrain/acid-rain-program',
        note: 'Overview of the sulfur dioxide cap, allowance trading and the distinct rules for nitrogen oxides.',
      },
      {
        author: 'US Environmental Protection Agency',
        title: 'Acid Rain Program Results',
        year: '2026',
        url: 'https://www.epa.gov/acidrain/acid-rain-program-results',
        note: 'Deposition monitoring and the contributions of overlapping power sector programs and changes in energy production.',
      },
    ],
    related: ['nap', 'courts', 'public-goods'],
  },
]
