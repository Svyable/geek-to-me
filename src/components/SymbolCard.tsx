import { Link } from "react-router-dom";
import { type MathSymbol, getCategoryColor } from "@/data/mathSymbols";
import { CopyButton } from "@/components/CopyButton";
import { FavoriteButton } from "@/components/FavoriteButton";
import { useClipboardTray } from "@/components/ClipboardTray";

interface SymbolCardProps {
  symbol: MathSymbol;
  index: number;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function SymbolCard({ symbol, index, isFavorite = false, onToggleFavorite }: SymbolCardProps) {
  const { addItem } = useClipboardTray();

  return (
    <div className="group relative flex flex-col items-center justify-center rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover min-h-[160px]">
      {/* Top buttons */}
      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); addItem(symbol.char); }}
          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border bg-card text-xs text-muted-foreground hover:border-primary/40 hover:text-primary transition-all"
          title="Add to clipboard tray"
        >
          +
        </button>
        <CopyButton value={symbol.char} size="sm" />
      </div>

      {onToggleFavorite && (
        <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} size="sm" />
        </div>
      )}

      {/* Background echo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden rounded-xl" aria-hidden>
        <span className="font-glyph text-[6rem] text-primary/[0.04] transition-transform duration-500 group-hover:scale-110">
          {symbol.char}
        </span>
      </div>

      <Link to={`/symbol/${symbol.slug}`} className="relative z-10 flex flex-col items-center gap-2">
        <div className="font-glyph text-4xl text-glyph symbol-hero transition-transform duration-300 group-hover:scale-110 leading-none">
          {symbol.char}
        </div>
        <div className="text-sm font-medium text-foreground line-clamp-1 mt-1">
          {symbol.name}
        </div>
        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-foreground/90 ${getCategoryColor(symbol.category)} bg-opacity-20`}>
          {symbol.category}
        </span>
        {symbol.latexCode && (
          <code className="text-[10px] text-muted-foreground font-mono-glyph opacity-0 group-hover:opacity-100 transition-opacity">
            {symbol.latexCode.split(" ")[0]}
          </code>
        )}
      </Link>
    </div>
  );
}
