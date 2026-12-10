import { canonicalGraphSnapshot, universeSnapshot } from "./mathUniverse";
import { libraryEntries, libraryShelves } from "./mathLibrary";
export function publicExports() {
  const graph=canonicalGraphSnapshot();
  const universe=universeSnapshot();
  const library={schemaVersion:1,semantics:"Editorial link catalogue; external resources retain their own access and reuse terms.",shelves:libraryShelves,entries:libraryEntries};
  const manifest={schemaVersion:1,resources:[
    {path:"graph-v3.json",schemaVersion:3,nodes:graph.nodes.length,relationships:graph.relationships.length},
    {path:"universe-v1.json",schemaVersion:1,nodes:universe.nodes.length,edges:universe.edges.length},
    {path:"library-v1.json",schemaVersion:1,entries:library.entries.length},
  ]};
  return {"manifest.json":manifest,"graph-v3.json":graph,"universe-v1.json":universe,"library-v1.json":library};
}
