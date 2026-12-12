import { describe, expect, it } from "vitest";
import { fractionPartitions } from "./fractionPartitions";

describe("equivalent fraction bars", () => {
  it("matches the two-thirds worked example", () => {
    const { original, refined } = fractionPartitions(2, 3, 2);
    expect(original.cells).toEqual([true, true, false]);
    expect(refined.cells).toEqual([true, true, true, true, false, false]);
    expect(fractionPartitions(2, 3, 3).refined.numerator).toBe(6);
    expect(fractionPartitions(2, 3, 3).refined.denominator).toBe(9);
  });

  it("subdivides each original cell uniformly and preserves the exact fraction, including empty and full bars", () => {
    for (let d = 1; d <= 8; d++) for (let n = 0; n <= d; n++) for (let k = 1; k <= 4; k++) {
      const { original, refined } = fractionPartitions(n, d, k);
      expect(original.cells).toHaveLength(d);
      expect(refined.cells).toHaveLength(d*k);
      expect(original.cells.filter(Boolean)).toHaveLength(n);
      expect(refined.cells.filter(Boolean)).toHaveLength(n*k);
      expect(original.numerator * refined.denominator).toBe(refined.numerator * original.denominator);
      original.cells.forEach((cell, i) => expect(refined.cells.slice(i*k, (i+1)*k)).toEqual(Array(k).fill(cell)));
    }
  });

  it("rejects undefined fractions and invalid subdivisions", () => {
    for (const [n,d,k] of [[1,0,2],[4,3,2],[-1,3,2],[2,3,0],[2,3,1.5],[1,9,4]]) {
      expect(() => fractionPartitions(n,d,k)).toThrow(RangeError);
    }
  });
});
