import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import UniverseOverview from "@/components/UniverseOverview";
import { readRouteMode, universeJourneyPath, type RouteMode, nodeKinds, objectNodeId, searchUniverse, universe, universeEdges, universeNodes, universePath, universeSnapshot, unresolvedUniverseReferences, type NodeKind, type UniverseNode } from "@/data/mathUniverse";

const labels: Record<NodeKind,string> = {object:"Mathematical objects",notation:"Notation",field:"Fields",person:"Mathematicians",history:"History",experiment:"Experiments","formal-evidence":"Formal evidence",reading:"Library",application:"Applications","open-problem":"Frontier problems"};
const colors: Record<NodeKind,string> = {object:"#60a5fa",notation:"#a78bfa",field:"#94a3b8",person:"#eab308",history:"#f59e0b",experiment:"#34d399","formal-evidence":"#22d3ee",reading:"#c084fc",application:"#f472b6","open-problem":"#fb7185"};
const card="rounded-xl border border-border bg-card p-4";
const link="text-primary underline underline-offset-4";
const pageSize=30;
const short=(s:string,n=24)=>s.length>n?s.slice(0,n-1)+"…":s;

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
  const [params,setParams]=useSearchParams();
  const [query,setQuery]=useState("");
  const target=params.get("to")??"";
  const mode=readRouteMode(params.get("mode"));
  const matches=useMemo(()=>query.trim()?searchUniverse(query).filter(n=>n.id!==node.id).slice(0,12):[],[query,node.id]);
  const journey=useMemo(()=>target?universe.journey(node.id,target,mode):undefined,[node.id,target,mode]);
  function update(to:string,nextMode:RouteMode){const next=new URLSearchParams(params);if(to)next.set("to",to);else next.delete("to");if(nextMode==="all")next.delete("mode");else next.set("mode",nextMode);setParams(next);}
  return <section className={card+" space-y-4"}><h2 className="text-xl font-semibold">Journey through mathematics</h2>
    <p className="text-sm text-muted-foreground">Find a shortest navigation route through recorded relationships. No route establishes a proof or logical implication. Search is bounded to 10,000 visited nodes.</p>
    <label className="block text-sm">Destination<input className="mt-1 w-full rounded border border-border bg-background p-2" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try Fourier, pi or heat"/></label>
    <div className="flex flex-wrap gap-2">{matches.map(n=><button className="rounded border border-border px-3 py-2 text-sm aria-pressed:border-primary" aria-pressed={target===n.id} key={n.id} onClick={()=>update(n.id,mode)}>{n.title}</button>)}</div>
    <label className="block text-sm">Route mode <select className="rounded border border-border bg-background p-2" value={mode} onChange={e=>update(target,readRouteMode(e.target.value))}><option value="all">All recorded connections</option><option value="sourced">Source-linked connections only</option><option value="outgoing">Follow recorded direction only</option></select></label>
    {target&&<div className="flex flex-wrap gap-3 text-sm"><strong>Destination: {universe.byId.get(target)?.title??"Unknown node"}</strong><button className={link} onClick={()=>update("",mode)}>Clear destination</button><Link className={link} to={universeJourneyPath(node.id,target,mode)}>Shareable journey URL →</Link></div>}
    {target&&(journey?<div className="space-y-3"><p role="status" className="text-sm text-muted-foreground">{journey.steps.length} recorded steps</p><ol className="space-y-3 border-l border-primary/40 pl-4"><li><Link className={link+" font-semibold"} to={universePath(node.id)}>{node.title}</Link></li>{journey.steps.map(step=><li key={step.to} className="space-y-2"><div className="rounded border border-border p-3 text-sm">{step.edges.map(edge=><div key={edge.id} className="my-1"><p className="font-mono text-xs text-muted-foreground">{edge.kind} · {edge.status} · {edge.from===step.from?"recorded direction":"reverse traversal"}</p><p>{edge.evidence}</p>{edge.source&&<a className={link} href={edge.source} target="_blank" rel="noreferrer">Relationship source ↗</a>}</div>)}</div><Link className={link+" font-semibold"} to={universePath(step.to)}>{universe.byId.get(step.to)?.title}</Link></li>)}</ol></div>:<p role="status">No route found under this mode within the search bound. Try all recorded connections.</p>)}
  </section>;
}

function downloadGraph() {
  const url=URL.createObjectURL(new Blob([JSON.stringify(universeSnapshot(),null,2)],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download="geek-to-me-universe-v1.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function UniversePage() {
  const [params,setParams]=useSearchParams();
  const id=params.get("node");
  const selected=id?universe.byId.get(id):undefined;
  const query=params.get("q")??"";
  function setQuery(value:string){const next=new URLSearchParams(params);if(value.trim())next.set("q",value);else next.delete("q");next.delete("page");setParams(next,{replace:true});}
  const rawKind=params.get("kind");
  const kind:NodeKind|"all"=nodeKinds.find(k=>k===rawKind)??"all";
  function setKind(k:NodeKind|"all"){const next=new URLSearchParams(params);if(k==="all")next.delete("kind");else next.set("kind",k);next.delete("page");setParams(next);}
  const matches=useMemo(()=>searchUniverse(query,kind==="all"?undefined:kind),[query,kind]);
  const rawPage=params.get("page")??"0";
  const page=Math.min(/^\d{1,6}$/.test(rawPage)?Number(rawPage):0,Math.max(0,Math.ceil(matches.length/pageSize)-1));
  function setDirectoryPage(value:number){const next=new URLSearchParams(params);if(value>0)next.set("page",String(value));else next.delete("page");setParams(next);}
  const counts=useMemo(()=>Object.fromEntries(nodeKinds.map(k=>[k,universeNodes.filter(n=>n.kind===k).length])),[]);
  return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
    <header className="flex flex-wrap items-center justify-between gap-3"><Link className={link} to="/">← Geek to Me</Link><Link className={link} to="/atlas">Mathematical atlas</Link><Link className={link} to="/library">Library</Link><ThemeToggle/></header>
    <section className="space-y-3 py-5"><p className="font-mono text-sm tracking-widest text-primary">α → ∞ / MATHEMATICAL ATLAS V3</p><h1 className="text-4xl font-bold">The mathematical universe</h1><p className="text-muted-foreground">One knowledge graph, many ways in. Explore notation, objects, historical context, experiments and the research frontier.</p>
      <div className="flex flex-wrap items-center gap-4 text-sm"><strong>{universeNodes.length} nodes</strong><strong>{universeEdges.length} typed edges</strong><button className={link} onClick={downloadGraph}>Export graph JSON</button>{unresolvedUniverseReferences.length>0&&<span className="text-muted-foreground">{unresolvedUniverseReferences.length} unresolved references excluded from navigation</span>}</div>
    </section>
    {selected?<><section className={card+" space-y-3"}><Link to={universePath()} className={link}>← Universe overview</Link><p className="font-mono text-sm" style={{color:colors[selected.kind]}}>{labels[selected.kind]}</p><h2 className="text-3xl font-bold break-words">{selected.glyph&&selected.glyph+" · "}{selected.title}</h2><p>{selected.description}</p><div className="flex flex-wrap gap-4">{selected.route&&<Link className={link} to={selected.route}>Open full resource →</Link>}{selected.source&&<a className={link} href={selected.source} target="_blank" rel="noreferrer">Source ↗</a>}</div></section><Neighborhood key={selected.id} node={selected}/><PathFinder key={selected.id} node={selected}/></>:<>
      {id&&<p role="status">Unknown node. Explore the directory below.</p>}
      <Link className={card+" block hover:border-primary"} to={universePath(objectNodeId("euler-identity"))}><p className="text-3xl text-primary font-serif">eⁱπ + 1 = 0</p><strong>Start with Euler’s identity →</strong><p className="text-sm text-muted-foreground">Follow its symbols, people, history, experiments and proof evidence.</p></Link>
      <UniverseOverview kind={kind} onSelect={k=>{setKind(kind===k?"all":k);}}/>
      <section aria-label="Universe by node type" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{nodeKinds.map(k=><button className={card+" text-left hover:border-primary aria-pressed:border-primary"} aria-pressed={kind===k} key={k} onClick={()=>{setKind(kind===k?"all":k);}}><strong className="block text-2xl" style={{color:colors[k]}}>{counts[k]}</strong><span className="text-sm">{labels[k]}</span></button>)}</section>
    </>}
    <section className={card+" space-y-4"}><h2 className="text-xl font-semibold">Explore the full directory</h2><label className="block text-sm">Search all mathematical nodes<input className="mt-1 block w-full rounded border border-border bg-background p-3" value={query} onChange={e=>{setQuery(e.target.value);}} placeholder="Symbol, person, theorem, field, book…"/></label>
      <label className="block text-sm">Filter <select className="rounded border border-border bg-background p-2" value={kind} onChange={e=>{setKind(e.target.value as NodeKind|"all");}}><option value="all">All node types</option>{nodeKinds.map(k=><option key={k} value={k}>{labels[k]}</option>)}</select></label>
      <p role="status" className="text-sm text-muted-foreground">{matches.length} matching nodes</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{matches.slice(page*pageSize,(page+1)*pageSize).map(n=><NodeLink key={n.id} node={n}/>)}</div>
      <div className="flex items-center gap-3"><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={page===0} onClick={()=>setDirectoryPage(page-1)}>Previous</button><span className="text-sm">{matches.length?page*pageSize+1:0}–{Math.min((page+1)*pageSize,matches.length)} of {matches.length}</span><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={(page+1)*pageSize>=matches.length} onClick={()=>setDirectoryPage(page+1)}>Next</button></div>
    </section>
    <footer className="text-sm text-muted-foreground">Catalogue links, sourced context and upstream formal references are different kinds of evidence. Missing connections are not evidence of mathematical independence.</footer>
  </div></main>;
}
