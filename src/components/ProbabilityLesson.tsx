import { useState } from "react";

const outcomes = [-2, 0, 2] as const;
export const exactTwoStepCounts = [1, 2, 1] as const;

// Two bits encode the two signs of each simulated walk. The seeded generator
// supplies a reproducible illustration, not independent random bits by proof.
export function twoStepCounts(seed: number, trials: number) {
  let state = seed >>> 0;
  const counts = [0, 0, 0];
  for (let i = 0; i < trials; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const bits = state >>> 30;
    const positiveSteps = (bits & 1) + (bits >>> 1);
    counts[positiveSteps]++;
  }
  return counts;
}

// For positive integer trial counts, the nearest integer to trials / 2
// gives this exact minimum numerator over the common denominator 2 * trials.
export function minimumReturnErrorNumerator(trials: number) {
  return trials % 2;
}

export default function ProbabilityLesson() {
  const [trials, setTrials] = useState(10);
  const [seed, setSeed] = useState(1);
  const counts = twoStepCounts(seed, trials);
  const observed = counts.map(c => c / trials);
  // |returns / trials - 1/2|, computed before rounding.
  const errorNumerator = Math.abs(2 * counts[1] - trials);
  const errorDenominator = 2 * trials;
  const minimumError = minimumReturnErrorNumerator(trials);
  const py = (p: number) => 180 - 144 * p;
  const button = "rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary";
  return <section aria-label="Exact probability and simulated frequency" className="space-y-4 rounded-xl border border-border p-4">
    <h3 className="text-xl font-bold">Two coin flips, three destinations</h3>
    <p>Start at zero. For each of two independent fair coin flips, move one unit left for tails or one unit right for heads.
      Every walk ends at −2, 0 or +2. How often do we return to zero?</p>
    <div className="grid gap-4 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 320 216" role="img" aria-label={`Two-step walk: exact probabilities 25%, 50%, 25%. In ${trials} simulated walks, counts at minus two, zero and plus two are ${counts.join(", ")} respectively.`} className="w-full max-w-md mx-auto">
          {[0,.25,.5,.75,1].map(p=><g key={p} fill="currentColor" fontSize="11">
            <line x1="42" x2="312" y1={py(p)} y2={py(p)} stroke="currentColor" opacity=".2"/>
            <text x="36" y={py(p)+4} textAnchor="end">{p*100}%</text>
          </g>)}
          {outcomes.map((endpoint,i)=>{
            const x=58+88*i, p=exactTwoStepCounts[i]/4;
            return <g key={endpoint}>
              <rect data-testid="exact-bar" x={x} y={py(p)} width="27" height={180-py(p)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 2"/>
              <rect data-testid="observed-bar" x={x+30} y={py(observed[i])} width="27" height={180-py(observed[i])} fill="hsl(var(--primary)/.4)" stroke="currentColor"/>
              <text x={x+28} y="197" textAnchor="middle" fill="currentColor" fontSize="13">{endpoint>0?"+2":endpoint===-2?"−2":"0"}</text>
            </g>;
          })}
          <text x="177" y="212" textAnchor="middle" fill="currentColor" fontSize="10">Walk endpoint</text>
        </svg>
        <figcaption className="text-sm">Dashed outlines (left): exact probability. Filled bars (right): simulated frequency.
          The vertical scale stays at 0–100%, including when a single outcome fills it.</figcaption>
      </figure>
      <div className="space-y-3">
        <label className="block text-sm font-medium">Number of simulated walks: {trials}
          <input className="block w-full accent-primary" type="range" min={1} max={1000} step={1} value={trials} onChange={e=>setTrials(Number(e.target.value))}/>
        </label>
        <div className="flex flex-wrap gap-2">
          {[10,100,1000].map(n=><button type="button" key={n} className={button} onClick={()=>setTrials(n)}>{n} walks</button>)}
          <button type="button" className={`${button} disabled:opacity-50`} disabled={trials === 1000} onClick={()=>setTrials(n=>Math.min(n+1,1000))}>Add one walk</button>
        </div>
        <p className="text-sm">Sequence {seed}: increasing the count extends the same seeded sequence; decreasing it reuses the earlier prefix.</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={button} onClick={()=>setSeed(s=>(s+1)>>>0)}>New sequence</button>
          <button type="button" className={button} onClick={()=>{setSeed(1);setTrials(10);}}>Reset</button>
        </div>
        <div aria-live="polite" className="space-y-2">
          <p className="font-medium">Return to zero: exactly 1/2; observed {counts[1]}/{trials} (≈ {(100*observed[1]).toFixed(1)}%).</p>
          <p>Distance from the exact return probability: <strong>{errorNumerator}/{errorDenominator}</strong> (≈ {(100*errorNumerator/errorDenominator).toFixed(1)} percentage points).</p>
          <p>Best possible distance with {trials} walks: <strong>{minimumError}/{errorDenominator}</strong> (≈ {(100*minimumError/errorDenominator).toFixed(1)} percentage points). {minimumError === 0 ? "An exact 50% frequency is possible, but not guaranteed." : "An exact 50% frequency is impossible with an odd number of walks."}</p>
          <table className="w-full text-sm text-left">
            <caption className="sr-only">Exact probabilities and observed frequencies by endpoint</caption>
            <thead><tr><th scope="col">Endpoint</th><th scope="col">Exact</th><th scope="col">Observed</th></tr></thead>
            <tbody>{outcomes.map((x,i)=><tr key={x} className="border-t border-border">
              <th scope="row" className="py-1 font-normal">{x}</th><td>{exactTwoStepCounts[i]===2?"1/2":"1/4"}</td>
              <td>{counts[i]}/{trials} (≈ {(100*observed[i]).toFixed(1)}%)</td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </div>
    <div className="space-y-2">
      <p><strong>Worked example:</strong> In the first 10 walks of the default sequence, 6 return to zero. The observed frequency is 6/10 = 60%, even though the exact probability is 50%.</p>
      <p><strong>Predict:</strong> If the first two walks include one return, can adding a third walk move the observed frequency farther from 1/2?</p>
      <button type="button" className={button} onClick={()=>{setSeed(1);setTrials(2);}}>Try prediction: first two walks</button>
      <p className="text-sm">This loads the first two walks of sequence 1, with one return. Predict, then use Add one walk above to test what happens to the distance from 1/2.</p>
      <details><summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">Yes. If the third walk returns, the frequency moves from 1/2 to 2/3. If it does not, the frequency becomes 1/3. Either way its distance from 1/2 grows from 0 to 1/6. In sequence 1 the third walk returns, so the observed frequency becomes 2/3.</p>
      </details>
      <p><strong>Proof under the fair independent coin model:</strong> The four equally likely ordered pairs are TT, TH, HT and HH. Their endpoints are −2, 0, 0 and +2. Thus the probabilities are 1/4, 2/4 and 1/4. The two mixed pairs give the return probability 1/2 exactly, regardless of any simulated counts.</p>
      <p><strong>Why the best possible error depends on the sample size:</strong> With n walks and r returns, the distance from 1/2 is |2r − n|/(2n). When n is even, r = n/2 gives zero error. When n is odd, 2r − n is an odd integer and its smallest possible absolute value is 1, attained at r = (n−1)/2 or (n+1)/2. So the best possible distance is 1/(2n) for odd n. This is a limit on what the frequency can equal, not a prediction of the observed error.</p>
      <p>The law of large numbers says that for independent repeated walks the empirical frequencies converge to their true probabilities almost surely; it does not promise improvement at every step.</p>
      <p className="text-xs text-muted-foreground">The bars illustrate the difference; the observed counts are deterministic pseudorandom simulation evidence, not proof of randomness or of convergence. Fractions are exact; displayed percentages are rounded. No new Lean formalization is claimed.</p>
    </div>
  </section>;
}
