import { useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import katex from "katex";
import { Box, ScanLine, MoveDiagonal, ChevronRight } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { anatomyEquations, anatomyLatex, featuredEquationId, type AnatomyPart } from "@/data/equationAnatomy";
import "katex/dist/katex.min.css";
import "./EquationAnatomy.css";

function MathText({ latex }: { latex: string }) {
  const html = useMemo(() => katex.renderToString(latex, { throwOnError: false }), [latex]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
type Leader = { id: string; x: number; y: number; endX: number; endY: number; bend: number };

export default function EquationAnatomy({ initialId = featuredEquationId, featured = false }: { initialId?: string; featured?: boolean } = {}) {
  const [index, setIndex] = useState(() => Math.max(0, anatomyEquations.findIndex(e => e.id === initialId)));
  const [trail, setTrail] = useState<number[]>([]);
  const [level, setLevel] = useState<"intuition" | "math" | "lean">("intuition");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const formula = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const uid = useId();
  const equation = anatomyEquations[index];
  const latex = anatomyLatex(equation);
  // Only the fixed, authored expression trees reach this trusted rendering path.
  const html = useMemo(() => katex.renderToString(anatomyLatex(equation, true), {
    displayMode: true, throwOnError: false, strict: "ignore",
    trust: context => context.command === "\\htmlClass",
  }), [equation]);
  const selected = equation.parts.find(part => part.id === active);
  const definition = anatomyEquations.find(e => e.id === selected?.ref);
  const topCount = Math.ceil(equation.parts.length / 2);

  useLayoutEffect(() => {
    const stage = root.current;
    const math = formula.current;
    if (!stage || !math || !expanded) return;
    let frame = 0;
    let disposed = false;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (disposed) return;
        const bounds = stage.getBoundingClientRect();
        const viewport = math.getBoundingClientRect();
        if (bounds.width < 740) { setLeaders([]); return; }
        setLeaders(equation.parts.flatMap((part, i) => {
          const card = stage.querySelector('[data-part="' + part.id + '"]');
          const target = math.querySelector(".katex-html .anatomy-" + part.id);
          if (!card || !target) return [];
          const c = card.getBoundingClientRect(), a = target.getBoundingClientRect();
          const upper = i < topCount;
          const x = c.left + c.width / 2 - bounds.left;
          const y = (upper ? c.bottom : c.top) - bounds.top;
          const endX = a.left + a.width / 2 - bounds.left;
          const endY = (upper ? a.top : a.bottom) - bounds.top;
          if (a.left < viewport.left || a.right > viewport.right) return [];
          return [{ id: part.id, x, y, endX, endY, bend: y + (endY - y) * 0.42 }];
        }));
      });
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    observer?.observe(stage);
    observer?.observe(math);
    math.addEventListener("scroll", measure);
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(() => { if (!disposed) measure(); });
    measure();
    return () => { disposed = true; cancelAnimationFrame(frame); observer?.disconnect(); math.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, [equation, expanded, topCount]);

  useLayoutEffect(() => {
    formula.current?.querySelectorAll(".anatomy-anchor").forEach(el => {
      el.classList.toggle("anatomy-active", active !== null && el.classList.contains("anatomy-" + active));
    });
  }, [html, active]);

  const openDefinition = (id: string) => {
    const next = anatomyEquations.findIndex(e => e.id === id);
    if (next < 0 || next === index || trail.includes(next)) return;
    setTrail(t => [...t, index]); setIndex(next); setActive(null); setLeaders([]); setExpanded(true);
  };
  const goBack = () => {
    if (!trail.length) return;
    setIndex(trail[trail.length - 1]); setTrail(t => t.slice(0, -1)); setActive(null); setLeaders([]);
  };
  const select = (id: string) => { setExpanded(true); setActive(id); };
  const collapse = () => { setExpanded(false); setActive(null); toggle.current?.focus(); };
  const renderCard = (part: AnatomyPart, i: number) => (
    <button type="button" key={part.id} data-part={part.id} disabled={!expanded}
      aria-pressed={active === part.id} aria-label={"Inspect " + part.title}
      aria-controls={uid + "-detail"} onClick={() => select(part.id)} className="anatomy-card">
      <span className="anatomy-number">{String(i + 1).padStart(2, "0")} <ChevronRight size={12} aria-hidden /></span>
      <span className="anatomy-card-math"><MathText latex={part.latex} /></span>
      <strong>{part.title}</strong>
      <span className="anatomy-summary">{part.summary}</span>
    </button>
  );

  return <section className="anatomy-shell" aria-labelledby={uid + "-title"}>
    <div className="anatomy-header">
      <div><p className="anatomy-kicker"><ScanLine size={15} aria-hidden /> EQUATION ANATOMY / {equation.field}</p>
        <h2 id={uid + "-title"}>{equation.title}</h2>
        <p className="anatomy-intro">{featured && equation.author ? "Featured research / " + equation.author : "Take mathematics apart. See how every piece fits."}</p></div>
      <label className="anatomy-picker">Specimen
        <select value={index} onChange={e => { setIndex(Number(e.target.value)); setTrail([]); setActive(null); setLeaders([]); }}>
          {anatomyEquations.map((item, i) => <option key={item.id} value={i}>{item.title}</option>)}
        </select>
      </label>
    </div>
    {trail.length > 0 && <nav className="anatomy-breadcrumb" aria-label="Definition path"><button type="button" onClick={goBack}>← Back to {anatomyEquations[trail[trail.length - 1]].title}</button><span> / {equation.title}</span></nav>}
    <div className="anatomy-toolbar">
      <span className="anatomy-status"><span aria-hidden /> {expanded ? "EXPLODED" : "ASSEMBLED"} · {equation.parts.length} components</span>
      <div className="anatomy-actions"><CopyButton value={latex} label="LaTeX" size="md" />
        <button ref={toggle} type="button" className="anatomy-toggle" aria-expanded={expanded} aria-controls={uid + "-stage"} onClick={() => expanded ? collapse() : setExpanded(true)}>
          {expanded ? <Box size={16} aria-hidden /> : <MoveDiagonal size={16} aria-hidden />} {expanded ? "Reassemble" : "Explode equation"}
        </button></div>
    </div>
    <div className={"anatomy-stage" + (expanded ? " is-expanded" : "")} id={uid + "-stage"} ref={root}>
      <svg className="anatomy-leaders" aria-hidden="true">
        {expanded && leaders.map(l => <g key={l.id} className={active === l.id ? "is-active" : ""}>
          <path d={"M"+l.x+" "+l.y+" V"+l.bend+" H"+l.endX+" V"+l.endY} />
          <circle cx={l.endX} cy={l.endY} r={active === l.id ? 3 : 2} />
        </g>)}
      </svg>
      <div className="anatomy-rail anatomy-rail-top" aria-hidden={!expanded}><div><div className="anatomy-grid">{equation.parts.slice(0, topCount).map(renderCard)}</div></div></div>
      <div className="anatomy-mathframe">
        <div className="anatomy-frame-label"><span>FIG. {String(index + 1).padStart(2,"0")} / MASTER EXPRESSION</span><span>{expanded ? "SELECT A COMPONENT" : "SELECT EXPLODE TO INSPECT"}</span></div>
        <div className="anatomy-equation" ref={formula} tabIndex={0} aria-label="Master expression, scroll horizontally if needed"
          onClick={e => {
            if (!(e.target instanceof Element)) return;
            const node = e.target.closest(".anatomy-anchor");
            const part = equation.parts.find(p => node?.classList.contains("anatomy-" + p.id));
            if (part) select(part.id);
          }} dangerouslySetInnerHTML={{ __html: html }} />
        <div className="anatomy-frame-label anatomy-frame-bottom"><span>LaTeX / live typesetting</span><span>α → ∞</span></div>
      </div>
      <div className="anatomy-rail anatomy-rail-bottom" aria-hidden={!expanded}><div><div className="anatomy-grid">{equation.parts.slice(topCount).map((part, i) => renderCard(part, topCount + i))}</div></div></div>
    </div>
    <div id={uid + "-detail"} className="anatomy-detail" aria-live="polite">
      {expanded && selected ? <>
        <div className="anatomy-detail-symbol"><MathText latex={selected.latex}/></div>
        <div className="anatomy-detail-copy"><p className="anatomy-kicker">COMPONENT {String(equation.parts.indexOf(selected)+1).padStart(2,"0")}</p>
          <h3>{selected.title}</h3><p>{selected.explanation}</p>
          {selected.definition && <div className="anatomy-definition"><MathText latex={selected.definition}/></div>}
          {definition && <><div className="anatomy-definition"><MathText latex={anatomyLatex(definition)}/></div><button type="button" className="anatomy-toggle mt-3" onClick={() => openDefinition(definition.id)}>Explode definition <ChevronRight size={14} aria-hidden /></button></>}
          <div className="anatomy-source"><code>{selected.latex}</code><CopyButton value={selected.latex} label="Copy component" />{selected.link && <Link to={selected.link}>Symbol reference →</Link>}</div>
        </div>
      </> : <div><p className="anatomy-kicker">READING THE EXPRESSION</p><p>{equation.reading}</p>{expanded && <p className="anatomy-hint">Select any numbered component to inspect its definition and LaTeX.</p>}</div>}
    </div>
    {equation.intuition && <section className="mt-5 border-t border-border pt-4" aria-label="Learning perspectives">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Explanation level">
        {(["intuition", "math", "lean"] as const).map(mode => <button key={mode} type="button" className={"rounded-md border px-3 py-2 text-xs " + (level === mode ? "border-primary text-primary" : "border-border text-muted-foreground")} aria-pressed={level === mode} onClick={() => setLevel(mode)}>{{intuition:"Intuition", math:"Mathematics", lean:"Lean"}[mode]}</button>)}
      </div>
      <div className="mt-3 text-sm leading-relaxed" aria-live="polite">
        {level === "intuition" ? <p>{equation.intuition}</p> : level === "math" ? <p>{equation.reading} Expand both cardinal definitions to inspect the quantifiers and eventual domination.</p> : <><p className="text-muted-foreground">Reference to the theorem in the linked Lean project; the browser does not execute Lean.</p><pre className="my-3 overflow-x-auto rounded-md bg-background p-3"><code>{equation.lean}</code></pre><CopyButton value={equation.lean ?? ""} label="Lean" size="md" /></>}
      </div>
    </section>}
    <p className="anatomy-note">{equation.note}</p>
    {equation.sources && <div className="anatomy-source">{equation.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}</div>}
  </section>;
}
