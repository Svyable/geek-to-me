import { useMemo, useState } from "react";

// Mirrors: one truth, many reflections.
// Symbol of the day, deterministic by date, click to copy.
const SYMBOLS = [
  ["α", "alpha"], ["π", "pi"], ["∞", "infinity"],
  ["φ", "phi"], ["√", "radical"], ["∫", "integral"],
  ["∑", "summation"], ["λ", "lambda"], ["Δ", "delta"],
  ["Ω", "omega"], ["∈", "element of"], ["≡", "identical to"],
  ["θ", "theta"], ["σ", "sigma"], ["∂", "partial"],
  ["∝", "proportional"], ["≈", "approximately"], ["≤", "at most"],
  ["×", "times"], ["→", "arrow"], ["∏", "product"],
  ["∪", "union"], ["∩", "intersection"], ["⊂", "subset"],
  ["∀", "for all"], ["∃", "exists"], ["¬", "not"],
  ["∴", "therefore"], ["∵", "because"], ["□", "QED"],
  ["ε", "epsilon"],
] as const;

export default function MirrorBadge() {
  const [copied, setCopied] = useState(false);
  const [symbol, name] = useMemo(() => {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return SYMBOLS[day % SYMBOLS.length];
  }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(symbol); setCopied(true); setTimeout(() => setCopied(false), 1400); } catch { /* clipboard unavailable */ }
  };
  return (
    <button
      type="button"
      onClick={copy}
      title={`Symbol of the day: ${name} â click to copy. Mirrored live: geek-to-me ⇄ geek2me`}
      aria-label={`Symbol of the day ${name}, click to copy`}
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full border border-border bg-background/85 px-3 py-1.5 text-xs shadow-lg backdrop-blur transition hover:scale-105"
    >
      <span aria-hidden="true">🪞</span>
      <span className="text-base leading-none">{symbol}</span>
      <span className="text-muted-foreground">{copied ? "copied!" : `${name} of the day`}</span>
    </button>
  );
}
