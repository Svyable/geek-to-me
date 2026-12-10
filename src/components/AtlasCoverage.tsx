import {useState} from "react";
import {Link} from "react-router-dom";
import {atlasObjects,atlasPath} from "@/data/mathAtlas";
const filters=["all","missing-history","missing-people","missing-experiment"] as const;
type Filter=typeof filters[number];
const labels:Record<Filter,string>={"all":"All objects","missing-history":"History gaps","missing-people":"Biography gaps","missing-experiment":"Experiment gaps"};
export default function AtlasCoverage(){
  const [filter,setFilter]=useState<Filter>("missing-experiment");
  const total=atlasObjects.length;
  const counts=[{label:"Exploded anatomy",count:total},{label:"Curated history",count:atlasObjects.filter(o=>o.history.length>0).length},{label:"Biographies",count:atlasObjects.filter(o=>o.people.length>0).length},{label:"Interactive experiments",count:atlasObjects.filter(o=>Boolean(o.experiment)).length}];
  const visible=atlasObjects.filter(o=>filter==="all"||(filter==="missing-history"&&!o.history.length)||(filter==="missing-people"&&!o.people.length)||(filter==="missing-experiment"&&!o.experiment));
  return <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
    <h2 className="text-xl font-semibold">Atlas coverage · what is still missing?</h2>
    <p className="text-sm text-muted-foreground">Live counts from the catalogue, not a claim of completeness or formal certification. An experiment may be a restricted model of the equation.</p>
    <div className="grid grid-cols-2 gap-4">{counts.map(({label,count})=><div key={label}><p className="text-sm">{label}</p><p className="font-mono text-primary text-xl">{count}/{total}</p><div className="h-2 rounded bg-secondary overflow-hidden"><div className="h-full bg-primary" style={{width:100*count/total+"%"}}/></div></div>)}</div>
    <div className="flex flex-wrap gap-2">{filters.map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)} className={"rounded-full border px-3 py-1 text-xs "+(filter===f?"border-primary text-primary":"border-border")}>{labels[f]}</button>)}</div>
    <p className="text-sm text-muted-foreground">{visible.length} matching objects</p>
    <div className="max-h-60 overflow-y-auto space-y-2">{visible.map(o=><Link key={o.id} to={atlasPath(o.id,filter==="missing-history"?"history":filter==="missing-people"?"people":filter==="missing-experiment"?"experiments":"anatomy")} className="block rounded border border-border p-2 hover:border-primary text-sm">{o.name} <span className="text-muted-foreground">→</span></Link>)}</div>
  </section>;
}
