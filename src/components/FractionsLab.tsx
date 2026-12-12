import { useState } from "react";
import { fractionPartitions } from "@/lib/fractionPartitions";

const choices = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [0, 3], [3, 3]] as const;
const format = (n: number, d: number) => `${n}/${d}`;

export default function FractionsLab() {
  const [choice, setChoice] = useState(2);
  const [factor, setFactor] = useState(2);
  const [numerator, denominator] = choices[choice];
  const { original, refined } = fractionPartitions(numerator, denominator, factor);
  const rows = [original, refined];
  return (
    <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
      <h2 className="text-2xl font-bold">Fractions: same amount, smaller pieces</h2>
      <p>Both bars are the same-sized whole. A denominator counts equal pieces; a numerator counts the pieces shaded. Cut every original piece into the same number of smaller pieces, without adding or removing any shaded area.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium space-y-2">
          Starting fraction
          <select className="block w-full rounded-lg border border-border bg-background p-2 focus-visible:outline focus-visible:outline-primary" value={choice} onChange={e => setChoice(Number(e.target.value))}>
            {choices.map(([n, d], i) => <option key={i} value={i}>{format(n, d)}</option>)}
          </select>
        </label>
        <label className="block text-sm font-medium space-y-2">
          Smaller pieces per original piece: {factor}
          <input className="block w-full accent-primary" type="range" min={1} max={4} step={1} value={factor} onChange={e => setFactor(Number(e.target.value))}/>
        </label>
      </div>
      <figure className="space-y-2">
        <svg viewBox="0 0 320 170" role="img" aria-label={`Two equally long bars. The first has ${original.numerator} of ${original.denominator} equal pieces shaded. The second has ${refined.numerator} of ${refined.denominator} equal pieces shaded. Both have the same shaded length.`} className="w-full max-w-lg mx-auto">
          {rows.map((row, r) => {
            const y = 28 + r * 77;
            const width = 288 / row.denominator;
            return <g key={r}>
              <text x="16" y={r === 0 ? y-9 : y+54} fontSize="13" fill="currentColor">{r === 0 ? "Original" : "Subdivided"}: {row.numerator} of {row.denominator} pieces</text>
              {row.cells.map((shaded, i) => <rect key={i} x={16+i*width} y={y} width={width} height="37" fill={shaded ? "hsl(var(--primary)/.45)" : "none"} stroke="currentColor" strokeWidth=".8"/>)}
              {r === 1 && Array.from({ length: denominator-1 }, (_, i) => <line key={i} x1={16+(i+1)*288/denominator} x2={16+(i+1)*288/denominator} y1={y} y2={y+37} stroke="currentColor" strokeWidth="1.8"/>)}
            </g>;
          })}
          <line x1={16+288*numerator/denominator} x2={16+288*numerator/denominator} y1="65" y2="105" stroke="currentColor" strokeDasharray="3 3"/>
        </svg>
        <figcaption className="text-sm">Thicker lines on the lower bar mark the original boundaries. The dashed guide connects the ends of the shaded portions. Both bars represent one whole.</figcaption>
      </figure>
      <p className="font-mono text-lg break-words" aria-live="polite">{format(numerator, denominator)} = ({numerator} × {factor})/({denominator} × {factor}) = {format(refined.numerator, refined.denominator)}</p>
      <div className="rounded-lg border border-border p-3 space-y-2">
        <h3 className="font-semibold">Worked example: two thirds</h3>
        <p>Shade 2 of 3 equal pieces. Split each piece in half: there are now 6 pieces, 4 shaded. The amount is unchanged, so 2/3 = 4/6.</p>
        <p><strong>Predict:</strong> Start with 2/3. Before moving the slider from 2 to 3, how many total pieces and shaded pieces will there be? Will the shaded length change?</p>
        <p>Why it works: multiplying both counts by the same positive integer k multiplies a fraction by k/k = 1. The bars illustrate this exact arithmetic identity for parts of one whole.</p>
      </div>
    </section>
  );
}
