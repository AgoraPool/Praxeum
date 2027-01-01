---
title: "Why can’t an auction capture every gain from trade?"
topic: Economics
level: Advanced
kind: Argument
summary: "A worked example shows how truthful participation can require more surplus than trade creates."
tags: ["Mechanism design", "Myerson–Satterthwaite", "Information rents", "Bilateral trade"]
notes: [knowledge, calculation, public-goods]
challenges:
  question-public-goods: "Other beneficiaries could cover the shortfall."
  question-calculation: "A planner could just assign the tanker."
related: [calculation-debate, lange-prices]
sources:
  - author: "Roger B. Myerson and Mark A. Satterthwaite"
    title: "Efficient Mechanisms for Bilateral Trading"
    year: "1983"
    url: https://ideas.repec.org/a/eee/jetheo/v29y1983i2p265-281.html
    note: "Journal of Economic Theory 29(2), pp. 265–281. Bibliographic record for the original impossibility result. The next source gives an open derivation."
  - author: "Prize Committee of the Royal Swedish Academy of Sciences"
    title: "Mechanism Design Theory"
    year: "2007"
    url: https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2007.pdf
    note: "Scientific background, §2.4, pp. 9–13. A bilateral trade model, the revelation principle and participation constraints."
---

Normalize the driver’s private cost c and the village’s private value v to independent uniform draws between 0 and 1. Each knows its own draw. Both care about expected monetary gains and may opt out after seeing their own number. Suppose a rule delivers exactly when v exceeds c, with no outside subsidy. [1, 2]

## What a truthful buyer must earn

A buyer reporting x gets delivery with probability x. Let U(v) be its expected gain from reporting v truthfully. Pretending to be type x would give U(x) + (v − x)x, since each delivery is worth v − x more to this buyer. Truthfulness requires U(v) to be at least that large. Reverse the roles. For v > x, this gives x ≤ (U(v) − U(x))/(v − x) ≤ v.

## Add both sides

Let x approach v. Then U′(v) = v. Since the lowest type can refuse, U(0) ≥ 0, so U(v) ≥ v²/2. Averaging over v gives the buyer at least 1/6. By symmetry the seller earns at least (1 − c)²/2 at cost c, also 1/6 on average.

The two require at least 1/3 together. Yet at any v the expected gain from delivery is the area of a triangle of base and height v, or v²/2. Averaged over v, just 1/6 is available. Payments between the parties cancel.

## Could a more complicated protocol help?

An intermediary could ask for types and simulate the strategies of a proposed equilibrium. A profitable false report would mean the same type could gain by imitating someone else in the original protocol. This is the revelation principle. [2] Verified costs, forced participation, outside funds or competition change the premises. The example gives no estimate of the size of losses on an actual route.
