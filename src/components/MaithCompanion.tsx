import { maithPractice,maithConceptsForObject,MAITH_CONCEPT_SOURCE } from "@/data/maithLinks";
export default function MaithCompanion({ objectId }: { objectId?: string }){
  const practice=maithPractice(objectId);
  const concepts=maithConceptsForObject(objectId);
  return <aside aria-label="Sister project mAIth" className="my-6 rounded-2xl border border-primary/25 bg-card p-5 md:p-6 space-y-4">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-mono tracking-widest text-primary">SISTER PROJECT · mAIth</p><h2 className="mt-2 text-xl font-semibold">Explore here. Master it there.</h2><p className="mt-1 text-sm text-muted-foreground">Practice related mathematics with interactive quizzes and structured learning on mAIth.</p></div>
    <a href={practice.href} className="shrink-0 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">{practice.label} →</a></div>
    {concepts.length>0&&<section aria-label="Related mAIth learning concepts" className="border-t border-border pt-4"><h3 className="text-sm font-semibold">Learn the concepts behind this mathematics</h3><p className="mt-1 text-xs text-muted-foreground">Related concepts in mAIth’s topic-level mastery maps, not mathematical equivalences or proof dependencies.</p><div className="mt-3 grid gap-2 sm:grid-cols-2">{concepts.map(c=><article key={c.id} className="rounded-lg border border-border p-3"><a className="font-semibold text-sm text-primary underline underline-offset-4" href={c.href}>{c.label} ↗</a><p className="mt-1 text-xs text-muted-foreground">{c.scope}</p><p className="mt-2 font-mono text-xs text-muted-foreground">{c.kind}</p></article>)}</div><a href={MAITH_CONCEPT_SOURCE} className="mt-3 inline-block text-xs text-primary underline">Pinned mapping source ↗</a></section>}
  </aside>;
}
