export * from "./atlasSeed";
import { atlasObjects } from "./atlasSeed";
import { graphObjectsForNotation,graphObjectNeighbors } from "./mathUniverse";
export function atlasForReference(path:string){const ids=new Set(graphObjectsForNotation(path).map(n=>n.id));return atlasObjects.filter(o=>ids.has("object:"+o.id));}
export function atlasNeighbors(id:string){const ids=new Set(graphObjectNeighbors(id));return atlasObjects.filter(o=>ids.has("object:"+o.id));}
