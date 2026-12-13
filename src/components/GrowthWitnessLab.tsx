import {useState} from "react";
import GrowthLesson from "./GrowthLesson";
import {Link} from "react-router-dom";
import KaTeX from "@/components/KaTeX";
import {growthWitness,growthLimit} from "@/lib/growthWitness";
import {atlasPath} from "@/data/mathAtlas";

export default function GrowthWitnessLab(){
  const [degrees,setDegrees]=useState(0),[p,setP]=useState(.5),[radius,setRadius]=useState(10);
  const theta=degrees*Math.PI/180,w=growthWitness(theta,p,radius);
  const max=20, scale=105/(max*(1+p));
  const x=(r:number)=>35+470*r/max;
  const y=(v:number)=>125-v*scale;
  const outcome=growthLimit(theta,p);
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    <GrowthLesson/>
    <h2 className="text-2xl font-bold">A witness is not a universal family</h2>
    <p>The next experiment moves from elementary growth rules to a particular comparison of entire functions along rays. Its axes are logarithmic, unlike the shared linear scale above.</p>
    <p>Choose a transcendental entire function f(z)=eᶻ, a ray γ(t)=teⁱᶿ and a divergent comparison Φ(y)=yᵖ for y≥1 (extend by Φ(y)=y below 1). For t≥0 the maximum modulus is eᵗ. This gives an exact worked example of the comparison condition, not a proof of the universal cardinal equality.</p>
    <div className="overflow-x-auto"><KaTeX math={String.raw`\frac{|f(\gamma(t))|}{\Phi(M_f(|\gamma(t)|))}=e^{t(\cos\theta-p)}`}/></div>
    <svg viewBox="0 0 540 260" role="img" aria-label="Logarithm of numerator, comparison denominator, and their ratio along an escaping ray" className="w-full rounded bg-background">
      <path d="M35 10V245H505" stroke="currentColor" opacity=".3" fill="none"/>
      <path d="M35 125H505" stroke="currentColor" opacity=".5" strokeDasharray="4 3"/>
      <path d={`M35 125L505 ${y(max*Math.cos(theta))}`} stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/>
      <path d={`M35 125L505 ${y(max*p)}`} stroke="currentColor" strokeDasharray="5 4" fill="none"/>
      <path d={`M35 125L505 ${y(max*w.rate)}`} stroke="#d97706" strokeWidth="2.5" fill="none"/>
      <circle cx={x(radius)} cy={y(w.logRatio)} r="4" fill="#d97706"/>
      <g fill="currentColor" fontSize="11"><text x="35" y="257">0</text><text x="505" y="257" textAnchor="end">t = 20</text><text x="20" y="129">0</text></g>
    </svg>
    <p className="text-xs text-muted-foreground">Logarithmic quantities: primary = numerator, dashed = comparison denominator, orange = ratio. Straight lines are exact for this example.</p>
    <label className="block text-sm">Path angle θ: {degrees}°<input type="range" min="0" max="180" step="1" value={degrees} onChange={e=>setDegrees(Number(e.target.value))} className="block w-full accent-primary"/></label>
    <label className="block text-sm">Comparison power p: {p.toFixed(2)}<input type="range" min=".1" max="1.5" step=".05" value={p} onChange={e=>setP(Number(e.target.value))} className="block w-full accent-primary"/></label>
    <label className="block text-sm">Radius t: {radius.toFixed(1)}<input type="range" min="0" max="20" step=".1" value={radius} onChange={e=>setRadius(Number(e.target.value))} className="block w-full accent-primary"/></label>
    <div className="grid sm:grid-cols-2 gap-3"><div className="border rounded p-4">log ratio<p className="font-mono text-xl text-primary">{w.logRatio.toFixed(4)}</p></div><div className="border rounded p-4">Limit as t→∞ (numerical sign test)<p className="font-mono text-xl">{outcome==="diverges"?"+∞":outcome==="vanishes"?"0":"1"}</p></div></div>
    <p>For θ=0 and 0&lt;p&lt;1, the comparison succeeds. If p≥1, no ray works for this example; indeed |eᶻ|≤exp(|z|) for all z. The theorem asks for a fixed family of comparisons that works for every transcendental entire function with some escaping path, not merely this one function.</p>
    <div className="flex flex-wrap gap-4 text-primary">{[["comparison-514","Exact comparison definition"],["maximum-modulus","Maximum modulus"],["dominating-number","Dominating number"],["eventual-domination","Eventual domination"]].map(([id,label])=><Link key={id} className="underline underline-offset-4" to={atlasPath(id,"anatomy")}>{label} →</Link>)}</div>
    <Link className="text-primary underline underline-offset-4" to={atlasPath("growth-theorem","proof")}>Read the linked formal statement and upstream proof reference →</Link>
  </section>;
}
