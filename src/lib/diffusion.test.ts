import { describe, expect, it } from "vitest";
import { heatKernel, walkDistribution } from "./diffusion";
describe("diffusion on the real line", () => {
  it("has a normalized Gaussian kernel with variance 2 alpha t", () => {
    const alpha=.7, t=.4, sigma=Math.sqrt(2*alpha*t), dx=sigma/100;
    let mass=0, variance=0;
    for(let i=-800;i<=800;i++) {const x=i*dx, p=heatKernel(x,alpha,t)*dx; mass+=p; variance+=x*x*p;}
    expect(mass).toBeCloseTo(1,10);
    expect(variance).toBeCloseTo(2*alpha*t,10);
    expect(heatKernel(-sigma,alpha,t)).toBe(heatKernel(sigma,alpha,t));
  });
  it("has the correct heat equation residual", () => {
    const a=.5,t=.8,h=1e-4;
    for(const x of [0,.3,1,2]) {
      const ut=(heatKernel(x,a,t+h)-heatKernel(x,a,t-h))/(2*h);
      const uxx=(heatKernel(x+h,a,t)-2*heatKernel(x,a,t)+heatKernel(x-h,a,t))/(h*h);
      expect(ut).toBeCloseTo(a*uxx,6);
    }
  });
  it("preserves walk mass, symmetry and matched variance across resolutions", () => {
    for(const n of [1,2,8,32,128]) {
      const law=walkDistribution(n,.7,1.2);
      expect(law.reduce((s,p)=>s+p.probability,0)).toBeCloseTo(1,12);
      expect(law.reduce((s,p)=>s+p.x*p.probability,0)).toBeCloseTo(0,12);
      expect(law.reduce((s,p)=>s+p.x*p.x*p.probability,0)).toBeCloseTo(1.68,12);
      expect(law[0].probability).toBeCloseTo(law[n].probability,12);
    }
  });
});
