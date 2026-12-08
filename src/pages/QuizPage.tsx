import { useState, useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { allMathSymbols } from "@/data/mathSymbols";
import { greekLetters } from "@/data/greekLetters";
import { latinLetters } from "@/data/latinLetters";
import { ArrowLeft, Check, X, RotateCcw, Trophy, Zap, Shuffle, Timer, BookOpen, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

// ═══════════════════════════════════════════════════════════════
// QUIZ MODES
// ═══════════════════════════════════════════════════════════════

type QuizMode =
  | "equation"
  | "identify"
  | "latex"
  | "name"
  | "greek"
  | "unicode"
  | "latin"
  | "category";

interface QuizModeInfo {
  id: QuizMode;
  label: string;
  icon: string;
  description: string;
  color: string;
}

const quizModes: QuizModeInfo[] = [
  { id: "equation", label: "Equation Context", icon: "∑", description: "What does this symbol mean in a famous equation?", color: "from-blue-500/20 to-cyan-500/20" },
  { id: "identify", label: "Symbol → Name", icon: "∂", description: "See a glyph, name it correctly", color: "from-violet-500/20 to-purple-500/20" },
  { id: "latex", label: "LaTeX → Symbol", icon: "⌨", description: "Decode LaTeX commands into glyphs", color: "from-green-500/20 to-emerald-500/20" },
  { id: "name", label: "Name → Symbol", icon: "Aa", description: "Match the name to its symbol", color: "from-orange-500/20 to-amber-500/20" },
  { id: "greek", label: "Greek Mastery", icon: "α", description: "Conquer the Greek alphabet", color: "from-rose-500/20 to-pink-500/20" },
  { id: "unicode", label: "Unicode Decode", icon: "U+", description: "Codepoints to characters — for the truly nerdy", color: "from-teal-500/20 to-cyan-500/20" },
  { id: "latin", label: "Latin in STEM", icon: "x²", description: "What does this letter mean in physics, math, or chemistry?", color: "from-indigo-500/20 to-blue-500/20" },
  { id: "category", label: "Categorize It", icon: "📂", description: "Which branch of math does this symbol belong to?", color: "from-fuchsia-500/20 to-violet-500/20" },
];

// ═══════════════════════════════════════════════════════════════
// ENCOURAGEMENT & FLAVOR
// ═══════════════════════════════════════════════════════════════

const correctMessages = [
  "Nailed it! 🎯", "Exactly right! ✓", "You know your symbols! 🧠",
  "Flawless! ⚡", "Correct! Keep going 🔥", "Spot on! 💎",
  "That's the one! ✨", "Brilliant! 🌟", "Perfect recall! 🏆",
];
const incorrectMessages = [
  "Not quite — here's why:", "Close, but:", "The correct answer is:",
  "Learning moment:", "Let's review:", "Almost — the answer was:",
];

const streakMessages: Record<number, string> = {
  3: "Hat trick! 🎩",
  5: "On fire! 🔥🔥",
  7: "Unstoppable! ⚡⚡",
  10: "LEGENDARY! 🏆✨",
};

const resultQuotes: Record<string, { quote: string; author: string }> = {
  "A+": { quote: "The essence of mathematics lies in its freedom.", author: "Georg Cantor" },
  "A": { quote: "Mathematics is the queen of the sciences.", author: "Carl Friedrich Gauss" },
  "B": { quote: "Do not worry about your difficulties in mathematics.", author: "Albert Einstein" },
  "C": { quote: "Pure mathematics is the poetry of logical ideas.", author: "Albert Einstein" },
  "D": { quote: "In mathematics you don't understand things. You just get used to them.", author: "John von Neumann" },
  "F": { quote: "The only way to learn mathematics is to do mathematics.", author: "Paul Halmos" },
};

function pickRandom<T>(arr: T[], count: number, exclude?: T): T[] {
  const filtered = exclude !== undefined ? arr.filter(x => x !== exclude) : [...arr];
  return filtered.sort(() => Math.random() - 0.5).slice(0, count);
}

function shuffleWithAnswer<T>(wrongs: T[], correct: T): { options: T[]; correctIndex: number } {
  const options = [...wrongs.slice(0, 3), correct].sort(() => Math.random() - 0.5);
  return { options, correctIndex: options.indexOf(correct) };
}

// ═══════════════════════════════════════════════════════════════
// QUESTION GENERATORS
// ═══════════════════════════════════════════════════════════════

interface QuizQuestion {
  prompt: string;
  display: string;
  displaySub?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceSlug?: string;
  sourceType?: "symbol" | "letter" | "latin";
  modeTag?: string;
}

const equationSymbols = allMathSymbols.filter(
  (s) => s.equations.length > 0 && s.equations.some((eq) => eq.symbols.length >= 2)
);
const latexSymbols = allMathSymbols.filter(s => s.latexCode);

function genEquationQ(used: Set<string>): QuizQuestion | null {
  const shuffled = [...equationSymbols].sort(() => Math.random() - 0.5);
  for (const sym of shuffled) {
    for (const eq of sym.equations) {
      if (eq.symbols.length < 2) continue;
      const target = eq.symbols[Math.floor(Math.random() * eq.symbols.length)];
      const key = `eq-${eq.equation}-${target.symbol}`;
      if (used.has(key)) continue;
      const allMeanings = allMathSymbols
        .flatMap((s) => s.equations.flatMap((e) => e.symbols.map((sym) => sym.meaning)))
        .filter((m) => m !== target.meaning && m.length > 3);
      const wrongs = pickRandom(allMeanings, 3);
      if (wrongs.length < 3) continue;
      const { options, correctIndex } = shuffleWithAnswer(wrongs, target.meaning);
      used.add(key);
      return {
        prompt: `In the equation "${eq.name}", what does  ${target.symbol}  represent?`,
        display: eq.equation,
        displaySub: eq.name,
        options, correctIndex,
        explanation: eq.description,
        sourceSlug: sym.slug,
        sourceType: "symbol",
        modeTag: "Equation",
      };
    }
  }
  return null;
}

function genIdentifyQ(used: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !used.has(`id-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`id-${sym.slug}`);
  const wrongs = pickRandom(allMathSymbols.map(s => s.name), 3, sym.name);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.name);
  return {
    prompt: "What is this symbol called?",
    display: sym.char, options, correctIndex,
    explanation: sym.description.slice(0, 140) + "…",
    sourceSlug: sym.slug, sourceType: "symbol", modeTag: "Identify",
  };
}

function genLatexQ(used: Set<string>): QuizQuestion | null {
  const candidates = latexSymbols.filter(s => !used.has(`ltx-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`ltx-${sym.slug}`);
  const wrongs = pickRandom(latexSymbols.map(s => s.char), 3, sym.char);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.char);
  return {
    prompt: "Which symbol does this LaTeX code produce?",
    display: sym.latexCode!, options, correctIndex,
    explanation: `${sym.latexCode} → ${sym.char} (${sym.name})`,
    sourceSlug: sym.slug, sourceType: "symbol", modeTag: "LaTeX",
  };
}

function genNameQ(used: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !used.has(`nm-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`nm-${sym.slug}`);
  const wrongs = pickRandom(allMathSymbols.map(s => s.char), 3, sym.char);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.char);
  return {
    prompt: "Which symbol matches this name?",
    display: sym.name, options, correctIndex,
    explanation: `${sym.name} → ${sym.char}`,
    sourceSlug: sym.slug, sourceType: "symbol", modeTag: "Name",
  };
}

function genGreekQ(used: Set<string>): QuizQuestion | null {
  const candidates = greekLetters.filter(l => !used.has(`gr-${l.slug}`));
  if (candidates.length === 0) return null;
  const letter = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`gr-${letter.slug}`);
  if (Math.random() > 0.5) {
    const wrongs = pickRandom(greekLetters.map(l => l.nameEn), 3, letter.nameEn);
    const { options, correctIndex } = shuffleWithAnswer(wrongs, letter.nameEn);
    return {
      prompt: "Name this Greek letter",
      display: `${letter.upperChar}  ${letter.lowerChar}`, options, correctIndex,
      explanation: `${letter.nameEn} — ${letter.description.slice(0, 100)}…`,
      sourceSlug: letter.slug, sourceType: "letter", modeTag: "Greek",
    };
  } else {
    const allGlyphs = greekLetters.map(l => `${l.upperChar} ${l.lowerChar}`);
    const correct = `${letter.upperChar} ${letter.lowerChar}`;
    const wrongs = pickRandom(allGlyphs, 3, correct);
    const { options, correctIndex } = shuffleWithAnswer(wrongs, correct);
    return {
      prompt: `Which is the Greek letter "${letter.nameEn}"?`,
      display: letter.nameEn, options, correctIndex,
      explanation: `${letter.nameEn}: ${letter.upperChar} / ${letter.lowerChar}`,
      sourceSlug: letter.slug, sourceType: "letter", modeTag: "Greek",
    };
  }
}

function genUnicodeQ(used: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !used.has(`uc-${s.slug}`) && s.char.length === 1);
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`uc-${sym.slug}`);
  const cp = sym.char.codePointAt(0) ?? 0;
  const hex = `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`;
  const singleCharSyms = allMathSymbols.filter(s => s.char.length === 1);
  const wrongs = pickRandom(singleCharSyms.map(s => s.char), 3, sym.char);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.char);
  return {
    prompt: "Which symbol has this Unicode codepoint?",
    display: hex, displaySub: `Decimal: ${cp}`, options, correctIndex,
    explanation: `${hex} = ${sym.char} (${sym.name})`,
    sourceSlug: sym.slug, sourceType: "symbol", modeTag: "Unicode",
  };
}

function genLatinQ(used: Set<string>): QuizQuestion | null {
  const candidates = latinLetters.filter(l => !used.has(`lat-${l.slug}`) && l.uses.length >= 2);
  if (candidates.length === 0) return null;
  const letter = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`lat-${letter.slug}`);
  const use = letter.uses[Math.floor(Math.random() * letter.uses.length)];

  // "In [domain], what does [letter] typically represent?"
  const allMeanings = latinLetters.flatMap(l => l.uses.map(u => u.meaning)).filter(m => m !== use.meaning);
  const wrongs = pickRandom(allMeanings, 3);
  if (wrongs.length < 3) return null;
  const { options, correctIndex } = shuffleWithAnswer(wrongs, use.meaning);
  return {
    prompt: `In ${use.domain}, what does "${letter.lower}" typically represent?`,
    display: `${letter.upper} ${letter.lower}`,
    displaySub: use.domain, options, correctIndex,
    explanation: `${letter.lower} = ${use.meaning}. Example: ${use.example}`,
    sourceSlug: letter.slug, sourceType: "latin", modeTag: "Latin",
  };
}

function genCategoryQ(used: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !used.has(`cat-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(`cat-${sym.slug}`);
  const allCats = [...new Set(allMathSymbols.map(s => s.category))];
  const wrongs = pickRandom(allCats, 3, sym.category);
  if (wrongs.length < 3) return null;
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.category);
  return {
    prompt: `Which category does ${sym.char} belong to?`,
    display: sym.char, displaySub: sym.name, options, correctIndex,
    explanation: `${sym.name} (${sym.char}) is in ${sym.category}`,
    sourceSlug: sym.slug, sourceType: "symbol", modeTag: "Category",
  };
}

const generators: Record<QuizMode, (used: Set<string>) => QuizQuestion | null> = {
  equation: genEquationQ, identify: genIdentifyQ, latex: genLatexQ,
  name: genNameQ, greek: genGreekQ, unicode: genUnicodeQ,
  latin: genLatinQ, category: genCategoryQ,
};

function generateRound(mode: QuizMode, count: number): QuizQuestion[] {
  const used = new Set<string>();
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count * 3 && questions.length < count; i++) {
    const q = generators[mode](used);
    if (q) questions.push(q);
  }
  return questions;
}

function generateMixedRound(count: number): QuizQuestion[] {
  const used = new Set<string>();
  const questions: QuizQuestion[] = [];
  const modes: QuizMode[] = ["equation", "identify", "latex", "name", "greek", "unicode", "latin", "category"];
  for (let i = 0; i < count * 3 && questions.length < count; i++) {
    const q = generators[modes[i % modes.length]](used);
    if (q) questions.push(q);
  }
  return questions.sort(() => Math.random() - 0.5);
}

const ROUND_SIZE = 12;

// ═══════════════════════════════════════════════════════════════
// FLOATING GLYPHS BG
// ═══════════════════════════════════════════════════════════════

function FloatingGlyphs() {
  const glyphs = ["∫", "∂", "∇", "Σ", "α", "∞", "⊕", "∀", "π", "≡", "∈", "⊗"];
  return (
    <div className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0">
      {glyphs.map((g, i) => (
        <motion.span
          key={g}
          className="absolute font-glyph text-primary/[0.03]"
          style={{
            fontSize: `${40 + i * 12}px`,
            left: `${(i * 17 + 3) % 95}%`,
            top: `${(i * 23 + 7) % 90}%`,
          }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 8 + i * 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {g}
        </motion.span>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function QuizPage() {
  const [mode, setMode] = useState<QuizMode | "mixed" | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<{ question: QuizQuestion; selectedIdx: number; correct: boolean }[]>([]);
  const [showReview, setShowReview] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [streakPopup, setStreakPopup] = useState("");

  const startQuiz = useCallback((selectedMode: QuizMode | "mixed") => {
    const qs = selectedMode === "mixed"
      ? generateMixedRound(ROUND_SIZE)
      : generateRound(selectedMode, ROUND_SIZE);
    setQuestions(qs);
    setMode(selectedMode);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
    setAnswers([]);
    setShowReview(false);
    setFeedbackMsg("");
    setStreakPopup("");
  }, []);

  const q = questions[current];

  const handleSelect = useCallback(
    (idx: number) => {
      if (selected !== null || !q) return;
      setSelected(idx);
      const isCorrect = idx === q.correctIndex;
      setAnswers(prev => [...prev, { question: q, selectedIdx: idx, correct: isCorrect }]);

      if (isCorrect) {
        setScore((s) => s + 1);
        setStreak((s) => {
          const next = s + 1;
          setBestStreak((b) => Math.max(b, next));
          if (streakMessages[next]) {
            setStreakPopup(streakMessages[next]);
            setTimeout(() => setStreakPopup(""), 2000);
          }
          return next;
        });
        setFeedbackMsg(correctMessages[Math.floor(Math.random() * correctMessages.length)]);
      } else {
        setStreak(0);
        setFeedbackMsg(incorrectMessages[Math.floor(Math.random() * incorrectMessages.length)]);
      }
    },
    [selected, q]
  );

  const handleNext = useCallback(() => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setFeedbackMsg("");
    }
  }, [current, questions.length]);

  // Keyboard shortcut: 1-4 for options, Enter/Space for next
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (finished || mode === null) return;
      if (selected === null && q) {
        const num = parseInt(e.key);
        if (num >= 1 && num <= q.options.length) handleSelect(num - 1);
      } else if (selected !== null && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, finished, mode, q, handleSelect, handleNext]);

  const progress = questions.length > 0
    ? ((current + (selected !== null ? 1 : 0)) / questions.length) * 100
    : 0;

  const isGlyphOptions = mode === "latex" || mode === "name" || mode === "unicode" ||
    (mode === "greek" && q && !q.prompt.includes("Name"));

  // ─── MODE SELECTION ───
  if (mode === null) {
    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <FloatingGlyphs />
        <div className="border-b border-border bg-card/50 backdrop-blur-sm relative z-10">
          <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-glyph text-lg text-primary">∑</span>
              <span className="text-sm font-semibold text-foreground">Symbol Quiz</span>
            </div>
            <div className="w-16" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-3xl px-4 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <motion.div
              className="font-glyph text-6xl text-primary/20 mb-4"
              animate={{ rotateY: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              ∑
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Test Your Knowledge</h1>
            <p className="text-muted-foreground max-w-md mx-auto">
              8 modes, {allMathSymbols.length}+ symbols, {greekLetters.length} Greek letters, and {latinLetters.length} Latin variables. How well do you know the language of math?
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {quizModes.map((m, i) => (
              <motion.button
                key={m.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.3 }}
                onClick={() => startQuiz(m.id)}
                className={`group text-left rounded-xl border border-border bg-gradient-to-br ${m.color} p-5 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:scale-[1.02] active:scale-[0.98]`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-card/80 border border-border font-glyph text-xl text-primary shrink-0 group-hover:scale-110 transition-transform">
                    {m.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-foreground mb-1">{m.label}</div>
                    <div className="text-xs text-muted-foreground leading-relaxed">{m.description}</div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onClick={() => startQuiz("mixed")}
            className="w-full text-left rounded-xl border-2 border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-6 transition-all duration-300 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 hover:scale-[1.01] active:scale-[0.99]"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/20 border border-primary/30 shrink-0">
                <Shuffle className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="text-base font-bold text-foreground mb-1">🎲 Mixed Mode — The Ultimate Challenge</div>
                <div className="text-xs text-muted-foreground">Random questions from all 8 modes. No patterns, no mercy.</div>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-xs text-primary font-medium">
                <Star className="h-3.5 w-3.5" /> Recommended
              </div>
            </div>
          </motion.button>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex items-center justify-center gap-6 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> {ROUND_SIZE} questions per round</span>
            <span className="flex items-center gap-1.5"><Timer className="h-3.5 w-3.5" /> ~2 min per round</span>
            <span className="flex items-center gap-1.5"><Zap className="h-3.5 w-3.5" /> Streak bonuses</span>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── EMPTY ───
  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <span className="font-glyph text-5xl text-muted-foreground/30">∅</span>
          <p className="text-muted-foreground mt-4">Not enough data for this mode.</p>
          <button onClick={() => setMode(null)} className="text-primary text-sm mt-2 hover:underline">← Pick another mode</button>
        </div>
      </div>
    );
  }

  // ─── RESULTS ───
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
    const emoji = pct >= 90 ? "🏆" : pct >= 70 ? "🎯" : pct >= 50 ? "💪" : "📚";
    const quoteData = resultQuotes[grade] || resultQuotes["C"];

    if (showReview) {
      return (
        <div className="min-h-screen bg-background">
          <div className="border-b border-border bg-card/50">
            <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
              <button onClick={() => setShowReview(false)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="h-4 w-4" /> Results
              </button>
              <span className="text-sm font-semibold text-foreground">Review ({answers.filter(a => !a.correct).length} missed)</span>
              <div className="w-16" />
            </div>
          </div>
          <div className="mx-auto max-w-2xl px-4 py-8 space-y-4">
            {answers.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className={`rounded-xl border p-4 ${a.correct ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${a.correct ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500"}`}>
                    {a.correct ? "✓" : "✗"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {a.question.modeTag && (
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">{a.question.modeTag}</span>
                      )}
                      <span className="text-xs text-muted-foreground">Q{i + 1}</span>
                    </div>
                    <p className="text-sm text-foreground mb-1">{a.question.prompt}</p>
                    <div className="font-glyph text-lg text-primary mb-2">{a.question.display}</div>
                    {!a.correct && (
                      <div className="text-xs space-y-1">
                        <p className="text-red-400">Your answer: <span className="font-medium">{a.question.options[a.selectedIdx]}</span></p>
                        <p className="text-green-400">Correct: <span className="font-medium">{a.question.options[a.question.correctIndex]}</span></p>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">{a.question.explanation}</p>
                    {a.question.sourceSlug && (
                      <Link
                        to={a.question.sourceType === "letter" ? `/letter/${a.question.sourceSlug}` : a.question.sourceType === "latin" ? `/latin/${a.question.sourceSlug}` : `/symbol/${a.question.sourceSlug}`}
                        className="text-[10px] text-primary hover:underline mt-1 inline-block"
                      >
                        Study this →
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background relative overflow-hidden">
        <FloatingGlyphs />
        <div className="border-b border-border bg-card/50 backdrop-blur-sm relative z-10">
          <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
            <button onClick={() => setMode(null)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Modes
            </button>
            <span className="text-sm font-semibold text-foreground">Results</span>
            <div className="w-16" />
          </div>
          <Progress value={100} className="h-1 rounded-none" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl px-4 py-12">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", damping: 15 }} className="text-center">
            <motion.div
              className="text-7xl mb-2"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {emoji}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold text-foreground mb-1">Quiz Complete!</h2>
              <p className="text-sm text-muted-foreground mb-6">
                {mode === "mixed" ? "Mixed Mode" : quizModes.find(m => m.id === mode)?.label}
              </p>
            </motion.div>

            {/* Score cards */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8"
            >
              <div className="rounded-xl border border-border bg-card p-4 text-center card-glow">
                <div className="text-3xl font-bold text-primary font-glyph">{score}/{questions.length}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Score</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center card-glow">
                <div className="text-3xl font-bold text-foreground">{grade}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Grade</div>
                <div className="text-[10px] text-primary mt-0.5">{pct}%</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center card-glow">
                <div className="text-3xl font-bold text-amber-500">{bestStreak}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Best Streak</div>
              </div>
            </motion.div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="rounded-xl border border-border bg-card/50 p-5 max-w-md mx-auto mb-8"
            >
              <p className="text-sm italic text-secondary-foreground">"{quoteData.quote}"</p>
              <p className="text-xs text-muted-foreground mt-2">— {quoteData.author}</p>
            </motion.div>

            {/* Missed count */}
            {answers.filter(a => !a.correct).length > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="text-xs text-muted-foreground mb-6"
              >
                You missed {answers.filter(a => !a.correct).length} question{answers.filter(a => !a.correct).length > 1 ? "s" : ""} — review them to level up
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-3 justify-center flex-wrap"
            >
              <Button onClick={() => startQuiz(mode)} className="rounded-full gap-2">
                <RotateCcw className="h-4 w-4" /> Replay
              </Button>
              {answers.some(a => !a.correct) && (
                <Button variant="outline" onClick={() => setShowReview(true)} className="rounded-full gap-2">
                  <BookOpen className="h-4 w-4" /> Review Mistakes
                </Button>
              )}
              <Button variant="outline" onClick={() => setMode(null)} className="rounded-full gap-2">
                <Shuffle className="h-4 w-4" /> Other Modes
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── ACTIVE QUIZ ───
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingGlyphs />

      {/* Streak popup */}
      <AnimatePresence>
        {streakPopup && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-amber-500/20 border border-amber-500/40 rounded-full px-6 py-2 text-amber-400 font-bold text-sm backdrop-blur-sm"
          >
            {streakPopup}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm relative z-10">
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <button onClick={() => setMode(null)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Modes
          </button>
          <div className="flex items-center gap-2">
            <span className="font-glyph text-lg text-primary">
              {quizModes.find(m => m.id === mode)?.icon ?? "∑"}
            </span>
            <span className="text-sm font-semibold text-foreground">
              {mode === "mixed" ? "Mixed" : quizModes.find(m => m.id === mode)?.label}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <AnimatePresence mode="wait">
              {streak > 1 && (
                <motion.span
                  key={streak}
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-1 text-amber-500 font-bold"
                >
                  <Zap className="h-3.5 w-3.5" /> {streak}
                </motion.span>
              )}
            </AnimatePresence>
            <span className="text-muted-foreground font-mono">
              {score}/{current + (selected !== null ? 1 : 0)}
            </span>
          </div>
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-4 py-10">
        <AnimatePresence mode="wait">
          {q && (
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Question header */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">
                    Q{current + 1}/{questions.length}
                  </span>
                  {q.modeTag && mode === "mixed" && (
                    <span className="text-[10px] uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {q.modeTag}
                    </span>
                  )}
                </div>

                {/* Display card */}
                <motion.div
                  className="rounded-xl border border-border bg-card p-8 mb-6 relative overflow-hidden"
                  animate={selected !== null ? {} : { boxShadow: ["0 0 0px hsl(var(--primary) / 0)", "0 0 20px hsl(var(--primary) / 0.1)", "0 0 0px hsl(var(--primary) / 0)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className={`font-glyph text-4xl md:text-5xl text-primary mb-2 leading-tight ${
                    mode === "latex" || mode === "unicode" ? "font-mono text-2xl md:text-3xl" : ""
                  }`}>
                    {q.display}
                  </div>
                  {q.displaySub && (
                    <p className="text-sm text-muted-foreground">{q.displaySub}</p>
                  )}
                </motion.div>

                <p className="text-base text-foreground font-medium">{q.prompt}</p>
                <p className="text-[10px] text-muted-foreground mt-1">Press 1-4 to answer</p>
              </div>

              {/* Options */}
              <div className={`grid gap-3 ${isGlyphOptions ? "grid-cols-2" : ""}`}>
                {q.options.map((opt, idx) => {
                  const isCorrect = idx === q.correctIndex;
                  const isSelected = selected === idx;
                  const revealed = selected !== null;

                  let classes = "border-border hover:border-primary/40 hover:bg-card/80";
                  if (revealed && isCorrect) classes = "border-green-500 bg-green-500/10 shadow-green-500/10 shadow-lg";
                  else if (revealed && isSelected && !isCorrect) classes = "border-red-500 bg-red-500/10";
                  else if (revealed) classes = "border-border opacity-40";

                  return (
                    <motion.button
                      key={idx}
                      whileHover={!revealed ? { scale: 1.01 } : {}}
                      whileTap={!revealed ? { scale: 0.98 } : {}}
                      onClick={() => handleSelect(idx)}
                      disabled={revealed}
                      className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 bg-card/50 backdrop-blur-sm ${classes} ${
                        !revealed ? "cursor-pointer" : "cursor-default"
                      } ${isGlyphOptions ? "text-center" : ""}`}
                    >
                      <div className={`flex items-center ${isGlyphOptions ? "justify-center gap-3" : "justify-between"}`}>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground/50 font-mono w-4">{idx + 1}</span>
                          <span className={`${isGlyphOptions ? "font-glyph text-2xl" : "text-sm"} text-foreground`}>
                            {opt}
                          </span>
                        </div>
                        {revealed && isCorrect && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <Check className="h-5 w-5 text-green-500 shrink-0" />
                          </motion.div>
                        )}
                        {revealed && isSelected && !isCorrect && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <X className="h-5 w-5 text-red-500 shrink-0" />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Feedback + Next */}
              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-8"
                  >
                    <div className={`rounded-xl border p-4 mb-4 text-center ${
                      selected === q.correctIndex ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"
                    }`}>
                      <p className={`text-sm font-semibold mb-1 ${selected === q.correctIndex ? "text-green-400" : "text-red-400"}`}>
                        {feedbackMsg}
                      </p>
                      <p className="text-xs text-muted-foreground">{q.explanation}</p>
                      {q.sourceSlug && (
                        <Link
                          to={q.sourceType === "letter" ? `/letter/${q.sourceSlug}` : q.sourceType === "latin" ? `/latin/${q.sourceSlug}` : `/symbol/${q.sourceSlug}`}
                          className="text-[10px] text-primary hover:underline mt-2 inline-block"
                        >
                          Deep dive →
                        </Link>
                      )}
                    </div>

                    <div className="text-center">
                      <Button onClick={handleNext} className="rounded-full px-8 gap-2">
                        {current + 1 >= questions.length ? (
                          <><Trophy className="h-4 w-4" /> See Results</>
                        ) : (
                          <>Next → <span className="text-xs opacity-60 ml-1">(Enter)</span></>
                        )}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
