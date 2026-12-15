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

  it("preserves the slope for all 100 slope, intercept and signed-run combinations", () => {
    for (let m = -2; m <= 2; m++) {
      for (let b = -2; b <= 2; b++) {
        for (const run of [-2, -1, 1, 2] as const) {
          const state = linearModel(m, b, run);
          expect(state.run).toBe(run);
          expect(state.rise).toBeCloseTo(m * run);
          expect(state.endY).toBe(b + m * run);
          expect((state.endY - b) / run).toBeCloseTo(m);
          expect(state.left).toBeLessThanOrEqual(Math.min(0, run));
          expect(state.right).toBeGreaterThanOrEqual(Math.max(0, run));
          expect(Math.abs(state.endY)).toBeLessThanOrEqual(6);
        }
      }
    }
  });

  it("reverses the signed rise and run together without changing the function line", () => {
    render(<LinearLab />);
    const slope = screen.getByRole("slider", { name: /Slope m/ });
    const run = screen.getByRole("combobox", { name: /Signed run/ });
    fireEvent.change(slope, { target: { value: "-2" } });
    const line = screen.getByTestId("function-line");
    const before = ["x1", "x2", "y1", "y2"].map(attr => line.getAttribute(attr));
    expect(screen.getByText("Slope = -4 / 2 = -2")).toBeInTheDocument();
    fireEvent.change(run, { target: { value: "-2" } });
    expect(screen.getByText("Slope = 4 / -2 = -2")).toBeInTheDocument();
    expect(screen.getByTestId("rise-run")).toHaveAttribute("d", "M160 138 H116 V50");
    expect(screen.getByRole("img")).toHaveAccessibleName(/B at \(-2, 5\). Run -2, signed rise 4/);
    expect(["x1", "x2", "y1", "y2"].map(attr => line.getAttribute(attr))).toEqual(before);
    fireEvent.change(run, { target: { value: "-1" } });
    expect(screen.getByText("Slope = 2 / -1 = -2")).toBeInTheDocument();
    fireEvent.change(run, { target: { value: "1" } });
    expect(screen.getByText("Slope = -2 / 1 = -2")).toBeInTheDocument();
    expect(Array.from(run.querySelectorAll("option"), o => o.value)).toEqual(["-2", "-1", "1", "2"]);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(run).toHaveValue("2");
    expect(screen.getByText("Slope = 2 / 2 = 1")).toBeInTheDocument();
  });

  it("distinguishes origin ratios from slopes across all signed states", () => {
    render(<LinearLab />);
    const slope = screen.getByRole("slider", { name: /Slope m/ });
    const intercept = screen.getByRole("slider", { name: /Intercept b/ });
    const runControl = screen.getByRole("combobox", { name: /Signed run/ });
    for (let m = -2; m <= 2; m++) {
      fireEvent.change(slope, { target: { value: String(m) } });
      for (let b = -2; b <= 2; b++) {
        fireEvent.change(intercept, { target: { value: String(b) } });
        for (const run of [-2, -1, 1, 2] as const) {
          fireEvent.change(runControl, { target: { value: String(run) } });
          const {endY} = linearModel(m,b,run);
          expect(endY - m*run).toBe(b);
          expect(screen.getByTestId("origin-ratio")).toHaveTextContent(`At B, y/x = ${endY} / ${run} = ${endY/run}.`);
          expect(screen.getByTestId("proportional-status")).toHaveTextContent(b === 0 ? "Yes: the line passes through the origin" : "No: the line misses the origin");
          const segment = screen.queryByTestId("origin-to-b");
          if (b === 0) {
            expect(segment).not.toBeInTheDocument();
          } else {
            expect(segment).toHaveAttribute("x1", "160");
            expect(segment).toHaveAttribute("y1", "160");
            expect(segment).toHaveAttribute("x2", String(160+22*run));
            expect(segment).toHaveAttribute("y2", String(160-22*endY));
          }
        }
      }
    }
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByTestId("origin-ratio")).toHaveTextContent("At B, y/x = 3 / 2 = 1.5.");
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
