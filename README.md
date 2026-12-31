# Praxeum

An interactive Austrian economics simulator with five models and 18 theorems in Lean 4.19.0. Open the standalone **Praxeum.html** in a browser to explore it offline. The source archive includes a copy of that build.

## Try an experiment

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

- [Marginal.lean](Economics/Marginal.lean) characterizes the least priority among served uses and proves weak decline and a criterion for strict decline. [Examples.lean](Economics/Examples.lean) checks the three rankings. Scores are ordinal. The Lean index 0 corresponds to quantity 1.
- [Capital.lean](Economics/Capital.lean) compares fractions by cross multiplication and separately treats rounding and zero premium.
- [Exchange.lean](Economics/Exchange.lean) proves when both parties have positive monetary margins and when such an integer price exists.
- [Prices.lean](Economics/Prices.lean) combines two local demand responses into a result about total demand.
- [Ceiling.lean](Economics/Ceiling.lean) proves the clearing price is unique and covers both binding and nonbinding caps.

[Export.lean](Export.lean) evaluates every selectable state, including the underlying schedules for the price-ceiling plot. The browser reads the generated tables, draws SVG charts and presents explanations with TypeScript and KaTeX. Lines connecting discrete points are guides. The proof checker runs during the build. The browser, explanatory prose and rendering code are outside the formal proofs.

## Rebuild and verify

Use Node.js 22.12 or newer, npm, and Lean with Lake on your PATH. The toolchain file pins the version for elan. The Lean code uses only the standard distribution. No Mathlib download is required.

```sh
npm ci
npm run build
npm test
npm run test:ui
```

- `lake build` checks the Lean library independently of the web app.
- `npm run proofs` checks each module at trust level 0 with warnings as errors, checks the output of `#print axioms` for all 18 theorems, and regenerates [the audit](src/verified/audit.json) and [the tables](src/verified/tables.json). Only Lean's standard foundations `propext`, `Quot.sound` and `Classical.choice` are permitted by the audit.
- `npm run build` runs the proof step, type checks the interface and emits a single self-contained `dist/index.html`. This is the file distributed as `Praxeum.html`.
- `npm test` independently checks 19,119 entries in the five exported grids, the Lean source digest, pinned version and theorem audit. Some grid rows are reserved for indexing and are outside the selectable parameter limits.
- `npm run test:ui` needs Chromium at `/usr/bin/chromium` or the path set in `CHROMIUM`. The test serves just the HTML artifact through Playwright with networking disabled. Set `APP_URL` to test an existing server instead.
- `npm run dev` starts Vite on port 3000 with the checked-in tables. Regenerate the tables after changes to Lean sources. `npm run build:ui` rebuilds the interface from the existing tables.

## Sources and credits

The **Sources** page links to the works that inspired these examples and includes typography and software licenses. The five historical portraits come from Wikimedia Commons. See the [portrait credits](public/portraits/credits.txt) for attribution and license links. The Alpine landscape was generated for this project.
