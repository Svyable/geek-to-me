import { allMathSymbols } from "@/data/mathSymbols";
import { greekLetters } from "@/data/greekLetters";
import { latinLetters } from "@/data/latinLetters";
import { ontology } from "@/data/ontology";

export type Kind = "symbol" | "letter" | "latin";
export interface Meaning { domain: string; meaning: string; example?: string; }
export interface Formula { text: string; title: string; description: string; roles: {glyph:string;meaning:string}[]; }
export interface AtlasNode {
  id: string; kind: Kind; slug: string; glyph: string; name: string;
  domain: string; description: string; meanings: Meaning[]; aliases: string[];
  formulas: Formula[]; related: string[];
}
export interface AtlasEdge { from: string; to: string; type: "catalogue-related" | "shared-glyph" | "shared-expression"; }
const unique = (s: string[]) => [...new Set(s.filter(Boolean))];
export const nodes: AtlasNode[] = [
  ...allMathSymbols.map(s => ({id:"symbol/"+s.slug,kind:"symbol" as const,slug:s.slug,glyph:s.char,name:s.name,domain:s.category,description:s.description,meanings:s.typicalUses.map(meaning=>({domain:s.category,meaning})),aliases:unique([s.char,s.latexCode??"",...(s.altForms??[]),s.unicodeName,...s.domainTags]),formulas:s.equations.map(e=>({text:e.equation,title:e.name,description:e.description,roles:e.symbols.map(r=>({glyph:r.symbol,meaning:r.meaning}))})),related:s.relatedSymbols})),
  ...greekLetters.map(s => ({id:"letter/"+s.slug,kind:"letter" as const,slug:s.slug,glyph:s.lowerChar,name:s.nameEn,domain:"Greek Alphabet",description:s.description,meanings:s.stemUsageTable.map(r=>({domain:r.field,meaning:r.meaning,example:r.formula})),aliases:unique([s.lowerChar,s.upperChar,s.latexCode,s.variants??"",...s.domainTags]),formulas:s.equationBreakdowns.map(e=>({text:e.equation,title:"",description:e.description,roles:e.symbols.map(r=>({glyph:r.symbol,meaning:r.meaning}))})),related:s.relatedSymbols.map(r=>r.slug)})),
  ...latinLetters.map(s => ({id:"latin/"+s.slug,kind:"latin" as const,slug:s.slug,glyph:s.lower,name:s.name,domain:s.category,description:s.description,meanings:s.uses.map(u=>({domain:u.domain,meaning:u.meaning,example:u.example})),aliases:unique([s.lower,s.upper,...(s.variants??[]),s.codes.lower.latex??"",s.codes.upper.latex??""]),formulas:s.equations.map(e=>({text:e.equation,title:e.name,description:e.description,roles:e.symbols.map(r=>({glyph:r.symbol,meaning:r.meaning}))})),related:s.relatedSymbols})),
];
const byId = new Map(nodes.map(n=>[n.id,n]));
const bySlug = new Map<string,AtlasNode[]>();
const byGlyph = new Map<string,AtlasNode[]>();
export interface Expression { id:string; text:string; occurrences:{entryId:string;formula:Formula}[]; }
// Exact expression strings, not semantic equivalence or symbolic normalization.
const expressionMap=new Map<string,Expression>();
for(const n of nodes){
  bySlug.set(n.slug,[...(bySlug.get(n.slug)??[]),n]);
  byGlyph.set(n.glyph,[...(byGlyph.get(n.glyph)??[]),n]);
  for(const f of n.formulas){
    if(!f.text.trim())continue;
    const x=expressionMap.get(f.text)??{id:"expression:"+f.text,text:f.text,occurrences:[]};
    x.occurrences.push({entryId:n.id,formula:f});
    expressionMap.set(f.text,x);
  }
}
export const expressions=[...expressionMap.values()];
const edgeMap = new Map<string,AtlasEdge>();
function edge(from:string,to:string,type:AtlasEdge["type"]){
  if(from===to || !byId.has(from)||!byId.has(to))return;
  const [a,b]=[from,to].sort();
  edgeMap.set(JSON.stringify([a,b,type]),{from:a,to:b,type});
}
export const unresolvedReferences:{from:string;slug:string;reason:"ambiguous"|"missing"}[]=[];
for(const n of nodes){
  for(const slug of n.related) {
    const candidates=bySlug.get(slug)??[];
    if(candidates.length===1)edge(n.id,candidates[0].id,"catalogue-related");
    else unresolvedReferences.push({from:n.id,slug,reason:candidates.length?"ambiguous":"missing"});
  }
  for(const other of byGlyph.get(n.glyph)??[])edge(n.id,other.id,"shared-glyph");
}
for(const x of expressions){
  const ids=unique(x.occurrences.map(o=>o.entryId));
  for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)edge(ids[i],ids[j],"shared-expression");
}
export const edges=[...edgeMap.values()];
const adjacency = new Map<string, {node:AtlasNode;types:AtlasEdge["type"][]}[]>();
for(const e of edges){
  for(const [from,to] of [[e.from,e.to],[e.to,e.from]]) {
    const list=adjacency.get(from)??[];
    const existing=list.find(x=>x.node.id===to);
    if(existing)existing.types.push(e.type);
    else list.push({node:byId.get(to)!,types:[e.type]});
    adjacency.set(from,list);
  }
}
export const getNode=(id:string)=>byId.get(id);
export const neighbors=(id:string)=>adjacency.get(id)??[];
export const glyphEntries=(glyph:string)=>nodes.filter(n=>n.glyph===glyph||n.aliases.includes(glyph));
const normalize=(s:string)=>s.trim().toLowerCase();
export function searchAtlas(query:string,kind:Kind|"all"="all"){
  const q=normalize(query);
  return nodes.filter(n=>kind==="all"||n.kind===kind).map(n=>{
    const name=normalize(n.name), aliases=n.aliases.map(normalize);
    const score=!q?1:name===q||n.glyph===query.trim()?100:aliases.includes(q)?90:name.startsWith(q)?75:name.includes(q)?65:aliases.some(a=>a.includes(q))?50:normalize(n.domain).includes(q)?35:normalize(n.meanings.map(m=>m.meaning+" "+m.domain).join(" ")).includes(q)?25:normalize(n.description).includes(q)?10:0;
    return {node:n,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.node.name.localeCompare(b.node.name)||a.node.id.localeCompare(b.node.id)).map(x=>x.node);
}
export function searchExpressions(query:string){
  const q=normalize(query);
  return expressions.filter(x=>!q||normalize(x.text).includes(q)||x.occurrences.some(o=>normalize(o.formula.title+" "+o.formula.description+" "+o.formula.roles.map(r=>r.glyph+" "+r.meaning).join(" ")).includes(q)));
}
export function shortestPath(start:string,end:string):string[]|null{
  if(!byId.has(start)||!byId.has(end))return null;
  const queue=[start],prev=new Map<string,string|null>([[start,null]]);
  for(let i=0;i<queue.length;i++){
    const id=queue[i];if(id===end){const path:string[]=[];let p:string|null=id;while(p!==null){path.unshift(p);p=prev.get(p)??null;}return path;}
    for(const {node} of neighbors(id))if(!prev.has(node.id)){prev.set(node.id,id);queue.push(node.id);}
  }
  return null;
}
export function atlasExport(){
  return {schemaVersion:1,source:"Geek to Me inherited catalogue; entries have not all been independently fact-checked",edgeSemantics:{"catalogue-related":"Inherited cross-reference, undirected; not a theorem dependency","shared-glyph":"Same displayed glyph, not semantic equivalence","shared-expression":"Exact expression text appears in both entries, not equivalence of interpretations"},nodes,edges,expressions,ontology,unresolvedReferences};
}
