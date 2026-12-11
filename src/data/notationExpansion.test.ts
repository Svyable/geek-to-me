import { describe, expect, it } from "vitest";
import { mathSymbols, allMathSymbols, getSymbolBySlug } from "./mathSymbols";
import { canonicalGraph, expressionNodeId, notationId, searchUniverse, universe } from "./mathUniverse";

const additions = [
  {
    "slug": "cup-product",
    "char": "⌣"
  },
  {
    "slug": "cap-product",
    "char": "⌢"
  },
  {
    "slug": "indexed-direct-sum",
    "char": "⨁"
  },
  {
    "slug": "indexed-tensor-product",
    "char": "⨂"
  },
  {
    "slug": "norm-delimiter",
    "char": "‖"
  },
  {
    "slug": "indicator-function",
    "char": "𝟙"
  },
  {"slug":"function-restriction","char":"↾"},
  {"slug":"indexed-disjoint-union","char":"⨿"},
  {"slug":"perpendicular-independence","char":"⟂"}
];
describe("context-qualified notation expansion", () => {
  for (const { slug, char } of additions) {
    it("integrates " + slug + " without duplicate glyphs or identities", () => {
      const symbol = getSymbolBySlug(slug)!;
      expect(symbol.char).toBe(char);
      expect(mathSymbols.filter(s => s.slug === slug)).toHaveLength(1);
      expect(allMathSymbols.filter(s => s.char === char)).toHaveLength(1);
      expect(symbol.htmlEntity).toBe("&#x" + char.codePointAt(0)!.toString(16).toUpperCase() + ";");
      expect(symbol.references?.length).toBeGreaterThan(0);
      expect(symbol.references?.every(r => new URL(r.url).protocol === "https:")).toBe(true);
      expect(symbol.confusionWarning).toBeTruthy();
      for (const related of symbol.relatedSymbols) expect(getSymbolBySlug(related)).toBeDefined();
      const id = notationId("/symbol/" + slug);
      expect(universe.byId.has(id)).toBe(true);
      expect(searchUniverse(char, "notation").some(n => n.id === id)).toBe(true);
      for (const example of symbol.equations) {
        const target = expressionNodeId(example.equation);
        expect(universe.neighbors(id).some(n => n.node.id === target && n.edges.some(e => e.kind === "catalogue-example" && e.status === "catalogue"))).toBe(true);
        expect(canonicalGraph.findPath(id, target, {statuses:["certified"]}).status).toBe("not-found");
      }
    });
  }
});

 it("distinguishes exterior multiplication from logical conjunction in search and graph", () => {
  const wedge = getSymbolBySlug("exterior-product")!;
  expect(wedge.char).toBe(getSymbolBySlug("logical-and")!.char);
  expect(mathSymbols.filter(s => s.slug === wedge.slug)).toHaveLength(1);
  expect(wedge.references?.length).toBeGreaterThan(0);
  for (const related of wedge.relatedSymbols) expect(getSymbolBySlug(related)).toBeDefined();
  const id = notationId("/symbol/exterior-product");
  expect(searchUniverse("∧", "notation").map(n => n.id)).toEqual(expect.arrayContaining([id, notationId("/symbol/logical-and")]));
  const target = expressionNodeId(wedge.equations[0].equation);
  expect(universe.neighbors(id).some(n => n.node.id === target && n.edges.some(e => e.status === "catalogue"))).toBe(true);
  expect(canonicalGraph.findPath(id,target,{statuses:["certified"]}).status).toBe("not-found");
 });
