import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import SimilarTriangleLab, { similarTriangleModel } from "./SimilarTriangleLab";

describe("similar triangles", () => {
  it("preserves corresponding side ratios and the Pythagorean identity", () => {
    for (const k of [0.5, 1, 2, 3, 10]) {
      const { base, height, hypotenuse } = similarTriangleModel(k);
      expect([base / 4, height / 3, hypotenuse / 5]).toEqual([k, k, k]);
      expect(4 * height).toBe(3 * base);
      expect(5 * height).toBe(3 * hypotenuse);
      expect(base ** 2 + height ** 2).toBe(hypotenuse ** 2);
    }
  });

  it("keeps the reference fixed while scaling the other triangle, then resets", () => {
    render(<SimilarTriangleLab />);
    const slider = screen.getByRole("slider", { name: /Scale factor k/ });
    expect(screen.getByRole("img")).toHaveAccessibleName(/Scaled right triangle: base 8, height 6, hypotenuse 10/);
    expect(screen.getByTestId("reference-triangle")).toHaveAttribute("d", "M50 78 H110 L50 33 Z");
    expect(screen.getByTestId("scaled-triangle")).toHaveAttribute("d", "M50 265 H170 L50 175 Z");
    fireEvent.change(slider, { target: { value: "3" } });
    expect(screen.getByTestId("reference-triangle")).toHaveAttribute("d", "M50 78 H110 L50 33 Z");
    expect(screen.getByTestId("scaled-triangle")).toHaveAttribute("d", "M50 265 H230 L50 130 Z");
    expect(screen.getByText("Height / base = 9/12 = 3/4")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/base 12, height 9, hypotenuse 15/);
    fireEvent.change(slider, { target: { value: "1" } });
    expect(screen.getByTestId("scaled-triangle")).toHaveAttribute("d", "M50 265 H110 L50 220 Z");
    expect(screen.getByText(/also congruent/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(slider).toHaveValue("2");
    expect(screen.getByText("Height / base = 6/8 = 3/4")).toBeInTheDocument();
  });
  it("shows the half-rectangle geometry and exact area factors in every control state", () => {
    render(<SimilarTriangleLab />);
    const slider = screen.getByRole("slider", {name: /Scale factor k/});
    const mode = screen.getByRole("combobox", {name: /Scaling mode/});
    for (const operation of ["uniform", "height"] as const) {
      fireEvent.change(mode, {target: {value: operation}});
      for (const k of [1, 2, 3]) {
        fireEvent.change(slider, {target: {value: String(k)}});
        const base = operation === "uniform" ? 4*k : 4;
        const height = 3*k;
        const factor = operation === "uniform" ? k*k : k;
        expect(screen.getByTestId("reference-rectangle")).toHaveAttribute("d", "M50 33 H110 V78");
        expect(screen.getByTestId("scaled-rectangle")).toHaveAttribute("d", `M50 ${265-15*height} H${50+15*base} V265`);
        expect(screen.getByTestId("triangle-area")).toHaveTextContent(`Changed area: ${base} × ${height} / 2 = ${6*factor} square units.`);
        expect(screen.getByTestId("triangle-area-factor")).toHaveTextContent(`Area factor: ${6*factor} / 6 = ${factor}`);
        expect(screen.getByRole("img")).toHaveAccessibleName(new RegExp(`changed area ${6*factor} square units, ${factor} times the reference`));
        expect(base*height).toBe(12*factor);
      }
    }
    fireEvent.click(screen.getByRole("button", {name: "Reset"}));
    expect(mode).toHaveValue("uniform");
    expect(slider).toHaveValue("2");
    expect(screen.getByTestId("triangle-area-factor")).toHaveTextContent("Area factor: 24 / 6 = 4 = 2 × 2.");
  });
  it("contrasts uniform scaling with height-only stretching at every slider state", () => {
    render(<SimilarTriangleLab />);
    const mode = screen.getByRole("combobox", { name: /Scaling mode/ });
    const slider = screen.getByRole("slider", { name: /Scale factor k/ });
    fireEvent.change(mode, { target: { value: "height" } });
    for (const k of [1, 2, 3]) {
      fireEvent.change(slider, { target: { value: String(k) } });
      const { base, height, hypotenuse } = similarTriangleModel(k, "height");
      expect([base, height]).toEqual([4, 3*k]);
      expect(hypotenuse ** 2).toBeCloseTo(16 + 9*k*k);
      expect(screen.getByTestId("scaled-triangle")).toHaveAttribute("d", `M50 265 H110 L50 ${265-45*k} Z`);
      expect(screen.getByTestId("reference-triangle")).toHaveAttribute("d", "M50 78 H110 L50 33 Z");
      expect(screen.getByText(k === 1 ? /Same shape:/ : /Different shape:/)).toBeInTheDocument();
      const expectedArc = `M95 265 A15 15 0 0 1 ${110-15*base/hypotenuse} ${265-15*height/hypotenuse}`;
      expect(screen.getByTestId("scaled-angle")).toHaveAttribute("d", expectedArc);
      expect(screen.getByText(`Height / base = ${3*k}/4${k === 1 ? " = 3/4" : " ≠ 3/4"}`)).toBeInTheDocument();
    }
    expect(screen.getByRole("img")).toHaveAccessibleName(/hypotenuse √97.*acute angles differ/);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(mode).toHaveValue("uniform");
    expect(slider).toHaveValue("2");
    expect(screen.getByText(/Same shape:/)).toBeInTheDocument();
  });
});
