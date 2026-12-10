import { readingNodeId, universePath } from "@/data/mathUniverse";
import { Link, useSearchParams } from "react-router-dom";
import { browseLibrary, readLibraryFilters, readingListOptions, type LibraryFilters } from "@/data/libraryBrowse";
import { graphSnapshot, objectsForReading } from "@/data/atlasGraph";
import { atlasObject, atlasPath } from "@/data/mathAtlas";
import { maithPractice } from "@/data/maithLinks";
import ThemeToggle from "@/components/ThemeToggle";
import { libraryEntries, libraryShelves } from "@/data/mathLibrary";

function downloadGraph() {
  const url=URL.createObjectURL(new Blob([JSON.stringify(graphSnapshot(),null,2)],{type:"application/json"}));
  const link=document.createElement("a");link.href=url;link.download="mathematical-atlas-v1.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

const palette = ["#54382c", "#314b54", "#423b59", "#4d5335", "#603b40", "#343f58"];
export default function MathLibraryPage() {
  const [params, setParams] = useSearchParams();
  const filters = readLibraryFilters(params);
  const { query, shelf, objectId } = filters;
  const object = objectId ? atlasObject(objectId) : undefined;
  const results = browseLibrary(filters);
  const readingLists = readingListOptions();
  const practice = object ? maithPractice(object.id) : undefined;
  function changeFilter(key: keyof LibraryFilters, value: string, replaceHistory = false) {
    const next = new URLSearchParams(params);
    const param = key === "query" ? "q" : key === "objectId" ? "object" : "shelf";
    if (!value || value === "All shelves") next.delete(param);
    else next.set(param, value);
    setParams(next, { replace: replaceHistory });
  }
  return <main className="min-h-screen bg-background text-foreground">
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-14">
      <header className="flex flex-wrap items-center justify-between gap-4"><Link className="text-primary underline" to="/">← Geek to Me</Link><Link className="text-primary underline" to="/atlas">Mathematical Atlas</Link><Link className="text-primary underline" to="/universe?kind=reading">Universe library</Link><ThemeToggle/></header>
      <section className="my-10 space-y-4"><p className="font-mono text-sm tracking-widest text-primary">α → ∞ / THE LIBRARY OF MATHEMATICS</p>
      <h1 className="font-serif text-4xl font-bold md:text-6xl">The Library of Mathematics</h1>
      <p className="max-w-3xl text-lg text-muted-foreground">From the printed Elements and Newton’s handwritten revisions to the living source code of formal mathematics. Browse the shelves and open a work at its original archive or project.</p>
      <p className="text-xs text-muted-foreground">English catalogue · free to browse · no account required. Book jackets are original typographic designs, not images of the archival copies.</p>
      <label className="block max-w-2xl text-sm font-medium">Search the library<input value={query} onChange={e=>changeFilter("query", e.target.value, true)} placeholder="Newton, Lean, primes, geometry…" className="mt-2 block w-full rounded-lg border border-border bg-card px-4 py-3"/></label>
      <label className="block max-w-2xl text-sm font-medium">Browse curated reading lists
        <select value={objectId} onChange={e=>changeFilter("objectId", e.target.value)} className="mt-2 block w-full rounded-lg border border-border bg-card px-4 py-3">
          <option value="">All mathematical objects</option>
          {objectId && !readingLists.some(item=>item.id===objectId) && <option value={objectId}>{object?.name??"Unknown object"} (no curated sources)</option>}
          {readingLists.map(item=><option key={item.id} value={item.id}>{item.name} ({item.count})</option>)}
        </select>
      </label>
      {objectId && <div className="flex flex-wrap items-center gap-3 rounded-lg border border-primary/30 bg-card p-3 text-sm">
        <span>{object ? <>Reading list for <Link className="text-primary underline" to={atlasPath(object.id)}>{object.name}</Link></> : "Unknown Atlas object"}</span>
        {object && <Link className="text-primary underline" to={atlasPath(object.id,"experiments")}>Explore experiment →</Link>}
        {practice && <a className="text-primary underline" href={practice.href}>mAIth · {practice.label} ↗</a>}
        <button className="text-primary underline" onClick={()=>changeFilter("objectId", "")}>Show all objects' readings</button>
      </div>}
      <nav aria-label="Library shelves" className="flex flex-wrap gap-2">{(["All shelves", ...libraryShelves] as const).map(s=><button key={s} aria-pressed={shelf===s} onClick={()=>changeFilter("shelf", s)} className={"rounded-full border px-3 py-2 text-sm focus-visible:outline focus-visible:outline-primary "+(shelf===s?"border-primary bg-primary/10 text-primary":"border-border bg-card")}>{s}</button>)}</nav>
      <div className="flex flex-wrap items-center justify-between gap-3"><p role="status" className="text-sm text-muted-foreground">{results.length} of {libraryEntries.length} resources</p><button className="rounded-lg border border-border px-3 py-2 text-sm text-primary" onClick={downloadGraph}>Export open catalogue + Atlas graph (JSON)</button></div></section>
      {!results.length && <p className="rounded-xl border border-border p-5">No matching works. <button className="text-primary underline" onClick={()=>setParams(new URLSearchParams())}>Clear filters</button></p>}
      {libraryShelves.map(s=>{const items=results.filter(e=>e.shelf===s);return items.length>0&&<section key={s} className="mb-12">
        <h2 className="mb-4 font-serif text-2xl font-semibold">{s}</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 border-b-4 border-border pb-5 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((e,i)=><article key={e.url} className="min-w-0">
            <a href={e.url} target="_blank" rel="noopener noreferrer" aria-label={"Open "+e.title+" at "+e.provider} className="group block rounded-r-lg focus-visible:outline focus-visible:outline-primary">
              <div style={{backgroundColor:palette[i%palette.length]}} className="flex min-h-56 flex-col justify-between rounded-r-lg border border-white/20 border-l-8 border-l-black/30 p-3 text-[#f9edcf] shadow-lg transition-transform motion-safe:group-hover:-translate-y-1 sm:p-4">
                <div><p className="text-[10px] uppercase tracking-wider opacity-90 break-words">{e.creator}</p><h3 className="mt-3 font-serif text-lg font-bold leading-tight break-words">{e.title}</h3></div>
                <span aria-hidden="true" className="my-2 self-center font-serif text-4xl opacity-80">{e.glyph}</span>
                <p className="text-[10px] leading-snug opacity-90">{e.edition}</p>
              </div>
              <p className="mt-3 text-xs font-medium text-primary break-words">{e.provider} ↗</p>
            </a>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{e.description}</p><Link className="mt-2 block text-xs text-primary underline" to={universePath(readingNodeId(e.url))}>Explore connections →</Link>{objectsForReading(e.url).length>0&&<div className="mt-3 space-y-1 border-t border-border pt-2"><p className="text-xs font-semibold">Explore in the Atlas</p>{objectsForReading(e.url).map(({object,relation})=><Link key={object.id} className="block text-xs text-primary underline" to={atlasPath(object.id,relation.kind==="historical-context"?"history":"anatomy")}>{object.name} →</Link>)}</div>}
          </article>)}
        </div>
      </section>})}
      <footer className="border-t border-border pt-5 text-sm text-muted-foreground">This is a link catalogue, not a redistribution of third-party files. Historical dates identify the work or stated edition; translations and scans may differ. Check the custodian’s access and reuse terms. Conjecture statements and preprints are not automatically verified proofs. <a className="text-primary underline" href="https://github.com/Svyable/geek-to-me">Contribute on GitHub.</a></footer>
    </div>
  </main>;
}
