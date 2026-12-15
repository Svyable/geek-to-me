import { useState } from "react";

// Integer b and n from the controls; each rectangle area has denominator n³.
export function riemannModel(b: number, n: number) {
  const rectangles = Array.from({ length: n }, (_, i) => ({
    x0: b * i / n, x1: b * (i + 1) / n,
    leftHeight: (b * i / n) ** 2, rightHeight: (b * (i + 1) / n) ** 2,
    lowerNumerator: b ** 3 * i ** 2, upperNumerator: b ** 3 * (i + 1) ** 2,
  }));
  const denominator = n ** 3;
  const lowerNumerator = rectangles.reduce((s, r) => s + r.lowerNumerator, 0);
  const upperNumerator = rectangles.reduce((s, r) => s + r.upperNumerator, 0);
  return { rectangles, denominator, lowerNumerator, upperNumerator,
    lower: lowerNumerator / denominator, upper: upperNumerator / denominator,
    gap: (upperNumerator - lowerNumerator) / denominator, exact: b ** 3 / 3 };
}

function fraction(num: number, den: number) {
  let a = num, d = den;
  while (d !== 0) { const r = a % d; a = d; d = r; }
  return den / a === 1 ? String(num / a) : `${num / a}/${den / a}`;
}

export default function RiemannLesson() {
  const [b, setB] = useState(1);
  const [n, setN] = useState(4);
  const [showGap, setShowGap] = useState(false);
  const m = riemannModel(b, n);
  const px = (x: number) => 42 + 240 * x / b;
  const py = (y: number) => 270 - 240 * y / (b * b);
  return <div className="space-y-5">
    <h2 className="text-2xl font-bold">Integration: trap the area between rectangles</h2>
    <p>For y = x² on [0, b], split the interval into n equal pieces of width b/n.
      The left endpoint gives a lower rectangle; the right endpoint gives an upper rectangle.
      The exact area lies between the two sums.</p>
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 320 310" role="img" className="w-full max-w-md mx-auto"
          aria-label={`Quadratic from 0 to ${b} with ${n} intervals. ${showGap ? "Outlined" : "Filled"} lower rectangles sum to ${fraction(m.lowerNumerator,m.denominator)}; dashed upper rectangles sum to ${fraction(m.upperNumerator,m.denominator)}. Exact area ${fraction(b**3,3)}.${showGap ? ` Dotted strips highlight the gap ${fraction(b**3,n)}.` : ""}`}>
          <path d="M42 20V270H292" fill="none" stroke="currentColor"/>
          {m.rectangles.map((r,i) => <g key={i}>
            <rect data-testid="lower-rectangle" x={px(r.x0)} y={py(r.leftHeight)}
              width={px(r.x1)-px(r.x0)} height={270-py(r.leftHeight)}
              fill={showGap ? "none" : "hsl(var(--primary)/.28)"} stroke="currentColor" strokeWidth=".7"/>
            <rect data-testid="upper-rectangle" x={px(r.x0)} y={py(r.rightHeight)}
              width={px(r.x1)-px(r.x0)} height={270-py(r.rightHeight)}
              fill="none" stroke="currentColor" strokeWidth=".9" strokeDasharray="4 2"/>
            {showGap && <rect data-testid="gap-strip" x={px(r.x0)} y={py(r.rightHeight)}
              width={px(r.x1)-px(r.x0)} height={py(r.leftHeight)-py(r.rightHeight)}
              fill="hsl(var(--primary)/.35)" stroke="currentColor" strokeWidth="1.4" strokeDasharray="1 2"/>}
          </g>)}
          {/* Quadratic Bézier is exact: normalized x=t and y=t². */}
          <path d="M42 270 Q162 270 282 30" fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5"/>
          <g fill="currentColor" fontSize="12">
            <text x="33" y="286" textAnchor="end">0</text>
            <text x="282" y="289" textAnchor="middle">{b}</text>
            <text x="34" y="34" textAnchor="end">{b*b}</text>
            <text x="299" y="274">x</text><text x="49" y="17">y</text>
            <text x="190" y="20">y = x²</text>
          </g>
        </svg>
        <figcaption className="text-sm space-y-1">
          <p>{showGap ? "Filled, dotted strips: upper minus lower rectangles. Dashed outlines: upper sum." : "Filled rectangles: lower sum. Dashed outlines: upper sum."} Thick curve: y = x².</p>
          <p>Both sums share the same axes. The plot rescales to [0, b] horizontally and [0, b²] vertically when b changes; compare area using the readouts, not pixel size.</p>
        </figcaption>
      </figure>
      <div className="space-y-4">
        <label className="block text-sm font-medium">Endpoint b: {b}
          <input type="range" min={1} max={8} step={1} value={b} onChange={e=>setB(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <label className="block text-sm font-medium">Rectangles n: {n}
          <input type="range" min={1} max={100} step={1} value={n} onChange={e=>setN(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={showGap} onChange={e=>setShowGap(e.target.checked)} className="accent-primary"/>
          Highlight the gap strips
        </label>
        <div className="rounded-lg border border-border p-3 space-y-2 break-words" aria-live="polite">
          <p>Width = {fraction(b,n)}</p>
          <p>Lower sum = {fraction(m.lowerNumerator,m.denominator)} (≈ {m.lower.toFixed(5)})</p>
          <p>Exact area = {fraction(b**3,3)} (≈ {m.exact.toFixed(5)})</p>
          <p>Upper sum = {fraction(m.upperNumerator,m.denominator)} (≈ {m.upper.toFixed(5)})</p>
          <p>Gap = {fraction(b**3,n)} (≈ {m.gap.toFixed(5)})</p>
          {showGap && <p>Every strip has width {fraction(b,n)}. Stack their heights: the intermediate endpoint heights cancel, leaving a total height of {b*b}. Width × total height = {fraction(b**3,n)}.</p>}
          <p className="text-sm">Lower sum ≤ exact area ≤ upper sum. Fractions are exact; decimals are rounded.</p>
        </div>
        <button type="button" className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary" onClick={()=>{setB(1);setN(4);setShowGap(false);}}>Reset</button>
      </div>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: b = 1, n = 4</h3>
      <p>Each rectangle has width 1/4. The lower sum is (0²+1²+2²+3²)/64 = 7/32.
        The upper sum is (1²+2²+3²+4²)/64 = 15/32.
        Their difference is 1/4, and the exact area 1/3 lies between them.</p>
      <p><strong>Predict:</strong> Keep b fixed and double n. What happens to the gap?</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">The gap halves exactly. Turn on the gap strips: their combined height stays 1 when b = 1, but each strip becomes half as wide. Doubling n from 4 to 8 changes the gap from 1/4 to 1/8.</p>
      </details>
      <p><strong>Proof (for this quadratic):</strong> For any real b &gt; 0 and positive integer n, x² is increasing on [0,b], so left and right sums bound the integral.
        The lower sum is (b³/n³) Σ i² for i = 0,…,n−1. Using Σ i² = (n−1)n(2n−1)/6 on these indices, the lower sum is b³(n−1)(2n−1)/(6n²).
        The right sum minus the left sum telescopes: (b/n)(b²−0²) = b³/n.
        Both sums therefore converge to b³/3. By the squeeze theorem the integral equals b³/3.</p>
      <p>Connection to differentiation: the accumulated area A(b) = b³/3 has derivative A′(b) = b², the original height function. This illustrates the fundamental theorem of calculus for this example.</p>
    </div>
    <p className="text-xs text-muted-foreground">The diagram is an illustration, the finite rectangle sums are computed evidence, and the written limit argument establishes the exact integral. No new Lean formalization is claimed.</p>
  </div>;
}
