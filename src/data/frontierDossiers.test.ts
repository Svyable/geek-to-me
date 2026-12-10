import {describe,it,expect} from "vitest";
import {frontierDossiers,filterDossiers,findDossier,frontierPath} from "./frontierDossiers";
import {atlasObject} from "./mathAtlas";
import {universe,canonicalGraph,objectNodeId,readingNodeId} from "./mathUniverse";
import {libraryEntries} from "./mathLibrary";
describe("frontier dossiers",()=>{
 it("covers the seven Millennium problems without conflating current status and local proof",()=>{
  expect(frontierDossiers).toHaveLength(7);
  expect(new Set(frontierDossiers.map(d=>d.id)).size).toBe(7);
  expect(filterDossiers("","announced-under-evaluation").map(d=>d.id)).toEqual(["riemann-hypothesis","navier-stokes"]);
  expect(filterDossiers("","resolved").map(d=>d.id)).toEqual(["poincare"]);
  expect(filterDossiers("","open")).toHaveLength(4);
 });
 it("validates all internal study and graph destinations and source schemes",()=>{
  for(const d of frontierDossiers){
   expect(d.source.startsWith("https://")).toBe(true);
   expect(d.statusSource.startsWith("https://")).toBe(true);
   expect(universe.byId.get(d.graphId)?.route).toBe(frontierPath(d.id));
   for(const study of d.study){
    if(study.atlasId)expect(canonicalGraph.incident(d.graphId,"frontier_context").some(e=>e.from===objectNodeId(study.atlasId!)&&e.claim===study.note)).toBe(true);
    if(study.source&&libraryEntries.some(b=>b.url===study.source))expect(canonicalGraph.neighbors(d.graphId,"documented_by").some(n=>n.id===readingNodeId(study.source!))).toBe(true);
   }
   for(const s of d.study){if(s.atlasId)expect(atlasObject(s.atlasId),s.atlasId).toBeDefined();if(s.source)expect(s.source.startsWith("https://")).toBe(true);}
   expect(findDossier(new URLSearchParams(frontierPath(d.id).split("?")[1]).get("problem"))).toBe(d);
  }
  expect(findDossier("unknown")).toBeUndefined();
 });
});
