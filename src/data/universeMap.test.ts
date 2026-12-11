import {describe,it,expect} from "vitest";
import {canonicalGraph,objectNodeId,notationId} from "./mathUniverse";
import {buildUniverseMap,readMapDepth,readMapEvidence} from "./universeMap";
import {makeRelationship,createGraph,type GraphNode,type Relationship} from "./knowledgeGraph";
const root=objectNodeId("euler-identity");
describe("multiscale universe map",()=>{
  it("maps only recorded graph relationships and respects depth, node budget and filters",()=>{
    const result=buildUniverseMap(canonicalGraph,root,3,"sourced",12);
    expect(result.vertices[0]).toEqual({id:root,depth:0});
    expect(result.vertices.length).toBeLessThanOrEqual(37);
    const seen=new Map(result.vertices.map(v=>[v.id,v]));
    expect(seen.size).toBe(result.vertices.length);
    for(const v of result.vertices.slice(1)){
      expect(seen.get(v.parent!)?.depth).toBe(v.depth-1);
      expect(canonicalGraph.relationship(v.edge!.id)).toBe(v.edge);
      expect([v.edge!.from,v.edge!.to]).toContain(v.id);
      expect([v.edge!.from,v.edge!.to]).toContain(v.parent);
      expect(["sourced","upstream-reference","certified"]).toContain(v.edge!.evidenceStatus);
    }
    expect(buildUniverseMap(canonicalGraph,root,1,"all",24).vertices.some(v=>v.id===notationId("/letter/pi"))).toBe(true);
    expect(buildUniverseMap(canonicalGraph,"missing",3).vertices).toEqual([]);
  });
  it("reports omitted candidates, never draws skipped branches as if explored, and stays bounded",()=>{
    const ids=["root","a","b","c","z"];
    const nodes:GraphNode[]=ids.map(id=>({id,kind:"equation",label:id,payloadRef:id}));
    const edge=(from:string,to:string):Relationship=>makeRelationship({from,to,kind:"related_to",claim:"fixture",assumptions:["test only"],provenance:[{source:"https://example.org",locator:"test",description:"fixture"}],evidenceStatus:"editorial"});
    const graph=createGraph({schemaVersion:3,nodes,relationships:[edge("root","a"),edge("root","b"),edge("root","c"),edge("a","b"),edge("c","z")]});
    const map=buildUniverseMap(graph,"root",3,"all",1);
    expect(map.vertices.map(v=>v.id)).toEqual(["root","a"]);
    expect(map.omittedByRing).toEqual([2,0,0]);
    expect(map.truncated).toBe(true);
    expect(buildUniverseMap(graph,"root",3,"formal").vertices).toHaveLength(1);
    expect(readMapDepth("99")).toBe(1);expect(readMapDepth("3")).toBe(3);
    expect(readMapEvidence("bad")).toBe("all");
  });
});
