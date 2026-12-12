import { useState } from "react";
import KaTeX from "@/components/KaTeX";
import { euclidSteps,diagonalFlip,primeProduct,zetaPartial,completingSquareAreas,divisionBarSegments,pythagoreanSquares } from "@/lib/foundations";
function Slider({label,value,min,max,step=1,onChange}:{label:string;value:number;min:number;max:number;step?:number;onChange:(x:number)=>void}){
  return <label className="block text-sm">{label}: {value}<input className="block w-full accent-primary" type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>;
}
function DivisionBars({a,b}:{a:number;b:number}){
  const {groups,remainder}=divisionBarSegments(a,b);
  const scale=248/Math.max(a,b);
  return <figure className="space-y-2">
    <svg viewBox="0 0 288 132" role="img" aria-label={`A bar of length ${a} split into ${groups.length} full groups of length ${b} and a remainder of ${remainder.length}. A reference bar of length ${b} uses the same scale.`} className="w-full max-w-md mx-auto">
      <g fill="currentColor" fontSize="12"><text x="20" y="17">Dividend a = {a}</text><text x="20" y="83">Divisor b = {b}</text></g>
      <g stroke="currentColor" strokeWidth=".8">
        {groups.map(g=><rect key={g.start} x={20+g.start*scale} y="24" width={g.length*scale} height="30" fill="hsl(var(--primary)/.35)"/>)}
        {remainder.length>0&&<rect x={20+remainder.start*scale} y="24" width={remainder.length*scale} height="30" fill="none" strokeDasharray="3 2"/>}
        <rect x="20" y="90" width={b*scale} height="30" fill="hsl(var(--primary)/.35)"/>
      </g>
    </svg>
    <figcaption className="text-sm space-y-1">
      <p><span aria-hidden="true" className="inline-block w-3 h-3 mr-2 border border-current bg-primary/30"/>Full groups: {groups.length} × {b}</p>
      <p><span aria-hidden="true" className="inline-block w-3 h-3 mr-2 border border-dashed border-current"/>Leftover: {remainder.length}{remainder.length===0?" (nothing left)":""}</p>
      <p aria-live="polite" className="font-mono">{a} = {groups.length} × {b} + {remainder.length}</p>
      <p>The two bars use the same scale for this pair of integers.</p>
    </figcaption>
  </figure>;
}
function PythagoreanDiagram({a,b}:{a:number;b:number}){
  const {triangle,squares}=pythagoreanSquares(a,b);
  // Fit all three exterior squares at a single scale, centered in the viewport.
  const width=a+2*b,height=2*a+b,scale=268/Math.max(width,height);
  const tx=150+(b-(a+b))*scale/2,ty=150+((a+b)-a)*scale/2;
  const project=([x,y]:[number,number])=>[tx+x*scale,ty+y*scale];
  const polygon=(points:[number,number][])=>points.map(p=>project(p).join(",")).join(" ");
  const marker=Math.min(a,b)/4;
  return <figure className="space-y-3">
    <svg viewBox="0 0 300 300" role="img" aria-label={`A right triangle with legs ${a} and ${b}. Exterior squares on its bottom, left and sloping sides have areas ${a*a}, ${b*b} and ${a*a+b*b} square units, respectively.`} className="w-full max-w-md mx-auto">
      {squares.map(({label,area,points},i)=>{
        const [x,y]=project([points.reduce((sum,p)=>sum+p[0],0)/4,points.reduce((sum,p)=>sum+p[1],0)/4]);
        return <g key={label}>
          <polygon points={polygon(points)} fill={i===2?"hsl(var(--primary)/.32)":"hsl(var(--primary)/.12)"} stroke="currentColor" strokeWidth="1.2"/>
          {Math.sqrt(area)*scale>=38&&<text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fontSize="12" fill="currentColor">{label}</text>}
        </g>;
      })}
      <polygon points={polygon(triangle)} fill="hsl(var(--card))" stroke="currentColor" strokeWidth="1.5"/>
      <polyline points={polygon([[0,-marker],[marker,-marker],[marker,0]])} fill="none" stroke="currentColor" strokeWidth="1"/>
    </svg>
    <figcaption className="grid gap-2 text-sm sm:grid-cols-3">
      <div className="rounded border border-border p-2">Bottom square: a² = {a*a}</div>
      <div className="rounded border border-border p-2">Left square: b² = {b*b}</div>
      <div className="rounded border border-border p-2">Sloping-side square: c² = {a*a+b*b}</div>
    </figcaption>
  </figure>;
}
export default function FoundationsLab({id}:{id:string}){
  const [a,setA]=useState(id==="euclidean-algorithm"?24:3),[b,setB]=useState(id==="euclidean-algorithm"?18:4),[n,setN]=useState(20);
  const [matrix,setMatrix]=useState(()=>Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>(i+j+i*j)%2)));
  const diagonal=diagonalFlip(matrix);
  const {gcd,rows}=euclidSteps(a,b);
  const c=Math.hypot(a,b);
  const areas=completingSquareAreas(a,b),square=areas.side;
  return <section className="rounded-2xl border border-border bg-card p-5 md:p-8 space-y-5">
    {id==="pythagorean-theorem"&&<>
      <h2 className="text-2xl font-bold">Three squares on a right triangle</h2>
      <p>Build one square on each side of a right triangle. The areas of the two squares on the perpendicular legs add up to the area of the square on the longest side (the hypotenuse).</p>
      <Slider label="Leg a" value={a} min={1} max={12} onChange={setA}/><Slider label="Leg b" value={b} min={1} max={12} onChange={setB}/>
      <PythagoreanDiagram a={a} b={b}/>
      <p className="font-mono" aria-live="polite">{a*a} + {b*b} = {a*a+b*b} square units; c ≈ {c.toFixed(5)}</p><KaTeX math={String.raw`a^2+b^2=c^2`}/>
      <div className="rounded-lg border border-border p-3 space-y-2">
        <h3 className="font-semibold">Worked example: legs 3 and 4</h3>
        <p>The leg squares have areas 9 and 16. Their sum is 25, so the hypotenuse square has side √25 = 5. The diagram uses one common length scale for all three squares.</p>
        <p><strong>Notice:</strong> Double both legs from 3 and 4 to 6 and 8. Predict the new hypotenuse length and how many times larger each square's area will be, then try it.</p>
      </div>
      <p className="text-sm">The area identity is exact; the displayed decimal length is rounded. The diagram rescales to fit when you move a slider.</p>
    </>}
    {id==="euclidean-algorithm"&&<>
      <h2 className="text-2xl font-bold">Division as a proof-preserving transformation</h2><p>Each remainder step preserves common divisors: a=qb+r, so a divisor of a and b divides r, and a divisor of b and r divides a.</p>
      <Slider label="Integer a" value={a} min={1} max={100} onChange={setA}/><Slider label="Integer b" value={b} min={1} max={100} onChange={setB}/>
      <DivisionBars a={a} b={b}/>
      <div className="space-y-2">{rows.map((row,i)=><p className="rounded-lg border border-border p-3 font-mono" key={i}>{row.a} = {row.q} × {row.b} + {row.r}</p>)}</div><p className="text-xl font-mono text-primary">gcd = {gcd}</p><p>Positive nonzero remainders strictly decrease after the initial step, so the procedure terminates.</p>
      <div className="rounded-lg border border-border p-3 space-y-2">
        <h3 className="font-semibold">Worked example: 24 and 18</h3>
        <p>One full group of 18 fits in 24, leaving 6. Any common divisor of 24 and 18 must also divide the leftover 6. Since 18 is three groups of 6, the next remainder is zero and the greatest common divisor is 6.</p>
        <p><strong>Notice:</strong> Set a = 24 and b = 18. Predict what happens to the remainder and gcd if you add another full group of 18 to a (making 42). Then try it.</p>
      </div>
    </>}
    {id==="completing-square"&&<>
      <h2 className="text-2xl font-bold">Complete the missing corner</h2>
      <p>Start with a square of side x. Split the extra area bx into two equal strips, each of width b/2, and attach one to the right and one below. Only a small square is missing.</p>
      <figure className="space-y-3">
        <svg viewBox="0 0 240 240" role="img" aria-label={`An x by x square of area ${areas.original}, two strips of area ${areas.strip} each, and a dashed missing corner of area ${areas.corner}. The completed square has side ${square}.`} className="w-full max-w-xs mx-auto">
          <g transform={`translate(25 25) scale(${190/square})`} stroke="currentColor" strokeWidth={square/190}>
            <rect width={a} height={a} fill="hsl(var(--primary)/.55)"/>
            <rect x={a} width={areas.half} height={a} fill="hsl(var(--primary)/.15)"/>
            <rect y={a} width={a} height={areas.half} fill="hsl(var(--primary)/.15)"/>
            <rect x={a} y={a} width={areas.half} height={areas.half} fill="none" strokeDasharray={square/60}/>
          </g>
          <g fill="currentColor" fontSize="11" textAnchor="middle">
            <text x={25+95*a/square} y="16">x</text>
            <text x={25+190*(a+areas.half/2)/square} y="230">b/2</text>
          </g>
        </svg>
        <figcaption className="grid gap-2 text-sm sm:grid-cols-3">
          <div className="rounded border border-border p-2"><span aria-hidden="true" className="inline-block w-3 h-3 mr-2 border border-current bg-primary/55" style={{backgroundColor:"hsl(var(--primary)/.55)"}}/>Top-left square: x² = {areas.original}</div>
          <div className="rounded border border-border p-2"><span aria-hidden="true" className="inline-block w-3 h-3 mr-2 border border-current" style={{backgroundColor:"hsl(var(--primary)/.15)"}}/>Right and bottom strips: {areas.strip} each</div>
          <div className="rounded border border-border p-2"><span aria-hidden="true" className="inline-block w-3 h-3 mr-2 border border-dashed border-current"/>Missing corner: (b/2)² = {areas.corner}</div>
        </figcaption>
      </figure>
      <Slider label="x" value={a} min={1} max={12} onChange={setA}/>
      <Slider label="b" value={b} min={1} max={12} onChange={setB}/>
      <p className="font-mono" aria-live="polite">{areas.original} + {areas.strip} + {areas.strip} + {areas.corner} = {areas.total}</p>
      <p className="text-sm">Completed side: {a} + {areas.half} = {square}. Completed area: {areas.total}.</p>
      <div className="rounded-lg border border-border p-3 space-y-2">
        <h3 className="font-semibold">Worked example: x = 3, b = 4</h3>
        <p>Split 12 into two strips of area 6. Each strip is 2 units wide, so the missing 2 × 2 corner has area 4. Adding it gives 9 + 6 + 6 + 4 = 25, a square of side 5.</p>
        <p className="font-mono">x² + 4x + 4 = (x + 2)²</p>
        <p><strong>Notice:</strong> Keep x fixed and double b from 4 to 8. Before moving the slider, predict how many times larger the missing corner becomes.</p>
      </div>
      <p>The diagram uses positive lengths; the algebraic identity extends to all real x and b.</p>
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
