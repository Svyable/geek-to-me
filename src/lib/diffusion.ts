/** Real-line heat kernel for diffusivity > 0 and time > 0. */
export function heatKernel(x: number, alpha: number, time: number) {
  return Math.exp(-x*x/(4*alpha*time))/Math.sqrt(4*Math.PI*alpha*time);
}
/** Exact combinatorial law of a symmetric walk (floating-point probabilities).
 * Step length chosen so total variance equals 2*alpha*time for every n.
 */
export function walkDistribution(n: number, alpha: number, time: number) {
  const step = Math.sqrt(2*alpha*time/n);
  let probability = 2 ** (-n);
  return Array.from({length:n+1}, (_, k) => {
    const point = {x:(2*k-n)*step, probability};
    probability *= (n-k)/(k+1);
    return point;
  });
}
