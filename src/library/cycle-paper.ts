import type { Article } from './types'

export const cyclePaper: Article = {
  id: 'cycle-paper',
  title: 'When does cheap credit mislead investors?',
  summary: 'A sawmill’s refinancing decision puts the Austrian account of booms and busts to the test.',
  topic: 'Economics',
  level: 'Academic',
  kind: 'Paper',
  tags: [
    'Austrian business cycle theory',
    'ABCT',
    'Mises',
    'Hayek',
    'Credit',
    'Capital theory',
    'Saving',
    'Recession',
    'Interest rates',
  ],
  answer:
    'Cheap credit can induce firms to start projects that compete for the same scarce resources. The Austrian theory explains one way those plans can unravel. To explain a general recession, it must also show why mistakes cluster and losses spread.',
  sections: [
    {
      heading: 'Two ways to finance a longer wait',
      paragraphs: [
        'A sawmill is considering a new kiln. It will take two years to build and test. In the meantime the contractors need timber, electricians and meals. The bank has just cut its lending rate. What has changed about the economy’s ability to provide those things?',
        'Suppose households choose to defer some consumption. They postpone renovations and save the money. Builders and materials become available for other work. If these resources suit the kiln project, the mill can hire them while households wait for more goods later. A lower borrowing rate can help coordinate that change in timing. This is the role of voluntary saving in Hayek’s account. [1]',
        'Now suppose banks expand lending on easier terms while households still plan their renovations. The mill can bid for electricians, but its loan creates no additional electricians. Near capacity, competing plans may require more labor at the same dates than workers can supply. Wages rise, schedules slip and some customers or investors give way. With unemployed electricians or readily available imports, the same conflict could be much smaller. [2] [3]',
        'The contrast concerns what people intend to consume and invest before prices and incomes adjust. In a closed economy, measured saving and investment still agree after the fact. That accounting equality cannot tell us whether the original plans were mutually feasible.',
      ],
    },
    {
      heading: 'Why the shape of capital matters',
      paragraphs: [
        'The mill can sell a stack of dry lumber to any of several local builders. Its half-built kiln would be much harder to sell or move. Hayek distinguished capital goods that have many uses from those tied to particular production stages. A delay in one essential component can sharply reduce the usefulness of the rest. [1]',
        'Mises called investment in the wrong lines malinvestment. His example is a builder who lays foundations for a larger structure than the available materials can complete. The economic loss depends on what could have been built instead, how much can be salvaged and whether finishing still makes sense once the mistake is known. A project can be worth completing today even if starting it was a mistake. [2]',
      ],
    },
    {
      heading: 'A refinancing surprise in numbers',
      paragraphs: [
        'Isolate the financing risk. Suppose the mill borrows $100 today for a project that pays $110 after two years, net of operating costs. It borrows for one year at 4% and plans to refinance the entire $104 due at the end of year one. Ignore taxes, fees and default.',
        'At another 4%, the final payment is $108.16. The mill keeps $1.84. An unexpected renewal rate of 12% raises the payment to $116.48, leaving a $6.48 shortfall. The break-even renewal rate is $110 divided by $104, minus one, or about 5.77%.',
        'If the manager knew from the outset that renewal would cost 12%, the loss was foreseeable. A two-year fixed loan at 4% compounded annually would remove this particular exposure. It would still leave the mill exposed to electricians becoming scarce. The arithmetic isolates a financing channel. It gives no evidence about what caused either rate or how accurately managers forecast it.',
      ],
    },
    {
      heading: 'Three challenges to the causal story',
      paragraphs: [
        'Which rate is too low? Falling rates can reflect increased saving, weaker prospects for investment, lower expected inflation or a smaller risk premium. Piero Sraffa raised a deeper objection to a single natural rate. When relative prices change, a loan measured in wheat can carry a different return in wheat from a loan measured in steel. A claim that credit is underpriced needs a benchmark with a specified unit, maturity and risk. [4]',
        'Why would many firms make the same mistake? Shared lending terms and optimistic beliefs about refinancing can create common exposure. Yet experienced borrowers can demand fixed rates, hedge, stage construction or wait. An explanation of a particular boom needs evidence that firms actually shared vulnerable plans. Learning that their investments later lost money does not establish what they expected.',
        'Why would a correction spread? Paul Krugman asks why moving workers back from investment industries should cause mass unemployment when the earlier movement into those industries apparently did not. Specialized machinery and costly retraining can explain some delay. A convincing account of falling employment across many industries needs more. Falling collateral values can restrict borrowing, and losses at banks can curtail lending even to viable firms. Bernanke and Gertler describe these distinct channels of credit transmission. They can amplify a production mismatch or transmit an entirely different shock. [5] [6]',
      ],
    },
    {
      heading: 'What the historical evidence can establish',
      paragraphs: [
        'Schularick and Taylor studied 14 countries from 1870 to 2008 and found that rapid credit growth predicted financial crises. Jordà, Schularick and Taylor examined more than 200 recessions in 14 advanced economies over the same period. More credit-intensive expansions tended to precede deeper recessions and slower recoveries, including recessions without financial crises. These studies draw on overlapping histories. The second asks how severe downturns were once they occurred. [7] [8]',
        'Neither finding identifies which loans financed long production processes or whether interest rates diverged from a saving-based benchmark. A housing collateral boom could produce a similar pattern. Rising property values might support more borrowing, then leave households heavily indebted when prices fall.',
        'A sharper test would compare similar firms whose banks experienced different changes in funding costs for reasons unrelated to local demand. Track loan maturities, planned completion dates, equipment resale values and subsequent delays. If long, specialized projects suffer disproportionately after an unexpected tightening, even among borrowers with similar leverage, the capital structure explanation gains support. If losses instead follow short debt maturities regardless of project type, refinancing risk deserves more weight.',
        'Credit growth is a useful warning signal. Whether a particular boom ends in a general recession depends on which plans conflict, how easily resources can move and how far financial losses travel.',
      ],
    },
  ],
  sources: [
    {
      author: 'F. A. Hayek',
      title: 'Prices and Production',
      year: '1931, revised 1935',
      url: 'https://mises.org/library/book/prices-and-production-and-other-works',
      note: 'Lectures II and III. See pp. 237–245 and 255–272 in the collected edition for saving and the specificity of capital.',
    },
    {
      author: 'Ludwig von Mises',
      title: 'Human Action, Chapter XX, §6',
      year: '1949',
      url: 'https://mises.org/online-book/human-action/chapter-xx-interest-credit-expansion-and-trade-cycle/6-gross-market-rate-interest-affected-inflation-and-credit-expansion',
      note: 'The effects of credit expansion on investment, including the example of the master builder.',
    },
    {
      author: 'Roger W. Garrison',
      title: 'Overconsumption and Forced Saving in the Mises-Hayek Theory of the Business Cycle',
      year: '2004',
      url: 'https://webhome.auburn.edu/~garriro/strigl.htm',
      note: 'A modern Austrian account of the timing of consumption and investment during a credit expansion.',
    },
    {
      author: 'Piero Sraffa',
      title: 'Dr. Hayek on Money and Capital',
      year: '1932',
      url: 'https://doi.org/10.2307/2223735',
      note: 'The Economic Journal 42(165), pp. 42–53. Discusses commodity rates of interest. Journal access may be required.',
    },
    {
      author: 'Paul Krugman',
      title: 'The Hangover Theory',
      year: '1998',
      url: 'https://web.mit.edu/krugman/www/hangover.html',
      note: 'A challenge to explanations of economy-wide unemployment based on sectoral reallocation.',
    },
    {
      author: 'Ben S. Bernanke and Mark Gertler',
      title: 'Inside the Black Box: The Credit Channel of Monetary Policy Transmission',
      year: '1995',
      url: 'https://www.aeaweb.org/articles?id=10.1257/jep.9.4.27',
      note: 'Journal of Economic Perspectives 9(4), pp. 27–48. Contrasts balance sheet and bank lending mechanisms.',
    },
    {
      author: 'Moritz Schularick and Alan M. Taylor',
      title: 'Credit Booms Gone Bust: Monetary Policy, Leverage Cycles, and Financial Crises, 1870–2008',
      year: '2012',
      url: 'https://www.aeaweb.org/articles?id=10.1257/aer.102.2.1029',
      note: 'American Economic Review 102(2), pp. 1029–1061. Historical evidence on credit growth and financial crises.',
    },
    {
      author: 'Òscar Jordà, Moritz Schularick and Alan M. Taylor',
      title: 'When Credit Bites Back: Leverage, Business Cycles, and Crises',
      year: '2012',
      url: 'https://www.frbsf.org/wp-content/uploads/wp11-27bk.pdf',
      note: 'Federal Reserve Bank of San Francisco Working Paper 2011-27, October 2012 revision. PDF.',
    },
  ],
  related: ['cycle', 'bohm-bawerk', 'calculation'],
}
