import {describe,it,expect} from "vitest";
import {atlasCoverage,coverageDimensions} from "./atlasCoverage";
import {atlasObjects} from "./atlasSeed";
import {canonicalGraph,objectNodeId} from "./mathUniverse";
describe("Atlas gap inventory",()=>{
  it("reports every object and exactly the missing recorded dimensions",()=>{
    const r=atlasCoverage();
    expect(r.objects.length).toBe(atlasObjects.length);
    expect(new Set(r.objects.map(o=>o.id)).size).toBe(atlasObjects.length);
    for(const o of r.objects){
      expect(o.missing).toEqual(coverageDimensions.filter(d=>!o.counts[d.id]).map(d=>d.id));
      expect(o.counts.reading).toBe(canonicalGraph.incident(objectNodeId(o.id),"documented_by").length);
      expect(o.counts.formal).toBe(canonicalGraph.incident(objectNodeId(o.id),"formalized_as").length);
    }
    for(const d of r.dimensions)expect(d.covered+r.objects.filter(o=>o.missing.includes(d.id)).length).toBe(d.total);
  });
  it("orders actual gaps, preserves limitations and distinguishes material from proof",()=>{
    const r=atlasCoverage();
    expect(r.queue.length).toBe(r.objects.filter(o=>o.missing.length>0).length);
    for(let i=1;i<r.queue.length;i++)expect(r.queue[i-1].missing.length).toBeGreaterThanOrEqual(r.queue[i].missing.length);
    expect(r.objects.every(o=>["not-recorded","upstream-reference","illustrative-or-unreplayed"].includes(o.formalStatus))).toBe(true);
    expect(r.semantics).toContain("editorial heuristic");
  });
});
