import { useNavigate } from "react-router-dom";
import UniverseOverview from "@/components/UniverseOverview";
import { ExpeditionEntry } from "@/components/Expedition";
import MaithCompanion from "@/components/MaithCompanion";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { greekLetters } from "@/data/greekLetters";
import { mathSymbols, symbolCategories } from "@/data/mathSymbols";
import { useState, useEffect, useCallback, useMemo } from "react";
import UnifiedSearch from "@/components/UnifiedSearch";
import MatrixRain from "@/components/MatrixRain";
import BrandTicker from "@/components/BrandTicker";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { useFavorites } from "@/hooks/useFavorites";
import MathDescent from "@/components/MathDescent";
import UniverseGateway from "@/components/UniverseGateway";
import EquationTickerCarousel, { type IconicEquation } from "@/components/EquationTickerCarousel";
import { leanEquations } from "@/data/leanEquations";
import { useI18n } from "@/i18n/I18nContext";
import "katex/dist/katex.min.css";

// ═══════ DATA ═══════

const QUOTE_COUNT = 8;

const heroGlyphs = ["∫", "∂", "∇", "Σ", "∞", "√", "π", "∀", "⊕", "≡"];

const funFacts = [
  { icon: "🧮", fact: "The word 'algorithm' comes from the name of Persian mathematician al-Khwārizmī (~820 AD)." },
  { icon: "∞", fact: "Georg Cantor proved there are different sizes of infinity — ℵ₀ is the smallest infinite cardinal." },
  { icon: "∂", fact: "Partial derivatives were first notated with ∂ by Legendre in 1786, then popularized by Jacobi." },
  { icon: "π", fact: "Pi (π) was first used for the circle ratio by Welsh mathematician William Jones in 1706." },
  { icon: "∫", fact: "Leibniz invented the integral sign ∫ in 1675 — it's an elongated S for 'summa'." },
  { icon: "√", fact: "The radical sign √ was introduced by Christoph Rudolff in 1525 in his algebra textbook." },
  { icon: "≈", fact: "The ≈ symbol was introduced by Alfred Greenhill in 1892 to denote approximate equality." },
  { icon: "∅", fact: "The empty set symbol ∅ was introduced by André Weil and the Bourbaki group in 1939." },
  { icon: "∇", fact: "The nabla operator ∇ was named by Peter Guthrie Tait after an ancient Assyrian harp." },
  { icon: "⊕", fact: "Direct sum ⊕ is used across algebra, quantum computing, and digital logic (XOR)." },
];

const iconicEquations: IconicEquation[] = [
  {
    latex: "E = mc^{2}",
    name: "Mass-Energy Equivalence",
    author: "Albert Einstein",
    year: "1905",
    field: "Special Relativity",
    symbols: [
      { char: "E", meaning: "Energy", link: "/latin/e-constant" },
      { char: "m", meaning: "Mass", link: "/latin/m-variable" },
      { char: "c", meaning: "Speed of light", link: "/latin/c-variable" },
    ],
    significance: "Revealed that mass and energy are interchangeable — the theoretical foundation for nuclear energy and particle physics.",
  },
  {
    latex: "e^{i\\pi} + 1 = 0",
    name: "Euler's Identity",
    author: "Leonhard Euler",
    year: "1748",
    field: "Complex Analysis",
    symbols: [
      { char: "e", meaning: "Euler's number ≈ 2.718", link: "/latin/e-constant" },
      { char: "i", meaning: "Imaginary unit √(−1)", link: "/latin/i-imaginary" },
      { char: "π", meaning: "Pi ≈ 3.14159", link: "/letter/pi" },
    ],
    significance: "Called 'the most beautiful equation' — unites five fundamental constants (e, i, π, 1, 0) in a single elegant identity.",
  },
  {
    latex: "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0}",
    name: "Gauss's Law",
    author: "James Clerk Maxwell",
    year: "1865",
    field: "Electromagnetism",
    symbols: [
      { char: "∇", meaning: "Divergence operator", link: "/symbol/nabla" },
      { char: "E", meaning: "Electric field", link: "/latin/e-constant" },
      { char: "ρ", meaning: "Charge density", link: "/letter/rho" },
      { char: "ε", meaning: "Permittivity", link: "/letter/epsilon" },
    ],
    significance: "First of Maxwell's equations — describes how electric charges create electric fields radiating outward.",
  },
  {
    latex: "\\frac{\\partial u}{\\partial t} = \\alpha \\nabla^{2} u",
    name: "Heat Equation",
    author: "Joseph Fourier",
    year: "1822",
    field: "Partial Differential Equations",
    symbols: [
      { char: "∂", meaning: "Partial derivative", link: "/symbol/partial-derivative" },
      { char: "α", meaning: "Thermal diffusivity", link: "/letter/alpha" },
      { char: "∇", meaning: "Laplacian operator", link: "/symbol/nabla" },
    ],
    significance: "Describes how heat diffuses through a material — birthed Fourier analysis, now essential in signal processing and quantum mechanics.",
  },
  {
    latex: "F = G \\frac{m_1 m_2}{r^{2}}",
    name: "Newton's Law of Gravitation",
    author: "Isaac Newton",
    year: "1687",
    field: "Classical Mechanics",
    symbols: [
      { char: "F", meaning: "Gravitational force", link: "/latin/f-function" },
      { char: "G", meaning: "Gravitational constant", link: "/latin/g-function" },
      { char: "m", meaning: "Mass of each body", link: "/latin/m-variable" },
      { char: "r", meaning: "Distance between centers", link: "/latin/r-variable" },
    ],
    significance: "Unified celestial and terrestrial mechanics — showed the same force that drops an apple keeps the Moon in orbit.",
  },
  {
    latex: "i\\hbar \\frac{\\partial}{\\partial t} |\\psi\\rangle = \\hat{H} |\\psi\\rangle",
    name: "Schrödinger Equation",
    author: "Erwin Schrödinger",
    year: "1926",
    field: "Quantum Mechanics",
    symbols: [
      { char: "ℏ", meaning: "Reduced Planck constant" },
      { char: "ψ", meaning: "Wave function", link: "/letter/psi" },
      { char: "∂", meaning: "Partial derivative", link: "/symbol/partial-derivative" },
      { char: "i", meaning: "Imaginary unit", link: "/latin/i-imaginary" },
    ],
    significance: "The master equation of quantum mechanics — governs how quantum states evolve in time.",
  },
  {
    latex: "S = k_B \\ln \\Omega",
    name: "Boltzmann Entropy",
    author: "Ludwig Boltzmann",
    year: "1877",
    field: "Statistical Mechanics",
    symbols: [
      { char: "S", meaning: "Entropy", link: "/latin/s-variable" },
      { char: "ln", meaning: "Natural logarithm" },
      { char: "Ω", meaning: "Number of microstates", link: "/letter/omega" },
    ],
    significance: "Bridges thermodynamics and statistical mechanics — engraved on Boltzmann's tombstone in Vienna.",
  },
  {
    latex: "\\oint \\mathbf{B} \\cdot d\\boldsymbol{\\ell} = \\mu_0 I",
    name: "Ampère's Circuital Law",
    author: "André-Marie Ampère",
    year: "1826",
    field: "Electromagnetism",
    symbols: [
      { char: "∮", meaning: "Closed line integral", link: "/symbol/contour-integral" },
      { char: "B", meaning: "Magnetic field", link: "/latin/b-variable" },
      { char: "μ", meaning: "Permeability", link: "/letter/mu" },
      { char: "I", meaning: "Electric current", link: "/latin/i-imaginary" },
    ],
    significance: "Shows that electric currents generate magnetic fields — foundational to electric motors and transformers.",
  },
  {
    latex: "\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x)\\, e^{-2\\pi i x \\xi}\\, dx",
    name: "Fourier Transform",
    author: "Joseph Fourier",
    year: "1822",
    field: "Harmonic Analysis",
    symbols: [
      { char: "∫", meaning: "Integral", link: "/symbol/integral" },
      { char: "ξ", meaning: "Frequency variable", link: "/letter/xi" },
      { char: "e", meaning: "Euler's number", link: "/latin/e-constant" },
      { char: "π", meaning: "Pi", link: "/letter/pi" },
    ],
    significance: "Decomposes any signal into pure frequencies — the backbone of MP3s, MRIs, WiFi, and modern signal processing.",
  },
  {
    latex: "R_{\\mu\\nu} - \\tfrac{1}{2} R\\, g_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}",
    name: "Einstein Field Equations",
    author: "Albert Einstein",
    year: "1915",
    field: "General Relativity",
    symbols: [
      { char: "R", meaning: "Ricci curvature", link: "/latin/r-variable" },
      { char: "g", meaning: "Metric tensor", link: "/latin/g-function" },
      { char: "Λ", meaning: "Cosmological constant", link: "/letter/lambda" },
      { char: "π", meaning: "Pi", link: "/letter/pi" },
    ],
    significance: "Geometry IS gravity — matter tells spacetime how to curve, spacetime tells matter how to move.",
  },
  {
    latex: "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}",
    name: "Faraday's Law of Induction",
    author: "Michael Faraday",
    year: "1831",
    field: "Electromagnetism",
    symbols: [
      { char: "∇", meaning: "Curl operator", link: "/symbol/nabla" },
      { char: "E", meaning: "Electric field", link: "/latin/e-constant" },
      { char: "B", meaning: "Magnetic field", link: "/latin/b-variable" },
      { char: "∂", meaning: "Partial derivative", link: "/symbol/partial-derivative" },
    ],
    significance: "A changing magnetic field creates an electric field — the principle behind generators, transformers, and wireless charging.",
  },
  {
    latex: "\\frac{d}{dt}\\frac{\\partial L}{\\partial \\dot{q}} - \\frac{\\partial L}{\\partial q} = 0",
    name: "Euler-Lagrange Equation",
    author: "Leonhard Euler & Joseph-Louis Lagrange",
    year: "1755",
    field: "Analytical Mechanics",
    symbols: [
      { char: "L", meaning: "Lagrangian (T − V)", link: "/latin/l-variable" },
      { char: "q", meaning: "Generalized coordinate", link: "/latin/q-variable" },
      { char: "∂", meaning: "Partial derivative", link: "/symbol/partial-derivative" },
    ],
    significance: "Reformulates all of mechanics through energy rather than force — the gateway to quantum field theory and the Standard Model.",
  },
];

// Domain showcase uses i18n keys - resolved in component
const domainShowcaseData = [
  { domainKey: "domains.calculusAnalysis", descKey: "domains.calculusDesc", icon: "∫", symbols: ["∂", "∫", "∇", "∞", "∆"], link: "/symbols" },
  { domainKey: "domains.logicProofs", descKey: "domains.logicDesc", icon: "∀", symbols: ["∀", "∃", "∧", "∨", "∴"], link: "/symbols" },
  { domainKey: "domains.setTheory", descKey: "domains.setDesc", icon: "∈", symbols: ["∈", "∪", "∩", "⊂", "∅"], link: "/symbols" },
  { domainKey: "domains.latinAlphabet", descKey: "domains.latinDesc", icon: "x", symbols: ["x", "e", "F", "π", "i"], link: "/latin" },
  { domainKey: "domains.greekAlphabet", descKey: "domains.greekDesc", icon: "α", symbols: ["α", "β", "γ", "δ", "Σ"], link: "/alphabet" },
];

const featuredSymbols = mathSymbols.filter(s =>
  ["partial-derivative", "integral", "nabla", "for-all", "infinity", "square-root", "summation", "element-of"].includes(s.slug)
);

// Orbit glyphs for hero animation
const orbitGlyphs = [
  { char: "∫", radius: 180, speed: 35, size: "text-2xl", delay: 0 },
  { char: "∂", radius: 200, speed: 40, size: "text-xl", delay: 2 },
  { char: "∑", radius: 160, speed: 30, size: "text-2xl", delay: 5 },
  { char: "∇", radius: 220, speed: 45, size: "text-lg", delay: 8 },
  { char: "∞", radius: 190, speed: 38, size: "text-xl", delay: 11 },
  { char: "√", radius: 170, speed: 42, size: "text-lg", delay: 14 },
  { char: "π", radius: 210, speed: 33, size: "text-2xl", delay: 17 },
  { char: "∀", radius: 185, speed: 36, size: "text-lg", delay: 20 },
  { char: "⊕", radius: 195, speed: 44, size: "text-xl", delay: 23 },
  { char: "≡", radius: 175, speed: 37, size: "text-lg", delay: 26 },
  { char: "λ", radius: 205, speed: 41, size: "text-xl", delay: 29 },
  { char: "Ω", radius: 165, speed: 34, size: "text-2xl", delay: 32 },
];

// Category stats for the bar chart
const getCategoryStats = () => {
  const counts: Record<string, number> = {};
  mathSymbols.forEach(s => {
    counts[s.category] = (counts[s.category] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function useRotatingIndex(length: number, interval: number, enabled = true) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => setI((prev) => (prev + 1) % length), interval);
    return () => clearInterval(t);
  }, [length, interval, enabled]);
  return i;
}

// ═══════ SYMBOL OF THE DAY ═══════
function getSymbolOfTheDay() {
  const now = new Date();
  const dayOfYear = Math.floor(
    (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return mathSymbols[dayOfYear % mathSymbols.length];
}

// ═══════ ORBIT COMPONENT ═══════
const OrbitingGlyph = ({ char, radius, speed, size, delay }: typeof orbitGlyphs[0]) => (
  <motion.div
    className={`absolute font-glyph ${size} text-primary/20 pointer-events-none select-none`}
    style={{ top: "50%", left: "50%", marginTop: -12, marginLeft: -12 }}
    animate={{
      rotate: 360,
    }}
    transition={{
      duration: speed,
      repeat: Infinity,
      ease: "linear",
      delay: delay,
    }}
  >
    <motion.span
      style={{ display: "block", transform: `translateX(${radius}px)` }}
      animate={{ opacity: [0.15, 0.4, 0.15] }}
      transition={{ duration: speed / 3, repeat: Infinity, ease: "easeInOut" }}
    >
      {char}
    </motion.span>
  </motion.div>
);

// ═══════ CATEGORY BAR COMPONENT ═══════
const CategoryBar = ({ name, count, maxCount, index }: { name: string; count: number; maxCount: number; index: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05, duration: 0.4 }}
    className="group flex items-center gap-3"
  >
    <div className="w-32 md:w-44 text-xs text-muted-foreground text-right truncate shrink-0 group-hover:text-foreground transition-colors">
      {name}
    </div>
    <div className="flex-1 h-7 bg-secondary/50 rounded-md overflow-hidden relative">
      <motion.div
        className="h-full rounded-md bg-gradient-to-r from-primary/60 to-primary/30"
        initial={{ width: 0 }}
        whileInView={{ width: `${(count / maxCount) * 100}%` }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 + 0.2, duration: 0.6, ease: "easeOut" }}
      />
      <span className="absolute inset-y-0 right-2 flex items-center text-xs font-mono text-foreground/70">
        {count}
      </span>
    </div>
  </motion.div>
);

// ═══════ COMPONENT ═══════

const Index = () => {
  const navigateUniverse=useNavigate();
  const reducedMotion = !!useReducedMotion();
  const [motionPaused, setMotionPaused] = useState(false);
  const paused = reducedMotion || motionPaused;
  const factIndex = useRotatingIndex(funFacts.length, 5000, !paused);
  const quoteIndex = useRotatingIndex(QUOTE_COUNT, 10000, !paused);
  const { t } = useI18n();

  const symbolOfDay = useMemo(() => getSymbolOfTheDay(), []);
  const categoryStats = useMemo(() => getCategoryStats(), []);
  const maxCategoryCount = categoryStats[0]?.count || 1;
  const { favorites } = useFavorites();
  const favoriteSymbols = useMemo(() => mathSymbols.filter(s => favorites.includes(s.slug)).slice(0, 8), [favorites]);

  const featuredGreek = greekLetters.filter((l) =>
    ["theta", "lambda", "sigma", "delta", "pi", "omega"].includes(l.slug)
  );

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* ═══════ HERO ═══════ */}
      <div className="relative overflow-hidden">
        {/* Top right controls */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            type="button"
            aria-label="Pause decorative movement"
            aria-pressed={paused}
            disabled={reducedMotion}
            onClick={() => setMotionPaused(value => !value)}
            className="min-h-[44px] rounded-md px-2 text-[11px] font-mono text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {reducedMotion ? "Reduced motion" : motionPaused ? "Resume motion" : "Pause motion"}
          </button>
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
        {/* Matrix rain background */}
        {!paused && <MatrixRain className="motion-reduce:hidden" />}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background pointer-events-none z-[1]" />

        {/* Orbiting glyphs */}
        <div className="absolute inset-0 flex items-center justify-center z-[2] pointer-events-none">
          {orbitGlyphs.map((g, i) => paused ? (
            <span key={g.char} aria-hidden="true"
              className={`absolute font-glyph ${g.size} text-primary/20 pointer-events-none select-none`}
              style={{ top: "50%", left: "50%", marginTop: -12, marginLeft: -12, transform: `rotate(${360 * i / orbitGlyphs.length}deg) translateX(${g.radius}px) rotate(${-360 * i / orbitGlyphs.length}deg)` }}>
              {g.char}
            </span>
          ) : <OrbitingGlyph key={g.char} {...g} />)}
        </div>

        <div className="mx-auto max-w-5xl px-4 py-20 md:py-28 text-center relative z-10">
          {/* Brand Ticker Logogram */}
          <motion.div
            initial={paused ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            className="mb-8"
          >
            <BrandTicker paused={paused} />
          </motion.div>

          <motion.h1
            initial={paused ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 tracking-tight leading-tight"
          >
            {t("hero.title")}
            <span className="block text-primary mt-1">{t("hero.titleHighlight")}</span>
          </motion.h1>

          <motion.p
            initial={paused ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            {t("hero.subtitle", { count: mathSymbols.length })}
          </motion.p>

          {/* Rotating historical quote — below subtitle */}
          <div className="mb-10 max-w-2xl mx-auto min-h-[72px] flex items-center justify-center">
            <motion.blockquote
              key={quoteIndex}
              initial={paused ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={paused ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            >
              <p className="text-sm md:text-base italic text-muted-foreground/80 leading-relaxed">
                "{t(`quotes.q${quoteIndex + 1}`)}"
              </p>
              <cite className="text-xs text-primary/70 mt-2 block not-italic">
                — {t(`quotes.q${quoteIndex + 1}author`)},{" "}
                <span className="text-muted-foreground">{t(`quotes.q${quoteIndex + 1}source`)}</span>
              </cite>
            </motion.blockquote>
          </div>

          {/* Unified Search */}
          <motion.div
            initial={paused ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            className="mb-8"
          >
            <UnifiedSearch />
          </motion.div>

          <motion.div
            initial={paused ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/symbols"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              {t("hero.exploreSymbols")}
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center justify-center rounded-full border border-primary/50 bg-primary/5 px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-primary/10 hover:border-primary/70"
            >
              {t("hero.symbolQuiz")}
            </Link>
            <Link
              to="/timeline"
              className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              {t("hero.timeline")}
            </Link>
            <Link
              to="/alphabet"
              className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              {t("hero.greekAlphabet")}
            </Link>
          </motion.div>

          <Link to="/lab" className="group mx-auto mt-10 flex max-w-3xl flex-col items-start gap-3 rounded-2xl border border-primary/30 bg-card/70 p-6 text-left transition-colors hover:border-primary/80 sm:flex-row sm:items-center">
            <span className="font-glyph text-5xl text-primary" aria-hidden>∴</span>
            <span className="flex-1"><span className="block text-xs font-mono uppercase tracking-widest text-primary">New · English edition</span><span className="mt-1 block text-xl font-semibold text-foreground">The Notation Lab</span><span className="mt-1 block text-sm text-muted-foreground">Seven interactive explorations: equation anatomy, Euler, Fourier, logic, primes, Lean and notation.</span></span>
            <span className="text-sm font-semibold text-primary">Enter the lab →</span>
          </Link>

          {/* Stats */}
          <motion.div
            initial={paused ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, ...(paused ? { duration: 0, delay: 0 } : {}) }}
            className="mt-14 flex justify-center gap-8 md:gap-12"
          >
            {[
              { num: `${mathSymbols.length}+`, label: t("stats.mathSymbols") },
              { num: "24", label: t("stats.greekLetters") },
              { num: String(symbolCategories.length), label: t("stats.categories") },
              { num: "∞", label: t("stats.stemUses") },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary font-glyph">{s.num}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <UniverseGateway />
      <MathDescent />

      {/* ═══════ FAVORITES SECTION ═══════ */}
      {favoriteSymbols.length > 0 && (
        <section className="border-y border-border bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
          <div className="mx-auto max-w-5xl px-4 py-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-foreground">★ My Favorites</h2>
              <Link to="/symbols" className="text-sm text-primary hover:text-primary/80 transition-colors">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {favoriteSymbols.map((sym) => (
                <Link
                  key={sym.slug}
                  to={`/symbol/${sym.slug}`}
                  className="group flex flex-col items-center rounded-xl border border-border bg-card p-3 text-center transition-all hover:border-primary/50 card-glow hover:card-glow-hover"
                >
                  <div className="font-glyph text-2xl text-glyph group-hover:scale-110 transition-transform">{sym.char}</div>
                  <div className="text-[10px] text-muted-foreground mt-1 truncate w-full">{sym.name}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ SYMBOL OF THE DAY ═══════ */}
      <section className="border-y border-border bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            {/* Symbol display */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 rounded-2xl border border-primary/30 bg-card flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <span className="font-glyph text-5xl text-primary symbol-hero relative z-10">
                  {symbolOfDay.char}
                </span>
              </div>
              <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-lg">
                {t("sections.symbolOfDay")}
              </div>
            </div>

            {/* Symbol info */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-foreground mb-1">{symbolOfDay.name}</h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{symbolOfDay.description}</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
                <span className="text-xs bg-secondary px-3 py-1 rounded-full text-secondary-foreground">{symbolOfDay.category}</span>
                {symbolOfDay.latexCode && (
                  <span className="text-xs bg-formula px-3 py-1 rounded-full font-mono-glyph">{symbolOfDay.latexCode.split(" ")[0]}</span>
                )}
              </div>
              <Link
                to={`/symbol/${symbolOfDay.slug}`}
                className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
              >
                {t("sections.exploreFull")} →
              </Link>
            </div>

            {/* Mini equation preview */}
            {symbolOfDay.equations && symbolOfDay.equations.length > 0 && (
              <div className="shrink-0 hidden lg:block">
                <div className="rounded-xl border border-border bg-card/60 p-4 max-w-[220px]">
                  <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-2">{t("sections.exampleUse")}</div>
                  <div className="font-glyph text-sm text-foreground/90 leading-relaxed">
                    {symbolOfDay.equations[0].equation}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ═══════ ROTATING FACT BANNER ═══════ */}
      <div className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-6 flex items-center justify-center gap-4 min-h-[72px]">
          <motion.span
            key={factIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-glyph"
          >
            {funFacts[factIndex].icon}
          </motion.span>
          <motion.p
            key={`f-${factIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm md:text-base text-foreground/90 font-medium"
          >
            {funFacts[factIndex].fact}
          </motion.p>
        </div>
      </div>

      {/* ═══════ ICONIC EQUATIONS CAROUSEL ═══════ */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {t("sections.equationsTitle")}
          </h2>
          <p className="text-muted-foreground">
            {t("sections.equationsSubtitle")}
          </p>
        </div>

        <EquationTickerCarousel equations={iconicEquations} leanEquations={leanEquations} interval={7000} />
        <div className="mx-auto mt-8 max-w-3xl"><UniverseOverview kind="all" onSelect={kind=>navigateUniverse("/universe?kind="+encodeURIComponent(kind))}/></div>
        <div className="mt-6 text-center"><Link to="/universe" className="inline-flex rounded-full border border-primary/40 px-6 py-3 font-semibold text-primary hover:bg-primary/10">Explore the mathematical universe →</Link> <Link to="/atlas" className="inline-flex rounded-full border border-primary/40 px-6 py-3 font-semibold text-primary hover:bg-primary/10">Explore the interconnected mathematical atlas →</Link> <Link to="/library" className="mt-3 inline-flex rounded-full border border-primary/40 px-6 py-3 font-semibold text-primary hover:bg-primary/10">Browse the Library of Mathematics →</Link></div>
      </section>

      <div className="mx-auto max-w-5xl px-4"><ExpeditionEntry/><MaithCompanion/></div>
      {/* ═══════ DOMAIN CARDS ═══════ */}
      <section className="bg-secondary/20 border-y border-border">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {t("sections.domainsTitle")}
            </h2>
            <p className="text-muted-foreground">
              {t("sections.domainsSubtitle")}
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {domainShowcaseData.map((d) => (
              <motion.div key={d.domainKey} variants={item}>
                <Link
                  to={d.link}
                  className="group block rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-glyph text-3xl text-primary">{d.icon}</span>
                    <h3 className="text-lg font-bold text-foreground">{t(d.domainKey)}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{t(d.descKey)}</p>
                  <div className="flex gap-3">
                    {d.symbols.map((s) => (
                      <span key={s} className="font-glyph text-2xl text-primary/50 group-hover:text-primary/80 transition-colors">
                        {s}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ CATEGORY STATS BAR CHART ═══════ */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {t("sections.categoryStatsTitle")}
          </h2>
          <p className="text-muted-foreground">
            {t("sections.categoryStatsSubtitle")}
          </p>
        </div>

        <div className="space-y-2.5">
          {categoryStats.map((cat, i) => (
            <CategoryBar key={cat.name} name={cat.name} count={cat.count} maxCount={maxCategoryCount} index={i} />
          ))}
        </div>
      </section>

      {/* ═══════ FEATURED SYMBOLS ═══════ */}
      <section className="border-t border-border bg-secondary/20">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {t("sections.essentialTitle")}
            </h2>
            <p className="text-muted-foreground">
              {t("sections.essentialSubtitle")}
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {featuredSymbols.map((sym) => (
              <motion.div key={sym.slug} variants={item}>
                <Link
                  to={`/symbol/${sym.slug}`}
                  className="group block rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
                >
                  <div className="font-glyph text-4xl text-glyph mb-2 group-hover:scale-110 transition-transform duration-300">
                    {sym.char}
                  </div>
                  <div className="text-sm font-medium text-foreground">{sym.name}</div>
                  <div className="text-[10px] text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {sym.latexCode?.split(" ")[0]}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ GREEK LETTERS TEASER ═══════ */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {t("sections.greekTitle")}
            </h2>
            <p className="text-muted-foreground">
              {t("sections.greekSubtitle")}
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-10"
          >
            {featuredGreek.map((letter) => (
              <motion.div key={letter.slug} variants={item}>
                <Link
                  to={`/letter/${letter.slug}`}
                  className="group block rounded-xl border border-border bg-card p-4 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
                >
                  <div className="font-glyph text-3xl text-glyph mb-1 group-hover:scale-110 transition-transform duration-300">
                    {letter.upperChar}
                  </div>
                  <div className="font-glyph text-lg text-glyph-muted">{letter.lowerChar}</div>
                  <div className="text-xs font-medium text-foreground capitalize mt-1">{letter.nameEn}</div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link
              to="/alphabet"
              className="inline-flex items-center rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              {t("sections.viewAllLetters")}
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ FULL CATALOGUE CTA ═══════ */}
      <section className="border-t border-border bg-gradient-to-b from-secondary/20 to-transparent">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="font-glyph text-2xl md:text-3xl text-primary/20 mb-6 tracking-[0.2em] select-none leading-relaxed">
              ∂ ∫ ∇ ∑ ∏ ∀ ∃ ∈ ∪ ∩ ⊂ ⊕ ≡ ≈ ∞ √
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {t("sections.catalogueTitle", { count: mathSymbols.length })}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              {t("sections.catalogueSubtitle")}
            </p>
            <Link
              to="/symbols"
              className="inline-flex items-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              {t("sections.browseCatalogue")}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-5xl px-4 py-12">
          {/* Top row: brand + nav columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            {/* Brand column */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="font-glyph text-xl text-primary">∂∫∇</span>
                <span className="text-sm font-bold text-foreground">{t("footer.brand")}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {t("footer.tagline")}
              </p>
            </div>

            {/* Explore column */}
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-3">{t("footer.explore")}</h4>
              <ul className="space-y-2">
                <li><Link to="/symbols" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.mathSymbols")}</Link></li>
                <li><Link to="/alphabet" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.greekAlphabet")}</Link></li>
                <li><Link to="/latin" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.latinLetters")}</Link></li>
              </ul>
            </div>

            {/* Tools column */}
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-3">{t("footer.tools")}</h4>
              <ul className="space-y-2">
                <li><Link to="/quiz" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.quiz")}</Link></li>
                <li><Link to="/timeline" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.timeline")}</Link></li>
                <li><Link to="/keyboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.keyboard")}</Link></li>
              </ul>
            </div>

            {/* Quick Stats column */}
            <div>
              <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-3">{t("footer.quickStats")}</h4>
              <ul className="space-y-2">
                <li className="text-sm text-muted-foreground"><span className="text-primary font-bold">{mathSymbols.length}+</span> {t("stats.mathSymbols").toLowerCase()}</li>
                <li className="text-sm text-muted-foreground"><span className="text-primary font-bold">24</span> {t("stats.greekLetters").toLowerCase()}</li>
                <li className="text-sm text-muted-foreground"><span className="text-primary font-bold">{symbolCategories.length}</span> {t("stats.categories").toLowerCase()}</li>
              </ul>
            </div>
          </div>

          {/* Decorative glyph line */}
          <div className="font-glyph text-lg text-primary/10 tracking-[0.3em] text-center mb-6 select-none">
            α β γ δ ε ζ η θ ι κ λ μ ν ξ ο π ρ σ τ υ φ χ ψ ω
          </div>

          {/* Bottom bar */}
          <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} {t("footer.brand")}. {t("footer.rights")}
            </p>
            <p className="text-xs text-muted-foreground/60 font-glyph">
              ∀ x ∈ STEM : ∃ symbol ∈ GeekToMe
            </p>
          </div>
          <nav aria-label="Project links" className="flex flex-wrap justify-center items-center gap-x-5 text-xs text-muted-foreground mt-4">
            <a className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href="https://github.com/Svyable/geek-to-me">Source</a>
            <a className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href="https://github.com/Svyable">Sven Hardy Benson</a>
            <a className="inline-flex min-h-11 items-center underline underline-offset-2 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href="https://svyable.github.io/LibLib/galaxy/">Explore the Svyable galaxy</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default Index;
