import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DerivativeLab, { derivativeModel } from "./DerivativeLab";

describe("derivative as a two-sided limit", () => {
  it("preserves both point incidences, exact signed quotient and dyadic error across all controls", () => {
    for (let a = -2; a <= 2; a++) {
      for (const side of [-1, 1] as const) {
        for (let power = 0; power <= 5; power++) {
          const m = derivativeModel(a, side, power);
          expect(m.h).not.toBe(0);
          expect(Math.sign(m.h)).toBe(side);
          expect(m.qx).toBe(a + m.h);
          expect(m.q).toBe(m.qx ** 2);
          expect(m.rise / m.h).toBe(m.secant);
          expect(m.tangent).toBe(2 * a);
          expect(m.error).toBe(m.h);
          const other = derivativeModel(a, side === 1 ? -1 : 1, power);
          const left = Math.min(m.secant, other.secant);
          const right = Math.max(m.secant, other.secant);
          expect(left).toBeLessThan(m.tangent);
          expect(right).toBeGreaterThan(m.tangent);
          expect(right-left).toBe(2*Math.abs(m.h));
          expect((left+right)/2).toBe(m.tangent);
          expect(other.qx).toBe(a-m.h);
          expect(m.tangentAtQ).toBe(m.p + m.tangent * m.h);
          expect(m.verticalGap).toBe(m.q - m.tangentAtQ);
          expect(m.verticalGap).toBe(m.h ** 2);
          expect(m.verticalGap).toBeGreaterThan(0);
          expect(m.tangentAtQ).toBeGreaterThanOrEqual(-1);
          expect(m.tangentAtQ).toBeLessThanOrEqual(9);
          if (power < 5) expect(derivativeModel(a, side, power + 1).verticalGap * 4).toBe(m.verticalGap);
          expect(Math.abs(m.error)).toBe(2 ** (-power));
          for (const [line, slope] of [[m.secantLine, m.secant], [m.tangentLine, m.tangent]] as const) {
            expect(line.left).toBeLessThanOrEqual(a);
            expect(line.right).toBeGreaterThanOrEqual(a);
            expect(line.leftY).toBeCloseTo(m.p + slope * (line.left - a));
            expect(line.rightY).toBeCloseTo(m.p + slope * (line.right - a));
            for (const x of [line.left, line.right]) expect(Math.abs(x)).toBeLessThanOrEqual(3);
            for (const y of [line.leftY, line.rightY]) {
              expect(y).toBeGreaterThanOrEqual(-1 - 1e-10);
              expect(y).toBeLessThanOrEqual(9 + 1e-10);
            }
          }
          expect(m.secantLine.left).toBeLessThanOrEqual(m.qx + 1e-10);
          expect(m.secantLine.right).toBeGreaterThanOrEqual(m.qx - 1e-10);
        }
      }
    }
  });

  it("shows two-sided slopes with a distinct opposite point, halves the bracket, and resets", () => {
    render(<DerivativeLab/>);
    const toggle = screen.getByRole("checkbox", {name:"Compare both approach directions"});
    const direction = screen.getByRole("combobox", {name:/Approach from/});
    const halvings = screen.getByRole("slider", {name:/Halvings/});
    expect(screen.queryByTestId("opposite-secant-line")).not.toBeInTheDocument();
    fireEvent.click(toggle);
    expect(screen.getByTestId("slope-bracket")).toHaveTextContent("Left slope 1 < tangent slope 2 < right slope 3.");
    expect(screen.getByTestId("slope-width")).toHaveTextContent("Width of slope bracket = 2.");
    expect(screen.getByTestId("opposite-point")).toHaveAttribute("d","M120 251 l4 4 -4 4 -4 -4 Z");
    expect(screen.getByRole("img")).toHaveAccessibleName(/Opposite secant through \(0, 0\) has slope 1/);
    fireEvent.change(halvings,{target:{value:"1"}});
    expect(screen.getByTestId("slope-bracket")).toHaveTextContent("Left slope 1.5 < tangent slope 2 < right slope 2.5.");
    expect(screen.getByTestId("slope-width")).toHaveTextContent("Width of slope bracket = 1.");
    fireEvent.change(direction,{target:{value:"-1"}});
    expect(screen.getByTestId("slope-width")).toHaveTextContent("Width of slope bracket = 1.");
    expect(screen.getByRole("img")).toHaveAccessibleName(/Opposite secant through \(1.5, 2.25\) has slope 2.5/);
    fireEvent.click(screen.getByRole("button",{name:"Reset"}));
    expect(toggle).not.toBeChecked();
    expect(screen.queryByTestId("opposite-point")).not.toBeInTheDocument();
  });

  it("updates geometry and readout for both directions, zero tangent, and reset", () => {
    render(<DerivativeLab/>);
    const point = screen.getByRole("slider", {name:/Fixed point a/});
    const halvings = screen.getByRole("slider", {name:/Halvings/});
    const direction = screen.getByRole("combobox", {name:/Approach from/});
    expect(screen.getByText("Secant slope = 3")).toBeInTheDocument();
    expect(screen.getByTestId("signed-step")).toHaveAttribute("d", "M146 229 H172 V151");
    expect(screen.getByText("Vertical gap above tangent = 1")).toBeInTheDocument();
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("x1", "172");
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("x2", "172");
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("y1", "177");
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("y2", "151");
    fireEvent.change(direction, {target:{value:"-1"}});
    fireEvent.change(halvings, {target:{value:"1"}});
    expect(screen.getByText("Secant slope = 1.5")).toBeInTheDocument();
    expect(screen.getByText("Signed slope error = -0.5")).toBeInTheDocument();
    expect(screen.getByText("Vertical gap above tangent = 0.25")).toBeInTheDocument();
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("x1", "133");
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("x2", "133");
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("y1", "255");
    expect(screen.getByTestId("tangent-gap")).toHaveAttribute("y2", "248.5");
    expect(screen.getByRole("img")).toHaveAccessibleName(/Q at \(0.5, 0.25\)/);
    fireEvent.change(point, {target:{value:"0"}});
    expect(screen.getByText("Tangent slope = 0")).toBeInTheDocument();
    expect(screen.getByTestId("tangent-line")).toHaveAttribute("y1", "255");
    expect(screen.getByTestId("tangent-line")).toHaveAttribute("y2", "255");
    fireEvent.click(screen.getByRole("button", {name:"Reset"}));
    expect(point).toHaveValue("1");
    expect(halvings).toHaveValue("0");
    expect(direction).toHaveValue("1");
    expect(screen.getByText("Vertical gap above tangent = 1")).toBeInTheDocument();
    expect(screen.getByText("Secant slope = 3")).toBeInTheDocument();
  });
});
