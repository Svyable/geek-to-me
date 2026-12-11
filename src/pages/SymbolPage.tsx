import AtlasBacklinks from "@/components/AtlasBacklinks";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getSymbolBySlug, allMathSymbols, getCategoryColor } from "@/data/mathSymbols";
import { CodeReferencePanel } from "@/components/CodeReferencePanel";
import { CopyButton, CopyPalette } from "@/components/CopyButton";

import { FavoriteButton } from "@/components/FavoriteButton";
import { useFavorites } from "@/hooks/useFavorites";
import { useClipboardTray } from "@/components/ClipboardTray";

export default function SymbolPage() {
  const { slug } = useParams<{ slug: string }>();
  const symbol = getSymbolBySlug(slug ?? "");

  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem } = useClipboardTray();

  if (!symbol) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Symbol not found</p>
          <Link to="/symbols" className="text-primary hover:underline">Back to symbols</Link>
        </div>
      </main>
    );
  }

  const idx = allMathSymbols.findIndex((s) => s.slug === slug);
  const prev = idx > 0 ? allMathSymbols[idx - 1] : null;
  const next = idx < allMathSymbols.length - 1 ? allMathSymbols[idx + 1] : null;
  const section = "rounded-xl border border-border bg-card p-6 card-glow mb-6";

  const relatedSymbols = symbol.relatedSymbols
    .map((rs) => allMathSymbols.find((s) => s.slug === rs))
    .filter(Boolean);

  // Build code reference data from the symbol's char
  const cp = symbol.char.codePointAt(0) ?? 0;
  const hex = cp.toString(16).toUpperCase().padStart(4, "0");
  const encoder = new TextEncoder();
  const utf8Bytes = Array.from(encoder.encode(symbol.char)).map(b => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/symbols" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            ← All symbols
          </Link>
          <div className="flex gap-3 text-sm">
            {prev && (
              <Link to={`/symbol/${prev.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                ← {prev.name}
              </Link>
            )}
            {next && (
              <Link to={`/symbol/${next.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                {next.name} →
              </Link>
            )}
          </div>
        </div>

        <AtlasBacklinks path={"/symbol/"+slug}/>
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="rounded-xl border border-border bg-card p-8 card-glow mb-8">
          <div className="text-center mb-6">
            <div className="font-glyph text-8xl text-glyph mb-4">{symbol.char}</div>
            <div className="flex items-center justify-center gap-2 mb-2">
              <FavoriteButton isFavorite={isFavorite(symbol.slug)} onToggle={() => toggleFavorite(symbol.slug)} size="md" />
              <button
                onClick={() => addItem(symbol.char)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-border bg-card text-sm text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
                title="Add to clipboard tray"
              >
                +
              </button>
            </div>
            <h1 className="text-2xl font-bold text-foreground">{symbol.name}</h1>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-widest">{symbol.unicodeName}</p>
          </div>

          {/* Copy palette */}
          <div className="flex justify-center mb-4">
            <CopyPalette
              items={[
                { value: symbol.char, label: "Symbol" },
                ...(symbol.latexCode ? [{ value: symbol.latexCode, label: "LaTeX" }] : []),
                ...(symbol.htmlEntity ? [{ value: symbol.htmlEntity, label: "HTML" }] : []),
                { value: `U+${hex}`, label: "Unicode" },
                ...(symbol.altForms ? symbol.altForms.map((f) => ({ value: f, label: "Alt" })) : []),
              ]}
            />
          </div>

          <div className="flex flex-wrap gap-2 justify-center mb-4">
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-foreground/90 ${getCategoryColor(symbol.category)} bg-opacity-20`}>
              {symbol.category}
            </span>
            {symbol.domainTags.map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Code Reference Panel */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03, duration: 0.4 }}>
          <CodeReferencePanel
            char={symbol.char}
            unicodeCodepoint={`U+${hex}`}
            hexCode={`0x${hex}`}
            decCode={cp}
            utf8Bytes={utf8Bytes}
            latexCode={symbol.latexCode}
            htmlEntity={symbol.htmlEntity}
          />
        </motion.div>

        {/* Description */}
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.4 }} className={section}>
          <h2 className="text-lg font-semibold text-foreground mb-3">Overview</h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">{symbol.description}</p>
          {symbol.confusionWarning && (
            <div className="mt-4 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3">
              <p className="text-xs font-medium text-destructive">⚠ Confusion Warning</p>
              <p className="text-xs text-secondary-foreground mt-1">{symbol.confusionWarning}</p>
            </div>
          )}
        </motion.section>

        {symbol.references && symbol.references.length > 0 && (
          <section className={section} aria-label="Reading references">
            <h2 className="text-lg font-semibold text-foreground mb-3">Reading references</h2>
            <p className="text-xs text-muted-foreground mb-3">Background sources, not local proof certificates.</p>
            <ul className="space-y-2">
              {symbol.references.map(ref => (
                <li key={ref.url}><a className="text-sm text-primary underline break-words" href={ref.url}>{ref.label}</a></li>
              ))}
            </ul>
          </section>
        )}

        {/* Typical Uses */}
        {symbol.typicalUses.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">Typical Uses</h2>
            <ul className="space-y-2">
              {symbol.typicalUses.map((use) => (
                <li key={use} className="flex items-start gap-2 text-sm text-secondary-foreground">
                  <span className="text-primary mt-0.5">›</span>
                  <span className="font-glyph">{use}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Historical Notes */}
        {symbol.history.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.4 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">📜 Historical Timeline</h2>
            <div className="space-y-4">
              {symbol.history.map((h, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary shrink-0 mt-1" />
                    {i < symbol.history.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                  </div>
                  <div className="pb-4">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm font-semibold text-foreground">{h.person}</span>
                      <span className="text-xs text-primary font-medium">{h.year}</span>
                    </div>
                    <p className="text-xs text-secondary-foreground">{h.context}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Equation Showcases */}
        {symbol.equations.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.4 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">Famous Equations</h2>
            <div className="space-y-6">
              {symbol.equations.map((eq, i) => (
                <div key={i}>
                  <h3 className="text-sm font-semibold text-primary mb-2">{eq.name}</h3>
                  <div className="bg-formula rounded-lg px-4 py-3 font-glyph text-base mb-3 text-center">
                    {eq.equation}
                  </div>
                  <p className="text-sm text-secondary-foreground mb-3">{eq.description}</p>
                  <div className="space-y-2 rounded-lg bg-secondary/30 border border-border p-4">
                    {eq.symbols.map((sym) => (
                      <div key={sym.symbol} className="flex items-start gap-3 text-xs">
                        <span className="font-glyph text-sm text-primary min-w-[4rem] text-right shrink-0">
                          {sym.symbol}
                        </span>
                        <span className="text-secondary-foreground">{sym.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}


        {/* Related Symbols List */}
        {relatedSymbols.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">Related Symbols</h2>
            <div className="flex flex-wrap gap-3">
              {relatedSymbols.map((rs) => rs && (
                <Link
                  key={rs.slug}
                  to={`/symbol/${rs.slug}`}
                  className="flex items-center gap-2 rounded-lg border border-border bg-secondary/40 px-4 py-2 transition-all hover:border-primary/40"
                >
                  <span className="font-glyph text-xl text-glyph">{rs.char}</span>
                  <span className="text-xs text-foreground">{rs.name}</span>
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}
