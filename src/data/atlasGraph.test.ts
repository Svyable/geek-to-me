import {describe,expect,it} from "vitest";
import {atlasRelations,relationsBetween,readingRelations,readingsForObject,objectsForReading,graphSnapshot} from "@/data/atlasGraph";
import {atlasObjects,atlasObject,atlasNeighbors} from "@/data/mathAtlas";
import {libraryEntries} from "@/data/mathLibrary";
describe("atlas catalogue graph",()=>{
  it("preserves every existing neighbor with explicit non-proof relationship evidence",()=>{
    for(const o of atlasObjects) for(const neighbor of atlasNeighbors(o.id)) expect(relationsBetween(o.id,neighbor.id).length).toBeGreaterThan(0);
    for(const e of atlasRelations){expect(atlasObject(e.from)).toBeDefined();expect(atlasObject(e.to)).toBeDefined();expect(e.from).not.toBe(e.to);expect(e.evidence.length).toBeGreaterThan(0);}
  });
  it("resolves all reading edges in both directions",()=>{
    expect(new Set(readingRelations.map(e=>e.objectId+e.url)).size).toBe(readingRelations.length);
    for(const e of readingRelations){expect(atlasObject(e.objectId)).toBeDefined();expect(libraryEntries.some(b=>b.url===e.url)).toBe(true);expect(readingsForObject(e.objectId).some(x=>x.entry.url===e.url)).toBe(true);expect(objectsForReading(e.url).some(x=>x.object.id===e.objectId)).toBe(true);}
    expect(readingsForObject("unknown")).toEqual([]);
  });
  it("exports a versioned self-contained snapshot",()=>{
    const s=JSON.parse(JSON.stringify(graphSnapshot()));
    expect(s.schemaVersion).toBe(1);expect(s.objects).toHaveLength(atlasObjects.length);expect(s.readings).toHaveLength(libraryEntries.length);expect(s.semantics).toContain("not proof dependencies");
  });
});
