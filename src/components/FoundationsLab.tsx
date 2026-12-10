import { useState } from "react";
import KaTeX from "@/components/KaTeX";
import { euclidSteps,diagonalFlip,primeProduct,zetaPartial } from "@/lib/foundations";
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(x:number)=>void}){
  return <label className="block text-sm">{label}: {value}<input className="block w-full accent-primary" type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>;
}
export default function FoundationsLab({id}:{id:string}){
  const [a,setA]=useState(3),[b,setB]=useState(4),[n,setN]=useState(20);
  const [matrix,setMatrix]=useState(()=>Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>(i+j+i*j)%2)));
  const diagonal=diagonalFlip(matrix);
  const {gcd,rows}=euclidSteps(a,b);
  const c=Math.hypot(a,b),scale=120/Math.max(a,b),w=a*scale,h=b*scale;
  const square=a+b/2;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    {id==="pythagorean-theorem"&&<>
      <h2 className="text-2xl font-bold">The geometry of squares</h2><p>Change the perpendicular legs. The area identity remains exact, although displayed lengths are rounded.</p>
      <svg viewBox="0 0 300 240" role="img" aria-label="Right triangle with adjustable perpendicular legs" className="w-full max-w-md mx-auto"><path d={`M60 180h${w}L60 ${180-h}Z`} fill="hsl(var(--primary)/.1)" stroke="hsl(var(--primary))" strokeWidth="2"/><path d="M60 168h12v12" stroke="currentColor" fill="none"/><g fill="currentColor" fontSize="12"><text x={60+w/2} y="200">a</text><text x="40" y={180-h/2}>b</text><text x={70+w/2} y={170-h/2}>c</text></g></svg>
      <Slider label="Leg a" value={a} min={1} max={12} onChange={setA}/><Slider label="Leg b" value={b} min={1} max={12} onChange={setB}/>
      <p className="font-mono">{a*a} + {b*b} = {a*a+b*b}; c ≈ {c.toFixed(5)}</p><KaTeX math={String.raw`a^2+b^2=c^2`}/>
    </>}
    {id==="euclidean-algorithm"&&<>
      <h2 className="text-2xl font-bold">Division as a proof-preserving transformation</h2><p>Each remainder step preserves common divisors: a=qb+r, so a divisor of a and b divides r, and a divisor of b and r divides a.</p>
      <Slider label="Integer a" value={a} min={1} max={100} onChange={setA}/><Slider label="Integer b" value={b} min={1} max={100} onChange={setB}/>
      <div className="space-y-2">{rows.map((row,i)=><p className="rounded-lg border border-border p-3 font-mono" key={i}>{row.a} = {row.q} × {row.b} + {row.r}</p>)}</div><p className="text-xl font-mono text-primary">gcd = {gcd}</p><p>Positive nonzero remainders strictly decrease after the initial step, so the procedure terminates.</p>
    </>}
    {id==="completing-square"&&<>
      <h2 className="text-2xl font-bold">Complete the missing corner</h2><p>The large square has side x+b/2. The original square and two rectangles account for x²+bx; the missing corner has area b²/4.</p>
      <svg viewBox="0 0 230 230" role="img" aria-label="Square dissection showing the missing corner" className="w-full max-w-xs mx-auto"><g transform={`translate(20 20) scale(${190/square})`} stroke="currentColor" strokeWidth={square/190}><rect width={a} height={a} fill="hsl(var(--primary)/.3)"/><rect x={a} width={b/2} height={a} fill="hsl(var(--primary)/.13)"/><rect y={a} width={a} height={b/2} fill="hsl(var(--primary)/.13)"/><rect x={a} y={a} width={b/2} height={b/2} fill="none" strokeDasharray={square/60}/></g></svg>
      <Slider label="x" value={a} min={1} max={12} onChange={setA}/><Slider label="b" value={b} min={1} max={12} onChange={setB}/><p className="font-mono">{a*a+a*b} = {square*square} − {b*b/4}</p><p>The diagram uses positive lengths; the algebraic identity extends to all real x and b.</p>
    </>}
    {id==="fundamental-calculus"&&<>
      <h2 className="text-2xl font-bold">Accumulation meets differentiation</h2><p>For f(x)=x² on [0,b], rectangles approach the exact area b³/3. The antiderivative computes it without taking an infinite sum by hand.</p>
      <svg viewBox="0 0 300 190" role="img" aria-label="Right endpoint rectangles under and above sampled quadratic curve" className="w-full max-w-md mx-auto"><path d="M25 15V165H275" stroke="currentColor" fill="none"/>{Array.from({length:n},(_,i)=>{const y=140*((i+1)/n)**2;return <rect key={i} x={25+i*250/n} y={165-y} width={250/n} height={y} stroke="currentColor" strokeWidth=".4" fill="hsl(var(--primary)/.2)"/>})}<path d={Array.from({length:101},(_,i)=>(i?"L":"M")+(25+i*2.5)+" "+(165-140*(i/100)**2)).join(" ")} stroke="hsl(var(--primary))" strokeWidth="2" fill="none"/></svg>
      <Slider label="Endpoint b" value={b} min={1} max={8} onChange={setB}/><Slider label="Rectangles" value={n} min={2} max={100} onChange={setN}/><p className="text-sm">Plot scales with b. Right-endpoint sum: {(b**3*(n+1)*(2*n+1)/(6*n*n)).toFixed(5)} · Exact area: {(b**3/3).toFixed(5)}</p>
    </>}
    {id==="euler-prime-product"&&<>
      <h2 className="text-2xl font-bold">Primes encode all positive integers</h2><p>Expand each prime factor as a geometric series. Unique factorization assigns each integer to exactly one product of prime powers. The two finite truncations differ but approach the same limit for real s&gt;1.</p>
      <Slider label="Real s" value={a} min={1.1} max={4} step={.1} onChange={setA}/><Slider label="Cutoff" value={n} min={2} max={500} onChange={setN}/>
      <div className="grid gap-3 sm:grid-cols-2"><div className="rounded-lg border p-4">Integer sum through {n}<p className="text-xl font-mono">{zetaPartial(a,n).toFixed(7)}</p></div><div className="rounded-lg border p-4">Product over primes ≤ {n}<p className="text-xl font-mono">{primeProduct(a,n).toFixed(7)}</p></div></div><p>For s=2, both tend to π²/6 ≈ {(Math.PI**2/6).toFixed(7)}. A finite product includes arbitrarily large integers composed of its selected primes, not just integers below the cutoff.</p>
    </>}
    {id==="cantor-diagonal"&&<>
      <h2 className="text-2xl font-bold">Construct what the list misses</h2><p>Toggle any bit in the finite matrix. Flip the diagonal to obtain a row that differs from each displayed row at a known position.</p>
      <div className="overflow-x-auto"><table className="text-center border-separate border-spacing-1"><thead><tr><th>List</th>{matrix.map((_,i)=><th key={i}>{i+1}</th>)}</tr></thead><tbody>{matrix.map((row,i)=><tr key={i}><th>{i+1}</th>{row.map((v,j)=><td key={j}><button aria-label={`Row ${i+1}, bit ${j+1}: ${v}`} onClick={()=>setMatrix(m=>m.map((rr,k)=>rr.map((x,l)=>k===i&&l===j?1-x:x)))} className={"w-9 h-9 rounded border font-mono "+(i===j?"border-primary bg-primary/20":"border-border")}>{v}</button></td>)}</tr>)}<tr><th>d</th>{diagonal.map((v,i)=><td key={i} className="text-primary font-bold font-mono">{v}</td>)}</tr></tbody></table></div>
      <p>The infinite argument uses the same construction for every natural index. It rules out a complete enumeration of all infinite binary sequences. The finite grid is an illustration, not the infinite proof itself.</p>
    </>}
    <p className="text-xs text-muted-foreground">Classical mathematical explanation and finite interactive example; not a Lean-certified proof.</p>
  </section>;
}
