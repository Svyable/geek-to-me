# Geek to Me · α → ∞

A free, open-source reference and interactive atlas of mathematical notation. Originally developed as [chedawg/greektome](https://github.com/chedawg/greektome); source imported from commit [56d8178](https://github.com/chedawg/greektome/commit/56d8178e23813d9e8bbaeea94fa10c0c911944bb). The original dark/cyan visual language, split-flap equation ticker, matrix rain, nine locales, reference data, quizzes, keyboard, timelines and Lean panels are preserved.

## Run locally

```sh
npm ci
npm run dev
npm test
npm run build
```

Vite generates a complete static site in `docs/`, including `index.html`, local JS/CSS assets and `.nojekyll`. It requires no application server, database, API keys or paid hosting. External Google Fonts fall back to system fonts. The source remains in `src/`; never hand-edit generated assets. Hash routing allows refreshable deep links on Pages without redirects.

## Publish on GitHub Pages

In [Settings → Pages](https://github.com/Svyable/geek-to-me/settings/pages), select **Deploy from a branch**, **main**, **/docs**, Save. Commit the generated `docs/` alongside source changes. The expected site URL is https://svyable.github.io/geek-to-me/. GitHub Pages branch builds are not automatically triggered by commits made with the default Actions token; after initial build, enable Pages, and for subsequent updates push the regenerated docs with your own authenticated Git account (or adopt the official Pages deployment workflow separately).

## Notation Lab

Visit `#/lab`: equation anatomy (assembled/exploded KaTeX, anchored component callouts and contextual definitions), complex rotation, Fourier/Gibbs, exact finite countermodels, prime counting, evidence-linked Lean snippets and a bounded Unicode-to-LaTeX workbench. The English lab is additive; the existing locale system is unchanged.

## Equation Workshop

The homepage presents an eight-depth mathematical iceberg with the universal growth comparison theorem as its research frontier. The versioned JSON registry (`src/data/equationAnatomy.json`) contains ordered nested LaTeX fragments, component anchors, explanations and cross-record references. Live KaTeX HTML/MathML renders the math; SVG draws measured connectors only. The featured theorem offers intuition, mathematics and a pinned Lean reference (not browser verification). The registry covers all twelve homepage ticker equations, the featured growth theorem and four linked definitions (17 total). Each ticker links directly to an expanded specimen. All use the same HTML/MathML renderer, interactive zoom, focus tracing, connector toggle and available Lean references; starter Lean code is explicitly distinguished from proof references.

## History atlas

Visit `#/timeline` for the existing notation history plus the MacTutor archive explorer. The 39 chronology periods link directly to St Andrews. The local snapshot is explicitly labelled starter or archive-index; refresh with `python scripts/import_mactutor.py` (requires network access). The importer fetches only the chronology index, chronological biographies index and chronology period pages, with minimum coverage checks and atomic replacement. It does not copy biography prose or images. The MacTutor data is attributed to DJF/JOC/EFR, University of St Andrews, and licensed separately under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); see [source rights](https://mathshistory.st-andrews.ac.uk/Miscellaneous/copyright/). The application code remains MIT. Run `python -m unittest discover -s scripts -p 'test_import_mactutor.py'` and `npm test`.

## Research and editorial standards

- Mathematical definitions are contextual. Distinguish a symbol, a typed expression and a theorem.
- Numerical plots illustrate; finite countermodels can refute universal claims; only a proof establishes the general theorem.
- Pinned upstream Lean references are not a claim that a local browser ran Lean.
- Starter code is illustrative and is not a verified formalization.
- Contributions should include references, explicit assumptions, reproducible experiments and tests.

See [ROADMAP.md](ROADMAP.md) for scoped future work. MIT license in this repository; preserve the original project attribution and third-party dependency licenses. No secret environment files are imported.
