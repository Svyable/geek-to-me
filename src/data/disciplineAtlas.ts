import {canonicalGraph, universe, universeNodes, nodeKinds, type UniverseNode, type NodeKind} from "./mathUniverse";
import type {Relationship} from "./knowledgeGraph";

export type FieldMember = {node:UniverseNode; assertion:Relationship};
export type FieldResource = {node:UniverseNode; via:{memberId:string; assertion:Relationship}[]};
const resourceKinds:readonly NodeKind[]=["notation","person","history","experiment","formal-evidence","reading","application","open-problem"];
const resourceRelations=new Set(["uses_symbol","historically_associated_with","illustrated_by","formalized_as","documented_by","applied_in","frontier_context"]);

/** Only explicit incoming classifications establish membership. Related resources
 * are separately projected through members, never asserted as field members. */
export function disciplineAtlas(fieldId:string){
  const field=universe.byId.get(fieldId);
  if(field?.kind!=="field")return undefined;
  const members:FieldMember[]=canonicalGraph.incoming(fieldId)
    .filter(e=>e.to===fieldId&&(e.kind==="in_field"||e.kind==="frontier_context"))
    .flatMap(assertion=>{
      const node=universe.byId.get(assertion.from);
      return node?[{node,assertion}]:[];
    }).sort((a,b)=>a.node.title.localeCompare(b.node.title)||a.node.id.localeCompare(b.node.id));
  const memberIds=new Set(members.map(m=>m.node.id));
  const resources=new Map<string,FieldResource>();
  for(const {node} of members){
    // Only walk explicitly recorded links of curated objects or frontier dossiers,
    // not every expression attached to a notation glyph.
    if(node.kind!=="object"&&node.kind!=="open-problem")continue;
    for(const assertion of canonicalGraph.incident(node.id)){
      if(!resourceRelations.has(assertion.kind))continue;
      const other=universe.byId.get(assertion.from===node.id?assertion.to:assertion.from);
      if(!other||memberIds.has(other.id)||other.id===fieldId||!resourceKinds.includes(other.kind))continue;
      const resource=resources.get(other.id)??{node:other,via:[]};
      resource.via.push({memberId:node.id,assertion});
      resources.set(other.id,resource);
    }
  }
  const groups=nodeKinds.map(kind=>({kind,members:members.filter(m=>m.node.kind===kind),resources:[...resources.values()].filter(r=>r.node.kind===kind).sort((a,b)=>a.node.title.localeCompare(b.node.title)||a.node.id.localeCompare(b.node.id))})).filter(g=>g.members.length||g.resources.length);
  return {field,members,groups,resourceCount:resources.size};
}

export const disciplineDirectory=universeNodes.filter(n=>n.kind==="field").map(n=>{
  const atlas=disciplineAtlas(n.id)!;
  return {node:n,members:atlas.members.length,objects:atlas.members.filter(m=>m.node.kind==="object").length,frontier:atlas.members.filter(m=>m.node.kind==="open-problem").length,resources:atlas.resourceCount};
}).sort((a,b)=>b.objects-a.objects||b.frontier-a.frontier||a.node.title.localeCompare(b.node.title));
