import {proofsForObject} from "@/data/formalReplay";
import FormalReplayPanel from "@/components/FormalReplayPanel";
import { ExpeditionEntry, ExpeditionStop } from "@/components/Expedition";
import MaithCompanion from "@/components/MaithCompanion";
import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ScanLine, History, Users, FlaskConical, Braces } from "lucide-react";
import KaTeX from "@/components/KaTeX";
import EquationAnatomy from "@/components/EquationAnatomy";
import HeatSpectrumLab from "@/components/HeatSpectrumLab";
import DiffusionBridge from "@/components/DiffusionBridge";
import ChaosLab from "@/components/ChaosLab";
import FoundationsLab from "@/components/FoundationsLab";
import AtlasPhysicsLab from "@/components/AtlasPhysicsLab";
import GrowthWitnessLab from "@/components/GrowthWitnessLab";
import AtlasCoverage from "@/components/AtlasCoverage";
import { universePath, objectNodeId, personNodeId, historyNodeId, readingNodeId } from "@/data/mathUniverse";
import ThemeToggle from "@/components/ThemeToggle";
import { CopyButton } from "@/components/CopyButton";
import { ComplexPlane, FourierLab } from "@/pages/LabPage";
import { atlasObjects, atlasObject, atlasPath, atlasLenses, readAtlasLens, atlasNeighbors, type AtlasLens } from "@/data/mathAtlas";
import { readingsForObject, relationsBetween } from "@/data/atlasGraph";
import { libraryPathForObject } from "@/data/libraryBrowse";
import { leanEquations } from "@/data/leanEquations";
import "katex/dist/katex.min.css";

const lenses = {
  anatomy: { title: "Anatomy", description: "Every component", icon: ScanLine },
  history: { title: "History", description: "Origins and evolution", icon: History },
  people: { title: "People", description: "Mathematicians", icon: Users },
  experiments: { title: "Experiments", description: "Make the mathematics move", icon: FlaskConical },
  proof: { title: "Formal proof", description: "Lean & Mathlib", icon: Braces },
} satisfies Record<AtlasLens, { title: string; description: string; icon: typeof ScanLine }>;
const link = "text-primary underline underline-offset-4";
const card = "rounded-2xl border border-border bg-card p-5 md:p-8";

export default function MathAtlasPage() {
  const { id } = useParams();
  const [query,setQuery]=useState("");
  const filtered=atlasObjects.filter(item=>[item.name,item.field,item.summary,item.latex,item.author??""].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const [params] = useSearchParams();
  const lens = readAtlasLens(params.get("lens"));
  const object = atlasObject(id);
  const proof = object?.proofKey ? leanEquations[object.proofKey] : undefined;
  return <main className="min-h-screen bg-background text-foreground">
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4"><Link className={link} to="/">← Geek to Me</Link><Link className={link} to="/atlas">Mathematical atlas</Link><Link className={link} to="/universe">Universe graph</Link><Link className={link} to="/library">Library</Link><Link className={link} to="/math-history">Time machine</Link><ThemeToggle /></header>
      {!object ? <section className="my-12 space-y-5">
        <p className="font-mono text-sm tracking-widest text-primary">α → ∞ / INTERCONNECTED MATHEMATICS</p>
        <h1 className="text-4xl font-bold">{id ? "Object not found" : "Mathematical atlas"}</h1>
        <p className="text-muted-foreground">Explore a mathematical object through its anatomy, history, people, experiments and formal evidence. All workshop specimens are available; missing evidence is explicitly marked.</p>
        <ExpeditionEntry/>
        <AtlasCoverage/>
        <label className="block text-sm font-medium">Search mathematical objects<input value={query} onChange={e=>setQuery(e.target.value)} className="mt-2 block w-full rounded-lg border border-border bg-background px-4 py-3" placeholder="Equation, field, person, notation…"/></label><p className="text-sm text-muted-foreground">{filtered.length} of {atlasObjects.length} objects</p>{filtered.map(item => <Link key={item.id} className={card+" block hover:border-primary"} to={atlasPath(item.id)}><div className="overflow-x-auto"><KaTeX math={item.latex}/></div><h2 className="text-xl font-semibold">{item.name}</h2><p className="text-muted-foreground">{item.summary}</p><p className="mt-2 text-xs text-primary">{item.history.length ? "Curated history" : "History pending"} · {item.experiment ? "Experiment linked" : "Experiment pending"}</p></Link>)}
      </section> : <>
        <section className="my-12 text-center">
          <p className="font-mono text-sm tracking-widest text-primary"><Link className="underline underline-offset-4" to={universePath("field:"+object.field)}>{object.field}</Link> / MATHEMATICAL ATLAS</p>
          <h1 className="mt-3 text-3xl font-bold md:text-5xl">{object.name}</h1><Link className={link+" mt-3 inline-block text-sm"} to={universePath(objectNodeId(object.id))}>Explore this object in the universe →</Link>
          <div className="my-8 overflow-x-auto text-primary"><KaTeX math={object.latex} className="[&_.katex]:text-3xl md:[&_.katex]:text-5xl"/></div>
          <p className="mx-auto max-w-xl text-muted-foreground">{object.summary}</p>
          <aside className="mx-auto mt-5 max-w-2xl rounded-lg border border-border bg-card px-4 py-3 text-left text-sm"><p className="font-semibold">Statement type: <span className="capitalize text-primary">{object.kind}</span></p>{object.scope&&<p className="mt-1 text-muted-foreground">{object.scope}</p>}</aside>
          <div aria-hidden="true" className="mx-auto mt-6 h-6 w-px bg-border"/>
          <nav aria-label="Explore this mathematical object" className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-6">
            {atlasLenses.map((key,i) => {const item=lenses[key];const Icon=item.icon;return <Link key={key} to={atlasPath(object.id,key)} aria-current={lens===key?"page":undefined}
              className={"flex min-w-0 flex-col items-center rounded-xl border p-3 text-center transition-colors hover:border-primary focus-visible:outline focus-visible:outline-primary "+(i<3?"sm:col-span-2 ":"sm:col-span-3 ")+(lens===key?"border-primary bg-primary/10":"border-border bg-card")}>
              <Icon aria-hidden="true" className="mb-2 h-5 w-5 text-primary"/><strong className="text-sm md:text-base">{item.title}</strong><span className="mt-1 text-xs text-muted-foreground">{item.description}</span>
            </Link>})}
          </nav>
        </section>
        <MaithCompanion objectId={object.id}/>
        <div aria-label={lenses[lens].title}>
          {lens==="anatomy" && <><EquationAnatomy key={object.id} initialId={object.specimenId} locked/><section className={card+" mt-6"}><h2 className="text-xl font-semibold">Connected notation</h2>{!object.references.length && <p className="mt-3 text-muted-foreground">No contextual notation links curated yet.</p>}<div className="mt-4 flex flex-wrap gap-4">{object.references.map(ref=><Link className={link} key={ref.path} to={ref.path}>{ref.label} →</Link>)}</div></section></>}
          {lens==="history" && <section className={card}><h2 className="text-2xl font-bold">Origins and evolution</h2>{!object.history.length && <p className="mt-4 text-muted-foreground">No reviewed chronology yet. {object.author && "Workshop attribution: "+object.author+(object.year?", "+object.year:"")+". Attribution is not a priority claim."}</p>}<ol className="mt-6 space-y-6 border-l border-border pl-5">{object.history.map(event=><li key={event.date}><strong className="text-primary">{event.date}</strong><p className="my-2">{event.text}</p><a className={link} href={event.source}>Historical source →</a> <Link className={link} to={universePath(historyNodeId(event))}>Universe node →</Link></li>)}</ol><Link className={link+" mt-6 inline-block"} to="/math-history">Explore the mathematical time machine →</Link></section>}
          {lens==="people" && <section className={card}><h2 className="text-2xl font-bold">People behind the mathematics</h2>{!object.people.length && <p className="mt-4 text-muted-foreground">No sourced biography connections curated yet.</p>}<div className="mt-5 grid gap-4 sm:grid-cols-2">{object.people.map(person=><article key={person.name} className="rounded-xl border border-border p-4"><h3 className="font-semibold">{person.name}</h3><p className="my-3 text-muted-foreground">{person.role}</p><a className={link} href={person.source}>Biography · MacTutor →</a> <Link className={link} to={universePath(personNodeId(person.source))}>Universe node →</Link></article>)}</div></section>}
          {lens==="experiments" && (object.experiment==="growth-witness"?<GrowthWitnessLab key={object.id}/>: (object.experiment==="physics-lab"||object.experiment==="research-lab")?<AtlasPhysicsLab key={object.id} id={object.id}/>:object.experiment==="foundations"?<FoundationsLab key={object.id} id={object.id}/>:object.experiment==="complex-plane"?<ComplexPlane/>:object.experiment==="heat-spectrum"?<><HeatSpectrumLab/><Link className={link+" mt-5 inline-block"} to={atlasPath("real-line-heat-kernel","experiments")}>Leave the ring: Gaussian diffusion on the real line →</Link></>:object.experiment==="diffusion-bridge"?<><DiffusionBridge/><Link className={link+" mt-5 inline-block"} to={atlasPath("logistic-map","experiments")}>Contrast with deterministic chaos →</Link></>:object.experiment==="chaos-lab"?<><ChaosLab/><Link className={link+" mt-5 inline-block"} to={atlasPath("brownian-marginal","experiments")}>Contrast with stochastic motion →</Link></>:object.experiment==="fourier-series"?<><p className="mb-4 text-sm text-muted-foreground">Related Fourier-series experiment: a periodic square wave, not a continuous Fourier transform. <Link className={link} to={atlasPath("heat","experiments")}>Explore the analytic heat diffusion experiment →</Link></p><FourierLab/></>:<section className={card}>No object-specific experiment curated yet.</section>)}
          {lens==="proof" && <section className={card}><h2 className="text-2xl font-bold">Formal evidence</h2><p className="my-4 text-muted-foreground">Distinguish a formal theorem from a model or illustrative signature. Browser experiments do not certify proofs.</p>{proofsForObject(object.id).length?proofsForObject(object.id).map(p=><FormalReplayPanel key={p.id} id={p.id}/>):proof ? <><p className="text-sm font-medium text-primary">{proof.status==="formalized" && proof.source?"Upstream Mathlib theorem linked — example not replayed here":"Illustrative code — not certified"}</p><div className="mt-4 flex justify-end"><CopyButton value={proof.code} label="Copy Lean code" size="md"/></div><pre className="mt-2 overflow-x-auto rounded-lg bg-background p-4 text-sm"><code>{proof.code}</code></pre>{proof.source&&<a className={link+" mt-4 block"} href={proof.source.url}>{proof.source.label} →</a>}</>:object.lean?<><p className="text-muted-foreground">Workshop statement or proof excerpt — not replayed here.</p><pre className="mt-3 overflow-x-auto rounded-lg bg-background p-4"><code>{object.lean}</code></pre></>:<p>No formal evidence recorded.</p>}{object.sources.map(source=><a key={source.url} className={link+" mt-3 block"} href={source.url}>{source.label} →</a>)}<Link className={link+" mt-5 inline-block"} to="/lab">Explore the proof atlas →</Link></section>}
        </div>
        {lens==="experiments" && <ExpeditionStop key={object.id} objectId={object.id}/>}
        {readingsForObject(object.id).length>0 && <section className={card+" mt-6"}><h2 className="text-xl font-semibold">From the library</h2><p className="my-2 text-sm text-muted-foreground">Historical context and modern references, not proof certificates.</p><div className="space-y-3">{readingsForObject(object.id).map(({entry,relation})=><article key={entry.url} className="rounded-lg border border-border p-3"><a className={link} href={entry.url} target="_blank" rel="noopener noreferrer">{entry.title} · {entry.creator} ↗</a><p className="text-xs text-muted-foreground">{entry.edition} · {entry.provider}</p><p className="mt-2 text-sm">{relation.reason}</p><Link className={link+" text-xs"} to={universePath(readingNodeId(entry.url))}>Reading in the universe →</Link></article>)}</div><Link className={link+" mt-4 inline-block"} to={libraryPathForObject(object.id)}>Browse this reading list →</Link></section>}
        {atlasNeighbors(object.id).length>0 && <section className={card+" mt-6"}><h2 className="text-xl font-semibold">Connected objects</h2><p className="text-sm text-muted-foreground my-2">Shared notation, authored definition links or curated mathematical context — not proof dependencies.</p><div className="grid gap-3 sm:grid-cols-2">{atlasNeighbors(object.id).map(other=><Link key={other.id} to={atlasPath(other.id)} className="rounded-lg border border-border p-3 hover:border-primary"><strong>{other.name}</strong><p className="text-xs text-muted-foreground">{other.field}</p><ul className="mt-2 space-y-1 text-xs">{relationsBetween(object.id,other.id).map((edge,i)=><li key={i}>{edge.kind==="definition-reference"?(edge.from===object.id?"References definition":"Referenced as definition"):edge.kind==="curated-context"?"Curated context":"Shared notation: "+edge.evidence.map(p=>p.split("/").pop()).join(", ")}</li>)}</ul></Link>)}</div></section>}
        <footer className="mt-10 flex flex-wrap gap-5 text-sm"><Link className={link} to="/atlas">All mathematical objects</Link><Link className={link} to="/lab">Notation Lab</Link><Link className={link} to="/timeline">History timeline</Link></footer>
      </>}
    </div>
  </main>;
}
