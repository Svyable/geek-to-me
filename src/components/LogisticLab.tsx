import { useMemo, useState } from "react";
import { logisticOrbit } from "@/lib/logisticMap";

const STEPS = 100;
export default function LogisticLab() {
  const [r, setR] = useState(3.9);
  const [initial, setInitial] = useState(0.2);
  const [delta, setDelta] = useState(0.000001);
  const nearby = initial + delta;
  const [a, b] = useMemo(() => [logisticOrbit(r, initial, STEPS), logisticOrbit(r, nearby, STEPS)], [r, initial, nearby]);
  const path = (xs: number[]) => xs.map((x, i) => (i ? "L" : "M") + (35 + 470 * i / STEPS) + " " + (205 - 180 * x)).join(" ");
  const separation = Math.abs(a[STEPS] - b[STEPS]);
  const maxSeparation = Math.max(...a.map((x, i) => Math.abs(x - b[i])));
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 shadow-lg">
    <h2 className="text-2xl font-bold">Chaos lab · the logistic map</h2>
    <p className="mt-2 text-muted-foreground">Iterate xₙ₊₁ = r xₙ(1 − xₙ). A deterministic rule can produce stable, periodic or irregular behavior. Compare two nearly identical starting values.</p>
    <svg viewBox="0 0 540 240" className="my-6 w-full rounded-lg bg-background" role="img" aria-label="Two logistic-map orbits over 100 iterations">
      {[0, 0.5, 1].map(y => <g key={y}><line x1="35" x2="505" y1={205-180*y} y2={205-180*y} stroke="hsl(var(--muted-foreground))" opacity=".25"/><text x="4" y={209-180*y} fontSize="12" fill="hsl(var(--muted-foreground))">{y}</text></g>)}
      <path d={path(a)} fill="none" stroke="hsl(var(--primary))" strokeWidth="2"/>
      <path d={path(b)} fill="none" stroke="hsl(var(--foreground))" strokeWidth="1.4" strokeDasharray="4 3"/>
      <text x="35" y="228" fontSize="12" fill="currentColor">0</text><text x="480" y="228" fontSize="12" fill="currentColor">100</text>
    </svg>
    <p className="text-xs text-muted-foreground">Solid: first orbit · dashed: nearby orbit · horizontal axis: iteration</p>
    <div className="my-5 grid gap-5 sm:grid-cols-2">
      <label className="block">Growth parameter r: <output className="font-mono text-primary">{r.toFixed(2)}</output><input className="block w-full accent-current" type="range" min="0" max="4" step="0.01" value={r} onChange={e=>setR(Number(e.target.value))}/></label>
      <label className="block">Initial value: <output className="font-mono text-primary">{initial.toFixed(2)}</output><input className="block w-full accent-current" type="range" min="0.01" max="0.99" step="0.01" value={initial} onChange={e=>setInitial(Number(e.target.value))}/></label>
      <label className="block">Initial perturbation<select className="mt-2 block w-full rounded border border-border bg-background p-2" value={delta} onChange={e=>setDelta(Number(e.target.value))}>{[0.000001,0.00001,0.0001,0.001].map(d=><option key={d} value={d}>{d}</option>)}</select></label>
      <div aria-live="polite" className="text-sm"><p>Final separation: <strong className="font-mono">{separation.toExponential(3)}</strong></p><p>Maximum separation: <strong className="font-mono">{maxSeparation.toExponential(3)}</strong></p></div>
    </div>
    <div className="flex flex-wrap gap-2">{[[2.8,"Stable fixed point"],[3.2,"Period two"],[3.9,"Irregular orbit"]].map(([value,label])=><button key={value} className="rounded-lg border border-border px-3 py-2 hover:border-primary" onClick={()=>{setR(Number(value));setInitial(0.2);setDelta(0.000001);}}>{label}</button>)}</div>
    <div className="mt-6 space-y-3 text-sm">
      <p><strong>Why stability changes:</strong> for r &gt; 1 the nonzero fixed point is x* = 1 − 1/r. The derivative at x* equals 2 − r, so it is locally attracting for 1 &lt; r &lt; 3 and repelling for r &gt; 3. At r = 3 the linear stability test is inconclusive.</p>
      <p><strong>Try it:</strong> compare r = 2.8 and 3.2, then r = 3.9. Change the initial perturbation. Does the final separation tell the whole story?</p>
      <p className="text-muted-foreground">Finite floating-point trajectories illustrate sensitivity; they do not prove chaos or establish the asymptotic behavior of a parameter. Periodic windows exist even in the irregular regime.</p>
    </div>
  </section>;
}
