import { useState } from "react";

export function ratioPair(k: number, mode: "scale" | "add") {
  return mode === "scale" ? { a: 2*k, b: 3*k } : { a: 2+k-1, b: 3+k-1 };
}

function Quantity({ count, y, label }: { count: number; y: number; label: string }) {
  return <g>
    <text x="12" y={y-6} fontSize="13" fill="currentColor">{label}: {count}</text>
    {Array.from({length:count}, (_,i) => <rect key={i} x={12+19*i} y={y} width="17" height="23" rx="2"
      fill="hsl(var(--primary)/.25)" stroke="currentColor" />)}
  </g>;
}

export default function RatioLab() {
  const [k, setK] = useState(2);
  const [mode, setMode] = useState<"scale" | "add">("scale");
  const { a, b } = ratioPair(k, mode);
  const same = 3*a === 2*b;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Ratios: grow together, not just by the same amount</h2>
    <p>A recipe uses 2 cups of juice for every 3 cups of water. To keep the same taste, make more copies of the entire recipe. Each square represents one cup.</p>
    <label className="block text-sm font-medium">Change both quantities by
      <select className="mt-2 block w-full max-w-xs rounded-lg border border-border bg-background p-2"
        value={mode} onChange={e => setMode(e.target.value === "add" ? "add" : "scale")}>
        <option value="scale">Multiplying by k</option>
        <option value="add">Adding k − 1</option>
      </select>
    </label>
    <label className="block text-sm font-medium">Factor k: {k}
      <input type="range" className="block w-full max-w-md accent-primary" min={1} max={5} step={1}
        value={k} onChange={e => setK(Number(e.target.value))} />
    </label>
    <figure className="space-y-2">
      <svg viewBox="0 0 312 246" role="img"
        aria-label={`Original: 2 cups juice, 3 cups water. Changed: ${a} cups juice, ${b} cups water. Every square has the same size.`}
        className="w-full max-w-md mx-auto">
        <text x="12" y="16" fontSize="14" fontWeight="bold" fill="currentColor">Original recipe</text>
        <Quantity count={2} y={39} label="Juice" />
        <Quantity count={3} y={87} label="Water" />
        <path d="M12 120H300" stroke="currentColor" strokeDasharray="3 4" />
        <text x="12" y="141" fontSize="14" fontWeight="bold" fill="currentColor">Changed recipe</text>
        <Quantity count={a} y={164} label="Juice" />
        <Quantity count={b} y={212} label="Water" />
      </svg>
      <figcaption className="text-sm">Both recipes use the same fixed scale; count the labeled squares to compare quantities.</figcaption>
    </figure>
    <div className="rounded-lg border border-border p-3 space-y-2" aria-live="polite">
      <p className="font-mono">{mode === "scale" ? `2 × ${k} : 3 × ${k}` : `(2 + ${k-1}) : (3 + ${k-1})`} = {a}:{b}</p>
      <p>{same ? "Same ratio as 2:3." : "Different ratio from 2:3."}</p>
      <p className="text-sm">Cross products: 3 × {a} = {3*a}; 2 × {b} = {2*b}.</p>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: double the recipe</h3>
      <p>Two batches need 4 cups of juice and 6 of water. Adding one cup to each instead gives 3:4. Four sixths equals two thirds, but three fourths does not.</p>
      <p><strong>Predict:</strong> Set k to 3. Before switching modes, predict which recipe has 6:9 and which has 4:5. Which keeps the taste?</p>
      <p><strong>Why:</strong> For k &gt; 0, (2k)/(3k) = 2/3. In the addition mode, the cross products are 3(k+1) and 2(k+2); they are equal exactly when k = 1. Adding the same positive amount does not preserve this unequal ratio.</p>
    </div>
    <p className="text-xs text-muted-foreground">The squares illustrate exact integer arithmetic; the algebra establishes the claim, not a browser-checked Lean proof. The model uses whole cups and k from 1 to 5.</p>
  </section>;
}
