import {describe,it,expect} from "vitest";
import {disciplineAtlas,disciplineDirectory,compareDisciplines} from "./disciplineAtlas";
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

describe("cross-discipline comparison",()=>{
  it("matches precisely the intersection of recorded projections and preserves both evidence paths",()=>{
    const fields=disciplineDirectory.filter(d=>d.objects>0);
    expect(fields.length).toBeGreaterThan(1);
    let hasOverlap=false;
    for(const a of fields)for(const b of fields){
      if(a.node.id===b.node.id)continue;
      const left=disciplineAtlas(a.node.id)!,right=disciplineAtlas(b.node.id)!;
      const ids=(f:typeof left)=>new Set([...f.members.map(m=>m.node.id),...f.groups.flatMap(g=>g.resources.map(r=>r.node.id))]);
      const l=ids(left),r=ids(right),expected=[...l].filter(id=>r.has(id)).sort();
      const result=compareDisciplines(a.node.id,b.node.id)!;
      expect(result.shared.map(s=>s.node.id).sort()).toEqual(expected);
      expect(result.leftOnly).toBe(l.size-expected.length);
      expect(result.rightOnly).toBe(r.size-expected.length);
      if(expected.length)hasOverlap=true;
      for(const s of result.shared){
        for(const side of [s.left,s.right]){
          expect(side.node.id).toBe(s.node.id);
          expect(Boolean(side.member)!==Boolean(side.resource)).toBe(true);
          const assertions=side.member?[side.member.assertion]:side.resource!.via.map(v=>v.assertion);
          for(const assertion of assertions)expect(canonicalGraph.relationship(assertion.id)).toBe(assertion);
        }
      }
    }
    expect(hasOverlap).toBe(true);
    expect(compareDisciplines(fields[0].node.id,fields[0].node.id)).toBeUndefined();
    expect(compareDisciplines(fields[0].node.id,"missing")).toBeUndefined();
  });
});
