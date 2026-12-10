import { useRef,useState } from "react";
import { canonicalGraph } from "@/data/mathUniverse";
import { buildDossier,replayDossier,DOSSIER_LIMIT,type InvestigationQuery } from "@/data/investigationDossier";
export default function InvestigationArchive({query}:{query:InvestigationQuery|null}){
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  const fileRef=useRef<HTMLInputElement>(null);
  async function save(){
    if(!query)return;
    setBusy(true);setMessage("");
    try{
      const dossier=await buildDossier(canonicalGraph,query);
      const url=URL.createObjectURL(new Blob([JSON.stringify(dossier,null,2)],{type:"application/json"}));
      const a=document.createElement("a");a.href=url;a.download="mathematical-investigation-dossier.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
      setMessage("Investigation exported with its graph fingerprint and recorded evidence.");
    }catch{setMessage("Unable to export this investigation. SHA-256 requires a supported secure browser context.");}finally{setBusy(false);}
  }
  async function verify(file:File|undefined){
    if(!file)return;
    if(file.size>DOSSIER_LIMIT){setMessage("File exceeds the 2 MB investigation size limit.");return;}
    setBusy(true);setMessage("");
    try{
      const result=await replayDossier(canonicalGraph,await file.text());
      setMessage(result.status==="verified"?"Verified against this graph snapshot: "+result.dossier.result.status+" · "+result.dossier.result.hops.length+" recorded hops. This verifies navigation, not a mathematical proof.":result.message);
    }catch{setMessage("Unable to replay this record in the current browser.");}finally{setBusy(false);if(fileRef.current)fileRef.current.value="";}
  }
  return <section className="space-y-3 rounded-xl border border-primary/25 bg-primary/5 p-4" aria-label="Portable investigation">
    <h3 className="font-semibold">Preserve your investigation</h3><p className="text-sm text-muted-foreground">Graph-path dossiers are separate from editable notebooks. They contain a SHA-256 fingerprint, exact constraints, assertion IDs and evidence. Replay locally against the same graph revision; files never leave your browser.</p>
    <div className="flex flex-wrap items-center gap-3">{query&&<button type="button" disabled={busy} onClick={save} className="min-h-11 rounded-lg border border-primary/40 px-3 py-2 text-sm font-semibold text-primary disabled:opacity-40">Export investigation dossier</button>}<button type="button" disabled={busy} onClick={()=>fileRef.current?.click()} className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm">Replay saved investigation</button><input ref={fileRef} type="file" accept=".json,application/json" className="sr-only" aria-label="Choose an investigation JSON file" onChange={e=>void verify(e.target.files?.[0])}/></div>
    {message&&<p role="status" className="text-sm">{message}</p>}
  </section>;
}
