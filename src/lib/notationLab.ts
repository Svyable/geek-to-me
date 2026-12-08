// Deterministic, bounded browser experiments. No external services.
export function rotation(degrees: number) {
  const t = degrees * Math.PI / 180;
  return { re: Math.cos(t), im: Math.sin(t) };
}
export function squareSum(x: number, terms: number) {
  let s = 0;
  for (let k = 0; k < terms; k++) {
    const n = 2*k+1;
    s += Math.sin(n*x)/n;
  }
  return 4*s/Math.PI;
}
export function quantifiers(matrix: boolean[][]) {
  return {
    everyHasSome: matrix.every(row => row.some(Boolean)),
    someForEvery: matrix[0]?.some((_, j) => matrix.every(row => row[j])) ?? false,
  };
}
export function primesThrough(n: number): number[] {
  if (!Number.isInteger(n) || n < 0 || n > 100000) throw new RangeError("Expected integer in [0, 100000]");
  const sieve = new Uint8Array(n+1);
  const primes: number[] = [];
  for (let p = 2; p <= n; p++) {
    if (!sieve[p]) {
      primes.push(p);
      for (let k = p*p; k <= n; k += p) sieve[k] = 1;
    }
  }
  return primes;
}
// Token conversion only; no claim of syntactic or semantic equivalence.
export const notation = [
  { glyph:"α", latex:"\\alpha", lean:"\\alpha", note:"Greek variable" },
  { glyph:"π", latex:"\\pi", lean:"\\pi", note:"Circle constant in context; Lean term Real.pi" },
  { glyph:"∀", latex:"\\forall", lean:"\\forall", note:"Universal quantifier" },
  { glyph:"∃", latex:"\\exists", lean:"\\exists", note:"Existential quantifier" },
  { glyph:"∈", latex:"\\in", lean:"\\in", note:"Membership" },
  { glyph:"∧", latex:"\\land", lean:"\\and", note:"Logical conjunction" },
  { glyph:"→", latex:"\\to", lean:"\\to", note:"Arrow; meaning depends on context" },
  { glyph:"ℕ", latex:"\\mathbb{N}", lean:"\\nat", note:"Natural numbers; Lean term Nat" },
  { glyph:"∑", latex:"\\sum", lean:"\\sum", note:"Summation; Lean needs binders and finite index set" },
  { glyph:"∫", latex:"\\int", lean:"\\int", note:"Integral; Lean needs a measure and function" },
] as const;
export function unicodeToLatex(input: string) {
  const map = new Map<string,string>(notation.map(x => [x.glyph,x.latex]));
  return Array.from(input, x => map.has(x) ? map.get(x)+" " : x).join("");
}
