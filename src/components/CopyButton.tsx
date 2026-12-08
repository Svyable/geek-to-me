import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CopyButtonProps {
  /** The text to copy to clipboard */
  value: string;
  /** Label shown next to the button */
  label?: string;
  /** Visual size variant */
  size?: "sm" | "md" | "lg";
  /** Show the value text inline */
  showValue?: boolean;
  /** Additional CSS classes */
  className?: string;
}

export function CopyButton({ value, label, size = "sm", showValue = false, className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }, [value]);

  const sizeClasses = {
    sm: "h-7 px-2 text-[10px] gap-1.5",
    md: "h-8 px-3 text-xs gap-2",
    lg: "h-9 px-4 text-sm gap-2",
  };

  return (
    <button
      onClick={handleCopy}
      title={`Copy ${label || value}`}
      className={`inline-flex items-center rounded-md border border-border bg-secondary/60 text-secondary-foreground transition-all duration-200 hover:bg-secondary hover:border-primary/30 active:scale-95 select-none ${sizeClasses[size]} ${className}`}
    >
      {showValue && (
        <span className="font-mono truncate max-w-[120px]">{value}</span>
      )}
      {label && <span className="text-muted-foreground">{label}</span>}
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            key="check"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="text-primary"
          >
            ✓
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="opacity-60"
          >
            ⧉
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

/** A row of copy buttons for multiple representations of a symbol */
interface CopyPaletteProps {
  items: { value: string; label: string }[];
  className?: string;
}

export function CopyPalette({ items, className = "" }: CopyPaletteProps) {
  return (
    <div className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <CopyButton key={item.label} value={item.value} label={item.label} showValue size="sm" />
      ))}
    </div>
  );
}
