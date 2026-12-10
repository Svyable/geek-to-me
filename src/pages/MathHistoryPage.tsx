import { useState } from "react";
import { Link,useSearchParams } from "react-router-dom";
import KaTeX from "@/components/KaTeX";
import EquationAnatomy from "@/components/EquationAnatomy";
import ThemeToggle from "@/components/ThemeToggle";
import { historyNodeId, universePath } from "@/data/mathUniverse";
import { atlasPath } from "@/data/mathAtlas";
import { chronology,chronologyYears,milestonesThrough,undatedObjects } from "@/data/atlasChronology";

export default function MathHistoryPage(){
  const [params,setParams]=useSearchParams();
  const [query,setQuery]=useState("");
  const last=chronologyYears.length-1;
  const requested=params.get("year");
  const requestedIndex=requested===null?last:chronologyYears.indexOf(Number(requested));
  const index=requestedIndex<0?last:requestedIndex;
  const year=chronologyYears[index];
  const matches=milestonesThrough(year).filter(e=>[e.object.name,e.object.field,e.event.text,e.event.date].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const chosen=matches.find(e=>e.id===params.get("event"))??matches[matches.length-1];
  const link="text-primary underline underline-offset-4";
  function move(i:number){setParams({year:String(chronologyYears[i])});}
  return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
    <header className="flex flex-wrap items-center gap-5"><Link className={link} to="/atlas">← Atlas</Link><Link className={link} to="/timeline">Symbol timeline</Link><Link className={link} to="/library">Library</Link><Link className={link} to="/universe?kind=history">Universe history</Link><ThemeToggle/></header>
    <section className="space-y-3"><p className="font-mono text-primary text-sm tracking-widest">α → ∞ / MATHEMATICS THROUGH TIME</p><h1 className="text-4xl md:text-6xl font-bold">The mathematical time machine</h1><p className="max-w-3xl text-muted-foreground">Travel through sourced historical milestones, select an equation, and take it apart. Dates are documented landmarks, not invention dates; the expressions use modern notation. This is a partial historical atlas, not a reconstruction of everything known in an era.</p></section>
    <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
      <div className="flex items-center justify-between"><button disabled={index===0} onClick={()=>move(index-1)} className="rounded-lg border p-2 disabled:opacity-30">← Earlier</button><output className="text-2xl font-mono text-primary">{chronology.find(e=>e.year===year)?.event.date}</output><button disabled={index===last} onClick={()=>move(index+1)} className="rounded-lg border p-2 disabled:opacity-30">Later →</button></div>
      <label className="block text-sm">Historical milestone<input type="range" min={0} max={last} value={index} onChange={e=>move(Number(e.target.value))} className="block w-full accent-primary"/></label>
      <div className="flex flex-wrap gap-2">{chronologyYears.map((y,i)=><button key={y} aria-pressed={index===i} onClick={()=>move(i)} className={"rounded-full border px-3 py-1 text-xs "+(index===i?"border-primary text-primary":"border-border")}>{chronology.find(e=>e.year===y)?.event.date}</button>)}</div>
      <label className="block text-sm">Filter milestones<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Equation, era, idea…" className="block w-full mt-2 rounded-lg border border-border bg-background p-3"/></label>
      <p className="text-sm text-muted-foreground">{matches.length} matching milestones through the selected stop · {chronology.length} curated dated events overall · {undatedObjects.length} objects await a dated milestone</p>
    </section>
    {chosen&&<section className="space-y-4"><div className="rounded-xl border border-primary/50 p-5"><p className="font-mono text-primary">{chosen.event.date}</p><h2 className="text-2xl font-bold">{chosen.object.name}</h2><p className="my-3">{chosen.event.text}</p><div className="flex flex-wrap gap-4"><a className={link} href={chosen.event.source}>Historical source →</a><Link className={link} to={universePath(historyNodeId(chosen.event))}>Explore this milestone in the universe →</Link><Link className={link} to={atlasPath(chosen.object.id,"history")}>History & people →</Link><Link className={link} to={atlasPath(chosen.object.id,"experiments")}>{chosen.object.experiment?"Interactive experiment":"Experiment coverage"} →</Link><Link className={link} to={atlasPath(chosen.object.id,"proof")}>Formal evidence →</Link></div></div><EquationAnatomy key={chosen.id} initialId={chosen.object.specimenId} initiallyExpanded locked/></section>}
    <section className="space-y-4"><h2 className="text-2xl font-bold">Milestones through this era</h2>{matches.length===0&&<p>No matching dated milestones.</p>}<div className="grid gap-3 md:grid-cols-2">{matches.map(e=><button key={e.id} aria-pressed={chosen?.id===e.id} onClick={()=>setParams({year:String(year),event:e.id})} className={"rounded-xl border p-4 text-left overflow-hidden "+(chosen?.id===e.id?"border-primary bg-primary/5":"border-border bg-card")}><span className="text-primary font-mono text-sm">{e.event.date}</span><h3 className="font-semibold">{e.object.name}</h3><div className="overflow-x-auto my-3"><KaTeX math={e.object.latex}/></div><p className="text-sm text-muted-foreground">{e.event.text}</p></button>)}</div></section>
    <section className="space-y-3"><h2 className="text-xl font-bold">Objects with chronology still pending</h2><p className="text-sm text-muted-foreground">These equations remain fully navigable. They are not assigned speculative dates.</p><div className="flex flex-wrap gap-3">{undatedObjects.map(o=><Link key={o.id} className={link} to={atlasPath(o.id)}>{o.name}</Link>)}</div></section>
  </div></main>;
}
