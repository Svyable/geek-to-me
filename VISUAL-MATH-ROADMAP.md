# Visual mathematics curriculum

A free, static mathematical playground. The aim is to make a pattern visible before naming it, then connect the observation to an exact statement or proof. This curriculum complements the research architecture in [ROADMAP.md](ROADMAP.md); it is not a replacement or a claim that planned lessons exist.

## Sequence and learning outcomes

| Order | Lesson | Visual experiment | Prediction / exact takeaway |
| --- | --- | --- | --- |
| 1 | Equivalent fractions | Equal-length bars subdivided uniformly | 2/3 = 4/6 = 6/9; multiplying both counts by k preserves the amount. |
| 2 | Ratios and proportions | Two quantities scaled together | Double a recipe; each quantity doubles, but the ratio stays fixed. |
| 3 | Linear functions | Slope and intercept on fixed coordinate axes | Change m in y = mx + b; rise over run changes, intercept does not. |
| 4 | Similar triangles | Scale a triangle at one fixed angle configuration | Side lengths scale by k; areas by k²; corresponding ratios stay fixed. Build on the existing Pythagorean lesson. |
| 5 | Unit circle | Connect rotating point to sine and cosine plots | At 90° sine is 1 and cosine is 0; reuse the existing complex-plane visualization. |
| 6 | Vectors | Head-to-tail addition and parallelogram | Adding (2,1) and (1,3) reaches (3,4), in either order. |
| 7 | Derivatives | Secant lines approach a tangent on a smooth curve | For x² at x = 2, the difference quotient 4+h approaches 4 as h tends to zero. |
| 8 | Integration | Compare left/right sums on the existing calculus experiment | On [0,2], left and right sums bound 8/3 for x²; refining equal partitions reduces the gap. |
| 9 | Probability | Compare exact outcome probabilities with a reproducible simulation | For a fair die, P(even) = 1/2; observed frequencies fluctuate, not guaranteed to match. |
| 10 | Exponential growth | Compare repeated addition and multiplication on common axes | Starting at 1, adding 1 and doubling give 5 and 16 after four steps. |

## Delivery contract

- One coherent teaching improvement per run. Inspect existing lessons and open PRs first; prefer improvement over duplication. Existing Pythagorean, completing-the-square and Euclidean algorithm visualizations are useful acceptance examples.
- See → manipulate → predict → understand → prove: one focused diagram or interactive, one worked example, one prediction prompt, and a short explanation. State assumptions and distinguish exact reasoning from illustrations and simulations.
- Native keyboard-operable controls, clear labels and units, responsive layout, textual worked example and no color-only information. Check default and boundary cases with focused regression tests. Browser and mobile smoke checks where available; do not claim them when absent.
- Link existing atlas objects and pinned formal evidence when relevant and verified. Never describe a plot or finite tests as proof of a universal statement.
- Preserve static architecture and existing routes. Use source changes on a branch, PR review and applicable green CI; verify deployment before calling a lesson live. No generated assets hand-edited, no bypass. Mark progress from merged source and publishing evidence, not aspiration.

Sequence is a priority order rather than a deadline. If a ready foundational PR exists, finish that first; skip lessons that already satisfy the contract. Avoid bulk content or cosmetic churn.
