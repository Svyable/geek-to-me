import { describe,expect,it } from "vitest";
import { expressionNodeId, meaningNodeId, canonicalGraph,canonicalGraphSnapshot,canonicalAssertion,universeEdges,universeNodes,objectNodeId,notationId } from "./mathUniverse";
import { validateGraph,makeRelationship,createGraph,type GraphData } from "./knowledgeGraph";
describe("canonical mathematical investigation",()=>{
  const euler=objectNodeId("euler-identity"),pi=notationId("/letter/pi"),fourier=objectNodeId("fourier");
  it("preserves the complete existing universe and stable canonical assertions",()=>{
    const snapshot=canonicalGraphSnapshot();
    expect(snapshot.schemaVersion).toBe(3);
    expect(snapshot.nodes.map(n=>n.id)).toEqual(universeNodes.map(n=>n.id));
    expect(validateGraph(snapshot)).toEqual([]);
    expect(new Set(snapshot.relationships.map(e=>e.id)).size).toBe(snapshot.relationships.length);
    for(const legacy of universeEdges)expect(canonicalAssertion(legacy.id)).toBeDefined();
    expect(snapshot.relationships.some(e=>e.evidenceStatus==="certified")).toBe(false);
  });
  it("projects lexical examples into canonical editorial assertions, not mathematical equivalences",()=>{
    const alpha=notationId("/letter/alpha");
    const meaning=meaningNodeId("/letter/alpha","Geometry","α","Angle");
    const expression=expressionNodeId("sin(α) = a/c");
    expect(canonicalGraph.findPath(alpha,expression,{kinds:["contextual_meaning","illustrates_meaning"],direction:"outgoing"}).hops.length).toBeGreaterThan(0);
    expect(canonicalGraph.findPath(meaning,expression,{statuses:["certified"]}).status).toBe("not-found");
    const edge=canonicalGraph.outgoing(meaning,"illustrates_meaning")[0];
    expect(edge.evidenceStatus).toBe("editorial");
    expect(edge.provenance[0].source).toContain("greekLetters.ts");
    const invalid=makeRelationship({...edge,from:alpha},"wrong-subject");
    expect(invalid.from).not.toBe(invalid.to);
    expect(validateGraph({...canonicalGraphSnapshot(),relationships:[invalid]}).some(x=>x.includes("Invalid catalogue assertion"))).toBe(true);
  });
  it("follows contextual notation in the correct direction and identifies reverse traversal",()=>{
    const result=canonicalGraph.findPath(euler,pi,{kinds:["uses_symbol"],direction:"outgoing"});
    expect(result.status).toBe("found");
    expect(result.hops).toHaveLength(1);
    expect(result.hops[0].edge.kind).toBe("uses_symbol");
    expect(result.hops[0].reversed).toBe(false);
    expect(canonicalGraph.findPath(pi,euler,{kinds:["uses_symbol"],direction:"outgoing"}).status).toBe("not-found");
    expect(canonicalGraph.findPath(pi,euler,{kinds:["uses_symbol"],direction:"incoming"}).hops[0].reversed).toBe(true);
    expect(canonicalGraph.findPath(euler,fourier,{kinds:["uses_symbol"]}).hops).toHaveLength(2);
    expect(canonicalGraph.findPath(euler,pi,{statuses:["certified"]}).status).toBe("not-found");
  });
  it("reports bound exhaustion separately from no path and unknown entities",()=>{
    expect(canonicalGraph.findPath(euler,pi,{limit:1}).status).toBe("limit-reached");
    expect(canonicalGraph.findPath(euler,"absent").status).toBe("unknown-node");
    expect(canonicalGraph.findPath(euler,euler).hops).toEqual([]);
  });
  it("rejects unsupported reductions and duplicate assertion identities",()=>{
    const s=canonicalGraphSnapshot();
    const edge=makeRelationship({from:euler,to:fourier,kind:"reduces_to",claim:"unsupported reduction",assumptions:["unspecified direction"],provenance:s.relationships[0].provenance,evidenceStatus:"editorial"});
    const fixture:GraphData={...s,relationships:[edge]};
    expect(validateGraph(fixture).some(x=>x.includes("Reduction direction"))).toBe(true);
    expect(()=>createGraph(fixture)).toThrow(/Logical claim lacks qualified evidence/);
    expect(()=>createGraph({...s,relationships:[s.relationships[0],s.relationships[0]]})).toThrow(/Duplicate relationship/);
  });
});
