import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { expeditions, expeditionPosition, expeditionHref } from "@/data/expeditions";
import { maithPractice } from "@/data/maithLinks";
const control="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:border-primary focus-visible:outline focus-visible:outline-primary";
export function ExpeditionEntry() {
  return <div>{expeditions.map((expedition,index)=><section key={expedition.title} aria-label="Mathematical expedition" className="my-6 overflow-hidden rounded-2xl border border-primary/35 bg-card p-5 text-left md:p-8">
    <p className="flex items-center gap-2 font-mono text-xs tracking-widest text-primary"><Compass size={16} aria-hidden/> GUIDED EXPEDITION / {String(index+1).padStart(2,"0")}</p>
    <h2 className="mt-3 text-2xl font-bold md:text-3xl">{expedition.title}</h2>
    <p className="mt-2 max-w-2xl text-muted-foreground">{expedition.description}</p>
    <ol className="my-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-3">{expedition.stops.map((stop,i)=><li key={stop.id}><Link to={expeditionHref(stop)} className="block h-full rounded-xl border border-border p-3 hover:border-primary"><span className="block font-mono text-xs text-primary">{String(i+1).padStart(2,"0")}</span><span className="mt-1 block text-sm font-semibold">{stop.chapter}</span></Link></li>)}</ol>
    <Link to={expeditionHref(expedition.stops[0])} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">{index===0?"Begin expedition":"Begin integers to infinity"} <ArrowRight size={16} aria-hidden/></Link>
  </section>)}</div>;
}
export function ExpeditionStop({ objectId }: { objectId:string }) {
  const position=expeditionPosition(objectId);
  const [revealed,setRevealed]=useState(false);
  if(!position)return null;
  const {expedition,index,stop,previous,next}=position;
  return <section aria-label="Guided expedition stop" className="mt-6 rounded-2xl border border-primary/30 bg-card p-5 md:p-7">
    <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-mono text-xs tracking-widest text-primary">EXPEDITION / {expedition.title}</p><span className="text-sm text-muted-foreground">Stop {index+1} of {expedition.stops.length}</span></div>
    <nav aria-label="Expedition stops" className="my-4 flex flex-wrap gap-1.5">{expedition.stops.map((s,i)=><Link key={s.id} to={expeditionHref(s)} aria-label={"Stop "+(i+1)+": "+s.chapter} aria-current={s.id===objectId?"step":undefined} className={"flex min-h-11 min-w-11 items-center justify-center rounded-md border font-mono text-xs "+(s.id===objectId?"border-primary bg-primary/10 text-primary":"border-border hover:border-primary")}>{i+1}</Link>)}</nav>
    <h2 className="text-xl font-bold">{stop.chapter} · Predict before you continue</h2>
    <p className="mt-3">{stop.question}</p>
    <button type="button" className={control+" mt-4"} aria-expanded={revealed} onClick={()=>setRevealed(v=>!v)}>{revealed?"Hide explanation":"Reveal explanation"}</button>
    {revealed&&<p className="mt-3 rounded-lg bg-background p-4 leading-relaxed">{stop.answer}</p>}
    <p className="mt-5 text-sm text-muted-foreground">{stop.bridge}</p>
    <div className="mt-5 flex flex-wrap justify-between gap-2">
      {previous?<Link to={expeditionHref(previous)} className={control}><ArrowLeft size={16} aria-hidden/> {previous.chapter}</Link>:<Link to="/atlas" className={control}>All objects</Link>}
      {next?<Link to={expeditionHref(next)} className={control+" border-primary/40 text-primary"}>Next: {next.chapter} <ArrowRight size={16} aria-hidden/></Link>:<a href={maithPractice(objectId).href} className={control+" border-primary/40 text-primary"}>{expedition===expeditions[0]?"Practice probability on mAIth":"Explore practice topics on mAIth"} <ArrowRight size={16} aria-hidden/></a>}
    </div>
    <p className="mt-3 text-xs text-muted-foreground">Stops are a suggested reading order, not a completion or mastery record.</p>
  </section>;
}
