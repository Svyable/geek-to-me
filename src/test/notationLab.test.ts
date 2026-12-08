import { describe, expect, it } from "vitest";
import { rotation, squareSum, quantifiers, primesThrough, unicodeToLatex } from "@/lib/notationLab";
describe("notation lab", () => {
  it("Euler rotation preserves magnitude", () => { for (const a of [0,45,90,180,270,360]) { const r=rotation(a); expect(r.re*r.re+r.im*r.im).toBeCloseTo(1,12); } expect(rotation(180).re).toBeCloseTo(-1,12); });
  it("Fourier sum is odd and converges away from jumps", () => { expect(squareSum(0,20)).toBe(0); expect(squareSum(.7,30)).toBeCloseTo(-squareSum(-.7,30),12); expect(squareSum(Math.PI/2,40)).toBeCloseTo(1,1); });
  it("exhibits an exact quantifier countermodel", () => { expect(quantifiers([[true,false],[false,true]])).toEqual({everyHasSome:true,someForEvery:false}); expect(quantifiers([[true,true],[true,false]])).toEqual({everyHasSome:true,someForEvery:true}); });
  it("the reverse implication holds for every 3x3 Boolean relation", () => { for(let mask=0;mask<512;mask++){ const m=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Boolean(mask&(1<<(3*i+j))))); const q=quantifiers(m); expect(!q.someForEvery||q.everyHasSome).toBe(true); } });
  it("counts known primes exactly", () => { expect(primesThrough(1)).toEqual([]); expect(primesThrough(10)).toEqual([2,3,5,7]); expect(primesThrough(10000)).toHaveLength(1229); expect(()=>primesThrough(100001)).toThrow(); });
  it("transliterates supported glyphs and preserves the rest", () => { expect(unicodeToLatex("∀x ∈ ℕ")).toBe("\\forall x \\in  \\mathbb{N} "); expect(unicodeToLatex("x + y")).toBe("x + y"); });
});
