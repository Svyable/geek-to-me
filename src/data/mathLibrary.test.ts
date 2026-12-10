import { describe, expect, it } from "vitest";
import { libraryEntries, libraryShelves, searchLibrary } from "@/data/mathLibrary";
describe("mathematics library", () => {
  it("has unique links and complete metadata", () => {
    expect(new Set(libraryEntries.map(e=>e.url)).size).toBe(libraryEntries.length);
    for (const e of libraryEntries) {
      expect(libraryShelves).toContain(e.shelf);
      expect(Object.values(e).every(v=>typeof v==="string" && v.trim().length>0)).toBe(true);
      expect(new URL(e.url).protocol).toBe("https:");
    }
  });
  it("preserves the expanded source families and distinguishes chapters from books", () => {
    expect(libraryEntries.filter(e=>e.shelf==="Reference chapters")).toHaveLength(36);
    expect(libraryEntries.filter(e=>e.shelf==="Open textbooks").length).toBeGreaterThanOrEqual(19);
    expect(libraryEntries.length).toBeGreaterThanOrEqual(100);
    expect(searchLibrary("Galois","Rare books & manuscripts").some(e=>e.creator==="Évariste Galois")).toBe(true);
    expect(searchLibrary("zeta","Reference chapters").map(e=>e.url)).toEqual(["https://dlmf.nist.gov/25"]);
  });
  it("catalogues seven course landing pages separately from textbooks", () => {
    expect(libraryEntries.filter(e=>e.shelf==="Open courses")).toHaveLength(7);
    expect(searchLibrary("nonlinear dynamics","Open courses").map(e=>e.url)).toEqual(["https://ocw.mit.edu/courses/18-353j-nonlinear-dynamics-i-chaos-fall-2012/"]);
    expect(searchLibrary("theorem proving in lean 4","Formal mathematics").some(e=>e.url==="https://lean-lang.org/theorem_proving_in_lean4/index.html")).toBe(true);
  });
  it("searches accent-insensitively and filters shelves", () => {
    expect(searchLibrary("THEORIE chaleur").some(e=>e.creator==="Joseph Fourier")).toBe(true);
    expect(searchLibrary("Newton", "Rare books & manuscripts")).toHaveLength(2);
    expect(searchLibrary("Newton", "Formal mathematics")).toEqual([]);
    expect(searchLibrary("")).toHaveLength(libraryEntries.length);
    expect(searchLibrary("formal conjectures").some(e=>e.creator==="Svyable")).toBe(true);
  });
});

describe("historical and research reading",()=>{
  it("preserves the distinction between original papers, translations and collection indexes",()=>{
    expect(searchLibrary("Noether").some(e=>e.url==="https://arxiv.org/abs/physics/0503066"&&e.edition.includes("translation"))).toBe(true);
    expect(searchLibrary("Hilbert mathematical problems").some(e=>e.url==="https://www.gutenberg.org/ebooks/71655")).toBe(true);
    expect(searchLibrary("measure theory","Open textbooks").some(e=>e.creator==="Terence Tao")).toBe(true);
  });
});

describe("advanced study shelf",()=>{
  it("finds direct computational, analytic and formal learning resources",()=>{
    expect(searchLibrary("fundamentals numerical computation").some(e=>e.url==="https://fncbook.com/")).toBe(true);
    expect(searchLibrary("functional analysis lecture").some(e=>e.provider==="MIT OpenCourseWare")).toBe(true);
    expect(searchLibrary("mathematics in lean","Formal mathematics").some(e=>e.url==="https://leanprover-community.github.io/mathematics_in_lean/")).toBe(true);
    expect(searchLibrary("propositions proofs","Formal mathematics").some(e=>e.edition.includes("chapter"))).toBe(true);
  });
});
