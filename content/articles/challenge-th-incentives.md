---
title: Can an auction secure every gain from trade?
topic: Economics
level: Advanced
kind: Argument
summary: The Myerson–Satterthwaite result identifies a conflict between efficient trade, incentives to report honestly, voluntary participation and a balanced budget.
tags:
  - Mechanism design
  - Myerson–Satterthwaite
  - Information rents
  - Bilateral trade
related:
  - calculation-debate
  - lange-prices
sources:
  - author: Prize Committee of the Royal Swedish Academy of Sciences
    title: Mechanism Design Theory
    year: "2007"
    url: https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf
    note: Scientific background, §2.4, pp. 9–13. A bilateral trade model, the revelation principle and participation constraints.
notes:
  - knowledge
  - calculation
  - public-goods
challenges:
  challenge-th-subsidy: Why insist that the mechanism finance itself?
  challenge-th-reports: Participants might struggle to report preferences even without strategic incentives.
  question-calculation: A planner can assign goods without requiring voluntary participation.
---

Consider one indivisible good and two risk-neutral parties. The buyer’s value v and the seller’s cost c are independent, each uniform from 0 to 1 and privately known. Each can decline after learning their own value or cost, before learning the other’s. Efficiency requires trade whenever v exceeds c. The revelation principle lets us study direct reports, since a rule can simulate the equilibrium strategies of a more elaborate mechanism using those reports. [1]

## Minimum gains needed for truthful reports

Under efficient trade a buyer who reports x trades with probability x. Write U(v) for expected net benefit from reporting truthfully. A buyer worth v could report x and earn U(x) plus (v − x)x. Conversely, someone worth x could report v. For v greater than x, the two incentive constraints imply

(v − x)x ≤ U(v) − U(x) ≤ (v − x)v.

Taking the limit gives U′(v) = v. Participation requires U(0) ≥ 0, so U(v) ≥ v²/2. Averaging over v gives at least 1/6. By symmetry the seller needs at least (1 − c)²/2 at cost c, also averaging 1/6.

## What trade can finance

The parties together require at least 1/3 in expected gains. Yet at any given v the integral of v − c from c = 0 to v is only v²/2, averaging 1/6. Payments between the parties cancel, leaving a shortfall of at least 1/6. This calculation specializes the impossibility result to uniform values. [1]

The conclusion depends on the information and participation assumptions. Publicly observable costs, an outside subsidy or several competing sellers change the problem. A planner relying on the same voluntary reports and budget faces the same constraint.
