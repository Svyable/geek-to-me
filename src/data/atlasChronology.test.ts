import { describe,expect,it } from "vitest";
import { chronologyYear,chronology,chronologyYears,undatedObjects,milestonesThrough } from "./atlasChronology";
import { atlasObjects,atlasObject } from "./mathAtlas";
describe("historical atlas chronology",()=>{
  it("sorts BCE and approximate periods without inventing exact dates",()=>{
    expect(chronologyYear("c. 300 BCE")).toBe(-300);
    expect(chronologyYear("9th century")).toBe(801);
    expect(chronologyYear("Early 18th century")).toBe(1701);
    expect(chronologyYear("unknown")).toBeNull();
    expect(chronologyYears).toEqual([...chronologyYears].sort((a,b)=>a-b));
  });
  it("only uses sourced curated events, with every object either dated or pending",()=>{
    for(const e of chronology){expect(atlasObject(e.object.id)).toBe(e.object);expect(e.event.source).toMatch(/^https:\/\//);}
    expect(new Set([...chronology.map(e=>e.object.id),...undatedObjects.map(o=>o.id)]).size).toBe(atlasObjects.length);
    expect(milestonesThrough(-300).map(e=>e.object.id)).toContain("euclidean-algorithm");
    expect(milestonesThrough(1891).map(e=>e.object.id)).toContain("cantor-diagonal");
  });
});
