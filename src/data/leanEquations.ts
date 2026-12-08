export type LeanStatus = "formalized" | "starter" | "not-tracked";

export interface LeanEquation {
  status: LeanStatus;
  code: string;
  source?: {
    label: string;
    url: string;
  };
}

/**
 * Lean representations for the homepage's iconic equations.
 *
 * "formalized" is reserved for entries with a direct upstream Lean source.
 * Starters are illustrative modeling signatures, not checked formalizations.
 */
export const leanEquations: Record<string, LeanEquation> = {
  "Mass-Energy Equivalence": {
    status: "starter",
    code: `import Mathlib

/-- Algebraic mass-energy relation; not a relativistic physical model. -/
def massEnergy (m c : ℝ) : ℝ := m * c ^ 2

example (m c : ℝ) : massEnergy m c = m * c ^ 2 := rfl`,
  },
  "Euler's Identity": {
    status: "formalized",
    code: `import Mathlib.Analysis.SpecialFunctions.Trigonometric.Basic

/-- Euler's identity, using Mathlib's proved exp_pi_mul_I theorem. -/
example : Complex.exp (Real.pi * Complex.I) + 1 = 0 := by
  rw [Complex.exp_pi_mul_I]
  simp`,
    source: {
      label: "Mathlib · Complex.exp_pi_mul_I",
      url: "https://github.com/leanprover-community/mathlib4/blob/9f5e3ee2890d150b4b0cd169c90365256c03287b/Mathlib/Analysis/SpecialFunctions/Trigonometric/Basic.lean#L1230-L1231",
    },
  },
  "Gauss's Law": {
    status: "starter",
    code: `import Mathlib

/-- Scalar interface for ∇ · E = ρ / ε₀; fields are abstracted as scalars. -/
def gaussLaw (divE ρ ε₀ : ℝ) : Prop :=
  divE = ρ / ε₀`,
  },
  "Heat Equation": {
    status: "starter",
    code: `import Mathlib

/-- Scalar interface for ∂u/∂t = α∇²u. -/
def heatEquation (duDt laplacianU α : ℝ) : Prop :=
  duDt = α * laplacianU`,
  },
  "Newton's Law of Gravitation": {
    status: "starter",
    code: `import Mathlib

/-- Scalar magnitude of Newtonian gravitational force. -/
def gravitationalForce (G m₁ m₂ r : ℝ) : ℝ :=
  G * m₁ * m₂ / r ^ 2`,
  },
  "Schrödinger Equation": {
    status: "starter",
    code: `import Mathlib

/-- Abstract complex scalar balance iℏ(∂ψ/∂t) = Hψ. -/
def schrodingerEquation (ℏ dψDt Hψ : ℂ) : Prop :=
  Complex.I * ℏ * dψDt = Hψ`,
  },
  "Boltzmann Entropy": {
    status: "starter",
    code: `import Mathlib

/-- S = k_B log Ω, with Ω represented as a real scalar. -/
def boltzmannEntropy (kB Ω : ℝ) : ℝ :=
  kB * Real.log Ω`,
  },
  "Ampère's Circuital Law": {
    status: "starter",
    code: `import Mathlib

/-- Scalar interface for ∮ B · dℓ = μ₀I. -/
def ampereCircuitalLaw (circulationB μ₀ I : ℝ) : Prop :=
  circulationB = μ₀ * I`,
  },
  "Fourier Transform": {
    status: "starter",
    code: `import Mathlib

open MeasureTheory

/-- A direct Lean/Mathlib expression of the Fourier integral. -/
noncomputable def fourierTransform (f : ℝ → ℂ) (ξ : ℝ) : ℂ :=
  ∫ x : ℝ, f x * Complex.exp (-2 * Real.pi * Complex.I * x * ξ)`,
  },
  "Einstein Field Equations": {
    status: "starter",
    code: `import Mathlib

/-- Component-wise scalar signature; tensors and geometry are abstracted. -/
def einsteinFieldEquation
    (Rμν R gμν Λ G c Tμν : ℝ) : Prop :=
  Rμν - (1 / 2 : ℝ) * R * gμν + Λ * gμν =
    (8 * Real.pi * G / c ^ 4) * Tμν`,
  },
  "Faraday's Law of Induction": {
    status: "starter",
    code: `import Mathlib

/-- Scalar interface for ∇ × E = −∂B/∂t. -/
def faradayLaw (curlE dBDt : ℝ) : Prop :=
  curlE = -dBDt`,
  },
  "Euler-Lagrange Equation": {
    status: "starter",
    code: `import Mathlib

/-- Scalar interface for d/dt(∂L/∂q̇) − ∂L/∂q = 0. -/
def eulerLagrangeEquation (dDt_dLdQdot dLdQ : ℝ) : Prop :=
  dDt_dLdQdot - dLdQ = 0`,
  },
};
