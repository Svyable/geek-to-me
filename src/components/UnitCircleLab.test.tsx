import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import UnitCircleLab, { degreeToPiFraction, unitCircleModel } from "./UnitCircleLab";

describe("unit circle to waves", () => {
  it("converts every integer degree control state to an exact reduced rational multiple of pi", () => {
    for (let angle = 0; angle <= 360; angle++) {
      const { numerator, denominator } = degreeToPiFraction(angle);
      expect(Number.isInteger(numerator) && Number.isInteger(denominator)).toBe(true);
      expect(denominator).toBeGreaterThan(0);
      expect(180 * numerator).toBe(angle * denominator);
      for (let d = 2; d <= denominator; d++) {
        expect(numerator % d === 0 && denominator % d === 0).toBe(false);
      }
    }
    expect(degreeToPiFraction(0)).toEqual({ numerator: 0, denominator: 1 });
    expect(degreeToPiFraction(45)).toEqual({ numerator: 1, denominator: 4 });
    expect(degreeToPiFraction(270)).toEqual({ numerator: 3, denominator: 2 });
    expect(degreeToPiFraction(360)).toEqual({ numerator: 2, denominator: 1 });
  });

  it("places cardinal angles and the full-turn boundary on both diagrams", () => {
    for (const [angle, cos, sin, x] of [[0,1,0,36],[90,0,1,102],[180,-1,0,168],[270,0,-1,234],[360,1,0,300]]) {
      const m = unitCircleModel(angle);
      expect([m.cosine, m.sine]).toEqual([cos, sin]);
      expect(m.circle).toEqual({ x: 150 + 100*cos, y: 150 - 100*sin });
      expect(m.wave).toEqual({ x, cosineY: 105 - 70*cos, sineY: 105 - 70*sin });
    }
  });

  it("keeps the projections synchronized and numerically preserves magnitude and half-turn symmetry", () => {
    for (let angle = 0; angle <= 360; angle++) {
      const { cosine, sine, circle, wave } = unitCircleModel(angle);
      expect(cosine*cosine + sine*sine).toBeCloseTo(1, 12);
      expect((circle.x-150)/100).toBeCloseTo((105-wave.cosineY)/70, 12);
      expect((150-circle.y)/100).toBeCloseTo((105-wave.sineY)/70, 12);
      const half = unitCircleModel(angle + 180);
      expect(half.cosine).toBeCloseTo(-cosine, 12);
      expect(half.sine).toBeCloseTo(-sine, 12);
    }
    expect(unitCircleModel(45).sine).toBeCloseTo(Math.SQRT1_2, 12);
    expect(unitCircleModel(45).cosine).toBeCloseTo(Math.SQRT1_2, 12);
  });

  it("updates both diagrams and text with slider and preset buttons, then resets", () => {
    render(<UnitCircleLab />);
    const slider = screen.getByRole("slider", { name: /Angle θ/ });
    expect(slider).toHaveValue("180");
    expect(screen.getByTestId("radian-angle")).toHaveTextContent("180° = π radians");
    expect(screen.getByTestId("complex-coordinate")).toHaveTextContent("-1.0000 + 0.0000i");
    fireEvent.change(slider, { target: { value: "90" } });
    expect(screen.getByTestId("circle-point")).toHaveAttribute("cy", "50");
    expect(screen.getByTestId("cosine-point")).toHaveAttribute("cx", "102");
    expect(screen.getByTestId("cosine-point")).toHaveAttribute("cy", "105");
    expect(screen.getByTestId("sine-point")).toHaveAttribute("y", "32");
    expect(screen.getByTestId("radian-angle")).toHaveTextContent("90° = π/2 radians");
    expect(screen.getByTestId("complex-coordinate")).toHaveTextContent("0.0000 + 1.0000i");
    expect(screen.getByText("θ = 90°; cos θ = 0.0000; sin θ = 1.0000")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "270°" }));
    expect(slider).toHaveValue("270");
    expect(screen.getByTestId("radian-angle")).toHaveTextContent("270° = 3π/2 radians");
    expect(screen.getByTestId("complex-coordinate")).toHaveTextContent("0.0000 − 1.0000i");
    expect(screen.getByRole("img", { name: /Unit circle at 270 degrees: cosine 0.0000, sine -1.0000/ })).toBeInTheDocument();
    expect(screen.getByTestId("sine-point")).toHaveAttribute("y", "172");
    fireEvent.click(screen.getByRole("button", { name: "360°" }));
    expect(screen.getByTestId("cosine-point")).toHaveAttribute("cx", "300");
    expect(screen.getByTestId("radian-angle")).toHaveTextContent("360° = 2π radians");
    fireEvent.change(slider, { target: { value: "1" } });
    expect(screen.getByTestId("radian-angle")).toHaveTextContent("1° = π/180 radians");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(slider).toHaveValue("180");
    expect(screen.getByTestId("circle-point")).toHaveAttribute("cx", "50");
  });
});
