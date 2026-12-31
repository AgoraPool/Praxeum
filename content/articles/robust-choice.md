---
title: Can a one-off vote carry a 70% probability?
topic: Philosophy
level: Advanced
kind: Critique
summary: A council vote, three workshop contracts and a costly pilot put rival ways of handling uncertainty to work.
tags: [uncertainty, Ellsberg paradox, Bayesian inference, maximin, minimax regret, value of information]
notes: [uncertainty, rationality, expectations]
related: [uncertain-choice, science-funding, economic-knowledge, method]
sources:
  - author: Frank H. Knight
    title: "Risk, Uncertainty, and Profit"
    year: "1921"
    url: https://oll.libertyfund.org/titles/knight-risk-uncertainty-and-profit
    note: Part III, chapters VII and VIII. Knight distinguishes measurable risks from judgments about cases too unlike one another to group reliably.
  - author: Ludwig von Mises
    title: "Human Action — Case Probability"
    year: "1949"
    url: https://mises.org/online-book/human-action/chapter-vi-uncertainty/4-case-probability
    note: Chapter VI, section 4. Compare the examples of a medical prognosis and the US presidential election of 1944.
  - author: Katie Steele and H. Orri Stefánsson
    title: "Decision Theory"
    year: "2025"
    url: https://plato.stanford.edu/entries/decision-theory/
    note: Stanford Encyclopedia of Philosophy, sections 3.1, 4.1 and 5.2 on Savage, rational belief and incomplete preferences.
  - author: Yoram Halevy
    title: "Ellsberg Revisited: An Experimental Study"
    year: "2007"
    url: https://ideas.repec.org/a/ecm/emetrp/v75y2007i2p503-536.html
    note: Econometrica 75(2), pp. 503–536. Journal abstract on a laboratory comparison of ambiguity and compound lotteries.
  - author: Stephen G. Dimmock, Roy Kouwenberg, Olivia S. Mitchell and Kim Peijnenburg
    title: "Ambiguity aversion and household portfolio choice puzzles: Empirical evidence"
    year: "2016"
    url: https://ideas.repec.org/a/eee/jfinec/v119y2016i3p559-577.html
    note: Journal of Financial Economics 119(3), pp. 559–577. Abstract on survey questions and household portfolios.
  - author: František Mošna
    title: "Vývoj a interpretace pojmu pravděpodobnost"
    year: "2024"
    url: https://teorievedy.flu.cas.cz/index.php/tv/article/download/613/620
    note: Sections 7 and 8 explain why a degree of belief and a frequency answer different questions.
  - author: Pavel Seknička
    title: "Nejistota, riziko a morální hazard v podnikání a současná globální finanční krize"
    year: "2009"
    url: https://karolinum.cz/data/clanek/13727/Iurid_55_3_0015.pdf
    note: Page 16 uses insurance to distinguish measurable risk from uncertainty in a particular venture.
---

Yes, if 70% expresses how strongly someone expects the motion to pass, given what they know today. To defend that degree of confidence, show how it changes a decision, what would revise it and how forecasts made the same way have performed.

## Which past votes count?

A council will decide by June whether to let cargo bikes enter the pedestrian zone. Seven of the last ten transport proposals passed. Only two of the last five proposals opposed by the mayor passed. Both descriptions fit this vote. Which fraction belongs on a workshop’s order form for cargo bike parts? [6]

Frank Knight distinguishes risks that can be measured by grouping cases from business judgments that depend on the peculiarities of a venture. Ludwig von Mises takes the 1944 US presidential election as an example of case probability. Knowing the type of contest leaves open how particular people will act. A promise by a swing voter could matter more than ten years of council minutes. [1, 2, 7]

A Bayesian can accept every one of those difficulties and still ask the owner to choose between bets. Under Leonard Savage’s assumptions, a sufficiently rich set of coherent preferences over acts admits a representation by subjective probabilities and utilities. The odds can reflect that promise. Even uncertainty over which forecasting model to use can be folded into one prediction if the owner can assign weights to the models. [3]

## A wager that exposes the assumption

One urn holds 50 red balls and 50 blue. A second holds 100 in an unknown mix of the same colors. You win the same prize for drawing red from the urn you choose. You prefer the known mix. Now the winning color is blue and you still strictly prefer the known mix.

With fixed values for winning and losing, the first strict preference requires a probability below one half for red in the second urn. The second requires the same for blue. They cannot sum to one. Even a very broad prior over possible mixes gives a single predictive chance for red and its complement for blue. A Bayesian can make distrust of the experimenter part of the outcome, but then the prizes alone no longer describe what matters. [3, 4]

Yoram Halevy extended Ellsberg’s experiment by also offering lotteries in which a first draw determines the odds of a second. Responses to these compound lotteries and to unknown odds were closely related. Participants differed, including a group indifferent to ambiguity. In a US household survey Stephen Dimmock and colleagues found that people more averse to ambiguity were less likely to hold stocks. The survey cannot isolate that preference from experience with investing. [4, 5]

## Put three orders on the workbench

Measure net earnings in thousands of crowns and assume each extra crown is worth the same to the owner. Routine repairs earn 40 either way. A flexible order earns 70 if the motion passes and 20 otherwise. Specialized parts earn 110 on passage and lose 30 on rejection. Only one order fits the workshop.

At 70% the expected earnings are 40, 55 and 68. Specialized parts win. Maximin chooses repairs because 40 is the highest guaranteed floor. Minimax regret asks how much better the best order would have done in each eventuality. The flexible order falls short by 40 on passage and 20 on rejection. Its worst shortfall of 40 beats the worst shortfall of 70 for either rival.

## When is a pilot worth buying?

Suppose the owner instead starts at even odds. The flexible order now leads with 45. A pilot gives a favorable signal in 80% of cases that eventually pass and 20% of those that fail. Assume these rates are reliable and the pilot leaves the vote unchanged. Out of 100 equally weighted scenarios, 40 approvals and 10 rejections give a favorable signal. The revised probability of passage is 80% after good news and 20% after bad.

After good news choose specialized parts for an expected 82. After bad news choose repairs for 40. The two signals are equally likely, so the plan earns 61 on average before fees. Information is worth up to 16. A pilot costing 10 adds 6 if orders can wait. If the supplier needs a binding order today, the very same signal has no value for that choice.

The original 70% deserves a separate test. Record the deadline, treatment of postponements and forecast before the vote. For many such decisions compare the average squared error against a simple forecast using past passage rates. A constant 70% could be perfectly calibrated across votes and still miss every opportunity to tell easy cases from close ones.
