import { Link } from "react-router-dom";
import { getNode,neighbors } from "@/lib/atlas";
export default function AtlasBridge({id}:{id:string}){
 const n=getNode(id);if(!n)return null;
 const near=neighbors(id);
 return <section className="my-6 rounded-xl border border-primary/25 bg-card p-5"><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="font-mono text-xs tracking-widest text-primary">NOTATION UNIVERSE</p><h2 className="mt-1 text-lg font-semibold">Explore the relationships</h2><p className="text-sm text-muted-foreground">{n.meanings.length} contextual uses · {n.formulas.length} expression records · {near.length} neighboring entries</p></div><Link className="rounded-lg bg-primary/10 px-4 py-2 text-primary hover:bg-primary/20" to={"/universe?node="+encodeURIComponent(id)}>Open in atlas →</Link></div>{near.length>0&&<div className="mt-4 flex flex-wrap gap-2">{near.slice(0,8).map(({node})=><Link className="rounded-md border border-border px-2 py-1 text-sm hover:border-primary" key={node.id} to={"/universe?node="+encodeURIComponent(node.id)}><span className="font-glyph text-primary">{node.glyph}</span> {node.name}</Link>)}</div>}</section>;
}
