import {describe,it,expect} from "vitest";
import {restEnergy,gravity,electricFlux,wireField,inducedEmf,binomial,entropyUnits,oscillator,wellDensity,dustUniverse,sampledModulus,finiteDomination} from "./atlasPhysics";
describe("atlas experiment models",()=>{
  it("respects inverse square, linear energy, flux and inverse radius",()=>{
    expect(gravity(2,3,2)/gravity(2,3,1)).toBeCloseTo(.25);
    expect(restEnergy(2)/restEnergy(1)).toBe(2);
    expect(electricFlux(1,false)).toBe(0);
    expect(electricFlux(2,true)/electricFlux(1,true)).toBe(2);
    expect(wireField(2,2)/wireField(2,1)).toBeCloseTo(.5);
  });
  it("differentiates sinusoidal flux",()=>{const t=.2,h=1e-5,f=2,A=.4;const flux=(x:number)=>A*Math.sin(2*Math.PI*f*x);expect(inducedEmf(A,f,t)).toBeCloseTo(-(flux(t+h)-flux(t-h))/(2*h),7);});
  it("counts microstates and gives a symmetric entropy profile",()=>{expect(binomial(10,5)).toBe(252);expect(entropyUnits(10,0)).toBe(0);expect(entropyUnits(10,3)).toBe(entropyUnits(10,7));});
  it("conserves oscillator energy",()=>{const {x,v,energy}=oscillator(2,4,3);expect((4*x*x+3*v*v)/2).toBeCloseTo(energy,12);});
  it("normalizes the superposition probability at all sampled times",()=>{for(const t of [0,.1,.5]){let mass=0;for(let i=0;i<1000;i++)mass+=wellDensity((i+.5)/1000,t)/1000;expect(mass).toBeCloseTo(1,10);expect(wellDensity(0,t)).toBe(0);}});
  it("satisfies the dust Friedmann scaling",()=>{for(const t of [.5,1,4]){const x=dustUniverse(t);expect(x.hubble**2/(4/9)).toBeCloseTo(x.densityRatio);expect(x.scale**(-3)).toBeCloseTo(x.densityRatio);}});
  it("matches the exact polynomial maximum and detects last finite violation",()=>{expect(sampledModulus(2,3).sampled).toBeCloseTo(10);expect(finiteDomination([2,5,1],[3,4,2])).toBe(2);expect(finiteDomination([1,2],[2,2])).toBe(0);});
});
