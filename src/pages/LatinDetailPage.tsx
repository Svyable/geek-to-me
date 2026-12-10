import AtlasBacklinks from "@/components/AtlasBacklinks";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getLatinBySlug, latinLetters, getLatinCategoryColor } from "@/data/latinLetters";
import { CodeReferencePanel } from "@/components/CodeReferencePanel";

export default function LatinDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const letter = getLatinBySlug(slug ?? "");

  if (!letter) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Letter not found</p>
          <Link to="/latin" className="text-primary hover:underline">Back to Latin alphabet</Link>
        </div>
      </main>
    );
  }

  const idx = latinLetters.findIndex((l) => l.slug === slug);
  const prev = idx > 0 ? latinLetters[idx - 1] : null;
  const next = idx < latinLetters.length - 1 ? latinLetters[idx + 1] : null;
  const section = "rounded-xl border border-border bg-card p-6 card-glow mb-6";

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10">
        {/* Nav */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/latin" className="text-sm text-muted-foreground hover:text-primary transition-colors">← All Latin letters</Link>
          <div className="flex gap-3 text-sm">
            {prev && <Link to={`/latin/${prev.slug}`} className="text-muted-foreground hover:text-primary transition-colors">← {prev.name}</Link>}
            {next && <Link to={`/latin/${next.slug}`} className="text-muted-foreground hover:text-primary transition-colors">{next.name} →</Link>}
          </div>
        </div>

        <AtlasBacklinks path={"/latin/"+slug}/>
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl border border-border bg-card p-8 card-glow mb-8">
          <div className="text-center mb-6">
            <div className="flex items-baseline justify-center gap-4 mb-4">
              <span className="font-glyph text-8xl text-glyph">{letter.upper}</span>
              <span className="font-glyph text-6xl text-muted-foreground">{letter.lower}</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">{letter.name}</h1>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-foreground/90 ${getLatinCategoryColor(letter.category)} bg-opacity-20`}>
              {letter.category}
            </span>
          </div>
          {letter.variants && letter.variants.length > 0 && (
            <div className="text-center mt-3">
              <span className="text-xs text-muted-foreground">Variants: </span>
              {letter.variants.map(v => (
                <span key={v} className="font-glyph text-sm text-primary mx-1">{v}</span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Code References — Upper and Lower */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 }}>
          <CodeReferencePanel
            char={letter.upper}
            unicodeCodepoint={letter.codes.upper.unicodeCodepoint}
            hexCode={letter.codes.upper.hexCode}
            decCode={letter.codes.upper.decCode}
            utf8Bytes={letter.codes.upper.utf8Bytes}
            latexCode={letter.codes.upper.latex}
            htmlEntity={letter.codes.upper.htmlEntity}
            leanCode={letter.codes.upper.lean}
            mathJaxCode={letter.codes.upper.mathJax}
          />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <CodeReferencePanel
            char={letter.lower}
            unicodeCodepoint={letter.codes.lower.unicodeCodepoint}
            hexCode={letter.codes.lower.hexCode}
            decCode={letter.codes.lower.decCode}
            utf8Bytes={letter.codes.lower.utf8Bytes}
            latexCode={letter.codes.lower.latex}
            htmlEntity={letter.codes.lower.htmlEntity}
            leanCode={letter.codes.lower.lean}
            mathJaxCode={letter.codes.lower.mathJax}
          />
        </motion.div>

        {/* Overview */}
        <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }} className={section}>
          <h2 className="text-lg font-semibold text-foreground mb-3">Overview</h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">{letter.description}</p>
          {letter.confusionWarning && (
            <div className="mt-4 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3">
              <p className="text-xs font-medium text-destructive">⚠ Confusion Warning</p>
              <p className="text-xs text-secondary-foreground mt-1">{letter.confusionWarning}</p>
            </div>
          )}
        </motion.section>

        {/* Uses by Domain */}
        {letter.uses.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">Uses by Domain</h2>
            <div className="space-y-3">
              {letter.uses.map((use, i) => (
                <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-secondary/20 border border-border">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider w-28 shrink-0 mt-0.5">{use.domain}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{use.meaning}</div>
                    <code className="text-xs text-muted-foreground font-glyph mt-0.5 block">{use.example}</code>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Historical Notes */}
        {letter.history.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">📜 History</h2>
            <div className="space-y-4">
              {letter.history.map((h, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary shrink-0 mt-1" />
                    {i < letter.history.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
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

        {/* Equations */}
        {letter.equations.length > 0 && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={section}>
            <h2 className="text-lg font-semibold text-foreground mb-4">Famous Equations</h2>
            <div className="space-y-6">
              {letter.equations.map((eq, i) => (
                <div key={i}>
                  <h3 className="text-sm font-semibold text-primary mb-2">{eq.name}</h3>
                  <div className="bg-formula rounded-lg px-4 py-3 font-glyph text-base mb-3 text-center">{eq.equation}</div>
                  <p className="text-sm text-secondary-foreground mb-3">{eq.description}</p>
                  <div className="space-y-2 rounded-lg bg-secondary/30 border border-border p-4">
                    {eq.symbols.map((sym) => (
                      <div key={sym.symbol} className="flex items-start gap-3 text-xs">
                        <span className="font-glyph text-sm text-primary min-w-[4rem] text-right shrink-0">{sym.symbol}</span>
                        <span className="text-secondary-foreground">{sym.meaning}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
}
