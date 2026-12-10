// Original editorial metadata; external custodians host the actual works.
import { expandedLibraryEntries } from "./mathLibraryExpansion";
import { courseLibraryEntries } from "./courseLibrary";
import { researchClassics } from "./researchClassics";
import { advancedStudyEntries } from "./advancedStudyLibrary";
export const libraryShelves = ["Rare books & manuscripts","Formal mathematics","Computational mathematics","Reference & research","Open textbooks","Reference chapters","Open courses","Our open-source projects"] as const;
export type LibraryShelf = typeof libraryShelves[number];
export interface LibraryEntry { shelf: LibraryShelf; title: string; creator: string; edition: string; provider: string; url: string; description: string; glyph: string; }
export const libraryEntries: LibraryEntry[] = [
  {
    "shelf": "Rare books & manuscripts",
    "title": "Euclid — Elements",
    "creator": "Euclid",
    "edition": "1482 printed edition · Latin",
    "provider": "Library of Congress",
    "url": "https://www.loc.gov/item/2021667076/",
    "description": "First printed edition of the ancient geometry treatise.",
    "glyph": "∠"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Principia Mathematica",
    "creator": "Isaac Newton",
    "edition": "1687 · annotated Latin first edition",
    "provider": "Cambridge Digital Library",
    "url": "https://cudl.lib.cam.ac.uk/view/PR-ADV-B-00039-00001/1",
    "description": "Newton’s own annotated copy, with handwritten revisions.",
    "glyph": "F"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Opticks",
    "creator": "Isaac Newton",
    "edition": "1704 · English transcription",
    "provider": "Oxford Newton Project",
    "url": "https://www.newtonproject.ox.ac.uk/catalogue/record/NATP00031",
    "description": "Experiments on light and colour.",
    "glyph": "λ"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Introductio in analysin infinitorum",
    "creator": "Leonhard Euler",
    "edition": "1748 · Latin volumes",
    "provider": "ETH Zürich / e-rara",
    "url": "https://www.e-rara.ch/doi/10.3931/e-rara-8740",
    "description": "Functions, infinite series and analytic geometry.",
    "glyph": "e"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Disquisitiones Arithmeticae",
    "creator": "Carl Friedrich Gauss",
    "edition": "1801 · Latin edition",
    "provider": "Smithsonian Libraries",
    "url": "https://library.si.edu/digital-library/book/disquisitionesa00gaus",
    "description": "Congruences, quadratic forms and number theory.",
    "glyph": "≡"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Théorie analytique de la chaleur",
    "creator": "Joseph Fourier",
    "edition": "1822 · French edition",
    "provider": "HKUST Library",
    "url": "https://digitalcollections.hkust.edu.hk/Detail/objects/b458351",
    "description": "Heat propagation and trigonometric series.",
    "glyph": "∑"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "The First Six Books of Euclid",
    "creator": "Oliver Byrne",
    "edition": "1847 · modern digital recreation",
    "provider": "Emend Press",
    "url": "https://emend.press/byrne.html",
    "description": "Colour-coded geometry and beautiful diagrams.",
    "glyph": "△"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "The Laws of Thought",
    "creator": "George Boole",
    "edition": "1854 · English digital text",
    "provider": "Project Gutenberg",
    "url": "https://www.gutenberg.org/ebooks/15114",
    "description": "Algebraic logic and probability.",
    "glyph": "∧"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "On the Number of Primes",
    "creator": "Bernhard Riemann",
    "edition": "1859 · manuscript & translation",
    "provider": "Clay Mathematics Institute",
    "url": "https://www.claymath.org/collections/riemanns-1859-manuscript/",
    "description": "Includes Manuscript B, an early draft in Riemann’s hand, and Manuscript A, a later fair copy likely by Alfred Clebsch; see Clay’s editorial notes. Archival rights apply.",
    "glyph": "ζ"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "A Treatise on Electricity and Magnetism",
    "creator": "James Clerk Maxwell",
    "edition": "1873 · English edition",
    "provider": "Library of Congress",
    "url": "https://www.loc.gov/item/03015568/",
    "description": "The historical mathematical treatment of electromagnetism.",
    "glyph": "∇"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "The Foundations of Geometry",
    "creator": "David Hilbert",
    "edition": "1899 work · English translation",
    "provider": "Project Gutenberg",
    "url": "https://www.gutenberg.org/ebooks/17384",
    "description": "Axioms and independence in geometry.",
    "glyph": "⊢"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Science and Hypothesis",
    "creator": "Henri Poincaré",
    "edition": "1902 work · English translation",
    "provider": "Project Gutenberg",
    "url": "https://www.gutenberg.org/ebooks/37157",
    "description": "Convention, geometry and scientific reasoning.",
    "glyph": "∞"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Relativity: The Special and General Theory",
    "creator": "Albert Einstein",
    "edition": "1916 work · English translation",
    "provider": "Project Gutenberg",
    "url": "https://www.gutenberg.org/ebooks/5001",
    "description": "Einstein’s accessible exposition of relativity.",
    "glyph": "c"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "On Computable Numbers",
    "creator": "Alan Turing",
    "edition": "1936 paper · archival collection",
    "provider": "King’s College, Cambridge",
    "url": "https://turingarchive.kings.cam.ac.uk/computable-numbers",
    "description": "Archival material on computability and the Entscheidungsproblem.",
    "glyph": "⊢"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Discours de la méthode & La Géométrie",
    "creator": "René Descartes",
    "edition": "1637 · French first edition",
    "provider": "Library of Congress",
    "url": "https://www.loc.gov/item/32034972/",
    "description": "The original publication containing La Géométrie, linking algebra and geometry.",
    "glyph": "xy"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Ada Lovelace’s Mathematical Papers",
    "creator": "Ada Lovelace & Augustus De Morgan",
    "edition": "1840–1841 correspondence · archive",
    "provider": "Clay Mathematics Institute",
    "url": "https://www.claymath.org/online-resources/ada-lovelaces-mathematical-papers/",
    "description": "Study correspondence and transcripts documenting Lovelace’s mathematical education, including calculus.",
    "glyph": "∫"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Klein Protokolle",
    "creator": "Felix Klein and collaborators",
    "edition": "1872 onward · seminar notebooks",
    "provider": "Clay Mathematics Institute / Göttingen",
    "url": "https://www.claymath.org/online-resources/klein-protokolle/",
    "description": "Digitized seminar records spanning decades of mathematical research.",
    "glyph": "◇"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Quillen Notebooks",
    "creator": "Daniel Quillen",
    "edition": "Research notebooks · digital collection",
    "provider": "Clay Mathematics Institute",
    "url": "https://www.claymath.org/online-resources/quillen-notebooks/",
    "description": "Archival notebooks of a major contributor to modern algebraic topology and algebraic K-theory.",
    "glyph": "K"
  },
  {
    "shelf": "Rare books & manuscripts",
    "title": "Diophantus with Fermat’s observations",
    "creator": "Diophantus, Bachet & Pierre de Fermat",
    "edition": "1670 · illustrated archival article",
    "provider": "Mathematical Association of America",
    "url": "https://old.maa.org/press/periodicals/convergence/mathematical-treasure-bachets-arithmetic-of-diophantus",
    "description": "See the printed observation that records Fermat’s famous marginal claim; not the lost original annotated copy.",
    "glyph": "xⁿ"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Formal Conjectures",
    "creator": "Google DeepMind",
    "edition": "Lean 4 · repository",
    "provider": "GitHub",
    "url": "https://github.com/google-deepmind/formal-conjectures",
    "description": "Formal statements of open conjectures; not necessarily proofs.",
    "glyph": "?"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Formal Conjectures — Svyable",
    "creator": "Svyable",
    "edition": "Lean · repository",
    "provider": "GitHub",
    "url": "https://github.com/Svyable/formal-conjectures",
    "description": "Research workspace for conjectures and proof development.",
    "glyph": "⊢"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Formal Conjectures browser",
    "creator": "Google DeepMind",
    "edition": "Conjecture index",
    "provider": "Project website",
    "url": "https://google-deepmind.github.io/formal-conjectures/",
    "description": "Browse formal conjecture statements by source.",
    "glyph": "?"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Mathlib",
    "creator": "Lean community",
    "edition": "Lean 4 · repository",
    "provider": "GitHub",
    "url": "https://github.com/leanprover-community/mathlib4",
    "description": "Community library of formal definitions and theorems.",
    "glyph": "∀"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Mathlib documentation",
    "creator": "Lean community",
    "edition": "API reference",
    "provider": "Project website",
    "url": "https://leanprover-community.github.io/mathlib4_docs/",
    "description": "Find declarations and theorem signatures.",
    "glyph": "λ"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Lean 4",
    "creator": "Lean contributors",
    "edition": "Proof assistant · repository",
    "provider": "GitHub",
    "url": "https://github.com/leanprover/lean4",
    "description": "Programming language and theorem prover.",
    "glyph": "⊢"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Lean language & learning",
    "creator": "Lean community",
    "edition": "Documentation",
    "provider": "Project website",
    "url": "https://lean-lang.org/",
    "description": "Learn and use Lean.",
    "glyph": "∀"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Metamath set.mm",
    "creator": "Metamath contributors",
    "edition": "Proof database · repository",
    "provider": "GitHub",
    "url": "https://github.com/metamath/set.mm",
    "description": "Formal proofs in a minimal verification framework.",
    "glyph": "∈"
  },
  {
    "shelf": "Formal mathematics",
    "title": "Rocq Prover",
    "creator": "Rocq contributors",
    "edition": "Proof assistant · repository",
    "provider": "GitHub",
    "url": "https://github.com/rocq-prover/rocq",
    "description": "Interactive theorem proving and certified computation.",
    "glyph": "Π"
  },
  {
    "shelf": "Computational mathematics",
    "title": "SageMath",
    "creator": "SageMath community",
    "edition": "Computer algebra · repository",
    "provider": "GitHub",
    "url": "https://github.com/sagemath/sage",
    "description": "Computational mathematics and number theory.",
    "glyph": "Σ"
  },
  {
    "shelf": "Computational mathematics",
    "title": "SymPy",
    "creator": "SymPy contributors",
    "edition": "Symbolic computation · repository",
    "provider": "GitHub",
    "url": "https://github.com/sympy/sympy",
    "description": "Symbolic algebra and calculus in Python.",
    "glyph": "∫"
  },
  {
    "shelf": "Computational mathematics",
    "title": "NumPy",
    "creator": "NumPy contributors",
    "edition": "Numerical arrays · repository",
    "provider": "GitHub",
    "url": "https://github.com/numpy/numpy",
    "description": "Array programming and numerical computation.",
    "glyph": "ℝ"
  },
  {
    "shelf": "Computational mathematics",
    "title": "SciPy",
    "creator": "SciPy contributors",
    "edition": "Scientific computing · repository",
    "provider": "GitHub",
    "url": "https://github.com/scipy/scipy",
    "description": "Integration, optimization and statistics algorithms.",
    "glyph": "∂"
  },
  {
    "shelf": "Computational mathematics",
    "title": "FLINT",
    "creator": "FLINT contributors",
    "edition": "Number theory · repository",
    "provider": "GitHub",
    "url": "https://github.com/flintlib/flint",
    "description": "Fast arithmetic and computational number theory.",
    "glyph": "ℤ"
  },
  {
    "shelf": "Reference & research",
    "title": "OEIS",
    "creator": "OEIS Foundation",
    "edition": "Sequence database",
    "provider": "OEIS",
    "url": "https://oeis.org/",
    "description": "Search integer sequences and related formulas.",
    "glyph": "aₙ"
  },
  {
    "shelf": "Reference & research",
    "title": "Digital Library of Mathematical Functions",
    "creator": "NIST",
    "edition": "Online handbook",
    "provider": "NIST",
    "url": "https://dlmf.nist.gov/",
    "description": "Special functions, identities and asymptotics.",
    "glyph": "Γ"
  },
  {
    "shelf": "Reference & research",
    "title": "MacTutor History of Mathematics",
    "creator": "University of St Andrews",
    "edition": "Historical reference",
    "provider": "MacTutor",
    "url": "https://mathshistory.st-andrews.ac.uk/",
    "description": "Biographies, historical topics and chronology.",
    "glyph": "π"
  },
  {
    "shelf": "Reference & research",
    "title": "The Stacks Project",
    "creator": "Stacks Project contributors",
    "edition": "Online reference",
    "provider": "Stacks Project",
    "url": "https://stacks.math.columbia.edu/",
    "description": "Algebra and algebraic geometry.",
    "glyph": "Spec"
  },
  {
    "shelf": "Reference & research",
    "title": "LMFDB",
    "creator": "LMFDB collaboration",
    "edition": "Mathematical database",
    "provider": "LMFDB",
    "url": "https://www.lmfdb.org/",
    "description": "L-functions, modular forms and elliptic curves.",
    "glyph": "L"
  },
  {
    "shelf": "Reference & research",
    "title": "OpenStax mathematics",
    "creator": "OpenStax",
    "edition": "Open textbooks",
    "provider": "OpenStax",
    "url": "https://openstax.org/subjects/math",
    "description": "Introductory mathematics, calculus and statistics.",
    "glyph": "∫"
  },
  {
    "shelf": "Reference & research",
    "title": "arXiv mathematics",
    "creator": "Cornell University",
    "edition": "Research preprints",
    "provider": "arXiv",
    "url": "https://arxiv.org/archive/math",
    "description": "Mathematical preprints; not necessarily peer reviewed.",
    "glyph": "∴"
  },
  {
    "shelf": "Reference & research",
    "title": "Millennium Prize Problems",
    "creator": "Clay Mathematics Institute",
    "edition": "Research problems",
    "provider": "Clay Mathematics Institute",
    "url": "https://www.claymath.org/millennium-problems/",
    "description": "Official statements and status of the seven problems.",
    "glyph": "?"
  },
  {
    "shelf": "Reference & research",
    "title": "Euler Archive",
    "creator": "University of the Pacific",
    "edition": "Historical works catalogue",
    "provider": "Euler Archive",
    "url": "https://scholarlycommons.pacific.edu/euler-works/",
    "description": "Digitized works and translations of Euler.",
    "glyph": "e"
  },
  {
    "shelf": "Reference & research",
    "title": "Project Gutenberg",
    "creator": "Project Gutenberg",
    "edition": "Digital book collection",
    "provider": "Project Gutenberg",
    "url": "https://www.gutenberg.org/",
    "description": "Historical texts; check local reuse rights.",
    "glyph": "¶"
  },
  {
    "shelf": "Our open-source projects",
    "title": "Geek to Me",
    "creator": "Svyable",
    "edition": "Mathematical atlas · repository",
    "provider": "GitHub",
    "url": "https://github.com/Svyable/geek-to-me",
    "description": "Notation, equation anatomy and experiments.",
    "glyph": "α"
  },
  {
    "shelf": "Our open-source projects",
    "title": "mAIth",
    "creator": "Svyable",
    "edition": "Mathematical learning · repository",
    "provider": "GitHub",
    "url": "https://github.com/Svyable/maith",
    "description": "Quizzes, formulas, glossary and historical figures.",
    "glyph": "∞"
  },
  ...expandedLibraryEntries,
  ...courseLibraryEntries,
  ...researchClassics,
  ...advancedStudyEntries
];
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const searchIndex = libraryEntries.map(entry => ({ entry, text: normalize(Object.values(entry).join(" ")) }));
export function searchLibrary(query: string, shelf: LibraryShelf | 'All shelves' = 'All shelves') {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  return searchIndex.filter(({ entry, text }) => (shelf === "All shelves" || entry.shelf === shelf) && words.every(word => text.includes(word))).map(({ entry }) => entry);
}
