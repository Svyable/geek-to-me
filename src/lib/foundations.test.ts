import { describe,it,expect } from "vitest";
import { euclidSteps,diagonalFlip,primeProduct,zetaPartial } from "./foundations";
describe("foundational experiments",()=>{
  it("preserves the division identity and terminates at the gcd",()=>{
    const {gcd,rows}=euclidSteps(252,105);
    expect(gcd).toBe(21);expect(rows.at(-1)?.r).toBe(0);
    for(const {a,b,q,r} of rows){expect(a).toBe(b*q+r);expect(r).toBeLessThan(b);}
    expect(euclidSteps(7,7).gcd).toBe(7);
    expect(euclidSteps(7,13).gcd).toBe(1);
  });
  it("constructs a finite diagonal witness different from every row",()=>{
    const rows=[[0,1,0],[0,0,1],[1,1,1]];
    const witness=diagonalFlip(rows);
    expect(witness).toEqual([1,1,0]);
    rows.forEach((row,i)=>expect(witness[i]).not.toBe(row[i]));
  });
  it("approaches the known zeta(2) value from below",()=>{
    const exact=Math.PI**2/6;
    expect(primeProduct(2,100)).toBeLessThan(exact);
    expect(primeProduct(2,100)).toBeGreaterThan(primeProduct(2,10));
    expect(zetaPartial(2,100)).toBeLessThan(exact);
    expect(zetaPartial(2,1000)).toBeCloseTo(exact,2);
  });
});
