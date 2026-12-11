import { describe, expect, it } from "vitest";
import { getSymbolBySlug } from "./mathSymbols";
import { canonicalGraph, expressionNodeId, notationId, searchUniverse, universe } from "./mathUniverse";
describe("Hodge star context", () => {
  it("keeps the Hodge star distinct from the generic star operator", () => {
    const s = getSymbolBySlug("hodge-star")!;
    expect(s.char).toBe(getSymbolBySlug("star-operator")!.char);
    expect(s.slug).not.toBe("star-operator");
    expect(searchUniverse("Hodge star", "notation").some(n => n.id === notationId("/symbol/hodge-star"))).toBe(true);
    for (const slug of s.relatedSymbols) expect(getSymbolBySlug(slug)).toBeDefined();
    for (const ex of s.equations) {
      const id = notationId("/symbol/hodge-star"), target = expressionNodeId(ex.equation);
      expect(universe.neighbors(id).some(n => n.node.id === target && n.edges.some(e => e.kind === "catalogue-example"))).toBe(true);
      expect(canonicalGraph.findPath(id,target,{statuses:["certified"]}).status).toBe("not-found");
    }
  });
});
