# Research roadmap · Geek to Me

## Shipped in the migration
- Original notation atlas and design, static build configuration, six interactive lab modules, evidence-aware Lean panel, lexical Unicode→LaTeX conversion.

## Next releases (not implemented yet)
1. **Notation graph:** context-qualified meanings, edges to definitions and equation usage, source citations; downloadable JSON with stable IDs and schema validation.
2. **Living equations:** parameterized PDE and linear algebra demos with units, domains, boundary conditions, and numerical error analysis.
3. **Proof explorer:** theorem/lemma dependency graphs and pinned Mathlib references. A separate reproducible Lean toolchain checks examples; never confuse a starter with a checked proof.
4. **Counterexample engine:** explicit finite structures, exhaustive bounded search, witness export, and precise scope statements.
5. **Notation compiler:** tokenize and parse a documented subset, with round-trip tests; distinguish LaTeX layout from Lean types and SymPy expressions. Never imply total semantic translation.
6. **Research frontier:** source-backed theorem/conjecture/partial-result taxonomy, authoritative links, provenance and last-reviewed dates; no unsupported claims.
7. **Quality:** accessibility, keyboard control, reduced motion, mobile/browser smoke tests, translated lab UI, content review and attribution.

Prioritize correctness, discoverability and a delightful mathematical reading experience over adding infrastructure. Keep the original interface and static hosting architecture.
