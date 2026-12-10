// Mathematical Atlas V3: direction and evidence are properties of assertions, not views.
export const relationshipKinds = [
  "defined_by","uses_symbol","generalizes","specializes","proved_by","depends_on",
  "discovered_by","equivalent_to","applied_in","formalized_as","reduces_to","illustrated_by",
  "related_to","historically_associated_with","documented_by","attributed_to","in_field","frontier_context","references_component","catalogue_example","contextual_meaning","illustrates_meaning"
] as const;
export type RelationshipKind = typeof relationshipKinds[number];
export type NodeKind = "equation"|"theorem"|"definition"|"conjecture"|"symbol"|"person"|"event"|"proof"|"formalization"|"experiment"|"source"|"application"|"field"|"expression"|"contextual-meaning";
export type EvidenceStatus = "editorial"|"sourced"|"illustrative"|"upstream-reference"|"conditional"|"certified";
export type Provenance = {source:string; locator:string; description:string};
export type GraphNode = {id:string; kind:NodeKind; label:string; description?:string; route?:string; url?:string; payloadRef:string};
export type Relationship = {
  id:string; from:string; to:string; kind:RelationshipKind;
  assumptions:readonly string[]; provenance:readonly Provenance[];
  evidenceStatus:EvidenceStatus; claim:string;
  direction:"directed"|"symmetric";
};
export type GraphData = {schemaVersion:3; nodes:readonly GraphNode[]; relationships:readonly Relationship[]};
const mathKinds = new Set<NodeKind>(["equation","theorem","definition","conjecture"]);
const logicalKinds = new Set<RelationshipKind>(["proved_by","depends_on","equivalent_to","reduces_to"]);
const symmetricKinds = new Set<RelationshipKind>(["equivalent_to","related_to"]);
export function relationshipId(kind:RelationshipKind,from:string,to:string,qualifier="") {
  const [a,b]=symmetricKinds.has(kind)?[from,to].sort():[from,to];
  return [kind,a,b,qualifier].map(encodeURIComponent).join("|");
}
export function makeRelationship(input:Omit<Relationship,"id"|"direction">,qualifier=""):Relationship {
  const symmetric=symmetricKinds.has(input.kind);
  const [from,to]=symmetric?[input.from,input.to].sort():[input.from,input.to];
  return {...input,from,to,id:relationshipId(input.kind,from,to,qualifier),direction:symmetric?"symmetric":"directed"};
}
export function validateGraph(data:GraphData):string[] {
  const errors:string[]=[];
  const nodes=new Map<string,GraphNode>();
  for(const n of data.nodes){
    if(!n.id||!n.label||!n.payloadRef||nodes.has(n.id))errors.push("Invalid or duplicate node: "+n.id);
    nodes.set(n.id,n);
  }
  const ids=new Set<string>();
  for(const e of data.relationships){
    if(!e.id||ids.has(e.id))errors.push("Duplicate relationship: "+e.id);
    ids.add(e.id);
    const from=nodes.get(e.from),to=nodes.get(e.to);
    if(!from||!to||e.from===e.to){errors.push("Invalid endpoints: "+e.id);continue;}
    if(!relationshipKinds.includes(e.kind)||!e.claim.trim()||!e.assumptions.length||e.assumptions.some(a=>!a.trim())||!e.provenance.length||e.provenance.some(p=>!p.source.trim()||!p.locator.trim()||!p.description.trim()))errors.push("Incomplete assertion: "+e.id);
    if(e.direction!==(symmetricKinds.has(e.kind)?"symmetric":"directed"))errors.push("Wrong direction: "+e.id);
    if(e.kind==="reduces_to"&&!e.assumptions.some(a=>a.includes("target implies subject")))errors.push("Reduction direction must be explicit: "+e.id);
    if(logicalKinds.has(e.kind)&&!["certified","conditional","upstream-reference"].includes(e.evidenceStatus))errors.push("Logical claim lacks qualified evidence: "+e.id);
    if(e.evidenceStatus==="certified"&&!e.provenance.some(p=>/^https:\/\//.test(p.source)&&/\b[0-9a-f]{40}\b/.test(p.source)))errors.push("Certified assertion requires pinned artifact: "+e.id);
    const expected:Partial<Record<RelationshipKind,NodeKind>>={defined_by:"definition",uses_symbol:"symbol",proved_by:"proof",discovered_by:"person",attributed_to:"person",formalized_as:"formalization",illustrated_by:"experiment",applied_in:"application",documented_by:"source",in_field:"field",catalogue_example:"expression",contextual_meaning:"contextual-meaning",illustrates_meaning:"expression"};
    if(expected[e.kind]&&to.kind!==expected[e.kind])errors.push("Invalid target kind: "+e.id);
    const catalogueSubject:Partial<Record<RelationshipKind,NodeKind>>={catalogue_example:"symbol",contextual_meaning:"symbol",illustrates_meaning:"contextual-meaning"};
    if(catalogueSubject[e.kind]){
      if(from.kind!==catalogueSubject[e.kind]||e.evidenceStatus!=="editorial")errors.push("Invalid catalogue assertion: "+e.id);
    }else if(!["related_to","documented_by","historically_associated_with","in_field","frontier_context"].includes(e.kind)&&!mathKinds.has(from.kind))errors.push("Invalid assertion subject: "+e.id);
    if(["generalizes","specializes","depends_on","equivalent_to","reduces_to"].includes(e.kind)&&!mathKinds.has(to.kind))errors.push("Invalid mathematical target: "+e.id);
  }
  return errors;
}
export function createGraph(data:GraphData){
  const errors=validateGraph(data);
  if(errors.length)throw Error(errors.join("\n"));
  const nodes=new Map(data.nodes.map(n=>[n.id,n]));
  const edges=new Map(data.relationships.map(e=>[e.id,e]));
  const adjacency=new Map<string,Relationship[]>();
  for(const e of data.relationships)for(const id of [e.from,e.to]){const entries=adjacency.get(id)??[];entries.push(e);adjacency.set(id,entries);}
  function incident(id:string,kind?:RelationshipKind){return (adjacency.get(id)??[]).filter(e=>!kind||e.kind===kind);}
  function neighbors(id:string,kind?:RelationshipKind){
    return [...new Set(incident(id,kind).map(e=>e.from===id?e.to:e.from))].map(key=>nodes.get(key)!);
  }
  // A neighborhood is a bounded undirected exploration of explicit edges, never a logical inference.
  function neighborhood(id:string,depth=1,kinds?:readonly RelationshipKind[]){
    const visited=new Set<string>();
    if(!nodes.has(id))return {nodes:[],relationships:[]};
    visited.add(id);
    let frontier=[id];
    const maxDepth=Math.max(0,Math.min(3,Math.floor(Number.isFinite(depth)?depth:0)));
    for(let i=0;i<maxDepth&&frontier.length;i++){
      const next:string[]=[];
      for(const key of frontier)for(const e of incident(key)){
        if(kinds&&!kinds.includes(e.kind))continue;
        const other=e.from===key?e.to:e.from;
        if(!visited.has(other)){visited.add(other);next.push(other);}
      }
      frontier=next;
    }
    return {nodes:data.nodes.filter(n=>visited.has(n.id)),relationships:data.relationships.filter(e=>visited.has(e.from)&&visited.has(e.to)&&(!kinds||kinds.includes(e.kind)))};
  }
  // Traverse only recorded assertions; no transitive mathematical inference.
  function findPath(from:string,to:string,options:{kinds?:readonly RelationshipKind[];statuses?:readonly EvidenceStatus[];direction?:"either"|"outgoing"|"incoming";limit?:number}={}){
    type Hop={from:string;to:string;edge:Relationship;reversed:boolean};
    const limit=Math.max(1,Math.min(10000,Math.floor(options.limit??10000)));
    if(!nodes.has(from)||!nodes.has(to))return {status:"unknown-node" as const,hops:[] as Hop[],visited:0};
    const queue=[from],previous=new Map<string,Hop|null>([[from,null]]);
    let truncated=false;
    for(let i=0;i<queue.length;i++){
      const current=queue[i];
      if(current===to){
        const hops:Hop[]=[];let cursor=to;
        while(cursor!==from){const hop=previous.get(cursor)!;hops.push(hop);cursor=hop.from;}
        return {status:"found" as const,hops:hops.reverse(),visited:previous.size};
      }
      for(const edge of incident(current)){
        if(options.kinds&&!options.kinds.includes(edge.kind)||options.statuses&&!options.statuses.includes(edge.evidenceStatus))continue;
        const reversed=edge.to===current;
        if(edge.direction!=="symmetric"&&((options.direction==="outgoing"&&reversed)||(options.direction==="incoming"&&!reversed)))continue;
        const next=reversed?edge.from:edge.to;
        if(previous.has(next))continue;
        if(previous.size>=limit){truncated=true;continue;}
        previous.set(next,{from:current,to:next,edge,reversed:edge.direction==="directed"&&reversed});queue.push(next);
      }
    }
    return {status:truncated?"limit-reached" as const:"not-found" as const,hops:[] as Hop[],visited:previous.size};
  }
  return {data,findPath,node:(id:string)=>nodes.get(id),relationship:(id:string)=>edges.get(id),incident,neighbors,neighborhood,outgoing:(id:string,kind?:RelationshipKind)=>incident(id,kind).filter(e=>e.from===id||e.direction==="symmetric"),incoming:(id:string,kind?:RelationshipKind)=>incident(id,kind).filter(e=>e.to===id||e.direction==="symmetric")};
}
