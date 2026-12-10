import { libraryShelves, searchLibrary, type LibraryShelf } from "./mathLibrary";
import { readingsForObject } from "./atlasGraph";

export type LibraryFilters = {
  query: string;
  shelf: LibraryShelf | "All shelves";
  objectId: string;
};

export function readLibraryFilters(params: URLSearchParams): LibraryFilters {
  const shelf = libraryShelves.find(value => value === params.get("shelf")) ?? "All shelves";
  return { query: params.get("q") ?? "", shelf, objectId: params.get("object") ?? "" };
}

export function libraryPathForObject(objectId: string): string {
  return "/library?" + new URLSearchParams({ object: objectId }).toString();
}

/** Intersect the catalogue search with explicitly curated reading edges, never infer provenance. */
export function browseLibrary({ query, shelf, objectId }: LibraryFilters) {
  const entries = searchLibrary(query, shelf);
  if (!objectId) return entries;
  const related = new Set(readingsForObject(objectId).map(({ entry }) => entry.url));
  return entries.filter(entry => related.has(entry.url));
}
