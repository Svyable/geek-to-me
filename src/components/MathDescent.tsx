import { Link } from "react-router-dom";
import KaTeX from "@/components/KaTeX";
import EquationAnatomy from "@/components/EquationAnatomy";

const levels = [
  { name:"Numbers & patterns", question:"What happens when we count, combine and repeat?", latex:"1+2+3+\\cdots+n=\\frac{n(n+1)}2", topics:"Arithmetic · fractions · patterns", to:"/symbols" },
  { name:"Geometry & algebra", question:"How can a shape become an equation?", latex:"a^2+b^2=c^2", topics:"Shapes · variables · equations", to:"/latin" },
  { name:"Functions & trigonometry", question:"How do we describe something that changes?", latex:"\\sin^2\\theta+\\cos^2\\theta=1", topics:"Functions · graphs · angles", to:"/letter/theta" },
  { name:"Calculus & linear algebra", question:"How do tiny changes and whole systems fit together?", latex:"\\int_a^b f'(x)\\,dx=f(b)-f(a)", topics:"Rates · accumulation · vectors", to:"/lab" },
  { name:"Number theory & analysis", question:"What structure hides inside numbers and infinite processes?", latex:"\\pi(x)\\sim\\frac{x}{\\log x}", topics:"Primes · limits · complex functions", to:"/lab" },
  { name:"Topology & abstract algebra", question:"What survives when we stretch a space or change its representation?", latex:"\\chi=V-E+F", topics:"Spaces · invariants · symmetry", to:"/symbols" },
  { name:"Set theory & foundations", question:"Can infinity come in different sizes?", latex:"\\aleph_0<2^{\\aleph_0}", topics:"Logic · cardinality · formal proof", to:"/lab" },
];
export default function MathDescent() {
  return <section id="math-descent" aria-labelledby="descent-heading" className="mx-auto max-w-7xl scroll-mt-4 px-4 py-12 md:py-20">
    <header className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[.2em] text-primary">The mathematical iceberg / 01—08</p>
      <h2 id="descent-heading" className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">How deep does mathematics go?</h2>
      <p className="mt-4 text-muted-foreground">Start with what you know. Follow the questions into deeper mathematics. These are invitations, not prerequisites or age gates.</p>
      <button type="button" className="mt-4 rounded-md border border-primary/40 px-4 py-2 text-sm text-primary" onClick={()=>document.getElementById("research-frontier")?.scrollIntoView({block:"start"})}>Jump to the research frontier ↓</button>
    </header>
    <div className="relative mt-10 border-l border-primary/30 pl-4 md:pl-8">
      {levels.map((level,i)=><article key={level.name} className="relative mb-5 grid items-center gap-4 rounded-xl border border-border bg-card p-5 md:grid-cols-[1fr_1fr] md:p-8">
        <span className="absolute -left-[21px] top-8 h-2.5 w-2.5 rounded-full bg-primary md:-left-[37px]" aria-hidden />
        <div><p className="font-mono text-xs text-primary">DEPTH {String(i+1).padStart(2,"0")}</p><h3 className="mt-2 text-xl font-semibold">{level.name}</h3><p className="mt-2 text-sm">{level.question}</p><p className="mt-2 text-xs text-muted-foreground">{level.topics}</p><Link to={level.to} className="mt-4 inline-block text-sm text-primary underline underline-offset-4">Explore related notation →</Link></div>
        <div className="overflow-x-auto rounded-lg bg-background p-5 text-center text-xl md:text-2xl"><KaTeX latex={level.latex} /></div>
      </article>)}
      <article id="research-frontier" className="scroll-mt-6 pt-5">
        <p className="mb-3 font-mono text-xs uppercase tracking-[.15em] text-primary">Depth 08 / The research frontier</p>
        <p className="mb-4 text-sm text-muted-foreground">Take a real research theorem apart, from the original intuition to its formal statement.</p>
        <EquationAnatomy featured />
      </article>
    </div>
  </section>;
}
