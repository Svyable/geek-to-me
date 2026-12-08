// ═══════════════════════════════════════════════════════════════
// Latin Letters in Mathematics & Science
// ═══════════════════════════════════════════════════════════════

export interface CodeReference {
  latex?: string;
  mathJax?: string;
  lean?: string;
  ascii?: string;
  unicodeCodepoint: string;
  hexCode: string;
  decCode: number;
  utf8Bytes: string;
  htmlEntity?: string;
}

export interface LatinLetterUse {
  domain: string;
  meaning: string;
  example: string;
}

export interface LatinEquationShowcase {
  equation: string;
  name: string;
  description: string;
  symbols: { symbol: string; meaning: string }[];
}

export interface LatinLetter {
  slug: string;
  upper: string;
  lower: string;
  name: string;
  category: LatinCategory;
  description: string;
  uses: LatinLetterUse[];
  equations: LatinEquationShowcase[];
  codes: {
    upper: CodeReference;
    lower: CodeReference;
  };
  relatedSymbols: string[];
  history: { person: string; year: number | string; context: string }[];
  confusionWarning?: string;
  variants?: string[];
}

export type LatinCategory =
  | "Variables & Unknowns"
  | "Constants & Numbers"
  | "Functions & Operators"
  | "Vectors & Matrices"
  | "Units & Dimensions"
  | "Sets & Spaces";

export const latinCategories: LatinCategory[] = [
  "Variables & Unknowns",
  "Constants & Numbers",
  "Functions & Operators",
  "Vectors & Matrices",
  "Units & Dimensions",
  "Sets & Spaces",
];

export function getLatinCategoryColor(cat: LatinCategory): string {
  const map: Record<LatinCategory, string> = {
    "Variables & Unknowns": "bg-[hsl(var(--tag-math))]",
    "Constants & Numbers": "bg-[hsl(var(--tag-physics))]",
    "Functions & Operators": "bg-[hsl(var(--tag-em))]",
    "Vectors & Matrices": "bg-[hsl(var(--tag-mechanics))]",
    "Units & Dimensions": "bg-[hsl(var(--tag-engineering))]",
    "Sets & Spaces": "bg-[hsl(var(--tag-stats))]",
  };
  return map[cat] ?? "bg-[hsl(var(--tag-bg))]";
}

function makeCodeRef(char: string, opts: Partial<CodeReference> = {}): CodeReference {
  const cp = char.codePointAt(0) ?? 0;
  const hex = cp.toString(16).toUpperCase().padStart(4, "0");
  const encoder = new TextEncoder();
  const bytes = Array.from(encoder.encode(char)).map(b => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
  return {
    unicodeCodepoint: `U+${hex}`,
    hexCode: `0x${hex}`,
    decCode: cp,
    utf8Bytes: bytes,
    htmlEntity: opts.htmlEntity,
    latex: opts.latex,
    mathJax: opts.mathJax,
    lean: opts.lean,
    ascii: opts.ascii,
  };
}

export const latinLetters: LatinLetter[] = [
  // ═══ VARIABLES & UNKNOWNS ═══
  {
    slug: "x-variable",
    upper: "X",
    lower: "x",
    name: "X",
    category: "Variables & Unknowns",
    description: "The most universal unknown in mathematics. From al-Khwārizmī's 'shay' (thing) through Spanish 'xay', x became the default symbol for an unknown quantity in algebra.",
    uses: [
      { domain: "Algebra", meaning: "Unknown variable", example: "x² + 2x + 1 = 0" },
      { domain: "Calculus", meaning: "Independent variable", example: "f(x) = sin(x)" },
      { domain: "Statistics", meaning: "Random variable", example: "X ~ N(μ, σ²)" },
      { domain: "Linear Algebra", meaning: "Solution vector", example: "Ax = b" },
      { domain: "Physics", meaning: "Position / displacement", example: "x(t) = x₀ + v₀t + ½at²" },
    ],
    equations: [{
      equation: "x = (−b ± √(b²−4ac)) / 2a",
      name: "Quadratic Formula",
      description: "Solves ax² + bx + c = 0 for the unknown x.",
      symbols: [{ symbol: "x", meaning: "Unknown variable" }, { symbol: "a,b,c", meaning: "Coefficients" }],
    }],
    codes: {
      upper: makeCodeRef("X", { latex: "X", mathJax: "X", lean: "X", ascii: "X", htmlEntity: "&#88;" }),
      lower: makeCodeRef("x", { latex: "x", mathJax: "x", lean: "x", ascii: "x", htmlEntity: "&#120;" }),
    },
    relatedSymbols: ["y-variable", "z-variable"],
    history: [
      { person: "René Descartes", year: 1637, context: "Established the convention of using x, y, z for unknowns and a, b, c for knowns in La Géométrie." },
      { person: "al-Khwārizmī", year: "~820", context: "Used the Arabic word 'shay' (شيء, 'thing') for the unknown quantity in his algebra treatise, which was later transliterated to 'xay' in Spanish." },
      { person: "François Viète", year: 1591, context: "Pioneered systematic use of letters for unknowns in In artem analyticam isagoge, using vowels for unknowns — paving the way for Descartes' x." },
      { person: "Rafael Bombelli", year: 1572, context: "Used placeholder symbols for unknowns in L'Algebra, bridging medieval 'cosa' notation toward modern algebraic symbolism." },
    ],
  },
  {
    slug: "y-variable",
    upper: "Y",
    lower: "y",
    name: "Y",
    category: "Variables & Unknowns",
    description: "Second unknown or dependent variable. In functions y = f(x), y represents the output. In statistics, the response variable.",
    uses: [
      { domain: "Algebra", meaning: "Second unknown", example: "2x + 3y = 7" },
      { domain: "Calculus", meaning: "Dependent variable", example: "y = f(x)" },
      { domain: "Statistics", meaning: "Response/dependent variable", example: "Y = β₀ + β₁X + ε" },
      { domain: "Physics", meaning: "Vertical position", example: "y(t) = v₀t − ½gt²" },
    ],
    equations: [{
      equation: "y = mx + b",
      name: "Slope-Intercept Form",
      description: "Equation of a line with slope m and y-intercept b.",
      symbols: [{ symbol: "y", meaning: "Dependent variable" }, { symbol: "m", meaning: "Slope" }, { symbol: "b", meaning: "y-intercept" }],
    }],
    codes: {
      upper: makeCodeRef("Y", { latex: "Y", mathJax: "Y", lean: "Y", ascii: "Y" }),
      lower: makeCodeRef("y", { latex: "y", mathJax: "y", lean: "y", ascii: "y" }),
    },
    relatedSymbols: ["x-variable", "z-variable"],
    history: [
      { person: "René Descartes", year: 1637, context: "Used alongside x as the second unknown in La Géométrie, establishing the x-y-z convention." },
      { person: "Gottfried Wilhelm Leibniz", year: 1694, context: "Used y as the dependent variable in early differential calculus, writing dy/dx." },
      { person: "Augustin-Louis Cauchy", year: 1821, context: "Formalized y = f(x) notation in Cours d'analyse, cementing y as the standard dependent variable." },
    ],
  },
  {
    slug: "z-variable",
    upper: "Z",
    lower: "z",
    name: "Z",
    category: "Variables & Unknowns",
    description: "Third unknown variable, complex number, or z-score. In 3D geometry, the third coordinate axis. In complex analysis, z = x + iy is the standard complex variable.",
    uses: [
      { domain: "Complex Analysis", meaning: "Complex variable", example: "z = x + iy, |z| = √(x²+y²)" },
      { domain: "Statistics", meaning: "Z-score / standard score", example: "z = (x − μ) / σ" },
      { domain: "3D Geometry", meaning: "Third coordinate", example: "(x, y, z) ∈ ℝ³" },
      { domain: "Physics", meaning: "Atomic number", example: "Z = number of protons" },
    ],
    equations: [{
      equation: "z = (X − μ) / σ",
      name: "Z-Score",
      description: "Standard score measuring how many standard deviations a value is from the mean.",
      symbols: [{ symbol: "z", meaning: "Standard score" }, { symbol: "μ", meaning: "Population mean" }, { symbol: "σ", meaning: "Standard deviation" }],
    }],
    codes: {
      upper: makeCodeRef("Z", { latex: "Z", mathJax: "Z", lean: "Z", ascii: "Z" }),
      lower: makeCodeRef("z", { latex: "z", mathJax: "z", lean: "z", ascii: "z" }),
    },
    relatedSymbols: ["x-variable", "y-variable", "integers"],
    history: [
      { person: "René Descartes", year: 1637, context: "Third of the unknowns convention x, y, z in La Géométrie." },
      { person: "Carl Friedrich Gauss", year: 1799, context: "Used z = x + iy as the standard complex variable in his doctoral thesis on the fundamental theorem of algebra." },
      { person: "Karl Pearson", year: 1900, context: "Introduced the z-score (standard score) for measuring deviations from the mean in statistical analysis." },
    ],
  },
  {
    slug: "n-variable",
    upper: "N",
    lower: "n",
    name: "N",
    category: "Variables & Unknowns",
    description: "Natural number index, count, or sample size. One of the most overloaded letters — N for population size, n for sample size, n for generic natural numbers.",
    uses: [
      { domain: "Statistics", meaning: "Sample size", example: "n = 100 observations" },
      { domain: "Combinatorics", meaning: "Count / natural number", example: "n! = n × (n−1) × ⋯ × 1" },
      { domain: "Physics", meaning: "Number of particles / quantum number", example: "N = Avogadro's number" },
      { domain: "Sequences", meaning: "Index variable", example: "aₙ = aₙ₋₁ + d" },
    ],
    equations: [{
      equation: "n! = n × (n−1) × (n−2) × ⋯ × 1",
      name: "Factorial",
      description: "Product of all positive integers up to n.",
      symbols: [{ symbol: "n", meaning: "Positive integer" }, { symbol: "!", meaning: "Factorial operator" }],
    }],
    codes: {
      upper: makeCodeRef("N", { latex: "N", mathJax: "N", lean: "N", ascii: "N" }),
      lower: makeCodeRef("n", { latex: "n", mathJax: "n", lean: "n", ascii: "n" }),
    },
    relatedSymbols: ["natural-numbers", "summation"],
    history: [
      { person: "Leonhard Euler", year: 1748, context: "Used n extensively for counting and indexing in Introductio in analysin infinitorum." },
      { person: "Blaise Pascal", year: 1654, context: "Used n in his work on the arithmetic triangle (Pascal's triangle) and binomial coefficients." },
      { person: "Pierre de Fermat", year: 1637, context: "Stated his Last Theorem using n: 'no three positive integers satisfy aⁿ + bⁿ = cⁿ for any integer n > 2.'" },
      { person: "Amedeo Avogadro", year: 1811, context: "N became associated with Avogadro's number (6.022 × 10²³), the number of particles in a mole." },
    ],
  },
  {
    slug: "k-variable",
    upper: "K",
    lower: "k",
    name: "K",
    category: "Variables & Unknowns",
    description: "Index variable, constant, or field in algebra. In combinatorics k often denotes 'choose k from n'. In physics, spring constant or Boltzmann constant.",
    uses: [
      { domain: "Combinatorics", meaning: "Selection count", example: "C(n,k) = n! / (k!(n−k)!)" },
      { domain: "Physics", meaning: "Spring constant / wave number", example: "F = −kx (Hooke's law)" },
      { domain: "Algebra", meaning: "Field", example: "k-vector space V over field k" },
      { domain: "Thermodynamics", meaning: "Boltzmann constant", example: "k_B = 1.381 × 10⁻²³ J/K" },
    ],
    equations: [{
      equation: "F = −kx",
      name: "Hooke's Law",
      description: "Restoring force of a spring proportional to displacement.",
      symbols: [{ symbol: "k", meaning: "Spring constant" }, { symbol: "x", meaning: "Displacement" }, { symbol: "F", meaning: "Force" }],
    }],
    codes: {
      upper: makeCodeRef("K", { latex: "K", mathJax: "K", lean: "K", ascii: "K" }),
      lower: makeCodeRef("k", { latex: "k", mathJax: "k", lean: "k", ascii: "k" }),
    },
    relatedSymbols: ["n-variable", "binomial-coefficient"],
    history: [
      { person: "Robert Hooke", year: 1678, context: "Published 'ut tensio, sic vis' (as the extension, so the force), later written F = −kx with k as the spring constant." },
      { person: "Ludwig Boltzmann", year: 1877, context: "Introduced k_B (Boltzmann's constant) connecting temperature to energy at the microscopic scale." },
      { person: "Ernst Steinitz", year: 1910, context: "Used k (from German 'Körper', meaning 'field') as the standard symbol for an algebraic field in abstract algebra." },
    ],
  },
  {
    slug: "t-variable",
    upper: "T",
    lower: "t",
    name: "T",
    category: "Variables & Unknowns",
    description: "Time variable or temperature. In physics, t is the universal symbol for time; T for period, temperature, or a linear transformation.",
    uses: [
      { domain: "Physics", meaning: "Time", example: "x(t) = x₀ + v₀t" },
      { domain: "Physics", meaning: "Temperature (uppercase)", example: "PV = nRT" },
      { domain: "Physics", meaning: "Period of oscillation", example: "T = 2π/ω" },
      { domain: "Statistics", meaning: "t-statistic / t-distribution", example: "t = (x̄ − μ) / (s/√n)" },
      { domain: "Linear Algebra", meaning: "Linear transformation", example: "T: V → W" },
    ],
    equations: [{
      equation: "T = 2π√(L/g)",
      name: "Simple Pendulum Period",
      description: "Period of a simple pendulum of length L under gravity g.",
      symbols: [{ symbol: "T", meaning: "Period" }, { symbol: "L", meaning: "Pendulum length" }, { symbol: "g", meaning: "Gravitational acceleration" }],
    }],
    codes: {
      upper: makeCodeRef("T", { latex: "T", mathJax: "T", lean: "T", ascii: "T" }),
      lower: makeCodeRef("t", { latex: "t", mathJax: "t", lean: "t", ascii: "t" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Galileo Galilei", year: 1638, context: "Used time as the independent variable in kinematic equations in Discorsi, establishing t for time in physics." },
      { person: "Isaac Newton", year: 1687, context: "Made time the fundamental parameter in his laws of motion, writing positions and velocities as functions of t." },
      { person: "William Sealy Gosset", year: 1908, context: "Introduced the t-distribution and t-test under the pseudonym 'Student', giving T its statistical meaning." },
    ],
  },
  {
    slug: "a-variable",
    upper: "A",
    lower: "a",
    name: "A",
    category: "Variables & Unknowns",
    description: "First known constant or coefficient in Descartes' convention. Also used for area, amplitude, and matrices.",
    uses: [
      { domain: "Algebra", meaning: "Coefficient / known constant", example: "ax² + bx + c = 0" },
      { domain: "Geometry", meaning: "Area", example: "A = πr²" },
      { domain: "Physics", meaning: "Amplitude", example: "x(t) = A sin(ωt)" },
      { domain: "Linear Algebra", meaning: "Matrix", example: "Ax = b" },
      { domain: "Physics", meaning: "Acceleration (lowercase)", example: "F = ma" },
    ],
    equations: [{
      equation: "A = πr²",
      name: "Area of a Circle",
      description: "The area enclosed by a circle of radius r.",
      symbols: [{ symbol: "A", meaning: "Area" }, { symbol: "π", meaning: "Pi ≈ 3.14159" }, { symbol: "r", meaning: "Radius" }],
    }],
    codes: {
      upper: makeCodeRef("A", { latex: "A", mathJax: "A", lean: "A", ascii: "A" }),
      lower: makeCodeRef("a", { latex: "a", mathJax: "a", lean: "a", ascii: "a" }),
    },
    relatedSymbols: ["b-variable", "c-variable"],
    history: [
      { person: "René Descartes", year: 1637, context: "Convention: a, b, c for known quantities in La Géométrie." },
      { person: "Archimedes", year: "~250 BC", context: "Used geometric lettering (including the first letters) to label known lengths and areas in his propositions." },
      { person: "Leonhard Euler", year: 1748, context: "Standardized a as the first coefficient in polynomial and series notation." },
    ],
  },
  {
    slug: "b-variable",
    upper: "B",
    lower: "b",
    name: "B",
    category: "Variables & Unknowns",
    description: "Second coefficient, magnetic field strength, or base. In geometry, often the base of a triangle or parallelogram.",
    uses: [
      { domain: "Algebra", meaning: "Second coefficient", example: "ax² + bx + c = 0" },
      { domain: "Physics", meaning: "Magnetic field", example: "F = qv × B" },
      { domain: "Geometry", meaning: "Base length", example: "A = ½bh" },
      { domain: "Logarithms", meaning: "Base", example: "log_b(x)" },
    ],
    equations: [{
      equation: "A = ½bh",
      name: "Triangle Area",
      description: "Area of a triangle with base b and height h.",
      symbols: [{ symbol: "b", meaning: "Base" }, { symbol: "h", meaning: "Height" }],
    }],
    codes: {
      upper: makeCodeRef("B", { latex: "B", mathJax: "B", lean: "B", ascii: "B" }),
      lower: makeCodeRef("b", { latex: "b", mathJax: "b", lean: "b", ascii: "b" }),
    },
    relatedSymbols: ["a-variable", "c-variable"],
    history: [
      { person: "René Descartes", year: 1637, context: "Used b as the second known constant alongside a and c in polynomial equations." },
      { person: "James Clerk Maxwell", year: 1865, context: "Used B for the magnetic flux density (magnetic field) in his electromagnetic theory." },
      { person: "Euclid", year: "~300 BC", context: "Labeled geometric bases and sides with sequential letters in the Elements, a precursor to algebraic b for 'base'." },
    ],
  },
  {
    slug: "c-variable",
    upper: "C",
    lower: "c",
    name: "C",
    category: "Variables & Unknowns",
    description: "Third coefficient, speed of light, concentration, or integration constant. One of the most context-dependent letters in STEM.",
    uses: [
      { domain: "Physics", meaning: "Speed of light", example: "c = 299,792,458 m/s" },
      { domain: "Chemistry", meaning: "Concentration", example: "C = n/V (molarity)" },
      { domain: "Calculus", meaning: "Constant of integration", example: "∫ dx = x + C" },
      { domain: "Algebra", meaning: "Third coefficient", example: "ax² + bx + c = 0" },
      { domain: "Thermodynamics", meaning: "Heat capacity", example: "Q = mcΔT" },
    ],
    equations: [{
      equation: "E = mc²",
      name: "Mass-Energy Equivalence",
      description: "Energy equals mass times the speed of light squared.",
      symbols: [{ symbol: "c", meaning: "Speed of light" }, { symbol: "E", meaning: "Energy" }, { symbol: "m", meaning: "Mass" }],
    }],
    codes: {
      upper: makeCodeRef("C", { latex: "C", mathJax: "C", lean: "C", ascii: "C" }),
      lower: makeCodeRef("c", { latex: "c", mathJax: "c", lean: "c", ascii: "c" }),
    },
    relatedSymbols: ["a-variable", "b-variable"],
    history: [
      { person: "Albert Einstein", year: 1905, context: "Used c for 'celeritas' (Latin for swiftness) as the speed of light in his special relativity papers." },
      { person: "James Clerk Maxwell", year: 1865, context: "Derived the speed of electromagnetic waves and denoted it c, showing it equaled the known speed of light." },
      { person: "Paul Drude", year: 1894, context: "Helped standardize c as the universal symbol for light speed in Lehrbuch der Optik." },
      { person: "Gottfried Wilhelm Leibniz", year: 1684, context: "Used c (and other early-alphabet letters) for constants in his calculus, prefiguring the 'constant of integration' convention." },
    ],
  },

  // ═══ CONSTANTS & NUMBERS ═══
  {
    slug: "e-constant",
    upper: "E",
    lower: "e",
    name: "E / e",
    category: "Constants & Numbers",
    description: "Euler's number e ≈ 2.71828… is the base of the natural logarithm. Uppercase E is used for energy, expected value, and electric field.",
    uses: [
      { domain: "Analysis", meaning: "Base of natural logarithm", example: "e = lim(1 + 1/n)ⁿ as n → ∞" },
      { domain: "Physics", meaning: "Energy (uppercase)", example: "E = mc², E = hf" },
      { domain: "Statistics", meaning: "Expected value (uppercase)", example: "E[X] = Σ xᵢpᵢ" },
      { domain: "Calculus", meaning: "Exponential function", example: "d/dx eˣ = eˣ" },
      { domain: "Physics", meaning: "Electric field (uppercase)", example: "F = qE" },
    ],
    equations: [
      {
        equation: "e = lim_{n→∞} (1 + 1/n)ⁿ",
        name: "Definition of e",
        description: "Euler's number defined as a limit of compound interest.",
        symbols: [{ symbol: "e", meaning: "Euler's number ≈ 2.71828" }, { symbol: "n", meaning: "Number of compounding periods" }],
      },
      {
        equation: "e^(iπ) + 1 = 0",
        name: "Euler's Identity",
        description: "Connects the five most important constants: e, i, π, 1, 0.",
        symbols: [{ symbol: "e", meaning: "Euler's number" }, { symbol: "i", meaning: "Imaginary unit" }, { symbol: "π", meaning: "Pi" }],
      },
    ],
    codes: {
      upper: makeCodeRef("E", { latex: "E", mathJax: "E", lean: "E", ascii: "E" }),
      lower: makeCodeRef("e", { latex: "e", mathJax: "e", lean: "e", ascii: "e" }),
    },
    relatedSymbols: ["infinity", "pi-constant"],
    history: [
      { person: "Jacob Bernoulli", year: 1683, context: "Discovered the constant e ≈ 2.718 through compound interest calculations: lim(1 + 1/n)ⁿ." },
      { person: "Leonhard Euler", year: 1736, context: "Adopted the letter e (possibly from 'exponential') as the base of natural logarithms in Mechanica." },
      { person: "Charles Hermite", year: 1873, context: "Proved that e is transcendental — it cannot be the root of any polynomial with rational coefficients." },
      { person: "Benjamin Peirce", year: 1882, context: "Called Euler's identity e^(iπ) + 1 = 0 'the most remarkable formula in mathematics' in a Harvard lecture." },
    ],
    confusionWarning: "Lowercase e for Euler's number vs uppercase E for energy, expected value, or electric field. In engineering, e sometimes denotes the electron charge.",
  },
  {
    slug: "i-imaginary",
    upper: "I",
    lower: "i",
    name: "I / i",
    category: "Constants & Numbers",
    description: "The imaginary unit i = √(−1). Uppercase I for identity matrix, electric current, or moment of inertia.",
    uses: [
      { domain: "Complex Analysis", meaning: "Imaginary unit", example: "i² = −1, z = a + bi" },
      { domain: "Linear Algebra", meaning: "Identity matrix (uppercase)", example: "AI = IA = A" },
      { domain: "Physics", meaning: "Electric current (uppercase)", example: "V = IR" },
      { domain: "Physics", meaning: "Moment of inertia (uppercase)", example: "τ = Iα" },
      { domain: "Sequences", meaning: "Index variable", example: "Σᵢ₌₁ⁿ aᵢ" },
    ],
    equations: [{
      equation: "i² = −1",
      name: "Definition of Imaginary Unit",
      description: "i is defined as the square root of negative one.",
      symbols: [{ symbol: "i", meaning: "Imaginary unit" }],
    }],
    codes: {
      upper: makeCodeRef("I", { latex: "I", mathJax: "I", lean: "I", ascii: "I" }),
      lower: makeCodeRef("i", { latex: "i", mathJax: "i", lean: "Complex.I", ascii: "i" }),
    },
    relatedSymbols: ["complex-numbers", "e-constant"],
    history: [
      { person: "Leonhard Euler", year: 1777, context: "Introduced the notation i for √(−1) in a memoir to the St. Petersburg Academy." },
      { person: "Carl Friedrich Gauss", year: 1831, context: "Popularized the use of i and established complex numbers as legitimate mathematical objects in Theoria residuorum." },
      { person: "Rafael Bombelli", year: 1572, context: "First systematically worked with √(−1) in L'Algebra, using 'più di meno' before modern i notation existed." },
      { person: "William Rowan Hamilton", year: 1843, context: "Extended complex i into quaternions with i, j, k, each satisfying i² = j² = k² = ijk = −1." },
    ],
  },
  {
    slug: "pi-constant",
    upper: "Π",
    lower: "π",
    name: "Pi",
    category: "Constants & Numbers",
    description: "The ratio of a circle's circumference to its diameter, π ≈ 3.14159…. Irrational and transcendental. Appears across all of mathematics.",
    uses: [
      { domain: "Geometry", meaning: "Circle ratio", example: "C = 2πr, A = πr²" },
      { domain: "Trigonometry", meaning: "Half-period of sine", example: "sin(π) = 0" },
      { domain: "Analysis", meaning: "Appears in integrals", example: "∫₋∞^∞ e^(−x²) dx = √π" },
      { domain: "Physics", meaning: "Ubiquitous constant", example: "T = 2π√(L/g)" },
    ],
    equations: [
      {
        equation: "A = πr²",
        name: "Circle Area",
        description: "Area of a circle with radius r.",
        symbols: [{ symbol: "π", meaning: "Pi ≈ 3.14159…" }, { symbol: "r", meaning: "Radius" }],
      },
      {
        equation: "∫₋∞^∞ e^(−x²) dx = √π",
        name: "Gaussian Integral",
        description: "The integral of the Gaussian function, fundamental to probability and statistics.",
        symbols: [{ symbol: "π", meaning: "Pi" }, { symbol: "e", meaning: "Euler's number" }, { symbol: "x", meaning: "Variable of integration" }],
      },
    ],
    codes: {
      upper: makeCodeRef("Π", { latex: "\\Pi", mathJax: "\\Pi", lean: "Real.pi", ascii: "Pi", htmlEntity: "&Pi;" }),
      lower: makeCodeRef("π", { latex: "\\pi", mathJax: "\\pi", lean: "Real.pi", ascii: "pi", htmlEntity: "&pi;" }),
    },
    relatedSymbols: ["e-constant", "infinity"],
    history: [
      { person: "Archimedes", year: "~250 BC", context: "Approximated π between 3 10/71 and 3 1/7 using inscribed and circumscribed 96-gons." },
      { person: "William Jones", year: 1706, context: "First used the Greek letter π for the circle ratio in Synopsis Palmariorum Matheseos." },
      { person: "Leonhard Euler", year: 1736, context: "Popularized π notation globally through his influential textbooks, making it the universal standard." },
      { person: "Ferdinand von Lindemann", year: 1882, context: "Proved π is transcendental, settling the ancient problem of squaring the circle as impossible." },
    ],
    confusionWarning: "Uppercase Π denotes a product (∏), while lowercase π is the circle constant. In number theory, π(x) counts primes up to x.",
  },

  // ═══ FUNCTIONS & OPERATORS ═══
  {
    slug: "f-function",
    upper: "F",
    lower: "f",
    name: "F / f",
    category: "Functions & Operators",
    description: "The default letter for functions. f(x) is the most common function notation. Uppercase F for force, antiderivatives, or cumulative distribution functions.",
    uses: [
      { domain: "Calculus", meaning: "Generic function", example: "f(x) = x² + 1" },
      { domain: "Physics", meaning: "Force (uppercase)", example: "F = ma" },
      { domain: "Calculus", meaning: "Antiderivative (uppercase)", example: "F'(x) = f(x)" },
      { domain: "Statistics", meaning: "CDF (uppercase)", example: "F(x) = P(X ≤ x)" },
      { domain: "Physics", meaning: "Frequency (lowercase)", example: "E = hf" },
    ],
    equations: [{
      equation: "F = ma",
      name: "Newton's Second Law",
      description: "Force equals mass times acceleration.",
      symbols: [{ symbol: "F", meaning: "Net force" }, { symbol: "m", meaning: "Mass" }, { symbol: "a", meaning: "Acceleration" }],
    }],
    codes: {
      upper: makeCodeRef("F", { latex: "F", mathJax: "F", lean: "F", ascii: "F" }),
      lower: makeCodeRef("f", { latex: "f", mathJax: "f", lean: "f", ascii: "f" }),
    },
    relatedSymbols: ["g-function"],
    history: [
      { person: "Leonhard Euler", year: 1734, context: "Introduced f(x) notation for functions in Commentarii academiae scientiarum Petropolitanae." },
      { person: "Isaac Newton", year: 1687, context: "Used F for 'vis' (force) in Principia Mathematica, establishing F = ma." },
      { person: "Johann Bernoulli", year: 1718, context: "Among the first to adopt Euler's function notation, using f and φ for different functions." },
      { person: "Peter Gustav Lejeune Dirichlet", year: 1837, context: "Refined the modern concept of a function as an arbitrary correspondence, making f(x) rigorous." },
    ],
  },
  {
    slug: "g-function",
    upper: "G",
    lower: "g",
    name: "G / g",
    category: "Functions & Operators",
    description: "Second function or gravitational constant. g ≈ 9.81 m/s² for Earth's surface gravity. G is Newton's gravitational constant.",
    uses: [
      { domain: "Calculus", meaning: "Second function", example: "f ∘ g — composition" },
      { domain: "Physics", meaning: "Gravitational acceleration", example: "g ≈ 9.81 m/s²" },
      { domain: "Physics", meaning: "Gravitational constant (uppercase)", example: "F = GMm/r²" },
      { domain: "Group Theory", meaning: "Group (uppercase)", example: "G = (S, ·)" },
    ],
    equations: [{
      equation: "F = GMm/r²",
      name: "Newton's Law of Gravitation",
      description: "Gravitational force between two masses.",
      symbols: [{ symbol: "G", meaning: "Gravitational constant" }, { symbol: "M,m", meaning: "Masses" }, { symbol: "r", meaning: "Distance" }],
    }],
    codes: {
      upper: makeCodeRef("G", { latex: "G", mathJax: "G", lean: "G", ascii: "G" }),
      lower: makeCodeRef("g", { latex: "g", mathJax: "g", lean: "g", ascii: "g" }),
    },
    relatedSymbols: ["f-function"],
    history: [
      { person: "Isaac Newton", year: 1687, context: "Established gravitational theory in Principia, with G later named in his honor." },
      { person: "Henry Cavendish", year: 1798, context: "First measured the gravitational constant G in his famous torsion balance experiment." },
      { person: "Galileo Galilei", year: 1604, context: "Measured gravitational acceleration g ≈ 9.8 m/s² through inclined plane experiments." },
      { person: "Évariste Galois", year: 1832, context: "Used G for 'groupe' in his foundational work on group theory, a convention still used in abstract algebra." },
    ],
  },
  {
    slug: "p-variable",
    upper: "P",
    lower: "p",
    name: "P / p",
    category: "Functions & Operators",
    description: "Probability, pressure, momentum, or polynomial. P(A) for probability of event A; p for momentum, prime number, or p-value.",
    uses: [
      { domain: "Probability", meaning: "Probability", example: "P(A ∩ B) = P(A)P(B|A)" },
      { domain: "Physics", meaning: "Momentum (lowercase)", example: "p = mv" },
      { domain: "Physics", meaning: "Pressure (uppercase)", example: "PV = nRT" },
      { domain: "Statistics", meaning: "p-value", example: "p < 0.05 → reject H₀" },
      { domain: "Number Theory", meaning: "Prime number", example: "p | ab ⟹ p | a or p | b" },
    ],
    equations: [{
      equation: "PV = nRT",
      name: "Ideal Gas Law",
      description: "Relates pressure, volume, amount, and temperature of an ideal gas.",
      symbols: [{ symbol: "P", meaning: "Pressure" }, { symbol: "V", meaning: "Volume" }, { symbol: "n", meaning: "Amount (moles)" }, { symbol: "R", meaning: "Gas constant" }, { symbol: "T", meaning: "Temperature" }],
    }],
    codes: {
      upper: makeCodeRef("P", { latex: "P", mathJax: "P", lean: "P", ascii: "P" }),
      lower: makeCodeRef("p", { latex: "p", mathJax: "p", lean: "p", ascii: "p" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Blaise Pascal", year: 1654, context: "Formalized probability theory in correspondence with Fermat, using P for 'probabilité'." },
      { person: "Pierre-Simon Laplace", year: 1812, context: "Systematized probability notation P(A) in Théorie analytique des probabilités." },
      { person: "Isaac Newton", year: 1687, context: "Used p = mv for momentum (from Latin 'petere', to seek/rush) in the Principia." },
      { person: "Ronald Fisher", year: 1925, context: "Introduced the p-value concept in Statistical Methods for Research Workers." },
    ],
  },
  {
    slug: "r-variable",
    upper: "R",
    lower: "r",
    name: "R / r",
    category: "Variables & Unknowns",
    description: "Radius, correlation coefficient, or ring. r for radius and distance; R for the gas constant, resistance, or a ring in abstract algebra.",
    uses: [
      { domain: "Geometry", meaning: "Radius", example: "A = πr²" },
      { domain: "Statistics", meaning: "Correlation coefficient", example: "r ∈ [−1, 1]" },
      { domain: "Physics", meaning: "Electrical resistance (uppercase)", example: "V = IR" },
      { domain: "Chemistry", meaning: "Gas constant (uppercase)", example: "R = 8.314 J/(mol·K)" },
      { domain: "Algebra", meaning: "Ring (uppercase)", example: "R is a commutative ring" },
    ],
    equations: [{
      equation: "V = IR",
      name: "Ohm's Law",
      description: "Voltage equals current times resistance.",
      symbols: [{ symbol: "V", meaning: "Voltage" }, { symbol: "I", meaning: "Current" }, { symbol: "R", meaning: "Resistance" }],
    }],
    codes: {
      upper: makeCodeRef("R", { latex: "R", mathJax: "R", lean: "R", ascii: "R" }),
      lower: makeCodeRef("r", { latex: "r", mathJax: "r", lean: "r", ascii: "r" }),
    },
    relatedSymbols: ["reals"],
    history: [
      { person: "Euclid", year: "~300 BC", context: "Used 'radius' (Latin for 'ray') in geometric constructions; r became the standard abbreviation." },
      { person: "Georg Ohm", year: 1827, context: "Introduced R for electrical resistance in Ohm's Law: V = IR." },
      { person: "Karl Pearson", year: 1896, context: "Defined the correlation coefficient r, now fundamental in statistics." },
      { person: "August Kekulé", year: 1858, context: "Used R (from German 'Rest', meaning residue) as a placeholder for chemical groups in organic chemistry." },
    ],
  },
  {
    slug: "v-variable",
    upper: "V",
    lower: "v",
    name: "V / v",
    category: "Variables & Unknowns",
    description: "Velocity, volume, voltage, or vector space. One of the most versatile letters across physics, engineering, and algebra.",
    uses: [
      { domain: "Physics", meaning: "Velocity (lowercase)", example: "v = ds/dt" },
      { domain: "Physics", meaning: "Volume (uppercase)", example: "V = lwh" },
      { domain: "Physics", meaning: "Voltage / potential (uppercase)", example: "V = IR" },
      { domain: "Linear Algebra", meaning: "Vector space (uppercase)", example: "V is a vector space over ℝ" },
    ],
    equations: [{
      equation: "v = v₀ + at",
      name: "Kinematic Equation",
      description: "Velocity as a function of initial velocity, acceleration, and time.",
      symbols: [{ symbol: "v", meaning: "Final velocity" }, { symbol: "v₀", meaning: "Initial velocity" }, { symbol: "a", meaning: "Acceleration" }],
    }],
    codes: {
      upper: makeCodeRef("V", { latex: "V", mathJax: "V", lean: "V", ascii: "V" }),
      lower: makeCodeRef("v", { latex: "v", mathJax: "v", lean: "v", ascii: "v" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Galileo Galilei", year: 1638, context: "Described velocity as the rate of change of position in Discorsi, establishing v for velocity." },
      { person: "Alessandro Volta", year: 1800, context: "The unit 'volt' (V) was named after him, making V the standard symbol for electric potential." },
      { person: "Hermann Grassmann", year: 1844, context: "Introduced abstract vector spaces (Ausdehnungslehre), with V later becoming the standard notation for a vector space." },
    ],
  },
  {
    slug: "m-variable",
    upper: "M",
    lower: "m",
    name: "M / m",
    category: "Units & Dimensions",
    description: "Mass, matrix, or slope. m for mass in F = ma, slope in y = mx + b. M for molar mass or a matrix.",
    uses: [
      { domain: "Physics", meaning: "Mass", example: "F = ma, E = mc²" },
      { domain: "Algebra", meaning: "Slope", example: "y = mx + b" },
      { domain: "Linear Algebra", meaning: "Matrix (uppercase)", example: "M ∈ ℝⁿˣⁿ" },
      { domain: "Chemistry", meaning: "Molar mass (uppercase)", example: "M(H₂O) = 18.015 g/mol" },
    ],
    equations: [{
      equation: "F = ma",
      name: "Newton's Second Law",
      description: "Force equals mass times acceleration.",
      symbols: [{ symbol: "m", meaning: "Mass" }, { symbol: "a", meaning: "Acceleration" }, { symbol: "F", meaning: "Force" }],
    }],
    codes: {
      upper: makeCodeRef("M", { latex: "M", mathJax: "M", lean: "M", ascii: "M" }),
      lower: makeCodeRef("m", { latex: "m", mathJax: "m", lean: "m", ascii: "m" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Isaac Newton", year: 1687, context: "Used m for 'massa' (Latin for mass) in his laws of motion: F = ma." },
      { person: "René Descartes", year: 1637, context: "Used m for the slope of a line, possibly from French 'montée' (ascent), though the origin is debated." },
      { person: "Arthur Cayley", year: 1858, context: "Formalized matrix notation using capital M, establishing the convention in linear algebra." },
    ],
  },
  {
    slug: "h-variable",
    upper: "H",
    lower: "h",
    name: "H / h",
    category: "Constants & Numbers",
    description: "Planck's constant, height, or Hamiltonian. h ≈ 6.626 × 10⁻³⁴ J·s is fundamental to quantum mechanics. ℏ = h/(2π) is the reduced Planck constant.",
    uses: [
      { domain: "Quantum Mechanics", meaning: "Planck's constant", example: "E = hf" },
      { domain: "Quantum Mechanics", meaning: "Reduced Planck constant", example: "ℏ = h/(2π)" },
      { domain: "Geometry", meaning: "Height", example: "A = ½bh" },
      { domain: "Physics", meaning: "Hamiltonian (uppercase, calligraphic)", example: "H|ψ⟩ = E|ψ⟩" },
    ],
    equations: [
      {
        equation: "E = hf",
        name: "Planck-Einstein Relation",
        description: "Energy of a photon equals Planck's constant times frequency.",
        symbols: [{ symbol: "h", meaning: "Planck's constant" }, { symbol: "f", meaning: "Frequency" }, { symbol: "E", meaning: "Energy" }],
      },
      {
        equation: "ΔxΔp ≥ ℏ/2",
        name: "Heisenberg Uncertainty Principle",
        description: "The product of uncertainties in position and momentum has a fundamental lower bound.",
        symbols: [{ symbol: "ℏ", meaning: "Reduced Planck constant h/(2π)" }, { symbol: "Δx", meaning: "Position uncertainty" }, { symbol: "Δp", meaning: "Momentum uncertainty" }],
      },
    ],
    codes: {
      upper: makeCodeRef("H", { latex: "H", mathJax: "H", lean: "H", ascii: "H" }),
      lower: makeCodeRef("h", { latex: "h", mathJax: "h", lean: "h", ascii: "h" }),
    },
    relatedSymbols: ["e-constant"],
    history: [
      { person: "Max Planck", year: 1900, context: "Introduced h (from German 'Hilfsgrößse', auxiliary quantity) to explain blackbody radiation, launching quantum theory." },
      { person: "Albert Einstein", year: 1905, context: "Used E = hf to explain the photoelectric effect, proving light comes in discrete quanta and cementing h in physics." },
      { person: "Niels Bohr", year: 1913, context: "Used h in his atomic model, quantizing angular momentum as multiples of ℏ = h/(2π)." },
      { person: "Paul Dirac", year: 1930, context: "Introduced the reduced Planck constant ℏ ('h-bar') for convenience in quantum mechanics, now ubiquitous." },
    ],
    confusionWarning: "Lowercase h can be confused with ℏ (h-bar). In physics contexts, h is the full Planck constant while ℏ = h/(2π) is the reduced form.",
    variants: ["ℏ (h-bar, reduced Planck constant)"],
  },
  {
    slug: "d-variable",
    upper: "D",
    lower: "d",
    name: "D / d",
    category: "Functions & Operators",
    description: "Differential operator, distance, dimension, or derivative. d/dx is the derivative operator; D for dimension or discriminant.",
    uses: [
      { domain: "Calculus", meaning: "Differential", example: "dy/dx, df = f'(x)dx" },
      { domain: "Geometry", meaning: "Distance / diameter", example: "d(P,Q) = |PQ|" },
      { domain: "Algebra", meaning: "Discriminant (uppercase)", example: "D = b² − 4ac" },
      { domain: "Topology", meaning: "Dimension", example: "dim(ℝⁿ) = n" },
    ],
    equations: [{
      equation: "D = b² − 4ac",
      name: "Discriminant",
      description: "Determines the nature of roots of a quadratic equation.",
      symbols: [{ symbol: "D", meaning: "Discriminant" }, { symbol: "a,b,c", meaning: "Quadratic coefficients" }],
    }],
    codes: {
      upper: makeCodeRef("D", { latex: "D", mathJax: "D", lean: "D", ascii: "D" }),
      lower: makeCodeRef("d", { latex: "d", mathJax: "d", lean: "d", ascii: "d" }),
    },
    relatedSymbols: ["partial-derivative"],
    history: [
      { person: "Gottfried Wilhelm Leibniz", year: 1675, context: "Introduced d for differentials in calculus notation, writing dy/dx for the derivative." },
      { person: "Augustin-Louis Cauchy", year: 1823, context: "Formalized limits and continuity using differentials d in Résumé des leçons, making dx rigorous." },
      { person: "Élie Cartan", year: 1899, context: "Extended d to exterior derivatives of differential forms, creating the framework for modern differential geometry." },
      { person: "Gerolamo Cardano", year: 1545, context: "Computed the discriminant D = b² − 4ac to classify roots of cubic equations in Ars Magna." },
    ],
    confusionWarning: "Lowercase d is used for both the differential operator (dx) and partial derivatives use ∂. Don't confuse d/dx (ordinary) with ∂/∂x (partial).",
    variants: ["∂ (partial derivative)", "δ (variation)"],
  },
  {
    slug: "l-variable",
    upper: "L",
    lower: "l",
    name: "L / l",
    category: "Functions & Operators",
    description: "Length, Lagrangian, or angular momentum. L for Lagrangian in classical mechanics, length in geometry, or a linear operator.",
    uses: [
      { domain: "Physics", meaning: "Lagrangian (uppercase)", example: "L = T − V" },
      { domain: "Physics", meaning: "Angular momentum (uppercase)", example: "L = r × p" },
      { domain: "Geometry", meaning: "Length", example: "l = 2πr (circumference)" },
      { domain: "Physics", meaning: "Inductance (uppercase)", example: "V = L(dI/dt)" },
    ],
    equations: [
      {
        equation: "L = T − V",
        name: "Lagrangian",
        description: "Kinetic energy minus potential energy, foundational in analytical mechanics.",
        symbols: [{ symbol: "L", meaning: "Lagrangian" }, { symbol: "T", meaning: "Kinetic energy" }, { symbol: "V", meaning: "Potential energy" }],
      },
      {
        equation: "d/dt(∂L/∂q̇) − ∂L/∂q = 0",
        name: "Euler-Lagrange Equation",
        description: "The fundamental equation of variational calculus, governing the dynamics of mechanical systems.",
        symbols: [{ symbol: "L", meaning: "Lagrangian" }, { symbol: "q", meaning: "Generalized coordinate" }, { symbol: "q̇", meaning: "Time derivative of q" }],
      },
    ],
    codes: {
      upper: makeCodeRef("L", { latex: "L", mathJax: "L", lean: "L", ascii: "L" }),
      lower: makeCodeRef("l", { latex: "l", mathJax: "l", lean: "l", ascii: "l" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Joseph-Louis Lagrange", year: 1788, context: "Formulated Lagrangian mechanics (L = T − V) in Mécanique analytique, the foundation of modern theoretical physics." },
      { person: "Michael Faraday", year: 1831, context: "Discovered electromagnetic induction; L was later adopted for inductance (from Lenz's law) in his honor." },
      { person: "Emmy Noether", year: 1918, context: "Used the Lagrangian L in her celebrated theorem connecting symmetries to conservation laws." },
      { person: "Pierre-Simon Laplace", year: 1799, context: "Defined the Laplace operator (∇²) and Laplace transform ℒ{f}, extending L into analysis and differential equations." },
    ],
    confusionWarning: "Lowercase l is easily confused with 1 (one) and I (uppercase i) in many fonts. Some styles use ℓ (script l) to disambiguate.",
    variants: ["ℓ (script l)"],
  },
  {
    slug: "s-variable",
    upper: "S",
    lower: "s",
    name: "S / s",
    category: "Variables & Unknowns",
    description: "Entropy, arc length, standard deviation (sample), or a set. S for entropy in thermodynamics; s for displacement or sample standard deviation.",
    uses: [
      { domain: "Thermodynamics", meaning: "Entropy (uppercase)", example: "ΔS ≥ 0 (second law)" },
      { domain: "Physics", meaning: "Displacement / arc length", example: "s = ∫ v dt" },
      { domain: "Statistics", meaning: "Sample standard deviation", example: "s = √(Σ(xᵢ−x̄)²/(n−1))" },
      { domain: "Set Theory", meaning: "A set (uppercase)", example: "S = {1, 2, 3}" },
    ],
    equations: [
      {
        equation: "dS ≥ δQ/T",
        name: "Clausius Inequality",
        description: "Entropy change is at least the heat transferred divided by temperature.",
        symbols: [{ symbol: "S", meaning: "Entropy" }, { symbol: "Q", meaning: "Heat" }, { symbol: "T", meaning: "Temperature" }],
      },
      {
        equation: "S = k_B ln Ω",
        name: "Boltzmann Entropy Formula",
        description: "Entropy as a function of the number of microstates, connecting thermodynamics to statistical mechanics.",
        symbols: [{ symbol: "S", meaning: "Entropy" }, { symbol: "k_B", meaning: "Boltzmann constant" }, { symbol: "Ω", meaning: "Number of microstates" }],
      },
    ],
    codes: {
      upper: makeCodeRef("S", { latex: "S", mathJax: "S", lean: "S", ascii: "S" }),
      lower: makeCodeRef("s", { latex: "s", mathJax: "s", lean: "s", ascii: "s" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Rudolf Clausius", year: 1865, context: "Coined the term 'entropy' (S) from Greek τροπή (transformation), choosing S for unknown reasons — possibly from 'Summe' (sum)." },
      { person: "Ludwig Boltzmann", year: 1877, context: "Connected entropy to statistical mechanics with S = k log W, engraved on his tombstone." },
      { person: "Claude Shannon", year: 1948, context: "Adopted S (and H) for information entropy in A Mathematical Theory of Communication, bridging physics and information theory." },
      { person: "J. Willard Gibbs", year: 1876, context: "Extended thermodynamic entropy S into Gibbs free energy G = H − TS, central to chemistry and materials science." },
    ],
    confusionWarning: "Uppercase S is used for entropy, action, and sets. In statistics, lowercase s denotes sample standard deviation while σ (sigma) is the population value.",
  },
  {
    slug: "w-variable",
    upper: "W",
    lower: "w",
    name: "W / w",
    category: "Variables & Unknowns",
    description: "Work, weight, or width. W for work done by a force in physics; also the Lambert W function in mathematics.",
    uses: [
      { domain: "Physics", meaning: "Work", example: "W = F · d = ∫ F · ds" },
      { domain: "Physics", meaning: "Weight", example: "W = mg" },
      { domain: "Mathematics", meaning: "Lambert W function", example: "W(x)e^(W(x)) = x" },
    ],
    equations: [{
      equation: "W = ∫ F · ds",
      name: "Work Done by Force",
      description: "Work as the line integral of force along a path.",
      symbols: [{ symbol: "W", meaning: "Work" }, { symbol: "F", meaning: "Force" }, { symbol: "s", meaning: "Displacement" }],
    }],
    codes: {
      upper: makeCodeRef("W", { latex: "W", mathJax: "W", lean: "W", ascii: "W" }),
      lower: makeCodeRef("w", { latex: "w", mathJax: "w", lean: "w", ascii: "w" }),
    },
    relatedSymbols: [],
    history: [
      { person: "Gaspard-Gustave de Coriolis", year: 1829, context: "Formalized the concept of mechanical work (W = F · d) in Du calcul de l'effet des machines." },
      { person: "James Prescott Joule", year: 1845, context: "Experimentally established the mechanical equivalent of heat, making W central to thermodynamics." },
      { person: "Johann Heinrich Lambert", year: 1758, context: "Introduced what became the Lambert W function, later named W in his honor." },
    ],
  },
  {
    slug: "q-variable",
    upper: "Q",
    lower: "q",
    name: "Q / q",
    category: "Variables & Unknowns",
    description: "Electric charge, heat, or generalized coordinate. q for charge in electromagnetism; Q for heat transfer in thermodynamics.",
    uses: [
      { domain: "Physics", meaning: "Electric charge", example: "F = kq₁q₂/r²" },
      { domain: "Thermodynamics", meaning: "Heat transferred (uppercase)", example: "Q = mcΔT" },
      { domain: "Mechanics", meaning: "Generalized coordinate", example: "Lagrange equations: d/dt(∂L/∂q̇) − ∂L/∂q = 0" },
    ],
    equations: [{
      equation: "F = kq₁q₂/r²",
      name: "Coulomb's Law",
      description: "Electrostatic force between two point charges.",
      symbols: [{ symbol: "q", meaning: "Electric charge" }, { symbol: "k", meaning: "Coulomb's constant" }, { symbol: "r", meaning: "Distance" }],
    }],
    codes: {
      upper: makeCodeRef("Q", { latex: "Q", mathJax: "Q", lean: "Q", ascii: "Q" }),
      lower: makeCodeRef("q", { latex: "q", mathJax: "q", lean: "q", ascii: "q" }),
    },
    relatedSymbols: ["rationals"],
    history: [
      { person: "Charles-Augustin de Coulomb", year: 1785, context: "Used q for charge ('quantité d'électricité') in his law of electrostatic force." },
      { person: "Joseph-Louis Lagrange", year: 1788, context: "Introduced q for generalized coordinates in Mécanique analytique, now fundamental to Hamiltonian and Lagrangian mechanics." },
      { person: "Rudolf Clausius", year: 1850, context: "Used Q for heat transfer in his formulation of the second law of thermodynamics." },
    ],
  },

  // ═══ ADDITIONAL LETTERS ═══
  {
    slug: "u-variable",
    upper: "U",
    lower: "u",
    name: "U / u",
    category: "Variables & Unknowns",
    description: "Internal energy in thermodynamics, potential energy in mechanics, and a common substitution variable in integral calculus. In linear algebra, U often denotes a unitary or upper-triangular matrix.",
    uses: [
      { domain: "Thermodynamics", meaning: "Internal energy", example: "dU = δQ − δW" },
      { domain: "Calculus", meaning: "Substitution variable", example: "∫f(g(x))g′(x)dx, let u = g(x)" },
      { domain: "Mechanics", meaning: "Potential energy", example: "U = mgh" },
      { domain: "Linear Algebra", meaning: "Unitary matrix", example: "U†U = I" },
      { domain: "Fluid Dynamics", meaning: "Velocity component (x-dir)", example: "u = dx/dt" },
    ],
    equations: [
      {
        equation: "dU = TdS − PdV",
        name: "Fundamental Thermodynamic Relation",
        description: "Relates changes in internal energy to entropy and volume for a closed system.",
        symbols: [
          { symbol: "U", meaning: "Internal energy" },
          { symbol: "T", meaning: "Temperature" },
          { symbol: "S", meaning: "Entropy" },
          { symbol: "P", meaning: "Pressure" },
          { symbol: "V", meaning: "Volume" },
        ],
      },
      {
        equation: "∫f(g(x))g′(x)dx = ∫f(u)du",
        name: "U-Substitution (Integration)",
        description: "The most common technique for evaluating integrals by change of variable.",
        symbols: [
          { symbol: "u", meaning: "Substitution variable u = g(x)" },
          { symbol: "du", meaning: "Differential of u" },
        ],
      },
    ],
    codes: {
      upper: makeCodeRef("U", { latex: "U", mathJax: "U", lean: "U", ascii: "U", htmlEntity: "&#85;" }),
      lower: makeCodeRef("u", { latex: "u", mathJax: "u", lean: "u", ascii: "u", htmlEntity: "&#117;" }),
    },
    relatedSymbols: ["energy", "potential"],
    confusionWarning: "Lowercase u can be confused with μ (Greek mu) in handwriting. In some European traditions, u and v were interchangeable letters historically.",
    variants: ["𝐔", "𝑢", "û", "ū"],
    history: [
      { person: "Rudolf Clausius", year: 1850, context: "Introduced U for the internal energy of a thermodynamic system in his formulation of the first law." },
      { person: "Josiah Willard Gibbs", year: 1873, context: "Adopted U for internal energy in his foundational work on chemical thermodynamics and phase equilibria." },
      { person: "Augustin-Louis Cauchy", year: 1823, context: "Used substitution methods (u-substitution) systematically in his Résumé des leçons on infinitesimal calculus." },
      { person: "John von Neumann", year: 1929, context: "Formalized the concept of unitary matrices U in quantum mechanics, where U†U = I preserves inner products." },
    ],
  },
  {
    slug: "j-variable",
    upper: "J",
    lower: "j",
    name: "J / j",
    category: "Variables & Unknowns",
    description: "Current density in electromagnetism, the imaginary unit in electrical engineering (to avoid confusion with i for current), angular momentum quantum number, and a common index variable alongside i and k.",
    uses: [
      { domain: "Electrical Engineering", meaning: "Imaginary unit (instead of i)", example: "Z = R + jωL" },
      { domain: "Physics", meaning: "Current density", example: "∇ × B = μ₀J" },
      { domain: "Quantum Mechanics", meaning: "Total angular momentum quantum number", example: "J = L + S" },
      { domain: "Programming", meaning: "Loop index variable", example: "for j = 1 to n" },
      { domain: "Mechanics", meaning: "Moment of inertia (sometimes)", example: "J = ∫r²dm" },
    ],
    equations: [
      {
        equation: "∇ × H = J + ∂D/∂t",
        name: "Ampère–Maxwell Law",
        description: "Relates the curl of the magnetic field to current density and changing electric displacement.",
        symbols: [
          { symbol: "H", meaning: "Magnetic field intensity" },
          { symbol: "J", meaning: "Free current density" },
          { symbol: "D", meaning: "Electric displacement field" },
        ],
      },
      {
        equation: "Z = R + jX",
        name: "Complex Impedance",
        description: "Electrical impedance as a complex number using j as the imaginary unit.",
        symbols: [
          { symbol: "Z", meaning: "Impedance" },
          { symbol: "R", meaning: "Resistance" },
          { symbol: "j", meaning: "Imaginary unit (√−1)" },
          { symbol: "X", meaning: "Reactance" },
        ],
      },
    ],
    codes: {
      upper: makeCodeRef("J", { latex: "J", mathJax: "J", lean: "J", ascii: "J", htmlEntity: "&#74;" }),
      lower: makeCodeRef("j", { latex: "j", mathJax: "j", lean: "j", ascii: "j", htmlEntity: "&#106;" }),
    },
    relatedSymbols: ["current", "imaginary"],
    confusionWarning: "In electrical engineering j = √(−1) because i already represents current. In pure mathematics, i is always used for the imaginary unit instead.",
    variants: ["𝐉", "𝑗", "ĵ"],
    history: [
      { person: "André-Marie Ampère", year: 1826, context: "Described the relationship between current and magnetic fields; J later became standard notation for current density." },
      { person: "Charles Proteus Steinmetz", year: 1893, context: "Popularized j for the imaginary unit in AC circuit analysis to avoid confusion with i (current)." },
      { person: "James Clerk Maxwell", year: 1865, context: "Used J for current density in his unified electromagnetic field equations." },
      { person: "Alfred Landé", year: 1921, context: "Introduced the total angular momentum quantum number J in atomic spectroscopy, combining orbital and spin angular momenta." },
    ],
  },
  {
    slug: "o-variable",
    upper: "O",
    lower: "o",
    name: "O / o",
    category: "Functions & Operators",
    description: "Big-O notation for asymptotic upper bounds in computer science and mathematics. Also used for the origin point in geometry, the order of a group in abstract algebra, and as a placeholder for the zero element.",
    uses: [
      { domain: "Computer Science", meaning: "Big-O asymptotic notation", example: "Merge sort is O(n log n)" },
      { domain: "Algebra", meaning: "Order of a group or element", example: "o(g) = |⟨g⟩|" },
      { domain: "Geometry", meaning: "Origin point", example: "O = (0, 0, 0)" },
      { domain: "Number Theory", meaning: "Little-o / Big-O growth rates", example: "π(x) = x/ln(x) + o(x/ln(x))" },
      { domain: "Chemistry", meaning: "Oxygen (element)", example: "H₂O" },
    ],
    equations: [
      {
        equation: "f(n) = O(g(n)) ⇔ ∃c,n₀: f(n) ≤ cg(n) ∀n ≥ n₀",
        name: "Big-O Definition",
        description: "Formal definition of asymptotic upper bound — f grows no faster than g up to a constant factor.",
        symbols: [
          { symbol: "O", meaning: "Big-O asymptotic bound" },
          { symbol: "f, g", meaning: "Functions being compared" },
          { symbol: "c, n₀", meaning: "Constant and threshold" },
        ],
      },
      {
        equation: "eˣ = 1 + x + x²/2! + O(x³)",
        name: "Taylor Expansion with Big-O Remainder",
        description: "Using Big-O to express the error term in a polynomial approximation.",
        symbols: [
          { symbol: "O(x³)", meaning: "Terms of order x³ and higher" },
        ],
      },
    ],
    codes: {
      upper: makeCodeRef("O", { latex: "O", mathJax: "O", lean: "O", ascii: "O", htmlEntity: "&#79;" }),
      lower: makeCodeRef("o", { latex: "o", mathJax: "o", lean: "o", ascii: "o", htmlEntity: "&#111;" }),
    },
    relatedSymbols: ["complexity", "order"],
    confusionWarning: "Easily confused with 0 (zero) and Ο (Greek omicron). Always use a distinct typeface; in many fonts O and 0 are nearly identical.",
    variants: ["𝒪", "𝐎", "𝑂"],
    history: [
      { person: "Paul Bachmann", year: 1894, context: "Introduced Big-O notation in Die Analytische Zahlentheorie to describe the growth rate of number-theoretic functions." },
      { person: "Edmund Landau", year: 1909, context: "Popularized both Big-O and little-o notation in his Handbuch der Lehre von der Verteilung der Primzahlen." },
      { person: "Donald Knuth", year: 1976, context: "Systematized and advocated for precise use of O, Ω, and Θ notation in The Art of Computer Programming." },
      { person: "Euclid", year: "~300 BCE", context: "Used O to label the origin and center point in geometric constructions in the Elements." },
    ],
  },
  {
    slug: "epsilon-variable",
    upper: "E",
    lower: "ε",
    name: "ε (epsilon)",
    category: "Variables & Unknowns",
    description: "While Greek in origin, ε is ubiquitous in Latin-script mathematics for arbitrarily small positive quantities, error terms, and permittivity in physics. It bridges the Greek and Latin mathematical traditions.",
    uses: [
      { domain: "Analysis", meaning: "Arbitrarily small positive number", example: "∀ε > 0, ∃δ > 0 such that…" },
      { domain: "Physics", meaning: "Permittivity", example: "ε₀ = 8.854 × 10⁻¹² F/m" },
      { domain: "Engineering", meaning: "Strain", example: "ε = ΔL/L₀" },
      { domain: "Statistics", meaning: "Error term / residual", example: "Y = Xβ + ε" },
    ],
    equations: [
      {
        equation: "|f(x) − L| < ε whenever 0 < |x − a| < δ",
        name: "Epsilon-Delta Limit Definition",
        description: "The rigorous definition of a limit, foundation of real analysis.",
        symbols: [
          { symbol: "ε", meaning: "Arbitrarily small positive number" },
          { symbol: "δ", meaning: "Corresponding neighborhood radius" },
          { symbol: "L", meaning: "Limit value" },
        ],
      },
      {
        equation: "D = ε₀E + P",
        name: "Electric Displacement Field",
        description: "Relates electric displacement to permittivity, electric field, and polarization.",
        symbols: [
          { symbol: "ε₀", meaning: "Vacuum permittivity" },
          { symbol: "E", meaning: "Electric field" },
          { symbol: "P", meaning: "Polarization density" },
        ],
      },
    ],
    codes: {
      upper: makeCodeRef("E", { latex: "\\varepsilon", mathJax: "\\varepsilon", lean: "ε", htmlEntity: "&epsilon;" }),
      lower: makeCodeRef("ε", { latex: "\\varepsilon", mathJax: "\\varepsilon", lean: "ε", htmlEntity: "&epsilon;" }),
    },
    relatedSymbols: ["delta", "limit"],
    confusionWarning: "ε (epsilon) vs ∈ (element of) vs e (Euler's number) — three visually similar but completely different symbols.",
    variants: ["ϵ", "ε", "𝜀", "𝜖"],
    history: [
      { person: "Augustin-Louis Cauchy", year: 1821, context: "First used ε for small quantities in Cours d'Analyse, laying the groundwork for rigorous analysis." },
      { person: "Karl Weierstrass", year: 1861, context: "Formalized the ε-δ definition of limits and continuity, making epsilon central to modern analysis." },
      { person: "Michael Faraday", year: 1837, context: "Introduced the concept of dielectric permittivity; ε₀ became the standard symbol for vacuum permittivity." },
      { person: "Carl Friedrich Gauss", year: 1809, context: "Used error terms (later notated ε) in his method of least squares for astronomical orbit calculations." },
    ],
  },
  {
    slug: "lambda-variable",
    upper: "Λ",
    lower: "λ",
    name: "λ (lambda)",
    category: "Constants & Numbers",
    description: "Wavelength in physics, eigenvalues in linear algebra, decay constant in nuclear physics, and the foundation of lambda calculus in computer science. One of the most versatile symbols across STEM.",
    uses: [
      { domain: "Physics", meaning: "Wavelength", example: "λ = c/f" },
      { domain: "Linear Algebra", meaning: "Eigenvalue", example: "Av = λv" },
      { domain: "Nuclear Physics", meaning: "Decay constant", example: "N(t) = N₀e^(−λt)" },
      { domain: "Computer Science", meaning: "Lambda calculus / anonymous function", example: "λx.x+1" },
      { domain: "Statistics", meaning: "Poisson rate parameter", example: "P(X=k) = λᵏe⁻λ/k!" },
    ],
    equations: [
      {
        equation: "Av = λv",
        name: "Eigenvalue Equation",
        description: "Defines eigenvalues and eigenvectors of a matrix — fundamental to spectral theory.",
        symbols: [
          { symbol: "A", meaning: "Square matrix" },
          { symbol: "v", meaning: "Eigenvector" },
          { symbol: "λ", meaning: "Eigenvalue" },
        ],
      },
      {
        equation: "λ = h / (mv)",
        name: "de Broglie Wavelength",
        description: "The wavelength associated with a particle, connecting wave and particle nature.",
        symbols: [
          { symbol: "λ", meaning: "de Broglie wavelength" },
          { symbol: "h", meaning: "Planck's constant" },
          { symbol: "m", meaning: "Mass" },
          { symbol: "v", meaning: "Velocity" },
        ],
      },
    ],
    codes: {
      upper: makeCodeRef("Λ", { latex: "\\Lambda", mathJax: "\\Lambda", lean: "Λ", htmlEntity: "&Lambda;" }),
      lower: makeCodeRef("λ", { latex: "\\lambda", mathJax: "\\lambda", lean: "λ", htmlEntity: "&lambda;" }),
    },
    relatedSymbols: ["eigenvalue", "wavelength"],
    confusionWarning: "λ (lambda) can resemble an inverted y or a stylized 'l' in certain fonts. Do not confuse with Λ (capital lambda, used for the cosmological constant).",
    variants: ["𝜆", "𝛌", "ƛ"],
    history: [
      { person: "Louis de Broglie", year: 1924, context: "Used λ for particle wavelength in his doctoral thesis, launching wave-particle duality." },
      { person: "Alonzo Church", year: 1936, context: "Created lambda calculus using λ to denote function abstraction, foundational to computer science." },
      { person: "Arthur Cayley", year: 1858, context: "Used λ for eigenvalues in his work on matrix algebra and the Cayley–Hamilton theorem." },
      { person: "Ernest Rutherford", year: 1900, context: "Introduced λ as the radioactive decay constant in his studies of thorium and uranium." },
    ],
  },
  {
    slug: "delta-variable",
    upper: "Δ",
    lower: "δ",
    name: "Δ / δ (delta)",
    category: "Functions & Operators",
    description: "Change or difference (Δ), infinitesimal variation (δ), the Dirac delta function, discriminant of a polynomial, and Kronecker delta. Capital Δ denotes finite change; lowercase δ denotes variation or infinitesimal.",
    uses: [
      { domain: "Calculus", meaning: "Change / difference", example: "Δx = x₂ − x₁" },
      { domain: "Analysis", meaning: "Infinitesimal neighborhood in ε-δ definitions", example: "|x − a| < δ" },
      { domain: "Physics", meaning: "Dirac delta function", example: "∫δ(x)f(x)dx = f(0)" },
      { domain: "Algebra", meaning: "Discriminant", example: "Δ = b² − 4ac" },
      { domain: "Linear Algebra", meaning: "Kronecker delta", example: "δᵢⱼ = 1 if i=j, 0 otherwise" },
    ],
    equations: [
      {
        equation: "Δ = b² − 4ac",
        name: "Discriminant of a Quadratic",
        description: "Determines the nature of roots: Δ > 0 gives two real roots, Δ = 0 a repeated root, Δ < 0 complex roots.",
        symbols: [
          { symbol: "Δ", meaning: "Discriminant" },
          { symbol: "a, b, c", meaning: "Coefficients of ax²+bx+c" },
        ],
      },
      {
        equation: "∫₋∞^∞ δ(x−a)f(x)dx = f(a)",
        name: "Dirac Delta Sifting Property",
        description: "The defining property of the Dirac delta distribution — it 'picks out' the value of f at point a.",
        symbols: [
          { symbol: "δ(x)", meaning: "Dirac delta function" },
          { symbol: "f", meaning: "Test function" },
        ],
      },
    ],
    codes: {
      upper: makeCodeRef("Δ", { latex: "\\Delta", mathJax: "\\Delta", lean: "Δ", htmlEntity: "&Delta;" }),
      lower: makeCodeRef("δ", { latex: "\\delta", mathJax: "\\delta", lean: "δ", htmlEntity: "&delta;" }),
    },
    relatedSymbols: ["epsilon", "derivative", "difference"],
    confusionWarning: "Δ (capital delta, change) vs δ (lowercase delta, variation/infinitesimal) vs ∂ (partial derivative) — each has a distinct meaning despite visual similarity.",
    variants: ["𝛿", "𝛥", "∂"],
    history: [
      { person: "Leonhard Euler", year: 1755, context: "Used Δ for finite differences in Institutiones calculi differentialis." },
      { person: "Paul Dirac", year: 1930, context: "Introduced the Dirac delta function δ(x) in The Principles of Quantum Mechanics as a mathematical tool for point distributions." },
      { person: "Leopold Kronecker", year: 1868, context: "Defined the Kronecker delta δᵢⱼ in his work on bilinear forms, now ubiquitous in tensor calculus." },
      { person: "Karl Weierstrass", year: 1861, context: "Paired δ with ε in the rigorous ε-δ definition of continuity and limits." },
    ],
  },
];

export function getLatinBySlug(slug: string): LatinLetter | undefined {
  return latinLetters.find((l) => l.slug === slug);
}
