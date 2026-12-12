/** Equal subdivisions of one whole. Inputs are integer counts, not measured areas. */
export function fractionPartitions(numerator: number, denominator: number, factor: number) {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) ||
      !Number.isSafeInteger(factor) || denominator < 1 || numerator < 0 ||
      numerator > denominator || factor < 1 || denominator * factor > 32) {
    throw new RangeError("Expected a proper or whole fraction with at most 32 refined parts");
  }
  const row = (n: number, d: number) => ({
    numerator: n,
    denominator: d,
    cells: Array.from({ length: d }, (_, i) => i < n),
  });
  return { original: row(numerator, denominator), refined: row(numerator * factor, denominator * factor) };
}
