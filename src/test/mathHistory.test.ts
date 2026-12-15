import { describe, it, expect } from "vitest";
import history from "@/data/mathHistory.json";
describe("history archive", () => {
  it("links all source periods and preserves ordered intervals", () => {
    expect(history.periods.length).toBeGreaterThanOrEqual(39);
    expect(history.periods[0].start).toBe(-30000);
    expect(history.periods.at(-1)?.end).toBeGreaterThanOrEqual(2020);
    expect(new Set(history.periods.map(p=>p.url)).size).toBe(history.periods.length);
    for(const p of history.periods) expect(p.start).toBeLessThan(p.end);
  });
  it("keeps source attribution and unique biography identifiers", () => {
    expect(history.source.license).toContain("by-sa/4.0");
    expect(new Set(history.people.map(p=>p.id)).size).toBe(history.people.length);
    for(const p of history.people) expect(p.url).toMatch(/^https:\/\/mathshistory\.st-andrews\.ac\.uk\/+Biographies\//);
    if(history.coverage==="archive-index") { expect(history.people.length).toBeGreaterThanOrEqual(3000); expect(history.events.length).toBeGreaterThanOrEqual(500); }
  });
});
