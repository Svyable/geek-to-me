# Research roadmap · Geek to Me

## North star: an interconnected atlas of mathematical civilization

Geek to Me is object-first. Symbols, expressions, definitions, theorems, conjectures, people and historical events are independently addressable entities in a shared mathematical knowledge graph. Equation anatomy, history, people, experiments and formal proof are perspectives on the same object, not disconnected content silos.

The initial curated specimen is Euler's identity. Preserve its five shareable perspectives and use it to validate the architecture before broadening coverage.

## Architectural contract

- Give each entity a stable, locale-independent identifier and a canonical route; preserve existing deep links. A lens is URL-addressable view state, not a separate duplicate entity.
- Model symbol occurrences separately from symbol meanings: the role of a glyph depends on context, binding and type.
- Store typed relationships once and derive inverse navigation. Distinguish uses-symbol, defines, equivalent-under-assumptions, historically-associated, attributed-to, experiment-illustrates, and formal-dependency relations. Do not imply logical dependency from historical or catalog association.
- Reuse existing anatomy renderers, history sources, notation catalogues and lab components through references, not copied content. Extend the static, versioned registries before adding infrastructure.
- Preserve provenance at claim and relationship level where possible. Distinguish theorem, conjecture, conditional result, computational witness, illustration, upstream formal reference and locally checked formal proof. Pin formal references to versions; do not claim browser verification.
- A lens may be absent or incomplete. Never invent biography, discovery attribution, experiments or proof evidence to fill a template. Display coverage honestly.
- Keep static Pages hosting, hash routing, existing visual language, accessibility and locale compatibility. Generate docs from source; do not hand-edit build output.

## Integration sequence

1. Reconcile PRs #2 (notation ontology), #5 (History Atlas) and #6 (five-lens object page) with the merged Equation Anatomy and recursive workshop. Resolve overlapping routes and registry changes; require successful tests, build and materialization before merging.
2. Consolidate stable identifiers and typed relations into a shared registry/index. Add validation for unique IDs, resolvable references, relation types, inverse navigation, and lens URL round-trips. Keep legacy URLs operational.
3. Make Euler's identity the end-to-end acceptance fixture: navigate from a symbol to the identity, inspect the expression, follow sourced historical/person links, run the experiment, inspect pinned proof evidence, and navigate back. Test on mobile and desktop.
4. Add a small connected cluster (Euler's formula, complex exponential, unit circle and the definitions of the relevant symbols) rather than unrelated standalone pages. Then expand to high-connectivity mathematical objects.
5. Make global search and homepage discovery resolve canonical objects and lenses, while retaining specialized tools as useful entry points.

## Subsequent research capabilities

- Living equations: parameterized PDE and linear algebra demos with units, domains, boundary conditions, and numerical error analysis.
- Proof explorer: theorem/lemma dependency graphs and pinned Mathlib references. A separate reproducible Lean toolchain checks examples; distinguish starter code from checked proofs.
- Counterexample engine: explicit finite structures, exhaustive bounded search, witness export, and precise scope statements.
- Notation compiler: tokenize and parse a documented subset, with round-trip tests; distinguish LaTeX layout from Lean types and SymPy expressions. Never imply total semantic translation.
- Research frontier: source-backed theorem/conjecture/partial-result taxonomy, authoritative links, provenance and last-reviewed dates. Show certified reductions in the correct logical direction, unresolved obligations and limitations explicitly.
- Quality: accessibility, keyboard control, reduced motion, mobile/browser smoke tests, translated lab UI, content review and attribution.

Prioritize correctness, connectedness, discoverability and a delightful mathematical reading experience over adding infrastructure or counting pages. The roadmap is a design contract and sequencing proposal, not a claim that its future milestones have shipped.
