import source from "../../formal/CantorDiagonal.lean?raw";
export const proofId="cantor-diagonal-v1" as const;
export const proofSource=source;
export const proofStatement="∀ f : Nat → Nat → Bool, ∃ g : Nat → Bool, ∀ n : Nat, g ≠ f n";
export const proofTheorem="GeekToMe.cantor_diagonal";
export const proofToolchain="leanprover/lean4:v4.19.0";
export type ReplayRecord={schemaVersion:1;proofId:typeof proofId;status:"passed";theorem:string;sourcePath:string;sourceSha256:string;sourceCommit:string;leanVersion:string;toolchain:string;archiveSha256:string;axioms:string[];trace:string;runId:string;repository:string};
const allowed=new Set(["propext","Quot.sound","Classical.choice"]);
export function readPublishedReplay(value:unknown,expectedHash:string):ReplayRecord|undefined{
 if(!value||typeof value!=="object")return;
 const v=value as Partial<ReplayRecord>;
 if(v.schemaVersion!==1||v.proofId!==proofId||v.status!=="passed"||v.theorem!==proofTheorem||v.sourcePath!=="formal/CantorDiagonal.lean"||
 !/^[a-f0-9]{64}$/.test(expectedHash)||v.sourceSha256!==expectedHash||typeof v.sourceCommit!=="string"||!/^[a-f0-9]{40}$/.test(v.sourceCommit)||
 v.toolchain!==proofToolchain||typeof v.leanVersion!=="string"||!v.leanVersion.includes("version 4.19.0,")||
 typeof v.archiveSha256!=="string"||!/^[a-f0-9]{64}$/.test(v.archiveSha256)||
 !Array.isArray(v.axioms)||!v.axioms.every(a=>typeof a==="string"&&allowed.has(a))||
 typeof v.trace!=="string"||v.trace.length>20000||v.trace.includes("sorryAx")||!v.trace.includes(proofTheorem)||
 typeof v.runId!=="string"||!/^\d+$/.test(v.runId)||v.repository!=="Svyable/geek-to-me")return;
 return v as ReplayRecord;
}
export async function sourceHash(){
 const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(proofSource));
 return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,"0")).join("");
}
