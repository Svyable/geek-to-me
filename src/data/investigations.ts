import {isProofId,type ProofId} from "./formalReplay";
import { logisticOrbit, finiteLyapunov } from "../lib/logistic";
import { heatVariance, heatMean } from "../lib/heatSpectrum";
export const notebookStorageKey="geek-to-me:investigations:v1";
export const textKinds=["specification","definition","conjecture","obligation","partial-result","counterexample","proof-note","note"] as const;
export type TextKind=typeof textKinds[number];
export const experiments=["logistic-orbit-v1","periodic-heat-v1"] as const;
export type ExperimentId=typeof experiments[number];
export type Parameters={a:number;b:number;n:number};
type TextCell={id:string;kind:TextKind;text:string};
type ReferenceCell={id:string;kind:"reference";nodeId:string;note:string};
type ExperimentCell={id:string;kind:"experiment";experiment:ExperimentId;parameters:Parameters;executed?:Parameters};
type FormalReplayCell={id:string;kind:"formal-replay";proofId:ProofId};
export type Cell=TextCell|ReferenceCell|ExperimentCell|FormalReplayCell;
export type Notebook={schemaVersion:1;id:string;title:string;cells:Cell[]};
export const limits={notebooks:20,cells:100,text:20000,importBytes:2000000};
export const experimentLabels:Record<ExperimentId,string>={"logistic-orbit-v1":"Logistic map · finite orbit","periodic-heat-v1":"Periodic heat · variance decay"};
export const defaultParameters=(id:ExperimentId):Parameters=>id==="logistic-orbit-v1"?{a:3.7,b:.371,n:100}:{a:.5,b:2,n:20};
export const freshId=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
export function newNotebook(title="Untitled investigation"):Notebook{return {schemaVersion:1,id:freshId(),title,cells:[{id:freshId(),kind:"specification",text:""}]};}
export function seededNotebook(nodeId:string,title:string):Notebook{
 const notebook=newNotebook(title);
 notebook.cells.push({id:freshId(),kind:"reference",nodeId,note:"Starting mathematical object or contextual reference."},{id:freshId(),kind:"obligation",text:""});
 return notebook;
}
export function templateNotebook(id:ExperimentId):Notebook{
 const logistic=id==="logistic-orbit-v1";
 const n=newNotebook(logistic?"Investigate the logistic map":"Investigate heat diffusion");
 n.cells=[
  {id:freshId(),kind:"specification",text:logistic?"For x₀ ∈ [0,1] and r ∈ [0,4], examine the finite orbit of xₖ₊₁ = rxₖ(1−xₖ). Distinguish numerical behavior from an infinite-time result.":"For the three-mode periodic heat model with α ≥ 0, examine spatial variance over a finite time interval."},
  {id:freshId(),kind:"reference",nodeId:logistic?"object:logistic-map":"object:heat",note:"Atlas object and assumptions."},
  {id:freshId(),kind:"conjecture",text:logistic?"How does the finite Lyapunov estimate change with r?":"Is the spatial variance nonincreasing for every α ≥ 0?"},
  {id:freshId(),kind:"experiment",experiment:id,parameters:defaultParameters(id)},
  {id:freshId(),kind:"obligation",text:logistic?"A finite sample does not establish the infinite-time Lyapunov exponent; state and prove any asymptotic claim separately.":"Use the finite-mode variance formula to justify monotonicity analytically; numerical samples alone do not prove it."},
 ];
 return n;
}
function record(x:unknown):x is Record<string,unknown>{return !!x&&typeof x==="object"&&!Array.isArray(x);}
const str=(x:unknown,max=limits.text):x is string=>typeof x==="string"&&x.length<=max;
const validId=(x:unknown):x is string=>str(x,128)&&x.length>0;
export function validParameters(id:ExperimentId,p:unknown):p is Parameters{
 if(!record(p)||typeof p.a!=="number"||typeof p.b!=="number"||typeof p.n!=="number"||![p.a,p.b,p.n].every(Number.isFinite)||!Number.isInteger(p.n))return false;
 return id==="logistic-orbit-v1"?p.a>=0&&p.a<=4&&p.b>=0&&p.b<=1&&p.n>=1&&p.n<=5000:p.a>=0&&p.a<=10&&p.b>=0&&p.b<=100&&p.n>=1&&p.n<=500;
}
function readParams(p:Parameters):Parameters{return {a:p.a,b:p.b,n:p.n};}
export function parseNotebook(raw:unknown):Notebook{
 if(!record(raw)||raw.schemaVersion!==1||!validId(raw.id)||!str(raw.title,240)||!Array.isArray(raw.cells)||raw.cells.length>limits.cells)throw Error("Unsupported or invalid notebook.");
 const seen=new Set<string>();
 const cells=raw.cells.map((c):Cell=>{
  if(!record(c)||!validId(c.id)||seen.has(c.id))throw Error("Invalid or duplicate cell ID.");
  seen.add(c.id);
  if(textKinds.includes(c.kind as TextKind)&&str(c.text))return {id:c.id,kind:c.kind as TextKind,text:c.text};
  if(c.kind==="reference"&&str(c.nodeId,20000)&&c.nodeId.length>0&&str(c.note))return {id:c.id,kind:"reference",nodeId:c.nodeId,note:c.note};
  if(c.kind==="formal-replay"&&isProofId(c.proofId))return {id:c.id,kind:"formal-replay",proofId:c.proofId};
  const experiment=experiments.find(e=>e===c.experiment);
  if(c.kind==="experiment"&&experiment&&validParameters(experiment,c.parameters)){
   if(c.executed!==undefined&&!validParameters(experiment,c.executed))throw Error("Invalid saved execution parameters.");
   return {id:c.id,kind:"experiment",experiment,parameters:readParams(c.parameters),...(c.executed?{executed:readParams(c.executed as Parameters)}:{})};
  }
  throw Error("Unsupported cell or invalid experiment parameters.");
 });
 return {schemaVersion:1,id:raw.id,title:raw.title,cells};
}
export function importNotebook(text:string):Notebook{
 if(new TextEncoder().encode(text).length>limits.importBytes)throw Error("Notebook exceeds 2 MB.");
 const n=parseNotebook(JSON.parse(text));
 // Import as an independent copy, never overwrite local work.
 return {...n,id:freshId(),cells:n.cells.map(c=>({...c,id:freshId()}))};
}
export function parseWorkspace(raw:string|null):Notebook[]{
 if(!raw)return [];
 const data:unknown=JSON.parse(raw);
 if(!Array.isArray(data)||data.length>limits.notebooks)throw Error("Invalid workspace.");
 const result=data.map(parseNotebook);
 if(new Set(result.map(n=>n.id)).size!==result.length)throw Error("Duplicate notebook IDs.");
 return result;
}
export function runExperiment(id:ExperimentId,p:Parameters){
 if(!validParameters(id,p))throw Error("Parameters outside supported bounds.");
 if(id==="logistic-orbit-v1"){
  const orbit=logisticOrbit(p.a,p.b,p.n);
  const lyapunov=finiteLyapunov(p.a,orbit);
  return {scope:"Finite double-precision orbit; not an asymptotic proof.",metrics:[["Samples",String(orbit.length)],["Final sampled x",orbit[orbit.length-1].toPrecision(9)],["Finite Lyapunov estimate",Number.isFinite(lyapunov)?lyapunov.toPrecision(9):String(lyapunov)]],series:orbit.map((y,x)=>({x,y}))};
 }
 const series=Array.from({length:p.n+1},(_,i)=>{const x=p.b*i/p.n;return {x,y:heatVariance(p.a,x)};});
 return {scope:"Analytic finite-mode formula evaluated in floating point; not a general PDE proof.",metrics:[["Invariant mean",String(heatMean)],["Initial variance",series[0].y.toPrecision(9)],["Final variance",series[series.length-1].y.toPrecision(9)]],series};
}
export function sameParameters(a:Parameters,b:Parameters){return a.a===b.a&&a.b===b.b&&a.n===b.n;}
export const investigationPath=(nodeId?:string)=>"/investigations"+(nodeId?"?from="+encodeURIComponent(nodeId):"");
