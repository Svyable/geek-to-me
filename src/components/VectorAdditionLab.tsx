import { useState } from "react";

type Vector = readonly [number, number];
type Mode = "head-to-tail" | "parallelogram";
const origin: Vector = [0, 0];
const initialA: Vector = [3, 1];
const initialB: Vector = [-1, 2];
const format = ([x, y]: Vector) => "(" + x + ", " + y + ")";

// A translation changes endpoints, not the difference between them.
export function vectorAdditionModel(a: Vector, b: Vector) {
  const sum: Vector = [a[0] + b[0], a[1] + b[1]];
  const sumCorner: Vector = [sum[0], 0];
  return { sum, sumCorner, translatedB: { from: a, to: sum }, translatedA: { from: b, to: sum } };
}

// Fixed equal scales: every component in [-3,3] and every sum in [-6,6] fits.
const px = (x: number) => 160 + 21 * x;
const py = (y: number) => 160 - 21 * y;
const ticks = Array.from({ length: 13 }, (_, i) => i - 6);

function Arrow({ from, to, kind }: { from: Vector; to: Vector; kind: "a" | "b" | "sum" }) {
  const x1 = px(from[0]), y1 = py(from[1]), x2 = px(to[0]), y2 = py(to[1]);
  const dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy);
  const color = kind === "sum" ? "hsl(var(--primary))" : "currentColor";
  const width = kind === "sum" ? 5 : 2;
  const dash = kind === "b" ? "5 4" : undefined;
  if (length === 0) return <circle data-testid={"arrow-" + kind} cx={x1} cy={y1}
    r={kind === "sum" ? 7 : kind === "a" ? 4 : 10} fill="none" stroke={color}
    strokeWidth={2} strokeDasharray={dash}/>;
  const ux = dx / length, uy = dy / length;
  const backX = x2 - 8 * ux, backY = y2 - 8 * uy;
  return <g data-testid={"arrow-" + kind} stroke={color} strokeWidth={width}
    strokeLinecap="round" strokeLinejoin="round" fill="none">
    <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray={dash}/>
    <path d={`M${backX - 4 * uy} ${backY + 4 * ux} L${x2} ${y2} L${backX + 4 * uy} ${backY - 4 * ux}`}/>
  </g>;
}

function ComponentSlider({ label, value, change }: {
  label: string; value: number; change: (n: number) => void;
}) {
  return <label className="block text-sm font-medium">{label}: {value}
    <input className="block w-full accent-primary" type="range" min={-3} max={3}
      step={1} value={value} onChange={e => change(Number(e.target.value))}/>
  </label>;
}

export default function VectorAdditionLab() {
  const [a, setA] = useState<Vector>(initialA);
  const [b, setB] = useState<Vector>(initialB);
  const [mode, setMode] = useState<Mode>("head-to-tail");
  const [showComponents, setShowComponents] = useState(false);
  const { sum, sumCorner, translatedA, translatedB } = vectorAdditionModel(a, b);
  const tail = mode === "head-to-tail" ? translatedB.from : origin;
  const tip = mode === "head-to-tail" ? translatedB.to : b;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Vector addition: two moves, one destination</h2>
    <p>A vector describes a displacement, not a fixed location. Slide an arrow without
      turning or stretching it: the horizontal and vertical changes stay the same.</p>
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <figure className="space-y-3">
        <svg viewBox="0 0 320 320" className="w-full max-w-md mx-auto"
          role="img" aria-label={`${mode} construction. A goes from (0, 0) to ${format(a)}.
          B goes from ${format(tail)} to ${format(tip)}. Sum goes from (0, 0) to ${format(sum)}.`}>
          {ticks.map(t => <g key={t} stroke="currentColor" strokeOpacity={t === 0 ? .55 : .13}>
            <path d={`M${px(t)} 34V286 M34 ${py(t)}H286`} fill="none"/>
          </g>)}
          <g fill="currentColor" fontSize="12">
            {ticks.filter(t => t % 3 === 0).map(t => <g key={t}>
              <text x={px(t)} y="305" textAnchor="middle">{t}</text>
              <text x="24" y={py(t) + 4} textAnchor="end">{t}</text>
            </g>)}
            <text x="299" y="153">x</text><text x="168" y="22">y</text>
          </g>
          {mode === "parallelogram" && <g stroke="currentColor" strokeOpacity=".55"
            strokeDasharray="2 4" fill="none" data-testid="translated-sides">
            <path d={`M${px(translatedA.from[0])} ${py(translatedA.from[1])} L${px(sum[0])} ${py(sum[1])}
              M${px(a[0])} ${py(a[1])} L${px(sum[0])} ${py(sum[1])}`}/>
          </g>}
          {showComponents && <path data-testid="sum-component-path"
            d={`M${px(0)} ${py(0)} H${px(sumCorner[0])} V${py(sum[1])}`}
            fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="7 3 1 3"/>}
          <Arrow from={origin} to={sum} kind="sum"/>
          <Arrow from={origin} to={a} kind="a"/>
          <Arrow from={tail} to={tip} kind="b"/>
        </svg>
        <figcaption className="space-y-1 text-sm">
          <p><strong>Thin solid A:</strong> {format(origin)} → {format(a)}</p>
          <p><strong>Dashed B:</strong> {format(tail)} → {format(tip)}</p>
          <p><strong>Thick solid sum:</strong> {format(origin)} → {format(sum)}</p>
          {mode === "parallelogram" && <p>Dotted sides are translated copies. The diagonal is the sum;
            parallel vectors give a collapsed parallelogram.</p>}
          {showComponents && <p data-testid="sum-component-description"><strong>Dash-dot component path:</strong> {format(origin)} → {format(sumCorner)} → {format(sum)}.
            The horizontal leg has signed change {sum[0]}, and the vertical leg has signed change {sum[1]}.
            A zero component has no visible leg; a leg may overlap the resultant on an axis.</p>}
          <p>Equal scales on both axes. Rings mark zero-length arrows; collinear arrows may overlap.
            The coordinates above identify every arrow even when they coincide.</p>
        </figcaption>
      </figure>
      <div className="space-y-4">
        <fieldset className="space-y-2">
          <legend className="font-semibold">Construction</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            <label><input type="radio" name="vector-construction" checked={mode === "head-to-tail"}
              onChange={() => setMode("head-to-tail")} className="mr-2 accent-primary"/>Head-to-tail</label>
            <label><input type="radio" name="vector-construction" checked={mode === "parallelogram"}
              onChange={() => setMode("parallelogram")} className="mr-2 accent-primary"/>Parallelogram</label>
          </div>
        </fieldset>
        <ComponentSlider label="A horizontal" value={a[0]} change={x => setA([x, a[1]])}/>
        <ComponentSlider label="A vertical" value={a[1]} change={y => setA([a[0], y])}/>
        <ComponentSlider label="B horizontal" value={b[0]} change={x => setB([x, b[1]])}/>
        <ComponentSlider label="B vertical" value={b[1]} change={y => setB([b[0], y])}/>
        <label className="flex items-start gap-2 text-sm font-medium">
          <input type="checkbox" checked={showComponents} onChange={e => setShowComponents(e.target.checked)}
            className="mt-1 accent-primary"/>Show resultant component path
        </label>
        <div className="rounded-lg border border-border p-3 space-y-2" aria-live="polite">
          <p className="font-mono">A + B = {format(a)} + {format(b)} = {format(sum)}</p>
          <p>Horizontal: {a[0]} + ({b[0]}) = {sum[0]}</p>
          <p>Vertical: {a[1]} + ({b[1]}) = {sum[1]}</p>
          {sum[0] === 0 && sum[1] === 0 && <p>The displacements cancel exactly.</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setA(b); setB(a); }}
            className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary">Swap A and B</button>
          <button type="button" onClick={() => { setA(initialA); setB(initialB); setMode("head-to-tail"); setShowComponents(false); }}
            className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary">Reset</button>
        </div>
        <p className="text-sm">Swap the two displacements. In head-to-tail mode the first stop changes
          unless A = B, but the final destination stays fixed. In parallelogram mode the diagonal stays fixed.</p>
      </div>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: walk east, then back west</h3>
      <p>Move 3 right and 1 up, then 1 left and 2 up. You finish 2 right and 3 up from
        the origin: (3, 1) + (−1, 2) = (2, 3). Before swapping, predict where the
        first stop and final destination will be if you walk in the opposite order.
        Select Swap A and B to test your prediction: the first stop becomes (−1, 2),
        but the final destination is still (2, 3). Switch constructions to see the same diagonal.</p>
      <p><strong>Predict:</strong> Keep A = (3, 1). Which B brings you back to the origin?</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">B = (−3, −1). Both component sums are zero. Try it in either construction.</p>
      </details>
      <p><strong>Predict:</strong> Reset, then turn on the resultant component path. Keep A = (3, 1)
        and change B to (−3, 2). Which leg disappears, and where does the resultant end?</p>
      <details><summary className="cursor-pointer font-medium">Reveal component explanation</summary>
        <p className="mt-2">The horizontal changes cancel: 3 + (−3) = 0. The vertical changes add: 1 + 2 = 3.
          The resultant is (0, 3), not the zero vector. As in the unit-circle projections,
          signed components describe directions; a negative component is not a negative geometric length.</p>
      </details>
      <p><strong>Proof (coordinate geometry):</strong> For real components A = (aₓ, aᵧ)
        and B = (bₓ, bᵧ), translate B so its tail is at A. Its tip must be
        (aₓ + bₓ, aᵧ + bᵧ), because subtracting A recovers B. Translating A to B
        gives the same tip by commutativity of real addition: A + B = B + A.
        The resultant’s component path first moves aₓ + bₓ horizontally, then aᵧ + bᵧ vertically, reaching that same tip. The intermediate stops can differ, but the endpoints coincide. Hence the two constructions
        have the same endpoint, including the collinear and zero cases.</p>
    </div>
    <p className="text-xs text-muted-foreground">The plot illustrates exact integer displacements
      in the slider range. The written argument applies to all real component pairs.
      No Lean formalization is claimed.</p>
  </section>;
}
