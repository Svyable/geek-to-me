import { maithPractice } from "@/data/maithLinks";
export default function MaithCompanion({ objectId }: { objectId?: string }){
  const practice=maithPractice(objectId);
  return <aside aria-label="Sister project mAIth" className="my-6 rounded-2xl border border-primary/25 bg-card p-5 md:p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div><p className="text-xs font-mono tracking-widest text-primary">SISTER PROJECT · mAIth</p><h2 className="mt-2 text-xl font-semibold">Explore here. Master it there.</h2><p className="mt-1 text-sm text-muted-foreground">Practice related mathematics with interactive quizzes and structured learning on mAIth.</p></div>
    <a href={practice.href} className="shrink-0 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">{practice.label} →</a>
  </aside>;
}
