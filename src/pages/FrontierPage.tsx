import {Link,useSearchParams} from "react-router-dom";
import {frontierDossiers,findDossier,filterDossiers,frontierPath,statusLabels,reviewedOn,clayRules,clayUpdate,type FrontierStatus} from "@/data/frontierDossiers";
import {atlasObject,atlasPath} from "@/data/mathAtlas";
import {universe,universePath} from "@/data/mathUniverse";
import ThemeToggle from "@/components/ThemeToggle";
import {investigationPath} from "@/data/investigations";
const card="rounded-2xl border border-border bg-card p-5";
const link="text-primary underline underline-offset-4";
export default function FrontierPage(){
 const [params,setParams]=useSearchParams();
 const id=params.get("problem"),selected=findDossier(id),query=params.get("q")??"";
 const status=(Object.keys(statusLabels) as FrontierStatus[]).find(s=>s===params.get("status"));
 const matches=filterDossiers(query,status);
 function update(key:string,value:string){const next=new URLSearchParams(params);if(value)next.set(key,value);else next.delete(key);setParams(next,{replace:true});}
 return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
  <header className="flex flex-wrap items-center justify-between gap-4"><Link to="/" className={link}>← Geek to Me</Link><Link to="/universe" className={link}>Universe</Link><Link to="/atlas" className={link}>Atlas</Link><ThemeToggle/></header>
  <section className="py-5 space-y-3"><p className="font-mono text-xs tracking-[.25em] text-primary">α → ∞ / RESEARCH FRONTIER</p><h1 className="text-4xl font-bold">Where mathematics is still evolving</h1><p className="text-muted-foreground">Seven Millennium Prize Problem dossiers, with precise scope, dated status, source links and conceptual routes into the atlas.</p><p className="text-sm text-muted-foreground">Source review: {reviewedOn}. Announcements, independent proof verification and prize decisions are distinct. <a href={clayUpdate} className={link}>Clay's latest reviewed update</a> · <a href={clayRules} className={link}>Prize rules</a></p></section>
  {selected?<section className={card+" space-y-5"}>
   <Link to={frontierPath()} className={link}>← All dossiers</Link>
   <p className="font-mono text-xs text-primary">{selected.field} · {statusLabels[selected.status]}</p>
   <h2 className="text-3xl font-bold">{selected.title}</h2>
   <div className="space-y-2"><h3 className="font-semibold">Mathematical question</h3><p>{selected.statement}</p><a href={selected.source} className={link}>Official problem and exact formulation ↗</a></div>
   <div className="rounded-lg border border-border p-4 space-y-2"><h3 className="font-semibold">Dated evidence status</h3><p>{selected.statusNote}</p><a className={link} href={selected.statusSource}>Status source ↗</a><p className="text-xs text-muted-foreground">No new proof or reduction is certified by Geek to Me.</p></div>
   <h3 className="text-xl font-semibold">Study the surrounding mathematics</h3><div className="grid gap-3 sm:grid-cols-2">{selected.study.map(s=><article key={s.label} className="rounded-lg border border-border p-3"><strong>{s.label}</strong><p className="my-2 text-sm text-muted-foreground">{s.note}</p>{s.atlasId&&atlasObject(s.atlasId)&&<Link className={link} to={atlasPath(s.atlasId)}>Explore object →</Link>}{s.source&&<a className={link} href={s.source}>Read source ↗</a>}</article>)}</div>
   <div className="space-y-2"><h3 className="font-semibold">Investigation prompt</h3><p>{selected.question}</p><p className="text-xs text-muted-foreground">An educational prompt, not a certified missing lemma.</p></div>
   <Link className={link} to={investigationPath(selected.graphId)}>Open investigation studio →</Link>{selected.graphId&&universe.byId.has(selected.graphId)&&<Link className={link} to={universePath(selected.graphId)}>Explore graph neighborhood →</Link>}
  </section>:<section className={card+" space-y-4"}>{id&&<p role="status">Unknown dossier. Select a problem below.</p>}
   <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Search dossiers<input className="mt-1 block w-full rounded-lg border border-border bg-background p-3" value={query} onChange={e=>update("q",e.target.value)} placeholder="Problem, statement, field…"/></label><label className="text-sm">Evidence status<select className="mt-1 block w-full rounded-lg border border-border bg-background p-3" value={status??""} onChange={e=>update("status",e.target.value)}><option value="">All statuses</option>{Object.entries(statusLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label></div>
   <p role="status" className="text-sm text-muted-foreground">{matches.length} of {frontierDossiers.length} dossiers</p>
   <div className="grid gap-3 sm:grid-cols-2">{matches.map(p=><Link key={p.id} to={frontierPath(p.id)} className={card+" hover:border-primary focus-visible:outline focus-visible:outline-primary"}><p className="text-xs text-primary">{p.field} · {statusLabels[p.status]}</p><h2 className="mt-2 text-xl font-bold">{p.title}</h2><p className="mt-2 text-sm text-muted-foreground">{p.statement}</p></Link>)}</div>
  </section>}
  <Link to={atlasPath("growth-theorem","experiments")} className={card+" block hover:border-primary"}><strong>Explore an independent research example →</strong><p className="mt-2 text-sm text-muted-foreground">Growth comparison: inspect a worked witness and the linked formal material. Not a Millennium Prize Problem.</p></Link>
 </div></main>;
}
