import type {Relationship, EvidenceStatus} from "./knowledgeGraph";

export type MapEvidence = "all"|"sourced"|"formal";
export type MapVertex = {id:string;depth:number;parent?:string;edge?:Relationship};
export type MapGraph = {node:(id:string)=>unknown;incident:(id:string)=>Relationship[]};
export const mapEvidenceModes = ["all","sourced","formal"] as const;
export function readMapEvidence(value:string|null):MapEvidence {
  return mapEvidenceModes.find(m=>m===value)??"all";
}
export function readMapDepth(value:string|null):number {
  return value==="2"?2:value==="3"?3:1;
}
function allowed(status:EvidenceStatus,mode:MapEvidence){
  return mode==="all"||(mode==="sourced"&&status==="sourced")||((mode==="sourced"||mode==="formal")&&(status==="upstream-reference"||status==="certified"));
}
/** A bounded breadth-first discovery tree of recorded assertions. Each ring has
 * a fixed rendering budget; omitted vertices and descendants are not inferred.
 * The tree does not depict all edges or imply logical dependencies. */
export function buildUniverseMap(graph:MapGraph,root:string,depth=1,mode:MapEvidence="all",ringLimit=12){
  const vertices:MapVertex[]=[];
  const omittedByRing:number[]=[];
  if(!graph.node(root))return {vertices,omittedByRing,truncated:false};
  const maxDepth=Math.max(1,Math.min(3,Math.floor(Number.isFinite(depth)?depth:1)));
  const cap=Math.max(1,Math.min(24,Math.floor(Number.isFinite(ringLimit)?ringLimit:12)));
  vertices.push({id:root,depth:0});
  const visited=new Set([root]);
  let frontier=[root];
  for(let d=1;d<=maxDepth;d++){
    const candidates=new Map<string,MapVertex>();
    for(const parent of frontier){
      for(const edge of graph.incident(parent)){
        if(!allowed(edge.evidenceStatus,mode))continue;
        const id=edge.from===parent?edge.to:edge.from;
        if(!visited.has(id)&&!candidates.has(id))candidates.set(id,{id,depth:d,parent,edge});
      }
    }
    // Stable ordering independent of incidental source registry insertion order.
    const ranked=[...candidates.values()].sort((a,b)=>a.id.localeCompare(b.id));
    const chosen=ranked.slice(0,cap);
    omittedByRing.push(ranked.length-chosen.length);
    for(const v of chosen){visited.add(v.id);vertices.push(v);}
    // A skipped first encounter must not appear misleadingly in a later ring.
    for(const v of ranked)visited.add(v.id);
    frontier=chosen.map(v=>v.id);
  }
  return {vertices,omittedByRing,truncated:omittedByRing.some(n=>n>0)};
}
