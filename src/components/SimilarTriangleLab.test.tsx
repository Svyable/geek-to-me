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
});
