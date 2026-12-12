# Equation anatomy candidate: null electromagnetism on a spherical quotient

Research intake 2026-12-11; agent-assisted, not a registered equation specimen or Lean-checked result. Canonical source transcription, provenance hashes, proof audit, numerical replay and open gates: https://github.com/Svyable/hopf/blob/1840cf21e7d6a34c3daa9ca6eb848ec38e517707/docs/research-poincare-maxwell-2026-12-11.md .

## Typed notation map
- S^3_R: round three-sphere of radius R>0; Gamma <= SU(2): finite group acting freely by left multiplication; M=S^3_R/Gamma: spatial quotient. I* is the binary icosahedral group of order 120.
- lambda in C^2 identified with H (quaternions); lambda^dagger lambda=2E_n is the source's norm-shell constraint. Scaling the shell metric by R^2/(2E_n) produces the round metric of radius R.
- X_a(lambda)=lambda e_a/R: left-invariant orthonormal frame after metric scaling, with quaternionic units i,j,k. theta^a: dual one-forms. [X_a,X_b]=(2/R) epsilon_abc X_c is a Lie bracket, not a vector cross product.
- d: exterior derivative; star: Hodge star for the oriented spatial metric; curl X=(star d X^flat)^sharp. Musical maps flat/sharp convert vector fields to/from covectors. d theta^1=-(2/R)theta^2 wedge theta^3 implies curl X_a=-(2/R)X_a.
- E and F=cB: spatial vector fields with identical units; omega=2c/R; tau=omega t; A>0. E=A(cos tau X_1+sin tau X_2), F=A(sin tau X_1-cos tau X_2).
- d_t E=c curl F; d_t F=-c curl E; div E=div F=0: source-free Maxwell on the prescribed static product spacetime.
- E dot B=0 and |E|=c|B|=A: null-field conditions. u=epsilon_0 A^2: energy density; U=int_M u dV: total field energy; S=-cu X_3: Poynting vector.
- H_1(M;Z)=Gamma_ab: first integral homology is the abelianization of the fundamental group. On I*, the source imposes the integral-homology-sphere condition independently of Maxwell's equations.

## Dependencies and status
Frame descent -> coframe structure equations -> Hodge curl and divergence -> time evolution -> null invariants -> energy integral -> Poynting orbit closure.
Separate topology branch: finite SU(2) subgroup classification + abelianization + nontriviality -> binary icosahedral selection, conditional on the integral homology sphere requirement.
Separate model branch: E_n=120 m_e c^2/(alpha pi^2) * n/(n-1), R=2 hbar c/E_n and A^2=E_n/(epsilon_0 V). These are imposed physical scale/energy assignments, not classical Maxwell quantization. The resulting energy values may be compared with particle masses but are not predictions of charged particle identities or spin.

Counterexample specimen: take Gamma trivial or cyclic. The same Maxwell field exists, disproving selection of I* by vacuum Maxwell compatibility alone. At fixed R, scaling A changes energy continuously, disproving quantization by this construction alone.

## Formalization plan
Pin types for the group action and descended metric; prove frame equivariance, bracket, coframe identities, Hodge curl and divergence; prove Maxwell identities with explicit signs and time coordinate convention; establish energy and flow statements. Verify the separate classification bridge, then express the continuous-amplitude countermodel. No Lean source is asserted or shipped as certified. No generated site assets or registries changed: this is an editorial research intake for a future equation specimen, not a live lab feature.
