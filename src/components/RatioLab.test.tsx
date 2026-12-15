import { describe, expect, it } from "vitest";
import { render, fireEvent, screen } from "@testing-library/react";
import RatioLab, { ratioPair } from "./RatioLab";

describe("proportional scaling", () => {
  it("preserves the ratio for every multiplier, but not equal positive additions", () => {
    for (let k=1; k<=5; k++) {
      const scaled=ratioPair(k,"scale"), added=ratioPair(k,"add");
      expect(scaled).toEqual({a:2*k,b:3*k});
      expect(3*scaled.a).toBe(2*scaled.b);
      expect(added).toEqual({a:k+1,b:k+2});
      expect(3*added.a-2*added.b).toBe(k-1);
    }
  });
  it("groups every scaling state into complete batches and addition into the original and extras", () => {
    render(<RatioLab />);
    const slider = screen.getByRole("slider");
    const mode = screen.getByRole("combobox");
    for (const operation of ["scale", "add"] as const) {
      fireEvent.change(mode, {target:{value:operation}});
      for (let k=1; k<=5; k++) {
        fireEvent.change(slider, {target:{value:String(k)}});
        const expected = (base: number, y: number) => {
          let start = 0;
          const sizes = operation === "scale" ? Array<number>(k).fill(base) : k === 1 ? [base] : [base,k-1];
          return sizes.map(size => {
            const left = 12+19*start;
            start += size;
            return `M${left} ${y+26} V${y+31} H${12+19*start-2} V${y+26}`;
          });
        };
        // The first path in each ingredient belongs to the original recipe.
        expect(screen.getAllByTestId("Juice-group").slice(1).map(p=>p.getAttribute("d"))).toEqual(expected(2,164));
        expect(screen.getAllByTestId("Water-group").slice(1).map(p=>p.getAttribute("d"))).toEqual(expected(3,212));
        expect(screen.getByTestId("batch-description")).toHaveTextContent(operation === "scale"
          ? `${k} complete ${k === 1 ? "batch" : "batches"}`
          : k === 1 ? "nothing added" : `${k-1} extra cups of each ingredient`);
      }
    }
    fireEvent.click(screen.getByRole("button", {name:"Reset"}));
    expect(slider).toHaveValue("2");
    expect(mode).toHaveValue("scale");
    expect(screen.getByTestId("batch-description")).toHaveTextContent("2 complete batches");
    expect(screen.getByText("Reveal explanation")).toBeInTheDocument();
  });
  it("distinguishes the ingredient ratio from the fraction of the whole in every state", () => {
    render(<RatioLab />);
    const slider = screen.getByRole("slider");
    const mode = screen.getByRole("combobox");
    for (const operation of ["scale", "add"] as const) {
      fireEvent.change(mode, {target:{value:operation}});
      for (let k=1; k<=5; k++) {
        fireEvent.change(slider, {target:{value:String(k)}});
        const {a,b} = ratioPair(k,operation);
        const total = a+b;
        expect(screen.getByTestId("juice-water-ratio")).toHaveTextContent(`Juice to water: ${a}:${b}.`);
        expect(screen.getByTestId("juice-whole-fraction")).toHaveTextContent(`Juice fraction of the whole mixture: ${a}/(${a} + ${b}) = ${a}/${total}.`);
        // Exact cross multiplication of the juice share with the original 2/5.
        expect(5*a-2*total).toBe(operation === "scale" ? 0 : k-1);
        expect(screen.getByTestId("juice-share-comparison")).toHaveTextContent(
          operation === "scale" || k === 1 ? "Same juice share as the original 2/5." : "Greater juice share than the original 2/5.");
      }
    }
    fireEvent.click(screen.getByRole("button", {name:"Reset"}));
    expect(screen.getByTestId("juice-whole-fraction")).toHaveTextContent("4/(4 + 6) = 4/10");
    expect(screen.getByTestId("juice-share-comparison")).toHaveTextContent("Same juice share as the original 2/5.");
  });
  it("updates the visible ratio, textual diagram description and explanation when controls change", () => {
    render(<RatioLab />);
    expect(screen.getByText("Same ratio as 2:3.")).toBeInTheDocument();
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(15);
    fireEvent.change(screen.getByRole("slider"), {target:{value:"3"}});
    expect(screen.getByText("2 × 3 : 3 × 3 = 6:9")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/Changed: 6 cups juice, 9 cups water/);
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(20);
    fireEvent.change(screen.getByRole("combobox"), {target:{value:"add"}});
    expect(screen.getByText("(2 + 2) : (3 + 2) = 4:5")).toBeInTheDocument();
    expect(screen.getByText("Different ratio from 2:3.")).toBeInTheDocument();
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(14);
    fireEvent.change(screen.getByRole("slider"), {target:{value:"1"}});
    expect(screen.getByText("Same ratio as 2:3.")).toBeInTheDocument();
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(10);
  });
});
