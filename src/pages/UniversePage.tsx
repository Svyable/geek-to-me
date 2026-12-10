import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import { universeOverview } from "@/data/mathUniverse";
import { nodeKinds, objectNodeId, searchUniverse, universe, universeEdges, universeNodes, universePath, universeSnapshot, unresolvedUniverseReferences, type NodeKind, type UniverseNode } from "@/data/mathUniverse";

const labels: Record<NodeKind,string> = {object:"Mathematical objects",notation:"Notation",field:"Fields",person:"Mathematicians",history:"History",experiment:"Experiments","formal-evidence":"Formal evidence",reading:"Library",application:"Applications","open-problem":"Frontier problems"};
const colors: Record<NodeKind,string> = {object:"#60a5fa",notation:"#a78bfa",field:"#94a3b8",person:"#eab308",history:"#f59e0b",experiment:"#34d399","formal-evidence":"#22d3ee",reading:"#c084fc",application:"#f472b6","open-problem":"#fb7185"};
const card="rounded-xl border border-border bg-card p-4";
const link="text-primary underline underline-offset-4";
const pageSize=30;
const short=(s:string,n=24)=>s.length>n?s.slice(0,n-1)+"…":s;

function UniverseOverview({kind,onSelect}:{kind:NodeKind|"all";onSelect:(kind:NodeKind)=>void}) {
  const points = universeOverview.groups.map((group,i)=>{
    const angle=-Math.PI/2+i*2*Math.PI/nodeKinds.length;
    return {...group,angle,x:250+157*Math.cos(angle),y:250+157*Math.sin(angle)};
  });
  const byKind = new Map(points.map(p=>[p.kind,p]));
  return <section className={card+" space-y-4"} aria-label="Live mathematical universe overview">
    <div><h2 className="text-xl font-semibold">The mathematical universe</h2><p className="text-sm text-muted-foreground">Select a constellation to filter the directory, or a satellite to explore a real mathematical node.</p></div>
    <svg viewBox="0 0 500 500" className="mx-auto block w-full max-w-[640px] rounded-xl bg-[#080c13]" aria-label="Interactive map of the ten knowledge categories">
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
          <g role="button" tabIndex={0} aria-label={labels[p.kind]+": "+p.count+" nodes"} aria-pressed={kind===p.kind} className="cursor-pointer focus-visible:outline-none focus-visible:stroke-white" onClick={()=>onSelect(p.kind)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onSelect(p.kind);}}}>
            <title>{labels[p.kind]}: {p.count} nodes</title><circle cx={p.x} cy={p.y} r="22" fill="transparent"/><circle cx={p.x} cy={p.y} r={kind===p.kind?18:15} fill={colors[p.kind]} stroke={kind===p.kind?"#fff":colors[p.kind]} strokeWidth="2"/><text x={p.x} y={p.y+4} textAnchor="middle" fill="#080c13" fontSize="10" fontWeight="bold">{p.count}</text>
          </g>
        </g>;
      })}
    </svg>
    <p className="text-xs text-muted-foreground">Live aggregate of recorded cross-category relationships. Satellites are up to five real representative nodes per category; satellite spokes indicate membership, not proof dependencies. The directory includes every node.</p>
  </section>;
}

function NodeLink({node}:{node:UniverseNode}) {
  return <Link className="block rounded-lg border border-border p-3 hover:border-primary focus-visible:outline focus-visible:outline-primary" to={universePath(node.id)}>
    <span className="text-xs font-mono" style={{color:colors[node.kind]}}>{labels[node.kind]}</span>
    <strong className="block mt-1">{node.glyph?node.glyph+" · ":""}{node.title}</strong>
    <span className="text-xs text-muted-foreground">{universe.neighbors(node.id).length} connected nodes</span>
  </Link>;
}

function Neighborhood({node}:{node:UniverseNode}) {
  const neighbors=universe.neighbors(node.id);
  const [filter,setFilter]=useState<NodeKind|"all">("all");
  const [page,setPage]=useState(0);
  const filtered=neighbors.filter(n=>filter==="all"||n.node.kind===filter);
  const visible=filtered.slice(page*12,page*12+12);
  const points=visible.map((n,i)=>({ ...n,x:330+245*Math.cos(-Math.PI/2+i*2*Math.PI/Math.max(visible.length,1)),y:220+165*Math.sin(-Math.PI/2+i*2*Math.PI/Math.max(visible.length,1))}));
  return <section className={card+" space-y-4"}>
    <div className="flex flex-wrap justify-between gap-3"><div><h2 className="text-xl font-semibold">Explore this neighborhood</h2><p className="text-sm text-muted-foreground">{neighbors.length} connected nodes · connections are not proof dependencies.</p></div>
      <label className="text-sm">Node type <select className="rounded border border-border bg-background p-2" value={filter} onChange={e=>{setFilter(e.target.value as NodeKind|"all");setPage(0);}}><option value="all">All</option>{nodeKinds.map(kind=><option key={kind} value={kind}>{labels[kind]}</option>)}</select></label></div>
    {visible.length>0?<svg viewBox="0 0 660 440" className="w-full rounded-lg border border-border bg-background" role="img" aria-label="Radial neighborhood diagram. Equivalent accessible links and relationship details follow.">
      {points.map(p=><line key={p.node.id} x1="330" y1="220" x2={p.x} y2={p.y} stroke={colors[p.node.kind]} strokeOpacity=".45" strokeDasharray="4 4"/>)}
      <rect x="242" y="191" width="176" height="58" rx="12" fill={colors[node.kind]} fillOpacity=".16" stroke={colors[node.kind]}/>
      <text x="330" y="215" textAnchor="middle" fontSize="11" fill="currentColor">{labels[node.kind]}</text><text x="330" y="233" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor">{short(node.title,25)}</text>
      {points.map(p=><Link key={p.node.id} to={universePath(p.node.id)} aria-label={p.node.title}><title>{p.node.title}</title><rect x={p.x-72} y={p.y-20} width="144" height="40" rx="8" fill="hsl(var(--background))" stroke={colors[p.node.kind]}/><text x={p.x} y={p.y+4} textAnchor="middle" fontSize="11" fill="currentColor">{short(p.node.glyph||p.node.title,23)}</text></Link>)}
    </svg>:<p className="text-muted-foreground">No recorded connections of this type yet.</p>}
    <div className="grid gap-3 sm:grid-cols-2">{visible.map(({node:other,edges})=><article key={other.id} className="rounded-lg border border-border p-3">
      <Link className={link+" font-semibold"} to={universePath(other.id)}>{other.title} →</Link>
      {edges.map(edge=><div className="mt-2 text-sm" key={edge.id}><p className="font-mono text-xs text-muted-foreground">{edge.from===node.id?"Outgoing":"Incoming"} · {edge.kind} · {edge.status}</p><p>{edge.evidence}</p>{edge.source&&<a className={link} href={edge.source} target="_blank" rel="noreferrer">Relationship source ↗</a>}</div>)}
    </article>)}</div>
    <div className="flex flex-wrap items-center gap-3"><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span className="text-sm">{filtered.length? page*12+1:0}–{Math.min((page+1)*12,filtered.length)} of {filtered.length}</span><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={(page+1)*12>=filtered.length} onClick={()=>setPage(p=>p+1)}>Next</button></div>
  </section>;
}

function PathFinder({node}:{node:UniverseNode}) {
  const [query,setQuery]=useState("");
  const [target,setTarget]=useState("");
  const matches=useMemo(()=>query.trim()?searchUniverse(query).filter(n=>n.id!==node.id).slice(0,12):[],[query,node.id]);
  const path=target?universe.path(node.id,target):undefined;
  return <section className={card+" space-y-3"}><h2 className="text-xl font-semibold">Find a path through mathematics</h2>
    <p className="text-sm text-muted-foreground">Shortest catalogue route, ignoring relationship direction. Not a derivation or proof. Search is bounded to 10,000 visited nodes.</p>
    <label className="block text-sm">Destination<input className="mt-1 w-full rounded border border-border bg-background p-2" value={query} onChange={e=>{setQuery(e.target.value);setTarget("");}} placeholder="Try Fourier, pi or heat"/></label>
    <div className="flex flex-wrap gap-2">{matches.map(n=><button className="rounded border border-border px-3 py-2 text-sm aria-pressed:border-primary" aria-pressed={target===n.id} key={n.id} onClick={()=>setTarget(n.id)}>{n.title}</button>)}</div>
    {target&&(path?<ol className="flex flex-wrap items-center gap-2">{path.map((id,i)=><li key={id}>{i>0&&<span aria-hidden="true"> → </span>}<Link className={link} to={universePath(id)}>{universe.byId.get(id)?.title}</Link></li>)}</ol>:<p role="status">No route found within the search bound.</p>)}
  </section>;
}

function downloadGraph() {
  const url=URL.createObjectURL(new Blob([JSON.stringify(universeSnapshot(),null,2)],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download="geek-to-me-universe-v1.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function UniversePage() {
  const [params]=useSearchParams();
  const id=params.get("node");
  const selected=id?universe.byId.get(id):undefined;
  const [query,setQuery]=useState("");
  const [kind,setKind]=useState<NodeKind|"all">("all");
  const [page,setPage]=useState(0);
  const matches=useMemo(()=>searchUniverse(query,kind==="all"?undefined:kind),[query,kind]);
  const counts=useMemo(()=>Object.fromEntries(nodeKinds.map(k=>[k,universeNodes.filter(n=>n.kind===k).length])),[]);
  return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
    <header className="flex flex-wrap items-center justify-between gap-3"><Link className={link} to="/">← Geek to Me</Link><Link className={link} to="/atlas">Mathematical atlas</Link><Link className={link} to="/library">Library</Link><ThemeToggle/></header>
    <section className="space-y-3 py-5"><p className="font-mono text-sm tracking-widest text-primary">α → ∞ / MATHEMATICAL ATLAS V3</p><h1 className="text-4xl font-bold">The mathematical universe</h1><p className="text-muted-foreground">One knowledge graph, many ways in. Explore notation, objects, historical context, experiments and the research frontier.</p>
      <div className="flex flex-wrap items-center gap-4 text-sm"><strong>{universeNodes.length} nodes</strong><strong>{universeEdges.length} typed edges</strong><button className={link} onClick={downloadGraph}>Export graph JSON</button>{unresolvedUniverseReferences.length>0&&<span className="text-muted-foreground">{unresolvedUniverseReferences.length} unresolved references excluded from navigation</span>}</div>
    </section>
    {selected?<><section className={card+" space-y-3"}><Link to={universePath()} className={link}>← Universe overview</Link><p className="font-mono text-sm" style={{color:colors[selected.kind]}}>{labels[selected.kind]}</p><h2 className="text-3xl font-bold break-words">{selected.glyph&&selected.glyph+" · "}{selected.title}</h2><p>{selected.description}</p><div className="flex flex-wrap gap-4">{selected.route&&<Link className={link} to={selected.route}>Open full resource →</Link>}{selected.source&&<a className={link} href={selected.source} target="_blank" rel="noreferrer">Source ↗</a>}</div></section><Neighborhood key={selected.id} node={selected}/><PathFinder key={selected.id} node={selected}/></>:<>
      {id&&<p role="status">Unknown node. Explore the directory below.</p>}
      <Link className={card+" block hover:border-primary"} to={universePath(objectNodeId("euler-identity"))}><p className="text-3xl text-primary font-serif">eⁱπ + 1 = 0</p><strong>Start with Euler’s identity →</strong><p className="text-sm text-muted-foreground">Follow its symbols, people, history, experiments and proof evidence.</p></Link>
      <UniverseOverview kind={kind} onSelect={k=>{setKind(kind===k?"all":k);setPage(0);}}/>
      <section aria-label="Universe by node type" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{nodeKinds.map(k=><button className={card+" text-left hover:border-primary aria-pressed:border-primary"} aria-pressed={kind===k} key={k} onClick={()=>{setKind(kind===k?"all":k);setPage(0);}}><strong className="block text-2xl" style={{color:colors[k]}}>{counts[k]}</strong><span className="text-sm">{labels[k]}</span></button>)}</section>
    </>}
    <section className={card+" space-y-4"}><h2 className="text-xl font-semibold">Explore the full directory</h2><label className="block text-sm">Search all mathematical nodes<input className="mt-1 block w-full rounded border border-border bg-background p-3" value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}} placeholder="Symbol, person, theorem, field, book…"/></label>
      <label className="block text-sm">Filter <select className="rounded border border-border bg-background p-2" value={kind} onChange={e=>{setKind(e.target.value as NodeKind|"all");setPage(0);}}><option value="all">All node types</option>{nodeKinds.map(k=><option key={k} value={k}>{labels[k]}</option>)}</select></label>
      <p role="status" className="text-sm text-muted-foreground">{matches.length} matching nodes</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{matches.slice(page*pageSize,(page+1)*pageSize).map(n=><NodeLink key={n.id} node={n}/>)}</div>
      <div className="flex items-center gap-3"><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span className="text-sm">{matches.length?page*pageSize+1:0}–{Math.min((page+1)*pageSize,matches.length)} of {matches.length}</span><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={(page+1)*pageSize>=matches.length} onClick={()=>setPage(p=>p+1)}>Next</button></div>
    </section>
    <footer className="text-sm text-muted-foreground">Catalogue links, sourced context and upstream formal references are different kinds of evidence. Missing connections are not evidence of mathematical independence.</footer>
  </div></main>;
}
