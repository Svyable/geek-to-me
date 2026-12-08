import { useState, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CopyButton } from "@/components/CopyButton";

// ═══════ KEYBOARD LAYOUTS ═══════

interface KeyDef {
  char: string;
  label?: string;
  width?: number; // multiplier, default 1
}

const LAYOUTS: Record<string, { name: string; icon: string; keys: KeyDef[][] }> = {
  greek_lower: {
    name: "Greek Lowercase",
    icon: "α",
    keys: [
      [{ char: "α" }, { char: "β" }, { char: "γ" }, { char: "δ" }, { char: "ε" }, { char: "ζ" }, { char: "η" }, { char: "θ" }, { char: "ι" }, { char: "κ" }],
      [{ char: "λ" }, { char: "μ" }, { char: "ν" }, { char: "ξ" }, { char: "ο" }, { char: "π" }, { char: "ρ" }, { char: "σ" }, { char: "τ" }, { char: "υ" }],
      [{ char: "φ" }, { char: "χ" }, { char: "ψ" }, { char: "ω" }, { char: "ϵ", label: "var ε" }, { char: "ϑ", label: "var θ" }, { char: "ϕ", label: "var φ" }, { char: "ϱ", label: "var ρ" }, { char: "ς", label: "final σ" }],
    ],
  },
  greek_upper: {
    name: "Greek Uppercase",
    icon: "Σ",
    keys: [
      [{ char: "Α" }, { char: "Β" }, { char: "Γ" }, { char: "Δ" }, { char: "Ε" }, { char: "Ζ" }, { char: "Η" }, { char: "Θ" }, { char: "Ι" }, { char: "Κ" }],
      [{ char: "Λ" }, { char: "Μ" }, { char: "Ν" }, { char: "Ξ" }, { char: "Ο" }, { char: "Π" }, { char: "Ρ" }, { char: "Σ" }, { char: "Τ" }, { char: "Υ" }],
      [{ char: "Φ" }, { char: "Χ" }, { char: "Ψ" }, { char: "Ω" }],
    ],
  },
  operators: {
    name: "Operators",
    icon: "∑",
    keys: [
      [{ char: "+" }, { char: "−" }, { char: "×" }, { char: "÷" }, { char: "±" }, { char: "∓" }, { char: "·" }, { char: "∘" }, { char: "⊕" }, { char: "⊗" }],
      [{ char: "∑" }, { char: "∏" }, { char: "∫" }, { char: "∬" }, { char: "∭" }, { char: "∮" }, { char: "∂" }, { char: "∇" }, { char: "√" }, { char: "∛" }],
      [{ char: "!" }, { char: "‖" }, { char: "⌊" }, { char: "⌋" }, { char: "⌈" }, { char: "⌉" }, { char: "⟨" }, { char: "⟩" }, { char: "†" }, { char: "‡" }],
    ],
  },
  relations: {
    name: "Relations",
    icon: "≡",
    keys: [
      [{ char: "=" }, { char: "≠" }, { char: "≈" }, { char: "≡" }, { char: "≅" }, { char: "∼" }, { char: "≃" }, { char: "≐" }, { char: "≜" }, { char: "≝" }],
      [{ char: "<" }, { char: ">" }, { char: "≤" }, { char: "≥" }, { char: "≪" }, { char: "≫" }, { char: "≺" }, { char: "≻" }, { char: "⊂" }, { char: "⊃" }],
      [{ char: "∈" }, { char: "∉" }, { char: "⊆" }, { char: "⊇" }, { char: "⊊" }, { char: "⊋" }, { char: "∝" }, { char: "⊥" }, { char: "∥" }, { char: "∦" }],
    ],
  },
  logic: {
    name: "Logic & Sets",
    icon: "∀",
    keys: [
      [{ char: "∀" }, { char: "∃" }, { char: "∄" }, { char: "¬" }, { char: "∧" }, { char: "∨" }, { char: "⊻" }, { char: "⊼" }, { char: "⊽" }],
      [{ char: "→" }, { char: "←" }, { char: "↔" }, { char: "⇒" }, { char: "⇐" }, { char: "⇔" }, { char: "⊢" }, { char: "⊨" }, { char: "⊬" }],
      [{ char: "∅" }, { char: "∪" }, { char: "∩" }, { char: "∖" }, { char: "△" }, { char: "∁" }, { char: "℘" }, { char: "⊤" }, { char: "⊥" }],
    ],
  },
  arrows: {
    name: "Arrows",
    icon: "→",
    keys: [
      [{ char: "→" }, { char: "←" }, { char: "↑" }, { char: "↓" }, { char: "↔" }, { char: "↕" }, { char: "↗" }, { char: "↘" }, { char: "↙" }, { char: "↖" }],
      [{ char: "⇒" }, { char: "⇐" }, { char: "⇑" }, { char: "⇓" }, { char: "⇔" }, { char: "⇕" }, { char: "↦" }, { char: "↤" }, { char: "↩" }, { char: "↪" }],
      [{ char: "⟶" }, { char: "⟵" }, { char: "⟹" }, { char: "⟸" }, { char: "⟺" }, { char: "↻" }, { char: "↺" }, { char: "⇀" }, { char: "⇁" }],
    ],
  },
  misc: {
    name: "Constants & Misc",
    icon: "∞",
    keys: [
      [{ char: "∞" }, { char: "ℵ" }, { char: "ℶ" }, { char: "ℏ" }, { char: "ℓ" }, { char: "℘" }, { char: "ℑ" }, { char: "ℜ" }, { char: "℧" }],
      [{ char: "ℕ" }, { char: "ℤ" }, { char: "ℚ" }, { char: "ℝ" }, { char: "ℂ" }, { char: "ℍ" }, { char: "𝔽" }, { char: "𝕜" }],
      [{ char: "⁰" }, { char: "¹" }, { char: "²" }, { char: "³" }, { char: "⁴" }, { char: "ⁿ" }, { char: "₀" }, { char: "₁" }, { char: "₂" }, { char: "ₙ" }],
    ],
  },
};

const LAYOUT_KEYS = Object.keys(LAYOUTS);

// ═══════ COMPONENT ═══════

export default function KeyboardPage() {
  const [activeLayout, setActiveLayout] = useState("greek_lower");
  const [buffer, setBuffer] = useState("");
  const [lastKey, setLastKey] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const layout = LAYOUTS[activeLayout];

  const handleKeyPress = useCallback((char: string) => {
    setBuffer((prev) => prev + char);
    setLastKey(char);
    setTimeout(() => setLastKey(null), 200);
    // Keep textarea focused
    textareaRef.current?.focus();
  }, []);

  const handleCopyAll = useCallback(async () => {
    if (!buffer) return;
    try {
      await navigator.clipboard.writeText(buffer);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = buffer;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
  }, [buffer]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-10">
        {/* Header */}
        <div className="mb-4">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">← Home</Link>
        </div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div className="font-glyph text-5xl text-primary/20 mb-3 select-none" aria-hidden>⌨ α→∞</div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Math Keyboard</h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            Click any symbol to add it to your buffer. Copy individual characters or the entire expression.
          </p>
        </motion.div>

        {/* Output buffer */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl border border-border bg-card p-4 mb-6 card-glow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Output</span>
            <div className="flex gap-2">
              {buffer && (
                <>
                  <button
                    onClick={handleCopyAll}
                    className="rounded-md border border-border bg-secondary/60 px-3 py-1 text-xs text-secondary-foreground hover:bg-secondary transition-colors"
                  >
                    Copy All ⧉
                  </button>
                  <button
                    onClick={() => setBuffer("")}
                    className="rounded-md border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                  >
                    Clear
                  </button>
                </>
              )}
            </div>
          </div>
          <textarea
            ref={textareaRef}
            value={buffer}
            onChange={(e) => setBuffer(e.target.value)}
            placeholder="Click symbols below to build your expression…"
            className="w-full bg-transparent font-glyph text-xl md:text-2xl text-foreground placeholder:text-muted-foreground/40 resize-none outline-none min-h-[60px]"
            rows={2}
          />
          {buffer && (
            <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-border">
              {Array.from(buffer).map((char, i) => (
                <CopyButton key={`${char}-${i}`} value={char} size="sm" showValue />
              ))}
            </div>
          )}
        </motion.div>

        {/* Layout selector */}
        <div className="flex flex-wrap gap-2 mb-4">
          {LAYOUT_KEYS.map((key) => {
            const l = LAYOUTS[key];
            return (
              <button
                key={key}
                onClick={() => setActiveLayout(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeLayout === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                <span className="font-glyph">{l.icon}</span> {l.name}
              </button>
            );
          })}
        </div>

        {/* Keyboard */}
        <motion.div
          key={activeLayout}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-border bg-card p-4 md:p-6 card-glow"
        >
          <div className="space-y-2">
            {layout.keys.map((row, ri) => (
              <div key={ri} className="flex flex-wrap gap-1.5 justify-center">
                {row.map((key) => {
                  const isActive = lastKey === key.char;
                  return (
                    <button
                      key={key.char + (key.label || "")}
                      onClick={() => handleKeyPress(key.char)}
                      title={key.label || key.char}
                      className={`group relative flex flex-col items-center justify-center rounded-lg border transition-all duration-150 active:scale-90
                        ${isActive
                          ? "border-primary bg-primary/10 scale-95"
                          : "border-border bg-secondary/40 hover:border-primary/40 hover:bg-secondary"
                        }
                        ${key.width ? `w-${key.width * 12}` : "w-11 md:w-12"} h-11 md:h-12`}
                    >
                      <span className="font-glyph text-lg md:text-xl text-foreground leading-none">
                        {key.char}
                      </span>
                      {key.label && (
                        <span className="text-[7px] text-muted-foreground mt-0.5 leading-none opacity-0 group-hover:opacity-100 transition-opacity">
                          {key.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick actions */}
        <div className="mt-6 flex flex-wrap gap-2">
          <span className="text-xs text-muted-foreground self-center mr-2">Quick insert:</span>
          {["→", "∈", "∀", "∃", "≤", "≥", "≠", "∞", "∂", "∫", "∑", "∏", "√", "π"].map((s) => (
            <button
              key={s}
              onClick={() => handleKeyPress(s)}
              className="rounded-md border border-border bg-secondary/30 px-2.5 py-1 font-glyph text-sm text-foreground hover:bg-secondary hover:border-primary/30 transition-all active:scale-90"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-4xl px-4 py-10 text-center">
          <div className="font-glyph text-3xl text-primary/30 mb-3 select-none" aria-hidden>α → ∞</div>
          <p className="text-muted-foreground mb-6 text-sm max-w-lg mx-auto">
            Type math beautifully. Every symbol from GeekToMe, ready for your documents.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/symbols" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Symbol Library
            </Link>
            <Link to="/alphabet" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Greek Letters
            </Link>
            <Link to="/timeline" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Timeline
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
