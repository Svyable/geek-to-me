export interface LatinEquivalent {
  char: string;
  name: string;
  stemUses: string[];
}

export interface EquationBreakdown {
  equation: string;
  description: string;
  symbols: { symbol: string; meaning: string }[];
}

export interface StemUsageRow {
  field: string;
  meaning: string;
  formula: string;
}

export interface ConfusionEntry {
  char: string;
  name: string;
  difference: string;
}

export interface TimelineEvent {
  year: string;
  event: string;
  person?: string;
}

export interface ContextBridge {
  fromField: string;
  toField: string;
  insight: string;
}

export interface RelatedSymbol {
  char: string;
  slug: string;
  relationship: string;
}

export interface GreekLetter {
  slug: string;
  upperChar: string;
  lowerChar: string;
  variants?: string;
  cursiveForm?: string;
  nameEn: string;
  ipa: string;
  phoneticHint: string;
  unicodeHex: string;
  latexCode: string;
  htmlEntity: string;
  description: string;
  typicalUses: string[];
  domainTags: string[];
  formulaExamples: string[];
  audioText: string;
  latinEquivalents: LatinEquivalent[];
  equationBreakdowns: EquationBreakdown[];
  stemUsageTable: StemUsageRow[];
  confusionChart: ConfusionEntry[];
  timeline: TimelineEvent[];
  contextBridges: ContextBridge[];
  relatedSymbols: RelatedSymbol[];
  etymology: string;
  culturalNote?: string;
  confusionWarning?: string;
  historicalNote?: string;
  funFact?: string;
}

export const greekLetters: GreekLetter[] = [
  {
    slug: "alpha",
    upperChar: "Α",
    lowerChar: "α",
    cursiveForm: "𝛼",
    nameEn: "Alpha",
    ipa: "ˈælfə",
    phoneticHint: "AL-fuh",
    unicodeHex: "U+03B1",
    latexCode: "\\alpha",
    htmlEntity: "&alpha;",
    description: "The first letter of the Greek alphabet. In STEM, α is ubiquitous — it marks angles in geometry, significance thresholds in statistics, learning rates in machine learning, and angular acceleration in physics. Its uppercase Α is rarely used since it's identical to Latin A.",
    typicalUses: [
      "Angles in geometry/trigonometry",
      "Angular acceleration (α = dω/dt)",
      "Alpha particles in nuclear physics (⁴₂He)",
      "Significance level in hypothesis testing",
      "Type I error rate (P(reject H₀ | H₀ true))",
      "Learning rate in gradient descent (ML)",
      "Fine-structure constant (α ≈ 1/137)",
      "Alpha decay in radioactivity",
      "Thermal diffusivity (α = k/ρcₚ)",
      "Angle of attack in aerodynamics"
    ],
    domainTags: ["physics", "stats/ML", "math", "engineering"],
    formulaExamples: [
      "α = dω/dt",
      "P(reject H₀ | H₀ true) = α",
      "θ = α + βx",
      "α ≈ 1/137.036",
      "w ← w − α∇L(w)",
      "sin(α) = a/c",
      "α = k/(ρcₚ)"
    ],
    audioText: "Alpha. Used for angles, angular acceleration, and significance levels in statistics.",
    latinEquivalents: [
      { char: "a", name: "a (lowercase)", stemUses: ["Acceleration (a = F/m)", "Semi-major axis in orbital mechanics", "Lattice parameter in crystallography"] },
      { char: "A", name: "A (uppercase)", stemUses: ["Area (A = πr²)", "Ampere (unit of current)", "Helmholtz free energy", "Mass number in nuclear physics"] }
    ],
    equationBreakdowns: [
      {
        equation: "w ← w − α∇L(w)",
        description: "Gradient descent update rule in machine learning — weights are adjusted by stepping opposite to the gradient of the loss.",
        symbols: [
          { symbol: "w", meaning: "Weight vector (model parameters)" },
          { symbol: "α", meaning: "Learning rate — controls step size" },
          { symbol: "∇L", meaning: "Gradient of loss function L" },
          { symbol: "←", meaning: "Assignment (update in place)" }
        ]
      },
      {
        equation: "sin(α) = opposite / hypotenuse",
        description: "Fundamental trigonometric definition — α as an angle in a right triangle relates the ratio of sides.",
        symbols: [
          { symbol: "sin", meaning: "Sine function — ratio of opposite to hypotenuse" },
          { symbol: "α", meaning: "Angle in the triangle (radians or degrees)" }
        ]
      },
      {
        equation: "α = e²/(4πε₀ℏc) ≈ 1/137",
        description: "The fine-structure constant — a dimensionless fundamental constant governing the strength of electromagnetic interactions.",
        symbols: [
          { symbol: "α", meaning: "Fine-structure constant ≈ 0.007297" },
          { symbol: "e", meaning: "Elementary charge" },
          { symbol: "ε₀", meaning: "Permittivity of free space" },
          { symbol: "ℏ", meaning: "Reduced Planck constant" },
          { symbol: "c", meaning: "Speed of light" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Geometry", meaning: "Angle", formula: "sin(α) = a/c" },
      { field: "Physics", meaning: "Angular acceleration", formula: "α = dω/dt" },
      { field: "Statistics", meaning: "Significance level", formula: "P(reject H₀ | H₀ true) = α" },
      { field: "Machine Learning", meaning: "Learning rate", formula: "w ← w − α∇L(w)" },
      { field: "Nuclear Physics", meaning: "Alpha particle", formula: "²³⁸U → ²³⁴Th + ⁴He (α)" },
      { field: "QED", meaning: "Fine-structure constant", formula: "α ≈ 1/137.036" },
      { field: "Thermal Engineering", meaning: "Thermal diffusivity", formula: "α = k/(ρcₚ)" },
      { field: "Aerodynamics", meaning: "Angle of attack", formula: "L = ½ρv²SCₗ(α)" }
    ],
    confusionChart: [
      { char: "A", name: "Latin A", difference: "Uppercase Α and A are visually identical — context only distinguishes them" },
      { char: "a", name: "Latin a", difference: "Lowercase α has a curved tail vs. the rounder Latin a" },
      { char: "∂", name: "Partial derivative", difference: "∂ has a more angular top stroke; α is rounder" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "Derived from Phoenician 'aleph' (ox head pictogram)", person: "Phoenicians" },
      { year: "~800 BCE", event: "Adopted into the Greek alphabet as Alpha", person: "Greeks" },
      { year: "1906", event: "α used for fine-structure constant", person: "Arnold Sommerfeld" },
      { year: "1925", event: "α decay fully described in quantum tunneling model", person: "George Gamow" },
      { year: "1960s", event: "α adopted as significance level convention (α = 0.05)", person: "R. A. Fisher (earlier)" },
      { year: "2010s", event: "α as 'learning rate' becomes standard ML terminology" }
    ],
    contextBridges: [
      { fromField: "Geometry", toField: "Physics", insight: "The same α that labels a triangle's angle also measures angular acceleration (dω/dt) — rotation connects both." },
      { fromField: "Statistics", toField: "Machine Learning", insight: "In stats, α is your tolerance for false positives. In ML, α controls how aggressively your model updates — both govern risk." },
      { fromField: "Physics", toField: "QED", insight: "From macroscopic angles to the fine-structure constant (α ≈ 1/137) — α governs how strongly light and matter interact at quantum scales." }
    ],
    relatedSymbols: [
      { char: "β", slug: "beta", relationship: "Second letter — often paired as regression coefficients (α, β)" },
      { char: "θ", slug: "theta", relationship: "Alternative angle symbol, especially in polar coordinates" },
      { char: "ω", slug: "omega", relationship: "Angular velocity — α = dω/dt" },
      { char: "Ω", slug: "omega", relationship: "Alpha and Omega: 'the beginning and the end'" }
    ],
    etymology: "From Phoenician 'aleph' (𐤀), meaning 'ox.' The letter was originally a pictogram of an ox head rotated 90°. The word 'alphabet' itself comes from alpha + beta, the first two Greek letters — just as the English word 'ABCs' derives from the Latin sequence.",
    culturalNote: "'Alpha and Omega' — the first and last letters of the Greek alphabet — symbolize completeness, totality, and divine power. Used in Christianity (Revelation 22:13), it also permeates secular culture: 'alpha male,' 'alpha version' (first release), and companies like Alphabet (Google's parent), AlphaGo, and AlphaFold all invoke the primacy of being first.",
    confusionWarning: "Uppercase Α looks identical to Latin A. Always use context to distinguish.",
    historicalNote: "From Phoenician 'aleph' (ox). The word 'alphabet' itself comes from alpha + beta.",
    funFact: "The fine-structure constant α ≈ 1/137 so fascinated physicist Wolfgang Pauli that he reportedly said, 'When I die, my first question to the Devil will be: What is the meaning of the fine-structure constant?' He died in room 137 of a Zurich hospital."
  },
  {
    slug: "beta",
    upperChar: "Β",
    lowerChar: "β",
    cursiveForm: "𝛽",
    nameEn: "Beta",
    ipa: "ˈbeɪtə",
    phoneticHint: "BAY-tuh",
    unicodeHex: "U+03B2",
    latexCode: "\\beta",
    htmlEntity: "&beta;",
    description: "The second Greek letter. In statistics, β represents regression coefficients and the probability of Type II error. In physics, β = v/c is the velocity ratio in special relativity. Beta particles (electrons/positrons from nuclear decay) are named after this letter.",
    typicalUses: [
      "Beta decay / beta particles (β⁺, β⁻)",
      "Regression coefficients (slope parameters)",
      "Type II error probability (P(fail to reject H₀ | H₀ false))",
      "Velocity ratio v/c in special relativity",
      "Beta distribution & beta function B(a,b)",
      "Inverse temperature β = 1/(k_BT) in statistical mechanics",
      "Beta (systematic risk) in finance (CAPM)",
      "Plasma beta (β = P_thermal/P_magnetic)",
      "Thermodynamic beta β = 1/kT"
    ],
    domainTags: ["physics", "stats/ML", "math", "finance"],
    formulaExamples: ["β = v/c", "y = α + βx + ε", "1 − β = power", "β = 1/(k_BT)", "β_CAPM = Cov(Rᵢ,Rₘ)/Var(Rₘ)"],
    audioText: "Beta. Used for regression coefficients, beta particles, and the ratio v over c in relativity.",
    latinEquivalents: [
      { char: "b", name: "b (lowercase)", stemUses: ["Impact parameter in scattering", "Lattice parameter (b-axis)", "Wingspan in aerodynamics"] },
      { char: "B", name: "B (uppercase)", stemUses: ["Magnetic field (B-field)", "Bulk modulus", "Beta function B(a,b)", "Bandwidth"] }
    ],
    equationBreakdowns: [
      {
        equation: "y = β₀ + β₁x₁ + β₂x₂ + ε",
        description: "Multiple linear regression — the response y is modeled as a linear combination of predictors plus random error.",
        symbols: [
          { symbol: "y", meaning: "Response / dependent variable" },
          { symbol: "β₀", meaning: "Intercept (value when all xᵢ = 0)" },
          { symbol: "β₁, β₂", meaning: "Regression coefficients — effect per unit change in predictor" },
          { symbol: "x₁, x₂", meaning: "Predictor / independent variables" },
          { symbol: "ε", meaning: "Random error term ~ N(0, σ²)" }
        ]
      },
      {
        equation: "γ = 1/√(1 − β²)",
        description: "The Lorentz factor in terms of β — connects velocity ratio to relativistic effects.",
        symbols: [
          { symbol: "γ", meaning: "Lorentz factor (time dilation / length contraction)" },
          { symbol: "β", meaning: "v/c — fraction of the speed of light" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Statistics", meaning: "Regression coefficient", formula: "y = β₀ + β₁x + ε" },
      { field: "Statistics", meaning: "Type II error probability", formula: "Power = 1 − β" },
      { field: "Relativity", meaning: "Velocity ratio", formula: "β = v/c" },
      { field: "Stat. Mechanics", meaning: "Inverse temperature", formula: "β = 1/(k_BT)" },
      { field: "Nuclear Physics", meaning: "Beta decay/particles", formula: "n → p + e⁻ + ν̄ₑ" },
      { field: "Finance (CAPM)", meaning: "Systematic risk", formula: "E(Rᵢ) = Rᶠ + βᵢ(Rₘ − Rᶠ)" },
      { field: "Plasma Physics", meaning: "Plasma beta", formula: "β = 2μ₀nkT/B²" }
    ],
    confusionChart: [
      { char: "B", name: "Latin B", difference: "Uppercase Β and B are identical — distinguish by context" },
      { char: "ß", name: "German Eszett", difference: "ß has a taller ascender and different heritage (ligature of ſ+s)" },
      { char: "β", name: "Greek Beta", difference: "Lowercase β has a distinctive descender loop below the baseline" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "Derived from Phoenician 'beth' (house)", person: "Phoenicians" },
      { year: "1896", event: "Beta radiation discovered", person: "Henri Becquerel" },
      { year: "1900", event: "β rays identified as electrons", person: "Ernest Rutherford" },
      { year: "1805", event: "β used in least squares regression", person: "Adrien-Marie Legendre" },
      { year: "1964", event: "β (CAPM beta) introduced in finance", person: "William Sharpe" }
    ],
    contextBridges: [
      { fromField: "Statistics", toField: "Machine Learning", insight: "β coefficients in linear regression are the conceptual ancestors of neural network weights — both quantify feature influence." },
      { fromField: "Relativity", toField: "Nuclear Physics", insight: "β = v/c describes how fast a particle moves; β-decay emits particles at relativistic β values." },
      { fromField: "Stats", toField: "Finance", insight: "In statistics, β measures effect size. In CAPM, β measures a stock's sensitivity to market movements — both quantify responsiveness." }
    ],
    relatedSymbols: [
      { char: "α", slug: "alpha", relationship: "First letter — paired in regression (intercept α, slope β)" },
      { char: "γ", slug: "gamma", relationship: "Lorentz factor γ = 1/√(1−β²)" },
      { char: "ε", slug: "epsilon", relationship: "Error term in regression models alongside β" }
    ],
    etymology: "From Phoenician 'beth' (𐤁), meaning 'house.' The letter shape evolved from a floor plan of a simple dwelling. Combined with alpha, it gives us 'alphabet' — literally 'ox-house.'",
    culturalNote: "'Beta version' in software means a second-stage release after alpha. 'Beta male' contrasts with 'alpha' in pop psychology. Beta testing (letting real users find bugs) is named after this letter's 'second place' position.",
    confusionWarning: "Uppercase Β looks like Latin B. Lowercase β has a distinctive descender — don't confuse with the German eszett ß.",
    historicalNote: "From Phoenician 'beth' (house). Combined with alpha, it gives us 'alphabet'.",
    funFact: "In physics, when β → 1 (approaching light speed), γ → ∞. At β = 0.99, time passes ~7× slower for the traveler. This isn't science fiction — GPS satellites must correct for relativistic effects or your location would drift ~10 km/day."
  },
  {
    slug: "gamma",
    upperChar: "Γ",
    lowerChar: "γ",
    cursiveForm: "𝛾",
    nameEn: "Gamma",
    ipa: "ˈɡæmə",
    phoneticHint: "GAM-uh",
    unicodeHex: "U+03B3",
    latexCode: "\\gamma",
    htmlEntity: "&gamma;",
    description: "Gamma is a workhorse in physics and mathematics. The Lorentz factor γ governs time dilation and length contraction in relativity. The Gamma function Γ(n) generalizes factorials to all complex numbers. Gamma rays are the highest-energy electromagnetic radiation.",
    typicalUses: [
      "Lorentz factor γ = 1/√(1−β²) in special relativity",
      "Gamma function Γ(n) = (n−1)! for integers",
      "Surface tension (γ or σ)",
      "Gamma rays (highest-energy photons)",
      "Euler–Mascheroni constant γ ≈ 0.5772",
      "Heat capacity ratio γ = Cₚ/Cᵥ",
      "Photon symbol in Feynman diagrams",
      "Gamma distribution in statistics",
      "Gyromagnetic ratio in NMR",
      "Strain (shear) in rheology"
    ],
    domainTags: ["physics", "math", "chemistry", "engineering"],
    formulaExamples: ["γ = 1/√(1 − β²)", "Γ(n) = (n−1)!", "γ = Cₚ/Cᵥ", "E = γmc²", "Γ(1/2) = √π"],
    audioText: "Gamma. Used for the Lorentz factor in relativity, the gamma function, and gamma radiation.",
    latinEquivalents: [
      { char: "c", name: "c (lowercase)", stemUses: ["Speed of light (c ≈ 3×10⁸ m/s)", "Specific heat capacity", "Concentration in chemistry"] },
      { char: "C", name: "C (uppercase)", stemUses: ["Capacitance", "Coulomb (unit of charge)", "Heat capacity", "Carbon (element)"] }
    ],
    equationBreakdowns: [
      {
        equation: "E = γmc²",
        description: "Relativistic energy — the total energy of a moving body, where γ accounts for relativistic effects at speeds approaching c.",
        symbols: [
          { symbol: "E", meaning: "Total relativistic energy" },
          { symbol: "γ", meaning: "Lorentz factor = 1/√(1−v²/c²)" },
          { symbol: "m", meaning: "Rest mass of the object" },
          { symbol: "c", meaning: "Speed of light in vacuum" }
        ]
      },
      {
        equation: "Γ(n) = ∫₀^∞ t^(n−1) e^(−t) dt",
        description: "The Gamma function — generalizes factorials to all complex numbers. Γ(n) = (n−1)! for positive integers.",
        symbols: [
          { symbol: "Γ(n)", meaning: "Gamma function at n" },
          { symbol: "t", meaning: "Integration variable" },
          { symbol: "n−1", meaning: "Exponent (shifts by 1 from factorial convention)" }
        ]
      },
      {
        equation: "γ = Cₚ/Cᵥ → v_sound = √(γRT/M)",
        description: "The heat capacity ratio determines the speed of sound in an ideal gas — connecting thermodynamics to acoustics.",
        symbols: [
          { symbol: "γ", meaning: "Heat capacity ratio (adiabatic index) — 1.4 for diatomic gases like air" },
          { symbol: "Cₚ", meaning: "Heat capacity at constant pressure" },
          { symbol: "Cᵥ", meaning: "Heat capacity at constant volume" },
          { symbol: "R", meaning: "Universal gas constant (8.314 J/(mol·K))" },
          { symbol: "M", meaning: "Molar mass of the gas (kg/mol)" },
          { symbol: "T", meaning: "Absolute temperature (K)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Special Relativity", meaning: "Lorentz factor", formula: "γ = 1/√(1 − v²/c²)" },
      { field: "Mathematics", meaning: "Gamma function", formula: "Γ(n) = (n−1)!" },
      { field: "Thermodynamics", meaning: "Heat capacity ratio", formula: "γ = Cₚ/Cᵥ ≈ 1.4 (air)" },
      { field: "Nuclear/Particle", meaning: "Gamma radiation", formula: "E_γ = hf (MeV range)" },
      { field: "Mathematics", meaning: "Euler–Mascheroni constant", formula: "γ ≈ 0.5772156649…" },
      { field: "Fluid Mechanics", meaning: "Surface tension", formula: "ΔP = 2γ/r (Young-Laplace)" },
      { field: "NMR/MRI", meaning: "Gyromagnetic ratio", formula: "ω₀ = γB₀" }
    ],
    confusionChart: [
      { char: "Γ", name: "Uppercase Gamma", difference: "Looks like an upside-down L — distinct from any Latin letter" },
      { char: "γ", name: "Lowercase Gamma", difference: "Has a loop below baseline — can resemble a handwritten 'y'" },
      { char: "y", name: "Latin y", difference: "γ has a rounded loop; y has a sharp V-junction" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "Derived from Phoenician 'gimel' (camel)", person: "Phoenicians" },
      { year: "1729", event: "Gamma function defined (as interpolation of factorials)", person: "Leonhard Euler" },
      { year: "1900", event: "Gamma rays discovered in radioactive emissions", person: "Paul Villard" },
      { year: "1905", event: "γ used for Lorentz factor in special relativity", person: "Albert Einstein / H. A. Lorentz" },
      { year: "1735", event: "Euler–Mascheroni constant γ first computed", person: "Leonhard Euler" }
    ],
    contextBridges: [
      { fromField: "Relativity", toField: "Particle Physics", insight: "γ as the Lorentz factor tells you how much time slows for fast particles; γ as gamma rays are the photons those particles emit when decelerating." },
      { fromField: "Mathematics", toField: "Statistics", insight: "The Gamma function Γ(n) underpins the Gamma distribution, chi-squared distribution, and Student's t-distribution — the backbone of inferential statistics." },
      { fromField: "Thermodynamics", toField: "Aerospace", insight: "γ = Cₚ/Cᵥ determines how gases behave in engines and through shock waves — critical for jet and rocket propulsion." }
    ],
    relatedSymbols: [
      { char: "β", slug: "beta", relationship: "γ = 1/√(1−β²) in relativity" },
      { char: "Σ", slug: "sigma", relationship: "Both used in product/sum notation contexts" },
      { char: "Γ", slug: "gamma", relationship: "Uppercase Γ is the Gamma function; lowercase γ is Lorentz factor" }
    ],
    etymology: "From Phoenician 'gimel' (𐤂), meaning 'camel.' The letter shape is thought to represent the hump of a camel. It evolved through early Greek scripts into the angular Γ and the curvy lowercase γ.",
    culturalNote: "Gamma rays were named by Rutherford in 1903, continuing the alpha/beta naming pattern for radioactive emissions. In gaming, 'gamma correction' adjusts display brightness. The Incredible Hulk's origin story involves gamma radiation — making γ one of the few Greek letters to achieve pop-culture fame.",
    historicalNote: "From Phoenician 'gimel' (camel). The uppercase Γ is used extensively in mathematics for the Gamma function.",
    funFact: "Gamma-ray bursts (GRBs) are the most energetic events in the universe after the Big Bang. A single burst releases more energy in 10 seconds than the Sun will in its entire 10-billion-year lifetime."
  },
  {
    slug: "delta",
    upperChar: "Δ",
    lowerChar: "δ",
    cursiveForm: "𝛿",
    nameEn: "Delta",
    ipa: "ˈdɛltə",
    phoneticHint: "DEL-tuh",
    unicodeHex: "U+03B4",
    latexCode: "\\delta",
    htmlEntity: "&delta;",
    description: "One of the most recognizable symbols in science. Capital Δ universally means 'change in' a quantity (ΔT = change in temperature). Lowercase δ appears as the Dirac delta function, the Kronecker delta, and small variations in calculus of variations.",
    typicalUses: [
      "Change or difference (Δx = x₂ − x₁)",
      "Dirac delta function δ(x) — generalized function",
      "Kronecker delta δᵢⱼ (1 if i=j, else 0)",
      "Small perturbation / variation in variational calculus",
      "Discriminant of quadratic (Δ = b² − 4ac)",
      "Laplacian operator (Δ or ∇²)",
      "Finite difference operator",
      "Chemical shift in NMR (δ in ppm)",
      "Bond angle deviation in crystallography"
    ],
    domainTags: ["physics", "math", "engineering", "chemistry"],
    formulaExamples: ["Δx = x₂ − x₁", "∫δ(x)dx = 1", "Δ = b² − 4ac", "δᵢⱼ = {1 if i=j, 0 otherwise}", "δS = 0 (variational principle)"],
    audioText: "Delta. Capital delta means change or difference. Lowercase delta is the Dirac delta function or Kronecker delta.",
    latinEquivalents: [
      { char: "d", name: "d (lowercase)", stemUses: ["Differential operator (dy/dx)", "Distance", "Diameter", "Deuterium in chemistry"] },
      { char: "D", name: "D (uppercase)", stemUses: ["Diffusion coefficient", "Electric displacement field", "Dimension", "Dose in pharmacology"] }
    ],
    equationBreakdowns: [
      {
        equation: "Δ = b² − 4ac",
        description: "The discriminant of a quadratic equation ax² + bx + c = 0. Determines the nature of the roots: Δ > 0 → two real roots, Δ = 0 → one repeated root, Δ < 0 → complex roots.",
        symbols: [
          { symbol: "Δ", meaning: "Discriminant" },
          { symbol: "a, b, c", meaning: "Coefficients of the quadratic" }
        ]
      },
      {
        equation: "∫_{−∞}^{∞} f(x)δ(x − a) dx = f(a)",
        description: "The sifting property of the Dirac delta — it 'picks out' the value of f at point a.",
        symbols: [
          { symbol: "δ(x−a)", meaning: "Dirac delta centered at a (infinite spike, zero width, unit area)" },
          { symbol: "f(x)", meaning: "Any continuous function" },
          { symbol: "f(a)", meaning: "The value 'sifted' out by the delta" }
        ]
      },
      {
        equation: "δS = 0 → Euler-Lagrange: ∂L/∂q − d/dt(∂L/∂q̇) = 0",
        description: "Hamilton's principle of stationary action — physical systems follow paths where the action S = ∫L dt is extremized, yielding the Euler-Lagrange equation.",
        symbols: [
          { symbol: "δS", meaning: "Variation of the action (first-order change)" },
          { symbol: "L", meaning: "Lagrangian = T − V (kinetic minus potential energy)" },
          { symbol: "q", meaning: "Generalized coordinate (position-like variable)" },
          { symbol: "q̇", meaning: "Time derivative of q (velocity-like variable)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "General Science", meaning: "Change in a quantity", formula: "ΔT = T_final − T_initial" },
      { field: "Quantum Mechanics", meaning: "Dirac delta function", formula: "∫δ(x)dx = 1" },
      { field: "Linear Algebra", meaning: "Kronecker delta", formula: "δᵢⱼ = {1 if i=j, 0 else}" },
      { field: "Algebra", meaning: "Quadratic discriminant", formula: "Δ = b² − 4ac" },
      { field: "Calculus of Variations", meaning: "Variation operator", formula: "δS = 0 (Hamilton's principle)" },
      { field: "NMR Spectroscopy", meaning: "Chemical shift", formula: "δ = (ν − ν_ref)/ν_ref × 10⁶" },
      { field: "Topology", meaning: "Boundary operator", formula: "δ: Cⁿ → Cⁿ⁺¹" },
      { field: "Geography", meaning: "River delta", formula: "(named for Δ-shaped land)" }
    ],
    confusionChart: [
      { char: "∇", name: "Nabla (del)", difference: "∇ is an inverted triangle (gradient/divergence); Δ points up" },
      { char: "∂", name: "Partial derivative", difference: "∂ is 'curly d' for partial derivatives; δ is Greek delta" },
      { char: "d", name: "Latin d", difference: "d is for ordinary derivatives; δ for variations or the Dirac/Kronecker delta" },
      { char: "Δ", name: "Increment vs. Laplacian", difference: "Same symbol Δ used for both 'change' and the Laplacian ∇² — context decides" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "Derived from Phoenician 'daleth' (door)", person: "Phoenicians" },
      { year: "~450 BCE", event: "Herodotus names the Nile river mouth 'delta' for its Δ shape", person: "Herodotus" },
      { year: "1687", event: "Δ used for finite differences by Newton", person: "Isaac Newton" },
      { year: "1927", event: "Dirac delta function introduced in quantum mechanics", person: "Paul Dirac" },
      { year: "1900s", event: "δᵢⱼ (Kronecker delta) formalized", person: "Leopold Kronecker" }
    ],
    contextBridges: [
      { fromField: "Algebra", toField: "Physics", insight: "Δ means 'change' universally — ΔE in physics, ΔG in chemistry, Δx in kinematics. The same notation creates instant cross-disciplinary fluency." },
      { fromField: "Quantum Mechanics", toField: "Signal Processing", insight: "The Dirac δ(x) appears as an impulse function in signal processing — a mathematical idealization of an instantaneous 'kick.'" },
      { fromField: "Calculus", toField: "Classical Mechanics", insight: "δS = 0 (variational principle) unifies all of classical mechanics: particles take the path of least action." }
    ],
    relatedSymbols: [
      { char: "ε", slug: "epsilon", relationship: "ε-δ definition of limits in analysis" },
      { char: "∂", slug: "partial-derivative", relationship: "Both related to differentiation but δ is a Greek letter" },
      { char: "Δ", slug: "delta", relationship: "Uppercase for change/discriminant; lowercase for Dirac/Kronecker" }
    ],
    etymology: "From Phoenician 'daleth' (𐤃), meaning 'door.' The triangular shape of uppercase Δ is one of the most ancient letter forms, essentially unchanged since Bronze Age scripts.",
    culturalNote: "The Δ shape gives us 'delta' for river deltas (triangular land formations), Delta Force (US special operations), and delta wings in aviation. In change management, 'delta' means 'what's different.' The triangular Δ is one of the most recognizable scientific symbols worldwide.",
    confusionWarning: "Don't confuse Δ (Greek delta) with ∇ (nabla/del) or ∂ (partial derivative symbol, also called 'curly d').",
    historicalNote: "From Phoenician 'daleth' (door). The triangular shape of uppercase Δ inspired the name for river deltas.",
    funFact: "Herodotus coined the term 'delta' in the 5th century BCE because the Nile's mouth looked like the letter Δ. Today, 'delta' is used for any triangular river deposit — and in tech, any measurable difference between versions."
  },
  {
    slug: "epsilon",
    upperChar: "Ε",
    lowerChar: "ε",
    variants: "ε / ϵ",
    cursiveForm: "𝜀",
    nameEn: "Epsilon",
    ipa: "ˈɛpsɪlɒn",
    phoneticHint: "EP-sih-lon",
    unicodeHex: "U+03B5",
    latexCode: "\\epsilon / \\varepsilon",
    htmlEntity: "&epsilon;",
    description: "The quintessential 'small quantity' in mathematics. The ε-δ definition of limits is foundational to real analysis. In physics, ε₀ is the permittivity of free space. In mechanics, ε denotes strain. In ML, ε-greedy exploration balances exploitation and discovery.",
    typicalUses: [
      "Arbitrarily small quantity in ε-δ proofs (analysis)",
      "Permittivity of free space (ε₀ ≈ 8.854×10⁻¹² F/m)",
      "Strain in solid mechanics (ε = ΔL/L₀)",
      "Levi-Civita symbol εᵢⱼₖ (antisymmetric tensor)",
      "Error term in regression models",
      "Emissivity in thermal radiation",
      "Machine epsilon in numerical computing",
      "ε-greedy exploration in reinforcement learning",
      "Dielectric constant (relative permittivity εᵣ)"
    ],
    domainTags: ["math", "physics", "EM", "stats/ML", "engineering"],
    formulaExamples: ["∀ε > 0, ∃δ > 0 ...", "D = ε₀E + P", "σ = Eε", "εᵢⱼₖ = ±1, 0", "ε_machine ≈ 2.2×10⁻¹⁶"],
    audioText: "Epsilon. Used for arbitrarily small quantities in analysis, permittivity in electromagnetism, and strain in mechanics.",
    latinEquivalents: [
      { char: "e", name: "e (lowercase)", stemUses: ["Euler's number (e ≈ 2.71828)", "Elementary charge (e ≈ 1.602×10⁻¹⁹ C)", "Eccentricity of an orbit"] },
      { char: "E", name: "E (uppercase)", stemUses: ["Energy (E = mc²)", "Electric field", "Expected value E[X] in probability", "Young's modulus (elasticity)"] }
    ],
    equationBreakdowns: [
      {
        equation: "∀ε > 0, ∃δ > 0 : |x − a| < δ ⟹ |f(x) − L| < ε",
        description: "The ε-δ definition of a limit — for every tolerance ε around L, there exists a neighborhood δ around a where f stays within ε of L.",
        symbols: [
          { symbol: "ε", meaning: "An arbitrarily small positive number (desired precision)" },
          { symbol: "δ", meaning: "A small positive number (input neighborhood size)" },
          { symbol: "f(x)", meaning: "The function being evaluated" },
          { symbol: "L", meaning: "The limit value as x approaches a" },
          { symbol: "∀, ∃", meaning: "Universal ('for all') and existential ('there exists') quantifiers" }
        ]
      },
      {
        equation: "ε = ΔL/L₀ = (L − L₀)/L₀",
        description: "Engineering strain — the fractional change in length under load.",
        symbols: [
          { symbol: "ε", meaning: "Normal strain (dimensionless)" },
          { symbol: "ΔL", meaning: "Change in length" },
          { symbol: "L₀", meaning: "Original length" }
        ]
      },
      {
        equation: "c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s",
        description: "The speed of light derived from electromagnetic constants — Maxwell's triumph, showing light is an electromagnetic wave.",
        symbols: [
          { symbol: "c", meaning: "Speed of light in vacuum" },
          { symbol: "μ₀", meaning: "Permeability of free space (magnetic constant)" },
          { symbol: "ε₀", meaning: "Permittivity of free space ≈ 8.854 × 10⁻¹² F/m" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Real Analysis", meaning: "Arbitrarily small quantity", formula: "∀ε > 0, ∃δ > 0 …" },
      { field: "Electromagnetism", meaning: "Permittivity of free space", formula: "ε₀ ≈ 8.854 × 10⁻¹² F/m" },
      { field: "Solid Mechanics", meaning: "Strain", formula: "ε = ΔL/L₀" },
      { field: "Tensor Analysis", meaning: "Levi-Civita symbol", formula: "εᵢⱼₖ = ±1 or 0" },
      { field: "Statistics", meaning: "Error/residual term", formula: "yᵢ = β₀ + β₁xᵢ + εᵢ" },
      { field: "Reinforcement Learning", meaning: "Exploration rate", formula: "P(explore) = ε" },
      { field: "Numerical Computing", meaning: "Machine epsilon", formula: "ε_machine ≈ 2.2 × 10⁻¹⁶ (float64)" },
      { field: "Thermal Radiation", meaning: "Emissivity", formula: "P = εσAT⁴ (Stefan-Boltzmann)" }
    ],
    confusionChart: [
      { char: "ε", name: "Lunate epsilon", difference: "Curved, open on the right — the more common form" },
      { char: "ϵ", name: "Reversed-3 epsilon", difference: "Looks like a reversed '3' — some fields use interchangeably" },
      { char: "∈", name: "Set membership", difference: "∈ means 'is an element of' — derived from ε but now a separate symbol" },
      { char: "e", name: "Latin e", difference: "Latin e is rounder; ε has sharper curves" }
    ],
    timeline: [
      { year: "~800 BCE", event: "Epsilon adopted into Greek alphabet (from Phoenician 'he')", person: "Greeks" },
      { year: "1821", event: "Cauchy uses ε for small quantities in analysis", person: "Augustin-Louis Cauchy" },
      { year: "1861", event: "ε-δ formalization of limits", person: "Karl Weierstrass" },
      { year: "1928", event: "Dirac uses εᵢⱼₖ for the Levi-Civita symbol", person: "Paul Dirac" },
      { year: "1989", event: "ε-greedy exploration introduced in RL", person: "Chris Watkins" }
    ],
    contextBridges: [
      { fromField: "Analysis", toField: "Numerical Computing", insight: "In pure math, ε is 'arbitrarily small.' In computing, machine epsilon is the actual smallest detectable difference — the practical limit of mathematical precision." },
      { fromField: "Mechanics", toField: "Electromagnetism", insight: "ε measures strain in solids and permittivity in EM — both describe how a medium responds to an applied force (mechanical vs. electric)." },
      { fromField: "Statistics", toField: "RL", insight: "ε as regression error vs. ε-greedy exploration: both represent controlled randomness — one as noise, the other as deliberate exploration." }
    ],
    relatedSymbols: [
      { char: "δ", slug: "delta", relationship: "Paired in the ε-δ definition of limits" },
      { char: "σ", slug: "sigma", relationship: "Both used in mechanics (ε = strain, σ = stress): σ = Eε" },
      { char: "∈", slug: "element-of", relationship: "Set membership ∈ derived from ε historically" }
    ],
    etymology: "From Phoenician 'he' (𐤄), meaning 'window' or 'breath.' The name 'epsilon' means 'bare/simple e' (e psilon, ε ψιλόν) — distinguishing it from the diphthong αι which had merged to the same sound.",
    culturalNote: "In computing culture, 'epsilon' means 'negligibly small.' Engineers say 'within epsilon' to mean 'close enough.' The concept of machine epsilon (the smallest representable floating-point difference) is fundamental to numerical analysis and directly impacts scientific computing worldwide.",
    confusionWarning: "Two variant forms exist: lunate ε and reversed-3 ϵ. Some fields use them interchangeably, others assign different meanings.",
    historicalNote: "The use of ε for 'arbitrarily small' was established by Weierstrass in the 1800s, formalizing calculus.",
    funFact: "Machine epsilon in IEEE 754 double precision is about 2.2 × 10⁻¹⁶. This means your computer can't distinguish 1.0 from 1.0000000000000002 — a fact that causes subtle bugs in financial software, physics simulations, and machine learning training."
  },
  {
    slug: "zeta",
    upperChar: "Ζ",
    lowerChar: "ζ",
    cursiveForm: "𝜁",
    nameEn: "Zeta",
    ipa: "ˈziːtə",
    phoneticHint: "ZEE-tuh",
    unicodeHex: "U+03B6",
    latexCode: "\\zeta",
    htmlEntity: "&zeta;",
    description: "Most famous for the Riemann zeta function ζ(s), one of the deepest objects in mathematics — its non-trivial zeros are conjectured to all lie on the critical line (the Riemann Hypothesis, still unproven). In engineering, ζ is the damping ratio.",
    typicalUses: [
      "Riemann zeta function ζ(s) — number theory",
      "Damping ratio in control theory & vibrations",
      "Electrokinetic (zeta) potential in colloid science",
      "Weierstrass zeta function in complex analysis",
      "Reduced coordinates in similarity solutions"
    ],
    domainTags: ["math", "engineering", "chemistry"],
    formulaExamples: ["ζ(s) = Σₙ₌₁^∞ 1/nˢ", "ζ = c/(2√(mk))", "ζ(2) = π²/6", "ζ(−1) = −1/12"],
    audioText: "Zeta. Used for the Riemann zeta function and damping ratio in engineering.",
    latinEquivalents: [
      { char: "z", name: "z (lowercase)", stemUses: ["z-score in statistics ((x−μ)/σ)", "Complex variable z = x + iy", "Altitude or height coordinate"] },
      { char: "Z", name: "Z (uppercase)", stemUses: ["Atomic number", "Impedance in electrical circuits", "Partition function in statistical mechanics"] }
    ],
    equationBreakdowns: [
      {
        equation: "ζ(s) = Σₙ₌₁^∞ 1/nˢ, Re(s) > 1",
        description: "The Riemann zeta function — an infinite series converging for Re(s)>1, analytically continued to the whole complex plane.",
        symbols: [
          { symbol: "ζ(s)", meaning: "Riemann zeta function evaluated at complex number s" },
          { symbol: "Σ", meaning: "Summation over all positive integers n" },
          { symbol: "nˢ", meaning: "n raised to the complex power s" },
          { symbol: "Re(s)", meaning: "Real part of the complex number s" }
        ]
      },
      {
        equation: "x(t) = e^(−ζωₙt) [A cos(ωdt) + B sin(ωdt)]",
        description: "Underdamped oscillation — ζ < 1 produces oscillating decay.",
        symbols: [
          { symbol: "ζ", meaning: "Damping ratio (0 < ζ < 1 for underdamped)" },
          { symbol: "ωₙ", meaning: "Natural frequency" },
          { symbol: "ωd", meaning: "Damped frequency = ωₙ√(1−ζ²)" }
        ]
      },
      {
        equation: "ζ(2) = 1 + 1/4 + 1/9 + 1/16 + ⋯ = π²/6",
        description: "The Basel problem — Euler's legendary 1735 proof that the sum of reciprocal squares equals π²/6, connecting number theory to geometry.",
        symbols: [
          { symbol: "ζ(2)", meaning: "Zeta function at s = 2" },
          { symbol: "1/n²", meaning: "Reciprocal of perfect squares (1, 1/4, 1/9, ...)" },
          { symbol: "π²/6", meaning: "≈ 1.6449 — pi appears from seemingly unrelated arithmetic" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Number Theory", meaning: "Riemann zeta function", formula: "ζ(s) = Σ 1/nˢ" },
      { field: "Control Theory", meaning: "Damping ratio", formula: "ζ = c/(2√(mk))" },
      { field: "Number Theory", meaning: "Basel problem result", formula: "ζ(2) = π²/6" },
      { field: "Colloid Science", meaning: "Zeta potential", formula: "ζ = ψ₀ e^(−κd)" },
      { field: "Regularization", meaning: "Zeta regularization", formula: "ζ(−1) = −1/12" },
      { field: "Complex Analysis", meaning: "Weierstrass zeta function", formula: "ζ(z; Λ)" }
    ],
    confusionChart: [
      { char: "Z", name: "Latin Z", difference: "Uppercase Ζ and Z are identical — only context distinguishes" },
      { char: "ξ", name: "Xi", difference: "ξ has three horizontal strokes; ζ has a smoother S-like curve" },
      { char: "2", name: "Numeral 2", difference: "In some handwriting, ζ can resemble 2 with a tail" }
    ],
    timeline: [
      { year: "1737", event: "Euler studies the zeta function for integer values", person: "Leonhard Euler" },
      { year: "1859", event: "Riemann extends ζ to complex plane, poses the Riemann Hypothesis", person: "Bernhard Riemann" },
      { year: "1896", event: "Prime number theorem proved using ζ properties", person: "Hadamard & de la Vallée-Poussin" },
      { year: "2000", event: "Riemann Hypothesis named a $1M Millennium Problem", person: "Clay Mathematics Institute" }
    ],
    contextBridges: [
      { fromField: "Number Theory", toField: "Quantum Physics", insight: "The zeros of ζ(s) exhibit spacing patterns identical to energy levels of quantum chaotic systems — a mysterious connection between primes and physics." },
      { fromField: "Mathematics", toField: "Engineering", insight: "In math, ζ encodes the distribution of primes. In engineering, ζ determines whether a system oscillates or dies out — completely unrelated uses, one letter." }
    ],
    relatedSymbols: [
      { char: "π", slug: "pi", relationship: "ζ(2) = π²/6, ζ(4) = π⁴/90 — deep connections" },
      { char: "Σ", slug: "sigma", relationship: "ζ is defined via infinite summation Σ" },
      { char: "ξ", slug: "xi", relationship: "Visually similar letters, both used in analysis" }
    ],
    etymology: "From Phoenician 'zayin' (𐤆), meaning 'weapon' or 'sword.' The original pictogram may have depicted an axe or sword blade.",
    culturalNote: "The Riemann Hypothesis is arguably the most important unsolved problem in mathematics. It has implications for internet encryption (RSA) because it's intimately connected to the distribution of prime numbers — the foundation of modern cryptography.",
    historicalNote: "The Riemann Hypothesis (1859) is one of the seven Millennium Prize Problems with a $1M bounty.",
    funFact: "The bizarre result ζ(−1) = 1 + 2 + 3 + 4 + ⋯ = −1/12 (via analytic continuation) actually appears in string theory, where it determines that bosonic strings must live in 26 dimensions."
  },
  {
    slug: "eta",
    upperChar: "Η",
    lowerChar: "η",
    cursiveForm: "𝜂",
    nameEn: "Eta",
    ipa: "ˈiːtə",
    phoneticHint: "EE-tuh",
    unicodeHex: "U+03B7",
    latexCode: "\\eta",
    htmlEntity: "&eta;",
    description: "Eta commonly represents efficiency in thermodynamics, dynamic viscosity in fluid mechanics, and learning rate in ML optimization. Its uppercase Η is rarely used since it resembles Latin H.",
    typicalUses: [
      "Efficiency (η = W_out / W_in)",
      "Dynamic (shear) viscosity (Pa·s)",
      "Learning rate in ML optimization",
      "Dielectric constant (sometimes)",
      "Eta meson in particle physics",
      "Dedekind eta function in number theory",
      "Intrinsic impedance of a medium (η = √(μ/ε))",
      "Overpotential in electrochemistry"
    ],
    domainTags: ["physics", "engineering", "stats/ML", "chemistry"],
    formulaExamples: ["η = W_out / W_in", "F = ηA(dv/dy)", "w ← w − η∇L", "η_Carnot = 1 − T_C/T_H", "η = √(μ/ε)"],
    audioText: "Eta. Used for efficiency, dynamic viscosity, and learning rate in machine learning.",
    latinEquivalents: [
      { char: "h", name: "h (lowercase)", stemUses: ["Planck's constant (h ≈ 6.626×10⁻³⁴ J·s)", "Height", "Enthalpy per unit mass"] },
      { char: "H", name: "H (uppercase)", stemUses: ["Enthalpy", "Hamiltonian operator Ĥ", "Magnetic field intensity", "Hydrogen (element)", "Shannon entropy H(X)"] }
    ],
    equationBreakdowns: [
      {
        equation: "η_Carnot = 1 − T_C / T_H",
        description: "The Carnot efficiency — the theoretical maximum efficiency of a heat engine operating between two temperatures.",
        symbols: [
          { symbol: "η_Carnot", meaning: "Maximum possible thermodynamic efficiency" },
          { symbol: "T_C", meaning: "Temperature of the cold reservoir (in Kelvin)" },
          { symbol: "T_H", meaning: "Temperature of the hot reservoir (in Kelvin)" }
        ]
      },
      {
        equation: "τ = η(dv/dy)",
        description: "Newton's law of viscosity — shear stress is proportional to velocity gradient.",
        symbols: [
          { symbol: "τ", meaning: "Shear stress (Pa)" },
          { symbol: "η", meaning: "Dynamic viscosity (Pa·s)" },
          { symbol: "dv/dy", meaning: "Velocity gradient (strain rate)" }
        ]
      },
      {
        equation: "θₜ₊₁ = θₜ − η · (1/m)Σᵢ∇L(θₜ, xᵢ)",
        description: "Mini-batch stochastic gradient descent — the learning rate η controls the step size in the parameter update.",
        symbols: [
          { symbol: "θ", meaning: "Model parameters (weights)" },
          { symbol: "η", meaning: "Learning rate — too large → diverge, too small → slow" },
          { symbol: "m", meaning: "Mini-batch size" },
          { symbol: "∇L", meaning: "Gradient of loss function with respect to θ" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Thermodynamics", meaning: "Efficiency", formula: "η = W_out/Q_in" },
      { field: "Fluid Mechanics", meaning: "Dynamic viscosity", formula: "τ = η(dv/dy)" },
      { field: "Machine Learning", meaning: "Learning rate", formula: "θ ← θ − η∇L(θ)" },
      { field: "Electromagnetism", meaning: "Intrinsic impedance", formula: "η = √(μ/ε) ≈ 377 Ω (free space)" },
      { field: "Electrochemistry", meaning: "Overpotential", formula: "η = E − E_eq" },
      { field: "Particle Physics", meaning: "Eta meson", formula: "η(548): mass ≈ 548 MeV/c²" }
    ],
    confusionChart: [
      { char: "H", name: "Latin H", difference: "Uppercase Η and H are identical — only context distinguishes" },
      { char: "n", name: "Latin n", difference: "η has a descender below baseline; n sits on the baseline" },
      { char: "ν", name: "Nu", difference: "η has a vertical left stroke; ν is V-shaped" }
    ],
    timeline: [
      { year: "1824", event: "Carnot defines thermodynamic efficiency concept (η)", person: "Sadi Carnot" },
      { year: "1687", event: "Newton describes viscosity concept", person: "Isaac Newton" },
      { year: "1986", event: "η as learning rate formalized in backpropagation", person: "Rumelhart, Hinton, Williams" },
      { year: "1964", event: "Eta meson discovered", person: "Baldini et al." }
    ],
    contextBridges: [
      { fromField: "Thermodynamics", toField: "Machine Learning", insight: "η as efficiency (how much useful work you extract) mirrors η as learning rate (how efficiently your model learns from data). Both measure productive conversion." },
      { fromField: "Fluid Mechanics", toField: "Electromagnetism", insight: "η measures a fluid's resistance to flow (viscosity) and a medium's resistance to wave propagation (impedance) — both are 'resistance' concepts." }
    ],
    relatedSymbols: [
      { char: "μ", slug: "mu", relationship: "ν = μ/ρ (kinematic = dynamic viscosity / density)" },
      { char: "τ", slug: "tau", relationship: "τ = η(dv/dy) — shear stress from viscosity" },
      { char: "α", slug: "alpha", relationship: "Both used as learning rates in ML (η more common in theory, α in practice)" }
    ],
    etymology: "From Phoenician 'heth' (𐤇), meaning 'fence' or 'thread.' The letter represented a voiceless pharyngeal fricative in Phoenician, which was dropped in Greek, leaving just the vowel sound.",
    culturalNote: "ETA (Estimated Time of Arrival) is a ubiquitous abbreviation, though it's an acronym, not a Greek letter reference. In Basque, ETA was the name of the separatist organization (Euskadi Ta Askatasuna).",
    confusionWarning: "Uppercase Η is identical to Latin H. Lowercase η can be confused with lowercase n in messy handwriting.",
    funFact: "The Carnot efficiency η = 1 − T_C/T_H means that even a perfect engine can never be 100% efficient (you'd need T_C = 0 K, absolute zero). This is essentially the Second Law of Thermodynamics in equation form."
  },
  {
    slug: "theta",
    upperChar: "Θ",
    lowerChar: "θ",
    variants: "θ / ϑ",
    cursiveForm: "𝜃",
    nameEn: "Theta",
    ipa: "ˈθeɪtə",
    phoneticHint: "THAY-tuh",
    unicodeHex: "U+03B8",
    latexCode: "\\theta / \\vartheta",
    htmlEntity: "&theta;",
    description: "The go-to letter for angles throughout mathematics and physics. In ML and Bayesian statistics, θ represents model parameters. The Heaviside step function Θ(x) is a discontinuous function that jumps from 0 to 1. In finance, Theta measures time decay of options.",
    typicalUses: [
      "Angles — the default choice in trigonometry",
      "Model parameters in ML (argmax_θ P(D|θ))",
      "Heaviside step function Θ(x)",
      "Angular displacement & polar coordinates",
      "Bragg angle in X-ray diffraction",
      "Theta (time decay) in options pricing",
      "Jacobi theta functions in number theory",
      "Debye temperature in solid-state physics",
      "Polar angle in spherical coordinates"
    ],
    domainTags: ["math", "physics", "stats/ML", "finance"],
    formulaExamples: ["sin θ", "2d sin θ = nλ", "argmax_θ P(D|θ)", "Θ(x) = {0 if x<0, 1 if x≥0}", "x = r cos θ, y = r sin θ"],
    audioText: "Theta. The most common letter for angles. Also used for model parameters in machine learning.",
    latinEquivalents: [
      { char: "t", name: "t (lowercase)", stemUses: ["Time", "Student's t-distribution", "Thickness"] },
      { char: "T", name: "T (uppercase)", stemUses: ["Temperature", "Period of oscillation (T = 1/f)", "Tesla (unit of magnetic flux density)", "Kinetic energy (sometimes)"] }
    ],
    equationBreakdowns: [
      {
        equation: "2d sin θ = nλ",
        description: "Bragg's law — constructive interference occurs when path difference between X-rays scattered by crystal planes equals whole wavelengths.",
        symbols: [
          { symbol: "d", meaning: "Distance between crystal lattice planes" },
          { symbol: "θ", meaning: "Angle of incidence (Bragg angle)" },
          { symbol: "n", meaning: "Integer (order of diffraction)" },
          { symbol: "λ", meaning: "Wavelength of incident X-rays" }
        ]
      },
      {
        equation: "P(θ|D) = P(D|θ)P(θ) / P(D)",
        description: "Bayes' theorem — θ as model parameters updated by observed data D.",
        symbols: [
          { symbol: "P(θ|D)", meaning: "Posterior: updated belief about parameters after seeing data" },
          { symbol: "P(D|θ)", meaning: "Likelihood: probability of data given parameters" },
          { symbol: "P(θ)", meaning: "Prior: initial belief about parameters" },
          { symbol: "P(D)", meaning: "Evidence: total probability of data (normalizer)" }
        ]
      },
      {
        equation: "Θ = ∂V/∂t (options time decay)",
        description: "In options pricing, Theta measures how much an option's value decreases per day as expiration approaches — the 'time decay' Greek.",
        symbols: [
          { symbol: "Θ", meaning: "Theta — rate of time decay ($/day)" },
          { symbol: "V", meaning: "Option value (premium)" },
          { symbol: "t", meaning: "Time to expiration" },
          { symbol: "∂V/∂t", meaning: "Partial derivative: how V changes as time passes, all else equal" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Trigonometry", meaning: "Angle (default)", formula: "sin θ, cos θ, tan θ" },
      { field: "Polar Coordinates", meaning: "Angular coordinate", formula: "x = r cos θ, y = r sin θ" },
      { field: "Bayesian ML", meaning: "Model parameters", formula: "argmax_θ P(D|θ)" },
      { field: "X-ray Diffraction", meaning: "Bragg angle", formula: "2d sin θ = nλ" },
      { field: "Options Pricing", meaning: "Time decay", formula: "Θ = ∂V/∂t" },
      { field: "Solid-State Physics", meaning: "Debye temperature", formula: "Θ_D = ℏω_max/k_B" },
      { field: "Signal Processing", meaning: "Phase angle", formula: "x(t) = A sin(ωt + θ)" },
      { field: "Spherical Coords", meaning: "Polar angle", formula: "x = r sin θ cos φ" }
    ],
    confusionChart: [
      { char: "θ", name: "Theta", difference: "Circle with horizontal line through middle" },
      { char: "ϑ", name: "Script theta (vartheta)", difference: "Cursive/script form — used for different quantities in some fields" },
      { char: "Θ", name: "Uppercase Theta", difference: "Larger circle with crossbar — Heaviside function or Big-Theta complexity" },
      { char: "0", name: "Zero / O", difference: "θ has the crossbar; 0 and O do not" }
    ],
    timeline: [
      { year: "~300 BCE", event: "θ used for geometric angles by Euclid (implicitly)", person: "Euclid" },
      { year: "1748", event: "θ standardized as angle variable in trigonometry", person: "Leonhard Euler" },
      { year: "1913", event: "Bragg's law uses θ for diffraction angle", person: "W. H. & W. L. Bragg" },
      { year: "1973", event: "Θ used for Big-Theta complexity notation", person: "Donald Knuth" },
      { year: "2000s", event: "θ becomes standard for ML model parameters in Bayesian frameworks" }
    ],
    contextBridges: [
      { fromField: "Geometry", toField: "Machine Learning", insight: "θ as a geometric angle parametrizes a position on a circle. In ML, θ parametrizes a position in model space — both are 'parameter spaces' where you search for optimal values." },
      { fromField: "Crystallography", toField: "Finance", insight: "Bragg's θ determines diffraction peaks; in options, Θ determines value decay rate. One measures physical angle, the other temporal decay — both named theta for their parametric role." }
    ],
    relatedSymbols: [
      { char: "α", slug: "alpha", relationship: "Both used for angles — α typically for triangles, θ for polar/general" },
      { char: "φ", slug: "phi", relationship: "Paired in spherical coordinates (θ = polar, φ = azimuthal)" },
      { char: "ω", slug: "omega", relationship: "ω = dθ/dt — angular velocity is rate of change of θ" }
    ],
    etymology: "From Phoenician 'teth' (𐤈), meaning 'wheel' or possibly 'snake coil.' The circular shape of theta may preserve the original wheel pictogram.",
    culturalNote: "In ancient Athens, θ (for θάνατος, 'thanatos' = death) was stamped on pottery shards used as ballots to vote for execution — making theta the original 'death mark.' This chilling association survived in Roman times, where θ on military records meant a soldier was dead.",
    confusionWarning: "The variant ϑ (script theta) is sometimes used for different quantities than θ in thermodynamics.",
    historicalNote: "θ is the default angle symbol, established by Euler's systematic notation.",
    funFact: "In ancient Greek courts, jurors would scratch θ (for θάνατος/death) on ostraca to vote for execution. The θ literally meant 'sentence of death' — giving new gravity to the phrase 'solving for theta.'"
  },
  {
    slug: "iota",
    upperChar: "Ι",
    lowerChar: "ι",
    cursiveForm: "𝜄",
    nameEn: "Iota",
    ipa: "aɪˈoʊtə",
    phoneticHint: "eye-OH-tuh",
    unicodeHex: "U+03B9",
    latexCode: "\\iota",
    htmlEntity: "&iota;",
    description: "The smallest letter of the Greek alphabet by visual prominence. While rarely used as a standalone variable in STEM (due to confusion with i, 1, and l), iota plays crucial roles in abstract algebra as the inclusion map, in quaternion algebra via Hamilton's notation, in set theory for embedding functions, and in transfinite arithmetic. The English idiom 'not one iota' preserves its ancient meaning of 'the absolute minimum.'",
    typicalUses: [
      "Inclusion map in abstract algebra (ι: A ↪ B)",
      "Canonical injection in category theory",
      "Index variable in tensor notation (occasionally)",
      "Embedding morphism in topology",
      "Iota subscript in ancient Greek philology",
      "Quaternion unit (sometimes, after i, j, k)",
      "Type-theoretic iota operator (Russell's definite description)",
      "Iota function in APL programming language",
      "Identity element notation in some algebraic systems"
    ],
    domainTags: ["math", "CS", "logic"],
    formulaExamples: ["ι: A ↪ B (inclusion)", "ι: V → W (embedding)", "℩x.P(x) (Russell's iota)", "ι(n) = {0,1,...,n−1} (APL)", "ker(ι) = {0}"],
    audioText: "Iota. The smallest Greek letter. Used for inclusion maps in algebra. Gives us the phrase 'not one iota.'",
    latinEquivalents: [
      { char: "i", name: "i (lowercase)", stemUses: ["Imaginary unit (i² = −1)", "Index variable in summations", "Current in electrical circuits (I)", "Unit vector î", "Inclination angle"] },
      { char: "I", name: "I (uppercase)", stemUses: ["Electric current", "Moment of inertia", "Identity matrix", "Intensity of light", "Information (Shannon)"] }
    ],
    equationBreakdowns: [
      {
        equation: "ι: H ↪ G (inclusion homomorphism)",
        description: "The inclusion map embeds subgroup H into group G, preserving all algebraic operations — a fundamental morphism in group theory.",
        symbols: [
          { symbol: "ι", meaning: "Inclusion map (injective homomorphism)" },
          { symbol: "H", meaning: "Subgroup (smaller algebraic structure)" },
          { symbol: "G", meaning: "Ambient group (larger structure containing H)" },
          { symbol: "↪", meaning: "Injective map — no information is lost" }
        ]
      },
      {
        equation: "0 → A →^ι B →^π C → 0",
        description: "A short exact sequence in algebra — ι is the inclusion and π is the projection. Fundamental in homological algebra.",
        symbols: [
          { symbol: "0", meaning: "Trivial group (zero object)" },
          { symbol: "A", meaning: "Subobject (kernel of π)" },
          { symbol: "ι", meaning: "Inclusion: embeds A into B (injective)" },
          { symbol: "B", meaning: "Middle object" },
          { symbol: "π", meaning: "Projection: maps B onto C (surjective)" },
          { symbol: "C", meaning: "Quotient object (B/A)" }
        ]
      },
      {
        equation: "℩x.P(x) = 'the unique x such that P(x)'",
        description: "Russell's iota operator — a logical operator for definite descriptions, foundational to formal logic and philosophy of language.",
        symbols: [
          { symbol: "℩", meaning: "Iota operator (definite description)" },
          { symbol: "x", meaning: "Variable being described" },
          { symbol: "P(x)", meaning: "Predicate uniquely satisfied by x" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Abstract Algebra", meaning: "Inclusion map", formula: "ι: A ↪ B" },
      { field: "Category Theory", meaning: "Natural inclusion functor", formula: "ι: C → D (fully faithful)" },
      { field: "Homological Algebra", meaning: "Injection in exact sequences", formula: "0 → A →^ι B →^π C → 0" },
      { field: "Logic", meaning: "Definite description operator", formula: "℩x.P(x) (Russell's iota)" },
      { field: "Set Theory", meaning: "Embedding function", formula: "ι: ω → ω₁ (ordinal embedding)" },
      { field: "APL (Programming)", meaning: "Index generator", formula: "ι(5) = 0 1 2 3 4" },
      { field: "Topology", meaning: "Continuous inclusion", formula: "ι: X ↪ Y (subspace inclusion)" },
      { field: "Linguistics", meaning: "Iota subscript (adscript)", formula: "ᾳ, ῃ, ῳ (dative case marker)" }
    ],
    confusionChart: [
      { char: "i", name: "Latin i", difference: "Latin i has a dot (tittle); ι does not" },
      { char: "1", name: "Numeral one", difference: "1 has a flat base/serif; ι is a simple stroke" },
      { char: "l", name: "Latin l", difference: "Nearly identical in many sans-serif fonts" },
      { char: "I", name: "Latin I / Uppercase Iota", difference: "Identical — one of the most ambiguous letter pairs in mathematics" },
      { char: "|", name: "Vertical bar", difference: "The pipe/absolute value symbol is taller and thinner than ι" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "Derived from Phoenician 'yodh' (hand/arm) — the smallest letter", person: "Phoenicians" },
      { year: "~800 BCE", event: "Adopted into Greek alphabet as Iota", person: "Greeks" },
      { year: "~325 CE", event: "'Not one iota' appears in biblical context (Matthew 5:18)", person: "Biblical tradition" },
      { year: "1905", event: "Russell introduces the iota operator ℩ for definite descriptions", person: "Bertrand Russell" },
      { year: "1960s", event: "Iota function (ι) becomes a key primitive in APL programming", person: "Kenneth Iverson" },
      { year: "Modern", event: "ι standardized for inclusion maps in algebraic topology" }
    ],
    contextBridges: [
      { fromField: "Language", toField: "Mathematics", insight: "'Not one iota' (not the slightest change) parallels the mathematical idea that ι preserves all structure — an inclusion map changes nothing about the embedded object, maintaining its identity completely." },
      { fromField: "Algebra", toField: "Topology", insight: "ι as an algebraic inclusion (subgroup into group) extends to topological inclusion (subspace into space) — the same letter captures 'embedding without distortion' across mathematics." },
      { fromField: "Logic", toField: "Computer Science", insight: "Russell's ℩ operator influenced type theory and programming language semantics — the concept of 'the unique x satisfying P' is essentially a database query or a find() function." }
    ],
    relatedSymbols: [
      { char: "ε", slug: "epsilon", relationship: "Both can denote 'small' things — ε quantitatively (arbitrarily small), ι qualitatively (not one iota)" },
      { char: "π", slug: "pi", relationship: "π as projection paired with ι as inclusion in exact sequences" },
      { char: "κ", slug: "kappa", relationship: "Both derived from adjacent Phoenician letters (yodh → iota, kaph → kappa)" }
    ],
    etymology: "From Phoenician 'yodh' (𐤉), meaning 'hand' or 'arm.' It was the smallest letter in the Semitic alphabet, giving rise to the idiom 'not one iota' (not the slightest bit). The Latin letter 'j' is a medieval variant of 'i', which itself descends from iota.",
    culturalNote: "'Not one jot or tittle' — Jesus' words in Matthew 5:18, where 'jot' is the English translation of 'iota.' This biblical phrase cemented iota's meaning as 'the absolute minimum.' The phrase has survived for 2000 years in legal English ('not one iota of evidence'), scientific writing, and everyday speech.",
    confusionWarning: "ι, i, I, l, 1, and | are all nearly identical in many fonts. This visual ambiguity is why ι is almost never used as a variable in STEM.",
    historicalNote: "The phrase 'not one iota of difference' reflects iota's status as the smallest Greek letter — a tiny mark that nevertheless carries meaning.",
    funFact: "The 'iota subscript' (ᾳ, ῃ, ῳ) in ancient Greek was a tiny ι written beneath vowels to mark the dative case. When manuscripts switched to uppercase in medieval times, scribes started writing it alongside the vowel instead (iota adscript). This tiny letter sparked a fierce theological controversy at the Council of Nicaea (325 CE), where the difference between 'homoousios' (same substance) and 'homoiousios' (similar substance) — differing by one iota — split Christianity."
  },
  {
    slug: "kappa",
    upperChar: "Κ",
    lowerChar: "κ",
    cursiveForm: "𝜅",
    nameEn: "Kappa",
    ipa: "ˈkæpə",
    phoneticHint: "KAP-uh",
    unicodeHex: "U+03BA",
    latexCode: "\\kappa",
    htmlEntity: "&kappa;",
    description: "Kappa measures curvature in differential geometry (κ = 1/R), thermal conductivity in heat transfer, and appears as the dielectric constant in electromagnetism. Cohen's kappa (κ) quantifies inter-rater agreement in statistics.",
    typicalUses: [
      "Curvature κ = 1/R in differential geometry",
      "Thermal conductivity (Fourier's law: q = −κ∇T)",
      "Condition number of a matrix",
      "Dielectric constant (relative permittivity)",
      "Cohen's kappa (inter-rater agreement)",
      "Von Kármán constant in turbulence (~0.41)",
      "Absorption coefficient in optics",
      "Connectivity (algebraic graph theory)"
    ],
    domainTags: ["math", "physics", "stats/ML", "engineering"],
    formulaExamples: ["κ = 1/R", "q = −κ∇T", "κ(A) = ‖A‖·‖A⁻¹‖", "κ = (p₀ − pₑ)/(1 − pₑ)"],
    audioText: "Kappa. Used for curvature, thermal conductivity, and the condition number of a matrix.",
    latinEquivalents: [
      { char: "k", name: "k (lowercase)", stemUses: ["Boltzmann constant (k_B ≈ 1.381×10⁻²³ J/K)", "Spring constant (F = −kx)", "Wave number (k = 2π/λ)", "Rate constant in chemistry"] },
      { char: "K", name: "K (uppercase)", stemUses: ["Kelvin (temperature unit)", "Equilibrium constant in chemistry", "Stiffness matrix in FEM", "Kinetic energy (sometimes)"] }
    ],
    equationBreakdowns: [
      {
        equation: "q = −κ∇T",
        description: "Fourier's law of heat conduction — heat flux is proportional to the negative temperature gradient.",
        symbols: [
          { symbol: "q", meaning: "Heat flux vector (W/m²)" },
          { symbol: "κ", meaning: "Thermal conductivity (W/(m·K))" },
          { symbol: "∇T", meaning: "Temperature gradient (K/m)" },
          { symbol: "−", meaning: "Heat flows from hot to cold (opposite to gradient)" }
        ]
      },
      {
        equation: "κ = |y″|/(1 + y′²)^(3/2)",
        description: "Curvature of a plane curve y(x) — how sharply the curve bends at each point.",
        symbols: [
          { symbol: "κ", meaning: "Curvature (1/radius of osculating circle)" },
          { symbol: "y″", meaning: "Second derivative of y (acceleration of curve)" },
          { symbol: "y′", meaning: "First derivative (slope of curve)" }
        ]
      },
      {
        equation: "κ(A) = ‖A‖ · ‖A⁻¹‖",
        description: "The condition number of a matrix — measures how sensitive the solution of Ax = b is to perturbations. High κ means numerical instability.",
        symbols: [
          { symbol: "κ(A)", meaning: "Condition number of matrix A" },
          { symbol: "‖A‖", meaning: "Matrix norm (e.g., spectral norm)" },
          { symbol: "‖A⁻¹‖", meaning: "Norm of the inverse matrix" },
          { symbol: "κ → ∞", meaning: "Singular matrix — system is unsolvable" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Differential Geometry", meaning: "Curvature", formula: "κ = 1/R" },
      { field: "Heat Transfer", meaning: "Thermal conductivity", formula: "q = −κ∇T" },
      { field: "Numerical Analysis", meaning: "Condition number", formula: "κ(A) = ‖A‖·‖A⁻¹‖" },
      { field: "Statistics", meaning: "Cohen's kappa", formula: "κ = (p₀ − pₑ)/(1 − pₑ)" },
      { field: "Electromagnetism", meaning: "Dielectric constant", formula: "C = κε₀A/d" },
      { field: "Turbulence", meaning: "Von Kármán constant", formula: "u(y) = (u*/κ)ln(y/y₀)" },
      { field: "Optics", meaning: "Absorption coefficient", formula: "I = I₀e^(−κx)" }
    ],
    confusionChart: [
      { char: "K", name: "Latin K", difference: "Uppercase Κ and K are identical" },
      { char: "k", name: "Latin k", difference: "κ has two curved upper strokes; k has straight angular strokes" },
      { char: "x", name: "Latin x", difference: "In poor handwriting, κ can resemble an x" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'kaph' (palm of the hand)", person: "Phoenicians" },
      { year: "1822", event: "Fourier uses κ for thermal conductivity", person: "Joseph Fourier" },
      { year: "1960", event: "Cohen's kappa introduced for inter-rater reliability", person: "Jacob Cohen" },
      { year: "1930s", event: "Von Kármán constant κ ≈ 0.41 established", person: "Theodore von Kármán" }
    ],
    contextBridges: [
      { fromField: "Geometry", toField: "Physics", insight: "κ = 1/R measures how sharply a curve bends (geometry) and how strongly heat flows through material (physics) — both describe 'intensity of response.'" },
      { fromField: "Statistics", toField: "Medicine", insight: "Cohen's κ measures agreement between doctors' diagnoses — a critical metric in clinical studies and diagnostic reliability." }
    ],
    relatedSymbols: [
      { char: "R", slug: "rho", relationship: "κ = 1/R — curvature is inverse of radius" },
      { char: "λ", slug: "lambda", relationship: "Both used for thermal properties (κ = conductivity, λ sometimes used interchangeably)" }
    ],
    etymology: "From Phoenician 'kaph' (𐤊), meaning 'palm of the hand.' The letter shape evolved from a pictogram of an open hand.",
    culturalNote: "The Kappa Kappa Gamma sorority and other Greek-letter organizations use kappa extensively. On Twitch, 'Kappa' is the most iconic emote — a sarcastic face that has nothing to do with the Greek letter but has made the word globally recognized among Gen Z.",
    funFact: "A matrix with condition number κ(A) = 10ⁿ can lose n digits of precision in numerical computation. When κ → ∞, the matrix is 'ill-conditioned' and solving systems with it is numerically treacherous."
  },
  {
    slug: "lambda",
    upperChar: "Λ",
    lowerChar: "λ",
    cursiveForm: "𝜆",
    nameEn: "Lambda",
    ipa: "ˈlæmdə",
    phoneticHint: "LAM-duh",
    unicodeHex: "U+03BB",
    latexCode: "\\lambda",
    htmlEntity: "&lambda;",
    description: "One of the most versatile Greek letters. λ denotes wavelength in wave physics, eigenvalues in linear algebra, decay constants in nuclear physics, Poisson rate parameters, and Lagrange multipliers. Λ is Einstein's cosmological constant. Lambda calculus underpins functional programming.",
    typicalUses: [
      "Wavelength (c = λf)",
      "Eigenvalues (Av = λv)",
      "Decay constant (N(t) = N₀e⁻λt)",
      "Poisson rate parameter",
      "Lagrange multiplier in constrained optimization",
      "Cosmological constant Λ",
      "Lambda calculus in CS (foundation of functional programming)",
      "Thermal wavelength in statistical mechanics",
      "Failure rate in reliability engineering",
      "Regularization parameter (L1/L2)"
    ],
    domainTags: ["physics", "math", "stats/ML", "CS", "engineering"],
    formulaExamples: ["c = λf", "Av = λv", "N(t) = N₀e^(−λt)", "P(X=k) = λᵏe^(−λ)/k!", "L₂ = L + λ‖w‖²"],
    audioText: "Lambda. Used for wavelength, eigenvalues, decay constants, and the Poisson rate parameter.",
    latinEquivalents: [
      { char: "l", name: "l (lowercase)", stemUses: ["Length", "Angular momentum quantum number", "Mean free path (sometimes)"] },
      { char: "L", name: "L (uppercase)", stemUses: ["Angular momentum (L = r × p)", "Inductance", "Lagrangian", "Length", "Luminosity"] }
    ],
    equationBreakdowns: [
      {
        equation: "Av = λv",
        description: "The eigenvalue equation — when a matrix A acts on vector v, it merely scales it by factor λ.",
        symbols: [
          { symbol: "A", meaning: "Square matrix (linear transformation)" },
          { symbol: "v", meaning: "Eigenvector — direction unchanged by A" },
          { symbol: "λ", meaning: "Eigenvalue — scaling factor along v" }
        ]
      },
      {
        equation: "P(X = k) = λᵏe^(−λ)/k!",
        description: "Poisson probability mass function — models the probability of k events in a fixed interval when events occur at average rate λ.",
        symbols: [
          { symbol: "P(X=k)", meaning: "Probability of exactly k events" },
          { symbol: "λ", meaning: "Average rate (expected number of events)" },
          { symbol: "k!", meaning: "k factorial" },
          { symbol: "e^(−λ)", meaning: "Normalizing exponential factor" }
        ]
      },
      {
        equation: "c = λf",
        description: "The wave equation — the speed of a wave equals its wavelength times frequency.",
        symbols: [
          { symbol: "c", meaning: "Wave speed (speed of light for EM waves)" },
          { symbol: "λ", meaning: "Wavelength (distance between peaks)" },
          { symbol: "f", meaning: "Frequency (cycles per second)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Wave Physics", meaning: "Wavelength", formula: "c = λf" },
      { field: "Linear Algebra", meaning: "Eigenvalue", formula: "Av = λv" },
      { field: "Nuclear Physics", meaning: "Decay constant", formula: "N(t) = N₀e^(−λt)" },
      { field: "Statistics", meaning: "Poisson rate parameter", formula: "P(X=k) = λᵏe⁻λ/k!" },
      { field: "Optimization", meaning: "Lagrange multiplier", formula: "∇f = λ∇g" },
      { field: "Cosmology", meaning: "Cosmological constant", formula: "Gμν + Λgμν = 8πGTμν" },
      { field: "Computer Science", meaning: "Lambda calculus / functions", formula: "λx.x+1" },
      { field: "ML Regularization", meaning: "Regularization strength", formula: "L + λ‖w‖²" }
    ],
    confusionChart: [
      { char: "Λ", name: "Uppercase Lambda", difference: "Λ looks like an inverted V or caret (^)" },
      { char: "∧", name: "Logical AND", difference: "∧ (wedge) looks identical to Λ — different Unicode codepoint" },
      { char: "λ", name: "Lowercase Lambda", difference: "Distinctive shape — hard to confuse with any Latin letter" },
      { char: "A", name: "Latin A", difference: "Λ looks like A without the crossbar" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "From Phoenician 'lamedh' (ox goad)", person: "Phoenicians" },
      { year: "1900", event: "λ used for wavelength by Planck and others", person: "Max Planck" },
      { year: "1917", event: "Λ (cosmological constant) introduced", person: "Albert Einstein" },
      { year: "1936", event: "Lambda calculus invented (foundation of CS)", person: "Alonzo Church" },
      { year: "1994", event: "AWS Lambda service named after the letter (serverless computing)", person: "Amazon" }
    ],
    contextBridges: [
      { fromField: "Physics", toField: "Linear Algebra", insight: "λ as wavelength describes the 'natural frequency' of a wave; λ as eigenvalue describes the 'natural mode' of a matrix. Both reveal intrinsic oscillatory structure." },
      { fromField: "Nuclear Physics", toField: "Reliability Engineering", insight: "λ as radioactive decay constant and λ as failure rate both model exponential decay — the math is identical, only the context changes (atoms vs. components)." },
      { fromField: "Mathematics", toField: "Computer Science", insight: "Lambda calculus (λx.expr) is the theoretical foundation for functional programming. Python's `lambda`, Haskell's `\\`, and AWS Lambda all trace back to Church's 1936 formalism." }
    ],
    relatedSymbols: [
      { char: "ν", slug: "nu", relationship: "c = λν — wavelength × frequency = speed" },
      { char: "k", slug: "kappa", relationship: "k = 2π/λ — wave number is inverse wavelength" },
      { char: "Σ", slug: "sigma", relationship: "Eigenvalues λ appear in spectral decomposition alongside Σ" }
    ],
    etymology: "From Phoenician 'lamedh' (𐤋), meaning 'ox goad' (a pointed stick for driving cattle). The angular shape of Λ may represent the goad's pointed tip.",
    culturalNote: "Lambda is a symbol of LGBTQ+ activism, adopted by the Gay Activists Alliance in 1970. In tech, AWS Lambda (serverless computing), Python's `lambda` keyword, and Haskell's backslash syntax all reference Church's lambda calculus. Half-Life's iconic λ logo uses the Greek letter to represent the game's radioactive themes.",
    historicalNote: "AWS Lambda, Python lambda functions, and lambda calculus are all named after this letter.",
    funFact: "Einstein called the cosmological constant Λ his 'biggest blunder' after adding it to prevent a static universe. Ironically, the 1998 discovery of accelerating expansion showed that Λ > 0 — Einstein was right to include it, even if for the wrong reason."
  },
  {
    slug: "mu",
    upperChar: "Μ",
    lowerChar: "μ",
    cursiveForm: "𝜇",
    nameEn: "Mu",
    ipa: "mjuː",
    phoneticHint: "MYOO",
    unicodeHex: "U+03BC",
    latexCode: "\\mu",
    htmlEntity: "&mu;",
    description: "A high-frequency letter in STEM. μ denotes the population mean in statistics, the coefficient of friction in mechanics, the micro- prefix (10⁻⁶), magnetic permeability, reduced mass, and chemical potential. It may appear more often in scientific writing than any other Greek letter.",
    typicalUses: [
      "Population mean in statistics (X̄ → μ)",
      "Coefficient of friction (f = μN)",
      "Micro- prefix (μ = 10⁻⁶): μm, μs, μF",
      "Permeability of free space (μ₀ = 4π×10⁻⁷ H/m)",
      "Reduced mass in two-body problems",
      "Chemical potential (∂G/∂n)_T,P",
      "Muon (elementary particle)",
      "Mobility in semiconductor physics",
      "Shear modulus (sometimes)"
    ],
    domainTags: ["stats/ML", "physics", "mechanics", "chemistry", "engineering"],
    formulaExamples: ["f = μN", "X̄ → μ (as n→∞)", "μ₀ = 4π×10⁻⁷ T·m/A", "1 μm = 10⁻⁶ m", "μ = m₁m₂/(m₁+m₂)"],
    audioText: "Mu. Used for population mean in statistics, coefficient of friction, and the micro prefix.",
    latinEquivalents: [
      { char: "m", name: "m (lowercase)", stemUses: ["Mass", "Meter (unit)", "Magnetic quantum number"] },
      { char: "M", name: "M (uppercase)", stemUses: ["Molar mass", "Magnetization", "Moment (torque)", "Mega- prefix (10⁶)"] }
    ],
    equationBreakdowns: [
      {
        equation: "f = μₛN vs f = μₖN",
        description: "Static vs kinetic friction — the friction force is the product of the coefficient (μ) and normal force (N).",
        symbols: [
          { symbol: "f", meaning: "Friction force" },
          { symbol: "μₛ", meaning: "Coefficient of static friction (before motion)" },
          { symbol: "μₖ", meaning: "Coefficient of kinetic friction (during motion)" },
          { symbol: "N", meaning: "Normal force (perpendicular to surface)" }
        ]
      },
      {
        equation: "z = (X̄ − μ)/(σ/√n)",
        description: "The z-test statistic — measures how many standard errors the sample mean X̄ is from the hypothesized population mean μ.",
        symbols: [
          { symbol: "z", meaning: "z-score (standard normal test statistic)" },
          { symbol: "X̄", meaning: "Sample mean" },
          { symbol: "μ", meaning: "Population mean (hypothesized)" },
          { symbol: "σ/√n", meaning: "Standard error of the mean" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Statistics", meaning: "Population mean", formula: "E[X] = μ" },
      { field: "Mechanics", meaning: "Coefficient of friction", formula: "f = μN" },
      { field: "SI Prefix", meaning: "Micro (10⁻⁶)", formula: "1 μm = 10⁻⁶ m" },
      { field: "Electromagnetism", meaning: "Permeability of free space", formula: "μ₀ = 4π × 10⁻⁷ H/m" },
      { field: "Orbital Mechanics", meaning: "Reduced mass", formula: "μ = m₁m₂/(m₁+m₂)" },
      { field: "Thermodynamics", meaning: "Chemical potential", formula: "μ = (∂G/∂n)_{T,P}" },
      { field: "Particle Physics", meaning: "Muon (μ⁻)", formula: "m_μ ≈ 105.7 MeV/c²" },
      { field: "Semiconductors", meaning: "Carrier mobility", formula: "v_d = μE" }
    ],
    confusionChart: [
      { char: "u", name: "Latin u", difference: "μ has a descending tail on the left; u sits on baseline" },
      { char: "M", name: "Latin M", difference: "Uppercase Μ and M are identical" },
      { char: "ν", name: "Greek nu", difference: "ν is V-shaped; μ has two vertical strokes with a connecting curve" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'mem' (water)", person: "Phoenicians" },
      { year: "1795", event: "μ adopted as the metric prefix 'micro'", person: "French metric system" },
      { year: "1894", event: "μ established for magnetic permeability", person: "Oliver Heaviside" },
      { year: "1936", event: "μ used for population mean in mathematical statistics", person: "R. A. Fisher" },
      { year: "1937", event: "Muon (μ) discovered in cosmic rays", person: "Anderson & Neddermeyer" }
    ],
    contextBridges: [
      { fromField: "Statistics", toField: "Mechanics", insight: "μ as population mean (the 'center' of a distribution) and μ as friction coefficient (resistance to sliding) — both represent a fundamental 'characteristic value' of a system." },
      { fromField: "SI Prefixes", toField: "Engineering", insight: "μ = 10⁻⁶ connects to μm (micrometers in manufacturing), μs (microseconds in computing), and μF (microfarads in electronics). One prefix, every field." }
    ],
    relatedSymbols: [
      { char: "σ", slug: "sigma", relationship: "μ and σ define a normal distribution: N(μ, σ²)" },
      { char: "ν", slug: "nu", relationship: "Kinematic viscosity ν = μ/ρ (divides dynamic viscosity by density)" },
      { char: "ε", slug: "epsilon", relationship: "c = 1/√(μ₀ε₀) — light speed from permeability × permittivity" }
    ],
    etymology: "From Phoenician 'mem' (𐤌), meaning 'water.' The letter's zigzag shape represents waves — preserved in the Latin letter M's two humps.",
    culturalNote: "The μ symbol's dual life as 'micro-' makes it one of the few Greek letters visible in everyday life: μm on camera specs, μg on nutrition labels, μs in processor benchmarks. When Unicode introduced the 'micro sign' (U+00B5), it created two separate codepoints for what looks like the same character.",
    confusionWarning: "μ (Greek mu) and u (Latin u) look similar in many fonts. In handwriting, add a tail to μ.",
    historicalNote: "The muon was initially called the 'mu meson' but was reclassified as a lepton — it's essentially a heavy electron.",
    funFact: "There are two separate Unicode characters for μ: U+03BC (Greek small letter mu) and U+00B5 (micro sign). They look identical but are technically different characters, causing endless headaches in text searching and data processing."
  },
  {
    slug: "nu",
    upperChar: "Ν",
    lowerChar: "ν",
    cursiveForm: "𝜈",
    nameEn: "Nu",
    ipa: "njuː",
    phoneticHint: "NYOO",
    unicodeHex: "U+03BD",
    latexCode: "\\nu",
    htmlEntity: "&nu;",
    description: "Nu represents frequency (especially in spectroscopy where E = hν), kinematic viscosity in fluid dynamics, and Poisson's ratio in solid mechanics. It's notoriously hard to distinguish from lowercase v (Latin) in handwriting.",
    typicalUses: [
      "Frequency (E = hν in spectroscopy)",
      "Kinematic viscosity (ν = μ/ρ)",
      "Poisson's ratio in solid mechanics",
      "Neutrino symbol (νₑ, νμ, ντ)",
      "Degrees of freedom in chi-squared distribution",
      "Stoichiometric coefficient in chemistry",
      "Wavenumber in spectroscopy (ν̃ = 1/λ)"
    ],
    domainTags: ["physics", "engineering", "chemistry"],
    formulaExamples: ["E = hν", "ν = μ/ρ", "ε_lateral = −ν·ε_axial", "Re = vL/ν", "Σνᵢμᵢ = 0 (chemical equilibrium)"],
    audioText: "Nu. Used for frequency, kinematic viscosity, and Poisson's ratio. Looks like a v, don't confuse them.",
    latinEquivalents: [
      { char: "v", name: "v (lowercase)", stemUses: ["Velocity", "Volume (sometimes)", "Specific volume (v = V/m)"] },
      { char: "V", name: "V (uppercase)", stemUses: ["Volume", "Voltage / electric potential", "Volt (unit)", "Potential energy (sometimes)"] }
    ],
    equationBreakdowns: [
      {
        equation: "E = hν",
        description: "Planck-Einstein relation — the energy of a photon is proportional to its frequency.",
        symbols: [
          { symbol: "E", meaning: "Energy of a photon" },
          { symbol: "h", meaning: "Planck's constant (≈ 6.626×10⁻³⁴ J·s)" },
          { symbol: "ν", meaning: "Frequency of the electromagnetic wave" }
        ]
      },
      {
        equation: "Re = ρvL/μ = vL/ν",
        description: "Reynolds number — ratio of inertial to viscous forces, using kinematic viscosity ν.",
        symbols: [
          { symbol: "Re", meaning: "Reynolds number (dimensionless)" },
          { symbol: "v", meaning: "Flow velocity" },
          { symbol: "L", meaning: "Characteristic length" },
          { symbol: "ν", meaning: "Kinematic viscosity = μ/ρ (m²/s)" }
        ]
      },
      {
        equation: "ε_lateral = −ν · ε_axial",
        description: "Poisson's ratio — when you stretch a material lengthwise (axial strain), it contracts sideways. ν measures this lateral contraction.",
        symbols: [
          { symbol: "ν", meaning: "Poisson's ratio (dimensionless, typically 0 to 0.5)" },
          { symbol: "ε_lateral", meaning: "Strain perpendicular to the applied load" },
          { symbol: "ε_axial", meaning: "Strain parallel to the applied load" },
          { symbol: "−", meaning: "Negative sign: material contracts when stretched" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Quantum Physics", meaning: "Photon frequency", formula: "E = hν" },
      { field: "Fluid Dynamics", meaning: "Kinematic viscosity", formula: "ν = μ/ρ" },
      { field: "Solid Mechanics", meaning: "Poisson's ratio", formula: "ν = −ε_trans/ε_axial" },
      { field: "Particle Physics", meaning: "Neutrino flavors", formula: "νₑ, νμ, ντ" },
      { field: "Statistics", meaning: "Degrees of freedom", formula: "χ²(ν) distribution" },
      { field: "Chemistry", meaning: "Stoichiometric coefficients", formula: "Σνᵢμᵢ = 0" },
      { field: "Spectroscopy", meaning: "Wavenumber", formula: "ν̃ = 1/λ (cm⁻¹)" }
    ],
    confusionChart: [
      { char: "v", name: "Latin v", difference: "ν and v are nearly identical — many physicists add a curly stroke to ν" },
      { char: "υ", name: "Upsilon", difference: "υ has a rounder bottom; ν has a sharper V-point" },
      { char: "u", name: "Latin u", difference: "u has two vertical strokes with a curved bottom; ν is V-shaped" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'nun' (fish/serpent)", person: "Phoenicians" },
      { year: "1900", event: "ν used for photon frequency in Planck's radiation formula", person: "Max Planck" },
      { year: "1930", event: "Neutrino (ν) predicted to conserve energy in beta decay", person: "Wolfgang Pauli" },
      { year: "1956", event: "Neutrino experimentally detected", person: "Cowan & Reines" },
      { year: "2015", event: "Neutrino oscillations confirmed (Nobel Prize)", person: "Kajita & McDonald" }
    ],
    contextBridges: [
      { fromField: "Quantum Physics", toField: "Spectroscopy", insight: "E = hν links energy directly to color — every color you see is a specific ν, and every spectral line is a specific energy transition." },
      { fromField: "Fluid Mechanics", toField: "Solid Mechanics", insight: "ν as kinematic viscosity measures a fluid's resistance to flow; ν as Poisson's ratio measures a solid's lateral contraction. Both describe how materials respond to deformation." }
    ],
    relatedSymbols: [
      { char: "λ", slug: "lambda", relationship: "c = λν — wavelength and frequency are inversely related" },
      { char: "μ", slug: "mu", relationship: "ν = μ/ρ — kinematic from dynamic viscosity" },
      { char: "η", slug: "eta", relationship: "Both used for viscosity (η = dynamic, ν = kinematic)" }
    ],
    etymology: "From Phoenician 'nun' (𐤍), meaning 'fish' or 'serpent.' The sinuous shape may represent a snake or eel.",
    culturalNote: "The neutrino — one of the most elusive particles in physics — gets its name from Italian for 'little neutral one.' Enrico Fermi coined it in 1934. Trillions of neutrinos pass through your body every second, almost never interacting with matter.",
    confusionWarning: "ν (nu) and v (Latin v) are nearly indistinguishable in print. Many physicists write ν with a curly leading stroke.",
    funFact: "About 65 billion neutrinos (ν) from the Sun pass through every square centimeter of your skin every second. They're so weakly interacting that a neutrino could pass through a light-year of lead and still have a ~50% chance of emerging unscathed."
  },
  {
    slug: "xi",
    upperChar: "Ξ",
    lowerChar: "ξ",
    cursiveForm: "𝜉",
    nameEn: "Xi",
    ipa: "zaɪ / ksaɪ",
    phoneticHint: "ZYE or KSYE",
    unicodeHex: "U+03BE",
    latexCode: "\\xi",
    htmlEntity: "&xi;",
    description: "Xi is used as a dummy variable of integration, a random variable in probability, and the extent of reaction in chemistry. The uppercase Ξ is the grand partition function in statistical mechanics. Notoriously the hardest Greek letter to write by hand — many students dread it. In modern physics, ξ denotes coherence lengths and correlation lengths in condensed matter.",
    typicalUses: [
      "Dummy integration variable",
      "Random variable in probability",
      "Extent of reaction in chemistry (ξ)",
      "Grand partition function Ξ",
      "Correlation length in statistical physics",
      "Coherence length in superconductivity (BCS ξ₀)",
      "Damping ratio (occasionally, when ζ is taken)",
      "Bulk viscosity",
      "Similarity variable in boundary layers",
      "Riemann xi function ξ(s)",
      "Dimensionless coordinate in PDE transforms"
    ],
    domainTags: ["math", "physics", "chemistry", "engineering"],
    formulaExamples: ["∫₀ˣ f(ξ)dξ", "Ξ = Σ e^(−β(Eᵢ−μNᵢ))", "dG = −SdT + VdP + Σμᵢdξ", "G(r) ~ e^(−r/ξ)", "ξ(s) = ½s(s−1)π^(−s/2)Γ(s/2)ζ(s)"],
    audioText: "Xi. Used as a dummy variable of integration and for the extent of reaction in chemistry. The hardest Greek letter to write.",
    latinEquivalents: [
      { char: "x", name: "x (lowercase)", stemUses: ["Position / displacement", "Independent variable", "Unknown in algebra", "Mole fraction in chemistry"] },
      { char: "X", name: "X (uppercase)", stemUses: ["Random variable in probability", "Reactance in electrical engineering", "Mole fraction (sometimes)", "Feature matrix in ML"] }
    ],
    equationBreakdowns: [
      {
        equation: "Ξ = Σ_{N=0}^{∞} Σᵢ e^{−β(Eᵢ − μN)}",
        description: "The grand partition function — sums over all particle numbers and energy states in the grand canonical ensemble, encoding thermodynamics of open systems.",
        symbols: [
          { symbol: "Ξ", meaning: "Grand partition function" },
          { symbol: "β", meaning: "Inverse temperature = 1/(k_BT)" },
          { symbol: "Eᵢ", meaning: "Energy of microstate i" },
          { symbol: "μ", meaning: "Chemical potential" },
          { symbol: "N", meaning: "Particle number" }
        ]
      },
      {
        equation: "nᵢ(ξ) = nᵢ₀ + νᵢξ",
        description: "The extent of reaction — ξ measures how far a chemical reaction has progressed from reactants toward products.",
        symbols: [
          { symbol: "nᵢ(ξ)", meaning: "Moles of species i at extent ξ" },
          { symbol: "nᵢ₀", meaning: "Initial moles of species i" },
          { symbol: "νᵢ", meaning: "Stoichiometric coefficient (+products, −reactants)" },
          { symbol: "ξ", meaning: "Extent of reaction (mol) — 0 at start, advances as reaction proceeds" }
        ]
      },
      {
        equation: "G(r) ~ e^{−r/ξ} as T → Tᶜ, ξ → ∞",
        description: "Near a phase transition, the correlation length ξ diverges — fluctuations extend over larger and larger scales.",
        symbols: [
          { symbol: "G(r)", meaning: "Correlation function at distance r" },
          { symbol: "ξ", meaning: "Correlation length — characteristic scale of order" },
          { symbol: "Tᶜ", meaning: "Critical temperature (phase transition point)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Integration", meaning: "Dummy variable", formula: "∫₀ˣ f(ξ)dξ" },
      { field: "Probability", meaning: "Random variable", formula: "E[ξ] = ∫ξ f(ξ)dξ" },
      { field: "Chemistry", meaning: "Extent of reaction", formula: "nᵢ = nᵢ₀ + νᵢξ" },
      { field: "Statistical Mechanics", meaning: "Grand partition function", formula: "Ξ = Σ e^{−β(E−μN)}" },
      { field: "Condensed Matter", meaning: "Correlation length", formula: "G(r) ~ e^{−r/ξ}" },
      { field: "Superconductivity", meaning: "Coherence length", formula: "ξ₀ = ℏv_F/(πΔ)" },
      { field: "Number Theory", meaning: "Riemann xi function", formula: "ξ(s) = ½s(s−1)π^{−s/2}Γ(s/2)ζ(s)" },
      { field: "Fluid Dynamics", meaning: "Similarity variable", formula: "ξ = y/√(νt) (Blasius)" },
      { field: "PDEs", meaning: "Characteristic coordinate", formula: "ξ = x − ct, η = x + ct" }
    ],
    confusionChart: [
      { char: "ξ", name: "Xi", difference: "Three-stroke squiggle — the hardest Greek letter to draw" },
      { char: "ζ", name: "Zeta", difference: "ζ is smoother with fewer strokes; ξ has three horizontal bends" },
      { char: "ε", name: "Epsilon", difference: "ε is open on the right; ξ has a descending tail" },
      { char: "3", name: "Numeral 3", difference: "A backwards 3 with extra strokes can look like ξ" },
      { char: "ς", name: "Final sigma", difference: "ς has a simpler S-curve; ξ has more structure" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'samekh' (support/pillar)", person: "Phoenicians" },
      { year: "1850s", event: "ξ adopted for dummy integration variables in Cauchy's analysis", person: "Augustin-Louis Cauchy" },
      { year: "1902", event: "Ξ (grand canonical ensemble) formalized in statistical mechanics", person: "J. Willard Gibbs" },
      { year: "1957", event: "ξ used for coherence length in BCS superconductivity theory", person: "Bardeen, Cooper, Schrieffer" },
      { year: "2021", event: "WHO skips 'Xi' in COVID variant naming to avoid confusion with surname", person: "WHO" }
    ],
    contextBridges: [
      { fromField: "Mathematics", toField: "Chemistry", insight: "ξ as a dummy variable (a placeholder) in integration parallels ξ as 'extent of reaction' — both measure how far along a process has progressed from its starting point." },
      { fromField: "Chemistry", toField: "Physics", insight: "ξ as extent of reaction measures how far a chemical process has advanced. In condensed matter, ξ as correlation length measures how far order extends through a material — both are 'how far does this effect reach?'" },
      { fromField: "Statistical Mechanics", toField: "Quantum Physics", insight: "The grand partition function Ξ encodes thermodynamics of open systems — it bridges statistical mechanics and quantum field theory where particle number fluctuates." }
    ],
    relatedSymbols: [
      { char: "ζ", slug: "zeta", relationship: "Visually similar; ξ(s) is related to ζ(s) via the Riemann xi function" },
      { char: "ε", slug: "epsilon", relationship: "Both used as 'generic variables' in mathematical analysis" },
      { char: "μ", slug: "mu", relationship: "Chemical potential μ appears alongside ξ in thermodynamic relations" },
      { char: "ν", slug: "nu", relationship: "Stoichiometric coefficients ν paired with extent ξ in chemistry" }
    ],
    etymology: "From Phoenician 'samekh' (𐤎), meaning 'support' or 'prop' — possibly depicting a pillar or fish skeleton. The complex shape of ξ may have evolved from the need to distinguish it from similar-looking letters.",
    culturalNote: "The WHO famously skipped 'Xi' when naming COVID-19 variants (after Nu) to 'avoid stigma against any cultural, social, national, regional, professional, or ethnic group' — the concern about Xi Jinping's surname being obvious. This made Xi arguably the most politically controversial Greek letter in history.",
    confusionWarning: "ξ is one of the hardest Greek letters to draw. Tip: start at the top with a small horizontal curve, zigzag down through a middle bump, then sweep the tail below the baseline.",
    historicalNote: "The grand canonical ensemble, using Ξ, was developed by Gibbs in his 1902 masterwork 'Elementary Principles in Statistical Mechanics.'",
    funFact: "The WHO skipped two Greek letters in COVID variant naming: 'Nu' (too similar to 'new') and 'Xi' (a common surname). This diplomatic decision introduced millions of people to Greek alphabet politics and made ξ the most googled Greek letter of 2021."
  },
  {
    slug: "omicron",
    upperChar: "Ο",
    lowerChar: "ο",
    cursiveForm: "𝜊",
    nameEn: "Omicron",
    ipa: "ˈɒmɪkrɒn",
    phoneticHint: "OM-ih-kron",
    unicodeHex: "U+03BF",
    latexCode: "o (no special command)",
    htmlEntity: "&omicron;",
    description: "The least used Greek letter in STEM because it is indistinguishable from Latin O and the numeral 0. Big-O notation O(n) uses the Latin letter O, not omicron. Despite its rarity in formulas, omicron plays a crucial role in the history of zero, asymptotic analysis, and gained unprecedented global fame as a COVID-19 variant name in 2021.",
    typicalUses: [
      "Rarely used — identical to Latin O and numeral 0",
      "Big-O notation uses Latin O, not omicron (O(n²))",
      "Little-o notation for asymptotic dominance (o(1))",
      "Order of magnitude (sometimes in older texts)",
      "COVID-19 variant naming (WHO, 2021)",
      "Historical: Greek numeral for 70 (with overline)",
      "Omicron Persei (star naming system — Bayer designation)",
      "Occasionally in formal logic as a variable"
    ],
    domainTags: ["math", "CS"],
    formulaExamples: ["O(n log n) — uses Latin O, not ο", "o(1) — little-o notation", "f(x) = O(g(x)) as x → ∞", "f(x) = o(g(x)) ⟺ lim f/g = 0", "Ο Persei (Bayer star designation)"],
    audioText: "Omicron. Means 'small o' in Greek. Rarely used in STEM because it looks identical to Latin O and zero.",
    latinEquivalents: [
      { char: "o", name: "o (lowercase)", stemUses: ["Little-o notation in analysis (f = o(g))", "Orbitals in chemistry (rarely)", "Order of an element in group theory"] },
      { char: "O", name: "O (uppercase)", stemUses: ["Big-O notation O(n²) for algorithmic complexity", "Oxygen (element)", "Origin of coordinate system", "Orthogonal group O(n)"] }
    ],
    equationBreakdowns: [
      {
        equation: "f(x) = O(g(x)) as x → ∞",
        description: "Big-O notation — f grows no faster than g asymptotically. Technically uses Latin O, but conceptually connected to omicron's legacy.",
        symbols: [
          { symbol: "f(x)", meaning: "The function whose growth we're bounding" },
          { symbol: "O(g(x))", meaning: "Upper bound class: |f(x)| ≤ C|g(x)| for large x" },
          { symbol: "C", meaning: "Some positive constant (doesn't matter which)" },
          { symbol: "x → ∞", meaning: "As the input grows without bound" }
        ]
      },
      {
        equation: "f(x) = o(g(x)) ⟺ lim_{x→∞} f(x)/g(x) = 0",
        description: "Little-o notation — f grows strictly slower than g. Stronger than Big-O.",
        symbols: [
          { symbol: "f(x)", meaning: "The dominated function" },
          { symbol: "o(g(x))", meaning: "Strict upper bound: f is negligible compared to g" },
          { symbol: "lim → 0", meaning: "The ratio vanishes — f is infinitely smaller than g" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Computer Science", meaning: "Big-O complexity (Latin O)", formula: "O(n log n), O(n²), O(2ⁿ)" },
      { field: "Analysis", meaning: "Little-o asymptotic", formula: "f(x) = o(g(x)) ⟹ f/g → 0" },
      { field: "Analysis", meaning: "Big-O asymptotic bound", formula: "f(x) = O(g(x)): |f| ≤ C|g|" },
      { field: "Astronomy", meaning: "Bayer star designation", formula: "ο Persei, ο Ceti (Mira)" },
      { field: "Greek Numerals", meaning: "Numeral 70", formula: "ο' = 70 (with keraia mark)" },
      { field: "Complexity Theory", meaning: "Theta notation (tight bound)", formula: "Θ(n) ⊂ O(n) (Theta uses Θ, not O)" }
    ],
    confusionChart: [
      { char: "O", name: "Latin O", difference: "Literally identical — this is why omicron is avoided in STEM" },
      { char: "0", name: "Zero", difference: "0 may have a diagonal slash (Ø) or dot to distinguish from O/ο" },
      { char: "ω", name: "Omega", difference: "Omicron is the 'small o' (o mikron); omega is the 'big o' (o mega) — different sounds in ancient Greek" },
      { char: "Θ", name: "Theta", difference: "Θ has a horizontal crossbar; O/ο does not" },
      { char: "Φ", name: "Phi", difference: "Φ has a vertical line through it; ο is an empty circle" }
    ],
    timeline: [
      { year: "~800 BCE", event: "Adopted from Phoenician 'ayin' (eye) — a circular pictogram", person: "Greeks" },
      { year: "~400 BCE", event: "Greek numerical system assigns ο = 70", person: "Attic/Ionic Greeks" },
      { year: "1894", event: "Big-O notation introduced using Latin O (not omicron)", person: "Paul Bachmann" },
      { year: "1909", event: "Little-o notation introduced alongside Big-O", person: "Edmund Landau" },
      { year: "1603", event: "Bayer uses ο for star designations (Uranometria)", person: "Johann Bayer" },
      { year: "2021", event: "Omicron becomes globally famous as COVID-19 variant B.1.1.529", person: "WHO" }
    ],
    contextBridges: [
      { fromField: "Linguistics", toField: "Mathematics", insight: "Omicron means 'little o' and omega means 'big o' — this size distinction is echoed in Big-O vs little-o notation in algorithmic analysis, though both use Latin O. The Greek naming convention anticipates the mathematical concept by 2400 years." },
      { fromField: "Astronomy", toField: "Mathematics", insight: "Bayer designations use omicron for the 15th-brightest star in a constellation. Mira (ο Ceti) was the first recognized variable star — its discovery in 1596 launched stellar variability studies." },
      { fromField: "Computer Science", toField: "Mathematics", insight: "Big-O notation O(n²) bounds algorithm runtime, while big-Θ notation Θ(n) gives tight bounds. The notation system evolved from pure mathematical analysis to become the universal language of computational efficiency." }
    ],
    relatedSymbols: [
      { char: "ω", slug: "omega", relationship: "Omicron = 'small o' vs omega = 'big o' in ancient Greek — the long/short vowel distinction" },
      { char: "Θ", slug: "theta", relationship: "Θ(n) tight-bound notation vs O(n) upper-bound notation in CS" },
      { char: "π", slug: "pi", relationship: "Adjacent in the Greek alphabet — π inherited all the mathematical glory omicron missed" }
    ],
    etymology: "From Phoenician 'ayin' (𐤏), meaning 'eye.' The name omicron literally means 'small o' (ο μικρόν) — distinguishing it from omega (ω μέγα, 'big o'). The circular shape preserves the eye pictogram across 3000 years.",
    culturalNote: "Before November 2021, omicron was the most obscure Greek letter — unknown outside linguistics and classics departments. The COVID-19 Omicron variant (B.1.1.529) made it a household word overnight, demonstrating how a pandemic could turn a forgotten letter into global vocabulary. Ironically, the most unused letter in STEM became the most spoken.",
    confusionWarning: "Omicron is virtually never used in STEM notation because it's indistinguishable from Latin O and numeral 0.",
    historicalNote: "Omicron means 'small o' (o-mikron) as opposed to omega which means 'big o' (o-mega). Big-O notation uses Latin O, established by Bachmann in 1894.",
    funFact: "Omicron went from the least recognized Greek letter to one of the most searched words on the internet in 48 hours when the WHO designated the Omicron variant in November 2021. Google Trends showed a 10,000%+ spike. It's also the only Greek letter with no dedicated LaTeX command — you just type 'o'."
  },
  {
    slug: "pi",
    upperChar: "Π",
    lowerChar: "π",
    variants: "π / ϖ",
    cursiveForm: "𝜋",
    nameEn: "Pi",
    ipa: "paɪ",
    phoneticHint: "PIE",
    unicodeHex: "U+03C0",
    latexCode: "\\pi",
    htmlEntity: "&pi;",
    description: "The most famous mathematical constant. π ≈ 3.14159 is the ratio of a circle's circumference to its diameter — irrational, transcendental, and appearing across all of mathematics. Capital Π denotes products. Pi Day is celebrated on March 14.",
    typicalUses: [
      "Circle constant π ≈ 3.14159...",
      "Product notation Π (analogous to Σ for sums)",
      "Osmotic pressure (π = MRT, van 't Hoff equation)",
      "Profit in economics",
      "Pion (π⁺, π⁰, π⁻) in particle physics",
      "Projection operator in linear algebra",
      "Prime-counting function π(x)",
      "Homotopy groups πₙ(X) in topology"
    ],
    domainTags: ["math", "physics", "chemistry", "CS"],
    formulaExamples: ["C = 2πr", "A = πr²", "∏ᵢ₌₁ⁿ aᵢ", "e^(iπ) + 1 = 0", "V = (4/3)πr³", "π(x) ~ x/ln(x)"],
    audioText: "Pi. The famous circle constant, approximately 3.14159. Capital pi denotes a product.",
    latinEquivalents: [
      { char: "p", name: "p (lowercase)", stemUses: ["Momentum (p = mv)", "Pressure", "Probability (p-value)", "Proton"] },
      { char: "P", name: "P (uppercase)", stemUses: ["Pressure", "Power", "Probability P(A)", "Polarization"] }
    ],
    equationBreakdowns: [
      {
        equation: "e^(iπ) + 1 = 0",
        description: "Euler's identity — unites five fundamental constants in a single, elegant relationship.",
        symbols: [
          { symbol: "e", meaning: "Euler's number ≈ 2.71828 (base of natural logarithm)" },
          { symbol: "i", meaning: "Imaginary unit (i² = −1)" },
          { symbol: "π", meaning: "Pi ≈ 3.14159 (ratio of circumference to diameter)" },
          { symbol: "1", meaning: "Multiplicative identity" },
          { symbol: "0", meaning: "Additive identity" }
        ]
      },
      {
        equation: "A = πr²",
        description: "Area of a circle — perhaps the most widely known formula involving π.",
        symbols: [
          { symbol: "A", meaning: "Area of the circle" },
          { symbol: "π", meaning: "Pi ≈ 3.14159…" },
          { symbol: "r", meaning: "Radius of the circle" }
        ]
      },
      {
        equation: "π(x) ~ x / ln(x)",
        description: "The prime number theorem — the number of primes up to x is asymptotically x/ln(x).",
        symbols: [
          { symbol: "π(x)", meaning: "Prime-counting function: number of primes ≤ x" },
          { symbol: "~", meaning: "Asymptotically equivalent to" },
          { symbol: "ln(x)", meaning: "Natural logarithm of x" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Geometry", meaning: "Circle constant", formula: "C = 2πr, A = πr²" },
      { field: "Mathematics", meaning: "Product notation", formula: "∏ᵢ₌₁ⁿ aᵢ = a₁ · a₂ · … · aₙ" },
      { field: "Number Theory", meaning: "Prime-counting function", formula: "π(x) ~ x/ln(x)" },
      { field: "Complex Analysis", meaning: "Euler's identity", formula: "e^(iπ) + 1 = 0" },
      { field: "Chemistry", meaning: "Osmotic pressure", formula: "π = iMRT" },
      { field: "Particle Physics", meaning: "Pion (pi meson)", formula: "m_π± ≈ 139.6 MeV/c²" },
      { field: "Topology", meaning: "Homotopy groups", formula: "πₙ(Sⁿ) = ℤ" },
      { field: "Statistics", meaning: "Appears in normal distribution", formula: "f(x) = (1/σ√(2π))e^(−(x−μ)²/2σ²)" }
    ],
    confusionChart: [
      { char: "π", name: "Lowercase Pi", difference: "Two vertical strokes with a horizontal top bar" },
      { char: "Π", name: "Uppercase Pi", difference: "Looks like a gate/arch — used for products" },
      { char: "n", name: "Latin n", difference: "In some fonts, π can resemble n — π has a flat top" },
      { char: "ϖ", name: "Variant Pi (pomega)", difference: "Rare variant — looks like ω with a bar on top" }
    ],
    timeline: [
      { year: "~1900 BCE", event: "Babylonians approximate π ≈ 3.125 (from 25/8)", person: "Babylonians" },
      { year: "~250 BCE", event: "Archimedes bounds π between 223/71 and 22/7", person: "Archimedes" },
      { year: "1706", event: "Symbol π first used for the circle ratio", person: "William Jones" },
      { year: "1737", event: "π notation popularized and standardized", person: "Leonhard Euler" },
      { year: "1882", event: "π proven transcendental (squaring the circle impossible)", person: "Ferdinand von Lindemann" },
      { year: "1988", event: "Pi Day (March 14) first celebrated at San Francisco Exploratorium", person: "Larry Shaw" },
      { year: "2024", event: "π computed to 105 trillion digits" }
    ],
    contextBridges: [
      { fromField: "Geometry", toField: "Probability", insight: "π appears in the normal distribution formula 1/(σ√(2π)) — the circle constant shows up in the bell curve because the Gaussian integral involves rotating a curve around an axis." },
      { fromField: "Geometry", toField: "Number Theory", insight: "The prime-counting function is written π(x) — coincidentally (or not?) connecting the most geometric constant to the distribution of the most arithmetic objects: prime numbers." },
      { fromField: "Mathematics", toField: "Physics", insight: "π appears in virtually every physics equation — from E = hf = hc/λ (where λ = c/f involves 2π in angular frequency) to Einstein's field equations. It's the universal bridge between linear and circular." }
    ],
    relatedSymbols: [
      { char: "τ", slug: "tau", relationship: "τ = 2π — some argue τ is more natural than π" },
      { char: "e", slug: "epsilon", relationship: "e^(iπ) = −1 — Euler's identity" },
      { char: "Σ", slug: "sigma", relationship: "Π for products, Σ for sums — dual notation" }
    ],
    etymology: "π is the first letter of 'periphery' (περιφέρεια) and 'perimeter' (περίμετρος) in Greek — fitting for a constant defined by circles.",
    culturalNote: "Pi Day (March 14 = 3/14) is an international celebration of mathematics, officially recognized by the US House of Representatives in 2009. It's also Albert Einstein's birthday. Competitive 'pi memorization' records exceed 70,000 digits. The movie 'Pi' (1998) by Darren Aronofsky made the number a pop-culture icon.",
    historicalNote: "π was first used by Welsh mathematician William Jones in 1706, popularized by Euler.",
    funFact: "π has been calculated to over 105 trillion digits, yet for all practical purposes, NASA uses only 15 digits of π. With just 40 digits, you can calculate the circumference of the observable universe to the accuracy of a single hydrogen atom."
  },
  {
    slug: "rho",
    upperChar: "Ρ",
    lowerChar: "ρ",
    variants: "ρ / ϱ",
    cursiveForm: "𝜌",
    nameEn: "Rho",
    ipa: "roʊ",
    phoneticHint: "ROH",
    unicodeHex: "U+03C1",
    latexCode: "\\rho",
    htmlEntity: "&rho;",
    description: "Rho primarily represents density in physics, electrical resistivity, and the Pearson correlation coefficient in statistics. Essential in fluid dynamics (ρ appears in Bernoulli's equation, Navier-Stokes, etc.).",
    typicalUses: [
      "Density (ρ = m/V)",
      "Electrical resistivity (R = ρL/A)",
      "Pearson correlation coefficient",
      "Charge density (∇·E = ρ/ε₀)",
      "Spectral radius of a matrix",
      "Rho meson in particle physics",
      "Autocorrelation function",
      "Radius in cylindrical coordinates"
    ],
    domainTags: ["physics", "stats/ML", "EM", "engineering"],
    formulaExamples: ["ρ = m/V", "R = ρL/A", "∇·E = ρ/ε₀", "−1 ≤ ρ ≤ 1", "P₁ + ½ρv² + ρgh = const"],
    audioText: "Rho. Used for density, electrical resistivity, and correlation coefficient in statistics.",
    latinEquivalents: [
      { char: "r", name: "r (lowercase)", stemUses: ["Radius", "Distance from origin (polar coords)", "Sample correlation coefficient", "Rate"] },
      { char: "R", name: "R (uppercase)", stemUses: ["Resistance (V = IR)", "Gas constant (R ≈ 8.314 J/(mol·K))", "Radius of curvature", "Ricci scalar in GR"] }
    ],
    equationBreakdowns: [
      {
        equation: "∇·E = ρ/ε₀",
        description: "Gauss's law in differential form — electric charge density is the source of electric field divergence.",
        symbols: [
          { symbol: "∇·E", meaning: "Divergence of electric field" },
          { symbol: "ρ", meaning: "Volume charge density (C/m³)" },
          { symbol: "ε₀", meaning: "Permittivity of free space" }
        ]
      },
      {
        equation: "P + ½ρv² + ρgh = constant",
        description: "Bernoulli's equation — conservation of energy in fluid flow.",
        symbols: [
          { symbol: "P", meaning: "Static pressure" },
          { symbol: "ρ", meaning: "Fluid density (kg/m³)" },
          { symbol: "v", meaning: "Flow velocity" },
          { symbol: "g", meaning: "Gravitational acceleration" },
          { symbol: "h", meaning: "Height above reference" }
        ]
      },
      {
        equation: "ρ(X,Y) = Cov(X,Y) / (σₓ · σᵧ)",
        description: "Pearson's correlation coefficient — measures linear association between two variables, normalized to [−1, 1].",
        symbols: [
          { symbol: "ρ", meaning: "Population correlation coefficient" },
          { symbol: "Cov(X,Y)", meaning: "Covariance — joint variability of X and Y" },
          { symbol: "σₓ, σᵧ", meaning: "Standard deviations of X and Y respectively" },
          { symbol: "ρ = 1", meaning: "Perfect positive linear relationship" },
          { symbol: "ρ = −1", meaning: "Perfect negative linear relationship" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Physics", meaning: "Mass density", formula: "ρ = m/V" },
      { field: "Electrical Engineering", meaning: "Resistivity", formula: "R = ρL/A" },
      { field: "Statistics", meaning: "Pearson correlation", formula: "ρ = Cov(X,Y)/(σₓσᵧ)" },
      { field: "Electromagnetism", meaning: "Charge density", formula: "∇·E = ρ/ε₀" },
      { field: "Fluid Dynamics", meaning: "Fluid density", formula: "½ρv² (dynamic pressure)" },
      { field: "Linear Algebra", meaning: "Spectral radius", formula: "ρ(A) = max|λᵢ|" },
      { field: "Cosmology", meaning: "Energy density", formula: "H² = 8πGρ/3" }
    ],
    confusionChart: [
      { char: "p", name: "Latin p", difference: "ρ has a longer descender and rounder bowl than p" },
      { char: "ϱ", name: "Curly rho", difference: "Variant form used to avoid confusion with p in handwriting" },
      { char: "P", name: "Latin P", difference: "Uppercase Ρ and P are identical" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'resh' (head)", person: "Phoenicians" },
      { year: "~250 BCE", event: "Archimedes uses density concepts (precursor to ρ)", person: "Archimedes" },
      { year: "1896", event: "ρ standardized for Pearson correlation", person: "Karl Pearson" },
      { year: "1738", event: "Bernoulli's principle establishes ρ in fluid dynamics", person: "Daniel Bernoulli" }
    ],
    contextBridges: [
      { fromField: "Physics", toField: "Statistics", insight: "ρ as density describes how much 'stuff' is packed per unit volume. ρ as correlation describes how tightly two variables track each other. Both measure 'concentration' of a relationship." },
      { fromField: "Fluid Dynamics", toField: "Electromagnetism", insight: "ρ appears identically in Bernoulli's equation (mass density) and Gauss's law (charge density) — both describe how sources distribute through space." }
    ],
    relatedSymbols: [
      { char: "σ", slug: "sigma", relationship: "ρ = Cov(X,Y)/(σₓσᵧ) — correlation defined via standard deviations" },
      { char: "μ", slug: "mu", relationship: "ν = μ/ρ — density appears in kinematic viscosity" },
      { char: "ε", slug: "epsilon", relationship: "∇·E = ρ/ε₀ — charge density and permittivity in Gauss's law" }
    ],
    etymology: "From Phoenician 'resh' (𐤓), meaning 'head.' The letter shape evolved from a profile of a human head.",
    culturalNote: "Rho is less culturally prominent than many Greek letters, but 'Rho Ophiuchi' is one of the most photographed star-forming regions in the sky, a favorite of astrophotographers.",
    confusionWarning: "Lowercase ρ looks like Latin p in many fonts. The variant ϱ (curly rho) is sometimes used to avoid confusion.",
    funFact: "Water's density ρ = 1000 kg/m³ (at 4°C) was originally the definition of the kilogram: 1 kg = 1 liter of water. This circular definition was only broken in 2019 when the kilogram was redefined using Planck's constant."
  },
  {
    slug: "sigma",
    upperChar: "Σ",
    lowerChar: "σ",
    variants: "σ / ς (final sigma)",
    cursiveForm: "𝜎",
    nameEn: "Sigma",
    ipa: "ˈsɪɡmə",
    phoneticHint: "SIG-muh",
    unicodeHex: "U+03C3",
    latexCode: "\\sigma",
    htmlEntity: "&sigma;",
    description: "One of the most important Greek letters in STEM. Capital Σ is the universal symbol for summation. Lowercase σ denotes standard deviation, stress, conductivity, and the sigmoid function in ML. Perhaps the most overloaded Greek letter across disciplines.",
    typicalUses: [
      "Summation (Σᵢ₌₁ⁿ xᵢ)",
      "Standard deviation σ = √(Var(X))",
      "Normal/tensile stress (σ = F/A)",
      "Stefan-Boltzmann constant (σ ≈ 5.67×10⁻⁸ W/(m²·K⁴))",
      "Cross-section in particle/nuclear physics",
      "Sigmoid function σ(x) = 1/(1+e⁻ˣ) in neural networks",
      "Electrical conductivity (σ = 1/ρ)",
      "Sigma bonds in chemistry",
      "Singular values in SVD",
      "Surface charge density"
    ],
    domainTags: ["math", "stats/ML", "physics", "mechanics", "chemistry"],
    formulaExamples: ["Σᵢ₌₁ⁿ xᵢ", "σ = √(Var(X))", "σ = F/A", "σ(x) = 1/(1+e⁻ˣ)", "P = σεAT⁴"],
    audioText: "Sigma. Capital sigma means summation. Lowercase sigma is standard deviation or stress.",
    latinEquivalents: [
      { char: "s", name: "s (lowercase)", stemUses: ["Displacement / arc length", "Second (unit)", "Entropy (sometimes)", "Laplace variable s"] },
      { char: "S", name: "S (uppercase)", stemUses: ["Entropy (S)", "Action integral", "Surface area", "Spin quantum number", "Siemens (unit)"] }
    ],
    equationBreakdowns: [
      {
        equation: "σ(x) = 1 / (1 + e⁻ˣ)",
        description: "The sigmoid function — squashes any real number into (0,1), fundamental for neural networks.",
        symbols: [
          { symbol: "σ(x)", meaning: "Sigmoid output: probability-like value in (0,1)" },
          { symbol: "e", meaning: "Euler's number ≈ 2.718" },
          { symbol: "x", meaning: "Input (can be any real number)" }
        ]
      },
      {
        equation: "σ = √(1/n Σᵢ₌₁ⁿ (xᵢ − μ)²)",
        description: "Standard deviation — the square root of the average squared deviation from the mean.",
        symbols: [
          { symbol: "σ", meaning: "Population standard deviation" },
          { symbol: "μ", meaning: "Population mean" },
          { symbol: "xᵢ", meaning: "Individual data points" },
          { symbol: "n", meaning: "Number of data points" }
        ]
      },
      {
        equation: "σ = F/A",
        description: "Engineering stress — force per unit cross-sectional area.",
        symbols: [
          { symbol: "σ", meaning: "Normal stress (Pa or N/m²)" },
          { symbol: "F", meaning: "Applied force (N)" },
          { symbol: "A", meaning: "Cross-sectional area (m²)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Mathematics", meaning: "Summation operator", formula: "Σᵢ₌₁ⁿ xᵢ" },
      { field: "Statistics", meaning: "Standard deviation", formula: "σ = √(Var(X))" },
      { field: "Mechanics", meaning: "Normal stress", formula: "σ = F/A" },
      { field: "Machine Learning", meaning: "Sigmoid function", formula: "σ(x) = 1/(1+e⁻ˣ)" },
      { field: "Thermal Physics", meaning: "Stefan-Boltzmann constant", formula: "P = σAT⁴" },
      { field: "Particle Physics", meaning: "Cross-section", formula: "σ (in barns, 1b = 10⁻²⁴ cm²)" },
      { field: "Chemistry", meaning: "Sigma bond", formula: "sp³ → σ bond (head-on overlap)" },
      { field: "Electrical Engineering", meaning: "Conductivity", formula: "J = σE (Ohm's law)" },
      { field: "Linear Algebra", meaning: "Singular values", formula: "A = UΣVᵀ (SVD)" }
    ],
    confusionChart: [
      { char: "Σ", name: "Capital Sigma", difference: "Angular, zigzag shape — summation operator" },
      { char: "σ", name: "Lowercase Sigma", difference: "Rounded, with a rightward tail" },
      { char: "ς", name: "Final Sigma", difference: "Used only at end of Greek words — looks like a sideways 's'" },
      { char: "∑", name: "N-ary summation", difference: "Mathematical variant of Σ — same meaning, different codepoint" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'shin' (tooth)", person: "Phoenicians" },
      { year: "1755", event: "Σ adopted for summation notation", person: "Leonhard Euler" },
      { year: "1894", event: "σ standardized for standard deviation", person: "Karl Pearson" },
      { year: "1986", event: "Six Sigma quality methodology launched", person: "Bill Smith (Motorola)" },
      { year: "2012", event: "σ(x) sigmoid becomes ubiquitous via deep learning", person: "ML community" }
    ],
    contextBridges: [
      { fromField: "Statistics", toField: "Machine Learning", insight: "σ as standard deviation measures data spread; σ(x) as sigmoid squashes outputs to probabilities. The logistic function is actually related: logistic regression models log-odds as a linear function, and σ converts back to probability." },
      { fromField: "Mechanics", toField: "Chemistry", insight: "σ as mechanical stress (force/area) and σ as a sigma bond (electron density between nuclei) both describe 'head-on' interactions — forces applied directly along a line." },
      { fromField: "Mathematics", toField: "Quality Engineering", insight: "Σ for summation + σ for standard deviation = Six Sigma methodology. 6σ means a process has ≤3.4 defects per million — the math directly powers industrial quality." }
    ],
    relatedSymbols: [
      { char: "μ", slug: "mu", relationship: "μ and σ fully define a normal distribution N(μ, σ²)" },
      { char: "ε", slug: "epsilon", relationship: "σ = Eε — stress and strain linked by Young's modulus" },
      { char: "Π", slug: "pi", relationship: "Σ for sums, Π for products — dual operators" }
    ],
    etymology: "From Phoenician 'shin' (𐤔), meaning 'tooth.' The zigzag shape of Σ may represent teeth, which evolved into the smoother Latin S.",
    culturalNote: "Six Sigma — the corporate quality methodology — has made σ recognizable in the business world. 'Sigma male' became a viral internet meme/archetype. In Greek, ς (final sigma) is used at the end of words, making sigma the only Greek letter with three distinct forms (Σ, σ, ς).",
    historicalNote: "Six Sigma methodology uses σ as a statistical measure of quality — 6σ means 3.4 defects per million.",
    funFact: "Sigma is the only Greek letter with three forms: Σ (uppercase), σ (lowercase), and ς (final, used at the end of words). The 'sigma male' meme has nothing to do with statistics, but it inadvertently teaches millions of young people a Greek letter."
  },
  {
    slug: "tau",
    upperChar: "Τ",
    lowerChar: "τ",
    cursiveForm: "𝜏",
    nameEn: "Tau",
    ipa: "taʊ / tɔː",
    phoneticHint: "TOW (rhymes with cow)",
    unicodeHex: "U+03C4",
    latexCode: "\\tau",
    htmlEntity: "&tau;",
    description: "Tau represents torque (τ = r × F), shear stress, time constants in RC circuits, and proper time in general relativity. Some mathematicians advocate using τ = 2π as a more natural circle constant.",
    typicalUses: [
      "Torque (τ = r × F)",
      "Shear stress in mechanics",
      "Time constant in RC/RL circuits (τ = RC)",
      "Proper time in special/general relativity",
      "Tau lepton (heaviest charged lepton)",
      "Kendall's tau (rank correlation)",
      "τ = 2π (the tau manifesto's proposed circle constant)",
      "Optical depth in radiative transfer",
      "Mean lifetime of a particle"
    ],
    domainTags: ["physics", "mechanics", "EM", "stats/ML"],
    formulaExamples: ["τ = r × F", "τ = RC", "V(t) = V₀e^(−t/τ)", "dτ² = dt² − dx²/c²", "τ = 2π ≈ 6.283"],
    audioText: "Tau. Used for torque, shear stress, and the time constant in RC circuits.",
    latinEquivalents: [
      { char: "t", name: "t (lowercase)", stemUses: ["Time", "Student's t-statistic", "Thickness", "Temperature (sometimes)"] },
      { char: "T", name: "T (uppercase)", stemUses: ["Temperature", "Period (T = 2π/ω)", "Tesla (magnetic unit)", "Tension"] }
    ],
    equationBreakdowns: [
      {
        equation: "V(t) = V₀e^(−t/τ)",
        description: "Exponential decay of voltage in an RC circuit — the capacitor discharges with time constant τ = RC.",
        symbols: [
          { symbol: "V(t)", meaning: "Voltage across the capacitor at time t" },
          { symbol: "V₀", meaning: "Initial voltage" },
          { symbol: "τ", meaning: "Time constant (τ = RC, seconds)" },
          { symbol: "e", meaning: "Euler's number" }
        ]
      },
      {
        equation: "τ = r × F = rF sin θ",
        description: "Torque — the rotational equivalent of force. Depends on the distance from the pivot, the force, and the angle.",
        symbols: [
          { symbol: "τ", meaning: "Torque (N·m)" },
          { symbol: "r", meaning: "Distance from pivot to force application point" },
          { symbol: "F", meaning: "Applied force" },
          { symbol: "θ", meaning: "Angle between r and F vectors" }
        ]
      },
      {
        equation: "dτ² = dt² − (dx² + dy² + dz²)/c²",
        description: "Proper time interval in special relativity — the time experienced by a moving clock, always shorter than coordinate time (time dilation).",
        symbols: [
          { symbol: "dτ", meaning: "Proper time interval (invariant, measured by moving clock)" },
          { symbol: "dt", meaning: "Coordinate time interval (measured by stationary observer)" },
          { symbol: "dx, dy, dz", meaning: "Spatial displacements" },
          { symbol: "c", meaning: "Speed of light" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Mechanics", meaning: "Torque", formula: "τ = r × F" },
      { field: "Solid Mechanics", meaning: "Shear stress", formula: "τ = F/A (parallel)" },
      { field: "Circuits", meaning: "Time constant", formula: "τ = RC or τ = L/R" },
      { field: "Relativity", meaning: "Proper time", formula: "dτ² = dt² − dx²/c²" },
      { field: "Particle Physics", meaning: "Tau lepton", formula: "m_τ ≈ 1777 MeV/c²" },
      { field: "Statistics", meaning: "Kendall's rank correlation", formula: "τ = (C − D)/(n(n−1)/2)" },
      { field: "Mathematics", meaning: "Proposed circle constant", formula: "τ = 2π ≈ 6.28318…" },
      { field: "Optics/Atmosphere", meaning: "Optical depth", formula: "I = I₀e^(−τ)" }
    ],
    confusionChart: [
      { char: "T", name: "Latin T", difference: "Uppercase Τ and T are identical" },
      { char: "t", name: "Latin t", difference: "τ has a curved descender; t is straight with a crossbar" },
      { char: "γ", name: "Gamma", difference: "In poor handwriting, τ and γ can look similar" }
    ],
    timeline: [
      { year: "~800 BCE", event: "From Phoenician 'taw' (mark/cross)", person: "Phoenicians" },
      { year: "~1800s", event: "τ adopted for torque in mechanics" },
      { year: "1975", event: "Tau lepton discovered at SLAC", person: "Martin Perl (Nobel 1995)" },
      { year: "2010", event: "The Tau Manifesto argues τ = 2π is more natural", person: "Michael Hartl" }
    ],
    contextBridges: [
      { fromField: "Mechanics", toField: "Circuits", insight: "τ as torque measures how strongly a force rotates an object; τ as time constant measures how quickly a circuit responds. Both describe 'how effectively a system reacts.'" },
      { fromField: "Classical Mechanics", toField: "Relativity", insight: "τ as torque in Newtonian mechanics becomes τ as proper time in Einstein's relativity — from angular force to the fundamental clock of spacetime." }
    ],
    relatedSymbols: [
      { char: "π", slug: "pi", relationship: "τ = 2π — the 'tau vs. pi' debate" },
      { char: "ω", slug: "omega", relationship: "τ = Iα, ω = 2π/T — torque and angular velocity" },
      { char: "θ", slug: "theta", relationship: "τ = rF sin θ — torque depends on angle" }
    ],
    etymology: "From Phoenician 'taw' (𐤕), meaning 'mark' or 'sign.' It was the last letter of the Phoenician alphabet, shaped like a cross or X — the 'mark' one would make as a signature.",
    culturalNote: "The Tau Manifesto (2010) argues that τ = 2π ≈ 6.28 is the more natural circle constant, making formulas cleaner (a full revolution = τ radians, not 2π). 'Tau Day' is celebrated on June 28 (6/28). The debate between π and τ enthusiasts remains one of the most entertaining controversies in recreational mathematics.",
    historicalNote: "The Tau Manifesto (2010) argues τ = 2π ≈ 6.283 is more fundamental than π for circles.",
    funFact: "Martin Perl discovered the tau lepton in 1975 — the third generation of charged leptons. It's 3,477 times heavier than an electron and decays in just 2.9 × 10⁻¹³ seconds. Perl won the Nobel Prize in 1995 for this discovery."
  },
  {
    slug: "upsilon",
    upperChar: "Υ",
    lowerChar: "υ",
    cursiveForm: "𝜐",
    nameEn: "Upsilon",
    ipa: "ˈʌpsɪlɒn",
    phoneticHint: "OOP-sih-lon",
    unicodeHex: "U+03C5",
    latexCode: "\\upsilon",
    htmlEntity: "&upsilon;",
    description: "Mainly known for the upsilon meson (Υ), a bound state of bottom quark and antiquark whose discovery confirmed the existence of the bottom (beauty) quark — the fifth quark. In linguistics, upsilon is the ancestor of Latin U, V, W, Y, and F. Despite its limited STEM use, it occupies a pivotal position in the story of matter and the Standard Model.",
    typicalUses: [
      "Upsilon meson Υ(bb̄) in particle physics",
      "Specific volume in older thermodynamic texts (υ = V/m)",
      "Occasionally for velocity (in fluid dynamics, to avoid v/ν confusion)",
      "Generic function variable when other letters are exhausted",
      "Four-velocity in special relativity (uᵘ, sometimes written υ)",
      "Frequency in some European physics traditions",
      "Astronomical object naming (Υ Andromedae — planetary system)"
    ],
    domainTags: ["physics", "astronomy"],
    formulaExamples: ["Υ(1S): mass ≈ 9.46 GeV/c²", "Υ(bb̄) — bottom-antibottom bound state", "Υ → e⁺e⁻ (leptonic decay)", "υ = V/m (specific volume)", "Υ(4S) → B⁰B̄⁰ (B-factory)"],
    audioText: "Upsilon. Known for the upsilon meson in particle physics. Ancestor of Latin letters U, V, W, and Y.",
    latinEquivalents: [
      { char: "u", name: "u (lowercase)", stemUses: ["Velocity component (x-direction in fluid dynamics)", "Atomic mass unit (u ≈ 1.661×10⁻²⁷ kg)", "Internal energy per unit mass", "Displacement (elasticity)"] },
      { char: "U", name: "U (uppercase)", stemUses: ["Internal energy (thermodynamics)", "Potential energy", "Uranium (element)", "Unitary matrix U(n)", "CKM matrix element"] },
      { char: "V", name: "V (uppercase)", stemUses: ["Volume", "Voltage / electric potential", "Volt (unit)"] },
      { char: "Y", name: "Y (uppercase)", stemUses: ["Young's modulus (Y or E)", "Hypercharge in particle physics", "Yttrium (element)"] }
    ],
    equationBreakdowns: [
      {
        equation: "Υ(1S) → e⁺e⁻ or μ⁺μ⁻",
        description: "The upsilon meson decays into lepton-antilepton pairs via the electromagnetic force — a key signature used to discover and study it.",
        symbols: [
          { symbol: "Υ(1S)", meaning: "Ground state upsilon meson (bb̄ bound state, mass ≈ 9.46 GeV/c²)" },
          { symbol: "e⁺e⁻", meaning: "Electron-positron pair (leptonic decay)" },
          { symbol: "μ⁺μ⁻", meaning: "Muon-antimuon pair (alternative leptonic channel)" }
        ]
      },
      {
        equation: "Υ(4S) → B⁰B̄⁰ — the B-factory reaction",
        description: "The Υ(4S) resonance sits just above the threshold for producing B-meson pairs, making it the ideal 'B-factory' for studying CP violation.",
        symbols: [
          { symbol: "Υ(4S)", meaning: "Fourth excited state of upsilon (mass ≈ 10.58 GeV/c²)" },
          { symbol: "B⁰", meaning: "Neutral B-meson (contains a bottom quark)" },
          { symbol: "B̄⁰", meaning: "Anti-B-meson (contains an anti-bottom quark)" }
        ]
      },
      {
        equation: "E_binding(Υ) = 2m_b − m_Υ ≈ 1.1 GeV",
        description: "The binding energy of the bb̄ system — reveals the strength of the strong force at the scale of heavy quarks.",
        symbols: [
          { symbol: "E_binding", meaning: "Energy holding the quarks together" },
          { symbol: "m_b", meaning: "Bottom quark mass (≈ 4.18 GeV/c²)" },
          { symbol: "m_Υ", meaning: "Upsilon meson mass (≈ 9.46 GeV/c²)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Particle Physics", meaning: "Upsilon meson (bb̄)", formula: "Υ(1S): mass ≈ 9.46 GeV/c²" },
      { field: "Particle Physics", meaning: "B-factory production", formula: "Υ(4S) → B⁰B̄⁰" },
      { field: "Particle Physics", meaning: "Bottom quark confirmation", formula: "Υ = bb̄ bound state (discovered 1977)" },
      { field: "QCD", meaning: "Heavy quarkonium spectroscopy", formula: "Υ(1S), Υ(2S), Υ(3S) — excited states" },
      { field: "Thermodynamics", meaning: "Specific volume (older notation)", formula: "υ = V/m = 1/ρ" },
      { field: "Astronomy", meaning: "Star/system naming", formula: "Υ Andromedae (exoplanetary system)" },
      { field: "Linguistics", meaning: "Ancestor of five Latin letters", formula: "Υ → U, V, W, Y, F" }
    ],
    confusionChart: [
      { char: "ν", name: "Nu", difference: "ν is V-shaped with a sharp point; υ is U-shaped with a rounded bottom" },
      { char: "v", name: "Latin v", difference: "v has a sharp point; υ is rounded — but nearly identical in many fonts" },
      { char: "u", name: "Latin u", difference: "u and υ are virtually identical in most modern typefaces" },
      { char: "Y", name: "Latin Y", difference: "Uppercase Υ and Y are very similar — Y descends from Υ historically" },
      { char: "γ", name: "Gamma", difference: "γ dips below baseline; υ sits on it" }
    ],
    timeline: [
      { year: "~1000 BCE", event: "Derived from Phoenician 'waw' (hook/nail)", person: "Phoenicians" },
      { year: "~700 BCE", event: "Etruscans borrow Υ, eventually producing Latin V, then U, W, Y, F", person: "Etruscans/Romans" },
      { year: "1977", event: "Υ meson discovered at Fermilab, confirming the bottom quark", person: "Leon Lederman et al." },
      { year: "1977", event: "False alarm: 'Oops-Leon' bump at 6 GeV retracted weeks before real discovery", person: "Leon Lederman" },
      { year: "1999", event: "Υ(4S) used at B-factories (BaBar, Belle) to study CP violation", person: "SLAC & KEK" },
      { year: "2001", event: "CP violation in B-meson system confirmed using Υ(4S) decays", person: "BaBar & Belle (Nobel 2008)" }
    ],
    contextBridges: [
      { fromField: "Particle Physics", toField: "Cosmology", insight: "The upsilon meson's existence confirmed the third generation of quarks — essential for CP violation, which explains the matter-antimatter asymmetry and ultimately why the universe has any matter at all." },
      { fromField: "Particle Physics", toField: "QCD", insight: "Υ spectroscopy (Υ(1S), Υ(2S), Υ(3S)...) provides precision tests of QCD — the spacing of these excited states maps the strong force potential between heavy quarks, analogous to hydrogen's spectral lines for electromagnetism." },
      { fromField: "Linguistics", toField: "Typography", insight: "Upsilon is the most genealogically productive Greek letter: it spawned Latin U, V, W, Y, and (via Etruscan digamma) F. Five of the 26 English letters trace back to this single Greek ancestor." }
    ],
    relatedSymbols: [
      { char: "ν", slug: "nu", relationship: "Visually very similar — the most commonly confused Greek letter pair" },
      { char: "μ", slug: "mu", relationship: "Upsilon decays into muon pairs (Υ → μ⁺μ⁻)" },
      { char: "β", slug: "beta", relationship: "Bottom quark was predicted by extending the α/β/γ pattern to a third generation" },
      { char: "ψ", slug: "psi", relationship: "J/ψ meson (cc̄) is the charm analog of Υ (bb̄) — both are heavy quarkonium" }
    ],
    etymology: "From Phoenician 'waw' (𐤅), meaning 'hook' or 'nail.' The name 'upsilon' means 'simple u' (ύ ψιλόν) — distinguishing it from diphthongs that sounded similar. It's the most genealogically productive Greek letter, spawning five Latin letters: U, V, W, Y, and (indirectly) F.",
    culturalNote: "Leon Lederman initially nicknamed the upsilon meson 'Oops-Leon' (a pun on his name and 'upsilon') after a false discovery claim at 6 GeV was retracted — before the real particle was confirmed at 9.46 GeV weeks later. The name became a cautionary tale about premature announcements in physics. Lederman later won the Nobel Prize (1988) for the muon neutrino, not the upsilon.",
    confusionWarning: "υ (upsilon) is easily confused with ν (nu), v (Latin v), and u (Latin u). In handwriting, make υ distinctly rounded at the bottom. The mnemonic: 'upsilon is U-shaped.'",
    historicalNote: "The Υ meson discovery at Fermilab in 1977 by Lederman's team confirmed the existence of the bottom (beauty) quark — the fifth of six quarks in the Standard Model.",
    funFact: "Upsilon is the ancestor of FIVE modern Latin letters: U (from V, which came from Υ), V (the original Latin form of Υ), W ('double U'), Y (borrowed directly from Υ by the Romans), and F (via the Etruscan adaptation of digamma, itself related to waw/Υ). No other Greek letter has been so prolific in spawning descendants."
  },
  {
    slug: "phi",
    upperChar: "Φ",
    lowerChar: "φ",
    variants: "φ / ϕ",
    cursiveForm: "𝜑",
    nameEn: "Phi",
    ipa: "faɪ",
    phoneticHint: "FYE",
    unicodeHex: "U+03C6",
    latexCode: "\\phi / \\varphi",
    htmlEntity: "&phi;",
    description: "Phi is deeply embedded in physics and math. Φ represents electric/magnetic flux. Lowercase φ is the azimuthal angle, the golden ratio (≈1.618), Euler's totient function, work function in photoelectric effect, and phase angles in oscillations.",
    typicalUses: [
      "Electric / magnetic flux (Φ = ∫B·dA)",
      "Azimuthal angle in spherical coordinates",
      "Golden ratio φ = (1+√5)/2 ≈ 1.618",
      "Euler's totient function φ(n)",
      "Work function in photoelectric effect (Eₖ = hν − φ)",
      "Phase angle in oscillations & AC circuits",
      "Scalar potential in electrostatics",
      "Quantum mechanical state |φ⟩",
      "Geopotential in geophysics"
    ],
    domainTags: ["physics", "math", "EM", "engineering"],
    formulaExamples: ["Φ = ∫B·dA", "φ = (1+√5)/2", "Eₖ = hν − φ", "V = −dΦ/dt", "φⁿ = φⁿ⁻¹ + φⁿ⁻²"],
    audioText: "Phi. Used for electric flux, the azimuthal angle, and the golden ratio.",
    latinEquivalents: [
      { char: "f", name: "f (lowercase)", stemUses: ["Frequency (f = 1/T)", "Function notation f(x)", "Focal length in optics", "Friction coefficient (sometimes)"] },
      { char: "F", name: "F (uppercase)", stemUses: ["Force (F = ma)", "Farad (unit of capacitance)", "Helmholtz free energy", "Faraday's constant (F ≈ 96485 C/mol)"] }
    ],
    equationBreakdowns: [
      {
        equation: "Eₖ = hν − φ",
        description: "Einstein's photoelectric equation — a photon ejects an electron if its energy exceeds the work function φ.",
        symbols: [
          { symbol: "Eₖ", meaning: "Maximum kinetic energy of ejected electron" },
          { symbol: "h", meaning: "Planck's constant" },
          { symbol: "ν", meaning: "Frequency of incident photon" },
          { symbol: "φ", meaning: "Work function — minimum energy to free an electron" }
        ]
      },
      {
        equation: "φ = (1 + √5)/2 ≈ 1.6180339887…",
        description: "The golden ratio — an irrational number with unique self-similar properties.",
        symbols: [
          { symbol: "φ", meaning: "Golden ratio (also written τ by some authors)" },
          { symbol: "√5", meaning: "Square root of 5 ≈ 2.236" }
        ]
      },
      {
        equation: "EMF = −dΦ/dt",
        description: "Faraday's law of electromagnetic induction — a changing magnetic flux through a loop induces an electromotive force.",
        symbols: [
          { symbol: "EMF", meaning: "Electromotive force (voltage induced in the loop)" },
          { symbol: "Φ", meaning: "Magnetic flux = ∫B·dA (Weber, Wb)" },
          { symbol: "dΦ/dt", meaning: "Rate of change of flux through the loop" },
          { symbol: "−", meaning: "Lenz's law: induced EMF opposes the change (conservation of energy)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Electromagnetism", meaning: "Magnetic/electric flux", formula: "Φ = ∫B·dA" },
      { field: "Spherical Coordinates", meaning: "Azimuthal angle", formula: "x = r sin θ cos φ" },
      { field: "Mathematics", meaning: "Golden ratio", formula: "φ = (1+√5)/2 ≈ 1.618" },
      { field: "Number Theory", meaning: "Euler's totient", formula: "φ(n) = n∏(1 − 1/p)" },
      { field: "Photoelectric Effect", meaning: "Work function", formula: "Eₖ = hν − φ" },
      { field: "AC Circuits", meaning: "Phase angle", formula: "V(t) = V₀ sin(ωt + φ)" },
      { field: "Electrostatics", meaning: "Electric potential", formula: "E = −∇φ" },
      { field: "Quantum Mechanics", meaning: "State vector", formula: "⟨φ|ψ⟩ (inner product)" }
    ],
    confusionChart: [
      { char: "φ", name: "Phi (loopy)", difference: "Has a vertical stroke through a loop — the 'standard' form" },
      { char: "ϕ", name: "Phi (stroked circle)", difference: "A circle with a vertical line — sometimes used for different quantities" },
      { char: "Φ", name: "Uppercase Phi", difference: "Circle with vertical line — used for flux" },
      { char: "∅", name: "Empty set", difference: "∅ has a diagonal stroke; Φ has a vertical stroke" }
    ],
    timeline: [
      { year: "~300 BCE", event: "Golden ratio studied by Euclid ('extreme and mean ratio')", person: "Euclid" },
      { year: "1509", event: "Golden ratio called 'divine proportion'", person: "Luca Pacioli" },
      { year: "1831", event: "Faraday discovers electromagnetic induction (leading to Φ for flux)", person: "Michael Faraday" },
      { year: "1905", event: "φ used as work function in photoelectric effect paper", person: "Albert Einstein (Nobel 1921)" },
      { year: "1760", event: "Euler introduces the totient function φ(n)", person: "Leonhard Euler" },
      { year: "1984", event: "Quasicrystals discovered — φ governs their aperiodic structure", person: "Dan Shechtman (Nobel 2011)" }
    ],
    contextBridges: [
      { fromField: "Mathematics", toField: "Biology", insight: "The golden ratio φ appears in phyllotaxis (leaf arrangement), sunflower spirals (Fibonacci numbers → φ), and nautilus shells — nature 'discovers' this ratio through evolutionary optimization." },
      { fromField: "Electromagnetism", toField: "AC Engineering", insight: "Φ as magnetic flux through a coil → Faraday's law → φ as phase angle in AC circuits. The flux that generates EMF directly determines the phase relationship in alternating current." },
      { fromField: "Number Theory", toField: "Cryptography", insight: "Euler's totient φ(n) counts integers coprime to n — it's the mathematical foundation of RSA encryption. When you use HTTPS, φ(n) is protecting your data." }
    ],
    relatedSymbols: [
      { char: "θ", slug: "theta", relationship: "Paired in spherical coordinates (θ polar, φ azimuthal)" },
      { char: "ψ", slug: "psi", relationship: "⟨φ|ψ⟩ — inner product in quantum mechanics" },
      { char: "ν", slug: "nu", relationship: "Eₖ = hν − φ — frequency and work function in photoelectric effect" },
      { char: "π", slug: "pi", relationship: "φ and π are both famous irrational constants — but unlike π, φ is algebraic, not transcendental" }
    ],
    etymology: "The origin of phi is debated. It may come from Phoenician or be a Greek innovation. The name 'phi' (φι) has no clear Semitic root, suggesting it may have been created by the Greeks themselves.",
    culturalNote: "The golden ratio φ is surrounded by myths: it's NOT in the Parthenon's proportions (debunked), NOT in Da Vinci's Vitruvian Man (he used different ratios), and NOT in the Great Pyramid (coincidence). However, it genuinely appears in Fibonacci spirals, quasicrystals (2011 Nobel), and phyllotaxis.",
    historicalNote: "The golden ratio φ has fascinated mathematicians since antiquity. It appears in the Fibonacci sequence: F(n+1)/F(n) → φ.",
    funFact: "The golden ratio satisfies the unique property φ² = φ + 1, which means φ is the only number whose square is exactly one more than itself. This self-referential quality extends to its continued fraction: φ = 1 + 1/(1 + 1/(1 + 1/…)) — the simplest possible infinite continued fraction."
  },
  {
    slug: "chi",
    upperChar: "Χ",
    lowerChar: "χ",
    cursiveForm: "𝜒",
    nameEn: "Chi",
    ipa: "kaɪ",
    phoneticHint: "KYE (like 'sky' without the s)",
    unicodeHex: "U+03C7",
    latexCode: "\\chi",
    htmlEntity: "&chi;",
    description: "Most commonly encountered in the chi-squared (χ²) statistical test. In physics, χ denotes electric or magnetic susceptibility. The Euler characteristic χ is a topological invariant. Chi is consistently mispronounced as 'chee' instead of 'kye.'",
    typicalUses: [
      "Chi-squared test (χ² = Σ(O−E)²/E)",
      "Electric susceptibility (P = ε₀χE)",
      "Magnetic susceptibility",
      "Euler characteristic in topology",
      "Electronegativity (Pauling scale, sometimes)",
      "Rabi frequency in quantum optics",
      "Edge connectivity in graph theory"
    ],
    domainTags: ["stats/ML", "physics", "math", "EM"],
    formulaExamples: ["χ² = Σ(O−E)²/E", "P = ε₀χE", "χ = V − E + F", "χ² distribution with ν d.f."],
    audioText: "Chi. Pronounced KYE, not CHEE. Most commonly seen in the chi-squared statistical test.",
    latinEquivalents: [
      { char: "x", name: "x (lowercase)", stemUses: ["Position / displacement", "Unknown variable", "Mole fraction"] },
      { char: "X", name: "X (uppercase)", stemUses: ["Random variable", "Reactance", "Chi (Χ) resembles Latin X"] }
    ],
    equationBreakdowns: [
      {
        equation: "χ² = Σᵢ (Oᵢ − Eᵢ)² / Eᵢ",
        description: "The chi-squared test statistic — measures discrepancy between observed and expected frequencies.",
        symbols: [
          { symbol: "χ²", meaning: "Chi-squared statistic" },
          { symbol: "Oᵢ", meaning: "Observed frequency in category i" },
          { symbol: "Eᵢ", meaning: "Expected frequency under null hypothesis" },
          { symbol: "Σ", meaning: "Sum over all categories" }
        ]
      },
      {
        equation: "χ(S) = V − E + F",
        description: "Euler's formula for polyhedra — the Euler characteristic of a surface.",
        symbols: [
          { symbol: "χ(S)", meaning: "Euler characteristic of surface S" },
          { symbol: "V", meaning: "Number of vertices" },
          { symbol: "E", meaning: "Number of edges" },
          { symbol: "F", meaning: "Number of faces" }
        ]
      },
      {
        equation: "P = ε₀χₑE → D = ε₀(1 + χₑ)E = ε₀εᵣE",
        description: "Electric susceptibility — χₑ measures how easily a dielectric material polarizes in an electric field, directly determining the relative permittivity εᵣ.",
        symbols: [
          { symbol: "P", meaning: "Polarization density (electric dipole moment per unit volume)" },
          { symbol: "χₑ", meaning: "Electric susceptibility (dimensionless)" },
          { symbol: "ε₀", meaning: "Permittivity of free space" },
          { symbol: "εᵣ", meaning: "Relative permittivity = 1 + χₑ" },
          { symbol: "D", meaning: "Electric displacement field" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Statistics", meaning: "Chi-squared test", formula: "χ² = Σ(O−E)²/E" },
      { field: "Electromagnetism", meaning: "Electric susceptibility", formula: "P = ε₀χE" },
      { field: "Magnetism", meaning: "Magnetic susceptibility", formula: "M = χH" },
      { field: "Topology", meaning: "Euler characteristic", formula: "χ = V − E + F = 2 (sphere)" },
      { field: "Quantum Optics", meaning: "Rabi frequency", formula: "Ω_R = dE₀/ℏ" },
      { field: "Nonlinear Optics", meaning: "Nonlinear susceptibility", formula: "P = ε₀(χ⁽¹⁾E + χ⁽²⁾E² + …)" }
    ],
    confusionChart: [
      { char: "X", name: "Latin X", difference: "Uppercase Χ and X are identical" },
      { char: "x", name: "Latin x", difference: "χ often has curved strokes; x is angular" },
      { char: "×", name: "Multiplication sign", difference: "× is a pure cross; χ has serifs/curves in many fonts" }
    ],
    timeline: [
      { year: "~800 BCE", event: "Adopted into Greek alphabet", person: "Greeks" },
      { year: "1752", event: "Euler's formula V − E + F = 2 published", person: "Leonhard Euler" },
      { year: "1837", event: "Magnetic susceptibility concept formalized", person: "Siméon Denis Poisson" },
      { year: "1900", event: "Chi-squared test introduced as first formal goodness-of-fit test", person: "Karl Pearson" },
      { year: "1922", event: "Chi-squared distribution tables published for practical use", person: "R. A. Fisher" },
      { year: "1960s", event: "χ used for nonlinear optical susceptibility (second harmonic generation)", person: "Bloembergen et al. (Nobel 1981)" }
    ],
    contextBridges: [
      { fromField: "Statistics", toField: "Physics", insight: "χ² measures the 'mismatch' between data and theory. Magnetic susceptibility χ measures a material's 'response' to a field. Both quantify how strongly something deviates from a reference state." },
      { fromField: "Topology", toField: "Physics", insight: "The Euler characteristic χ classifies surfaces by 'topology' (sphere = 2, torus = 0). In physics, topological invariants like χ govern quantum Hall states and topological insulators." },
      { fromField: "Linear Optics", toField: "Nonlinear Optics", insight: "χ⁽¹⁾ gives refractive index (linear response), while χ⁽²⁾ and χ⁽³⁾ enable frequency doubling and self-focusing — extending 'response to stimulus' from proportional to nonlinear." }
    ],
    relatedSymbols: [
      { char: "ν", slug: "nu", relationship: "χ² distribution has ν degrees of freedom" },
      { char: "ε", slug: "epsilon", relationship: "P = ε₀χE — susceptibility and permittivity; εᵣ = 1 + χ" },
      { char: "Γ", slug: "gamma", relationship: "χ² distribution is a special case of the Gamma distribution" },
      { char: "σ", slug: "sigma", relationship: "Both used in hypothesis testing — σ for normal, χ² for categorical data" }
    ],
    etymology: "Chi may derive from a Phoenician letter or be a Greek innovation. It represented the /kh/ sound (aspirated k), which is why it's pronounced 'kye,' not 'chee.'",
    culturalNote: "Chi-Rho (☧) — the monogram of Christ using the first two letters of ΧΡΙΣΤΟΣ (Christos) — is one of the most ancient Christian symbols. Emperor Constantine placed it on his soldiers' shields before the Battle of the Milvian Bridge (312 CE).",
    confusionWarning: "Uppercase Χ looks like Latin X. Pronounced 'KYE', not 'CHEE' — a common mispronunciation.",
    funFact: "Pearson's chi-squared test (1900) was one of the first formal hypothesis tests in statistics. It's still used billions of times annually in A/B testing across tech companies — every time you see a 'statistically significant' result, chi-squared may be behind it."
  },
  {
    slug: "psi",
    upperChar: "Ψ",
    lowerChar: "ψ",
    cursiveForm: "𝜓",
    nameEn: "Psi",
    ipa: "saɪ",
    phoneticHint: "SIGH",
    unicodeHex: "U+03C8",
    latexCode: "\\psi",
    htmlEntity: "&psi;",
    description: "The wavefunction in quantum mechanics — ψ encodes everything knowable about a quantum system. |ψ|² gives probability density. Also used for stream functions in fluid dynamics and the digamma function in mathematics.",
    typicalUses: [
      "Wavefunction in quantum mechanics (Ĥψ = Eψ)",
      "Probability amplitude (|ψ|² = probability density)",
      "Stream function in fluid dynamics",
      "Digamma function ψ(x) = Γ'(x)/Γ(x)",
      "Angles (secondary, when θ and φ are taken)",
      "Water potential in plant biology",
      "Superpotential in supersymmetry",
      "J/ψ meson in particle physics"
    ],
    domainTags: ["physics", "math", "engineering"],
    formulaExamples: ["Ĥψ = Eψ", "|ψ(x)|² dx = probability", "∇²ψ + (2m/ℏ²)(E−V)ψ = 0", "iℏ ∂ψ/∂t = Ĥψ"],
    audioText: "Psi. The wavefunction in quantum mechanics. H-hat psi equals E psi.",
    latinEquivalents: [
      { char: "w", name: "w (lowercase)", stemUses: ["Angular velocity component", "Displacement (sometimes)", "Weight density"] },
      { char: "W", name: "W (uppercase)", stemUses: ["Work (W = F·d)", "Watt (unit of power)", "Lambert W function"] }
    ],
    equationBreakdowns: [
      {
        equation: "iℏ ∂ψ/∂t = Ĥψ",
        description: "The time-dependent Schrödinger equation — the fundamental equation governing quantum mechanics.",
        symbols: [
          { symbol: "i", meaning: "Imaginary unit" },
          { symbol: "ℏ", meaning: "Reduced Planck constant (h/2π)" },
          { symbol: "∂ψ/∂t", meaning: "Time derivative of the wavefunction" },
          { symbol: "Ĥ", meaning: "Hamiltonian operator (total energy operator)" },
          { symbol: "ψ", meaning: "Wavefunction — encodes the quantum state" }
        ]
      },
      {
        equation: "∫_{−∞}^{∞} |ψ(x)|² dx = 1",
        description: "Normalization condition — the total probability of finding the particle somewhere must be 1.",
        symbols: [
          { symbol: "|ψ(x)|²", meaning: "Probability density at position x" },
          { symbol: "∫", meaning: "Integral over all space" },
          { symbol: "1", meaning: "Certainty — particle exists somewhere" }
        ]
      },
      {
        equation: "u = ∂ψ/∂y, v = −∂ψ/∂x",
        description: "The stream function in 2D incompressible flow — velocity components are derived from ψ, automatically satisfying continuity (∇·v = 0).",
        symbols: [
          { symbol: "ψ", meaning: "Stream function (lines of constant ψ are streamlines)" },
          { symbol: "u", meaning: "Horizontal velocity component" },
          { symbol: "v", meaning: "Vertical velocity component" },
          { symbol: "∂/∂x, ∂/∂y", meaning: "Partial derivatives with respect to spatial coordinates" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Quantum Mechanics", meaning: "Wavefunction", formula: "iℏ ∂ψ/∂t = Ĥψ" },
      { field: "Quantum Mechanics", meaning: "Probability density", formula: "P(x) = |ψ(x)|²" },
      { field: "Fluid Dynamics", meaning: "Stream function", formula: "u = ∂ψ/∂y, v = −∂ψ/∂x" },
      { field: "Mathematics", meaning: "Digamma function", formula: "ψ(x) = Γ'(x)/Γ(x)" },
      { field: "Plant Biology", meaning: "Water potential", formula: "ψ = ψ_s + ψ_p" },
      { field: "Particle Physics", meaning: "J/ψ meson", formula: "J/ψ: mass ≈ 3097 MeV/c²" },
      { field: "Supersymmetry", meaning: "Superpotential", formula: "W(Φ) = mΦ² + λΦ³" }
    ],
    confusionChart: [
      { char: "ψ", name: "Psi", difference: "Trident shape — three prongs, unique among letters" },
      { char: "Ψ", name: "Uppercase Psi", difference: "Same trident, larger — distinct from any Latin letter" },
      { char: "φ", name: "Phi", difference: "φ has a circle with one vertical line; ψ has a U with one vertical line" },
      { char: "Ψ", name: "Trident/Poseidon", difference: "The shape inspired its association with the sea god's weapon" }
    ],
    timeline: [
      { year: "~800 BCE", event: "Adopted into Greek alphabet (possibly a Greek innovation — no clear Phoenician ancestor)" },
      { year: "~500 BCE", event: "ψυχή (psyche) becomes central to Greek philosophy (soul/mind)", person: "Pythagoras, Plato" },
      { year: "1926", event: "ψ chosen for the wavefunction in quantum mechanics", person: "Erwin Schrödinger" },
      { year: "1935", event: "EPR paradox questions the reality of ψ", person: "Einstein, Podolsky, Rosen" },
      { year: "1957", event: "Many-worlds interpretation: ψ never collapses", person: "Hugh Everett III" },
      { year: "1974", event: "J/ψ meson discovered (November Revolution of physics)", person: "Richter & Ting (Nobel 1976)" }
    ],
    contextBridges: [
      { fromField: "Quantum Mechanics", toField: "Fluid Dynamics", insight: "ψ as wavefunction describes probability flow in QM; ψ as stream function describes fluid flow in hydrodynamics. Both encode 'how something flows' through space." },
      { fromField: "Physics", toField: "Philosophy", insight: "The meaning of ψ sparked the deepest philosophical debate in physics: is the wavefunction 'real' (ontic) or just a tool for prediction (epistemic)? This question remains unresolved." },
      { fromField: "Quantum Mechanics", toField: "Chemistry", insight: "ψ for atomic orbitals determines molecular bonding, reactivity, and spectroscopy — quantum mechanics IS chemistry at the fundamental level, and ψ is the bridge." }
    ],
    relatedSymbols: [
      { char: "φ", slug: "phi", relationship: "⟨φ|ψ⟩ — quantum mechanical inner product (transition amplitude)" },
      { char: "Ĥ", slug: "eta", relationship: "Ĥψ = Eψ — Hamiltonian acts on wavefunction" },
      { char: "Γ", slug: "gamma", relationship: "ψ(x) = Γ'(x)/Γ(x) — digamma from Gamma function" },
      { char: "χ", slug: "chi", relationship: "Both are late Greek letters with no clear Phoenician ancestors" }
    ],
    etymology: "The origin of psi is unclear — it may be a Greek invention rather than borrowed from Phoenician. The trident shape may have influenced its association with Poseidon.",
    culturalNote: "Ψ is the universal symbol for psychology (from ψυχή, 'psyche' = soul/mind). The American Psychological Association uses Ψ in its logo. In popular culture, the trident shape of Ψ appears in Poseidon's weapon, Aquaman's costume, and various fantasy settings.",
    historicalNote: "Schrödinger chose ψ (psi) for the wavefunction in his landmark 1926 paper, and it has been standard ever since.",
    funFact: "The 'November Revolution' of particle physics occurred in November 1974 when two teams simultaneously discovered the J/ψ meson — Burton Richter called it 'ψ' and Samuel Ting called it 'J'. The compromise name 'J/ψ' is the only particle with a slash in its name."
  },
  {
    slug: "omega",
    upperChar: "Ω",
    lowerChar: "ω",
    cursiveForm: "𝜔",
    nameEn: "Omega",
    ipa: "oʊˈmeɪɡə",
    phoneticHint: "oh-MAY-guh",
    unicodeHex: "U+03C9",
    latexCode: "\\omega",
    htmlEntity: "&omega;",
    description: "The final letter of the Greek alphabet. Lowercase ω is angular velocity/frequency (ω = 2πf). Uppercase Ω is the unit of electrical resistance (Ohm), solid angle, and sample space in probability. Symbolically represents 'the end' — the ultimate.",
    typicalUses: [
      "Angular velocity (ω = dθ/dt)",
      "Angular frequency (ω = 2πf)",
      "Ohm (Ω) — SI unit of resistance",
      "Solid angle (steradians)",
      "Sample space in probability theory",
      "Big-Omega Ω(n) in CS (lower bound)",
      "Density parameter Ω in cosmology",
      "Vorticity in fluid dynamics",
      "First infinite ordinal ω",
      "Natural frequency of oscillation"
    ],
    domainTags: ["physics", "math", "EM", "CS", "engineering"],
    formulaExamples: ["ω = 2πf", "V = IR (R in Ω)", "Ω = A/r²", "Ω_total = 1 (flat universe)", "x(t) = A cos(ωt + φ)"],
    audioText: "Omega. Used for angular velocity, the Ohm unit of resistance, and sample space in probability.",
    latinEquivalents: [
      { char: "w", name: "w (lowercase)", stemUses: ["Angular velocity component", "Width", "Work per unit (sometimes)"] },
      { char: "W", name: "W (uppercase)", stemUses: ["Work", "Watt", "Number of microstates (S = k_B ln W)"] }
    ],
    equationBreakdowns: [
      {
        equation: "V = IR, R measured in Ω",
        description: "Ohm's law — voltage equals current times resistance. The unit Ohm (Ω) honors Georg Simon Ohm.",
        symbols: [
          { symbol: "V", meaning: "Voltage / electric potential difference (Volts)" },
          { symbol: "I", meaning: "Electric current (Amperes)" },
          { symbol: "R", meaning: "Resistance (Ohms, Ω)" },
          { symbol: "Ω", meaning: "Ohm — unit: 1 Ω = 1 V/A" }
        ]
      },
      {
        equation: "ω = 2πf = 2π/T",
        description: "Angular frequency — converts between cycles per second (f) and radians per second (ω).",
        symbols: [
          { symbol: "ω", meaning: "Angular frequency (rad/s)" },
          { symbol: "f", meaning: "Frequency (Hz = cycles/s)" },
          { symbol: "T", meaning: "Period (seconds per cycle)" },
          { symbol: "2π", meaning: "Full rotation in radians" }
        ]
      },
      {
        equation: "Ω_total = Ω_m + Ω_r + Ω_Λ = 1",
        description: "The cosmological density parameter — the universe is spatially flat when Ω = 1.",
        symbols: [
          { symbol: "Ω_total", meaning: "Total density parameter" },
          { symbol: "Ω_m", meaning: "Matter density (≈ 0.31)" },
          { symbol: "Ω_r", meaning: "Radiation density (≈ 10⁻⁴)" },
          { symbol: "Ω_Λ", meaning: "Dark energy density (≈ 0.69)" }
        ]
      }
    ],
    stemUsageTable: [
      { field: "Mechanics", meaning: "Angular velocity", formula: "ω = dθ/dt" },
      { field: "Wave Physics", meaning: "Angular frequency", formula: "ω = 2πf" },
      { field: "Electrical Engineering", meaning: "Ohm (resistance unit)", formula: "V = IR (Ω)" },
      { field: "Probability", meaning: "Sample space", formula: "P: Ω → [0,1]" },
      { field: "Computer Science", meaning: "Big-Omega (lower bound)", formula: "f(n) = Ω(g(n))" },
      { field: "Cosmology", meaning: "Density parameter", formula: "Ω = ρ/ρ_crit" },
      { field: "Fluid Dynamics", meaning: "Vorticity", formula: "ω = ∇ × v" },
      { field: "Set Theory", meaning: "First infinite ordinal", formula: "ω = {0, 1, 2, …}" },
      { field: "Oscillations", meaning: "Natural frequency", formula: "ω₀ = √(k/m)" }
    ],
    confusionChart: [
      { char: "ω", name: "Lowercase Omega", difference: "Looks like a rounded 'w' — unique shape" },
      { char: "Ω", name: "Uppercase Omega", difference: "Looks like a horseshoe — used for Ohm and solid angle" },
      { char: "w", name: "Latin w", difference: "w has pointed V-shapes; ω is smoother and rounder" },
      { char: "Ω", name: "Ohm symbol (Ω)", difference: "Separate Unicode codepoint (U+2126) from Greek Omega (U+03A9), but visually identical" }
    ],
    timeline: [
      { year: "~800 BCE", event: "Created by Greeks (no direct Phoenician ancestor)", person: "Greeks" },
      { year: "1827", event: "Ohm's law published; Ω later named for him", person: "Georg Simon Ohm" },
      { year: "1881", event: "Ohm (Ω) adopted as SI unit of resistance", person: "International Electrical Congress" },
      { year: "1917", event: "Ω used for density parameter in cosmology", person: "Einstein / Friedmann" },
      { year: "1976", event: "Ω used in Big-Omega complexity notation", person: "Donald Knuth" }
    ],
    contextBridges: [
      { fromField: "Mechanics", toField: "Wave Physics", insight: "ω = dθ/dt describes rotation speed; ω = 2πf describes oscillation speed. Angular velocity and angular frequency are the same concept applied to rotation vs. vibration." },
      { fromField: "Electrical Engineering", toField: "Cosmology", insight: "Ω as resistance (how much a circuit resists current) and Ω as density parameter (how close the universe is to critical density). The same letter, separated by ~10²⁶ orders of magnitude in scale." },
      { fromField: "Set Theory", toField: "Computer Science", insight: "ω as the first infinite ordinal (counting 0, 1, 2, …) is foundational to Big-Omega notation Ω(n) in algorithm analysis — both deal with 'what happens as things grow without bound.'" }
    ],
    relatedSymbols: [
      { char: "α", slug: "alpha", relationship: "'Alpha and Omega' — beginning and end of the Greek alphabet" },
      { char: "θ", slug: "theta", relationship: "ω = dθ/dt — angular velocity from angle" },
      { char: "τ", slug: "tau", relationship: "ω = 2π/T — angular frequency from period" },
      { char: "π", slug: "pi", relationship: "ω = 2πf — pi connects frequency to angular frequency" }
    ],
    etymology: "Omega literally means 'big O' (ω μέγα) — the long 'o' vowel, as opposed to omicron (ο μικρόν, 'little o'). It was the last addition to the Greek alphabet, created to distinguish the long and short 'o' sounds.",
    culturalNote: "'I am the Alpha and the Omega, the beginning and the end' (Revelation 22:13). Omega watches, Omega-3 fatty acids, 'the Omega point' (Teilhard de Chardin's theological concept of ultimate consciousness), and the Omega constant in mathematics all invoke the letter's finality symbolism. In pop culture, omega represents the ultimate, the final boss, the end of all things.",
    historicalNote: "Omega means 'great O' (o-mega) — the long o sound, complementing omicron ('small o'). It symbolizes finality.",
    funFact: "There are two Unicode characters that look like Ω: Greek Capital Letter Omega (U+03A9) and Ohm Sign (U+2126). They are 'canonically equivalent' — meaning software should treat them identically, but in practice, searching for one may not find the other. This causes real bugs in engineering databases."
  }
];

export const domainColors: Record<string, string> = {
  "physics": "bg-[hsl(var(--tag-physics))]",
  "math": "bg-[hsl(var(--tag-math))]",
  "stats/ML": "bg-[hsl(var(--tag-stats))]",
  "mechanics": "bg-[hsl(var(--tag-mechanics))]",
  "EM": "bg-[hsl(var(--tag-em))]",
  "thermo": "bg-[hsl(var(--tag-thermo))]",
  "chemistry": "bg-[hsl(var(--tag-chemistry))]",
  "CS": "bg-[hsl(var(--tag-cs))]",
  "engineering": "bg-[hsl(var(--tag-engineering))]",
  "finance": "bg-[hsl(var(--tag-thermo))]",
};

export function getDomainColor(domain: string): string {
  return domainColors[domain] || "bg-muted";
}
