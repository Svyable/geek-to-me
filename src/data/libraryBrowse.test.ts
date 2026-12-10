import { describe, expect, it } from "vitest";
import { browseLibrary, libraryPathForObject, readLibraryFilters } from "./libraryBrowse";
import { libraryEntries } from "./mathLibrary";
import { readingRelations, readingsForObject } from "./atlasGraph";

const parse = (query: string) => readLibraryFilters(new URLSearchParams(query));

describe("shareable library reading lists", () => {
  it("retains the full unfiltered catalogue", () => {
    expect(browseLibrary(parse(""))).toEqual(libraryEntries);
  });
  it("round trips every linked Atlas object and returns exactly its curated readings", () => {
    for (const id of new Set(readingRelations.map(edge => edge.objectId))) {
      const url = new URL(libraryPathForObject(id), "https://example.org");
      const filters = readLibraryFilters(url.searchParams);
      expect(filters.objectId).toBe(id);
      expect(new Set(browseLibrary(filters).map(entry => entry.url))).toEqual(
        new Set(readingsForObject(id).map(({ entry }) => entry.url))
      );
    }
  });
  it("intersects search, shelf and object without unrelated results", () => {
    expect(browseLibrary(parse("object=fourier&q=chaleur")).map(entry => entry.creator)).toEqual(["Joseph Fourier"]);
    expect(browseLibrary(parse("object=fourier&shelf=Formal+mathematics"))).toEqual([]);
    expect(browseLibrary(parse("object=unknown"))).toEqual([]);
    expect(browseLibrary(parse("shelf=unknown"))).toEqual(libraryEntries);
  });
});
