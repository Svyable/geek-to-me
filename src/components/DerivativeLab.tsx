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
  const tangentAtQ = p + tangent * h;
  const verticalGap = q - tangentAtQ;
  return { h, p, qx, q, rise, secant, tangent, tangentAtQ, verticalGap, error: secant - tangent,
    secantLine: clipLine(secant, p - secant * a),
    tangentLine: clipLine(tangent, p - tangent * a) };
}

export default function DerivativeLab() {
  const [a, setA] = useState(1);
  const [side, setSide] = useState<-1 | 1>(1);
  const [power, setPower] = useState(0);
  const [compareSides, setCompareSides] = useState(false);
  const model = derivativeModel(a, side, power);
  const opposite = derivativeModel(a, side === 1 ? -1 : 1, power);
  const leftSlope = Math.min(model.secant, opposite.secant);
  const rightSlope = Math.max(model.secant, opposite.secant);
  const { h, p, qx, q, rise, secant, tangent, tangentAtQ, verticalGap, error, secantLine, tangentLine } = model;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Derivatives: from two points to one slope</h2>
    <p>On y = x², fix P at x = a and move Q at x = a + h. The secant joins both points.
      Its slope is signed rise divided by signed run. The tangent is the line with the limiting slope at P.</p>
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 240 300" role="img" className="w-full max-w-xs mx-auto"
          aria-label={`Quadratic y = x squared. P at (${a}, ${p}), Q at (${qx}, ${q}). Secant slope ${secant}, tangent slope ${tangent}. Vertical gap above tangent at Q is ${verticalGap}. Both axes have equal scale.${compareSides ? ` Opposite secant through (${opposite.qx}, ${opposite.q}) has slope ${opposite.secant}. Left and right slopes ${leftSlope} and ${rightSlope} bracket the tangent.` : ""}`}>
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
          {compareSides && <g>
            <line x1={px(opposite.secantLine.left)} y1={py(opposite.secantLine.leftY)} x2={px(opposite.secantLine.right)} y2={py(opposite.secantLine.rightY)}
              stroke="currentColor" strokeWidth="1.8" strokeDasharray="8 3 1 3" data-testid="opposite-secant-line"/>
            <path d={`M${px(opposite.qx)} ${py(opposite.q)-4} l4 4 -4 4 -4 -4 Z`} fill="hsl(var(--background))" stroke="currentColor" data-testid="opposite-point"/>
          </g>}
          <path d={`M${px(a)} ${py(p)} H${px(qx)} V${py(q)}`} fill="none" stroke="currentColor" strokeWidth="1" data-testid="signed-step"/>
          {/* Compare heights at the same x-coordinate, not perpendicular distance. */}
          <line x1={px(qx)} y1={py(tangentAtQ)} x2={px(qx)} y2={py(q)} stroke="hsl(var(--primary))"
            strokeWidth="3" data-testid="tangent-gap"/>
          <path d={`M${px(qx)-4} ${py(tangentAtQ)} h8`} stroke="currentColor" strokeWidth="1.5" fill="none"/>
          <circle cx={px(a)} cy={py(p)} r="4" fill="hsl(var(--background))" stroke="currentColor" strokeWidth="1.5"/>
          <rect x={px(qx)-3} y={py(q)-3} width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
        <figcaption className="space-y-1 text-sm">
          <p>Solid curve: y = x². Long dashes: secant. Short dots: tangent. Solid step: signed run and rise. Thick vertical segment with a bottom cap: gap from the tangent to Q.</p>
          {compareSides && <p>Dash-dot line: opposite secant. Diamond: opposite point ({opposite.qx}, {opposite.q}). Both secants use the same absolute step.</p>}
          <p>Circle P: ({a}, {p}). Square Q: ({qx}, {q}). At tiny steps the marks and gap may overlap at this fixed scale; the exact readouts still distinguish them.</p>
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
        <label className="flex gap-2 items-center text-sm font-medium">
          <input type="checkbox" checked={compareSides} onChange={e=>setCompareSides(e.target.checked)} className="accent-primary"/>
          Compare both approach directions
        </label>
        <div className="rounded-lg border border-border p-3 space-y-2 break-words" aria-live="polite">
          <p>Signed run h = {h}; signed rise = {rise}.</p>
          <p>Secant slope = {secant}</p>
          <p>Tangent slope = {tangent}</p>
          <p>Signed slope error = {error}</p>
          <p>Height of tangent at x = {qx}: {tangentAtQ}</p>
          <p>Vertical gap above tangent = {verticalGap}</p>
          {compareSides && <div className="border-t border-border pt-2 space-y-1">
            <p data-testid="slope-bracket">Left slope {leftSlope} &lt; tangent slope {tangent} &lt; right slope {rightSlope}.</p>
            <p data-testid="slope-width">Width of slope bracket = {rightSlope-leftSlope}.</p>
            <p>For this quadratic, both slopes are equally far from the tangent. Halving the step halves the bracket width. Averaging the two slopes gives the exact tangent slope here; this is not a general test for differentiability.</p>
          </div>}
          <p>Each halving also halves the absolute slope error, but quarters the vertical gap. At h = 0 the quotient is undefined; the slider never reaches zero.</p>
        </div>
        <button type="button" onClick={()=>{setA(1);setSide(1);setPower(0);setCompareSides(false);}} className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary">Reset</button>
      </div>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: a = 1, h = 1</h3>
      <p>P = (1, 1) and Q = (2, 4). The secant slope is (4 − 1)/(2 − 1) = 3.
        Halve h to 1/2 and the secant slope becomes 2.5. The limiting slope is 2. At h = 1, the tangent has height 3 at Q's x-coordinate, so the gap is 4 − 3 = 1.</p>
      <p><strong>Predict:</strong> At a = 1, approach from the left instead. Will the secant slope be greater or less than 2? At h = −1/2, will Q be above or below the tangent, and by how much?</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">Less than 2. At h = −1/2 it is 1.5, yet Q is still above the tangent by 1/4. Turn on both directions: the right slope is 2.5, so the two slopes bracket 2 with width 1. Halving the magnitude of h makes either side approach slope 2 and reduces the vertical gap by a factor of four.</p>
      </details>
      <p><strong>Proof (algebra and limit):</strong> For every real a and nonzero real h, expand (a+h)² − a² = 2ah + h².
        Dividing by h gives 2a + h. Its difference from 2a is h, so for every ε &gt; 0, taking 0 &lt; |h| &lt; ε makes the absolute slope error less than ε.
        Hence the two-sided limit is 2a, which proves the derivative of x² at every real a. At equal distances d &gt; 0, the left and right slopes are 2a − d and 2a + d, so their bracket has width 2d and midpoint 2a. This exact symmetry is special to the quadratic. For example, at zero the function |x| has slopes −1 and 1 at every distance, with average zero but no derivative.</p>
      <p><strong>Proof (vertical gap):</strong> The tangent has height a² + 2ah at x = a + h. Subtract it from (a+h)² to get h².
        This is positive for every nonzero h, regardless of side, and replacing h by h/2 gives h²/4.
        This is a vertical difference, not the shortest distance to the tangent line.</p>
    </div>
    <p className="text-xs text-muted-foreground">The diagram illustrates the geometry, and the finite dyadic examples are numerical evidence.
      The written proof covers all real inputs, not just the controls. No Lean formalization is claimed.</p>
  </section>;
}
