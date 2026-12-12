/** Subdivide every piece of a fixed whole into k equal pieces.
 * Domain: integers 0 <= numerator <= denominator, denominator and k positive.
 * All cell boundaries are normalized to the same whole [0,1].
 */
export function fractionSubdivision(numerator: number, denominator: number, k: number) {
  const row = (selected: number, total: number) => ({
    selected, total,
    cells: Array.from({ length: total }, (_, i) => ({
      start: i / total, end: (i + 1) / total, selected: i < selected,
    })),
  });
  return { original: row(numerator, denominator), subdivided: row(numerator * k, denominator * k) };
}
