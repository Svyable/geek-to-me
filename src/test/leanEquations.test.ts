import { describe, expect, it } from "vitest";
import { leanEquations } from "@/data/leanEquations";

const iconicEquationNames = [
  "Mass-Energy Equivalence",
  "Euler's Identity",
  "Gauss's Law",
  "Heat Equation",
  "Newton's Law of Gravitation",
  "Schrödinger Equation",
  "Boltzmann Entropy",
  "Ampère's Circuital Law",
  "Fourier Transform",
  "Einstein Field Equations",
  "Faraday's Law of Induction",
  "Euler-Lagrange Equation",
];

describe("Lean equation evidence", () => {
  it("provides copyable Lean code for every iconic equation", () => {
    expect(Object.keys(leanEquations)).toHaveLength(iconicEquationNames.length);
    for (const name of iconicEquationNames) {
      expect(leanEquations[name]?.code).toContain("import Mathlib");
      expect(["formalized", "starter", "not-tracked"]).toContain(leanEquations[name]?.status);
    }
  });

  it("marks an equation Formalized only with a direct pinned Lean source", () => {
    const formalized = Object.values(leanEquations).filter((entry) => entry.status === "formalized");
    expect(formalized.length).toBeGreaterThan(0);
    for (const entry of formalized) {
      expect(entry.source?.url).toMatch(
        /^https:\/\/github\.com\/leanprover-community\/mathlib4\/blob\/[a-f0-9]{40}\/.*\.lean/,
      );
    }
  });

  it("does not imply upstream verification for Starter entries", () => {
    const starters = Object.values(leanEquations).filter((entry) => entry.status === "starter");
    expect(starters).toHaveLength(11);
    for (const entry of starters) {
      expect(entry.source).toBeUndefined();
    }
  });

  it("links Euler's identity to the exact Mathlib theorem", () => {
    expect(leanEquations["Euler's Identity"].status).toBe("formalized");
    expect(leanEquations["Euler's Identity"].source?.label).toBe("Mathlib · Complex.exp_pi_mul_I");
    expect(leanEquations["Euler's Identity"].code).toContain("rw [Complex.exp_pi_mul_I]");
  });
});
