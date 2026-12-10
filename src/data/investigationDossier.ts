import { createGraph, relationshipKinds, type RelationshipKind, type EvidenceStatus } from "./knowledgeGraph";

export type InvestigationQuery = {
  from: string; to: string; kinds: readonly RelationshipKind[] | null;
  statuses: readonly EvidenceStatus[] | null; direction: "either"|"outgoing"|"incoming"; limit: number;
};
type Graph=ReturnType<typeof createGraph>;
type Digest=(text:string)=>Promise<string>;
const statuses: readonly EvidenceStatus[]=["editorial","sourced","illustrative","upstream-reference","conditional","certified"];
export const DOSSIER_LIMIT=2_000_000;
const validString=(x:unknown):x is string=>typeof x==="string"&&x.length>0&&x.length<=10000;
const record=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==="object"&&!Array.isArray(x);
// Object key order is normalized, while graph array order is preserved because it determines BFS tie-breaking.
export function canonicalJson(value:unknown):string {
  if(Array.isArray(value))return "["+value.map(canonicalJson).join(",")+"]";
  if(record(value))return "{"+Object.keys(value).filter(k=>value[k]!==undefined).sort().map(k=>JSON.stringify(k)+":"+canonicalJson(value[k])).join(",")+"}";
  return JSON.stringify(value)??"null";
}
export async function sha256(text:string):Promise<string>{
  const bytes=new TextEncoder().encode(text);
  const hash=await globalThis.crypto.subtle.digest("SHA-256",bytes);
  return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
}
function validQuery(x:unknown):x is InvestigationQuery {
  if(!record(x))return false;
  const allowed=(v:unknown,values:readonly string[])=>v===null||(Array.isArray(v)&&v.length<=values.length&&v.every(k=>typeof k==="string"&&values.includes(k))&&new Set(v).size===v.length);
  return validString(x.from)&&validString(x.to)&&allowed(x.kinds,relationshipKinds)&&allowed(x.statuses,statuses)&&
    typeof x.direction==="string"&&["either","outgoing","incoming"].includes(x.direction)&&typeof x.limit==="number"&&Number.isInteger(x.limit)&&x.limit>=1&&x.limit<=10000;
}
export async function buildDossier(graph:Graph,query:InvestigationQuery,digest:Digest=sha256){
  if(!validQuery(query))throw Error("Invalid investigation constraints");
  const q:InvestigationQuery={from:query.from,to:query.to,kinds:query.kinds,statuses:query.statuses,direction:query.direction,limit:query.limit};
  const result=graph.findPath(q.from,q.to,{kinds:q.kinds??undefined,statuses:q.statuses??undefined,direction:q.direction,limit:q.limit});
  const ids=[q.from,...result.hops.map(h=>h.to),q.to];
  return {schemaVersion:1 as const,kind:"geek-to-me-investigation" as const,semantics:"Recorded navigation, not a mathematical proof.",graph:{schemaVersion:graph.data.schemaVersion,algorithm:"SHA-256",digest:await digest(canonicalJson(graph.data))},query:q,result,nodes:[...new Set(ids)].flatMap(id=>{const n=graph.node(id);return n?[n]:[];})};
}
export type InvestigationDossier=Awaited<ReturnType<typeof buildDossier>>;
export type ReplayResult={status:"verified";dossier:InvestigationDossier}|{status:"invalid"|"graph-mismatch"|"unsupported";message:string};
export async function replayDossier(graph:Graph,text:string,digest:Digest=sha256):Promise<ReplayResult>{
  if(text.length>DOSSIER_LIMIT)return {status:"invalid",message:"File exceeds the investigation size limit."};
  let value:unknown;
  try{value=JSON.parse(text);}catch{return {status:"invalid",message:"Not valid JSON."};}
  if(!record(value)||value.kind!=="geek-to-me-investigation")return {status:"invalid",message:"Not an investigation dossier."};
  if(value.schemaVersion!==1)return {status:"unsupported",message:"This dossier format is not supported."};
  if(!validQuery(value.query)||!record(value.graph)||value.graph.algorithm!=="SHA-256"||value.graph.schemaVersion!==3||typeof value.graph.digest!=="string"||!/^[a-f0-9]{64}$/.test(value.graph.digest))return {status:"invalid",message:"Invalid query or graph fingerprint."};
  const expected=await buildDossier(graph,value.query,digest);
  if(value.graph.digest!==expected.graph.digest)return {status:"graph-mismatch",message:"This record refers to a different graph snapshot. Replay requires the exact original graph; it has not been verified."};
  // Compare the entire reconstructed record, not just a digest supplied by the file.
  let matches=false;
  try{matches=canonicalJson(value)===canonicalJson(expected);}catch{return {status:"invalid",message:"Invalid record structure."};}
  if(!matches)return {status:"invalid",message:"The recorded result, evidence or constraints differ from deterministic replay."};
  return {status:"verified",dossier:expected};
}
