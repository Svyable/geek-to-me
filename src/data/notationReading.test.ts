import {describe,expect,it} from "vitest";
import {mathSymbols} from "./mathSymbols";
import {canonicalGraph,canonicalAssertion,notationId,readingNodeId,universe,universeEdges} from "./mathUniverse";
describe("notation reading paths",()=>{
  it("indexes every explicit reading reference without upgrading it to proof",()=>{
    const symbols=mathSymbols.filter(s=>s.references?.length);
    expect(symbols.length).toBeGreaterThanOrEqual(6);
    for(const s of symbols) for(const ref of s.references!) {
      const from=notationId("/symbol/"+s.slug),to=readingNodeId(ref.url);
      expect(universe.byId.get(to)?.source).toBe(ref.url);
      const edge=universeEdges.find(e=>e.from===from&&e.to===to&&e.kind==="reading-context")!;
      expect(edge.status).toBe("source-linked");
      expect(edge.source).toBe(ref.url);
      expect(canonicalAssertion(edge.id)?.kind).toBe("documented_by");
      expect(canonicalAssertion(edge.id)?.evidenceStatus).toBe("sourced");
      expect(universe.journey(from,to,"sourced")?.ids).toEqual([from,to]);
      expect(canonicalGraph.findPath(from,to,{statuses:["certified"]}).status).toBe("not-found");
    }
  });
  it("shares the topology reading hub without asserting equivalence",()=>{
    const cup=notationId("/symbol/cup-product"),cap=notationId("/symbol/cap-product");
    const route=universe.journey(cup,cap,"sourced");
    expect(route?.ids).toEqual([cup,readingNodeId("https://pi.math.cornell.edu/~hatcher/AT/ATpage.html"),cap]);
  });
});
