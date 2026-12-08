import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { greekLetters, getDomainColor } from "@/data/greekLetters";
import { LetterCard } from "@/components/LetterCard";
import { useState, useMemo } from "react";
import { useI18n } from "@/i18n/I18nContext";

const allDomains = [
  "physics", "math", "stats/ML", "mechanics", "EM",
  "thermo", "chemistry", "CS", "engineering",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
const item = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } },
};

export default function AlphabetPage() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [activeDomains, setActiveDomains] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<"grid" | "compact">("grid");

  const letterStats = [
    { label: t("alphabetPage.letters"), value: "24" },
    { label: t("alphabetPage.domains"), value: "9" },
    { label: t("alphabetPage.formulas"), value: `${greekLetters.reduce((a, l) => a + l.formulaExamples.length, 0)}+` },
    { label: t("alphabetPage.uses"), value: `${greekLetters.reduce((a, l) => a + l.typicalUses.length, 0)}+` },
  ];

  const toggleDomain = (d: string) => {
    setActiveDomains((prev) => {
      const next = new Set(prev);
      next.has(d) ? next.delete(d) : next.add(d);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return greekLetters.filter((l) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        l.nameEn.toLowerCase().includes(q) ||
        l.upperChar.includes(search) ||
        l.lowerChar.includes(search) ||
        l.typicalUses.some((u) => u.toLowerCase().includes(q)) ||
        l.domainTags.some((t) => t.toLowerCase().includes(q));
      const matchesDomain =
        activeDomains.size === 0 ||
        l.domainTags.some((t) => activeDomains.has(t));
      return matchesSearch && matchesDomain;
    });
  }, [search, activeDomains]);

  return (
    <main className="min-h-screen bg-background">
      {/* ═══════ HERO HEADER ═══════ */}
      <div className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-primary/3 to-transparent" />

        {/* Floating background glyphs */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {greekLetters.slice(0, 12).map((l, i) => (
            <motion.span
              key={l.slug}
              className="absolute font-glyph text-primary/[0.03]"
              style={{
                fontSize: `${50 + (i % 4) * 18}px`,
                left: `${5 + i * 8}%`,
                top: `${10 + (i % 3) * 30}%`,
              }}
              animate={{ y: [0, -10, 0], rotate: [0, i % 2 === 0 ? 4 : -4, 0] }}
              transition={{ duration: 5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {l.upperChar}
            </motion.span>
          ))}
        </div>

        <div className="mx-auto max-w-6xl px-4 pt-10 pb-8 relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Link
              to="/"
              className="text-sm text-muted-foreground hover:text-primary transition-colors mb-4 inline-flex items-center gap-1"
            >
              {t("common.backToHome")}
            </Link>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                  {t("alphabetPage.title")}
                </h1>
                <p className="text-muted-foreground mt-2 text-lg">
                  {t("alphabetPage.subtitle")}
                </p>
              </div>

              <div className="font-glyph text-2xl md:text-3xl text-primary/20 tracking-[0.2em] select-none hidden md:block">
                α β γ δ ε ζ η θ
              </div>
            </div>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="flex gap-6 md:gap-10 mb-6"
          >
            {letterStats.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold text-primary font-glyph">{s.value}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ═══════ SEARCH + FILTERS ═══════ */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">🔍</span>
              <input
                type="text"
                placeholder={t("alphabetPage.searchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-border bg-card pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>

            {/* View toggle */}
            <div className="flex gap-1 rounded-lg border border-border bg-card p-0.5">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  viewMode === "grid"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t("common.grid")}
              </button>
              <button
                onClick={() => setViewMode("compact")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  viewMode === "compact"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t("common.compact")}
              </button>
            </div>
          </div>

          {/* Domain filter chips */}
          <div className="flex flex-wrap gap-2 mt-3">
            {allDomains.map((d) => {
              const active = activeDomains.has(d);
              return (
                <button
                  key={d}
                  onClick={() => toggleDomain(d)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                    active
                      ? `${getDomainColor(d)} text-foreground ring-1 ring-primary/40`
                      : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {d}
                </button>
              );
            })}
            {activeDomains.size > 0 && (
              <button
                onClick={() => setActiveDomains(new Set())}
                className="text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-2"
              >
                {t("alphabetPage.clearFilters")}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ═══════ RESULTS INFO ═══════ */}
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-2">
        <AnimatePresence mode="wait">
          <motion.p
            key={filtered.length}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-muted-foreground"
          >
            {filtered.length === greekLetters.length
              ? t("alphabetPage.showingAll")
              : t("alphabetPage.lettersFound", { count: filtered.length })}
            {search && (
              <span>
                {" "}
                {t("alphabetPage.forQuery", { query: search })}
              </span>
            )}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ═══════ LETTER GRID ═══════ */}
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`${viewMode}-${filtered.map((l) => l.slug).join(",")}`}
              variants={container}
              initial="hidden"
              animate="show"
              className={
                viewMode === "grid"
                  ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4"
                  : "grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4"
              }
            >
              {filtered.map((letter, i) =>
                viewMode === "grid" ? (
                  <motion.div key={letter.slug} variants={item}>
                    <LetterCard letter={letter} index={i} />
                  </motion.div>
                ) : (
                  <motion.div key={letter.slug} variants={item}>
                    <Link
                      to={`/letter/${letter.slug}`}
                      className="group flex items-center gap-4 rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 card-glow hover:card-glow-hover"
                    >
                      <div className="flex items-baseline gap-2 min-w-[80px]">
                        <span className="font-glyph text-3xl text-glyph group-hover:scale-110 transition-transform">
                          {letter.upperChar}
                        </span>
                        <span className="font-glyph text-xl text-glyph-muted">{letter.lowerChar}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-sm font-semibold text-foreground capitalize">{letter.nameEn}</span>
                          <span className="text-xs text-muted-foreground">/{letter.ipa}/</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {letter.typicalUses[0]}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1 justify-end max-w-[140px]">
                        {letter.domainTags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium text-foreground/90 ${getDomainColor(tag)} bg-opacity-20`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Link>
                  </motion.div>
                )
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="font-glyph text-5xl text-muted-foreground/30 mb-4">∅</div>
              <p className="text-muted-foreground text-lg font-medium">{t("alphabetPage.noLettersFound")}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {t("alphabetPage.noLettersHint")}
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveDomains(new Set());
                }}
                className="mt-4 text-sm text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
              >
                {t("alphabetPage.resetEverything")}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══════ FOOTER TEASER ═══════ */}
      <section className="border-t border-border bg-gradient-to-b from-secondary/20 to-transparent">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-muted-foreground mb-4">
              {t("alphabetPage.footerHint")}
            </p>
            <div className="font-glyph text-xl text-primary/15 tracking-[0.3em] select-none">
              {greekLetters.map((l) => l.lowerChar).join(" ")}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
