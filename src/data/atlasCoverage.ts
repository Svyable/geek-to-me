import {atlasObjects,atlasPath,type AtlasLens} from "./atlasSeed";
import {canonicalGraph,objectNodeId,universe,unresolvedUniverseReferences} from "./mathUniverse";

export const coverageDimensions=[
  {id:"notation",label:"Contextual notation",lens:"anatomy"},
  {id:"history",label:"Curated history",lens:"history"},
  {id:"people",label:"Sourced biographies",lens:"people"},
  {id:"experiment",label:"Interactive experiment",lens:"experiments"},
  {id:"reading",label:"Library references",lens:"history"},
  {id:"formal",label:"Recorded formal material",lens:"proof"},
] as const satisfies readonly {id:string;label:string;lens:AtlasLens}[];
export type Dimension=typeof coverageDimensions[number]["id"];

export function atlasCoverage() {
  const objects=atlasObjects.map(o=>{
    const id=objectNodeId(o.id), edges=canonicalGraph.incident(id);
    const counts:Record<Dimension,number>={
      notation:edges.filter(e=>e.kind==="uses_symbol").length,
      history:o.history.length,people:o.people.length,
      experiment:edges.filter(e=>e.kind==="illustrated_by").length,
      reading:edges.filter(e=>e.kind==="documented_by").length,
      formal:edges.filter(e=>e.kind==="formalized_as").length,
    };
    const missing=coverageDimensions.filter(d=>counts[d.id]===0).map(d=>d.id);
    const upstream=edges.some(e=>e.kind==="formalized_as"&&e.evidenceStatus==="upstream-reference");
    const formalStatus=counts.formal===0?"not-recorded":upstream?"upstream-reference":"illustrative-or-unreplayed";
    const frontierLinks=universe.neighbors(id).filter(n=>n.node.kind==="open-problem").length;
    return {id:o.id,name:o.name,field:o.field,route:atlasPath(o.id),counts,missing,formalStatus,frontierLinks};
  });
  const dimensions=coverageDimensions.map(d=>({...d,covered:objects.filter(o=>o.counts[d.id]>0).length,total:objects.length}));
  // Prioritize actual missing catalogue fields; frontier connections break ties.
  // This is an editorial queue, not a measure of research significance.
  const queue=objects.filter(o=>o.missing.length>0).sort((a,b)=>b.missing.length-a.missing.length||b.frontierLinks-a.frontierLinks||a.id.localeCompare(b.id));
  return {schemaVersion:1,semantics:"Recorded catalogue coverage only; absent evidence does not mean a theorem is false, unproved, or suitable for formalization. Ranking is an editorial heuristic.",dimensions,objects,queue,unresolvedReferences:unresolvedUniverseReferences};
}
