import { describe, expect, it } from "vitest";
import { logisticOrbit } from "@/lib/logisticMap";

describe("logistic map", () => {
  it("includes the initial value and computes exact elementary steps", () => {
    expect(logisticOrbit(4, 0.5, 3)).toEqual([0.5, 1, 0, 0]);
    expect(logisticOrbit(2, 0.5, 3)).toEqual([0.5, 0.5, 0.5, 0.5]);
  });
  it("keeps representative orbits in the unit interval", () => {
    for (const r of [0, 1, 2.8, 3.2, 3.9, 4]) {
      for (const x of [0, 0.2, 0.5, 0.999, 1]) {
        expect(logisticOrbit(r, x, 100).every(v => v >= 0 && v <= 1)).toBe(true);
      }
    }
  });
  it("approaches the attracting fixed point for r = 2.8", () => {
    expect(logisticOrbit(2.8, 0.2, 150)[150]).toBeCloseTo(1 - 1 / 2.8, 10);
  });
  it("approaches a nonconstant period-two orbit at r = 3.2", () => {
    const xs = logisticOrbit(3.2, 0.2, 150);
    expect(xs[150]).toBeCloseTo(xs[148], 10);
    expect(Math.abs(xs[150] - xs[149])).toBeGreaterThan(0.1);
  });
  it("rejects invalid input", () => {
    expect(()=>logisticOrbit(5, 0.2, 10)).toThrow(RangeError);
    expect(()=>logisticOrbit(3, NaN, 10)).toThrow(RangeError);
    expect(()=>logisticOrbit(3, 0.2, -1)).toThrow(RangeError);
  });
});
