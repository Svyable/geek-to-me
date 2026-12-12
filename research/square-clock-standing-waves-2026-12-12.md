# Square clocks and standing waves — source and evidence note

Date: 2026-12-12. Reference: an image supplied in conversation entitled
“1 to 12 Harmonics / Nodes and HRZ / 1 to 144.” This note reconstructs
only identifiable mathematics. It does not reproduce the screenshot or
assert provenance or reproduction rights for the original notes.

## Directly observable in the supplied image

- Twelve labeled entries appear with the consecutive squares
  1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.
- A clock-like arrangement marks 12, 3, 6, and 9 and shows four
  internal quadrants.
- Further numbers include 169, 225, and 256. These are 13², 15²,
  and 16²; the consecutive sequence also contains 14² = 196.
- The lower scatterplot has no clearly defined axes or data-generation
  rule in the provided crop. Do not infer its numerical meaning.
- “HRZ” appears in the title; its precise meaning has not been
  independently established. Do not silently relabel every square as Hz.

## Mathematical reconstruction: exact

For each integer n >= 1, s(n) = n² and

    s(n+1) - s(n) = 2n + 1.

The residues of squares modulo twelve are exactly {0, 1, 4, 9}.
Indeed, n modulo six takes values 0, 1, 2, 3, 4, 5, giving squared
remainders 0, 1, 4, 9, 4, 1 modulo twelve. Moreover,

    (n+6)² - n² = 12(n+3),

so the sequence of squared residues repeats every six steps, even
though it is displayed on a twelve-position clock.

This is an arithmetic statement, not an acoustic frequency law.

## Separately grounded physical model

For an ideal, uniform, perfectly flexible string fixed at x = 0
and x = L, standing-wave shapes are proportional to

    sin(n π x / L),    n = 1, 2, 3, ...

The frequencies are f_n = n f_1, not n² f_1. The zeros at
x = k L / n, k = 0, ..., n, give n + 1 nodes **including**
the two fixed endpoints, and n - 1 interior nodes.

Reference: Carnegie Mellon University, *Introduction to Computer Music*,
§12.0, https://www.cs.cmu.edu/~15322/book/ch12/00.html .

Other physical systems can have different mode spectra. The graph in the
browser is a sampled fixed-time sinusoid, not a measured instrument,
a computed eigenmode of an arbitrary object, or a sound generator.

## Instructional experiment and falsifiers

Explore n = 1..24 in the Notation Lab's “Square clocks & harmonics” panel.

1. Predict whether 14² is 196 or 225 before moving beyond n = 12.
2. Predict which positions n² can occupy modulo twelve. Then verify the
   complete set {0, 1, 4, 9} by considering one full period.
3. Compare n = 3 and n = 9: both squares have residue nine, although
   the strings have different frequencies and node counts.
4. Change f_1 while holding n constant. The frequency must change;
   the square and modular residue must not.
5. At n = 1 the string has zero interior nodes; at n = 12 it has eleven.

The finite residue claim follows from modular arithmetic. The
wave-frequency relationship follows from the stated fixed-string
boundary conditions, not from the image or pattern matching.

No Lean verification is claimed for these exercises.
