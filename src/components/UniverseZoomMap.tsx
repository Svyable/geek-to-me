import {useMemo} from "react";
import {Link,useSearchParams} from "react-router-dom";
import {canonicalGraph,universe,universePath,type NodeKind} from "@/data/mathUniverse";
import {buildUniverseMap,readMapDepth,readMapEvidence} from "@/data/universeMap";
const colors:Record<NodeKind,string>={object:"#60a5fa",notation:"#a78bfa",field:"#94a3b8",person:"#eab308",history:"#f59e0b",experiment:"#34d399","formal-evidence":"#22d3ee",reading:"#c084fc",application:"#f472b6","open-problem":"#fb7185",expression:"#2dd4bf",meaning:"#fbbf24"};
export default function UniverseZoomMap({root}:{root:string}){
  const [params,setParams]=useSearchParams();
  const depth=readMapDepth(params.get("zoom")),mode=readMapEvidence(params.get("mapEvidence"));
  function change(key:string,value:string){const next=new URLSearchParams(params);next.set(key,value);setParams(next);}
  const map=useMemo(()=>buildUniverseMap(canonicalGraph,root,depth,mode),[root,depth,mode]);
  const points=useMemo(()=>map.vertices.map(v=>{
    const ring=map.vertices.filter(n=>n.depth===v.depth),i=ring.indexOf(v);
    const angle=-Math.PI/2+2*Math.PI*i/ring.length+(v.depth%2===0 ? .12 : 0);
    const radius=215*v.depth/depth;
    return {...v,x:250+radius*Math.cos(angle),y:250+radius*Math.sin(angle)};
  }),[map,depth]);
  const byId=new Map(points.map(p=>[p.id,p]));
  const rootNode=universe.byId.get(root);
  if(!rootNode)return null;
  return <section className="rounded-xl border border-border bg-card p-4 space-y-4" aria-labelledby="zoom-map-title">
    <div><p className="font-mono text-xs tracking-widest text-primary">UNIVERSE / MULTISCALE EXPLORER</p><h2 id="zoom-map-title" className="text-xl font-semibold">Zoom out through mathematics</h2><p className="text-sm text-muted-foreground">Each ring is one more recorded relationship away from the center along a displayed discovery branch. Select any node to recenter the atlas.</p></div>
    <div className="flex flex-wrap gap-4 items-end">
      <div><p className="text-xs mb-1">Distance from center</p><div className="flex gap-2">{[1,2,3].map(d=><button key={d} aria-pressed={depth===d} onClick={()=>change("zoom",String(d))} className="rounded border border-border px-3 py-2 text-sm aria-pressed:border-primary aria-pressed:bg-primary/10">{d} {d===1?"hop":"hops"}</button>)}</div></div>
      <label className="grid gap-1 text-xs">Evidence<select className="rounded border border-border bg-background p-2 text-sm" value={mode} onChange={e=>change("mapEvidence",e.target.value)}><option value="all">All recorded</option><option value="sourced">Source-linked or formal</option><option value="formal">Formal references only</option></select></label>
    </div>
    <svg viewBox="0 0 500 500" className="mx-auto block w-full max-w-[640px] rounded-xl bg-[#080c13]" aria-label="Interactive graph discovery tree">
      <title>Bounded discovery map centered on {rootNode.title}</title>
      {Array.from({length:depth},(_,i)=><circle key={i} cx="250" cy="250" r={215*(i+1)/depth} fill="none" stroke="#334155" strokeDasharray="3 6"/>)}
      {points.slice(1).map(p=>{const parent=byId.get(p.parent!)!;return <line key={p.id} x1={parent.x} y1={parent.y} x2={p.x} y2={p.y} stroke={p.edge!.evidenceStatus==="editorial"?"#64748b":"#94a3b8"} strokeOpacity=".65" strokeDasharray={p.edge!.evidenceStatus==="editorial"?"4 3":undefined}><title>{p.edge!.kind.replaceAll("_"," ")}: {p.edge!.claim}</title></line>})}
      {points.map(p=>{const n=universe.byId.get(p.id)!;const color=colors[n.kind];return p.depth===0?<g key={p.id}><circle cx="250" cy="250" r="25" fill="#102b42" stroke={color} strokeWidth="2"/><text x="250" y="254" textAnchor="middle" fill="#fff" fontSize="11">{n.glyph??"CENTER"}</text><title>{n.title}</title></g>:<Link key={p.id} to={universePath(p.id)+"&zoom="+depth+"&mapEvidence="+mode} aria-label={"Explore "+n.title}><title>{n.title}</title><circle cx={p.x} cy={p.y} r="13" fill="transparent"/><circle cx={p.x} cy={p.y} r="7" fill={color} stroke="#080c13" strokeWidth="1.5"/></Link>})}
    </svg>
    <p role="status" className="text-sm text-muted-foreground">{map.vertices.length} displayed nodes · {map.vertices.length-1} discovery edges · at most 12 new nodes per ring.{map.truncated?" Some candidates omitted; their branches were not explored.":""}</p>
    {map.vertices.length===1&&<p className="text-sm">No recorded connections match this evidence filter.</p>}
    {Array.from({length:depth},(_,i)=>{const ring=map.vertices.filter(v=>v.depth===i+1);return <details key={i} open={i===0} className="rounded border border-border p-3"><summary className="cursor-pointer text-sm font-medium">Ring {i+1} · {ring.length} displayed{map.omittedByRing[i]?" · "+map.omittedByRing[i]+" candidates omitted":""}</summary><div className="mt-3 grid gap-2 sm:grid-cols-2">{ring.map(v=>{const n=universe.byId.get(v.id)!;return <article key={v.id} className="rounded border border-border p-3 min-w-0"><Link className="text-primary font-medium underline break-words" to={universePath(n.id)+"&zoom="+depth+"&mapEvidence="+mode}>{n.title} →</Link><p className="text-xs text-muted-foreground mt-1">Via {universe.byId.get(v.parent!)?.title} · {v.edge!.kind.replaceAll("_"," ")} · {v.edge!.evidenceStatus}</p><p className="text-xs mt-1">{v.edge!.claim}</p></article>})}</div></details>})}
    <p className="text-xs text-muted-foreground">This is a bounded discovery tree, not a complete induced graph or a proof. Lines represent actual assertions; the full one-hop directory and evidence details remain below. Formal references are not necessarily replayed proofs.</p>
  </section>;
}
