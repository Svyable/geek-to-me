import InvestigationArchive from "@/components/InvestigationArchive";
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import {investigationPath} from "@/data/investigations";
import UniverseOverview from "@/components/UniverseOverview";
import UniverseZoomMap from "@/components/UniverseZoomMap";
import DisciplineAtlas, { DisciplineDirectory } from "@/components/DisciplineAtlas";
import { readRouteMode, universeJourneyPath, type RouteMode, nodeKinds, objectNodeId, searchUniverse, universe, universeEdges, universeNodes, universePath, universeSnapshot, unresolvedUniverseReferences, type NodeKind, type UniverseNode } from "@/data/mathUniverse";

const labels: Record<NodeKind,string> = {object:"Mathematical objects",notation:"Notation",field:"Fields",person:"Mathematicians",history:"History",experiment:"Experiments","formal-evidence":"Formal evidence",reading:"Library",application:"Applications","open-problem":"Frontier problems",expression:"Expression examples",meaning:"Contextual meanings"};
const colors: Record<NodeKind,string> = {object:"#60a5fa",notation:"#a78bfa",field:"#94a3b8",person:"#eab308",history:"#f59e0b",experiment:"#34d399","formal-evidence":"#22d3ee",reading:"#c084fc",application:"#f472b6","open-problem":"#fb7185",expression:"#2dd4bf",meaning:"#fbbf24"};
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
      {edges.map(edge=><div className="mt-2 text-sm" key={edge.id}><p className="font-mono text-xs text-muted-foreground">{edge.from===node.id?"Outgoing":"Incoming"} · {edge.kind} · {edge.status}</p><p>{edge.evidence}</p>{edge.source&&<a className={link} href={edge.source} target="_blank" rel="noreferrer">Relationship source ↗</a>}<AssertionDetails id={edge.id}/></div>)}
    </article>)}</div>
    <div className="flex flex-wrap items-center gap-3"><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={page===0} onClick={()=>setPage(p=>p-1)}>Previous</button><span className="text-sm">{filtered.length? page*12+1:0}–{Math.min((page+1)*12,filtered.length)} of {filtered.length}</span><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={(page+1)*12>=filtered.length} onClick={()=>setPage(p=>p+1)}>Next</button></div>
  </section>;
}

function AssertionDetails({id}:{id:string}){
  const edge=canonicalAssertion(id);
  if(!edge)return null;
  return <details className="mt-2 text-xs"><summary className="cursor-pointer text-primary">Assertion details</summary><p className="mt-2 font-mono">{edge.kind} · {edge.direction} · {edge.evidenceStatus}</p><ul className="mt-2 list-disc pl-4">{edge.assumptions.map(a=><li key={a}>{a}</li>)}</ul>{edge.provenance.map((p,i)=><p key={i} className="mt-2"><a className="break-all text-primary underline" href={p.source} target="_blank" rel="noreferrer">{p.locator} ↗</a><span className="block text-muted-foreground">{p.description}</span></p>)}<p className="mt-2 break-all font-mono text-muted-foreground">{edge.id}</p></details>;
}
function PathFinder({node}:{node:UniverseNode}) {
  const [query,setQuery]=useState("");
  const [params,setParams]=useSearchParams();
  const target=params.get("to")??"";
  const relation:RelationshipKind|"all"=relationshipKinds.find(k=>k===params.get("relation"))??"all";
  const evidence=params.get("evidence")==="formal"?"formal":params.get("evidence")==="sourced"||params.get("mode")==="sourced"?"sourced":"all";
  const direction=params.get("direction")==="incoming"?"incoming":params.get("direction")==="outgoing"||params.get("mode")==="outgoing"?"outgoing":"either";
  function update(key:string,value:string){const next=new URLSearchParams(params);if(key==="evidence"||key==="direction")next.delete("mode");if(value&&value!=="all"&&value!=="either")next.set(key,value);else next.delete(key);setParams(next);}
  const setTarget=(v:string)=>update("to",v);
  const setRelation=(v:string)=>update("relation",v);
  const setEvidence=(v:string)=>update("evidence",v);
  const setDirection=(v:string)=>update("direction",v);
  const statuses:readonly EvidenceStatus[]|undefined=evidence==="sourced"?["sourced","upstream-reference","certified"]:evidence==="formal"?["upstream-reference","certified"]:undefined;
  const matches=useMemo(()=>query.trim()?searchUniverse(query).filter(n=>n.id!==node.id).slice(0,12):[],[query,node.id]);
  const result=target?canonicalGraph.findPath(node.id,target,{kinds:relation==="all"?undefined:[relation],statuses,direction}):undefined;
  return <section className={card+" space-y-3"}><p className="font-mono text-xs tracking-widest text-primary">INVESTIGATION / EVIDENCE-AWARE PATHFINDER</p><h2 className="text-xl font-semibold">Connect two ideas</h2>
    <p className="text-sm text-muted-foreground">Find the shortest recorded route under your chosen constraints. A navigational route is not a derivation, even if it contains formal references.</p>
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="grid gap-1 text-xs">Relationship<select className="rounded border border-border bg-background p-2" value={relation} onChange={e=>setRelation(e.target.value as RelationshipKind|"all")}><option value="all">All recorded</option>{relationshipKinds.map(k=><option key={k} value={k}>{k.replace(/_/g," ")}</option>)}</select></label>
      <label className="grid gap-1 text-xs">Evidence<select className="rounded border border-border bg-background p-2" value={evidence} onChange={e=>setEvidence(e.target.value as typeof evidence)}><option value="all">All evidence</option><option value="sourced">Source-linked or formal</option><option value="formal">Formal references only</option></select></label>
      <label className="grid gap-1 text-xs">Direction<select className="rounded border border-border bg-background p-2" value={direction} onChange={e=>setDirection(e.target.value as typeof direction)}><option value="either">Either direction</option><option value="outgoing">Follow outgoing</option><option value="incoming">Follow incoming</option></select></label>
    </div>
    <label className="block text-sm">Destination<input className="mt-1 w-full rounded border border-border bg-background p-2" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try Fourier, pi or heat"/></label>
    <div className="flex flex-wrap gap-2">{matches.map(n=><button className="rounded border border-border px-3 py-2 text-sm aria-pressed:border-primary" aria-pressed={target===n.id} key={n.id} onClick={()=>setTarget(n.id)}>{n.title}</button>)}</div>
    {target&&<div className="flex flex-wrap gap-3 text-sm"><strong>Destination: {universe.byId.get(target)?.title??"Unknown node"}</strong><button className={link} onClick={()=>setTarget("")}>Clear destination</button><p className="text-muted-foreground">Current URL preserves investigation settings.</p></div>}
    {result&&(result.status==="found"?<div className="space-y-2"><p role="status" className="text-xs text-muted-foreground">{result.hops.length} recorded hops · {result.visited} visited entities</p><Link to={universePath(node.id)} className={link+" font-semibold"}>{node.title}</Link><ol className="space-y-3 border-l border-border pl-4">{result.hops.map((hop,i)=><li key={i} className="rounded-lg border border-border p-3"><p className="font-mono text-xs text-primary">{hop.edge.direction==="symmetric"?"↔":hop.reversed?"← traversed in reverse":"→"} · {hop.edge.kind} · {hop.edge.evidenceStatus}</p><p className="my-2 text-sm">{hop.edge.claim}</p><Link className={link+" font-semibold"} to={universePath(hop.to)}>{universe.byId.get(hop.to)?.title}</Link><details className="mt-2 text-xs"><summary className="cursor-pointer">Evidence and assumptions</summary>{hop.edge.assumptions.map(a=><p className="my-1" key={a}>{a}</p>)}{hop.edge.provenance.map((p,j)=><a key={j} className="block break-all text-primary underline" href={p.source} target="_blank" rel="noreferrer">{p.locator} ↗</a>)}</details></li>)}</ol></div>:<p role="status">{result.status==="limit-reached"?"Search bound reached; no route established.":"No recorded route matches these constraints."} Missing graph connections do not prove mathematical independence.</p>)}
    <InvestigationArchive query={target?{from:node.id,to:target,kinds:relation==="all"?null:[relation],statuses:statuses??null,direction,limit:10000}:null}/>
  </section>;
}

function downloadGraph(v3=false) {
  const url=URL.createObjectURL(new Blob([JSON.stringify(v3?canonicalGraphSnapshot():universeSnapshot(),null,2)],{type:"application/json"}));
  const a=document.createElement("a");a.href=url;a.download=v3?"geek-to-me-graph-v3.json":"geek-to-me-universe-v1.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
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
    <section className="space-y-3 py-5"><p className="font-mono text-sm tracking-widest text-primary">α → ∞ / MATHEMATICAL ATLAS V3</p><h1 className="text-4xl font-bold">The mathematical universe</h1><p className="text-muted-foreground">One knowledge graph, many ways in. Explore notation, contextual meanings, expression examples, curated objects, historical context, experiments and the research frontier.</p>
      <div className="flex flex-wrap items-center gap-4 text-sm"><strong>{universeNodes.length} nodes</strong><strong>{universeEdges.length} typed edges</strong><button className={link} onClick={()=>downloadGraph(true)}>Export V3 assertions</button><button className={link} onClick={()=>downloadGraph()}>Legacy JSON</button>{unresolvedUniverseReferences.length>0&&<span className="text-muted-foreground">{unresolvedUniverseReferences.length} unresolved references excluded from navigation</span>}</div>
    </section>
    {selected?<><section className={card+" space-y-3"}><Link to={universePath()} className={link}>← Universe overview</Link><p className="font-mono text-sm" style={{color:colors[selected.kind]}}>{labels[selected.kind]}</p><h2 className="text-3xl font-bold break-words">{selected.glyph&&selected.glyph+" · "}{selected.title}</h2><p>{selected.description}</p><div className="flex flex-wrap gap-4"><Link className={link} to={investigationPath(selected.id)}>Investigate this node →</Link>{selected.route&&<Link className={link} to={selected.route}>Open full resource →</Link>}{selected.source&&<a className={link} href={selected.source} target="_blank" rel="noreferrer">Source ↗</a>}</div></section>{selected.kind==="field"&&<DisciplineAtlas key={selected.id} id={selected.id}/>}<UniverseZoomMap key={"zoom-"+selected.id} root={selected.id}/><Neighborhood key={selected.id} node={selected}/><PathFinder key={selected.id} node={selected}/></>:<>
      {id&&<p role="status">Unknown node. Explore the directory below.</p>}
      <Link className={card+" block hover:border-primary"} to={universePath(objectNodeId("euler-identity"))}><p className="text-3xl text-primary font-serif">eⁱπ + 1 = 0</p><strong>Start with Euler’s identity →</strong><p className="text-sm text-muted-foreground">Follow its symbols, people, history, experiments and proof evidence.</p></Link>
      <UniverseOverview kind={kind} onSelect={k=>{setKind(kind===k?"all":k);}}/>{kind==="field"?<DisciplineDirectory/>:<Link className={link+" block"} to="/universe?kind=field">Browse mathematical fields and their connected resources →</Link>}
      <section aria-label="Universe by node type" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{nodeKinds.map(k=><button className={card+" text-left hover:border-primary aria-pressed:border-primary"} aria-pressed={kind===k} key={k} onClick={()=>{setKind(kind===k?"all":k);}}><strong className="block text-2xl" style={{color:colors[k]}}>{counts[k]}</strong><span className="text-sm">{labels[k]}</span></button>)}</section>
    </>}
    <section className={card+" space-y-4"}><h2 className="text-xl font-semibold">Explore the full directory</h2><label className="block text-sm">Search all mathematical nodes<input className="mt-1 block w-full rounded border border-border bg-background p-3" value={query} onChange={e=>{setQuery(e.target.value);}} placeholder="Symbol, person, theorem, field, book…"/></label>
      <label className="block text-sm">Filter <select className="rounded border border-border bg-background p-2" value={kind} onChange={e=>{setKind(e.target.value as NodeKind|"all");}}><option value="all">All node types</option>{nodeKinds.map(k=><option key={k} value={k}>{labels[k]}</option>)}</select></label>
      <p role="status" className="text-sm text-muted-foreground">{matches.length} matching nodes</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{matches.slice(page*pageSize,(page+1)*pageSize).map(n=><NodeLink key={n.id} node={n}/>)}</div>
      <div className="flex items-center gap-3"><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={page===0} onClick={()=>setDirectoryPage(page-1)}>Previous</button><span className="text-sm">{matches.length?page*pageSize+1:0}–{Math.min((page+1)*pageSize,matches.length)} of {matches.length}</span><button className="rounded border border-border px-3 py-2 disabled:opacity-40" disabled={(page+1)*pageSize>=matches.length} onClick={()=>setDirectoryPage(page+1)}>Next</button></div>
    </section>
    <footer className="text-sm text-muted-foreground">Expression examples and contextual roles are inherited catalogue content, not independently checked theorems. Exact matching strings do not establish mathematical equivalence. Catalogue links, sourced context and upstream formal references are different kinds of evidence. Missing connections are not evidence of mathematical independence.</footer>
  </div></main>;
}
