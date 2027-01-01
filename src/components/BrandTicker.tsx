import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const BRAND_EQUATIONS = [
  { chars: ["α", "→", "∞"], label: "alpha to infinity" },
  { chars: ["Σ", "=", "∀"], label: "sum equals all" },
  { chars: ["∂", "∘", "∇"], label: "change composed with gradient" },
  { chars: ["π", "⊕", "e"], label: "pi direct sum euler" },
  { chars: ["∫", "≡", "Ω"], label: "integral identical omega" },
  { chars: ["λ", "↦", "∞"], label: "lambda maps to infinity" },
];

const FLAP_CHARS = "αβγδεζηθικλμνξπρστυφχψω∂∫∇∑∏∀∃∈∪∩⊕≡≈∞√→↦=∘⊗";

function useTickerIndex(length: number, interval: number, enabled: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % length), interval);
    return () => clearInterval(t);
  }, [length, interval, enabled]);
  return [index, () => setIndex(p => (p + 1) % length)] as const;
}

/** A single split-flap character cell */
function FlapCell({ target, delay, paused }: { target: string; delay: number; paused: boolean }) {
  const [display, setDisplay] = useState(target);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (paused) { setDisplay(target); setFlipping(false); return; }
    setFlipping(true);
    let steps = 0;
    const maxSteps = 6 + Math.floor(Math.random() * 4);
    const interval = setInterval(() => {
      if (steps < maxSteps) {
        setDisplay(FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)]);
        steps++;
      } else {
        setDisplay(target);
        setFlipping(false);
        clearInterval(interval);
      }
    }, 50);

    const delayTimer = setTimeout(() => {}, delay);
    return () => {
      clearInterval(interval);
      clearTimeout(delayTimer);
    };
  }, [target, delay, paused]);

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      style={{ perspective: "200px" }}
    >
      {/* Flap housing */}
      <div className="relative w-14 h-16 md:w-20 md:h-24 rounded-lg overflow-hidden bg-card border border-border shadow-lg">
        {/* Split line */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-border z-10" />
        {/* Rivets */}
        <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
        <div className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
        <div className="absolute bottom-1 left-1 w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />
        <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-muted-foreground/20" />

        {/* Character */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center font-glyph text-3xl md:text-5xl"
          animate={{
            rotateX: flipping ? [0, -8, 0] : 0,
            color: flipping
              ? "hsl(var(--muted-foreground))"
              : "hsl(var(--primary))",
          }}
          transition={{ duration: paused ? 0 : 0.05 }}
        >
          {paused ? target : display}
        </motion.div>

        {/* Subtle inner shadow */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.03] to-transparent pointer-events-none" />
      </div>
    </motion.div>
  );
}

export default function BrandTicker({ paused = false }: { paused?: boolean }) {
  const reducedMotion = !!useReducedMotion();
  const stopped = paused || reducedMotion;
  const [eqIndex, next] = useTickerIndex(BRAND_EQUATIONS.length, 3000, !stopped);
  const equation = BRAND_EQUATIONS[eqIndex];

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Ticker board frame */}
      <div className="relative inline-flex items-center gap-1.5 md:gap-2 p-3 md:p-4 rounded-2xl bg-secondary/50 border border-border backdrop-blur-sm">
        {/* Frame label */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-background border border-border rounded-full">
          <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-muted-foreground">
            GeekToMe
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={eqIndex}
            className="flex items-center gap-1.5 md:gap-2"
            initial={stopped ? false : { opacity: 0.8 }}
            animate={{ opacity: 1 }}
            exit={stopped ? { opacity: 1 } : { opacity: 0.8 }}
            transition={stopped ? { duration: 0 } : undefined}
          >
            {equation.chars.map((char, i) => (
              <FlapCell key={`${eqIndex}-${i}`} target={char} delay={i * 80} paused={stopped} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Status LEDs */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {BRAND_EQUATIONS.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                i === eqIndex
                  ? "bg-primary shadow-[0_0_6px_hsl(var(--primary))]"
                  : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Equation name caption */}
      <motion.p
        key={eqIndex}
        initial={stopped ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={stopped ? { duration: 0 } : undefined}
        className="text-xs text-muted-foreground font-mono tracking-wider"
      >
        {equation.label}
      </motion.p>
      <button type="button" onClick={next} className="min-h-[44px] px-3 text-xs font-mono text-muted-foreground hover:text-foreground rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Next logogram ↻</button>
    </div>
  );
}
