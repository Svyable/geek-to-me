import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import HarmonicSquareLab, { squareResidue, stringHarmonic } from "./HarmonicSquareLab";

describe("square-clock mathematics", () => {
  it("has precisely four quadratic residues modulo 12 and a six-step period", () => {
    const residues = new Set(Array.from({ length: 12 }, (_, k) => squareResidue(k + 1)));
    expect([...residues].sort((a, b) => a - b)).toEqual([0, 1, 4, 9]);
    for (let n = -72; n <= 72; n++) {
      expect(squareResidue(n + 6)).toBe(squareResidue(n));
      expect(squareResidue(n)).toBeGreaterThanOrEqual(0);
      expect(squareResidue(n)).toBeLessThan(12);
    }
    expect(squareResidue(12)).toBe(0);
    expect(squareResidue(13)).toBe(1);
    expect(squareResidue(14)).toBe(4);
  });

  it("counts fixed-end string nodes and frequencies without confusing n and n squared", () => {
    for (let n = 1; n <= 24; n++) {
      const model = stringHarmonic(n, 110);
      expect(model.frequencyHz).toBe(110 * n);
      expect(model.totalNodes).toBe(n + 1);
      expect(model.interiorNodes).toBe(n - 1);
    }
    expect(stringHarmonic(1, 110)).toEqual({
      frequencyHz: 110, totalNodes: 2, interiorNodes: 0,
    });
  });

  it("updates clock residues, the visible wave's node count, and frequency together", () => {
    render(<HarmonicSquareLab />);
    const index = screen.getByRole("slider", { name: "Harmonic index n" });
    expect(screen.getByText("3² = 9")).toBeInTheDocument();
    expect(screen.getByText("330 Hz")).toBeInTheDocument();
    expect(screen.getByTestId("wave-nodes").querySelectorAll("circle")).toHaveLength(4);

    fireEvent.change(index, { target: { value: "13" } });
    expect(screen.getByText("13² = 169")).toBeInTheDocument();
    expect(screen.getByText("169 mod 12 = 1")).toBeInTheDocument();
    expect(screen.getByText("1430 Hz")).toBeInTheDocument();
    expect(screen.getByTestId("wave-nodes").querySelectorAll("circle")).toHaveLength(14);

    const base = screen.getByRole("slider", { name: "Fundamental frequency (Hz)" });
    fireEvent.change(base, { target: { value: "220" } });
    expect(screen.getByText("2860 Hz")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Set n to 12" }));
    expect(index).toHaveValue("12");
    expect(screen.getByText("144 mod 12 = 0")).toBeInTheDocument();
    expect(screen.getByText("2640 Hz")).toBeInTheDocument();
    expect(screen.getByTestId("wave-nodes").querySelectorAll("circle")).toHaveLength(13);
  });
});
