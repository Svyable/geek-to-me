import { describe, expect, it } from "vitest";
import { heatAmplitude, heatMean, heatModes, heatTemperature, heatVariance } from "./heatSpectrum";

describe("periodic heat equation: finite spectral solution", () => {
  it("recovers the initial profile and preserves the constant mode", () => {
    for (const x of [0, 0.3, Math.PI, 2 * Math.PI]) {
      const initial = heatMean + heatModes.reduce((s, m) => s + m.amplitude * Math.cos(m.frequency * x), 0);
      expect(heatTemperature(x, 0.5, 0)).toBeCloseTo(initial, 12);
      expect(heatTemperature(x, 0, 5)).toBeCloseTo(initial, 12);
    }
    expect(heatAmplitude(0, heatMean, 1, 100)).toBe(heatMean);
  });
  it("is periodic, conserves its mean, and approaches uniform temperature", () => {
    for (const t of [0, 0.1, 1, 10]) {
      expect(heatTemperature(0.4, 0.5, t)).toBeCloseTo(heatTemperature(0.4 + 2 * Math.PI, 0.5, t), 12);
      const average = Array.from({length: 128}, (_, i) => heatTemperature(i * 2 * Math.PI / 128, 0.5, t)).reduce((a,b) => a+b, 0) / 128;
      expect(average).toBeCloseTo(heatMean, 12);
    }
    expect(heatTemperature(0.4, 1, 30)).toBeCloseTo(heatMean, 10);
  });
  it("damps high frequencies faster and decreases variance", () => {
    expect(heatAmplitude(7, 1, 0.5, 0.2)).toBeLessThan(heatAmplitude(1, 1, 0.5, 0.2));
    expect(heatVariance(1, 0)).toBeCloseTo(0.49, 12);
    expect(heatVariance(1, 0.5)).toBeLessThan(heatVariance(1, 0.1));
    expect(heatVariance(1, 0.1)).toBeLessThan(heatVariance(1, 0));
    expect(heatVariance(1, 30)).toBeLessThan(1e-20);
  });
  it("satisfies u_t = alpha u_xx in a centered-difference check", () => {
    const h = 1e-4, alpha = 0.4, t = 0.2;
    for (const x of [0.1, 0.7, 2, 4.2]) {
      const dt = (heatTemperature(x, alpha, t+h)-heatTemperature(x, alpha, t-h))/(2*h);
      const dxx = (heatTemperature(x+h, alpha, t)-2*heatTemperature(x, alpha, t)+heatTemperature(x-h, alpha, t))/(h*h);
      expect(dt).toBeCloseTo(alpha*dxx, 5);
    }
  });
});
