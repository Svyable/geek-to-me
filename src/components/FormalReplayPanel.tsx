import {useEffect,useState} from "react";
import {proofSource,proofStatement,proofToolchain,readPublishedReplay,sourceHash,type ReplayRecord} from "@/data/formalReplay";
export default function FormalReplayPanel(){
 const [record,setRecord]=useState<ReplayRecord>();
 const [status,setStatus]=useState("Checking for a published replay record…");
 useEffect(()=>{
  const controller=new AbortController();
  Promise.all([sourceHash(),fetch(import.meta.env.BASE_URL+"data/proof-replay-v1.json",{signal:controller.signal,cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Replay unavailable");return r.json();})])
    .then(([hash,json])=>{if(controller.signal.aborted)return;const v=readPublishedReplay(json,hash);setRecord(v);setStatus(v?"Published CI replay · source hash matches":"No matching published replay record.");})
    .catch(()=>{if(!controller.signal.aborted)setStatus("No matching published replay record. The code is available but not verified in this view.");});
  return ()=>controller.abort();
 },[]);
 return <section className="my-4 space-y-3 rounded-xl border border-border p-4">
  <p className="font-mono text-xs tracking-wide text-primary">FORMAL REPLAY / CANTOR DIAGONAL</p>
  <h3 className="font-semibold">Every list of binary sequences misses a sequence</h3>
  <pre className="overflow-x-auto rounded bg-background p-3 text-sm">{proofStatement}</pre>
  <p role="status" className="text-sm font-medium">{status}</p>
  <p className="text-xs text-muted-foreground">Pinned toolchain: {proofToolchain}. This exact theorem only, not the rest of the notebook. The browser checks the source hash of a same-origin CI record; it does not run Lean or verify a signed attestation.</p>
  {record&&<div className="space-y-2 text-sm"><p>Axioms reported by Lean: {record.axioms.length?record.axioms.join(", "):"none"}</p><p className="break-all text-xs">Source SHA-256: {record.sourceSha256}</p><p className="break-all text-xs">Compiler archive SHA-256: {record.archiveSha256}</p><a className="text-primary underline" href={"https://github.com/Svyable/geek-to-me/actions/runs/"+record.runId}>CI replay log ↗</a>{" · "}<a className="text-primary underline" href={"https://github.com/Svyable/geek-to-me/blob/"+record.sourceCommit+"/formal/CantorDiagonal.lean"}>Exact source revision ↗</a>{" · "}<a className="text-primary underline" href={import.meta.env.BASE_URL+"data/proof-replay-v1.json"}>Replay JSON ↗</a><details><summary>Lean trace</summary><pre className="overflow-auto whitespace-pre-wrap rounded bg-background p-3 text-xs">{record.trace}</pre></details></div>}
  <details><summary className="cursor-pointer">Lean source</summary><pre className="overflow-auto rounded bg-background p-3 text-xs">{proofSource}</pre></details>
 </section>;
}
