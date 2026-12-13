import { useState } from "react";

// One fixed unit scale on both axes; a and a+h stay in [-3,3].
const px = (x: number) => 120 + 26 * x;
const py = (y: number) => 255 - 26 * y;

export function clipLine(m: number, b: number) {
  const hits = m === 0 ? [-3, 3] : [(-1 - b) / m, (9 - b) / m];
  const left = Math.max(-3, Math.min(...hits));
  const right = Math.min(3, Math.max(...hits));
  return { left, right, leftY: m * left + b, rightY: m * right + b };
}

// Dyadic slider values give exact binary arithmetic in this bounded model.
export function derivativeModel(a: number, side: -1 | 1, power: number) {
  const h = side * 2 ** (-power);
  const p = a * a;
  const qx = a + h;
  const q = qx * qx;
  const rise = q - p;
  const secant = 2 * a + h;
  const tangent = 2 * a;
  return { h, p, qx, q, rise, secant, tangent, error: secant - tangent,
    secantLine: clipLine(secant, p - secant * a),
    tangentLine: clipLine(tangent, p - tangent * a) };
}

export default function DerivativeLab() {
  const [a, setA] = useState(1);
  const [side, setSide] = useState<-1 | 1>(1);
  const [power, setPower] = useState(0);
  const model = derivativeModel(a, side, power);
  const { h, p, qx, q, rise, secant, tangent, error, secantLine, tangentLine } = model;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Derivatives: from two points to one slope</h2>
    <p>On y = x², fix P at x = a and move Q at x = a + h. The secant joins both points.
      Its slope is signed rise divided by signed run. The tangent is the line with the limiting slope at P.</p>
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 240 300" role="img" className="w-full max-w-xs mx-auto"
          aria-label={`Quadratic y = x squared. P at (${a}, ${p}), Q at (${qx}, ${q}). Secant slope ${secant}, tangent slope ${tangent}. Both axes have equal scale.`}>
          <g stroke="currentColor" strokeOpacity=".18" strokeWidth=".7">
            {Array.from({length:7}, (_, i) => i - 3).map(x => <line key={x} x1={px(x)} x2={px(x)} y1={py(-1)} y2={py(9)}/>)}
            {Array.from({length:11}, (_, i) => i - 1).map(y => <line key={y} x1={px(-3)} x2={px(3)} y1={py(y)} y2={py(y)}/>)}
          </g>
          <path d={`M${px(-3)} ${py(0)} H${px(3)} M${px(0)} ${py(-1)} V${py(9)}`} stroke="currentColor" fill="none"/>
          <g fill="currentColor" fontSize="11">
            {[-3,-2,-1,0,1,2,3].map(x => <text key={x} x={px(x)} y="295" textAnchor="middle">{x}</text>)}
            {[0,2,4,6,8].map(y => <text key={y} x="33" y={py(y)+4} textAnchor="end">{y}</text>)}
            <text x="207" y={py(0)+4}>x</text><text x="128" y="15">y</text>
          </g>
          {/* Quadratic Bezier is exactly y=x² on this interval; control point is not on the curve. */}
          <path d={`M${px(-3)} ${py(9)} Q${px(0)} ${py(-9)} ${px(3)} ${py(9)}`} fill="none" stroke="hsl(var(--primary))" strokeWidth="2.5"/>
          <line x1={px(tangentLine.left)} y1={py(tangentLine.leftY)} x2={px(tangentLine.right)} y2={py(tangentLine.rightY)}
            stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 3" data-testid="tangent-line"/>
          <line x1={px(secantLine.left)} y1={py(secantLine.leftY)} x2={px(secantLine.right)} y2={py(secantLine.rightY)}
            stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" data-testid="secant-line"/>
          <path d={`M${px(a)} ${py(p)} H${px(qx)} V${py(q)}`} fill="none" stroke="currentColor" strokeWidth="1" data-testid="signed-step"/>
          <circle cx={px(a)} cy={py(p)} r="4" fill="hsl(var(--background))" stroke="currentColor" strokeWidth="1.5"/>
          <rect x={px(qx)-3} y={py(q)-3} width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        <figcaption className="space-y-1 text-sm">
          <p>Solid curve: y = x². Long dashes: secant. Short dots: tangent. Solid step: signed run and rise.</p>
          <p>Circle P: ({a}, {p}). Square Q: ({qx}, {q}). At tiny steps the marks may overlap at this fixed scale; the coordinates still distinguish the points.</p>
        </figcaption>
      </figure>
      <div className="space-y-4">
        <label className="block text-sm font-medium">Fixed point a: {a}
          <input type="range" min={-2} max={2} step={1} value={a} onChange={e=>setA(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <label className="block text-sm font-medium">Approach from
          <select className="mt-1 block w-full rounded border border-border bg-background p-2" value={side} onChange={e=>setSide(e.target.value === "-1" ? -1 : 1)}>
            <option value={1}>Right (positive h)</option><option value={-1}>Left (negative h)</option>
          </select>
        </label>
        <label className="block text-sm font-medium">Halvings of step length: {power}
          <input type="range" min={0} max={5} step={1} value={power} onChange={e=>setPower(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <div className="rounded-lg border border-border p-3 space-y-2 break-words" aria-live="polite">
          <p>Signed run h = {h}; signed rise = {rise}.</p>
          <p>Secant slope = {secant}</p>
          <p>Tangent slope = {tangent}</p>
          <p>Signed slope error = {error}</p>
          <p>Each halving also halves the absolute slope error. At h = 0 the quotient is undefined; the slider never reaches zero.</p>
        </div>
        <button type="button" onClick={()=>{setA(1);setSide(1);setPower(0);}} className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary">Reset</button>
      </div>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: a = 1, h = 1</h3>
      <p>P = (1, 1) and Q = (2, 4). The secant slope is (4 − 1)/(2 − 1) = 3.
        Halve h to 1/2 and the secant slope becomes 2.5. The limiting slope is 2.</p>
      <p><strong>Predict:</strong> At a = 1, approach from the left instead. Will the secant slope be greater or less than 2?</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">Less than 2. At h = −1/2 it is 1.5. Halving the magnitude of h makes either side approach 2.</p>
      </details>
      <p><strong>Proof (algebra and limit):</strong> For every real a and nonzero real h, expand (a+h)² − a² = 2ah + h².
        Dividing by h gives 2a + h. Its difference from 2a is h, so for every ε &gt; 0, taking 0 &lt; |h| &lt; ε makes the absolute slope error less than ε.
        Hence the two-sided limit is 2a, which proves the derivative of x² at every real a.</p>
    </div>
    <p className="text-xs text-muted-foreground">The diagram illustrates the geometry, and the finite dyadic examples are numerical evidence.
      The written proof covers all real inputs, not just the controls. No Lean formalization is claimed.</p>
  </section>;
}
