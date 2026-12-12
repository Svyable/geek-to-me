import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import VectorAdditionLab, { vectorAdditionModel } from "./VectorAdditionLab";

describe("vector addition", () => {
  it("preserves both translated displacements and their common endpoint", () => {
    for (let ax = -3; ax <= 3; ax++) for (let ay = -3; ay <= 3; ay++)
      for (let bx = -3; bx <= 3; bx++) for (let by = -3; by <= 3; by++) {
        const a = [ax, ay] as const, b = [bx, by] as const;
        const { sum, translatedA, translatedB } = vectorAdditionModel(a, b);
        expect(sum).toEqual([ax + bx, ay + by]);
        expect(vectorAdditionModel(b, a).sum).toEqual(sum);
        expect(translatedA.to.map((v, i) => v - translatedA.from[i])).toEqual(a);
        expect(translatedB.to.map((v, i) => v - translatedB.from[i])).toEqual(b);
        expect(sum.every(v => Math.abs(v) <= 6)).toBe(true);
      }
  });

  it("switches construction without changing the result and handles cancellation, zero and reset", () => {
    render(<VectorAdditionLab/>);
    const img = screen.getByRole("img");
    const bArrow = () => within(img).getByTestId("arrow-b").querySelector("line");
    expect(img).toHaveAccessibleName(/B goes from \(3, 1\) to \(2, 3\)/);
    expect(bArrow()).toHaveAttribute("x1", "223");
    expect(bArrow()).toHaveAttribute("y2", "97");
    fireEvent.click(screen.getByRole("radio", { name: "Parallelogram" }));
    expect(img).toHaveAccessibleName(/B goes from \(0, 0\) to \(-1, 2\)/);
    expect(bArrow()).toHaveAttribute("x1", "160");
    expect(bArrow()).toHaveAttribute("y2", "118");
    expect(within(img).getByTestId("translated-sides")).toBeInTheDocument();
    expect(screen.getByText("A + B = (3, 1) + (-1, 2) = (2, 3)")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider", { name: /B horizontal/ }), { target: { value: "-3" } });
    fireEvent.change(screen.getByRole("slider", { name: /B vertical/ }), { target: { value: "-1" } });
    expect(screen.getByText("The displacements cancel exactly.")).toBeInTheDocument();
    expect(within(img).getByTestId("arrow-sum").tagName.toLowerCase()).toBe("circle");
    fireEvent.change(screen.getByRole("slider", { name: /B horizontal/ }), { target: { value: "0" } });
    fireEvent.change(screen.getByRole("slider", { name: /B vertical/ }), { target: { value: "0" } });
    expect(within(img).getByTestId("arrow-b").tagName.toLowerCase()).toBe("circle");
    expect(screen.getByText("A + B = (3, 1) + (0, 0) = (3, 1)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("radio", { name: "Head-to-tail" })).toBeChecked();
    expect(screen.getByRole("slider", { name: /B horizontal/ })).toHaveValue("-1");
    expect(screen.getByText("A + B = (3, 1) + (-1, 2) = (2, 3)")).toBeInTheDocument();
  });
});
