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
  it("searches accent-insensitively and filters shelves", () => {
    expect(searchLibrary("THEORIE chaleur").some(e=>e.creator==="Joseph Fourier")).toBe(true);
    expect(searchLibrary("Newton", "Rare books & manuscripts")).toHaveLength(2);
    expect(searchLibrary("Newton", "Formal mathematics")).toEqual([]);
    expect(searchLibrary("")).toHaveLength(libraryEntries.length);
    expect(searchLibrary("formal conjectures").some(e=>e.creator==="Svyable")).toBe(true);
  });
});
