import { useState } from "react";

// Rate k/10, integer steps 0..10. All numerator/denominator integers
// stay below Number.MAX_SAFE_INTEGER on this bounded teaching domain.
export function growthAt(k: number, n: number) {
  const denominator = 10 ** n;
  const linear = n === 0 ? 1 : (10 + k * n) * 10 ** (n - 1);
  const exponential = (10 + k) ** n;
  return { denominator, linear, exponential };
}

// Compare the latest step's gains using the current step's common denominator.
export function growthIncrement(k: number, n: number) {
  if (n === 0) return null;
  const current = growthAt(k, n);
  const previous = growthAt(k, n - 1);
  return {
    denominator: current.denominator,
    linear: current.linear - 10 * previous.linear,
    exponential: current.exponential - 10 * previous.exponential,
  };
}

// Exact relative gains (gain divided by the immediately preceding value).
// The linear rule always adds k/10, but its base increases with n.
export function growthRelativeRates(k: number, n: number) {
  if (n === 0) return null;
  return {
    linear: { numerator: k, denominator: 10 + k * (n - 1) },
    exponential: { numerator: k, denominator: 10 },
  };
}

export default function GrowthLesson() {
  const [rate, setRate] = useState(5);
  const [step, setStep] = useState(6);
  const points = Array.from({ length: 11 }, (_, n) => growthAt(rate, n));
  const current = points[step];
  const increment = growthIncrement(rate, step);
  const relative = growthRelativeRates(rate, step);
  const peak = points[10].exponential / points[10].denominator;
  const ceiling = Math.max(4, Math.ceil(peak / 4) * 4);
  const x = (n: number) => 44 + 26 * n;
  const y = (v: number) => 194 - 168 * v / ceiling;
  const path = (kind: "linear" | "exponential") => points.map((p,n) => `${n ? "L" : "M"}${x(n)} ${y(p[kind]/p.denominator)}`).join(" ");
  const format = (v: number) => (v / current.denominator).toFixed(3);
  const percent = (f: { numerator: number; denominator: number }) => 100 * (f.numerator / f.denominator);
  const button = "rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary";
  return <section aria-label="Linear and exponential growth" className="space-y-4 rounded-xl border border-border p-4">
    <h3 className="text-xl font-bold">Same start, different rule</h3>
    <p>Start both quantities at 1. At every step, the linear rule adds a fixed amount r; the exponential rule multiplies the current value by 1 + r. Here r is a nonnegative fraction of the starting value.</p>
    <div className="grid gap-4 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 320 232" role="img" aria-label={`At step ${step} and rate ${rate*10} percent, linear value ${format(current.linear)}, exponential value ${format(current.exponential)} (rounded).`} className="w-full max-w-md mx-auto">
          {[0,1,2,3,4].map(i=><g key={i} fill="currentColor" fontSize="11">
            <line x1="44" x2="304" y1={y(ceiling*i/4)} y2={y(ceiling*i/4)} stroke="currentColor" opacity=".18"/>
            <text x="38" y={y(ceiling*i/4)+4} textAnchor="end">{ceiling*i/4}</text>
          </g>)}
          <path d="M44 20V194H304" fill="none" stroke="currentColor" opacity=".5"/>
          {[0,2,4,6,8,10].map(n=><text key={n} x={x(n)} y="210" textAnchor="middle" fontSize="11" fill="currentColor">{n}</text>)}
          <text x="174" y="227" textAnchor="middle" fontSize="11" fill="currentColor">Integer step n</text>
          <line x1={x(step)} x2={x(step)} y1="20" y2="194" stroke="currentColor" opacity=".5" strokeDasharray="2 3"/>
          <path data-testid="exponential-path" d={path("exponential")} fill="none" stroke="hsl(var(--primary))" strokeWidth="3"/>
          <path data-testid="linear-path" d={path("linear")} fill="none" stroke="currentColor" strokeWidth="1.7" strokeDasharray="5 4"/>
          {points.map((p,n)=><g key={n} fill="none">
            <circle cx={x(n)} cy={y(p.exponential/p.denominator)} r="2.5" stroke="hsl(var(--primary))"/>
            <rect x={x(n)-1.5} y={y(p.linear/p.denominator)-1.5} width="3" height="3" stroke="currentColor"/>
          </g>)}
          {step > 0 && <g fill="none" aria-hidden="true">
            <path data-testid="latest-exponential-segment" d={`M${x(step-1)} ${y(points[step-1].exponential/points[step-1].denominator)} L${x(step)} ${y(current.exponential/current.denominator)}`} stroke="hsl(var(--primary))" strokeWidth="4"/>
            <path data-testid="latest-linear-segment" d={`M${x(step-1)} ${y(points[step-1].linear/points[step-1].denominator)} L${x(step)} ${y(current.linear/current.denominator)}`} stroke="currentColor" strokeWidth="3" strokeDasharray="5 4"/>
          </g>}
          <circle data-testid="exponential-marker" cx={x(step)} cy={y(current.exponential/current.denominator)} r="6" fill="none" stroke="hsl(var(--primary))" strokeWidth="2"/>
          <rect data-testid="linear-marker" x={x(step)-3} y={y(current.linear/current.denominator)-3} width="6" height="6" fill="currentColor"/>
        </svg>
        <figcaption className="text-sm">Dashed line and squares: linear. Solid line and circles: exponential. The segments guide the eye between integer steps. Both share one linear vertical scale, adjusted when the rate changes. Thicker segments mark the latest step, if any.</figcaption>
      </figure>
      <div className="space-y-3">
        <label className="block text-sm font-medium">Growth rate: {rate*10}%
          <input className="block w-full accent-primary" type="range" min={0} max={10} step={1} value={rate} onChange={e=>setRate(Number(e.target.value))}/>
        </label>
        <label className="block text-sm font-medium">Number of steps: {step}
          <input className="block w-full accent-primary" type="range" min={0} max={10} step={1} value={step} onChange={e=>setStep(Number(e.target.value))}/>
        </label>
        <div className="flex flex-wrap gap-2">
          {[0,1,2,10].map(n=><button key={n} type="button" className={button} onClick={()=>setStep(n)}>Step {n}</button>)}
          <button type="button" className={button} onClick={()=>{setRate(5);setStep(6);}}>Reset</button>
        </div>
        <div aria-live="polite" className="space-y-2">
          <p>r = {rate/10}; n = {step}. Values rounded to three decimal places:</p>
          <p>Linear: 1 + nr ≈ <strong data-testid="linear-value">{format(current.linear)}</strong></p>
          <p>Exponential: (1 + r)ⁿ ≈ <strong data-testid="exponential-value">{format(current.exponential)}</strong></p>
          <p>Extra growth from multiplication ≈ <strong data-testid="growth-gap">{format(current.exponential-current.linear)}</strong></p>
          <p>{current.linear===current.exponential?"The two values are exactly equal.":"The exponential value is strictly larger."}</p>
          <div className="rounded-lg border border-border p-3 space-y-1">
            <p className="font-medium">Latest step: how much was added?</p>
            {increment ? <>
              <p>From step {step-1} to {step}:</p>
              <p>Linear gain ≈ <strong data-testid="linear-gain">{format(increment.linear)}</strong></p>
              <p>Exponential gain ≈ <strong data-testid="exponential-gain">{format(increment.exponential)}</strong></p>
              <p>{increment.linear===increment.exponential?"Equal gains this step.":"Multiplication adds more this step."} Linear always adds r; exponential adds r times its previous value.</p>
              {relative && <div className="pt-2 space-y-2">
                <p className="font-medium">Gain as a percentage of the previous value</p>
                <p className="text-xs text-muted-foreground">Both bars use the same 0–100% scale. Percentages are rounded to one decimal place.</p>
                {(["linear", "exponential"] as const).map(kind => <div key={kind} className="space-y-1">
                  <p>{kind === "linear" ? "Linear" : "Exponential"}: <strong data-testid={kind + "-relative-rate"}>{percent(relative[kind]).toFixed(1)}%</strong></p>
                  <div aria-hidden="true" className="h-2 w-full rounded bg-muted">
                    <div data-testid={kind + "-relative-bar"} className="h-full rounded bg-primary" style={{width: percent(relative[kind]) + "%"}}/>
                  </div>
                </div>)}
                <p>{relative.linear.denominator === relative.exponential.denominator || rate === 0 ? "Equal relative gains this step." : "The linear percentage has fallen; the exponential percentage is unchanged."}</p>
              </div>}
            </> : <p>No gain yet: step 0 is the starting value.</p>}
          </div>
        </div>
      </div>
    </div>
    <p><strong>Worked example:</strong> With r = 1/2, both start at 1 and reach 1.5 after one step. After two steps, linear growth gives 2, while exponential growth gives 2.25. On the second step, linear adds 0.5 again, while exponential adds 0.5 × 1.5 = 0.75. The extra 0.25 is growth on the previous increase. Relative to the previous value of 1.5, those gains are about 33.3% and exactly 50%, respectively.</p>
    <p><strong>Predict:</strong> For a positive rate, at which integer step do the two values first differ? What if r = 0? Compare the latest gains at steps 1 and 2. Will the linear percentage gain stay at 50% when r = 1/2?</p>
    <details><summary className="cursor-pointer font-medium">Reveal explanation</summary><p className="mt-2">At step two: (1 + r)² = 1 + 2r + r². The extra r² is positive if r &gt; 0. At zero rate, both stay at 1 forever. At step one both gains equal r; at step two multiplication adds r(1 + r), exceeding r by r² for positive r. The linear gain is fixed, but the value it is measured against grows, so the percentage falls; the exponential rule always adds the same proportion of its previous value.</p></details>
    <p><strong>Proof (Bernoulli’s inequality):</strong> For r ≥ 0 and integer n ≥ 0, (1 + r)ⁿ ≥ 1 + nr. The base n = 0 is equality. If the inequality holds at n, multiplying by 1 + r gives (1 + r)ⁿ⁺¹ ≥ (1 + nr)(1 + r) = 1 + (n + 1)r + nr² ≥ 1 + (n + 1)r. For r &gt; 0 and n ≥ 1 the extra term is positive, proving strict inequality from step two onward.</p>
    <p><strong>Exact relative gains:</strong> At step n ≥ 1, the linear gain divided by its previous value is r / (1 + (n − 1)r); the exponential gain divided by its previous value is r. For r &gt; 0, the linear fraction strictly decreases with n because its denominator increases while its numerator stays fixed. For r = 0 both relative gains are zero. At step zero there is no preceding step to compare.</p>
    <p className="text-xs text-muted-foreground">The plot and rounded readouts illustrate bounded numerical examples. The induction proves the general inequality independently of the plot; no new Lean formalization is claimed.</p>
  </section>;
}
