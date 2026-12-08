import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { latinLetters, latinCategories, getLatinCategoryColor, type LatinCategory } from "@/data/latinLetters";
import { useI18n } from "@/i18n/I18nContext";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.02 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.3 } } };

export default function LatinPage() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<LatinCategory | null>(null);

  const filtered = useMemo(() => {
    return latinLetters.filter((l) => {
      const q = search.toLowerCase();
      const matchSearch = !q || l.name.toLowerCase().includes(q) || l.lower.includes(search) || l.upper.includes(search) ||
        l.description.toLowerCase().includes(q) || l.uses.some(u => u.domain.toLowerCase().includes(q) || u.meaning.toLowerCase().includes(q));
      const matchCat = !activeCategory || l.category === activeCategory;
      return matchSearch && matchCat;
    });
  }, [search, activeCategory]);

  return (
    <main className="min-h-screen bg-background">
      <div className="relative mx-auto max-w-6xl px-4 py-10">
        <div className="mb-4">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("common.backToHome")}</Link>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">
            {t("latinPage.title")}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("latinPage.subtitle")}
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { num: latinLetters.length.toString(), label: t("latinPage.letters") },
            { num: latinCategories.length.toString(), label: t("latinPage.categories") },
            { num: latinLetters.reduce((n, l) => n + l.uses.length, 0).toString(), label: t("latinPage.uses") },
            { num: latinLetters.reduce((n, l) => n + l.equations.length, 0).toString(), label: t("latinPage.equations") },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center card-glow">
              <div className="text-2xl font-bold text-primary font-glyph">{s.num}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filters */}
        <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-md py-4 mb-6 border-b border-border">
          <input
            type="text"
            placeholder={t("latinPage.searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 mb-3"
          />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${!activeCategory ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
            >
              {t("common.all")}
            </button>
            {latinCategories.map((cat) => (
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

        <p className="text-sm text-muted-foreground mb-4">
          {t("latinPage.showingOf", { filtered: filtered.length, total: latinLetters.length })}
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          key={`${activeCategory}-${search}`}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        >
          {filtered.map((letter, i) => (
            <motion.div key={letter.slug} variants={item}>
              <Link
                to={`/latin/${letter.slug}`}
                className="group relative flex flex-col items-center justify-center rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover min-h-[160px]"
                style={{ animationDelay: `${i * 20}ms` }}
              >
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden rounded-xl" aria-hidden>
                  <span className="font-glyph text-[6rem] text-primary/[0.04] transition-transform duration-500 group-hover:scale-110">
                    {letter.upper}
                  </span>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-glyph text-4xl text-glyph transition-transform duration-300 group-hover:scale-110 leading-none">{letter.upper}</span>
                    <span className="font-glyph text-2xl text-muted-foreground">{letter.lower}</span>
                  </div>
                  <div className="text-sm font-medium text-foreground mt-1">{letter.name}</div>
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-foreground/90 ${getLatinCategoryColor(letter.category)} bg-opacity-20`}>
                    {letter.category}
                  </span>
                  <div className="text-[10px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity line-clamp-1">
                    {letter.uses[0]?.meaning}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="font-glyph text-5xl text-muted-foreground/30 mb-4">∅</div>
            <p className="text-muted-foreground mb-4">{t("latinPage.noMatch")}</p>
            <button onClick={() => { setSearch(""); setActiveCategory(null); }} className="text-sm text-primary hover:underline">
              {t("latinPage.resetFilters")}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
