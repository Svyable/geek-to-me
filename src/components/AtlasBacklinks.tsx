import { Link } from "react-router-dom";
import { atlasForReference, atlasPath } from "@/data/mathAtlas";
export default function AtlasBacklinks({ path }: { path: string }) {
  const matches=atlasForReference(path);
  if(!matches.length) return null;
  return <aside className="mb-6 rounded-xl border border-primary/30 bg-card p-5" aria-label="Connected mathematical objects">
    <h2 className="font-semibold">Connected mathematical objects</h2>
    <p className="my-2 text-sm text-muted-foreground">See this notation in context — anatomy, history, people, experiments and proof.</p>
    {matches.map(item=><Link key={item.id} className="block text-primary underline underline-offset-4" to={atlasPath(item.id)}>{item.name} →</Link>)}
  </aside>;
}
