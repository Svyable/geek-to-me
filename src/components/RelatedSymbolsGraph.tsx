import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { type MathSymbol, allMathSymbols } from "@/data/mathSymbols";

interface Props {
  symbol: MathSymbol;
}

interface Node {
  slug: string;
  char: string;
  name: string;
  x: number;
  y: number;
}

export function RelatedSymbolsGraph({ symbol }: Props) {
  const relatedSymbols = useMemo(() => {
    return symbol.relatedSymbols
      .map((rs) => allMathSymbols.find((s) => s.slug === rs))
      .filter(Boolean) as MathSymbol[];
  }, [symbol]);

  const nodes = useMemo<Node[]>(() => {
    const center: Node = { slug: symbol.slug, char: symbol.char, name: symbol.name, x: 200, y: 150 };
    const related = relatedSymbols.map((rs, i) => {
      const angle = (2 * Math.PI * i) / relatedSymbols.length - Math.PI / 2;
      const radius = 110;
      return {
        slug: rs.slug,
        char: rs.char,
        name: rs.name,
        x: 200 + Math.cos(angle) * radius,
        y: 150 + Math.sin(angle) * radius,
      };
    });
    return [center, ...related];
  }, [symbol, relatedSymbols]);

  if (relatedSymbols.length === 0) return null;

  const center = nodes[0];
  const others = nodes.slice(1);

  return (
    <div className="rounded-xl border border-border bg-card p-6 card-glow mb-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Symbol Network</h2>
      <div className="relative w-full" style={{ height: 300 }}>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
          {/* Edges */}
          {others.map((node) => (
            <motion.line
              key={node.slug}
              x1={center.x}
              y1={center.y}
              x2={node.x}
              y2={node.y}
              stroke="hsl(var(--primary))"
              strokeOpacity={0.2}
              strokeWidth={1.5}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            />
          ))}
        </svg>

        {/* Center node */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="absolute w-16 h-16 -ml-8 -mt-8 rounded-full border-2 border-primary bg-primary/10 flex items-center justify-center"
          style={{ left: center.x, top: center.y }}
        >
          <span className="font-glyph text-2xl text-primary">{center.char}</span>
        </motion.div>

        {/* Related nodes */}
        {others.map((node, i) => (
          <motion.div
            key={node.slug}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 300, damping: 20 }}
            className="absolute w-12 h-12 -ml-6 -mt-6"
            style={{ left: node.x, top: node.y }}
          >
            <Link
              to={`/symbol/${node.slug}`}
              className="w-full h-full rounded-full border border-border bg-card flex items-center justify-center transition-all hover:border-primary/60 hover:bg-primary/10 hover:scale-110 group"
              title={node.name}
            >
              <span className="font-glyph text-lg text-glyph group-hover:text-primary transition-colors">{node.char}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
