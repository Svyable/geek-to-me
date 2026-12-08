import { useState } from "react";
import { motion } from "framer-motion";

interface CodeReferencePanelProps {
  char: string;
  unicodeCodepoint: string;
  hexCode: string;
  decCode: number;
  utf8Bytes: string;
  latexCode?: string;
  htmlEntity?: string;
  leanCode?: string;
  mathJaxCode?: string;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="ml-auto text-[10px] text-muted-foreground hover:text-primary transition-colors shrink-0"
    >
      {copied ? "✓" : "copy"}
    </button>
  );
}

function CodeRow({ label, value, mono = true }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border last:border-b-0 hover:bg-secondary/30 transition-colors">
      <span className="text-xs text-muted-foreground w-28 shrink-0 uppercase tracking-wider">{label}</span>
      <code className={`text-sm text-foreground flex-1 ${mono ? "font-mono" : "font-glyph"}`}>{value}</code>
      <CopyButton text={value} />
    </div>
  );
}

export function CodeReferencePanel({
  char,
  unicodeCodepoint,
  hexCode,
  decCode,
  utf8Bytes,
  latexCode,
  htmlEntity,
  leanCode,
  mathJaxCode,
}: CodeReferencePanelProps) {
  const [expanded, setExpanded] = useState(true);

  // Derive additional representations
  const cssEscape = `\\${unicodeCodepoint.replace("U+", "")}`;
  const jsEscape = `\\u{${unicodeCodepoint.replace("U+", "")}}`;
  const pythonEscape = `\\u${unicodeCodepoint.replace("U+", "").padStart(4, "0")}`;
  const xmlEntity = `&#x${unicodeCodepoint.replace("U+", "")};`;
  const decEntity = `&#${decCode};`;

  return (
    <div className="rounded-xl border border-border bg-card card-glow mb-6 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-secondary/20 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-base font-semibold text-foreground">⌨ Code Reference</span>
          <span className="text-xs text-muted-foreground">Unicode · LaTeX · HTML · Hex · UTF-8 · CSS · JS · Python</span>
        </div>
        <span className="text-muted-foreground text-sm">{expanded ? "▾" : "▸"}</span>
      </button>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.2 }}
        >
          <div className="border-t border-border">
            <CodeRow label="Character" value={char} mono={false} />
            <CodeRow label="Unicode" value={unicodeCodepoint} />
            <CodeRow label="Hex" value={hexCode} />
            <CodeRow label="Decimal" value={String(decCode)} />
            <CodeRow label="UTF-8 Bytes" value={utf8Bytes} />
            <CodeRow label="HTML (hex)" value={xmlEntity} />
            <CodeRow label="HTML (dec)" value={decEntity} />
            {htmlEntity && <CodeRow label="HTML Entity" value={htmlEntity} />}
            <CodeRow label="CSS" value={cssEscape} />
            <CodeRow label="JavaScript" value={jsEscape} />
            <CodeRow label="Python" value={pythonEscape} />
            {latexCode && <CodeRow label="LaTeX" value={latexCode} />}
            {mathJaxCode && <CodeRow label="MathJax" value={mathJaxCode} />}
            {leanCode && <CodeRow label="Lean 4" value={leanCode} />}
            {!leanCode && latexCode && (
              <CodeRow label="Lean 4" value={`-- use Unicode: ${char}`} />
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
