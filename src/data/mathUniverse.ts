import { frontierDossiers, frontierPath } from "./frontierDossiers";
import { atlasObjects, atlasPath } from "./atlasSeed";
import { readingRelations } from "./readingSeed";
import { libraryEntries } from "./mathLibrary";
import { greekLetters } from "./greekLetters";
import { mathSymbols } from "./mathSymbols";
import { latinLetters } from "./latinLetters";
import { createGraph,makeRelationship,type GraphNode,type RelationshipKind,type EvidenceStatus,type NodeKind as GraphKind } from "./knowledgeGraph";
import { leanEquations } from "./leanEquations";

export const nodeKinds = ["object", "notation", "field", "person", "history", "experiment", "formal-evidence", "reading", "application", "open-problem", "expression", "meaning"] as const;
export type NodeKind = typeof nodeKinds[number];
export type UniverseNode = { id: string; kind: NodeKind; title: string; description: string; route?: string; source?: string; glyph?: string };
export type RelationKind = "references-definition" | "references-notation" | "in-field" | "curated-context" | "historical-context" | "person-context" | "illustrated-by" | "formal-reference" | "reading-context" | "applied-in" | "frontier-context" | "catalogue-example" | "contextual-meaning" | "illustrates-meaning";
export type UniverseEdge = { id: string; from: string; to: string; kind: RelationKind; evidence: string; source?: string; status: "catalogue" | "source-linked" | "upstream-formal-reference" };
const key = (kind: string, value: string) => kind + ":" + value;
export const universePath = (id?: string) => "/universe" + (id ? "?node=" + encodeURIComponent(id) : "");
export const routeModes = ["all","sourced","outgoing"] as const;
export type RouteMode = typeof routeModes[number];
export function readRouteMode(value:string|null):RouteMode {return routeModes.find(m=>m===value)??"all";}
export function universeJourneyPath(from:string,to:string,mode:RouteMode="all") {const params=new URLSearchParams({node:from,to,mode});return "/universe?"+params.toString();}
export const objectNodeId = (id: string) => key("object", id);
export const notationId = (path: string) => key("notation", path);
export const readingNodeId = (url:string) => key("reading",url);
export const personNodeId = (source:string) => key("person",source);
export const historyNodeId = (event:{source:string;date:string;text:string}) => key("history",JSON.stringify([event.source,event.date,event.text]));
const fieldId = (field: string) => key("field", field);
const edgeId = (from: string, kind: RelationKind, to: string) => JSON.stringify([from, kind, to]);

/** Linear index construction. Shared notation is a hub, not a quadratic clique.
 * Catalogue context is not logical entailment or verified proof dependency. */
export function indexUniverse(nodes: UniverseNode[], edges: UniverseEdge[]) {
  const byId = new Map<string, UniverseNode>();
  const incident = new Map<string, UniverseEdge[]>();
  const edgeIds = new Set<string>();
  for (const node of nodes) {
    if (byId.has(node.id)) throw new Error("Duplicate node: " + node.id);
    byId.set(node.id, node);
    incident.set(node.id, []);
  }
  for (const edge of edges) {
    if (!byId.has(edge.from) || !byId.has(edge.to) || edge.from === edge.to || edgeIds.has(edge.id) || !edge.evidence.trim()) throw new Error("Invalid edge: " + edge.id);
    edgeIds.add(edge.id);
    incident.get(edge.from)!.push(edge);
    incident.get(edge.to)!.push(edge);
  }
  const neighbors = (id: string) => {
    const result = new Map<string, { node: UniverseNode; edges: UniverseEdge[] }>();
    for (const edge of incident.get(id) ?? []) {
      const other = edge.from === id ? edge.to : edge.from;
      const entry = result.get(other);
      if (entry) entry.edges.push(edge);
      else result.set(other, { node: byId.get(other)!, edges: [edge] });
    }
    return [...result.values()];
  };
  /** Unweighted navigation path, not a mathematical proof. Bounded search. */
  function path(from: string, to: string, limit = 10000, allow: (edge: UniverseEdge, current:string)=>boolean = ()=>true): string[] | undefined {
    if (!byId.has(from) || !byId.has(to) || limit < 1) return;
    const queue = [from];
    const previous = new Map<string, string | null>([[from, null]]);
    for (let i = 0; i < queue.length && i < limit; i++) {
      const current = queue[i];
      if (current === to) {
        const result: string[] = [];
        for (let at: string | null = to; at !== null; at = previous.get(at) ?? null) result.push(at);
        return result.reverse();
      }
      for (const edge of incident.get(current) ?? []) {
        if (!allow(edge,current)) continue;
        const other = edge.from === current ? edge.to : edge.from;
        if (!previous.has(other) && previous.size < limit) { previous.set(other, current); queue.push(other); }
      }
    }
  }
  function journey(from:string,to:string,mode:RouteMode="all",limit=10000) {
    const allow=(edge:UniverseEdge,current:string)=>mode==="sourced"?edge.status!=="catalogue"&&!!edge.source:mode==="outgoing"?edge.from===current:true;
    const ids=path(from,to,limit,allow);
    if(!ids)return undefined;
    return {ids,steps:ids.slice(1).map((next,i)=>({from:ids[i],to:next,edges:(incident.get(ids[i])??[]).filter(edge=>(edge.from===next||edge.to===next)&&allow(edge,ids[i]))}))};
  }
  return { byId, incident, neighbors, path, journey };
}

const nodes = new Map<string, UniverseNode>();
const edges = new Map<string, UniverseEdge>();
const unresolved: { objectId: string; target: string }[] = [];
function add(node: UniverseNode) { if (!nodes.has(node.id)) nodes.set(node.id, node); return node.id; }
function connect(from: string, to: string, kind: RelationKind, evidence: string, source?: string, status: UniverseEdge["status"] = source ? "source-linked" : "catalogue") {
  if (from === to) return;
  if (!nodes.has(from) || !nodes.has(to)) { unresolved.push({objectId:from,target:to}); return; }
  const id = edgeId(from, kind, to);
  if (!edges.has(id)) edges.set(id, {id, from, to, kind, evidence, source, status});
}
function field(name: string) {
  return add({id:fieldId(name),kind:"field",title:name,description:"Editorial subject classification; not a logical prerequisite."});
}
function notation(path:string, title:string, glyph:string, description:string) {
  return add({id:notationId(path),kind:"notation",title,glyph,description,route:path});
}
for (const s of greekLetters) notation("/letter/"+s.slug,s.nameEn,s.lowerChar,s.description);
for (const s of mathSymbols) {
  const id=notation("/symbol/"+s.slug,s.name,s.char,s.description);
  connect(id,field(s.category),"in-field","Existing notation catalogue category");
}
for (const s of latinLetters) {
  const id=notation("/latin/"+s.slug,s.name,s.lower,s.description);
  connect(id,field(s.category),"in-field","Existing notation catalogue category");
}
// Scale the graph using already-authored catalogue records. Exact expression
// strings are lexical hubs only: identical strings need not mean the same thing.
// The meaning nodes retain their source page, domain and authored role.
export const expressionNodeId = (expression:string) => key("expression",expression);
export const meaningNodeId = (path:string, domain:string, symbol:string, meaning:string) =>
  key("meaning",JSON.stringify([path,domain,symbol,meaning]));
type Example = { equation:string; description:string; name?:string; symbols:{symbol:string;meaning:string}[] };
function expression(path:string, formula:string, context:string) {
  if (!formula.trim()) return undefined;
  const id=add({id:expressionNodeId(formula),kind:"expression",title:formula,description:"Exact authored notation string. Its appearances are linked below; matching typography does not establish equivalent statements, correct assumptions or a proof. Inherited catalogue content, not individually reviewed."});
  connect(notationId(path),id,"catalogue-example","Existing catalogue example on "+path+": "+context);
  return id;
}
function contextualMeaning(path:string,domain:string,symbol:string,meaning:string,formula?:string) {
  if (!meaning.trim()) return;
  const id=add({id:meaningNodeId(path,domain,symbol,meaning),kind:"meaning",title:symbol+" · "+meaning,description:"Authored contextual role in "+domain+". Inherited notation catalogue, not a universal symbol definition.",route:path});
  connect(notationId(path),id,"contextual-meaning","Existing catalogue context: "+domain+" — "+meaning);
  if(formula) {
    const example=expression(path,formula,domain+" — "+meaning);
    if(example) connect(id,example,"illustrates-meaning","Authored example for this contextual role; no proof or equivalence inferred.");
  }
}
function breakdown(path:string,item:Example) {
  const example=expression(path,item.equation,(item.name?item.name+": ":"")+item.description);
  if(!example) return;
  for(const part of item.symbols) {
    if(!part.meaning.trim()) continue;
    // These are roles in an example, not inferred matches to other glyph pages.
    const id=add({id:meaningNodeId(path,item.equation,part.symbol,part.meaning),kind:"meaning",title:part.symbol+" · "+part.meaning,description:"Authored role in the expression "+item.equation+". Source: "+path+". Inherited example, not independently verified.",route:path});
    connect(notationId(path),id,"contextual-meaning","Component breakdown recorded on "+path);
    connect(id,example,"illustrates-meaning","Role recorded in the original expression breakdown.");
  }
}
for(const s of greekLetters) {
  const path="/letter/"+s.slug;
  for(const row of s.stemUsageTable) contextualMeaning(path,row.field,s.lowerChar,row.meaning,row.formula);
  for(const ex of s.equationBreakdowns) breakdown(path,ex);
  for(const formula of s.formulaExamples) expression(path,formula,"Original Greek notation example");
}
for(const s of mathSymbols) {
  const path="/symbol/"+s.slug;
  for(const ex of s.equations) breakdown(path,ex);
}
for(const s of latinLetters) {
  const path="/latin/"+s.slug;
  for(const use of s.uses) contextualMeaning(path,use.domain,s.lower+"/"+s.upper,use.meaning,use.example);
  for(const ex of s.equations) breakdown(path,ex);
}


for (const o of atlasObjects) {
  const id=add({id:objectNodeId(o.id),kind:"object",title:o.name,description:o.summary,route:atlasPath(o.id)});
  connect(id,field(o.field),"in-field","Existing workshop field");
}
for (const book of libraryEntries) add({id:readingNodeId(book.url),kind:"reading",title:book.title,description:book.description,source:book.url,route:"/library"});
 // Explicit symbol reading references are navigable sources, not proof dependencies.
 for (const s of mathSymbols) {
   for (const ref of s.references ?? []) {
     const target = add({id:readingNodeId(ref.url),kind:"reading",title:ref.label,description:"Background reading cited by the notation catalogue.",source:ref.url});
     connect(notationId("/symbol/"+s.slug),target,"reading-context","Background reading: "+ref.label+"; not a proof certificate.",ref.url);
   }
 }

for (const o of atlasObjects) {
  const id=objectNodeId(o.id);
  for (const ref of o.references) connect(id,notationId(ref.path),"references-notation","Authored contextual reference: "+ref.label+". A glyph may have unrelated meanings.");
  for (const def of o.definitions) connect(id,objectNodeId(def),"references-definition","Authored workshop component reference; not a certified proof dependency.");
  for (const related of o.related) connect(id,objectNodeId(related),"curated-context","Authored Atlas context; not a claim of implication.");
  for (const p of o.people) {
    const person=add({id:personNodeId(p.source),kind:"person",title:p.name,description:"Sourced biography. Roles are recorded on individual connections.",source:p.source});
    connect(id,person,"person-context",p.role,p.source);
  }
  for (const h of o.history) {
    const event=add({id:historyNodeId(h),kind:"history",title:h.date+" · "+h.text,description:h.text,source:h.source});
    connect(id,event,"historical-context",h.text,h.source);
  }
  if (o.experiment) {
    const names: Record<string,string>={"complex-plane":"Complex-plane rotation","fourier-series":"Fourier series laboratory","heat-spectrum":"Periodic heat diffusion","diffusion-bridge":"Gaussian diffusion and random walk","chaos-lab":"Logistic-map dynamics","growth-witness":"Exact exponential growth comparison"};
    const specific=["foundations","physics-lab","research-lab"].includes(o.experiment);
    const exp=add({id:key("experiment",specific?o.experiment+":"+o.id:o.experiment),kind:"experiment",title:specific?o.name+" experiment":names[o.experiment]??o.experiment,description:"Interactive illustration, not proof. Open an associated object to run it.",route:atlasPath(o.id,"experiments")});
    connect(id,exp,"illustrated-by",o.id==="fourier"?"Related periodic Fourier series experiment, not the continuous transform.":"Existing Atlas experiment; numerical or analytic illustration, not formal certification.");
  }
  const proof=o.proofKey?leanEquations[o.proofKey]:undefined;
  if (proof||o.lean) {
    const upstream=proof?.status==="formalized"&&!!proof.source;
    const formal=add({id:key("formal-evidence",o.id),kind:"formal-evidence",title:(upstream?"Upstream formal reference: ":"Unchecked Lean material: ")+o.name,description:upstream?"Pinned upstream theorem; the local example has not been replayed.":"Illustrative or unreplayed Lean material, not a proof certificate.",route:atlasPath(o.id,"proof"),source:proof?.source?.url});
    connect(id,formal,"formal-reference",upstream?"Upstream Mathlib source; no local certification claimed.":"Existing Lean material, not certified.",proof?.source?.url,upstream?"upstream-formal-reference":"catalogue");
  }
}
for (const r of readingRelations) connect(objectNodeId(r.objectId),key("reading",r.url),"reading-context",r.reason,r.url);

// Project all existing dossiers and their explicitly authored study links.
const clay="https://www.claymath.org/millennium-problems/";
const legacyFields:Record<string,string>={"riemann-hypothesis":"Number theory","p-vs-np":"Computational complexity","navier-stokes":"Partial Differential Equations"};
for (const problem of frontierDossiers) {
  const id=add({id:key("open-problem",problem.id),kind:"open-problem",title:problem.title,description:problem.statement+" Consult the dated dossier for status and evidence limitations.",source:problem.source,route:frontierPath(problem.id)});
  connect(id,field(legacyFields[problem.id]??problem.field),"frontier-context","Subject classification of a Millennium problem (including historical resolutions); not a proof or reduction.",clay);
  for(const study of problem.study) {
    if(study.atlasId)connect(objectNodeId(study.atlasId),id,"frontier-context",study.note,problem.source);
    if(study.source&&nodes.has(readingNodeId(study.source)))connect(id,readingNodeId(study.source),"reading-context",study.note,study.source);
  }
}
const application=add({id:key("application","heat-conduction"),kind:"application",title:"Heat conduction",description:"Diffusion of temperature in a material under the assumptions of the heat equation.",source:"https://digitalcollections.hkust.edu.hk/Detail/objects/b458351"});
connect(objectNodeId("heat"),application,"applied-in","Fourier's mathematical theory of heat conduction.", "https://digitalcollections.hkust.edu.hk/Detail/objects/b458351");

// V3 is compiled from the same authoritative seed as the existing universe.
// Existing node IDs and legacy exports are deliberately preserved.
const sourceRoot="https://github.com/Svyable/geek-to-me/blob/d60854060b8957f1693e6c11d3dbe87c9e3940c6/";
const objectKinds=new Map(atlasObjects.map(o=>[objectNodeId(o.id),o.kind]));
const graphKind=(n:UniverseNode):GraphKind=>{
  if(n.kind==="object"){const k=objectKinds.get(n.id);return k==="definition"?"definition":k==="theorem"?"theorem":"equation";}
  const mapping:Record<Exclude<NodeKind,"object">,GraphKind>={notation:"symbol",field:"field",person:"person",history:"event",experiment:"experiment","formal-evidence":"formalization",reading:"source",application:"application","open-problem":"conjecture",expression:"expression",meaning:"contextual-meaning"};
  return mapping[n.kind];
};
const graphNodes:GraphNode[]=[...nodes.values()].map(n=>({id:n.id,kind:graphKind(n),label:n.title,description:n.description,route:n.route,url:n.source,payloadRef:n.id}));
const kindById=new Map(graphNodes.map(n=>[n.id,n.kind]));
function semanticKind(edge:UniverseEdge):RelationshipKind{
  switch(edge.kind){
    case "references-definition":return kindById.get(edge.to)==="definition"?"defined_by":"references_component";
    case "references-notation":return "uses_symbol";
    case "in-field":return "in_field";
    case "curated-context":return "related_to";
    case "historical-context":case "person-context":return "historically_associated_with";
    case "illustrated-by":return "illustrated_by";
    case "formal-reference":return "formalized_as";
    case "reading-context":return "documented_by";
    case "applied-in":return "applied_in";
    case "frontier-context":return "frontier_context";
    case "catalogue-example":return "catalogue_example";
    case "contextual-meaning":return "contextual_meaning";
    case "illustrates-meaning":return "illustrates_meaning";
  }
}
const assertionByLegacyId=new Map<string,ReturnType<typeof makeRelationship>>();
const uniqueAssertions=new Map<string,ReturnType<typeof makeRelationship>>();
for(const edge of edges.values()){
  const kind=semanticKind(edge);
  const status:EvidenceStatus=edge.status==="upstream-formal-reference"?"upstream-reference":edge.kind==="illustrated-by"||edge.kind==="formal-reference"?"illustrative":edge.source?"sourced":"editorial";
  const assumptions=[edge.kind==="references-notation"?"Contextual notation only; shared glyphs do not imply equivalence.":edge.kind==="formal-reference"?"Existing representation; local example not replayed.":edge.kind==="applied-in"?"Application is subject to the mathematical model's scope.":"Recorded navigation relationship; no logical entailment asserted."];
  const catalogueEdge=["catalogue-example","contextual-meaning","illustrates-meaning"].includes(edge.kind);
  const origin=nodes.get(edge.from)?.route??"";
  const catalogueFile=origin.startsWith("/letter/")?"greekLetters.ts":origin.startsWith("/latin/")?"latinLetters.ts":"mathSymbols.ts";
  const dossierEdge=edge.kind==="frontier-context"||(edge.kind==="reading-context"&&edge.from.startsWith("open-problem:"));
  const symbolReading=edge.kind==="reading-context"&&origin.startsWith("/symbol/");
  const registryProvenance=symbolReading?{source:"https://github.com/Svyable/geek-to-me/blob/87b179ca1a1e1e0efdda24077f9cd96129c34a8a/src/data/mathSymbols.ts",locator:origin,description:"Authored background reading reference; not proof evidence."}:dossierEdge?{source:"https://github.com/Svyable/geek-to-me/blob/a588a725a98ca4c64801dc14a24f35d208a37fb8/src/data/frontierDossiers.ts",locator:edge.id,description:"Dated dossier's authored study context or subject classification; not proof evidence."}:catalogueEdge?{source:sourceRoot+"src/data/"+catalogueFile,locator:origin||edge.id,description:"Inherited catalogue entry; not individually verified."}:{source:sourceRoot+"src/data/mathUniverse.ts",locator:edge.id,description:"Pinned source registry."};
  if(catalogueEdge)assumptions.push("Lexical or editorial context only; not a proof or semantic equivalence.");
  const assertion=makeRelationship({from:edge.from,to:edge.to,kind,claim:edge.evidence,evidenceStatus:status,assumptions,provenance:[registryProvenance,...(edge.source?[{source:edge.source,locator:"Linked reference",description:edge.evidence}]:[])]},edge.kind);
  if(!uniqueAssertions.has(assertion.id))uniqueAssertions.set(assertion.id,assertion);
  assertionByLegacyId.set(edge.id,uniqueAssertions.get(assertion.id)!);
}
export const canonicalGraph=createGraph({schemaVersion:3,nodes:graphNodes,relationships:[...uniqueAssertions.values()]});
export function canonicalAssertion(legacyId:string){return assertionByLegacyId.get(legacyId);}
export function canonicalGraphSnapshot(){return canonicalGraph.data;}
export function graphObjectsForNotation(path:string){
  return canonicalGraph.incoming(notationId(path),"uses_symbol").map(e=>canonicalGraph.node(e.from)!).filter(n=>n.id.startsWith("object:"));
}
export function graphObjectNeighbors(id:string){
  const root=objectNodeId(id);
  const relevant=["defined_by","references_component","related_to"] as const;
  const direct=relevant.flatMap(k=>canonicalGraph.neighbors(root,k));
  const notation=canonicalGraph.neighbors(root,"uses_symbol").flatMap(n=>canonicalGraph.neighbors(n.id,"uses_symbol"));
  return [...new Set([...direct,...notation].filter(n=>n.id.startsWith("object:")&&n.id!==root).map(n=>n.id))];
}
export const universeNodes = [...nodes.values()];
export const universeEdges = [...edges.values()];
export const unresolvedUniverseReferences = unresolved;
export const universe = indexUniverse(universeNodes,universeEdges);
const normalizeSearch = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const readingMetadata = new Map(libraryEntries.map(entry=>[readingNodeId(entry.url),[entry.creator,entry.edition,entry.provider,entry.shelf].join(" ")]));
const searchIndex = universeNodes.map((node,order)=>({
  node,order,title:normalizeSearch(node.title),glyph:normalizeSearch(node.glyph??""),
  text:normalizeSearch([node.title,node.description,node.glyph??"",node.kind,readingMetadata.get(node.id)??""].join(" ")),
}));
/** Exact titles and symbols outrank incidental mentions; ties retain catalogue order. */
export function searchUniverse(query:string, kind?: NodeKind) {
  const normalized=normalizeSearch(query), terms=normalized.split(/\s+/).filter(Boolean);
  const candidates=searchIndex.filter(e=>(!kind||e.node.kind===kind)&&terms.every(term=>e.text.includes(term)));
  if(!normalized) return candidates.map(e=>e.node);
  const score=(e:typeof searchIndex[number])=>e.title===normalized||e.glyph===normalized?0:e.title.startsWith(normalized)?1:terms.every(t=>e.title.includes(t))?2:3;
  return candidates.sort((a,b)=>score(a)-score(b)||a.order-b.order).map(e=>e.node);
}
export function universeSnapshot() {
  return {schemaVersion:1,semantics:"Navigation graph; catalogue and sourced context do not establish logical dependencies or proofs.",nodes:universeNodes,edges:universeEdges,unresolvedReferences:unresolved};
}


/** An aggregate map is a view of recorded relationships, not invented topology.
 * Representatives are deterministic and bounded; the full directory remains available. */
export function summarizeUniverse(inputNodes: UniverseNode[], inputEdges: UniverseEdge[], sampleLimit = 5) {
  const indexed = indexUniverse(inputNodes, inputEdges);
  const groups = nodeKinds.map(kind => {
    const members = inputNodes.filter(n => n.kind === kind);
    const representatives = [...members].sort((a,b) =>
      indexed.incident.get(b.id)!.length - indexed.incident.get(a.id)!.length || a.id.localeCompare(b.id)
    ).slice(0, Math.max(0, sampleLimit));
    return {kind, count: members.length, representatives};
  });
  const pairs = new Map<string, {from: NodeKind; to: NodeKind; count: number}>();
  for (const edge of inputEdges) {
    const a = indexed.byId.get(edge.from)!.kind, b = indexed.byId.get(edge.to)!.kind;
    if (a === b) continue;
    const [from,to] = nodeKinds.indexOf(a) < nodeKinds.indexOf(b) ? [a,b] : [b,a];
    const id = from + "|" + to;
    const pair = pairs.get(id);
    if (pair) pair.count++; else pairs.set(id,{from,to,count:1});
  }
  return {groups, pairs:[...pairs.values()]};
}
export const universeOverview = summarizeUniverse(universeNodes, universeEdges);
