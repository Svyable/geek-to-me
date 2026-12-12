import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import LinearLab, { linearModel } from "./LinearLab";

describe("linear functions", () => {
  it("keeps the signed rise independent of intercept, including zero and negative slopes", () => {
    for (let m = -2; m <= 2; m++) {
      for (let b = -2; b <= 2; b++) {
        const state = linearModel(m, b);
        expect(state.run).toBe(2);
        expect(state.rise).toBe(2 * m);
        expect(state.endY).toBe(b + 2 * m);
        expect((state.endY - b) / state.run).toBe(m);
        expect(state.left).toBeLessThanOrEqual(0);
        expect(state.right).toBeGreaterThanOrEqual(2);
        expect(state.leftY).toBeCloseTo(m * state.left + b);
        expect(state.rightY).toBeCloseTo(m * state.right + b);
        for (const value of [state.left, state.right, state.leftY, state.rightY]) {
          expect(Math.abs(value)).toBeLessThanOrEqual(6);
        }
        expect(Math.max(Math.abs(state.left), Math.abs(state.leftY))).toBeCloseTo(6);
        expect(Math.max(Math.abs(state.right), Math.abs(state.rightY))).toBeCloseTo(6);
      }
    }
  });

  it("updates slope, intercept, diagram and text together; resets to the worked example", () => {
    render(<LinearLab />);
    const slope = screen.getByRole("slider", { name: /Slope m/ });
    const intercept = screen.getByRole("slider", { name: /Intercept b/ });
    expect(screen.getByRole("img")).toHaveAccessibleName(/A at \(0, 1\), B at \(2, 3\)/);
    expect(screen.getByTestId("rise-run")).toHaveAttribute("d", "M160 138 H204 V94");
    fireEvent.change(intercept, { target: { value: "-2" } });
    expect(screen.getByText("Slope = 2 / 2 = 1")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/A at \(0, -2\), B at \(2, 0\)/);
    fireEvent.change(slope, { target: { value: "-2" } });
    expect(screen.getByText("Run = 2; signed rise = -4.")).toBeInTheDocument();
    expect(screen.getByTestId("rise-run")).toHaveAttribute("d", "M160 204 H204 V292");
    expect(screen.getByRole("img")).toHaveAccessibleName(/B at \(2, -6\)/);
    fireEvent.change(slope, { target: { value: "0" } });
    expect(screen.getByText("Horizontal: no rise.")).toBeInTheDocument();
    expect(screen.getByTestId("function-line")).toHaveAttribute("y1", "204");
    expect(screen.getByTestId("function-line")).toHaveAttribute("y2", "204");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(slope).toHaveValue("1");
    expect(intercept).toHaveValue("1");
    expect(screen.getByText("Slope = 2 / 2 = 1")).toBeInTheDocument();
  });
});
