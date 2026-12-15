import { useMemo, useState } from "react";
import history from "@/data/mathHistory.json";
import { ExternalLink, Search, History, Users } from "lucide-react";

type Person = { id: string; name: string; birth: number; death: number | null; dates: string; url: string };
type Event = { year: number; text: string; url: string; people?: { name: string; url: string }[] };
const people: Person[] = history.people;
const events: Event[] = history.events;
const format = (year: number) => year < 0 ? Math.abs(year).toLocaleString() + " BCE" : String(year) + " CE";
const PAGE = 40;
const external = "text-primary underline underline-offset-4";
function Source({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noreferrer" className={external}>{children} <ExternalLink className="inline h-3 w-3" aria-hidden /></a>;
}
export default function MathHistory() {
  const [tab, setTab] = useState<"discoveries" | "people" | "periods">("discoveries");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const selected = history.periods.find(p => p.url === period);
  const q = query.trim().toLocaleLowerCase();
  const matches = (text: string) => text.toLocaleLowerCase().includes(q);
  const e = useMemo(() => events.filter(row => (!selected || row.url === selected.url) && matches(row.text + " " + format(row.year))), [q, selected]);
  const p = useMemo(() => people.filter(row => (!selected || row.birth < selected.end && (row.death === null ? row.birth >= selected.start : row.death >= selected.start)) && matches(row.name + " " + row.dates)), [q, selected]);
  const min = selected?.start ?? Math.min(...p.map(row => row.birth), -1700);
  const max = selected?.end ?? Math.max(...p.map(row => row.death ?? row.birth), 2026);
  const position = (year: number) => Math.max(0, Math.min(100, (year-min)/Math.max(1,max-min)*100));
  const count = tab === "people" ? p.length : e.length;
  return <section aria-labelledby="history-heading" className="mx-auto max-w-5xl px-4 py-12">
    <p className="font-mono text-xs uppercase tracking-[.2em] text-primary">History atlas / mathematics across civilizations</p>
    <h2 id="history-heading" className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">Ideas have a history.</h2>
    <p className="mt-3 max-w-2xl text-muted-foreground">Explore mathematical discoveries and the people behind them, with direct links to the University of St Andrews' MacTutor archive.</p>
    <div className="my-6 grid grid-cols-3 gap-2 rounded-xl border border-border bg-card p-4">
      {[[history.periods.length, "Source periods"], [people.length, "Local people"], [events.length,"Local discoveries"]].map(([n,label])=><div key={label} className="min-w-0"><p className="font-mono text-2xl text-primary">{n}</p><p className="text-xs text-muted-foreground">{label}</p></div>)}
    </div>
    {history.coverage !== "archive-index" && <p className="mb-4 text-sm text-muted-foreground">Starter snapshot. All 39 source periods are linked; the complete local index requires a successful archive refresh.</p>}
    <div className="flex flex-wrap gap-2" role="group" aria-label="History views">
      {(["discoveries","people","periods"] as const).map(view=><button key={view} type="button" aria-pressed={tab===view} onClick={()=>{setTab(view);setLimit(PAGE)}} className={"rounded-lg border px-3 py-2 text-sm capitalize "+(tab===view?"border-primary text-primary":"border-border")}>{view === "people" ? <Users className="mr-1 inline h-4 w-4" aria-hidden/> : <History className="mr-1 inline h-4 w-4" aria-hidden/>}{view}</button>)}
    </div>
    {tab !== "periods" && <div className="my-5 flex flex-wrap items-end gap-3">
      <label className="min-w-0 flex-1 text-xs text-muted-foreground">Search {tab}<span className="mt-1 flex items-center gap-2 rounded-lg border border-border bg-card p-2"><Search className="h-4 w-4 shrink-0" aria-hidden/><input className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none" value={query} onChange={ev=>{setQuery(ev.target.value);setLimit(PAGE)}} placeholder="Name, year, idea…" /></span></label>
      <label className="text-xs text-muted-foreground">Historical period<select className="mt-1 block max-w-full rounded-lg border border-border bg-card p-2 text-sm text-foreground" value={period} onChange={ev=>{setPeriod(ev.target.value);setLimit(PAGE)}}><option value="all">All periods</option>{history.periods.map(x=><option key={x.url} value={x.url}>{format(x.start)} – {format(x.end)}</option>)}</select></label>
    </div>}
    {tab === "periods" ? <div className="mt-5 grid gap-2 sm:grid-cols-2 md:grid-cols-3">{history.periods.map(x=><a key={x.url} href={x.url} target="_blank" rel="noreferrer" className="rounded-lg border border-border bg-card p-3 text-sm hover:border-primary">{format(x.start)} – {format(x.end)} <ExternalLink className="inline h-3 w-3" aria-hidden/></a>)}</div> :
      <><p className="mb-3 text-xs text-muted-foreground" aria-live="polite">{count.toLocaleString()} matching records</p>
      {tab === "people" && <div className="mb-3 flex justify-between text-xs text-muted-foreground"><span>{format(min)}</span><span>Overlapping lifetimes</span><span>{format(max)}</span></div>}
      <div className="space-y-2">{tab==="discoveries" ? e.slice(0,limit).map((row,i)=><article key={row.url+row.year+i} className="grid gap-2 rounded-lg border border-border bg-card p-4 sm:grid-cols-[120px_1fr]"><span className="font-mono text-sm text-primary">{format(row.year)}</span><div><p className="text-sm leading-relaxed">{row.text}</p><div className="mt-2 flex flex-wrap gap-3 text-xs"><Source href={row.url}>MacTutor chronology</Source>{row.people?.map(person=><Source key={person.url+person.name} href={person.url}>{person.name}</Source>)}</div></div></article>) :
      p.slice(0,limit).map(row=><article key={row.id} className="rounded-lg border border-border bg-card p-3"><div className="flex flex-wrap justify-between gap-2 text-sm"><Source href={row.url}>{row.name}</Source><span className="text-muted-foreground">{row.dates}</span></div><div className="relative mt-3 h-2 rounded-full bg-secondary" aria-hidden><div className="absolute h-2 min-w-[3px] rounded-full bg-primary/70" style={{left:position(row.birth)+"%",width:Math.max(0,position(row.death??row.birth)-position(row.birth))+"%"}}/></div></article>)}</div>
      {!count && <p className="rounded-lg border border-border p-4 text-sm">No local matches. <Source href={tab==="people"?history.source.biographies:history.source.chronology}>Search the original archive</Source>.</p>}
      {count > limit && <button type="button" className="mt-4 rounded-lg border border-primary px-4 py-2 text-sm text-primary" onClick={()=>setLimit(n=>n+PAGE)}>Show {Math.min(PAGE,count-limit)} more</button>}</>}
    <footer className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Source: {history.source.name}. Chronology data adapted under <Source href={history.source.license}>CC BY-SA 4.0</Source>; <Source href={history.source.rights}>rights and exceptions</Source>. Dates may be approximate; blank death dates are not assumed to be living. No portraits reproduced. Full indexes: <Source href={history.source.chronology}>chronology</Source> · <Source href={history.source.biographies}>biographies</Source> · <Source href="https://mathshistory.st-andrews.ac.uk/OtherIndexes/histtopics/">history topics</Source>.</footer>
  </section>;
}
