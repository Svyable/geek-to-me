import { atlasObject, atlasObjects } from "./mathAtlas";
import { libraryEntries } from "./mathLibrary";

export type AtlasRelation = { from: string; to: string; kind: "definition-reference" | "curated-context" | "shared-notation"; evidence: string[] };

/** These are catalogue relationships, not a certified proof-dependency graph. */
export const atlasRelations: AtlasRelation[] = [
  ...atlasObjects.flatMap(o => o.definitions.map(to => ({from:o.id,to,kind:"definition-reference" as const,evidence:["Authored workshop component reference"]}))),
  ...atlasObjects.flatMap(o => o.related.map(to => ({from:o.id,to,kind:"curated-context" as const,evidence:["Authored Atlas context link"]}))),
  ...atlasObjects.flatMap((o,i) => atlasObjects.slice(i+1).flatMap(other => {
    const shared=o.references.filter(ref=>other.references.some(candidate=>candidate.path===ref.path)).map(ref=>ref.path);
    return shared.length ? [{from:o.id,to:other.id,kind:"shared-notation" as const,evidence:shared}] : [];
  })),
];

export function relationsBetween(a:string,b:string) {
  return atlasRelations.filter(e=>(e.from===a&&e.to===b)||(e.from===b&&e.to===a));
}

export { readingRelations, type ReadingRelation } from "./readingSeed";
import { readingRelations } from "./readingSeed";
export function readingsForObject(id:string) {
  return readingRelations.filter(e=>e.objectId===id).flatMap(relation=>{
    const entry=libraryEntries.find(e=>e.url===relation.url);
    return entry?[{relation,entry}]:[];
  });
}
export function objectsForReading(url:string) {
  return readingRelations.filter(e=>e.url===url).flatMap(relation=>{
    const object=atlasObject(relation.objectId);
    return object?[{relation,object}]:[];
  });
}
export function graphSnapshot() {
  return {schemaVersion:1, semantics:"Catalogue associations, not proof dependencies", objects:atlasObjects.map(o=>({id:o.id,name:o.name,field:o.field,latex:o.latex,kind:o.kind,scope:o.scope})), readings:libraryEntries, relations:atlasRelations, readingRelations};
}
