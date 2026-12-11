import {useState} from "react";
import {Link,useSearchParams} from "react-router-dom";
import {disciplineAtlas,disciplineDirectory,compareDisciplines,type FieldConnection} from "@/data/disciplineAtlas";
import {universe,universePath,type NodeKind} from "@/data/mathUniverse";

const labels:Record<NodeKind,string>={object:"Mathematical objects",notation:"Notation",field:"Fields",person:"Mathematicians",history:"History",experiment:"Experiments", "formal-evidence":"Formal material",reading:"Library",application:"Applications","open-problem":"Frontier dossiers",expression:"Expressions",meaning:"Contextual meanings"};
const card="rounded-xl border border-border bg-card p-4 space-y-3";
const link="text-primary underline underline-offset-4";
export function DisciplineDirectory(){
  const [query,setQuery]=useState("");
  const visible=disciplineDirectory.filter(d=>d.node.title.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className={card}><div><p className="text-xs font-mono tracking-widest text-primary">UNIVERSE / DISCIPLINES</p><h2 className="text-xl font-semibold">Explore mathematical fields</h2><p className="text-sm text-muted-foreground">Browse the recorded subject classifications. Counts reflect the existing catalogue, not the size of mathematics itself.</p></div>
    <label className="block text-sm">Find a field<input className="mt-1 w-full rounded border border-border bg-background p-2" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Analysis, algebra, number theory…"/></label>
    <p role="status" className="text-sm text-muted-foreground">{visible.length} recorded fields</p>
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{visible.map(d=><Link key={d.node.id} className="rounded border border-border p-3 hover:border-primary" to={universePath(d.node.id)}><strong>{d.node.title} →</strong><p className="text-xs text-muted-foreground">{d.objects} objects · {d.frontier} frontier dossiers · {d.members} classified nodes</p><p className="text-xs text-muted-foreground">{d.resources} linked resources</p></Link>)}</div>
    {!visible.length&&<p className="text-sm">No matching fields.</p>}
  </section>;
}
export default function DisciplineAtlas({id}:{id:string}){
  const atlas=disciplineAtlas(id);
  if(!atlas)return null;
  return <section className={card}><div><p className="text-xs font-mono tracking-widest text-primary">DISCIPLINE / {atlas.field.title}</p><h2 className="text-xl font-semibold">Inside this field</h2><p className="text-sm text-muted-foreground">Direct classifications and resources connected through recorded mathematical objects or frontier dossiers. Connected resources are not automatically classified as members.</p></div>
    <div className="flex flex-wrap gap-4 text-sm"><strong>{atlas.members.length} classified nodes</strong><strong>{atlas.resourceCount} connected resources</strong><Link className={link} to="/universe?kind=field">All fields →</Link></div>
    {atlas.groups.map(group=><details key={group.kind} open={group.kind==="object"||group.kind==="open-problem"} className="rounded border border-border p-3">
      <summary className="cursor-pointer font-medium">{labels[group.kind]} · {group.members.length} classified · {group.resources.length} linked</summary>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {group.members.map(({node,assertion})=><article key={node.id} className="rounded border border-border p-3 min-w-0"><p className="text-xs text-muted-foreground">Direct classification · {assertion.evidenceStatus}</p><Link className={link+" font-medium break-words"} to={universePath(node.id)}>{node.title} →</Link>{node.route&&<Link className={link+" block text-xs mt-1"} to={node.route}>Open resource →</Link>}<p className="text-xs mt-2">{assertion.claim}</p></article>)}
        {group.resources.map(({node,via})=><article key={node.id} className="rounded border border-border p-3 min-w-0"><p className="text-xs text-muted-foreground">Linked context · {via.length} recorded {via.length===1?"assertion":"assertions"}</p><Link className={link+" font-medium break-words"} to={universePath(node.id)}>{node.title} →</Link>{node.route&&<Link className={link+" block text-xs mt-1"} to={node.route}>Open resource →</Link>}<details className="text-xs mt-2"><summary className="cursor-pointer">How is this connected?</summary>{via.map(({memberId,assertion})=><div key={memberId+assertion.id} className="mt-2"><Link className={link} to={universePath(memberId)}>{universe.byId.get(memberId)?.title}</Link><p>{assertion.kind.replaceAll("_"," ")} · {assertion.evidenceStatus}</p><p>{assertion.claim}</p>{assertion.provenance.map((p,i)=><a key={i} className={link+" block break-all"} href={p.source} target="_blank" rel="noreferrer">{p.locator} ↗</a>)}</div>)}</details></article>)}
      </div>
    </details>)}
    <DisciplineComparison id={id}/>
    {!atlas.groups.length&&<p className="text-sm">No recorded classifications in this field yet.</p>}
    <p className="text-xs text-muted-foreground">Field names are existing catalogue labels, not a complete or normalized mathematical taxonomy. Connections are not proofs or prerequisites.</p>
  </section>;
}

function ConnectionEvidence({connection}:{connection:FieldConnection}){
  const records=connection.member?[{memberId:connection.node.id,assertion:connection.member.assertion}]:connection.resource?.via??[];
  return <div className="text-xs space-y-2"><strong>{connection.member?"Direct classification":"Linked context"}</strong>{records.map(({memberId,assertion})=><div key={memberId+assertion.id} className="border-l border-border pl-2"><Link className={link} to={universePath(memberId)}>{universe.byId.get(memberId)?.title}</Link><p>{assertion.kind.replaceAll("_"," ")} · {assertion.evidenceStatus}</p><p>{assertion.claim}</p>{assertion.provenance.map((p,i)=><a key={i} className={link+" block break-all"} href={p.source} target="_blank" rel="noreferrer">{p.locator} ↗</a>)}</div>)}</div>;
}
function DisciplineComparison({id}:{id:string}){
  const [params,setParams]=useSearchParams();
  const target=params.get("compareField")??"";
  const [kind,setKind]=useState<NodeKind|"all">("all");
  const [page,setPage]=useState(0);
  const result=compareDisciplines(id,target);
  const visible=result?.shared.filter(r=>kind==="all"||r.node.kind===kind)??[];
  const currentPage=Math.min(page,Math.max(0,Math.ceil(visible.length/12)-1));
  function select(value:string){const next=new URLSearchParams(params);if(value)next.set("compareField",value);else next.delete("compareField");setParams(next);setKind("all");setPage(0);}
  return <section className="rounded-xl border border-primary/30 p-4 space-y-3"><h3 className="font-semibold text-lg">Where fields meet</h3><p className="text-sm text-muted-foreground">Compare two fields by the nodes that appear in both recorded projections. Shared notation may have different meanings; shared resources do not establish mathematical equivalence.</p>
    <label className="grid gap-1 text-sm">Compare with<select className="rounded border border-border bg-background p-2" value={result?target:""} onChange={e=>select(e.target.value)}><option value="">Choose a field</option>{disciplineDirectory.filter(d=>d.node.id!==id).map(d=><option key={d.node.id} value={d.node.id}>{d.node.title}</option>)}</select></label>
    {target&&!result&&<p role="status" className="text-sm">Unknown or identical comparison field.</p>}
    {result&&<><div className="grid grid-cols-3 gap-2 text-center">{[[result.left.title+" only",result.leftOnly],["Shared",result.shared.length],[result.right.title+" only",result.rightOnly]].map(([label,count])=><div key={label} className="rounded border border-border p-2"><p className="text-lg font-mono text-primary">{count}</p><p className="text-xs break-words">{label}</p></div>)}</div><label className="grid gap-1 text-sm">Resource type<select className="rounded border border-border bg-background p-2" value={kind} onChange={e=>{setKind(e.target.value as NodeKind|"all");setPage(0);}}><option value="all">All shared nodes</option>{Object.entries(labels).filter(([k])=>result.shared.some(r=>r.node.kind===k)).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
    <p role="status" className="text-sm text-muted-foreground">{visible.length} matching shared nodes. The URL preserves the comparison fields.</p>
    {visible.slice(currentPage*12,(currentPage+1)*12).map(r=><article key={r.node.id} className="rounded border border-border p-3"><p className="text-xs text-muted-foreground">{labels[r.node.kind]}</p><Link className={link+" font-medium break-words"} to={universePath(r.node.id)}>{r.node.title} →</Link><details className="mt-2"><summary className="cursor-pointer text-sm">Evidence on both sides</summary><div className="mt-2 grid gap-3 sm:grid-cols-2"><div><p className="text-sm font-medium mb-2">{result.left.title}</p><ConnectionEvidence connection={r.left}/></div><div><p className="text-sm font-medium mb-2">{result.right.title}</p><ConnectionEvidence connection={r.right}/></div></div></details></article>)}
    {!visible.length&&<p className="text-sm">No shared recorded nodes match this filter. Absence of recorded connections does not establish independence.</p>}
    <div className="flex gap-3 items-center text-sm"><button className="rounded border px-2 py-1 disabled:opacity-40" disabled={currentPage===0} onClick={()=>setPage(currentPage-1)}>Previous</button><span>{visible.length?currentPage*12+1:0}–{Math.min((currentPage+1)*12,visible.length)} of {visible.length}</span><button className="rounded border px-2 py-1 disabled:opacity-40" disabled={(currentPage+1)*12>=visible.length} onClick={()=>setPage(currentPage+1)}>Next</button></div></>}
  </section>;
}
