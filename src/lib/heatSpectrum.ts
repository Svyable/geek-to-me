/** Finite cosine series on the dimensionless periodic interval [0, 2π]. */
export const heatMean = 2;
export const heatModes = [
  { frequency: 1, amplitude: 0.8 },
  { frequency: 3, amplitude: 0.5 },
  { frequency: 7, amplitude: 0.3 },
] as const;
export function heatAmplitude(n: number, a: number, alpha: number, t: number) {
  return a * Math.exp(-alpha * n * n * t);
}
export function heatTemperature(x: number, alpha: number, t: number) {
  return heatModes.reduce((sum, {frequency, amplitude}) =>
    sum + heatAmplitude(frequency, amplitude, alpha, t) * Math.cos(frequency * x), heatMean);
}
/** Spatial mean of (u - mean)^2 by cosine orthogonality (Parseval). */
export function heatVariance(alpha: number, t: number) {
  return heatModes.reduce((sum, {frequency, amplitude}) =>
    sum + heatAmplitude(frequency, amplitude, alpha, t) ** 2 / 2, 0);
}
