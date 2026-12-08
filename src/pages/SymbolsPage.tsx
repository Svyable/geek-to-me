import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { allMathSymbols, symbolCategories, type SymbolCategory, getCategoryColor } from "@/data/mathSymbols";
import { SymbolCard } from "@/components/SymbolCard";
import { useI18n } from "@/i18n/I18nContext";
import { useFavorites } from "@/hooks/useFavorites";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.02 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export default function SymbolsPage() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<SymbolCategory | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "compact">("grid");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const filtered = useMemo(() => {
    return allMathSymbols.filter((s) => {
      const q = search.toLowerCase();
      const matchSearch = !q || s.name.toLowerCase().includes(q) || s.char.includes(search) ||
        s.description.toLowerCase().includes(q) || s.domainTags.some((t) => t.toLowerCase().includes(q));
      const matchCat = !activeCategory || s.category === activeCategory;
      const matchFav = !showFavoritesOnly || favorites.includes(s.slug);
      return matchSearch && matchCat && matchFav;
    });
  }, [search, activeCategory, showFavoritesOnly, favorites]);

  const totalEquations = allMathSymbols.reduce((n, s) => n + s.equations.length, 0);
  const totalHistory = allMathSymbols.reduce((n, s) => n + s.history.length, 0);

  return (
    <main className="min-h-screen bg-background">
      {/* Floating bg */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {["∫", "∑", "∂", "∇", "∞", "√", "≈"].map((g, i) => (
          <motion.span
            key={g}
            className="absolute font-glyph text-primary/[0.03]"
            style={{ fontSize: `${50 + i * 18}px`, left: `${5 + i * 13}%`, top: `${10 + (i % 3) * 30}%` }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            {g}
          </motion.span>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-10">
        {/* Header */}
        <div className="mb-4">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("common.backToHome")}</Link>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="font-glyph text-6xl md:text-7xl text-primary/20 mb-4 select-none" aria-hidden>
            {t("symbolsPage.heroGlyph")}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            {t("symbolsPage.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("symbolsPage.subtitle")}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { num: allMathSymbols.length.toString(), label: t("symbolsPage.symbols") },
            { num: symbolCategories.length.toString(), label: t("symbolsPage.categories") },
            { num: totalEquations.toString(), label: t("symbolsPage.equations") },
            { num: totalHistory.toString(), label: t("symbolsPage.historicalNotes") },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center card-glow">
              <div className="text-2xl font-bold text-primary font-glyph">{s.num}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filters */}
        <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md py-4 mb-6 border-b border-border">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <input
              type="text"
              placeholder={t("symbolsPage.searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${showFavoritesOnly ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
              >
                ★ {favorites.length}
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
              >
                {t("common.grid")}
              </button>
              <button
                onClick={() => setViewMode("compact")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${viewMode === "compact" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
              >
                {t("common.compact")}
              </button>
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mt-3">
            <button
              onClick={() => setActiveCategory(null)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${!activeCategory ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
            >
              {t("common.all")}
            </button>
            {symbolCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-muted-foreground mb-4">
          {t("symbolsPage.showingOf", { filtered: filtered.length, total: allMathSymbols.length })}
        </p>

        {/* Grid view */}
        {viewMode === "grid" ? (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            key={`grid-${activeCategory}-${search}`}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {filtered.map((sym, i) => (
              <motion.div key={sym.slug} variants={item}>
                <SymbolCard symbol={sym} index={i} isFavorite={isFavorite(sym.slug)} onToggleFavorite={() => toggleFavorite(sym.slug)} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            key={`compact-${activeCategory}-${search}`}
            className="space-y-1"
          >
            {filtered.map((sym, i) => (
              <motion.div key={sym.slug} variants={item}>
                <Link
                  to={`/symbol/${sym.slug}`}
                  className="flex items-center gap-4 rounded-lg border border-border bg-card px-4 py-3 transition-all hover:border-primary/40 hover:bg-card/80"
                >
                  <span className="font-glyph text-2xl text-glyph w-10 text-center shrink-0">{sym.char}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-foreground">{sym.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{sym.description.slice(0, 80)}…</div>
                  </div>
                  <span className={`hidden sm:inline-block rounded-full px-2 py-0.5 text-[10px] font-medium text-foreground/90 ${getCategoryColor(sym.category)} bg-opacity-20 shrink-0`}>
                    {sym.category}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="font-glyph text-5xl text-muted-foreground/30 mb-4">∅</div>
            <p className="text-muted-foreground mb-4">{t("symbolsPage.noMatch")}</p>
            <button onClick={() => { setSearch(""); setActiveCategory(null); }} className="text-sm text-primary hover:underline">
              {t("symbolsPage.resetFilters")}
            </button>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <div className="font-glyph text-3xl text-primary/30 mb-3 select-none" aria-hidden>
            α → ∞
          </div>
          <p className="text-muted-foreground mb-6 text-sm max-w-lg mx-auto">
            {t("symbolsPage.footerTagline")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/alphabet" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              {t("common.greekLetters")}
            </Link>
            <Link to="/timeline" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              {t("common.timeline")}
            </Link>
            <Link to="/latin" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              {t("common.latinLetters")}
            </Link>
            <Link to="/quiz" className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              {t("common.quiz")}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
