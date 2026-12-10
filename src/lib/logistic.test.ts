import { describe, expect, it } from "vitest";
import { logisticStep, logisticOrbit, finiteLyapunov, bifurcationSamples } from "./logistic";
describe("logistic dynamics",()=>{
  it("maps the unit interval into itself for 0≤r≤4",()=>{
    for(let i=0;i<=40;i++)for(let j=0;j<=100;j++){
      const x=logisticStep(i/10,j/100);expect(x).toBeGreaterThanOrEqual(0);expect(x).toBeLessThanOrEqual(1);
    }
  });
  it("converges to the analytic fixed point below r=3",()=>{
    const r=2.8, orbit=logisticOrbit(r,.371,100,600);
    expect(orbit[99]).toBeCloseTo(1-1/r,10);
    expect(finiteLyapunov(r,orbit)).toBeCloseTo(Math.log(Math.abs(2-r)),10);
  });
  it("finds distinct alternating values at r=3.2",()=>{
    const [a,b,c,d]=logisticOrbit(3.2,.371,4,600);
    expect(a).toBeCloseTo(c,10);expect(b).toBeCloseTo(d,10);expect(Math.abs(a-b)).toBeGreaterThan(.1);
  });
  it("preserves the critical-point singularity rather than inventing a finite exponent",()=>{
    expect(finiteLyapunov(4,[.5])).toBe(-Infinity);
    expect(Number.isNaN(finiteLyapunov(4,[]))).toBe(true);
  });
  it("samples the requested parameter interval reproducibly",()=>{
    const a=bifurcationSamples(2.5,4,10,20,5);
    expect(a).toEqual(bifurcationSamples(2.5,4,10,20,5));
    expect(a[0].r).toBe(2.5);expect(a[9].r).toBe(4);expect(a.every(p=>p.values.length===5)).toBe(true);
  });
});
