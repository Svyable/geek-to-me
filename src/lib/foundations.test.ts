import { describe,it,expect } from "vitest";
import { euclidSteps,diagonalFlip,primeProduct,zetaPartial,completingSquareAreas } from "./foundations";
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

describe("completing the square",()=>{
  it("matches the worked example and every integer slider pair",()=>{
    expect(completingSquareAreas(3,4)).toEqual({half:2,side:5,original:9,strip:6,corner:4,total:25});
    for(let x=1;x<=12;x++) for(let b=1;b<=12;b++) {
      const {half,side,original,strip,corner,total}=completingSquareAreas(x,b);
      expect(half).toBe(b/2);
      expect(side).toBe(x+b/2);
      expect(original+2*strip).toBe(x*x+b*x);
      expect(corner).toBe(b*b/4);
      expect(original+2*strip+corner).toBe(total);
    }
  });
  it("quadruples the missing area when b doubles, regardless of x",()=>{
    expect(completingSquareAreas(3,8).corner).toBe(4*completingSquareAreas(3,4).corner);
    expect(completingSquareAreas(12,8).corner).toBe(completingSquareAreas(1,8).corner);
  });
});
