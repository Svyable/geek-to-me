import { useMemo,useState } from "react";
import KaTeX from "@/components/KaTeX";
import { logisticOrbit, finiteLyapunov, bifurcationSamples } from "@/lib/logistic";
const xPixel=(r:number)=>30+(r-2.5)/1.5*480;
const yPixel=(x:number)=>220-200*x;
export default function ChaosLab(){
  const [r,setR]=useState(3.8);
  const [seed,setSeed]=useState(.371);
  const diagram=useMemo(()=>bifurcationSamples(2.5,4,480).map(({r,values})=>values.map(x=>"M"+xPixel(r).toFixed(1)+" "+yPixel(x).toFixed(1)+"h.4").join("")).join(""),[]);
  const a=logisticOrbit(r,seed,80), b=logisticOrbit(r,seed+.000001,80);
  const lambda=finiteLyapunov(r,logisticOrbit(r,seed,1024,600));
  const line=(v:number[])=>v.map((x,i)=>(i?"L":"M")+(30+i*480/79)+" "+yPixel(x)).join(" ");
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <h2 className="text-2xl font-bold">Order, bifurcation and deterministic chaos</h2>
    <p>Repeated application of a single quadratic function produces an extraordinary range of dynamics. The bifurcation diagram samples the final 80 iterates after 600 discarded iterations for each of 480 parameters. It is a finite numerical portrait, not a proof of all asymptotic behavior.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`x_{n+1}=rx_n(1-x_n)`}/></div>
    <svg viewBox="0 0 540 250" role="img" aria-label="Sampled logistic-map bifurcation diagram, parameter 2.5 to 4" className="w-full bg-background rounded-lg">
      <path d="M30 20V220H510" fill="none" stroke="currentColor" opacity=".5"/>
      <path d={diagram} stroke="hsl(var(--primary))" strokeWidth=".7" opacity=".55"/>
      <path d={`M${xPixel(r)} 20V220`} stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3"/>
      <g fill="currentColor" fontSize="11">{[2.5,3,3.5,4].map(v=><text key={v} x={xPixel(v)} y="240" textAnchor="middle">{v}</text>)}<text x="12" y="24">1</text><text x="12" y="224">0</text></g>
    </svg>
    <label className="block text-sm">Parameter r: {r.toFixed(4)}<input className="block w-full accent-primary" type="range" min="2.5" max="4" step=".0005" value={r} onChange={e=>setR(Number(e.target.value))}/></label>
    <div className="flex flex-wrap gap-2">{[[2.8,"Fixed point"],[3.2,"Period two"],[3.5,"Period four"],[3.8,"Irregular orbit"],[3.83,"Periodic window"]].map(([value,label])=><button key={value} onClick={()=>setR(Number(value))} className="rounded-lg border border-border px-3 py-2 text-sm">{label}</button>)}</div>
    <h3 className="text-lg font-semibold">Two almost identical beginnings</h3>
    <svg viewBox="0 0 540 250" role="img" aria-label="Two 80-step trajectories whose initial states differ by one millionth" className="w-full bg-background rounded-lg">
      <path d="M30 20V220H510" fill="none" stroke="currentColor" opacity=".5"/>
      <path d={line(a)} stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
      <path d={line(b)} stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 3" fill="none"/>
      <g fill="currentColor" fontSize="11"><text x="30" y="240">0</text><text x="510" y="240" textAnchor="end">79 iterations</text></g>
    </svg>
    <label className="block text-sm">Initial state: {seed.toFixed(3)}<input className="block w-full accent-primary" type="range" min=".01" max=".99" step=".001" value={seed} onChange={e=>setSeed(Number(e.target.value))}/></label>
    <p className="text-sm text-muted-foreground">Dashed initial state = solid initial state + 0.000001. Finite precision eventually affects numerical trajectories.</p>
    <div className="rounded-lg border border-border p-4">Finite-time Lyapunov estimate (1024 terms after burn-in)<p className="font-mono text-2xl text-primary">{Number.isFinite(lambda)?lambda.toFixed(5):"−∞ (zero derivative)"}</p><p className="text-sm">Positive indicates average local expansion in this sample; negative indicates average contraction. Neither alone certifies the infinite-time dynamics.</p></div>
    <h3 className="text-lg font-semibold">An exact mathematical foothold</h3>
    <p>Solving x = rx(1−x) gives zero and, for r ≠ 0, the branch x = 1−1/r. Its derivative multiplier is 2−r. The strict inequality |2−r| &lt; 1 gives local attraction for 1 &lt; r &lt; 3; at r = 3 this strict criterion ceases to decide stability.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`\lambda_N=\frac1N\sum_{k=0}^{N-1}\log|r(1-2x_k)|`}/></div>
    <p>Unlike the random walk experiment, each orbit here is fixed by its starting point and parameter. Similar-looking irregularity does not imply the same mechanism.</p>
    <a className="text-primary underline underline-offset-4" href="https://doi.org/10.1038/261459a0">Robert May, Nature (1976) →</a>
    <p className="text-sm text-muted-foreground">Classical derivation and finite numerical experiment; not Lean-certified.</p>
  </section>;
}
