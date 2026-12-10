import { Link } from "react-router-dom";
import { nodeKinds, universeOverview, universePath, type NodeKind } from "@/data/mathUniverse";
const labels: Record<NodeKind,string> = {object:"Mathematical objects",notation:"Notation",field:"Fields",person:"Mathematicians",history:"History",experiment:"Experiments","formal-evidence":"Formal evidence",reading:"Library",application:"Applications","open-problem":"Frontier problems",expression:"Expression examples",meaning:"Contextual meanings"};
const colors: Record<NodeKind,string> = {object:"#60a5fa",notation:"#a78bfa",field:"#94a3b8",person:"#eab308",history:"#f59e0b",experiment:"#34d399","formal-evidence":"#22d3ee",reading:"#c084fc",application:"#f472b6","open-problem":"#fb7185",expression:"#2dd4bf",meaning:"#fbbf24"};
const card="rounded-xl border border-border bg-card p-4";
export default function UniverseOverview({kind,onSelect}:{kind:NodeKind|"all";onSelect?:(kind:NodeKind)=>void}) {
  const points = universeOverview.groups.map((group,i)=>{
    const angle=-Math.PI/2+i*2*Math.PI/nodeKinds.length;
    return {...group,angle,x:250+157*Math.cos(angle),y:250+157*Math.sin(angle)};
  });
  const byKind = new Map(points.map(p=>[p.kind,p]));
  return <section className={card+" space-y-4"} aria-label="Live mathematical universe overview">
    <div><h2 className="text-xl font-semibold">The mathematical universe</h2><p className="text-sm text-muted-foreground">Select a constellation to explore a category, or a satellite to visit a real mathematical node.</p></div>
    <svg viewBox="0 0 500 500" className="mx-auto block w-full max-w-[640px] rounded-xl bg-[#080c13]" aria-label="Interactive map of the mathematical knowledge categories">
      <title>Mathematical universe: live category graph</title>
      {universeOverview.pairs.map(pair=>{
        const a=byKind.get(pair.from)!,b=byKind.get(pair.to)!;
        const active=kind==="all"||kind===pair.from||kind===pair.to;
        return <line key={pair.from+"|"+pair.to} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#a7b6ca" strokeOpacity={active ? .38 : .07} strokeWidth={Math.min(4,0.7+Math.log2(pair.count+1)/2)}><title>{labels[pair.from]} ↔ {labels[pair.to]}: {pair.count} recorded relationships</title></line>;
      })}
      <circle cx="250" cy="250" r="57" fill="#102b42" stroke="#60a5fa" strokeWidth="1.5"/>
      <text x="250" y="245" textAnchor="middle" fill="#f1f5f9" fontSize="15" fontWeight="bold">GEEK TO ME</text>
      <text x="250" y="269" textAnchor="middle" fill="#93c5fd" fontSize="20">α → ∞</text>
      {points.map(p=>{
        const active=kind==="all"||kind===p.kind;
        return <g key={p.kind} opacity={active?1:.32}>
          {p.representatives.map((node,i)=>{
            const angle=p.angle-1.1+2.2*i/Math.max(1,p.representatives.length-1);
            const x=p.x+40*Math.cos(angle),y=p.y+40*Math.sin(angle);
            return <g key={node.id}><line x1={p.x} y1={p.y} x2={x} y2={y} stroke={colors[p.kind]} strokeOpacity=".4"/><Link to={universePath(node.id)} aria-label={node.title}><title>{node.title}</title><circle cx={x} cy={y} r="12" fill="transparent"/><circle cx={x} cy={y} r="5" fill={colors[p.kind]} opacity=".8"/></Link></g>;
          })}
          <g role="button" tabIndex={0} aria-label={labels[p.kind]+": "+p.count+" nodes"} aria-pressed={kind===p.kind} className="cursor-pointer focus-visible:outline-none focus-visible:stroke-white" onClick={()=>onSelect?.(p.kind)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onSelect?.(p.kind);}}}>
            <title>{labels[p.kind]}: {p.count} nodes</title><circle cx={p.x} cy={p.y} r="22" fill="transparent"/><circle cx={p.x} cy={p.y} r={kind===p.kind?18:15} fill={colors[p.kind]} stroke={kind===p.kind?"#fff":colors[p.kind]} strokeWidth="2"/><text x={p.x} y={p.y+4} textAnchor="middle" fill="#080c13" fontSize="10" fontWeight="bold">{p.count}</text>
          </g>
        </g>;
      })}
    </svg>
    <p className="text-xs text-muted-foreground">Live aggregate of recorded cross-category relationships. Satellites are up to five real representative nodes per category; satellite spokes indicate membership, not proof dependencies. The directory includes every node.</p>
  </section>;
}

