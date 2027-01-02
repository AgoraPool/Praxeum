---
title: How can a planner calculate a shadow price?
topic: Economics
level: Intermediate
kind: Argument
summary: A shadow price measures how much the best attainable result changes when a constraint is relaxed slightly.
tags:
  - Shadow prices
  - Linear programming
  - Kantorovich
  - Hayek
  - Economic calculation
related:
  - calculation
  - economic-knowledge
sources:
  - author: Leonid V. Kantorovich
    title: "Mathematics in Economics: Achievements, Difficulties, Perspectives"
    year: "1975"
    url: https://www.nobelprize.org/prizes/economic-sciences/1975/kantorovich/lecture/
    note: Prize lecture, part (d), Qualitative analysis, indices. Shadow prices come from the specified optimization problem.
  - author: F. A. Hayek
    title: The Use of Knowledge in Society
    year: "1945"
    url: https://www.econlib.org/library/Essays/hykKnw.html
    note: Sections III–VI on local circumstances and adjustments to changes in the supply or demand for tin.
  - author: Benjamin A. Olken
    title: "Direct Democracy and Local Public Goods: Evidence from a Field Experiment in Indonesia"
    year: "2010"
    url: https://www.povertyactionlab.org/sites/default/files/research-paper/42%20-%20Direct%20Democracy%20MIT%20Openspace.pdf
    note: American Political Science Review 104. Table 7, pooled column and scale notes, pp. 259–260, especially note 21 on project selection.
notes:
  - shadow-prices
  - computation
  - calculation
challenges:
  question-shadow-prices: The political community can choose the weights in the objective.
  question-knowledge: Engineers can revise the plan whenever they discover a new use.
  challenge-th-reports: Users themselves can help specify the objectives.
  challenge-th-funds: Several investment teams could test competing technologies.
---

A planning agency can value an extra hour of scarce machine time without selling it. It needs a measure of output, information about feasible production methods and a way to compare the uses of that hour. The resulting figure is expressed in units of the objective per hour. [1]

## A calculation with two activities

Let x and y be hours devoted to two activities. Each hour contributes 4 or 2 points respectively. Both quantities can vary continuously from zero, with x limited to 3 hours and y to 4. With 5 hours available, the best allocation is x = 3 and y = 2, worth 16 points. Moving time from x to y would lose 2 points per hour.

The same reasoning applies to any total between 3 and 7 hours. The first 3 go to x and the rest to y. At 5 the shadow price is therefore 2 points per hour. Once both activities reach their limits, further time adds nothing. If activities require indivisible blocks of time, small changes may instead have no effect until a whole block becomes available.

## Who determines the weights?

A community might set priorities by voting. In a randomized Indonesian study, Olken found that choosing local projects by direct vote rather than representative meetings increased perceived fairness by 0.060 on a scale from zero to one. The survey measured judgments of proposals before construction. Greater legitimacy is valuable to many people, but it does not identify a unique numerical trade-off between outputs. [3]

Hayek’s concern applies to the feasible set as well. If a third use worth 5 points per hour is absent from the model, the calculated price may guide investment poorly. A market can also overlook that use if its proponents cannot secure finance or capture its benefits. The comparison turns on how each system uncovers and tests alternatives. [2]
