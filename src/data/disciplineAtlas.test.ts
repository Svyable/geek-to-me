import {describe,it,expect} from "vitest";
import {disciplineAtlas,disciplineDirectory} from "./disciplineAtlas";
import {canonicalGraph,objectNodeId,universe,universeNodes} from "./mathUniverse";
import {atlasObjects} from "./atlasSeed";
describe("discipline atlas projections",()=>{
  it("covers all field nodes and preserves every object's recorded classification",()=>{
    expect(disciplineDirectory.map(d=>d.node.id).sort()).toEqual(universeNodes.filter(n=>n.kind==="field").map(n=>n.id).sort());
    for(const object of atlasObjects){
      const field=disciplineAtlas("field:"+object.field)!;
      expect(field.members.some(m=>m.node.id===objectNodeId(object.id)&&m.assertion.kind==="in_field")).toBe(true);
    }
    expect(disciplineAtlas("missing")).toBeUndefined();
    expect(disciplineAtlas(objectNodeId("euler-identity"))).toBeUndefined();
  });
  it("distinguishes direct membership from deduplicated resources and retains real assertions",()=>{
    for(const entry of disciplineDirectory){
      const field=disciplineAtlas(entry.node.id)!;
      const memberIds=new Set(field.members.map(m=>m.node.id));
      expect(memberIds.size).toBe(field.members.length);
      for(const m of field.members){
        expect(m.assertion.from).toBe(m.node.id);
        expect(m.assertion.to).toBe(field.field.id);
        expect(canonicalGraph.relationship(m.assertion.id)).toBe(m.assertion);
      }
      const resources=field.groups.flatMap(g=>g.resources);
      expect(new Set(resources.map(r=>r.node.id)).size).toBe(entry.resources);
      for(const resource of resources){
        expect(memberIds.has(resource.node.id)).toBe(false);
        expect(resource.via.length).toBeGreaterThan(0);
        for(const via of resource.via){
          expect(memberIds.has(via.memberId)).toBe(true);
          expect([via.assertion.from,via.assertion.to]).toContain(via.memberId);
          expect([via.assertion.from,via.assertion.to]).toContain(resource.node.id);
          expect(canonicalGraph.relationship(via.assertion.id)).toBe(via.assertion);
        }
      }
    }
    const euler=atlasObjects.find(o=>o.id==="euler-identity")!;
    const field=disciplineAtlas("field:"+euler.field)!;
    expect(field.groups.flatMap(g=>g.resources).some(r=>r.node.kind==="experiment")).toBe(true);
  });
});
