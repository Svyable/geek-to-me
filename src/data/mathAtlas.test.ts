import { describe, expect, it } from "vitest";
import { atlasObjects, atlasObject, atlasForReference, atlasNeighbors, atlasPath, atlasLenses, readAtlasLens } from "@/data/mathAtlas";
import { anatomyEquations } from "@/data/equationAnatomy";
import { leanEquations } from "@/data/leanEquations";
import { latinLetters } from "@/data/latinLetters";
import { greekLetters } from "@/data/greekLetters";
import { allMathSymbols } from "@/data/mathSymbols";
describe("mathematical atlas", () => {
  it("covers the entire workshop and resolves every linked reference", () => {
    expect(atlasObjects).toHaveLength(anatomyEquations.length);
    expect(new Set(atlasObjects.map(item=>item.id)).size).toBe(atlasObjects.length);
    for(const item of atlasObjects) {
      expect(atlasObject(item.id)).toBe(item);
      expect(item.scope?.trim().length).toBeGreaterThan(0);
      expect(anatomyEquations.some(specimen=>specimen.id===item.specimenId)).toBe(true);
      if(item.proofKey)expect(leanEquations[item.proofKey]).toBeDefined();
      for(const ref of item.references) {
        const slug=ref.path.split("/").pop();
        const entries=ref.path.startsWith("/latin/")?latinLetters:ref.path.startsWith("/letter/")?greekLetters:allMathSymbols;
        expect(entries.some(entry=>entry.slug===slug),ref.path).toBe(true);
        expect(atlasForReference(ref.path)).toContain(item);
      }
      for(const id of [...item.related,...item.definitions])expect(atlasObject(id)).toBeDefined();
      for(const neighbor of atlasNeighbors(item.id))expect(atlasNeighbors(neighbor.id)).toContain(item);
      for(const source of [...item.history,...item.people])expect(new URL(source.source).protocol).toBe("https:");
    }
  });
  it("connects Euler, Fourier, heat, and the growth theorem's definitions", () => {
    expect(atlasNeighbors("euler-identity").map(x=>x.id)).toContain("fourier");
    expect(atlasNeighbors("fourier").map(x=>x.id)).toContain("heat");
    expect(atlasNeighbors("growth-theorem").map(x=>x.id)).toContain("dominating-number");
    expect(atlasObject("euler-identity")?.history.length).toBeGreaterThan(0);
    expect(atlasObject("mass-energy")?.history.length).toBeGreaterThan(0);
    expect(atlasObject("heat")?.experiment).toBe("heat-spectrum");
    expect(atlasObject("fourier")?.experiment).toBe("fourier-series");
  });
  it("connects the Gaussian, real-line heat kernel and Brownian marginal", () => {
    expect(atlasObjects.length).toBeGreaterThanOrEqual(20);
    expect(atlasNeighbors("heat").map(x=>x.id)).toContain("real-line-heat-kernel");
    expect(atlasNeighbors("real-line-heat-kernel").map(x=>x.id)).toContain("standard-normal-density");
    expect(atlasNeighbors("real-line-heat-kernel").map(x=>x.id)).toContain("brownian-marginal");
    for(const id of ["standard-normal-density","real-line-heat-kernel","brownian-marginal"])expect(atlasObject(id)?.experiment).toBe("diffusion-bridge");
  });
  it("connects the deterministic chaos objects and stochastic contrast", () => {
    for(const id of ["logistic-map","logistic-fixed-point","logistic-lyapunov"])expect(atlasObject(id)?.experiment).toBe("chaos-lab");
    expect(atlasNeighbors("logistic-map").map(x=>x.id)).toEqual(expect.arrayContaining(["logistic-fixed-point","logistic-lyapunov","brownian-marginal"]));
  });
  it("exposes all six foundation objects with history, people and experiments", () => {
    for(const id of ["pythagorean-theorem","euclidean-algorithm","completing-square","fundamental-calculus","euler-prime-product","cantor-diagonal"]){
      const o=atlasObject(id);expect(o?.experiment).toBe("foundations");expect(o?.history.length).toBeGreaterThan(0);expect(o?.people.length).toBeGreaterThan(0);
    }
    expect(atlasNeighbors("cantor-diagonal").map(o=>o.id)).toContain("dominating-number");
  });
  it("exposes the formerly missing physics and research experiments", () => {
    for(const id of ["mass-energy","gravitation","gauss","ampere","faraday","boltzmann","euler-lagrange","schrodinger","einstein-field"]){const o=atlasObject(id);expect(o?.experiment).toBe("physics-lab");expect(o?.history.length).toBeGreaterThan(0);}
    for(const id of ["maximum-modulus","eventual-domination","dominating-number"])expect(atlasObject(id)?.experiment).toBe("research-lab");
  });
  it("covers every current atlas object with a linked experiment", () => {
    expect(atlasObjects.filter(o=>!o.experiment)).toEqual([]);
    expect(atlasObject("growth-theorem")?.experiment).toBe("growth-witness");
    expect(atlasObject("comparison-514")?.experiment).toBe("growth-witness");
  });
  it("round trips the five shareable lens links", () => {
    for(const lens of atlasLenses)expect(readAtlasLens(new URL(atlasPath("euler-identity",lens),"https://example.org").searchParams.get("lens"))).toBe(lens);
    expect(readAtlasLens("invalid")).toBe("anatomy");
    expect(atlasObject("invalid")).toBeUndefined();
    expect(atlasForReference("/unknown")).toEqual([]);
  });
});
