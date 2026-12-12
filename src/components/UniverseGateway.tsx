import {Link} from "react-router-dom";
import {Network,History,ScanLine,FlaskConical,BookOpen,Infinity as InfinityIcon,ArrowUpRight} from "lucide-react";
import {atlasObjects} from "@/data/mathAtlas";
import {chronology} from "@/data/atlasChronology";
import {universeNodes,universeEdges} from "@/data/mathUniverse";
import {libraryEntries} from "@/data/mathLibrary";
const portals=[
 {name:"Inspect machine-checked mathematics",glyph:"∀",icon:ScanLine,route:"/formal-library",description:"Browse exact Lean statements, axiom audits and reproducible replay records."},
 {name:"Start an investigation",glyph:"⊢",icon:ScanLine,route:"/investigations",description:"Keep graph-linked notes, test bounded models and record unresolved obligations."},
 {name:"Navigate the universe",glyph:"∞",icon:Network,route:"/universe",description:"Follow sourced relationships between objects, people, notation and ideas."},
 {name:"Travel through time",glyph:"300 BCE →",icon:History,route:"/math-history",description:"Move through historical landmarks and open equations directly in exploded view."},
 {name:"Take mathematics apart",glyph:"∑",icon:ScanLine,route:"/atlas",description:"Inspect every component, its meaning, and the definitions beneath it."},
 {name:"Make equations move",glyph:"∂ₜu",icon:FlaskConical,route:"/atlas/logistic-map?lens=experiments",description:"Start in deterministic chaos, then explore linked interactive models."},
 {name:"Read the original ideas",glyph:"∫",icon:BookOpen,route:"/library",description:"Explore curated books, historical sources and modern mathematical references."},
 {name:"Reach the research frontier",glyph:"𝔡",icon:InfinityIcon,route:"/frontier",description:"Explore the seven Millennium problems, dated evidence and linked mathematical investigations."},
];
export default function UniverseGateway(){
 const counts=[["Mathematical objects",atlasObjects.length],["Interactive object routes",atlasObjects.filter(o=>o.experiment).length],["Historical milestones",chronology.length],["Graph nodes",universeNodes.length],["Graph edges",universeEdges.length],["Library resources",libraryEntries.length]] as const;
 return <section className="mx-auto max-w-6xl px-4 py-12 md:py-16" aria-labelledby="universe-gateway-title">
  <div className="rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/5 via-card to-background p-5 md:p-10">
   <p className="font-mono text-xs tracking-[.25em] text-primary">α → ∞ / THE MATHEMATICAL UNIVERSE</p>
   <h2 id="universe-gateway-title" className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">Every equation is a portal.</h2>
   <p className="mt-3 max-w-2xl text-muted-foreground">One connected atlas, from ancient arithmetic to the limits of mathematical knowledge. Choose an entrance. No account required.</p>
   <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">{counts.map(([label,count])=><div key={label} className="rounded-lg border border-border p-3"><p className="text-2xl font-mono text-primary">{count.toLocaleString()}</p><p className="text-xs text-muted-foreground">{label}</p></div>)}</div>
   <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{portals.map(({name,glyph,icon:Icon,route,description})=><Link key={name} to={route} className="group rounded-xl border border-border bg-background/70 p-4 hover:border-primary focus-visible:outline focus-visible:outline-primary transition-colors"><div className="flex items-center justify-between"><Icon className="h-5 w-5 text-primary" aria-hidden/><ArrowUpRight className="h-4 w-4 text-muted-foreground" aria-hidden/></div><p aria-hidden className="mt-4 font-mono text-2xl text-primary">{glyph}</p><h3 className="mt-3 font-semibold">{name}</h3><p className="mt-2 text-sm text-muted-foreground">{description}</p></Link>)}</div>
   <p className="mt-5 text-xs text-muted-foreground">Catalogue links are not proof dependencies. Numerical illustrations, sourced history and machine-verifiable references are distinguished throughout.</p>
  </div>
 </section>;
}
