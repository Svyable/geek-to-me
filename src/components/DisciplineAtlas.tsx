import {useState} from "react";
import {Link} from "react-router-dom";
import {disciplineAtlas,disciplineDirectory} from "@/data/disciplineAtlas";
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
    {!atlas.groups.length&&<p className="text-sm">No recorded classifications in this field yet.</p>}
    <p className="text-xs text-muted-foreground">Field names are existing catalogue labels, not a complete or normalized mathematical taxonomy. Connections are not proofs or prerequisites.</p>
  </section>;
}
