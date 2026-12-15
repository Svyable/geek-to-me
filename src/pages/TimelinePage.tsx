import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import MathHistory from "@/components/MathHistory";
import { greekLetters } from "@/data/greekLetters";
import { mathSymbols } from "@/data/mathSymbols";
import { latinLetters } from "@/data/latinLetters";

// ═══════ BUILD UNIFIED TIMELINE ═══════

interface TimelineEntry {
  year: string;
  sortYear: number;
  event: string;
  person?: string;
  symbol: string;
  symbolName: string;
  link: string;
  source: "greek" | "math" | "latin";
  color: string;
}

function parseYear(y: string | number): number {
  const s = String(y);
  const match = s.match(/-?\d+/);
  if (!match) return 0;
  let num = parseInt(match[0]);
  if (/BCE|BC/i.test(s)) num = -Math.abs(num);
  return num;
}

function buildTimeline(): TimelineEntry[] {
  const entries: TimelineEntry[] = [];

  for (const letter of greekLetters) {
    for (const t of letter.timeline) {
      entries.push({
        year: t.year, sortYear: parseYear(t.year), event: t.event, person: t.person,
        symbol: letter.lowerChar, symbolName: letter.nameEn,
        link: `/letter/${letter.slug}`, source: "greek", color: "hsl(var(--primary))",
      });
    }
  }

  for (const sym of mathSymbols) {
    for (const h of sym.history) {
      entries.push({
        year: String(h.year), sortYear: parseYear(h.year), event: h.context, person: h.person,
        symbol: sym.char, symbolName: sym.name,
        link: `/symbol/${sym.slug}`, source: "math", color: "hsl(187 60% 55%)",
      });
    }
  }

  for (const lat of latinLetters) {
    for (const h of lat.history) {
      entries.push({
        year: String(h.year), sortYear: parseYear(h.year), event: h.context, person: h.person,
        symbol: lat.lower, symbolName: lat.name,
        link: `/latin/${lat.slug}`, source: "latin", color: "hsl(210 60% 55%)",
      });
    }
  }

  entries.sort((a, b) => a.sortYear - b.sortYear);
  return entries;
}

// ═══════ ERA HELPERS ═══════

interface Era { label: string; shortLabel: string; range: [number, number]; icon: string; }

const ERAS: Era[] = [
  { label: "Ancient (before 500 CE)", shortLabel: "Ancient", range: [-5000, 500], icon: "🏛️" },
  { label: "Medieval (500–1500)", shortLabel: "Medieval", range: [500, 1500], icon: "📜" },
  { label: "Early Modern (1500–1800)", shortLabel: "Early Modern", range: [1500, 1800], icon: "🔭" },
  { label: "19th Century", shortLabel: "19th C.", range: [1800, 1900], icon: "⚙️" },
  { label: "20th Century", shortLabel: "20th C.", range: [1900, 2000], icon: "🧪" },
  { label: "21st Century", shortLabel: "21st C.", range: [2000, 2100], icon: "🤖" },
];

const SOURCE_FILTERS = [
  { key: "all" as const, label: "All", icon: "◉" },
  { key: "greek" as const, label: "Greek", icon: "α" },
  { key: "math" as const, label: "Math", icon: "∑" },
  { key: "latin" as const, label: "Latin", icon: "x" },
];

// ═══════ COMPONENT ═══════

export default function TimelinePage() {
  const allEntries = useMemo(() => buildTimeline(), []);
  const [sourceFilter, setSourceFilter] = useState<"all" | "greek" | "math" | "latin">("all");
  const [selectedEra, setSelectedEra] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let items = allEntries;
    if (sourceFilter !== "all") items = items.filter((e) => e.source === sourceFilter);
    if (selectedEra) {
      const era = ERAS.find((e) => e.label === selectedEra);
      if (era) items = items.filter((e) => e.sortYear >= era.range[0] && e.sortYear < era.range[1]);
    }
    return items;
  }, [allEntries, sourceFilter, selectedEra]);

  const grouped = useMemo(() => {
    const map = new Map<string, TimelineEntry[]>();
    for (const era of ERAS) {
      const eraEntries = filtered.filter((e) => e.sortYear >= era.range[0] && e.sortYear < era.range[1]);
      if (eraEntries.length > 0) map.set(era.label, eraEntries);
    }
    return map;
  }, [filtered]);

  // Era distribution for progress bar
  const eraDistribution = useMemo(() => {
    return ERAS.map((era) => ({
      ...era,
      count: allEntries.filter((e) => e.sortYear >= era.range[0] && e.sortYear < era.range[1]).length,
    }));
  }, [allEntries]);

  const earliest = allEntries.length > 0 ? allEntries[0] : null;
  const latest = allEntries.length > 0 ? allEntries[allEntries.length - 1] : null;

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="relative border-b border-border bg-card/50 overflow-hidden">
        {/* Floating glyphs */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {["α", "Σ", "∫", "∂", "π", "∞", "∇"].map((g, i) => (
            <motion.span
              key={g}
              className="absolute font-glyph text-primary/[0.03]"
              style={{ fontSize: `${40 + i * 14}px`, left: `${8 + i * 12}%`, top: `${15 + (i % 3) * 25}%` }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              {g}
            </motion.span>
          ))}
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-12">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-6 inline-block">
            ← Home
          </Link>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            {/* Brand mark */}
            <div className="font-glyph text-5xl md:text-6xl text-primary/20 mb-4 select-none" aria-hidden>
              α → ∞
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              The Symbol Timeline
            </h1>
            <Link to="/math-history" className="inline-block my-3 rounded-lg border border-primary px-4 py-2 text-primary">Travel through equations in the mathematical time machine →</Link>
            <p className="text-muted-foreground max-w-2xl leading-relaxed">
              Every symbol you'll encounter in STEM — from <span className="font-glyph text-primary">𝛼</span> to <span className="font-glyph text-primary">∞</span> — traced 
              through history. From Phoenician pictograms to modern machine learning notation.
            </p>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap gap-6 mt-8"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">{allEntries.length}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Events</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">
                {earliest ? earliest.year : "—"} – {latest ? latest.year : "—"}
              </div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Span</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">3</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Alphabets</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">{new Set(allEntries.map(e => e.person).filter(Boolean)).size}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Contributors</div>
            </div>
          </motion.div>

          {/* Era distribution bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <div className="flex rounded-full overflow-hidden h-2 bg-secondary">
              {eraDistribution.map((era) => (
                <motion.div
                  key={era.label}
                  className="h-full cursor-pointer transition-opacity hover:opacity-80"
                  style={{
                    width: `${(era.count / allEntries.length) * 100}%`,
                    backgroundColor: era.label === selectedEra ? "hsl(var(--primary))" : `hsl(var(--primary) / ${0.2 + (ERAS.indexOf(era) / ERAS.length) * 0.6})`,
                  }}
                  title={`${era.shortLabel}: ${era.count} events`}
                  onClick={() => setSelectedEra(selectedEra === era.label ? null : era.label)}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.4 + ERAS.indexOf(era) * 0.08, duration: 0.4 }}
                />
              ))}
            </div>
            <div className="flex justify-between mt-1.5">
              {eraDistribution.map((era) => (
                <button
                  key={era.label}
                  onClick={() => setSelectedEra(selectedEra === era.label ? null : era.label)}
                  className={`text-[9px] font-medium transition-colors ${
                    selectedEra === era.label ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {era.icon} {era.shortLabel}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <MathHistory />

      {/* Filters */}
      <div className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-3 flex flex-wrap gap-2 items-center">
          <span className="text-xs text-muted-foreground uppercase tracking-widest mr-2">Source:</span>
          {SOURCE_FILTERS.map((sf) => (
            <button
              key={sf.key}
              onClick={() => setSourceFilter(sf.key)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all flex items-center gap-1.5 ${
                sourceFilter === sf.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <span className="font-glyph">{sf.icon}</span> {sf.label}
            </button>
          ))}

          {(sourceFilter !== "all" || selectedEra) && (
            <button
              onClick={() => { setSourceFilter("all"); setSelectedEra(null); }}
              className="ml-auto text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Clear filters ×
            </button>
          )}
        </div>
      </div>

      {/* Results summary */}
      <div className="mx-auto max-w-4xl px-4 pt-6 pb-2">
        <p className="text-sm text-muted-foreground">
          Showing <span className="text-foreground font-medium">{filtered.length}</span> of {allEntries.length} events
          {selectedEra && <span> in <span className="text-primary">{selectedEra}</span></span>}
          {sourceFilter !== "all" && <span> from <span className="text-primary">{sourceFilter}</span> alphabet</span>}
        </p>
      </div>

      {/* Timeline */}
      <div className="mx-auto max-w-4xl px-4 py-6">
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="font-glyph text-5xl text-muted-foreground/30 mb-4">∅</div>
            <p className="text-muted-foreground mb-4">No events match this filter.</p>
            <button
              onClick={() => { setSourceFilter("all"); setSelectedEra(null); }}
              className="text-sm text-primary hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        {Array.from(grouped.entries()).map(([eraLabel, entries]) => {
          const era = ERAS.find((e) => e.label === eraLabel);
          return (
            <div key={eraLabel} className="mb-14">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-6 sticky top-14 z-10 bg-background/90 backdrop-blur-md py-3 border-b border-border"
              >
                <span className="text-xl">{era?.icon}</span>
                <h2 className="text-lg font-bold text-foreground">
                  {eraLabel}
                </h2>
                <span className="text-sm font-normal text-muted-foreground">
                  {entries.length} events
                </span>
                {/* Mini source breakdown */}
                <div className="ml-auto flex gap-2">
                  {(["greek", "math", "latin"] as const).map((src) => {
                    const count = entries.filter((e) => e.source === src).length;
                    if (count === 0) return null;
                    return (
                      <span key={src} className="text-[10px] text-muted-foreground font-mono">
                        {src === "greek" ? "α" : src === "math" ? "∑" : "x"}:{count}
                      </span>
                    );
                  })}
                </div>
              </motion.div>

              {/* Vertical line */}
              <div className="relative pl-10 md:pl-14">
                <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-border to-border" />

                {entries.map((entry, i) => (
                  <motion.div
                    key={`${entry.symbol}-${entry.year}-${i}`}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-30px" }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                    className="relative mb-6 group"
                  >
                    {/* Dot on line */}
                    <div
                      className="absolute -left-[1.65rem] md:-left-[2.15rem] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-background transition-all group-hover:scale-125"
                      style={{ backgroundColor: entry.color }}
                    />

                    <Link
                      to={entry.link}
                      className="block rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/50 card-glow hover:card-glow-hover"
                    >
                      <div className="flex items-start gap-4">
                        <div className="shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center font-glyph text-2xl text-glyph group-hover:scale-110 transition-transform">
                          {entry.symbol}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="text-xs font-bold text-primary font-mono">{entry.year}</span>
                            <span className="text-xs text-muted-foreground">·</span>
                            <span className="text-sm font-semibold text-foreground">{entry.symbolName}</span>
                            <span
                              className={`text-[10px] rounded-full px-2 py-0.5 font-medium ${
                                entry.source === "greek"
                                  ? "bg-primary/10 text-primary"
                                  : entry.source === "math"
                                  ? "bg-accent/10 text-accent"
                                  : "bg-secondary text-secondary-foreground"
                              }`}
                            >
                              {entry.source}
                            </span>
                          </div>

                          <p className="text-sm text-secondary-foreground leading-relaxed">{entry.event}</p>

                          {entry.person && (
                            <p className="text-xs text-muted-foreground mt-1.5 italic">
                              — {entry.person}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <div className="font-glyph text-3xl text-primary/30 mb-3 select-none" aria-hidden>
            α → ∞
          </div>
          <p className="text-muted-foreground mb-6 text-sm max-w-lg mx-auto">
            348+ math symbols, 24 Greek letters, and the iconic equations that shaped human knowledge — with pronunciations, history, and real-world breakdowns.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/alphabet" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Greek Letters
            </Link>
            <Link to="/symbols" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Math Symbols
            </Link>
            <Link to="/latin" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Latin Letters
            </Link>
            <Link to="/quiz" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              Quiz
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
