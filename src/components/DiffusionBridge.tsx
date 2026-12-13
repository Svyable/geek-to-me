import { useState } from "react";
import { Link } from "react-router-dom";
import KaTeX from "@/components/KaTeX";
import ProbabilityLesson from "./ProbabilityLesson";
import { heatKernel, walkDistribution } from "@/lib/diffusion";

export default function DiffusionBridge() {
  const [time,setTime]=useState(1);
  const [alpha,setAlpha]=useState(.5);
  const [steps,setSteps]=useState(16);
  const sigma=Math.sqrt(2*alpha*time);
  const law=walkDistribution(steps,alpha,time);
  const dx=2*sigma/Math.sqrt(steps);
  // Fixed spatial scale: expanding the time or diffusivity visibly widens the curve.
  const limit=8, height=210, peak=2.2;
  const px=(x:number)=>35+(x+limit)/(2*limit)*470;
  const py=(y:number)=>height-y/peak*180;
  const curve=Array.from({length:321},(_,i)=>{
    const x=-limit+2*limit*i/320;
    return (i?"L":"M")+px(x)+" "+py(heatKernel(x,alpha,time));
  }).join(" ");
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">One Gaussian, three mathematical worlds</h2>
    <p>On the whole real line, a unit point mass diffusing with constant α has the same density as scaled Brownian motion starting at zero. A finite symmetric random walk provides a discrete approximation.</p>
    <ProbabilityLesson/>
    <h3 className="text-lg font-semibold">From two steps to many</h3>
    <p>In the next experiment the bars are theoretical probabilities per unit of lattice spacing, not the simulated frequencies above.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`K_t(x)=\frac{e^{-x^2/(4\alpha t)}}{\sqrt{4\pi\alpha t}},\qquad \sqrt{2\alpha}B_t\sim\mathcal N(0,2\alpha t)`}/></div>
    <svg viewBox="0 0 540 242" role="img" aria-label={`Gaussian density and exact finite random walk histogram, ${steps} steps, variance ${2*alpha*time}`} className="w-full rounded-lg bg-background">
      <defs><clipPath id="diffusion-plot"><rect x="35" y="20" width="470" height="190"/></clipPath></defs>
      <path d="M35 20V210H505" fill="none" stroke="currentColor" opacity=".5"/>
      <g clipPath="url(#diffusion-plot)">
        {law.map(({x,probability},i)=><rect key={i} x={px(x-dx/2)} y={py(probability/dx)} width={Math.max(0,px(dx)-px(0)-.7)} height={height-py(probability/dx)} fill="hsl(var(--primary))" opacity=".3"/>)}
        <path d={curve} stroke="hsl(var(--primary))" fill="none" strokeWidth="2.5"/>
      </g>
      <g fill="currentColor" fontSize="11">{[-8,-4,0,4,8].map(x=><text key={x} x={px(x)} y="228" textAnchor="middle">{x}</text>)}</g>
    </svg>
    <p className="text-xs text-muted-foreground">Solid: analytic heat kernel. Bars: exact combinatorial walk probabilities divided by lattice spacing (not sampled trajectories). Plot window is finite; mass outside it is not shown.</p>
    <label className="block text-sm">Time: {time.toFixed(2)}<input className="block w-full accent-primary" type="range" min=".2" max="4" step=".05" value={time} onChange={e=>setTime(Number(e.target.value))}/></label>
    <label className="block text-sm">Diffusivity α: {alpha.toFixed(2)}<input className="block w-full accent-primary" type="range" min=".2" max="1" step=".05" value={alpha} onChange={e=>setAlpha(Number(e.target.value))}/></label>
    <label className="block text-sm">Walk steps: {steps}<input className="block w-full accent-primary" type="range" min="2" max="128" step="2" value={steps} onChange={e=>setSteps(Number(e.target.value))}/></label>
    <div className="grid grid-cols-2 gap-4 rounded-lg border border-border p-4"><div>Variance<p className="font-mono text-xl">{(sigma*sigma).toFixed(3)}</p></div><div>Standard deviation<p className="font-mono text-xl">{sigma.toFixed(3)}</p></div></div>
    <h3 className="text-lg font-semibold">Why these are connected</h3>
    <p>Write a symmetric walk as the sum of n independent signs, each multiplied by √(2αt/n). The endpoint variance is exactly 2αt. The central limit theorem gives convergence in distribution to the centered normal law with that variance as n grows; it does not turn any finite walk into Brownian motion.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`\partial_t K_t=\left(-\frac{1}{2t}+\frac{x^2}{4\alpha t^2}\right)K_t=\alpha\partial_{xx}K_t`}/></div>
    <p>The derivative identity verifies the heat PDE for t&gt;0. The kernel has unit integral and tends to a point mass as t decreases to zero. This is the real-line model, distinct from the periodic spectral experiment. These are classical results and numerical illustrations, not machine-certified proofs.</p>
    <div className="flex flex-wrap gap-4 text-primary underline underline-offset-4">{[["heat","Periodic heat experiment"],["standard-normal-density","Normal density"],["real-line-heat-kernel","Heat kernel"],["brownian-marginal","Brownian marginal"]].map(([id,label])=><Link key={id} to={"/atlas/"+id+"?lens="+(id==="heat"?"experiments":"anatomy")}>{label} →</Link>)}</div>
    <a className="text-primary underline underline-offset-4" href="https://math.nyu.edu/faculty/goodman/teaching/StochCalc2013/notes/Week4.pdf">NYU: Brownian motion and the heat equation →</a>
  </section>;
}
