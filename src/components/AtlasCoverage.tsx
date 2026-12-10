import {useState} from "react";
import {Link} from "react-router-dom";
import {atlasPath} from "@/data/atlasSeed";
import {atlasCoverage,coverageDimensions,type Dimension} from "@/data/atlasCoverage";
const coverage=atlasCoverage();
type Filter=Dimension|"all"|"priority";
export default function AtlasCoverage(){
  const [filter,setFilter]=useState<Filter>("priority");
  const visible=filter==="priority"?coverage.queue:filter==="all"?coverage.objects:coverage.queue.filter(o=>o.missing.includes(filter));
  const lens=coverageDimensions.find(d=>d.id===filter)?.lens??"anatomy";
  return <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
    <h2 className="text-xl font-semibold">Atlas coverage · what is still missing?</h2>
    <p className="text-sm text-muted-foreground">A live editorial gap inventory, not a proof-completeness metric. Formal material may be illustrative or unreplayed; an experiment may be a restricted model.</p>
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">{coverage.dimensions.map(d=><div key={d.id}><p className="text-sm">{d.label}</p><p className="font-mono text-primary text-xl">{d.covered}/{d.total}</p><div className="h-2 rounded bg-secondary overflow-hidden" aria-hidden="true"><div className="h-full bg-primary" style={{width:100*d.covered/Math.max(d.total,1)+"%"}}/></div></div>)}</div>
    <div className="flex flex-wrap gap-2">{([{id:"priority",label:"Priority gaps"},{id:"all",label:"All objects"},...coverageDimensions.map(d=>({id:d.id,label:d.label+" gaps"}))] as {id:Filter;label:string}[]).map(f=><button key={f.id} aria-pressed={filter===f.id} onClick={()=>setFilter(f.id)} className={"rounded-full border px-3 py-1 text-xs "+(filter===f.id?"border-primary text-primary":"border-border")}>{f.label}</button>)}</div>
    <p role="status" className="text-sm text-muted-foreground">{visible.length} matching objects · {coverage.unresolvedReferences.length} unresolved graph references</p>
    <p className="text-xs text-muted-foreground">Priority order: number of missing dimensions, then existing frontier connections. Not an estimate of mathematical importance.</p>
    <div className="max-h-80 overflow-y-auto space-y-2">{visible.map(o=><Link key={o.id} to={atlasPath(o.id,lens)} className="block rounded border border-border p-3 hover:border-primary text-sm"><strong>{o.name}</strong><span className="ml-2 text-muted-foreground">{o.missing.length} gaps</span><p className="text-xs text-muted-foreground mt-1">{o.missing.map(id=>coverageDimensions.find(d=>d.id===id)!.label).join(" · ")||"All tracked dimensions present"}</p><p className="text-xs mt-1">Formal material: {o.formalStatus.replaceAll("-"," ")} · Frontier links: {o.frontierLinks}</p></Link>)}</div>
    {!visible.length&&<p className="text-sm">No gaps in this tracked category.</p>}
    <a className="text-primary underline text-sm" href="./data/coverage-v1.json">Machine-readable gap inventory (JSON)</a>
  </section>;
}
