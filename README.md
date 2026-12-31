# Praxeum · The Liberty Library

An offline-ready library of Austrian economics, libertarian ethics, law and political philosophy. It includes 18 original readings, six simulations and 31 theorems checked in Lean 4.19.0. Open the standalone **Praxeum.html** in a browser to explore it offline. The source archive includes a copy of that build.

## Explore the collection

Use the search field or press `/` to look for a question, subject or author. Topic, reading level and format filters work together. Use the bookmark control to save items in the current browser. No sign-in, remote search service or telemetry is used.

- Try **roads** for a beginner account of financing, traffic risk, land assembly and access.
- Try **IP** for the difference between signing a contract, copying a work and independently inventing a device.
- Compare **Cybersyn** with **Walmart**. The first reading distinguishes emergency coordination from capital allocation. The second examines the boundary between the firm and the market.
- The **Sources** page indexes works cited in the collection. Citation numbers in each reading lead to notes and a return link. Some publications require access through a library.
- Readings are educational syntheses. The paper format gives a longer research discussion. None of the site's own articles has been peer reviewed.

## Business cycle experiment

Choose **Simulators → Austrian Business Cycle Theory** or go to `#simulator/cycle`. Drag a chart, step through quarters or press Play. Change credit, early voluntary saving and later replacement saving independently. Select the presets to compare three paths.

| Scenario | Peak quote | Peak projects | Abandoned by Q12 |
| --- | ---: | ---: | ---: |
| Five temporary loans | 3% | 9 | 5 |
| Five units of additional saving | 3% | 9 | 0 |
| Five temporary loans replaced by five units of later saving | 3% | 9 | 0 |

One project at each annual yield from 1% to 12% competes for rolling finance. The initial four savings lots support four projects. A project starts if its yield exceeds the bank quote. Firms expect terms to persist and every project must refinance. The bank sets the lowest whole percent quote at which available loans cover demand. The saving-based quote omits expansion credit.

The chart tracks one cohort. Entry stops at Q4. New credit and early saving build up during Q1–4, funding holds through Q8, and credit expires during Q9–12. The shaded gap and gold tiles indicate exposure. If replacement saving is insufficient, the least profitable projects lose finance. The model calls abandoned commitments malinvestment and the contraction a bust. It assumes away salvage, fixed-rate finance and entry by new firms during the correction. It does not measure historical malinvestment or predict aggregate recessions.

The linked paper compares this mechanism with alternative explanations. Its kiln example uses separate two-year cash flows to illustrate refinancing risk.

## Other simulations

Choose an economist, then move the slider, drag across the plot, or press Play. Expand any numbered proof step to see its general argument. **View Lean proof** opens the Lean module at the relevant theorem. **Model assumptions** explains the conditions for the result. **Data table** lists all points for the current parameter settings.

| Economist | Experiment | Result to look for |
| --- | --- | --- |
| Carl Menger | Compare units 4 and 5 for Water, then Firewood. | The lowest priority served falls from 39 to 28 for water. Both firewood uses rank at 60. |
| Eugen von Böhm-Bawerk | Move the payment date at a 10% premium. Repeat at 0%. | Waiting lowers the exact present value only at the positive premium. |
| Ludwig von Mises | Keep the buyer at $16 and the seller at $6. Test offers of $6, $10 and $16. | Both monetary margins are positive at $10. One party is indifferent at each endpoint. |
| Friedrich Hayek | Set the cutoffs to $12 and $18. Move the price past each cutoff. | The first shop stops buying at $12. Both stop at $18. |
| Murray Rothbard | With a clearing price of $10, raise the ceiling from $6 to $12. | The shortage falls from 8 to 0. Above $10 the posted price stays at $10. |

## What Lean verifies

The formal statements live under [Economics](Economics). They hold for all inputs satisfying the hypotheses in their definitions and theorem statements. These are modern, simplified interpretations inspired by the cited texts. They do not prove that the assumptions describe actual markets. All numerical examples are illustrative.

- [Cycle.lean](Economics/Cycle.lean) counts eligible yields, derives the clearing quote, identifies exposed projects, proves the size and exact condition for a bust, and ties the peak and rollover observations to the general result.
- [Institutions.lean](Economics/Institutions.lean) proves break-even and bridge cost comparisons and gives a logical counterexample for the contractual limits of intellectual property. The empirical and moral claims remain separate.
- [Marginal.lean](Economics/Marginal.lean) characterizes the least priority among served uses and proves weak decline and a criterion for strict decline. [Examples.lean](Economics/Examples.lean) checks the three rankings. Scores are ordinal. The Lean index 0 corresponds to quantity 1.
- [Capital.lean](Economics/Capital.lean) compares fractions by cross multiplication and separately treats rounding and zero premium.
- [Exchange.lean](Economics/Exchange.lean) proves when both parties have positive monetary margins and when such an integer price exists.
- [Prices.lean](Economics/Prices.lean) combines two local demand responses into a result about total demand.
- [Ceiling.lean](Economics/Ceiling.lean) proves the clearing price is unique and covers both binding and nonbinding caps.

[Export.lean](Export.lean) evaluates every selectable state, including the underlying schedules for the price-ceiling plot. The browser reads the generated tables, draws SVG charts and presents explanations with TypeScript and KaTeX. Lines connecting discrete points are guides. The proof checker runs during the build. The browser, explanatory prose and rendering code are outside the formal proofs.

## Rebuild and verify

Use Node.js 24, npm, and Lean with Lake on your PATH. The toolchain file pins the version for elan. The Lean code uses only the standard distribution. No Mathlib download is required.

```sh
npm ci
npm run build
npm test
npm run test:ui
```

- `lake build` checks the Lean library independently of the web app.
- `npm run proofs` checks each module at trust level 0 with warnings as errors, checks the output of `#print axioms` for all 31 theorems, and regenerates [the audit](src/verified/audit.json) and [the tables](src/verified/tables.json). Only Lean's standard foundations `propext`, `Quot.sound` and `Classical.choice` are permitted by the audit.
- `npm run build` runs the proof step, type checks the interface and emits a single self-contained `dist/index.html`. This is the file distributed as `Praxeum.html`.
- `npm test` independently checks 19,119 entries in the five original grids and 9,477 quarterly observations in 729 business cycle paths. It also checks the Lean source digest, version, theorem audit, article citation mappings, and related links. Some grid rows are reserved for indexing.
- `npm run test:ui` needs Chromium at `/usr/bin/chromium` or the path set in `CHROMIUM`. The test serves just the HTML artifact through Playwright with networking disabled. Set `APP_URL` to test an existing server instead.
- `npm run dev` starts Vite on port 3000 with the checked-in tables. Regenerate the tables after changes to Lean sources. `npm run build:ui` rebuilds the interface from the existing tables.

## Project structure

- `src/library/` contains the typed article catalog, search, filters, saved items and article reader. To add a reading, use the Article schema from `types.ts`, cite the corresponding source array with one-based numbers such as [1], then register its ID and artwork in `catalog.ts` and its data file in the article tests.
- `src/simulators/` contains the five single-chart presentations, the two-chart cycle view, and explanatory text. All model functions and mathematical proofs are in Lean.
- `src/proofs/` renders the theorem index, source viewer and verification details. `src/verified/` contains the generated data and audit.
- `scripts/assets.mjs` encodes the original illustrations for the browser. The production bundler includes code, fonts, charts and pictures in one HTML file.

## Sources and credits

The **Sources** page links to the works that inspired these examples and includes typography and software licenses. The five historical portraits come from Wikimedia Commons. See the [portrait credits](public/portraits/credits.txt) for attribution and license links. The editorial illustrations were generated for this project and are not documentary images.
