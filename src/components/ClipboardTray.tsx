import { useState, useCallback, createContext, useContext } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ClipboardCtx {
  items: string[];
  addItem: (char: string) => void;
  removeItem: (index: number) => void;
  clear: () => void;
}

const ClipboardContext = createContext<ClipboardCtx>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  clear: () => {},
});

export const useClipboardTray = () => useContext(ClipboardContext);

export function ClipboardTrayProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<string[]>([]);

  const addItem = useCallback((char: string) => {
    setItems((prev) => [...prev, char]);
  }, []);

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return (
    <ClipboardContext.Provider value={{ items, addItem, removeItem, clear }}>
      {children}
      <ClipboardTrayFloat />
    </ClipboardContext.Provider>
  );
}

function ClipboardTrayFloat() {
  const { items, removeItem, clear } = useClipboardTray();
  const [copied, setCopied] = useState(false);

  const handleCopyAll = useCallback(async () => {
    const text = items.join("");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [items]);

  if (items.length === 0) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10 px-4 py-3 flex items-center gap-3 max-w-[90vw]"
    >
      <div className="flex items-center gap-1 overflow-x-auto max-w-[50vw] scrollbar-none">
        {items.map((char, i) => (
          <button
            key={`${char}-${i}`}
            onClick={() => removeItem(i)}
            className="font-glyph text-lg text-glyph bg-secondary/60 rounded-md px-2 py-1 hover:bg-destructive/20 hover:text-destructive transition-colors shrink-0"
            title="Remove"
          >
            {char}
          </button>
        ))}
      </div>

      <div className="h-6 w-px bg-border shrink-0" />

      <button
        onClick={handleCopyAll}
        className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90 transition-colors shrink-0"
      >
        {copied ? "✓ Copied" : `Copy (${items.length})`}
      </button>

      <button
        onClick={clear}
        className="text-xs text-muted-foreground hover:text-destructive transition-colors shrink-0"
      >
        ✕
      </button>
    </motion.div>
  );
}
