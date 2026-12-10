import { describe, expect, it } from "vitest";
import { atlasObjects, atlasObject, atlasForReference, atlasPath, atlasLenses, readAtlasLens } from "@/data/mathAtlas";
import { anatomyEquations } from "@/data/equationAnatomy";
import { leanEquations } from "@/data/leanEquations";
import { latinLetters } from "@/data/latinLetters";
import { greekLetters } from "@/data/greekLetters";
describe("mathematical atlas", () => {
  it("keeps stable IDs and resolves every linked specimen, proof and notation reference", () => {
    expect(new Set(atlasObjects.map(item=>item.id)).size).toBe(atlasObjects.length);
    for(const item of atlasObjects) {
      expect(atlasObject(item.id)).toBe(item);
      expect(anatomyEquations.some(specimen=>specimen.id===item.specimenId)).toBe(true);
      expect(leanEquations[item.proofKey]).toBeDefined();
      expect(item.history.length).toBeGreaterThan(0);
      expect(item.people.length).toBeGreaterThan(0);
      for(const ref of item.references) {
        const slug=ref.path.split("/").pop();
        expect(ref.path.startsWith("/latin/") ? latinLetters.some(entry=>entry.slug===slug) : greekLetters.some(entry=>entry.slug===slug)).toBe(true);
        expect(atlasForReference(ref.path)).toContain(item);
      }
      for(const source of [...item.history,...item.people]) expect(new URL(source.source).protocol).toBe("https:");
    }
  });
  it("round trips each of the five shareable lens links", () => {
    for(const lens of atlasLenses) expect(readAtlasLens(new URL(atlasPath("euler-identity",lens),"https://example.org").searchParams.get("lens"))).toBe(lens);
    expect(readAtlasLens("invalid")).toBe("anatomy");
    expect(atlasObject("invalid")).toBeUndefined();
    expect(atlasForReference("/unknown")).toEqual([]);
  });
});
