import AtlasBacklinks from "@/components/AtlasBacklinks";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { greekLetters } from "@/data/greekLetters";
import { DomainTag, FormulaBlock, AudioButton } from "@/components/LetterDetail";
import { CopyPalette } from "@/components/CopyButton";

export default function LetterPage() {
  const { slug } = useParams<{ slug: string }>();
  const letter = greekLetters.find((l) => l.slug === slug);

  if (!letter) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Letter not found</p>
          <Link to="/alphabet" className="text-primary hover:underline">Back to alphabet</Link>
        </div>
      </main>
    );
  }

  const idx = greekLetters.findIndex((l) => l.slug === slug);
  const prev = idx > 0 ? greekLetters[idx - 1] : null;
  const next = idx < greekLetters.length - 1 ? greekLetters[idx + 1] : null;

  const section = "rounded-xl border border-border bg-card p-6 card-glow mb-6";

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-4 py-10">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/alphabet" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            ← All letters
          </Link>
          <div className="flex gap-3 text-sm">
            {prev && (
              <Link to={`/letter/${prev.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                ← {prev.nameEn}
              </Link>
            )}
            {next && (
              <Link to={`/letter/${next.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                {next.nameEn} →
              </Link>
            )}
          </div>
        </div>

        <AtlasBacklinks path={"/letter/"+slug}/>
        {/* Hero card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-card p-8 card-glow mb-8"
        >
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-6 mb-2">
              <div>
                <div className="font-glyph text-7xl text-glyph">{letter.upperChar}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">Upper</div>
              </div>
              <div>
                <div className="font-glyph text-5xl text-glyph-muted">{letter.lowerChar}</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">Lower</div>
              </div>
              {letter.cursiveForm && (
                <div>
                  <div className="text-5xl text-primary/70">{letter.cursiveForm}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">Italic</div>
                </div>
              )}
            </div>
            {letter.variants && (
              <div className="text-sm text-muted-foreground mt-2">
                Variants: <span className="font-glyph">{letter.variants}</span>
              </div>
            )}
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground capitalize">{letter.nameEn}</h1>
            <div className="flex items-center justify-center gap-3 mt-2 text-sm">
              <span className="text-muted-foreground">/{letter.ipa}/</span>
              <span className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground text-xs font-medium">
                {letter.phoneticHint}
              </span>
            </div>
          </div>

          <div className="flex justify-center mb-6">
            <AudioButton letter={letter} />
          </div>

          {/* Copy palette */}
          <div className="flex justify-center mb-4">
            <CopyPalette
              items={[
                { value: letter.upperChar, label: "Upper" },
                { value: letter.lowerChar, label: "Lower" },
                ...(letter.cursiveForm ? [{ value: letter.cursiveForm, label: "Italic" }] : []),
                { value: letter.latexCode, label: "LaTeX" },
                { value: letter.htmlEntity, label: "HTML" },
                { value: letter.unicodeHex, label: "Unicode" },
              ]}
            />
          </div>

          {/* Domain tags */}
          <div className="flex flex-wrap gap-2 justify-center">
            {letter.domainTags.map((tag) => (
              <DomainTag key={tag} tag={tag} />
            ))}
          </div>
        </motion.div>

        {/* Description */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.4 }}
          className={section}
        >
          <h2 className="text-lg font-semibold text-foreground mb-3">Overview</h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">{letter.description}</p>

          {letter.confusionWarning && (
            <div className="mt-4 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3">
              <p className="text-xs font-medium text-destructive">⚠ Confusion Warning</p>
              <p className="text-xs text-secondary-foreground mt-1">{letter.confusionWarning}</p>
            </div>
          )}

          {letter.historicalNote && (
            <div className="mt-4 rounded-lg bg-primary/5 border border-primary/10 px-4 py-3">
              <p className="text-xs font-medium text-primary">📜 Historical Note</p>
              <p className="text-xs text-secondary-foreground mt-1">{letter.historicalNote}</p>
            </div>
          )}
        </motion.section>

        {/* Latin equivalents */}
        {letter.latinEquivalents.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className={section}
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">Latin Equivalents</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {letter.latinEquivalents.map((lat) => (
                <div key={lat.char} className="rounded-lg bg-secondary/40 border border-border p-4">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-glyph text-3xl text-glyph">{lat.char}</span>
                    <span className="text-sm text-muted-foreground">{lat.name}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {lat.stemUses.map((use) => (
                      <li key={use} className="flex items-start gap-2 text-xs text-secondary-foreground">
                        <span className="text-primary mt-0.5">›</span>
                        {use}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Typical uses */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className={section}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Typical Uses in STEM</h2>
          <ul className="space-y-2">
            {letter.typicalUses.map((use) => (
              <li key={use} className="flex items-start gap-2 text-sm text-secondary-foreground">
                <span className="text-primary mt-0.5">›</span>
                {use}
              </li>
            ))}
          </ul>
        </motion.section>

        {/* Equation breakdowns */}
        {letter.equationBreakdowns.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className={section}
          >
            <h2 className="text-lg font-semibold text-foreground mb-4">Equation Breakdown</h2>
            <div className="space-y-6">
              {letter.equationBreakdowns.map((eq, i) => (
                <div key={i}>
                  <div className="bg-formula rounded-lg px-4 py-3 font-glyph text-base mb-3 text-center">
                    {eq.equation}
                  </div>
                  <p className="text-sm text-secondary-foreground mb-3">{eq.description}</p>
                  <div className="space-y-2 rounded-lg bg-secondary/30 border border-border p-4">
                    {eq.symbols.map((sym) => (
                      <div key={sym.symbol} className="flex items-start gap-3 text-xs">
                        <span className="font-glyph text-sm text-primary min-w-[3rem] text-right shrink-0">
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

        {/* Formula examples */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className={section}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Formula Gallery</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {letter.formulaExamples.map((formula) => (
              <FormulaBlock key={formula} formula={formula} />
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
