import { useMemo, useState } from "react";

/** Arithmetic, not an acoustic frequency law. */
export function squareResidue(n: number): number {
  return ((n * n) % 12 + 12) % 12;
}

/** Ideal uniform string fixed at both ends; n is a positive mode number. */
export function stringHarmonic(n: number, fundamentalHz: number) {
  return {
    frequencyHz: n * fundamentalHz,
    totalNodes: n + 1,
    interiorNodes: n - 1,
  };
}

const firstTwelve = Array.from({ length: 12 }, (_, i) => i + 1);
const possibleSquareResidues = [0, 1, 4, 9];
const point = (residue: number, radius: number) => {
  const angle = -Math.PI / 2 + (2 * Math.PI * residue) / 12;
  return { x: 150 + radius * Math.cos(angle), y: 150 + radius * Math.sin(angle) };
};

function standingWavePath(n: number): string {
  return Array.from({ length: 481 }, (_, i) => {
    const t = i / 480;
    return (i === 0 ? "M" : "L") + (20 + 600 * t).toFixed(2) +
      " " + (95 - 50 * Math.sin(n * Math.PI * t)).toFixed(2);
  }).join(" ");
}

export default function HarmonicSquareLab() {
  const [n, setN] = useState(3);
  const [fundamentalHz, setFundamentalHz] = useState(110);
  const squared = n * n;
  const clockNumber = n % 12;
  const squareClock = squareResidue(n);
  const mode = stringHarmonic(n, fundamentalHz);
  const wave = useMemo(() => standingWavePath(n), [n]);

  return (
    <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-6">
      <header className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Arithmetic meets wave physics</p>
        <h2 className="text-2xl font-bold">Square clocks & standing waves</h2>
        <p className="max-w-3xl text-muted-foreground">
          Inspired by a hand-drawn “1 to 12 Harmonics” chart: use the same integer n in
          two different models. A square number is n²; a physical harmonic of an ideal
          fixed string has frequency n times its fundamental. The pictures rhyme, but
          these are different laws.
        </p>
      </header>

      <label className="block max-w-xl space-y-2 text-sm font-medium">
        Harmonic index n: <output className="font-mono text-primary">{n}</output>
        <input aria-label="Harmonic index n" className="block w-full accent-primary" type="range"
          min={1} max={24} step={1} value={n} onChange={e => setN(Number(e.target.value))} />
      </label>

      <div className="grid gap-6 lg:grid-cols-2">
        <figure className="space-y-3">
          <h3 className="text-lg font-semibold">Square residues on a twelve-position clock</h3>
          <svg viewBox="0 0 300 300" role="img"
            aria-label={"Modulo 12 clock. n is at " + (clockNumber || 12) +
              "; n squared is at " + (squareClock || 12) + "."}
            className="mx-auto w-full max-w-[330px]">
            <circle cx="150" cy="150" r="116" fill="none" stroke="currentColor" strokeOpacity=".4" strokeWidth="2" />
            {firstTwelve.map(k => {
              const residue = k % 12;
              const tick = point(residue, 116);
              const label = point(residue, 138);
              return <g key={k}>
                <circle cx={tick.x} cy={tick.y} r="3" fill="currentColor" />
                <text x={label.x} y={label.y + 5} textAnchor="middle" fontSize="14" fill="currentColor">{k}</text>
              </g>;
            })}
            {possibleSquareResidues.map(k => {
              const p = point(k, 97);
              return <circle key={k} cx={p.x} cy={p.y} r="12"
                fill="hsl(var(--primary))" fillOpacity=".12" stroke="hsl(var(--primary))" strokeOpacity=".3" />;
            })}
            <circle cx={point(clockNumber, 80).x} cy={point(clockNumber, 80).y} r="9"
              fill="hsl(var(--background))" stroke="currentColor" strokeWidth="3" />
            <circle cx={point(squareClock, 60).x} cy={point(squareClock, 60).y} r="9"
              fill="hsl(var(--primary))" stroke="hsl(var(--background))" strokeWidth="2" />
            <text x="150" y="153" textAnchor="middle" fontSize="14" fill="currentColor">mod 12</text>
          </svg>
          <figcaption className="space-y-2 text-sm">
            <p><span className="font-semibold">Outlined dot:</span> n mod 12 = {clockNumber}.
              {" "}<span className="font-semibold text-primary">Filled dot:</span> n² mod 12 = {squareClock}.</p>
            <p>Faint rings mark every square residue possible on this clock: 0, 1, 4, 9.
              The diagram records remainders, not measured vibration nodes.</p>
          </figcaption>
        </figure>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Squares from 1² to 12²</h3>
          <p className="text-sm text-muted-foreground">Select any square, or move the slider to 13–24 to continue the pattern.</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" aria-label="Choose a square number">
            {firstTwelve.map(k =>
              <button key={k} type="button" aria-label={"Set n to " + k} aria-pressed={k === n}
                onClick={() => setN(k)}
                className={"rounded-lg border p-3 text-center transition-colors focus-visible:outline focus-visible:outline-primary " +
                  (k === n ? "border-primary bg-primary/15" : "border-border bg-background hover:border-primary/50")}>
                <span className="block font-mono text-sm">{k}² = {k * k}</span>
                <span className="block text-xs text-muted-foreground">remainder {squareResidue(k)}</span>
              </button>
            )}
          </div>
          <div className="rounded-xl border border-border bg-background p-4 space-y-2" aria-live="polite">
            <p className="font-mono text-xl text-primary">{n}² = {squared}</p>
            <p className="font-mono">{squared} mod 12 = {squareClock}</p>
            <p className="text-sm">The next square grows by an odd number:
              {" "}(n + 1)² − n² = 2n + 1 = {2 * n + 1}.</p>
          </div>
          <p className="text-sm">Prediction: Why does the residue sequence repeat after just six steps,
            even on a twelve-position clock?</p>
          <details className="rounded-lg border border-border p-3 text-sm">
            <summary className="cursor-pointer font-semibold">Reveal the exact proof</summary>
            <p className="mt-2">For every integer n, (n + 6)² − n² = 12n + 36,
              which is divisible by 12. Thus the square residues repeat every six steps.
              Checking n = 1,…,6 gives 1, 4, 9, 4, 1, 0; these are the only residues.</p>
          </details>
        </div>
      </div>

      <div className="border-t border-border pt-6 space-y-4">
        <h3 className="text-lg font-semibold">The separate physics experiment: one fixed string</h3>
        <p className="text-sm text-muted-foreground">The ends are held still. The n-th mode has n loops,
          n − 1 interior nodes, and n + 1 nodes when both fixed endpoints count.</p>
        <figure className="space-y-2">
          <svg viewBox="0 0 640 190" role="img" className="w-full rounded-lg bg-background"
            aria-label={"Ideal fixed string, harmonic " + n + ": " + mode.interiorNodes +
              " interior nodes and two fixed-end nodes."}>
            <line x1="20" y1="95" x2="620" y2="95" stroke="currentColor" strokeOpacity=".35" strokeDasharray="4 5" />
            <path d={wave} fill="none" stroke="hsl(var(--primary))" strokeWidth="3" />
            <g data-testid="wave-nodes">
              {Array.from({ length: mode.totalNodes }, (_, k) =>
                <circle key={k} cx={20 + 600 * k / n} cy="95" r="4.5"
                  fill="hsl(var(--background))" stroke="currentColor" strokeWidth="2" />
              )}
            </g>
            <text x="20" y="171" fontSize="13" fill="currentColor">fixed end</text>
            <text x="620" y="171" textAnchor="end" fontSize="13" fill="currentColor">fixed end</text>
          </svg>
          <figcaption className="text-xs text-muted-foreground">Snapshot of sin(nπx/L) at a fixed time, not a live simulation or sound recording.</figcaption>
        </figure>
        <label className="block max-w-xl space-y-2 text-sm font-medium">
          Fundamental frequency (Hz): <output className="font-mono text-primary">{fundamentalHz}</output>
          <input aria-label="Fundamental frequency (Hz)" className="block w-full accent-primary"
            type="range" min={50} max={440} step={10} value={fundamentalHz}
            onChange={e => setFundamentalHz(Number(e.target.value))} />
        </label>
        <div className="grid gap-3 sm:grid-cols-3" aria-live="polite">
          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-muted-foreground">Mode frequency: n × f₁</p>
            <p className="font-mono text-xl text-primary">{mode.frequencyHz} Hz</p>
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-muted-foreground">Interior nodes</p>
            <p className="font-mono text-xl">{mode.interiorNodes}</p>
          </div>
          <div className="rounded-lg border border-border p-3">
            <p className="text-xs text-muted-foreground">Nodes including endpoints</p>
            <p className="font-mono text-xl">{mode.totalNodes}</p>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Evidence boundary: the source chart uses “HRZ,” whose meaning is not established here.
        No particular frequency in hertz follows from a square-number diagram alone.
        For fixed-string harmonic physics, see{" "}
        <a className="text-primary underline underline-offset-2"
          href="https://www.cs.cmu.edu/~15322/book/ch12/00.html" target="_blank" rel="noreferrer">
          CMU, Introduction to Computer Music, §12.0
        </a>.
      </p>
    </section>
  );
}
