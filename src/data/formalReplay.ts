import source from "../../formal/CantorDiagonal.lean?raw";
import step from "../../formal/EuclidStep.lean?raw";
import gcd from "../../formal/EuclidGcd.lean?raw";
import correct from "../../formal/EuclidCorrect.lean?raw";
import squareClock from "../../formal/SquareClock.lean?raw";
import generalSquare from "../../formal/GeneralSquarePeriods.lean?raw";
import specs from "../../formal/catalogue.json";
export type ProofId="cantor-diagonal-v1"|"euclid-step-v1"|"euclid-gcd-v1"|"euclid-correct-v1"|"square-mod-twelve-v1"|"square-mod-twelve-iff-v1"|"square-mod-twelve-period-v1"|"square-congruence-v1"|"consecutive-square-odd-gap-v1"|"square-mod-twelve-factor-through-six-v1"|"square-mod-twelve-fibers-v1"|"square-mod-twelve-period-iff-v1"|"square-mod-twelve-minimal-positive-period-v1"|"one-add-mod-cancel-v1"|"square-shift-period-criterion-v1";
const sources:Record<ProofId,string>={"cantor-diagonal-v1":source,"euclid-step-v1":step,"euclid-gcd-v1":gcd,"euclid-correct-v1":correct,"square-mod-twelve-v1":squareClock,"square-mod-twelve-iff-v1":squareClock,"square-mod-twelve-period-v1":squareClock,"square-congruence-v1":squareClock,"consecutive-square-odd-gap-v1":squareClock,"square-mod-twelve-factor-through-six-v1":squareClock,"square-mod-twelve-fibers-v1":squareClock,"square-mod-twelve-period-iff-v1":squareClock,"square-mod-twelve-minimal-positive-period-v1":squareClock,"one-add-mod-cancel-v1":generalSquare,"square-shift-period-criterion-v1":generalSquare};
export const proofCatalogue=specs.map(s=>({...s,id:s.id as ProofId,source:sources[s.id as ProofId]}));
export function proofSpec(id:unknown){return proofCatalogue.find(s=>s.id===id);}
export function isProofId(id:unknown):id is ProofId{return !!proofSpec(id);}
export function proofsForObject(id:string){return proofCatalogue.filter(s=>s.objectId===id);}
export const proofId="cantor-diagonal-v1" as const;
export const proofSource=source;
export const proofStatement="∀ f : Nat → Nat → Bool, ∃ g : Nat → Bool, ∀ n : Nat, g ≠ f n";
export const proofTheorem="GeekToMe.cantor_diagonal";
export const proofToolchain="leanprover/lean4:v4.19.0";
export type ReplayRecord={schemaVersion:1;proofId:ProofId;status:"passed";theorem:string;statement:string;sourcePath:string;sourceSha256:string;sourceCommit:string;leanVersion:string;toolchain:string;archiveSha256:string;axioms:string[];trace:string;runId:string;repository:string};
const allowed=new Set(["propext","Quot.sound","Classical.choice"]);
export function readPublishedReplay(value:unknown,expectedHash:string,id:ProofId=proofId):ReplayRecord|undefined{
 if(!value||typeof value!=="object")return;
 const v=value as Partial<ReplayRecord>;
 const spec=proofSpec(id);if(!spec)return;
 if(v.schemaVersion!==1||v.proofId!==id||v.status!=="passed"||v.theorem!==spec.theorem||v.statement!==spec.statement||v.sourcePath!==spec.sourcePath||
 !/^[a-f0-9]{64}$/.test(expectedHash)||v.sourceSha256!==expectedHash||typeof v.sourceCommit!=="string"||!/^[a-f0-9]{40}$/.test(v.sourceCommit)||
 v.toolchain!==proofToolchain||typeof v.leanVersion!=="string"||!v.leanVersion.includes("version 4.19.0,")||
 typeof v.archiveSha256!=="string"||!/^[a-f0-9]{64}$/.test(v.archiveSha256)||
 !Array.isArray(v.axioms)||!v.axioms.every(a=>typeof a==="string"&&allowed.has(a))||
 typeof v.trace!=="string"||v.trace.length>20000||v.trace.includes("sorryAx")||!v.trace.includes(spec.theorem)||
 typeof v.runId!=="string"||!/^\d+$/.test(v.runId)||v.repository!=="Svyable/geek-to-me")return;
 return v as ReplayRecord;
}
export async function sourceHash(id:ProofId=proofId){
 const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(proofSpec(id)!.source));
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,"0")).join("");
}

export function selectPublishedReplay(value:unknown,id:ProofId,hash:string):ReplayRecord|undefined{
 if(!value||typeof value!=="object")return;
 const bundle=value as {schemaVersion?:number;records?:unknown[]};
 if(bundle.schemaVersion!==1||!Array.isArray(bundle.records)||bundle.records.length!==proofCatalogue.length)return;
 const matches=bundle.records.filter(r=>r&&typeof r==="object"&&(r as {proofId?:unknown}).proofId===id);
 return matches.length===1?readPublishedReplay(matches[0],hash,id):undefined;
}
