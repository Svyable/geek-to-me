/** Finite orbit of x ↦ r x (1 − x), including the initial value. */
export function logisticOrbit(r: number, initial: number, steps: number): number[] {
  if (!Number.isFinite(r) || r < 0 || r > 4 || !Number.isFinite(initial) || initial < 0 || initial > 1 || !Number.isInteger(steps) || steps < 0 || steps > 10000) {
    throw new RangeError("Expected r in [0,4], x in [0,1] and 0–10000 integer steps");
  }
  const values = [initial];
  for (let i = 0; i < steps; i++) {
    const x = values[i];
    values.push(r * x * (1 - x));
  }
  return values;
}
