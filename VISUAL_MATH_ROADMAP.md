# Visual mathematics curriculum

Build one connected, teachable idea at a time. This complements the object-first architecture in [ROADMAP.md](ROADMAP.md); it does not replace the atlas or imply that planned lessons are shipped.

Every lesson follows **see → manipulate → predict → understand → prove**. Use a shared mathematical scale where relevant, labeled and keyboard-operable controls, readable mobile layout, a worked example and a prediction prompt. Give a text explanation independent of the diagram. Separate exact reasoning, numerical illustrations, and pinned formal evidence. No claim of a Lean proof without verified evidence.

## Sequence

| Order | Idea | Visual mechanism and discovery |
| --- | --- | --- |
| 1 | Equivalent fractions | Equal wholes; subdivide both selected and unselected pieces, keeping the selected length fixed. |
| 2 | Ratios and proportional scaling | Scale two quantities together; distinguish scaling from addition. |
| 3 | Linear functions | Change slope and intercept on a labeled coordinate plane; predict rise and run. |
| 4 | Similar triangles | Scale sides while preserving angles and corresponding ratios. |
| 5 | Unit circle to waves | Project rotation onto horizontal and vertical axes to trace cosine and sine; extend the existing complex-plane lab. |
| 6 | Vector addition | Translate arrows without changing direction or length; compare head-to-tail and parallelogram constructions. |
| 7 | Derivatives | Move a secant point toward a fixed point; show both sides of the limit where appropriate. |
| 8 | Integration | Compare rectangle sums with area; improve the existing accumulation lesson. |
| 9 | Probability | Compare exact probabilities with empirical frequencies, including the limitations of simulation. |
| 10 | Exponential growth | Compare repeated addition with repeated multiplication at the same starting value. |

Improve existing lessons before creating duplicates. The completed-square, Euclidean algorithm and Pythagorean theorem lessons are precedents on main, not evidence that the ten items above are done.

## Acceptance

One small lesson per change. Check mathematical boundary cases, exact arithmetic where possible, mobile and keyboard usability, tests, static build, and applicable PR checks. Follow [.github/PUBLISHING.md](.github/PUBLISHING.md); do not hand-edit generated output. Verify the deployed commit before marking a lesson live. Do not force a new commit if work is already pending or no meaningful improvement is available.
