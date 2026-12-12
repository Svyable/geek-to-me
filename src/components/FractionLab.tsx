import { useState } from "react";
import { fractionSubdivision } from "@/lib/fractionSubdivision";

const choices = [
  { n: 1, d: 2 }, { n: 1, d: 3 }, { n: 2, d: 3 },
  { n: 3, d: 4 }, { n: 0, d: 3 }, { n: 3, d: 3 },
];
type Row = ReturnType<typeof fractionSubdivision>["original"];

function FractionBar({ row, y, label }: { row: Row; y: number; label: string }) {
  const left = 16, width = 288, height = 36;
  const selectedWidth = width * row.selected / row.total;
  return <g>
    <text x={left} y={y - 8} fill="currentColor" fontSize="13">{label}: {row.selected} of {row.total} equal pieces</text>
    <rect x={left} y={y} width={selectedWidth} height={height} fill="hsl(var(--primary)/.38)" />
    <rect x={left} y={y} width={width} height={height} fill="none" stroke="currentColor" />
    {row.cells.slice(1).map(cell => <line key={cell.start} x1={left + width * cell.start} x2={left + width * cell.start} y1={y} y2={y + height} stroke="currentColor" strokeWidth=".7" />)}
    <path d={`M${left} ${y+height+4}V${y+height+8}H${left+selectedWidth}V${y+height+4}`} fill="none" stroke="currentColor" strokeWidth="2" />
    <text x={left} y={y+height+23} fill="currentColor" fontSize="11">Bracket: selected length</text>
  </g>;
}

export default function FractionLab() {
  const [choice, setChoice] = useState(2);
  const [k, setK] = useState(2);
  const { n, d } = choices[choice];
  const { original, subdivided } = fractionSubdivision(n, d, k);
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Equivalent fractions: same amount, smaller pieces</h2>
    <p>Keep the whole the same size. A denominator counts its equal pieces; a numerator counts how many of those pieces are selected. Cut every piece into smaller equal pieces without changing which part is selected.</p>
    <label className="block text-sm font-medium">Starting fraction
      <select className="mt-2 block w-full max-w-xs rounded-lg border border-border bg-background p-2" value={choice} onChange={e => setChoice(Number(e.target.value))}>
        {choices.map(({n,d},i) => <option key={i} value={i}>{n}/{d}</option>)}
      </select>
    </label>
    <label className="block text-sm font-medium">Subdivide each piece into: {k}
      <input type="range" className="block w-full max-w-md accent-primary" min={1} max={5} step={1} value={k} onChange={e => setK(Number(e.target.value))} />
    </label>
    <figure className="space-y-2">
      <svg viewBox="0 0 320 180" role="img" aria-label={`Two equal-length wholes. The first selects ${n} of ${d} pieces; the second selects ${subdivided.selected} of ${subdivided.total} smaller pieces. Their selected lengths are identical.`} className="w-full max-w-md mx-auto">
        <FractionBar row={original} y={22} label="Before" />
        <FractionBar row={subdivided} y={110} label="After" />
      </svg>
      <figcaption className="text-sm">Both bars have the same whole length. Shading and the bracket mark the selected portion; vertical lines separate equal pieces.</figcaption>
    </figure>
    <p className="font-mono text-lg" aria-live="polite">{n}/{d} = ({n} × {k})/({d} × {k}) = {subdivided.selected}/{subdivided.total}</p>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: two thirds</h3>
      <p>Two of three equal pieces are selected. Cut each piece in half: now four of six pieces are selected, but the selected length stays the same. So 2/3 = 4/6.</p>
      <p><strong>Notice:</strong> Start at 2/3. Predict the new numerator and denominator if each third is split into three pieces. Will the selected length move? Try the slider.</p>
      <p><strong>Why it works:</strong> For positive integers d and k, multiplying both n and d by k preserves the fraction because (n × k)/(d × k) = (n/d) × (k/k) = n/d. The factor k/k equals one.</p>
    </div>
    <p className="text-xs text-muted-foreground">Exact arithmetic explanation; the diagram illustrates the identity, not a browser-checked Lean proof. This model uses fractions from zero to one.</p>
  </section>;
}
