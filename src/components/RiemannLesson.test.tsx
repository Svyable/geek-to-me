import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FoundationsLab from "./FoundationsLab";
import { riemannModel } from "./RiemannLesson";

describe("quadratic integration by lower and upper sums", () => {
  it("checks every integer control pair by exact numerator identities and rectangle incidence", () => {
    for (let b = 1; b <= 8; b++) {
      for (let n = 1; n <= 100; n++) {
        const m = riemannModel(b,n);
        expect(m.rectangles).toHaveLength(n);
        expect(m.denominator).toBe(n**3);
        expect(6*m.lowerNumerator).toBe(b**3*n*(n-1)*(2*n-1));
        expect(6*m.upperNumerator).toBe(b**3*n*(n+1)*(2*n+1));
        expect(m.upperNumerator-m.lowerNumerator).toBe(b**3*n*n);
        expect(3*m.lowerNumerator).toBeLessThanOrEqual(b**3*m.denominator);
        expect(3*m.upperNumerator).toBeGreaterThanOrEqual(b**3*m.denominator);
        expect(m.gap).toBe(b**3/n);
        expect(m.rectangles.reduce((sum,r)=>sum+r.upperNumerator-r.lowerNumerator,0)).toBe(b**3*n*n);
        m.rectangles.forEach((r,i)=>{
          expect(r.x0).toBe(b*i/n);
          expect(r.x1).toBe(b*(i+1)/n);
          expect(r.leftHeight).toBe(r.x0**2);
          expect(r.rightHeight).toBe(r.x1**2);
          expect(r.leftHeight).toBeLessThan(r.rightHeight);
        });
      }
    }
  });

  it("upgrades the existing atlas experiment and updates bounds, geometry and reset", () => {
    render(<FoundationsLab id="fundamental-calculus"/>);
    const b=screen.getByRole("slider",{name:/Endpoint b/});
    const n=screen.getByRole("slider",{name:/Rectangles n/});
    expect(screen.getByText("Lower sum = 7/32 (≈ 0.21875)")).toBeInTheDocument();
    expect(screen.getByText("Upper sum = 15/32 (≈ 0.46875)")).toBeInTheDocument();
    expect(screen.getAllByTestId("lower-rectangle")).toHaveLength(4);
    fireEvent.change(n,{target:{value:"8"}});
    expect(screen.getByText("Gap = 1/8 (≈ 0.12500)")).toBeInTheDocument();
    expect(screen.getAllByTestId("upper-rectangle")).toHaveLength(8);
    expect(b).toHaveValue("1");
  });

  it("highlights exactly the upper-minus-lower strips and resets the view", () => {
    render(<FoundationsLab id="fundamental-calculus"/>);
    const toggle=screen.getByRole("checkbox",{name:"Highlight the gap strips"});
    expect(screen.queryAllByTestId("gap-strip")).toHaveLength(0);
    fireEvent.click(toggle);
    expect(toggle).toBeChecked();
    const strips=screen.getAllByTestId("gap-strip");
    expect(strips).toHaveLength(4);
    expect(strips.map(r=>Number(r.getAttribute("height")))).toEqual([15,45,75,105]);
    expect(strips.map(r=>Number(r.getAttribute("width")))).toEqual([60,60,60,60]);
    expect(screen.getByRole("img")).toHaveAccessibleName(/Dotted strips highlight the gap 1\/4/);
    fireEvent.change(screen.getByRole("slider",{name:/Rectangles n/}),{target:{value:"8"}});
    const refined=screen.getAllByTestId("gap-strip");
    expect(refined).toHaveLength(8);
    expect(refined.reduce((sum,r)=>sum+Number(r.getAttribute("height")),0)).toBeCloseTo(240);
    expect(refined.every(r=>Number(r.getAttribute("width"))===30)).toBe(true);
    fireEvent.change(screen.getByRole("slider",{name:/Rectangles n/}),{target:{value:"1"}});
    expect(screen.getByTestId("gap-strip")).toHaveAttribute("height","240");
    fireEvent.click(screen.getByRole("button",{name:"Reset"}));
    expect(toggle).not.toBeChecked();
    expect(screen.queryAllByTestId("gap-strip")).toHaveLength(0);
  });

  it("has one rectangle at the boundary and preserves the common axes when scaling b", () => {
    render(<FoundationsLab id="fundamental-calculus"/>);
    const b=screen.getByRole("slider",{name:/Endpoint b/});
    const n=screen.getByRole("slider",{name:/Rectangles n/});
    fireEvent.change(n,{target:{value:"1"}});
    expect(screen.getAllByTestId("upper-rectangle")).toHaveLength(1);
    expect(screen.getByTestId("lower-rectangle")).toHaveAttribute("height","0");
    expect(screen.getByTestId("upper-rectangle")).toHaveAttribute("height","240");
    fireEvent.change(b,{target:{value:"8"}});
    expect(screen.getByText("Gap = 512 (≈ 512.00000)")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/from 0 to 8 with 1 intervals/);
    fireEvent.change(n,{target:{value:"100"}});
    expect(screen.getAllByTestId("upper-rectangle")).toHaveLength(100);
    expect(screen.getByText("Gap = 128/25 (≈ 5.12000)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button",{name:"Reset"}));
    expect(b).toHaveValue("1");
    expect(n).toHaveValue("4");
    expect(screen.getAllByTestId("lower-rectangle")).toHaveLength(4);
  });
});
