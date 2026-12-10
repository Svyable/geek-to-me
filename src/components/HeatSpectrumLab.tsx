import { useState } from "react";
import KaTeX from "@/components/KaTeX";
import { heatAmplitude, heatMean, heatModes, heatTemperature, heatVariance } from "@/lib/heatSpectrum";

export default function HeatSpectrumLab() {
  const [time, setTime] = useState(0.15);
  const [alpha, setAlpha] = useState(0.5);
  const width = 520, left = 35, right = 505;
  const y = (u: number) => 200 - 42 * u;
  const curve = (t: number) => Array.from({length: 257}, (_, i) =>
    (i ? "L" : "M") + (left + (right-left)*i/256) + " " + y(heatTemperature(2*Math.PI*i/256, alpha, t))).join(" ");
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Heat diffusion · mathematics as a low-pass filter</h2>
    <p className="text-muted-foreground">A dimensionless one-dimensional ring with periodic boundary conditions, no heat sources, and constant diffusivity. The initial profile is a finite sum of three cosine modes plus a constant. Each mode solves the PDE exactly; the graph samples that analytic solution numerically.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`u(x,t)=2+\sum_{n\in\{1,3,7\}}a_n e^{-\alpha n^2t}\cos(nx)`}/></div>
    <svg viewBox={`0 0 ${width} 225`} role="img" aria-label={`Initial and diffused temperature, time ${time}, diffusivity ${alpha}`} className="w-full rounded-lg bg-background">
      <path d="M35 20V200H505" stroke="currentColor" opacity=".5" fill="none"/>
      <path d={`M35 ${y(heatMean)}H505`} stroke="currentColor" opacity=".5" strokeDasharray="2 4"/>
      <path d={curve(0)} stroke="currentColor" opacity=".6" strokeDasharray="6 4" fill="none" strokeWidth="2"/>
      <path d={curve(time)} stroke="hsl(var(--primary))" fill="none" strokeWidth="3"/>
      <g fill="currentColor" fontSize="12"><text x="35" y="218">0</text><text x="260" y="218">π</text><text x="485" y="218">2π</text><text x="8" y={y(2)+4}>2</text><text x="8" y={y(4)+4}>4</text></g>
    </svg>
    <p className="text-xs text-muted-foreground">Dashed: initial profile · solid: current temperature · dotted: conserved mean</p>
    <label className="block text-sm">Time t: {time.toFixed(2)}<input className="block w-full accent-primary" type="range" min="0" max="5" step="0.01" value={time} onChange={e=>setTime(Number(e.target.value))}/></label>
    <label className="block text-sm">Diffusivity α: {alpha.toFixed(2)}<input className="block w-full accent-primary" type="range" min="0.1" max="2" step="0.05" value={alpha} onChange={e=>setAlpha(Number(e.target.value))}/></label>
    <button className="rounded-lg border border-border px-3 py-2" onClick={()=>{setTime(0);setAlpha(0.5)}}>Reset to initial profile</button>
    <h3 className="text-lg font-semibold">Watch the spectrum disappear</h3>
    {heatModes.map(({frequency, amplitude})=>{
      const current = heatAmplitude(frequency, amplitude, alpha, time);
      return <div key={frequency} className="space-y-1"><div className="flex justify-between text-sm"><span>Mode n = {frequency}</span><span className="font-mono">{current.toFixed(5)} / {amplitude.toFixed(1)}</span></div><div className="h-3 rounded bg-secondary overflow-hidden"><div className="h-full bg-primary" style={{width: (100*current/amplitude)+"%"}}/></div></div>;
    })}
    <div className="grid grid-cols-2 gap-4 rounded-lg border border-border p-4"><div>Mean<p className="text-xl font-mono">{heatMean.toFixed(2)}</p></div><div>Spatial variance<p className="text-xl font-mono">{heatVariance(alpha,time).toFixed(6)}</p></div></div>
    <h3 className="text-lg font-semibold">Why the equation works</h3>
    <p>For a single mode, differentiating twice in space multiplies it by −n². The PDE therefore becomes an ordinary differential equation for its amplitude.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`A_n'(t)=-\alpha n^2 A_n(t),\quad A_n(t)=a_n e^{-\alpha n^2t}`}/></div>
    <p>Linearity lets us add these exact solutions. The constant mode stays fixed, whereas nonzero frequencies decay; higher frequencies decay faster. Orthogonality gives the variance as half the sum of squared amplitudes.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`\frac{1}{2\pi}\int_0^{2\pi}(u-2)^2\,dx=\frac12\sum_n a_n^2e^{-2\alpha n^2t}`}/></div>
    <p className="text-sm text-muted-foreground">This periodic Fourier-series model is not a continuous Fourier transform or a general-purpose PDE solver. The derivation is classical mathematics, not a Lean-certified proof.</p>
    <a className="text-primary underline underline-offset-4" href="https://see.stanford.edu/materials/lsoftaee261/transcripts/TheFourierTransformAndItsApplications-Lecture05.html">Source: Stanford EE261, Fourier analysis and the heat equation →</a>
  </section>;
}
