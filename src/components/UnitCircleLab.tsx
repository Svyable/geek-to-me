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
const samples = Array.from({ length: 181 }, (_, i) => unitCircleModel(2 * i).wave);
const wavePath = (key: "cosineY" | "sineY") =>
  samples.map((p, i) => (i ? "L" : "M") + p.x + " " + p[key]).join(" ");

export default function UnitCircleLab() {
  const [angle, setAngle] = useState(180);
  const { cosine, sine, circle, wave } = unitCircleModel(angle);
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
      <button type="button" className={control} onClick={() => setAngle(180)}>Reset</button>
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
      <p><strong>Proof (geometry):</strong> By the unit-circle definitions, the coordinates of the point P are
        (cos θ, sin θ). Its distance from the origin is 1, so Pythagoras gives cos² θ + sin² θ = 1.
        A half turn sends every point (x, y) to (−x, −y), proving the sign change for every angle.
        A full turn returns every point to itself, proving both coordinates repeat every 360° (2π radians).</p>
    </div>
    <p className="text-xs text-muted-foreground">The paths and decimal values are numerical illustrations; the geometric
      argument proves the identities and periodicity above, not Euler's formula itself. No new Lean formalization is claimed.</p>
  </section>;
}
