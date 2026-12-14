import { useState } from "react";

// One fixed scale for both triangles and all slider positions.
const unit = 15;
const originX = 50;

export function similarTriangleModel(k: number, mode: "uniform" | "height" = "uniform") {
  const base = mode === "uniform" ? 4 * k : 4;
  const height = 3 * k;
  return { base, height, hypotenuse: mode === "uniform" ? 5 * k : Math.hypot(base, height) };
}

function hypotenuseLabel(base: number, height: number, hypotenuse: number) {
  return Number.isInteger(hypotenuse) ? String(hypotenuse) : `√${base ** 2 + height ** 2}`;
}

function Triangle({ k, y, label, mode = "uniform" }: { k: number; y: number; label: string; mode?: "uniform" | "height" }) {
  const { base, height, hypotenuse } = similarTriangleModel(k, mode);
  const right = originX + unit * base;
  const top = y - unit * height;
  return <g>
    {/* Complete the enclosing rectangle: the diagonal cuts it into two equal areas. */}
    <path d={`M${originX} ${top} H${right} V${y}`} fill="none"
      stroke="currentColor" strokeDasharray="4 3" strokeOpacity=".65"
      data-testid={y === 78 ? "reference-rectangle" : "scaled-rectangle"}/>
    <text x="12" y={y === 78 ? 14 : 119} fontSize="14" fontWeight="600" fill="currentColor">{label}</text>
    <path d={`M${originX} ${y} H${right} L${originX} ${top} Z`}
      fill="hsl(var(--primary)/.12)" stroke="currentColor" strokeWidth="1.6"
      data-testid={k === 1 && y === 78 ? "reference-triangle" : "scaled-triangle"}/>
    <path d={`M${originX} ${y-9} h9 v9`} fill="none" stroke="currentColor"/>
    {/* Draw the actual acute angle, including when only the height changes. */}
    <path d={`M${right-15} ${y} A15 15 0 0 1 ${right-15*base/hypotenuse} ${y-15*height/hypotenuse}`}
      fill="none" stroke="currentColor" strokeWidth="1.5"
      data-testid={y === 78 ? "reference-angle" : "scaled-angle"}/>
    <g fill="currentColor" fontSize="13">
      <text x={(originX+right)/2} y={y+18} textAnchor="middle">{base}</text>
      <text x={originX-9} y={(top+y)/2+4} textAnchor="end">{height}</text>
      <text x={(originX+right)/2+8} y={(top+y)/2-7}>{hypotenuseLabel(base, height, hypotenuse)}</text>
    </g>
  </g>;
}

export default function SimilarTriangleLab() {
  const [k, setK] = useState(2);
  const [mode, setMode] = useState<"uniform" | "height">("uniform");
  const { base, height, hypotenuse } = similarTriangleModel(k, mode);
  const hypLabel = hypotenuseLabel(base, height, hypotenuse);
  const similar = 4 * height === 3 * base;
  const area = base * height / 2;
  const areaFactor = area / 6;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Similar triangles: same shape, different size</h2>
    <p>Scale every side of a 3–4–5 right triangle by the same positive factor.
      The corresponding angles stay equal even though the side lengths change. Compare that with stretching only the height.</p>
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 260 300" className="w-full max-w-sm mx-auto" role="img"
          aria-label={`Reference right triangle: base 4, height 3, hypotenuse 5. Scaled right triangle: base ${base}, height ${height}, hypotenuse ${hypLabel}. Both use the same length scale. ${similar ? "The corresponding angles match." : "The acute angles differ."} Reference area 6 square units; changed area ${area} square units, ${areaFactor} times the reference.`}>
          <Triangle k={1} y={78} label="Reference"/>
          <path d="M12 105H248" stroke="currentColor" strokeOpacity=".25" strokeDasharray="4 4"/>
          <Triangle k={k} y={265} label={mode === "uniform" ? `Scaled × ${k}` : `Height only × ${k}`} mode={mode}/>
        </svg>
        <figcaption className="text-sm space-y-1">
          <p>Both triangles use one fixed scale. The square marks each right angle;
            the arc shows the acute angle at the right-hand vertex. Compare its size in the two triangles. Dashed edges complete the enclosing rectangle; each triangle occupies exactly half that rectangle.</p>
          <p>Reference: base 4, height 3, hypotenuse 5.
            Scaled: base {base}, height {height}, hypotenuse {hypLabel}.</p>
        </figcaption>
      </figure>
      <div className="space-y-4">
        <label className="block text-sm font-medium">Scaling mode
          <select value={mode} onChange={e => setMode(e.target.value as "uniform" | "height")}
            className="block w-full rounded border border-border bg-background p-2">
            <option value="uniform">All sides together</option>
            <option value="height">Height only</option>
          </select>
        </label>
        <label className="block text-sm font-medium">Scale factor k: {k}
          <input type="range" min={1} max={3} step={1} value={k}
            onChange={e => setK(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <div className="rounded-lg border border-border p-3 space-y-2" aria-live="polite">
          <p className="font-mono">Height / base = {height}/{base}{similar ? " = 3/4" : " ≠ 3/4"}</p>
          <p className="font-mono">Height / hypotenuse = {height}/{hypLabel}{similar ? " = 3/5" : " ≠ 3/5"}</p>
          <p>Cross products: 4 × {height} = {4*height}; 3 × {base} = {3*base}.</p>
          {similar ? <p>Same shape: both acute angles are unchanged.</p>
            : <p>Different shape: the height has grown but the base is fixed, so the right-hand acute angle is larger.</p>}
          {mode === "uniform" && <p>Every corresponding side is {k} times its reference length.</p>}
          {k === 1 && <p>The triangles are also congruent at scale factor 1.</p>}
          <div className="border-t border-border pt-2 space-y-1 text-sm">
            <p className="font-semibold">Length versus area</p>
            <p>Reference area: 4 × 3 / 2 = 6 square units.</p>
            <p data-testid="triangle-area">Changed area: {base} × {height} / 2 = {area} square units.</p>
            <p data-testid="triangle-area-factor">Area factor: {area} / 6 = {areaFactor} = {mode === "uniform" ? `${k} × ${k}` : `1 × ${k}`}.</p>
            <p>{mode === "uniform" ? "Both dimensions scale, so the area factor is k squared." : "Only one dimension scales, so the area factor is k."}</p>
          </div>
        </div>
        <button type="button" onClick={() => { setK(2); setMode("uniform"); }}
          className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary">Reset</button>
      </div>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: double the triangle</h3>
      <p>The sides 3, 4, 5 become 6, 8, 10. The height-to-base ratio is still
        6/8 = 3/4, so the sloping side has the same steepness. The original area is 6; the doubled triangle has area 8 × 6 / 2 = 24, four times as much, not twice.</p>
      <p><strong>Predict:</strong> At scale factor 3, what is the hypotenuse?
        Would tripling only the height while keeping the base fixed preserve the shape? Will the area be three or nine times the original in each mode? Predict first, then switch to Height only.</p>
      <details>
        <summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">The hypotenuse becomes 15. Tripling only the height changes
          height/base from 3/4 to 9/4, so the corresponding acute angles are different.
          Equal scaling, not just making a triangle bigger, preserves shape. Uniform tripling gives area 54 = 9 × 6; tripling height alone gives area 18 = 3 × 6.</p>
      </details>
      <p><strong>Proof (geometry and algebra):</strong> For any real k &gt; 0,
        the new legs are 4k and 3k. By Pythagoras the hypotenuse is
        √((4k)² + (3k)²) = √(25k²) = 5k. All corresponding sides therefore
        have ratio k. By the side-side-side similarity criterion, corresponding
        angles are equal. In particular, (3k)/(4k) = 3/4 because k is nonzero.</p>
      <p><strong>Area proof:</strong> A right triangle is half its enclosing rectangle. Under uniform scaling, area = (4k)(3k)/2 = 6k²; with height-only scaling, area = 4(3k)/2 = 6k. Thus the area factors are k² and k respectively for every real k &gt; 0, not just the slider values.</p>
    </div>
    <p className="text-xs text-muted-foreground">The diagram illustrates exact leg lengths at the selected scales; irrational hypotenuses are labeled with exact radicals. SVG coordinates for the arcs are numerical. The written proof applies to every positive real scale factor.
      For a height-only stretch with k &gt; 1, the leg ratio 3k/4 differs from 3/4, so the triangles cannot be similar. No Lean formalization is claimed.</p>
  </section>;
}
