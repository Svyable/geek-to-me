import { useState } from "react";
import { fractionSubdivision } from "@/lib/fractionSubdivision";

const choices = [
  { n: 1, d: 2 }, { n: 1, d: 3 }, { n: 2, d: 3 },
  { n: 3, d: 4 }, { n: 0, d: 3 }, { n: 3, d: 3 },
];
type Row = ReturnType<typeof fractionSubdivision>["original"];

function FractionBar({ row, y, label, width = 288 }: { row: Row; y: number; label: string; width?: number }) {
  const left = 16, height = 36;
  const selectedWidth = width * row.selected / row.total;
  return <g>
    <text x={left} y={y - 8} fill="currentColor" fontSize="13">{label}: {row.selected} of {row.total} equal pieces</text>
    <rect x={left} y={y} width={selectedWidth} height={height} fill="hsl(var(--primary)/.38)" />
    <rect x={left} y={y} width={width} height={height} fill="none" stroke="currentColor" data-testid={label + "-whole"} />
    {row.cells.slice(1).map(cell => <line key={cell.start} x1={left + width * cell.start} x2={left + width * cell.start} y1={y} y2={y + height} stroke="currentColor" strokeWidth=".7" />)}
    <line x1={left + selectedWidth} x2={left + selectedWidth} y1={y-3} y2={y+height+3}
      stroke="currentColor" strokeWidth="2" data-testid={label + "-endpoint"} />
    {row.selected > 0 && <path d={`M${left} ${y+height+4}V${y+height+8}H${left+selectedWidth}V${y+height+4}`} fill="none" stroke="currentColor" strokeWidth="2" />}
    <text x={left} y={y+height+23} fill="currentColor" fontSize="11">{row.selected === 0 ? "No selected length" : "Bracket: selected length"}</text>
  </g>;
}

export default function FractionLab() {
  const [choice, setChoice] = useState(2);
  const [k, setK] = useState(2);
  const [halfWhole, setHalfWhole] = useState(false);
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
    <label className="block text-sm font-medium">Second whole size
      <select className="mt-2 block w-full max-w-xs rounded-lg border border-border bg-background p-2" value={halfWhole ? "half" : "same"} onChange={e => setHalfWhole(e.target.value === "half")}>
        <option value="same">Same size as first</option>
        <option value="half">Half the size of first</option>
      </select>
    </label>
    <figure className="space-y-2">
      <svg viewBox="0 0 320 180" role="img" aria-label={`The first whole has length 1; the second has length ${halfWhole ? "1/2" : "1"}. The first selects ${n} of ${d} pieces; the second selects ${subdivided.selected} of ${subdivided.total} pieces. ${halfWhole && n > 0 ? "The second selected length is half the first." : "Their selected lengths are identical."}`} className="w-full max-w-md mx-auto">
        <FractionBar row={original} y={22} label="Before" />
        <FractionBar row={subdivided} y={110} label="After" width={halfWhole ? 144 : 288} />
      </svg>
      <figcaption className="text-sm">{halfWhole ? "The second whole is half as long as the first; both use the same length scale." : "Both bars have the same whole length."} Shading and the bracket mark the selected portion; the bold endpoint marks where it ends, even at zero or one. Thin vertical lines separate equal pieces.</figcaption>
    </figure>
    <div aria-live="polite" className="space-y-2">
      <p className="font-mono text-lg">{n}/{d} = ({n} × {k})/({d} × {k}) = {subdivided.selected}/{subdivided.total}</p>
      <div className="grid gap-2 sm:grid-cols-2 text-sm">
        <p className="rounded border border-border p-2" data-testid="selected-count">Selected pieces: {n} × {k} = {subdivided.selected}</p>
        <p className="rounded border border-border p-2" data-testid="unselected-count">Unselected pieces: {d-n} × {k} = {subdivided.total-subdivided.selected}</p>
      </div>
      <p className="text-sm">Both counts are multiplied by the same factor. The fractions are equal. {halfWhole ? "But the second whole is smaller." : "The selected length and the whole stay fixed."}</p>
      <p data-testid="whole-comparison">Selected lengths in first-whole units: {n}/{d} and {n}/{halfWhole ? 2*d : d}. {halfWhole && n > 0 ? "Same fraction, different amount." : "Same amount."}</p>
    </div>
    <button type="button" className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary"
      onClick={() => { setChoice(2); setK(2); setHalfWhole(false); }}>Reset</button>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: two thirds</h3>
      <p>Two of three equal pieces are selected. Cut each piece in half: now four of six pieces are selected, but the selected length stays the same. So 2/3 = 4/6.</p>
      <p><strong>Predict:</strong> Start at 2/3. If each third is split into three pieces, how many selected and unselected pieces will there be? Will the selected endpoint move? Try the slider with equal wholes. Then predict what happens to the amount if you choose a half-size second whole.</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">Six selected pieces and three unselected pieces, making nine in total. The two selected thirds become six ninths; the unselected third becomes three ninths. With equal wholes, both selected endpoints stay at the same location. With a half-size second whole, six ninths still equals two thirds as a fraction, but it selects only one third of the original whole (2/3 × 1/2). Adding three to the numerator and denominator is not the same operation: 5/6 is not 2/3.</p>
      </details>
      <p><strong>Why it works:</strong> For positive integers d and k, multiplying both n and d by k preserves the fraction because (n × k)/(d × k) = (n/d) × (k/k) = n/d. The factor k/k equals one. A fraction of a whole of length W selects length (n/d)W. Equal fractions therefore select equal lengths when the wholes are equal; shrinking the whole by half halves the amount, except that zero remains zero.</p>
    </div>
    <p className="text-xs text-muted-foreground">Exact arithmetic explanation; the diagram illustrates the identity, not a browser-checked Lean proof. This model uses fractions from zero to one.</p>
  </section>;
}
