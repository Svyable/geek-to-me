import {Link,useSearchParams} from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import FormalReplayPanel from "@/components/FormalReplayPanel";
import {proofCatalogue,proofSpec} from "@/data/formalReplay";
import {atlasPath} from "@/data/mathAtlas";
const link="text-primary underline underline-offset-4";
const card="rounded-xl border border-border bg-card p-4";
export default function FormalLibraryPage(){
 const [params,setParams]=useSearchParams();
 const id=params.get("proof"),selected=proofSpec(id),query=params.get("q")??"";
 const matches=proofCatalogue.filter(p=>[p.title,p.statement,p.scope,p.theorem,p.objectId].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 function search(value:string){const next=new URLSearchParams(params);if(value)next.set("q",value);else next.delete("q");setParams(next,{replace:true});}
 return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
 <header className="flex flex-wrap items-center justify-between gap-3"><Link className={link} to="/">← Geek to Me</Link><Link className={link} to="/atlas">Atlas</Link><Link className={link} to="/investigations">Investigation Studio</Link><ThemeToggle/></header>
 <section className="space-y-3"><p className="font-mono text-xs tracking-widest text-primary">α → ∞ / FORMAL LIBRARY</p><h1 className="text-4xl font-bold">Mathematics, replayable.</h1><p className="text-muted-foreground">{proofCatalogue.length} registered exact statements. A registered statement is not a certificate: open a record to inspect the matching published CI evidence. Scope and axioms are explicit.</p></section>
 {selected?<section className={card}><Link className={link} to="/formal-library">← All registered proofs</Link><FormalReplayPanel key={selected.id} id={selected.id}/><Link className={link} to={atlasPath(selected.objectId,"proof")}>Open associated Atlas object →</Link></section>:<section className="space-y-3">
 {id&&<p role="status">Unknown proof identifier. Select a registered statement.</p>}
 <label className="block text-sm">Search statements<input className="mt-1 w-full rounded-lg border border-border bg-card p-3" value={query} onChange={e=>search(e.target.value)} placeholder="Euclid, gcd, Cantor…"/></label><p role="status" className="text-sm text-muted-foreground">{matches.length} matching statements</p>
 {matches.map(p=><Link key={p.id} to={"/formal-library?proof="+encodeURIComponent(p.id)} className={card+" block hover:border-primary focus-visible:outline focus-visible:outline-primary"}><p className="font-mono text-xs text-primary">{p.id}</p><h2 className="my-2 text-lg font-semibold">{p.title}</h2><p className="break-words text-sm">{p.statement}</p><p className="mt-2 text-sm text-muted-foreground">{p.scope}</p></Link>)}</section>}
 </div></main>;
}
