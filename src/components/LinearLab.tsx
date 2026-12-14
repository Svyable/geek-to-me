import { useState } from "react";

// Both axes use the same fixed scale. The sliders keep A and B inside [-6,6]².
const limit = 6;
type SignedRun = -2 | -1 | 1 | 2;
const ticks = Array.from({ length: 13 }, (_, i) => i - limit);
const px = (x: number) => 160 + 22 * x;
const py = (y: number) => 160 - 22 * y;

export function linearModel(m: number, b: number, run: SignedRun = 2) {
  const rise = m * run;
  const endY = b + rise;
  // Clip the line analytically to the square, including a horizontal line.
  const hits = m === 0 ? [-limit, limit] : [(-limit - b) / m, (limit - b) / m];
  const left = Math.max(-limit, Math.min(...hits));
  const right = Math.min(limit, Math.max(...hits));
  return { run, rise, endY, left, right, leftY: m * left + b, rightY: m * right + b };
}

export default function LinearLab() {
  const [m, setM] = useState(1);
  const [b, setB] = useState(1);
  const [run, setRun] = useState<SignedRun>(2);
  const { rise, endY, left, right, leftY, rightY } = linearModel(m, b, run);
  const equation = `y = ${m}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}`;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Linear functions: where you start, how fast you change</h2>
    <p>In y = mx + b, the slope m tells you the change in y per unit increase in x.
      The intercept b tells you where the line crosses the vertical axis.</p>
    <div className="grid gap-5 md:grid-cols-2 md:items-start">
      <figure className="space-y-2">
        <svg viewBox="0 0 320 320" role="img" className="w-full max-w-md mx-auto"
          aria-label={`Coordinate plane: ${equation}. A at (0, ${b}), B at (${run}, ${endY}). Run ${run}, signed rise ${rise}. Both axes use the same scale. ${b === 0 ? "The function passes through the origin." : "The dotted segment joins the origin to B, not along the function line."}`}>
          <g stroke="currentColor" strokeOpacity=".18" strokeWidth=".7">
            {ticks.map(t => <g key={t}><line x1={px(t)} x2={px(t)} y1={py(-limit)} y2={py(limit)}/>
              <line x1={px(-limit)} x2={px(limit)} y1={py(t)} y2={py(t)}/></g>)}
          </g>
          <g stroke="currentColor" strokeWidth="1.2">
            <line x1={px(-limit)} x2={px(limit)} y1={py(0)} y2={py(0)}/>
            <line x1={px(0)} x2={px(0)} y1={py(-limit)} y2={py(limit)}/>
          </g>
          <g fill="currentColor" fontSize="12">
            {ticks.filter(t => t % 2 === 0).map(t => <g key={t}>
              <text x={px(t)} y="309" textAnchor="middle">{t}</text>
              <text x="19" y={py(t)+4} textAnchor="end">{t}</text>
            </g>)}
            <text x="304" y="154">x</text><text x="169" y="18">y</text>
          </g>
          <line x1={px(left)} y1={py(leftY)} x2={px(right)} y2={py(rightY)}
            stroke="hsl(var(--primary))" strokeWidth="3" data-testid="function-line"/>
          {b !== 0 && <line x1={px(0)} y1={py(0)} x2={px(run)} y2={py(endY)}
            stroke="currentColor" strokeWidth="1.7" strokeDasharray="1 4" strokeLinecap="round" data-testid="origin-to-b"/>}
          <path d={`M${px(0)} ${py(b)} H${px(run)} V${py(endY)}`}
            stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" fill="none" data-testid="rise-run"/>
          <circle cx={px(0)} cy={py(b)} r="5" fill="hsl(var(--background))" stroke="currentColor" strokeWidth="2"/>
          <rect x={px(run)-5} y={py(endY)-5} width="10" height="10" fill="hsl(var(--background))" stroke="currentColor" strokeWidth="2"/>
        </svg>
        <figcaption className="text-sm space-y-1">
          <p>Circle A: (0, {b}), the y-intercept. Square B: ({run}, {endY}).</p>
          <p>Solid line: function. Dashed step: run, then signed rise. One grid square is one unit on either axis.</p>
          <p>{b === 0 ? "The origin-to-B segment lies on the function line." : "Dotted segment: origin (0, 0) to B, a different slope from the function line."}</p>
        </figcaption>
      </figure>
      <div className="space-y-4">
        <label className="block text-sm font-medium">Slope m: {m}
          <input type="range" min={-2} max={2} step={1} value={m}
            onChange={e => setM(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <label className="block text-sm font-medium">Intercept b: {b}
          <input type="range" min={-2} max={2} step={1} value={b}
            onChange={e => setB(Number(e.target.value))} className="block w-full accent-primary"/>
        </label>
        <label className="block text-sm font-medium">Signed run from A to B
          <select value={run} onChange={e => setRun(Number(e.target.value) as SignedRun)}
            className="block w-full rounded border border-border bg-background p-2">
            <option value={-2}>−2 (left)</option>
            <option value={-1}>−1 (left)</option>
            <option value={1}>+1 (right)</option>
            <option value={2}>+2 (right)</option>
          </select>
        </label>
        <div className="rounded-lg border border-border p-3 space-y-2" aria-live="polite">
          <p className="font-mono">{equation}</p>
          <p>Run = {run}; signed rise = {rise}.</p>
          <p className="font-mono">Slope = {rise} / {run} = {m}</p>
          <p>{m === 0 ? "Horizontal: no rise." : m > 0 ? "The line rises to the right." : "The line falls to the right."}</p>
          <div className="border-t border-border pt-2 space-y-1 text-sm">
            <p className="font-semibold">Is the relationship proportional?</p>
            <p data-testid="origin-ratio">At B, y/x = {endY} / {run} = {endY/run}.</p>
            <p data-testid="proportional-status">{b === 0 ? "Yes: the line passes through the origin and y/x equals m at every nonzero x." : "No: the line misses the origin and y/x at B differs from m."}</p>
            <p>The slope uses changes from A to B, not the coordinates of B alone. The ratio y/x is undefined at x = 0.</p>
          </div>
          <p className="text-sm">Moving {run < 0 ? "left" : "right"} from A to B: {rise === 0 ? "no vertical change" : rise < 0 ? "down" : "up"}{rise === 0 ? "." : ` ${Math.abs(rise)} units.`} A zero run is excluded because the slope quotient would divide by zero.</p>
        </div>
        <button type="button" onClick={() => { setM(1); setB(1); setRun(2); }}
          className="rounded-lg border border-border px-3 py-2 focus-visible:outline focus-visible:outline-primary">Reset</button>
      </div>
    </div>
    <div className="rounded-lg border border-border p-3 space-y-2">
      <h3 className="font-semibold">Worked example: y = x + 1</h3>
      <p>Start at (0, 1). Two units to the right, the point is (2, 3).
        The rise is 3 − 1 = 2, so the slope is 2 / 2 = 1. But at B, y/x = 3/2, not 1. With b = 0 instead, B is (2, 2) and y/x = 2/2 = 1.</p>
      <p><strong>Predict:</strong> Keep m = 1 and change b from 1 to −2. Does the slope change?
        Before changing m, set b = 0. Predict whether the origin-to-B ratio now equals the slope. Then set b = −2 again and set m = −2. In two steps right, will y increase or decrease? Predict what happens to the rise and slope if you switch the run to −2.</p>
      <details>
        <summary className="cursor-pointer font-medium">Reveal explanation</summary>
        <p className="mt-2">Changing b shifts the line vertically without changing its slope.
          When b = 0 the function passes through the origin and the two slopes agree. When b is nonzero, the ratio from the origin differs from the slope between A and B. With m = −2, two steps right give a rise of −4, meaning four units down. Two steps left give a rise of +4, but 4 / (−2) is still −2. Reversing the direction changes both signs, not the slope.</p>
      </details>
      <p><strong>Proof (algebra):</strong> For any real m and b and distinct real x₁, x₂,
        the change in y is (mx₂ + b) − (mx₁ + b) = m(x₂ − x₁).
        Divide by the nonzero run x₂ − x₁ to obtain m.
        At x = 0, y = b. For x ≠ 0, y/x = m + b/x; this equals m exactly when b = 0. Thus y = mx + b describes a proportional relationship y = mx precisely when b = 0 (including the zero function). This is an algebraic proof, independent of the graph.</p>
    </div>
    <p className="text-xs text-muted-foreground">The graph illustrates exact arithmetic for the selected integer inputs.
      The algebra applies to real coefficients, not vertical lines. No Lean formalization is claimed.</p>
  </section>;
}
