import { useState } from "react";
import { rotation } from "@/lib/notationLab";

const axis = "hsl(var(--muted-foreground))";
const ink = "hsl(var(--primary))";
const control = "rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary";
const clean = (n: number) => Math.abs(n) < 1e-10 ? 0 : n;
const fmt = (n: number) => clean(n).toFixed(4);
const waveX = (angle: number) => 36 + angle * 264 / 360;
const waveY = (value: number) => 105 - 70 * value;

// An integer degree angle equals this reduced rational multiple of π radians.
export function degreeToPiFraction(angle: number) {
  let a = angle, b = 180;
  while (b !== 0) [a, b] = [b, a % b];
  return { numerator: angle / a, denominator: 180 / a };
}
function radiansLabel(angle: number) {
  const { numerator, denominator } = degreeToPiFraction(angle);
  if (numerator === 0) return "0";
  return (numerator === 1 ? "" : numerator) + "π" + (denominator === 1 ? "" : "/" + denominator);
}

// Fold a direction onto the first quadrant; the angle to the nearest horizontal ray
// is in [0, 90]. At either endpoint the reference triangle is degenerate.
export function referenceAngle(angle: number) {
  const halfTurn = ((angle % 180) + 180) % 180;
  return Math.min(halfTurn, 180 - halfTurn);
}

// Both graphs use the very same rotation model. The paths sample one full turn.
export function unitCircleModel(angle: number) {
  const { re, im } = rotation(angle);
  const cosine = clean(re), sine = clean(im);
  return {
    cosine, sine,
    circle: { x: 150 + 100 * cosine, y: 150 - 100 * sine },
    wave: { x: waveX(angle), cosineY: waveY(cosine), sineY: waveY(sine) },
  };
}
// Compute the product by complex arithmetic, not by evaluating the sum of the angles.
export function rotationComposition(alpha: number, beta: number) {
  const z = rotation(alpha), w = rotation(beta);
  const product = {
    re: clean(z.re * w.re - z.im * w.im),
    im: clean(z.re * w.im + z.im * w.re),
  };
  return { z, w, product, total: alpha + beta, wrapped: (alpha + beta) % 360 };
}
const complexLabel = ({ re, im }: { re: number; im: number }) =>
  fmt(re) + (clean(im) < 0 ? " − " : " + ") + fmt(Math.abs(im)) + "i";

// Velocity with respect to radians, not degrees: multiplication by i.
export function rotationVelocity(angle: number) {
  const { cosine: x, sine: y } = unitCircleModel(angle);
  const vx = clean(-y), vy = x;
  const start = { x: 150 + 70 * x, y: 150 - 70 * y };
  const end = { x: start.x + 70 * vx, y: start.y - 70 * vy };
  // Arrowhead wings are measured in display pixels; the radius and velocity share a scale.
  const head = [
    { x: end.x - 10 * vx + 5 * x, y: end.y + 10 * vy - 5 * y },
    { x: end.x - 10 * vx - 5 * x, y: end.y + 10 * vy + 5 * y },
  ];
  return { x, y, vx, vy, start, end, head };
}

const samples = Array.from({ length: 181 }, (_, i) => unitCircleModel(2 * i).wave);
const wavePath = (key: "cosineY" | "sineY") =>
  samples.map((p, i) => (i ? "L" : "M") + p.x + " " + p[key]).join(" ");

export default function UnitCircleLab() {
  const [angle, setAngle] = useState(180);
  const [beta, setBeta] = useState(90);
  const velocity = rotationVelocity(angle);
  const composition = rotationComposition(angle, beta);
  const { z, w, product, total, wrapped } = composition;
  const px = (v: number) => 150 + 100 * clean(v);
  const py = (v: number) => 150 - 100 * clean(v);
  const arcX = (v: number) => 150 + 72 * clean(v);
  const arcY = (v: number) => 150 - 72 * clean(v);
  const { cosine, sine, circle, wave } = unitCircleModel(angle);
  const reference = referenceAngle(angle);
  return <section className="space-y-5 rounded-2xl border border-border bg-card p-5 md:p-8 shadow-lg">
    <h2 className="text-2xl font-bold">Unit circle to waves: eⁱᶿ · rotation is multiplication</h2>
    <p>Rotate a point on a circle of radius 1. Its horizontal coordinate is cos θ and its vertical coordinate is sin θ.
      Track those two coordinates against the angle to see where the waves come from. A half turn is 180° = π radians, so an angle in degrees converts to radians by multiplying by π/180.</p>
    <label className="block space-y-2 text-sm font-medium">
      <span className="flex flex-wrap justify-between gap-2">Angle θ (degrees)<span className="font-mono">{angle}°</span></span>
      <input type="range" min={0} max={360} step={1} value={angle}
        onChange={e => setAngle(Number(e.target.value))} className="block w-full accent-primary"/>
    </label>
    <div className="flex flex-wrap gap-2">
      {[0, 90, 180, 270, 360].map(n => <button type="button" key={n}
        className={control} onClick={() => setAngle(n)} aria-pressed={angle === n}>{n}°</button>)}
      <button type="button" className={control} onClick={() => { setAngle(180); setBeta(90); }}>Reset</button>
    </div>
    <figure className="space-y-3">
      <div className="grid gap-4 md:grid-cols-2 md:items-center">
        <svg viewBox="0 0 300 290" className="mx-auto w-full max-w-sm" role="img"
          aria-label={`Unit circle at ${angle} degrees: cosine ${fmt(cosine)}, sine ${fmt(sine)}`}>
          <circle cx="150" cy="150" r="100" fill="none" stroke={axis} strokeDasharray="4 5"/>
          <path d="M30 150H270 M150 30V270" stroke={axis}/>
          <g fill="currentColor" fontSize="12">
            <text x="270" y="142" textAnchor="end">x</text><text x="159" y="35">y</text>
            <text x="250" y="166" textAnchor="middle">1</text><text x="50" y="166" textAnchor="middle">−1</text>
            <text x="140" y="54" textAnchor="end">1</text><text x="140" y="254" textAnchor="end">−1</text>
            <text x="12" y="17">Rotation: {angle}°</text>
          </g>
          <line x1="150" y1="150" x2={circle.x} y2={circle.y} stroke={ink} strokeWidth="2"/>
          <path d={`M${circle.x} ${circle.y} V150 M${circle.x} ${circle.y} H150`}
            fill="none" stroke={axis} strokeDasharray="3 4"/>
          <line x1="150" y1="150" x2={circle.x} y2="150" stroke={ink} strokeWidth="4"/>
          <line x1="150" y1="150" x2="150" y2={circle.y} stroke="currentColor" strokeWidth="4" strokeDasharray="6 3"/>
          <circle cx={circle.x} cy={circle.y} r="5" fill={ink} stroke="currentColor" data-testid="circle-point"/>
        </svg>
        <svg viewBox="0 0 330 220" className="mx-auto w-full max-w-sm" role="img"
          aria-label={`Sine and cosine waves over 0 to 360 degrees, cursor ${angle} degrees: cosine ${fmt(cosine)}, sine ${fmt(sine)}`}>
          <path d="M36 35H300 M36 175H300" stroke={axis} strokeDasharray="3 4" opacity=".5"/>
          <path d="M36 27V183 M36 105H300" stroke={axis}/>
          <g fill="currentColor" fontSize="12">
            <text x="30" y="39" textAnchor="end">1</text><text x="30" y="109" textAnchor="end">0</text>
            <text x="30" y="179" textAnchor="end">−1</text>
            {[0, 90, 180, 270, 360].map(n => <text key={n} x={waveX(n)} y="201" textAnchor="middle">{n}°</text>)}
            <text x="36" y="15">Coordinate vs. angle θ</text>
          </g>
          <path d={wavePath("cosineY")} fill="none" stroke={ink} strokeWidth="2.5"/>
          <path d={wavePath("sineY")} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 3"/>
          <line x1={wave.x} x2={wave.x} y1="27" y2="183" stroke={axis} strokeDasharray="2 3"/>
          <circle cx={wave.x} cy={wave.cosineY} r="5" stroke={ink} strokeWidth="2" fill="hsl(var(--card))" data-testid="cosine-point"/>
          <rect x={wave.x-3} y={wave.sineY-3} width="6" height="6" fill="currentColor" data-testid="sine-point"/>
        </svg>
      </div>
      <figcaption className="text-sm space-y-1">
        <p>Cosine: horizontal projection, solid line and circle marker. Sine: vertical projection, dashed line and square marker.
          The wave cursor and rotating point share the same angle.</p>
        <div aria-live="polite" className="space-y-1">
          <p className="font-mono">θ = {angle}°; cos θ = {fmt(cosine)}; sin θ = {fmt(sine)}</p>
          <p data-testid="radian-angle">Exact angle: {angle}° = {radiansLabel(angle)} radians.</p>
          <p data-testid="complex-coordinate">Complex coordinate (rounded): {fmt(cosine)} {sine < 0 ? "−" : "+"} {fmt(Math.abs(sine))}i.</p>
          <div className="border-t border-border pt-2 space-y-1">
            <p className="font-semibold">From similar triangles to signed coordinates</p>
            <p data-testid="reference-angle">Angle to the nearest horizontal ray: {reference}°.</p>
            <p data-testid="reference-legs">Horizontal leg length ≈ {fmt(Math.abs(cosine))}; vertical leg length ≈ {fmt(Math.abs(sine))}; hypotenuse = 1.</p>
            <p data-testid="reference-state">{reference === 0 || reference === 90
              ? "On an axis: one leg is zero, so the reference triangle is degenerate."
              : "The radius, horizontal leg and dotted vertical segment form a right triangle. Lengths are positive; coordinates carry direction."}</p>
          </div>
        </div>
      </figcaption>
    </figure>
    <div className="space-y-3 rounded-lg border border-border p-3">
      <h3 className="font-semibold">Worked example: a quarter turn</h3>
      <p>At 90° (π/2 radians), the point is (0, 1). Cosine is 0 and sine is 1.
        Euler's formula writes the same point as eⁱᶿ = cos θ + i sin θ, with θ measured in radians.
        At 180° = π radians it gives −1, hence e<sup>iπ</sup> + 1 = 0. At 270° = 3π/2 radians, the same formula gives −i.</p>
      <p><strong>Predict:</strong> Starting at 90°, what is the exact radian angle and complex coordinate after another half turn (180°)? What happens to both coordinates?</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">Both coordinates change sign. For example, 90° gives (0, 1) and 270° gives (0, −1).
          The new angle is 270° = 3π/2 radians and the complex coordinate is −i. After a full turn the original coordinates return.</p>
      </details>
      <p><strong>Similar-triangle example:</strong> At 45° the right triangle has equal legs. Pythagoras gives each leg length 1/√2. Thus the coordinates are (1/√2, 1/√2). <strong>Predict:</strong> Move the angle to 135°. Which coordinate changes sign, and do the leg lengths change?</p>
      <details><summary className="cursor-pointer font-medium">Reveal reference-triangle prediction</summary>
        <p className="mt-2">The horizontal coordinate changes sign, the vertical coordinate stays positive, and both leg lengths remain 1/√2. Reflection across the vertical axis preserves distances.</p>
      </details>
      <p><strong>Why the triangle ratios agree:</strong> For any non-axis direction, the acute angle α to the nearest horizontal ray is the reference angle. Every right triangle with this acute angle is similar, so adjacent/hypotenuse and opposite/hypotenuse are independent of triangle size. On the unit circle the hypotenuse equals 1: |cos θ| = cos α and |sin θ| = sin α. Restore the signs from the direction of each projection (left or down is negative). On the axes one leg vanishes, and the coordinates are directly (±1, 0) or (0, ±1).</p>
      <p><strong>Proof (geometry):</strong> By the unit-circle definitions, the coordinates of the point P are
        (cos θ, sin θ). Its distance from the origin is 1, so Pythagoras gives cos² θ + sin² θ = 1.
        A half turn sends every point (x, y) to (−x, −y), proving the sign change for every angle.
        A full turn returns every point to itself, proving both coordinates repeat every 360° (2π radians).</p>
    </div>
    <div className="space-y-4 rounded-lg border border-border p-3">
      <h3 className="text-lg font-semibold">Multiply two rotations</h3>
      <p>Start at 1, turn through θ to reach z, then turn through φ to reach zw. The first angle is shared with the circle and waves above. On the unit circle, multiplication by w rotates without stretching.</p>
      <label className="block space-y-2 text-sm font-medium">
        <span className="flex flex-wrap justify-between gap-2">Second angle φ (degrees)<span className="font-mono">{beta}°</span></span>
        <input type="range" min={0} max={360} step={1} value={beta}
          onChange={e => setBeta(Number(e.target.value))} className="block w-full accent-primary"/>
      </label>
      <div className="flex flex-wrap gap-2">
        {[0, 90, 180, 270, 360].map(n => <button type="button" key={n} className={control}
          aria-pressed={beta === n} onClick={() => setBeta(n)}>Second {n}°</button>)}
        <button type="button" className={control} onClick={() => { setAngle(90); setBeta(90); }}>Try two quarter turns</button>
      </div>
      <figure className="space-y-3">
        <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-sm" role="img"
          aria-label={`First rotation ${angle} degrees, then ${beta} degrees counterclockwise; product at ${wrapped} degrees`}>
          <circle cx="150" cy="150" r="100" fill="none" stroke={axis} strokeDasharray="3 5"/>
          <path d="M30 150H270 M150 30V270" stroke={axis}/>
          <g fill="currentColor" fontSize="14">
            <text x="263" y="140">1</text><text x="37" y="140" textAnchor="end">−1</text>
            <text x="160" y="45">i</text><text x="160" y="264">−i</text>
          </g>
          <line x1="150" y1="150" x2={px(z.re)} y2={py(z.im)} stroke="currentColor" strokeDasharray="6 4" strokeWidth="3"/>
          <line x1="150" y1="150" x2={px(product.re)} y2={py(product.im)} stroke={ink} strokeWidth="2"/>
          {beta === 360 ? <circle cx="150" cy="150" r="72" fill="none" stroke={axis} strokeWidth="2" strokeDasharray="2 3"/>
            : beta > 0 && <path d={`M${arcX(z.re)} ${arcY(z.im)} A72 72 0 ${beta > 180 ? 1 : 0} 0 ${arcX(product.re)} ${arcY(product.im)}`}
                fill="none" stroke={axis} strokeWidth="2" strokeDasharray="2 3"/>}
          <circle cx={px(z.re)} cy={py(z.im)} r="9" fill="none" stroke="currentColor" strokeWidth="2" data-testid="first-rotation-point"/>
          <path d={`M${px(product.re)} ${py(product.im)-5} l5 5 -5 5 -5 -5 Z`} fill={ink} stroke="currentColor" data-testid="product-rotation-point"/>
        </svg>
        <figcaption className="space-y-2 text-sm">
          <p>Open circle and dashed radius: z after the first turn. Diamond and solid radius: zw after the second turn.
            Dotted inner arc: the second counterclockwise turn (a whole inner circle for 360°). The markers coincide when the second turn is 0° or 360°.</p>
          <div aria-live="polite" className="space-y-1">
            <p data-testid="rotation-factors">z ≈ {complexLabel(z)}; w ≈ {complexLabel(w)}</p>
            <p data-testid="rotation-product">Product zw ≈ {complexLabel(product)}</p>
            <p data-testid="rotation-sum">Exact total: {angle}° + {beta}° = {total}° = {radiansLabel(total)} radians; direction {wrapped}° modulo 360°.</p>
          </div>
        </figcaption>
      </figure>
      <p><strong>Worked example:</strong> Two quarter turns multiply i by i. Since i² = −1, the result is a half turn: 90° + 90° = 180°.</p>
      <p><strong>Predict:</strong> If the first turn is 270° and the second is 180°, what is the final direction and complex number?</p>
      <details><summary className="cursor-pointer font-medium">Reveal rotation prediction</summary>
        <p className="mt-2">The total is 450° (5π/2 radians), equivalent to 90° after removing one complete turn. The product is (−i)(−1) = i.</p>
      </details>
      <p><strong>Proof (algebra and geometry):</strong> For any point x + iy, multiplication by cos φ + i sin φ gives
        (x cos φ − y sin φ) + i(x sin φ + y cos φ), using i² = −1.
        These are exactly the coordinates of a rotation: its images of the unit basis vectors are (cos φ, sin φ) and
        (−sin φ, cos φ), and rotation is linear. Therefore multiplying the unit point at θ by the unit point at φ
        gives the unit point at θ + φ. This proves angle addition without assuming Euler's exponential formula.</p>
    </div>
    <div className="space-y-3 rounded-lg border border-border p-3">
      <h3 className="text-lg font-semibold">Why the complex exponential rotates</h3>
      <p>Imagine the angle t increasing at one radian per second. The position z(t) = cos t + i sin t has velocity z′(t) = −sin t + i cos t = iz(t). Multiplication by i turns the radius through a quarter turn to give the tangent velocity.</p>
      <label className="block space-y-2 text-sm font-medium">
        <span className="flex flex-wrap justify-between gap-2">Velocity angle (degrees)<span className="font-mono">{angle}°</span></span>
        <input type="range" min={0} max={360} step={1} value={angle}
          onChange={e => setAngle(Number(e.target.value))} className="block w-full accent-primary"/>
      </label>
      <figure className="space-y-2">
        <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-xs" role="img"
          aria-label={`At ${angle} degrees, position (${fmt(velocity.x)}, ${fmt(velocity.y)}) and tangent velocity (${fmt(velocity.vx)}, ${fmt(velocity.vy)}) per radian.`}>
          <circle cx="150" cy="150" r="70" fill="none" stroke={axis} strokeDasharray="3 5"/>
          <path d="M30 150H270 M150 30V270" stroke={axis}/>
          <g fill="currentColor" fontSize="12">
            <text x="270" y="141" textAnchor="end">real</text>
            <text x="159" y="35">imaginary</text>
          </g>
          <line x1="150" y1="150" x2={velocity.start.x} y2={velocity.start.y}
            stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 4"/>
          <circle cx={velocity.start.x} cy={velocity.start.y} r="5" fill="hsl(var(--card))" stroke="currentColor" strokeWidth="2"/>
          <line x1={velocity.start.x} y1={velocity.start.y} x2={velocity.end.x} y2={velocity.end.y}
            stroke={ink} strokeWidth="3" data-testid="velocity-arrow"/>
          <polyline points={[velocity.head[0], velocity.end, velocity.head[1]].map(p => p.x + "," + p.y).join(" ")}
            fill="none" stroke={ink} strokeWidth="3"/>
        </svg>
        <figcaption className="space-y-1 text-sm">
          <p>Dashed radius and open circle: position. Solid arrow starting at the circle: instantaneous velocity, not the point reached one second later. Both vectors use the same scale.</p>
          <div aria-live="polite" className="space-y-1">
            <p>Exact angle: {radiansLabel(angle)} radians.</p>
            <p data-testid="velocity-position">Position z ≈ {complexLabel({ re: velocity.x, im: velocity.y })}</p>
            <p data-testid="velocity-value">Velocity iz ≈ {complexLabel({ re: velocity.vx, im: velocity.vy })} per second.</p>
          </div>
        </figcaption>
      </figure>
      <p><strong>Worked example:</strong> At t = 0, the position is 1 and the velocity is i (upward). At t = π/2, the position is i and the velocity is −1 (leftward).</p>
      <p><strong>Predict:</strong> At t = π, the position is −1. Does the velocity point toward the center, upward, or downward?</p>
      <details><summary className="cursor-pointer font-medium">Reveal velocity prediction</summary>
        <p className="mt-2">Downward: i(−1) = −i. The speed remains one and the velocity is perpendicular to the radius.</p>
      </details>
      <p><strong>Proof (calculus):</strong> In radians, the derivatives of cos t and sin t are −sin t and cos t. Thus z′ = iz and z(0) = 1. The complex exponential w(t) = e<sup>it</sup> also satisfies w′ = iw and w(0) = 1, by the derivative rule for the exponential. To show they coincide, let d = z − w. Then d′ = id. Writing d = a + ib gives a′ = −b and b′ = a, so (a² + b²)′ = 2a(−b) + 2ba = 0. Since d(0) = 0, a² + b² stays zero and d = 0. Therefore e<sup>it</sup> = cos t + i sin t; at t = π this gives Euler's identity.</p>
      <p className="text-xs text-muted-foreground">This argument assumes the standard differentiation rules for sine, cosine and the complex exponential. The arrow and rounded coordinates illustrate the solution; the written argument establishes the identity from those rules. No new Lean proof is claimed.</p>
    </div>
    <p className="text-xs text-muted-foreground">The paths and decimal values are numerical illustrations; the geometric
      and algebraic arguments prove the coordinate identities, periodicity and rotation composition. The separate calculus argument derives Euler's formula from the standard differentiation rules. No new Lean formalization is claimed.</p>
  </section>;
}
