import {describe,it,expect} from "vitest";
import {growthWitness,growthLimit} from "./growthWitness";
describe("exact exponential growth witness",()=>{
  it("computes the maximal ray and the comparison scale in log space",()=>{
    const w=growthWitness(0,.5,20);
    expect(w.logNumerator).toBe(20);expect(w.logMaximum).toBe(20);expect(w.logDenominator).toBe(10);expect(w.logRatio).toBe(10);
  });
  it("distinguishes divergence, constant ratio and decay",()=>{
    expect(growthLimit(0,.5)).toBe("diverges");expect(growthLimit(0,1)).toBe("constant");
    expect(growthLimit(Math.PI,.5)).toBe("vanishes");expect(growthLimit(0,1.5)).toBe("vanishes");
  });
  it("agrees at the exact 60 degree, one-half power boundary",()=>{
    const w=growthWitness(Math.PI/3,.5,20);
    expect(w.rate).toBe(0);expect(w.logRatio).toBe(0);expect(w.logNumerator).toBe(w.logDenominator);
    expect(growthLimit(Math.PI/3,.5)).toBe("constant");
  });
  it("handles arbitrarily large displayed radii without exponent overflow",()=>{
    expect(growthWitness(0,.5,1e6).logRatio).toBe(5e5);
  });
});
