import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import UnitCircleLab, { degreeToPiFraction, unitCircleModel, rotationComposition, rotationVelocity, referenceAngle } from "./UnitCircleLab";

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

  it("folds every degree state into a reference angle with the same unsigned leg lengths", () => {
    for (let angle = 0; angle <= 360; angle++) {
      const alpha = referenceAngle(angle);
      expect(Number.isInteger(alpha)).toBe(true);
      expect(alpha).toBeGreaterThanOrEqual(0);
      expect(alpha).toBeLessThanOrEqual(90);
      const original = unitCircleModel(angle);
      const folded = unitCircleModel(alpha);
      expect(Math.abs(original.cosine)).toBeCloseTo(folded.cosine, 12);
      expect(Math.abs(original.sine)).toBeCloseTo(folded.sine, 12);
    }
    expect([0,45,90,135,180,225,270,315,360].map(referenceAngle)).toEqual([0,45,90,45,0,45,90,45,0]);
  });

  it("keeps leg lengths unsigned across reflections, describes axis boundaries and resets", () => {
    render(<UnitCircleLab />);
    const slider = screen.getByRole("slider", { name: /Angle θ/ });
    expect(screen.getByTestId("reference-state")).toHaveTextContent("degenerate");
    for (const [angle, coordinate] of [
      [45, "0.7071 + 0.7071i"], [135, "-0.7071 + 0.7071i"],
      [225, "-0.7071 − 0.7071i"], [315, "0.7071 − 0.7071i"],
    ] as const) {
      fireEvent.change(slider, { target: { value: String(angle) } });
      expect(screen.getByTestId("reference-angle")).toHaveTextContent("45°");
      expect(screen.getByTestId("reference-legs")).toHaveTextContent("Horizontal leg length ≈ 0.7071; vertical leg length ≈ 0.7071; hypotenuse = 1.");
      expect(screen.getByTestId("complex-coordinate")).toHaveTextContent(coordinate);
      expect(screen.getByTestId("reference-state")).toHaveTextContent("coordinates carry direction");
    }
    for (const angle of [0,90,180,270,360]) {
      fireEvent.change(slider, { target: { value: String(angle) } });
      expect(screen.getByTestId("reference-state")).toHaveTextContent("degenerate");
      expect(screen.getByTestId("reference-angle")).toHaveTextContent(angle % 180 === 0 ? "0°" : "90°");
    }
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByTestId("reference-angle")).toHaveTextContent("0°");
    expect(screen.getByTestId("reference-legs")).toHaveTextContent("Horizontal leg length ≈ 1.0000; vertical leg length ≈ 0.0000");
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

describe("multiplication of unit complex rotations", () => {
  it("agrees with angle addition and preserves unit magnitude for integer degree states", () => {
    let maxError = 0;
    for (let a = 0; a <= 360; a++) for (let b = 0; b <= 360; b++) {
      const { product, total, wrapped } = rotationComposition(a, b);
      const direct = unitCircleModel(a + b);
      maxError = Math.max(maxError, Math.abs(product.re - direct.cosine),
        Math.abs(product.im - direct.sine), Math.abs(product.re ** 2 + product.im ** 2 - 1));
      if (total !== a + b || wrapped !== (a + b) % 360) throw new Error("Incorrect angle sum");
    }
    expect(maxError).toBeLessThan(1e-12);
    expect(rotationComposition(90, 90).product).toEqual({ re: -1, im: 0 });
    expect(rotationComposition(270, 180).product).toEqual({ re: 0, im: 1 });
    expect(rotationComposition(360, 360)).toMatchObject({ total: 720, wrapped: 0, product: { re: 1, im: 0 } });
  });

  it("shares the first angle, updates the product and handles full turns and reset", () => {
    render(<UnitCircleLab />);
    const first = screen.getByRole("slider", { name: /Angle θ/ });
    const second = screen.getByRole("slider", { name: /Second angle φ/ });
    expect(second).toHaveValue("90");
    expect(screen.getByTestId("rotation-product")).toHaveTextContent("0.0000 − 1.0000i");
    fireEvent.click(screen.getByRole("button", { name: "Try two quarter turns" }));
    expect(first).toHaveValue("90");
    expect(second).toHaveValue("90");
    expect(screen.getByTestId("rotation-product")).toHaveTextContent("-1.0000 + 0.0000i");
    expect(screen.getByTestId("product-rotation-point")).toHaveAttribute("d", "M50 145 l5 5 -5 5 -5 -5 Z");
    fireEvent.change(first, { target: { value: "270" } });
    fireEvent.change(second, { target: { value: "180" } });
    expect(screen.getByTestId("rotation-sum")).toHaveTextContent("450° = 5π/2 radians; direction 90°");
    expect(screen.getByTestId("rotation-product")).toHaveTextContent("0.0000 + 1.0000i");
    fireEvent.click(screen.getByRole("button", { name: "Second 360°" }));
    expect(screen.getByTestId("rotation-sum")).toHaveTextContent("630° = 7π/2 radians; direction 270°");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(first).toHaveValue("180");
    expect(second).toHaveValue("90");
  });
});

describe("rotation velocity per radian", () => {
  it("has unit speed, is perpendicular to the radius, and agrees with the numerical derivative", () => {
    const h = 1e-4;
    for (let angle = 0; angle <= 360; angle++) {
      const { x, y, vx, vy, start, end, head } = rotationVelocity(angle);
      expect(x * vx + y * vy).toBeCloseTo(0, 12);
      expect(vx * vx + vy * vy).toBeCloseTo(1, 12);
      expect(x * vy - y * vx).toBeCloseTo(1, 12);
      const t = angle * Math.PI / 180;
      expect(vx).toBeCloseTo((Math.cos(t + h) - Math.cos(t - h)) / (2 * h), 7);
      expect(vy).toBeCloseTo((Math.sin(t + h) - Math.sin(t - h)) / (2 * h), 7);
      expect(end.x - start.x).toBeCloseTo(70 * vx, 10);
      expect(start.y - end.y).toBeCloseTo(70 * vy, 10);
      for (const p of [start, end, ...head]) {
        expect(p.x).toBeGreaterThan(0);
        expect(p.x).toBeLessThan(300);
        expect(p.y).toBeGreaterThan(0);
        expect(p.y).toBeLessThan(300);
      }
    }
    expect(rotationVelocity(0)).toMatchObject({ vx: 0, vy: 1 });
    expect(rotationVelocity(90)).toMatchObject({ vx: -1, vy: 0 });
    expect(rotationVelocity(180)).toMatchObject({ vx: 0, vy: -1 });
    expect(rotationVelocity(270)).toMatchObject({ vx: 1, vy: 0 });
    expect(rotationVelocity(360)).toEqual(rotationVelocity(0));
  });

  it("keeps the velocity control synchronized with the original circle and reset", () => {
    render(<UnitCircleLab />);
    const slider = screen.getByRole("slider", { name: /Velocity angle/ });
    const first = screen.getByRole("slider", { name: /Angle θ/ });
    expect(slider).toHaveValue("180");
    expect(screen.getByTestId("velocity-value")).toHaveTextContent("0.0000 − 1.0000i");
    fireEvent.change(slider, { target: { value: "90" } });
    expect(first).toHaveValue("90");
    expect(screen.getByTestId("velocity-position")).toHaveTextContent("0.0000 + 1.0000i");
    expect(screen.getByTestId("velocity-value")).toHaveTextContent("-1.0000 + 0.0000i");
    expect(screen.getByTestId("velocity-arrow")).toHaveAttribute("x2", "80");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(slider).toHaveValue("180");
    expect(screen.getByTestId("velocity-arrow")).toHaveAttribute("y2", "220");
  });
});
