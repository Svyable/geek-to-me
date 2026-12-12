import { describe, expect, it } from "vitest";
import { fractionSubdivision } from "./fractionSubdivision";

describe("equivalent fraction bars", () => {
  it("matches the worked example and the prediction", () => {
    const halfPieces = fractionSubdivision(2, 3, 2);
    expect([halfPieces.subdivided.selected, halfPieces.subdivided.total]).toEqual([4, 6]);
    const thirdPieces = fractionSubdivision(2, 3, 3);
    expect([thirdPieces.subdivided.selected, thirdPieces.subdivided.total]).toEqual([6, 9]);
  });
  it("partitions the same whole and preserves the selected endpoint, including zero and full bars", () => {
    for (let d=1; d<=6; d++) for (let n=0; n<=d; n++) for (let k=1; k<=5; k++) {
      const { original, subdivided } = fractionSubdivision(n,d,k);
      expect(subdivided.selected * original.total).toBe(original.selected * subdivided.total);
      for (const row of [original,subdivided]) {
        expect(row.cells).toHaveLength(row.total);
        expect(row.cells.filter(c=>c.selected)).toHaveLength(row.selected);
        expect(row.cells[0].start).toBe(0);
        expect(row.cells.at(-1)?.end).toBe(1);
        row.cells.forEach((c,i)=>{
          expect(c.end-c.start).toBeCloseTo(1/row.total,12);
          if(i>0) expect(c.start).toBe(row.cells[i-1].end);
          expect(c.selected).toBe(i<row.selected);
        });
        expect(row.cells.filter(c=>c.selected).at(-1)?.end ?? 0).toBeCloseTo(n/d,12);
      }
    }
  });
});
