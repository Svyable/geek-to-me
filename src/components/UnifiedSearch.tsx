import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { searchAtlas } from "@/lib/atlas";

export default function UnifiedSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchAtlas(query).slice(0,12).map(n=>({type:n.kind,char:n.glyph,name:n.name,slug:n.slug,category:n.domain,description:n.description}));
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => query && setOpen(true)}
          aria-label="Search symbols, letters and meanings"
          placeholder="Search glyphs, letters, LaTeX, meanings…"
          className="w-full h-12 pl-12 pr-10 rounded-full border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setOpen(false); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 mt-2 w-full rounded-xl border border-border bg-card shadow-xl overflow-hidden"
          >
            <div className="max-h-[360px] overflow-y-auto p-2">
              {results.map((r) => (
                <Link
                  key={`${r.type}-${r.slug}`}
                  to={r.type === "symbol" ? `/symbol/${r.slug}` : r.type === "latin" ? `/latin/${r.slug}` : `/letter/${r.slug}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/60 transition-colors group"
                >
                  <span className="font-glyph text-2xl text-primary w-10 text-center shrink-0 group-hover:scale-110 transition-transform">
                    {r.char.split(" ")[0]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-foreground capitalize truncate">
                      {r.name}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {r.category}
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60 shrink-0">
                    {r.type === "symbol" ? "sym" : r.type === "latin" ? "Aa" : "α"}
                  </span>
                </Link>
              ))}
            </div>
            {query.trim() && (
              <div className="border-t border-border px-4 py-2 text-center text-xs text-muted-foreground">
                <Link className="text-primary underline" onClick={()=>setOpen(false)} to={"/universe?q="+encodeURIComponent(query)}>Explore all matches and expressions →</Link>
              </div>
            )}
          </motion.div>
        )}
        {open && query.trim() && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="absolute z-50 mt-2 w-full rounded-xl border border-border bg-card shadow-xl p-6 text-center"
          >
            <span className="font-glyph text-3xl text-muted-foreground/30">∅</span>
            <p className="text-sm text-muted-foreground mt-2">No symbols or letters match "{query}"</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
