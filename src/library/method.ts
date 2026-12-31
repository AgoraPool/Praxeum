import type { Article } from './types'

export const method: Article[] = [
  {
    id: 'praxeology',
    title: 'What is praxeology?',
    summary: 'A traveler lets a train leave. What can we deduce from that choice, and what must we ask?',
    topic: 'Philosophy',
    level: 'Intermediate',
    kind: 'Explainer',
    tags: [
      'Praxeology',
      'Action axiom',
      'Mises',
      'Rothbard',
      'Deduction',
      'A priori',
      'Methodology',
      'Choice',
    ],
    answer:
      'Praxeology studies what follows from the fact that people act purposefully. It gives us a way to reason about ends, means and trade-offs. A prediction about a particular person or market needs additional premises.',
    sections: [
      {
        heading: 'The train that left without Mara',
        paragraphs: [
          'Mara stands on a station platform as the express pulls away. Did she miss it? Perhaps she chose to wait for a friend on the slower train. Perhaps she mistook the express for a train going the other way. A camera can record exactly where Mara stood and still leave her purpose unclear.',
          'Ludwig von Mises begins Human Action by distinguishing purposeful conduct from reflexes. Sneezing as the doors close could be a reflex. Deliberately staying on the platform to meet a friend is an action, even though Mara appears to do nothing. The distinction turns on what she is trying to accomplish. [1]',
          'Murray Rothbard calls the starting proposition that human beings act the action axiom. An actor aims at an end and believes some course of conduct will help achieve it. That belief can be wrong. If Mara waits on the wrong platform, the mistake leaves her purpose perfectly intelligible. [2]',
        ],
      },
      {
        heading: 'What follows once we know the alternatives?',
        paragraphs: [
          'Suppose Mara knew the express would get her home by six. She could board it now or stay and meet her friend. She could not do both. She stays. Under those conditions, meeting her friend as she understands the choice takes priority over getting home by six.',
          'The forgone early arrival matters even if both trains accept the same ticket. In Mises’s account, the cost of choosing one course lies in the satisfaction sacrificed by giving up another. A free ticket can leave a substantial cost. [3]',
          'Nothing in the choice tells us that friendship is twice as valuable to Mara as time. It also gives us little basis for predicting what she would do tomorrow if her child were waiting at home. The inference depends on the alternatives she recognized at that moment.',
        ],
      },
      {
        heading: 'Why Mises calls the method a priori',
        paragraphs: [
          'Mises thinks we need the concept of purposeful action to interpret observations as purchases, promises or mistakes in the first place. He argues that we can establish the general implications of action by reasoning without first collecting a sample of decisions. He calls this kind of knowledge a priori. Experience helps us decide which conditions are worth investigating and which are present in a historical case. [4]',
          'The philosophical controversy concerns how far this reasoning reaches. Even a deliberate attempt to deny that anyone acts would itself have a purpose. That observation gives the axiom an unusual defense. It leaves open whether every further premise in an economic argument enjoys the same protection. Rothbard explicitly acknowledges additional assumptions in developing economic theory. [2]',
        ],
      },
      {
        heading: 'Try removing one assumption',
        paragraphs: [
          'In the marginal utility simulator, each unit independently serves one use. The household keeps its highest-priority uses when it loses a unit. Adding another use can only leave the lowest served priority unchanged or lower it. Lean checks the mathematical step about the minimum of a growing set.',
          'Now imagine a rescue radio that needs two batteries. The first battery alone cannot power it. Adding the second makes an emergency call possible. The owner still acts purposefully, but the independent-use description no longer fits. We might instead count a working pair as the relevant unit.',
          'When reading a proof, look for the line where an ordinary fact about the world enters. Which options did Mara know about? Does a single battery work? Those questions tell us where to investigate before applying a valid deduction to a real choice.',
        ],
      },
    ],
    sources: [
      {
        author: 'Ludwig von Mises',
        title: 'Human Action, Chapter I, §1, Purposeful Action and Animal Reaction',
        year: '1949',
        url: 'https://mises.org/online-book/human-action/chapter-i-acting-man/1-purposeful-action-and-animal-reaction',
        note: 'Distinguishes deliberate action, including abstention, from involuntary reactions.',
      },
      {
        author: 'Murray N. Rothbard',
        title: 'Praxeology: The Methodology of Austrian Economics',
        year: '1976',
        url: 'https://mises.org/mises-daily/praxeology-methodology-austrian-economics',
        note: 'The opening paragraphs introduce the action axiom, subsidiary premises and deduction.',
      },
      {
        author: 'Ludwig von Mises',
        title: 'Human Action, Chapter IV, §4, Action as an Exchange',
        year: '1949',
        url: 'https://mises.org/online-book/human-action/chapter-iv-first-analysis-category-action/4-action-exchange',
        note: 'Explains cost through the satisfaction an actor gives up.',
      },
      {
        author: 'Ludwig von Mises',
        title: 'Human Action, Chapter II, §10, The Procedure of Economics',
        year: '1949',
        url: 'https://mises.org/online-book/human-action/chapter-ii-epistemological-problems-sciences-human-action/10-procedure-economics',
        note: 'Mises explains the roles he assigns to deduction and knowledge of actual conditions.',
      },
    ],
    related: ['menger', 'evidence', 'argumentation'],
  },
  {
    id: 'evidence',
    title: 'Can evidence refute an economic theory?',
    summary: 'A minimum wage dispute shows how theory, data and a missing counterfactual fit together.',
    topic: 'Economics',
    level: 'Academic',
    kind: 'Paper',
    tags: [
      'Empirical evidence',
      'Praxeology',
      'Mises',
      'Causal inference',
      'Econometrics',
      'Minimum wage',
      'Natural experiments',
      'Falsifiability',
    ],
    answer:
      'Evidence can undermine a theory’s application, its assumptions or a specific causal prediction. A valid deduction survives as a conditional statement. The hard part is identifying which claim the evidence actually tests.',
    sections: [
      {
        heading: 'What exactly is at risk?',
        paragraphs: [
          'Consider a restaurant with a fixed menu, fixed equipment and a given demand for meals. Suppose each extra hour of labor adds less revenue than the last. The manager hires every hour that adds more revenue than it costs. Under those assumptions, raising the hourly wage while holding everything else fixed can only shrink the set of profitable hours or leave it unchanged.',
          'Now consider a different claim. A particular state minimum wage increase will reduce average employment in fast-food restaurants within eight months. That prediction also depends on which firms face higher costs, how they set wages, whether they can raise prices, and what happens to recruitment and turnover. A law can affect several of these margins at once.',
          'Mises argues that historical events combine many changing causes. He denies that historical observations can verify or falsify the propositions of praxeology. Modern causal inference accepts the difficulty of observing causes in isolation but asks whether particular institutions can generate a credible comparison for a narrower question. [1] [2]',
        ],
      },
      {
        heading: 'A policy change on one side of a border',
        paragraphs: [
          'On April 1, 1992, New Jersey raised its hourly minimum wage from $4.25 to $5.05. Pennsylvania kept its rate unchanged. David Card and Alan Krueger surveyed 410 fast-food restaurants in New Jersey and eastern Pennsylvania, collecting employment information before and after the increase. [3]',
          'The missing quantity is employment in those same New Jersey restaurants after April had the old law remained in force. Even a perfect count of every worker leaves this counterfactual unobserved. Comparing New Jersey with its own past would mix the wage effect with seasonal changes and the wider economy.',
          'Card and Krueger subtracted the change in average employment per Pennsylvania store from the corresponding change in New Jersey. This difference-in-differences calculation yielded a relative gain of 2.76 full-time-equivalent workers per store in their basic survey comparison. A relative gain can arise partly because the comparison group shrinks. It says nothing by itself about how many people any individual restaurant hired. [3]',
        ],
      },
      {
        heading: 'The assumption behind the subtraction',
        paragraphs: [
          'The comparison identifies a causal effect if, without the increase, employment would have followed parallel trends on average and if Pennsylvania restaurants were unaffected by the policy. Restaurants may start at different employment levels. The crucial assumption concerns how those levels would have changed.',
          'Suppose a construction project near Pennsylvania restaurants temporarily drove away lunch traffic. A relative gain for New Jersey could then appear even with no wage effect. Alternatively, New Jersey restaurants might recruit workers from across the border, changing the comparison group itself. These are possible threats to investigate. Earlier trends, commuting patterns and comparisons with other regions can help assess them.',
        ],
      },
      {
        heading: 'When researchers change the data',
        paragraphs: [
          'David Neumark and William Wascher questioned the variation in employment reported by telephone. In a working paper using payroll records from 230 restaurants, they estimated a relative employment decline of 4.6% in New Jersey. Their sample and measurement procedure differed from those of the original survey. [4]',
          'Card and Krueger then examined more comprehensive Bureau of Labor Statistics payroll records. They found similar or slightly faster employment growth in New Jersey. They also argued that the selection of restaurants and differences in payroll reporting intervals helped explain the disagreement. Better measurement and better comparisons are distinct tasks. Payroll records can improve the first while leaving the second uncertain. [5]',
        ],
      },
      {
        heading: 'What should change our minds?',
        paragraphs: [
          'These findings give reason to doubt a confident prediction of large, immediate job losses in this setting. They leave room for smaller effects, changes in hours or hiring standards, and different responses to a much larger increase. Employers with wage-setting power may even attract enough additional workers at a higher wage to expand employment over some range. [2]',
          'A useful theory should tell us in advance which markets fit its assumptions, what outcome to measure and over what period. A useful empirical study should tell us why its comparison approximates the missing alternative and how sensitive its estimate is to other plausible choices. If every surprising result prompts a new exception with no independent evidence, the argument has lost much of its power to explain events.',
        ],
      },
    ],
    sources: [
      {
        author: 'Ludwig von Mises',
        title: 'Human Action, Chapter II, §1, Praxeology and History',
        year: '1949',
        url: 'https://mises.org/online-book/human-action/chapter-ii-epistemological-problems-sciences-human-action/1-praxeology-and-history',
        note: 'Mises’s case against treating historical evidence as a test of praxeological propositions.',
      },
      {
        author: 'Royal Swedish Academy of Sciences',
        title: 'Natural Experiments Help Answer Important Questions',
        year: '2021',
        url: 'https://www.nobelprize.org/prizes/economic-sciences/2021/popular-information/',
        note: 'Background to the economics prize, including minimum wages, employer market power and causal comparisons.',
      },
      {
        author: 'David Card and Alan B. Krueger',
        title:
          'Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania',
        year: '1994',
        url: 'https://davidcard.berkeley.edu/papers/njmin-aer.pdf',
        note: 'American Economic Review 84(4), pp. 772–793. Section III.A and Table 3 give the original comparison. PDF.',
      },
      {
        author: 'David Neumark and William Wascher',
        title:
          'The Effect of New Jersey’s Minimum Wage Increase on Fast-Food Employment: A Re-Evaluation Using Payroll Records',
        year: '1995',
        url: 'https://ideas.repec.org/p/nbr/nberwo/5224.html',
        note: 'NBER Working Paper 5224. The abstract reports the payroll sample and relative decline.',
      },
      {
        author: 'David Card and Alan B. Krueger',
        title:
          'A Reanalysis of the Effect of the New Jersey Minimum Wage Increase on the Fast-Food Industry with Representative Payroll Data',
        year: '1998',
        url: 'https://davidcard.berkeley.edu/papers/reanal-ff-nj.pdf',
        note: 'NBER Working Paper 6386. Compares administrative records and payroll samples. PDF.',
      },
    ],
    related: ['praxeology', 'cycle-paper', 'calculation'],
  },
]
