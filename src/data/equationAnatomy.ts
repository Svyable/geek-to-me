// Authored expression trees: only these local strings may contain KaTeX HTML classes.
export type AnatomyPart = {
  id: string;
  latex: string;
  title: string;
  summary: string;
  explanation: string;
  definition?: string;
  link?: string;
};
type Mark = (id: string, latex: string) => string;
export type AnatomyEquation = {
  id: string;
  title: string;
  field: string;
  note: string;
  reading: string;
  parts: AnatomyPart[];
  compose: (mark: Mark) => string;
};
const p = (id: string, latex: string, title: string, summary: string, explanation: string, definition?: string, link?: string): AnatomyPart =>
  ({ id, latex, title, summary, explanation, definition, link });

export const anatomyEquations: AnatomyEquation[] = [
  {
    id: "comparison-514",
    title: "The universal comparison cardinal",
    field: "01 / Complex analysis · cardinal characteristics",
    note: "Anatomy of the proposed comparison-cardinal definition from the Erdős #514 investigation. This is a notation study, not a claim of a certified theorem or a transcription of the original problem.",
    reading: "Find the smallest family of divergent comparison functions such that, for every transcendental entire function, some comparison and some escaping path make the displayed ratio tend to positive infinity.",
    parts: [
      p("scope", "\\mathcal F\\subseteq\\mathcal G", "Admissible families", "Choose from the comparison class.", "The candidate family is a subset of the class of real comparison functions that tend to positive infinity.", "\\mathcal G=\\{\\Phi:\\mathbb R\\to\\mathbb R\\mid\\lim_{x\\to+\\infty}\\Phi(x)=+\\infty\\}"),
      p("forall", "\\forall f\\in\\mathcal E_{\\mathrm{tr}}", "Universal quantifier", "Every transcendental entire function.", "The function f is arbitrary. Entire means holomorphic on the whole complex plane; transcendental excludes polynomials.", "\\mathcal E_{\\mathrm{tr}}=\\{f:\\mathbb C\\to\\mathbb C\\mid f\\text{ entire, not polynomial}\\}", "/symbol/for-all"),
      p("comparison", "\\exists\\Phi\\in\\mathcal F", "Comparison witness", "At least one member works.", "The comparison function may depend on f, but must belong to the fixed family chosen before the universal quantifier."),
      p("path", "\\exists\\gamma\\in\\Gamma", "Escaping path", "A continuous path to infinity.", "The path may depend on the entire function and the comparison. Its modulus must tend to infinity.", "\\Gamma=\\{\\gamma\\in C(\\mathbb R,\\mathbb C)\\mid\\lim_{t\\to+\\infty}|\\gamma(t)|=+\\infty\\}", "/letter/gamma"),
      p("numerator", "|f(\\gamma(t))|", "Observed growth", "Magnitude along the path.", "Evaluate f at the complex point reached at time t, then take the modulus."),
      p("modulus", "M_f(r)", "Maximum modulus", "Largest value on a circle.", "At radius r, maximize the modulus over all complex points on the circle. In the master expression r is the current path radius.", "M_f(r)=\\max_{|z|=r}|f(z)|"),
      p("cardinal", "\\mathfrak u_{514}", "Comparison cardinal", "The quantity being defined.", "This local notation denotes a minimum family size, not the conventional ultrafilter number."),
      p("minimum", "\\min", "Minimum", "Smallest admissible size.", "The definition takes the least cardinality among families satisfying the full condition."),
      p("family", "|\\mathcal F|", "Cardinality", "Number of family members.", "These vertical bars count the elements of a set, unlike the modulus bars around complex values."),
      p("limit", "\\lim_{t\\to+\\infty}", "Limit", "Follow the path indefinitely.", "The condition concerns the entire tail of the path, not merely a sequence of favorable points."),
      p("denominator", "\\Phi(M_f(|\\gamma(t)|))", "Comparison scale", "Apply the comparator to peak growth.", "Compute the radius, take the maximum modulus there, then apply the selected comparison function."),
      p("diverges", "=+\\infty", "Divergence", "The ratio grows without bound.", "For every finite real threshold, the ratio must eventually exceed it. This is stronger than being unbounded along a subsequence."),
    ],
    compose: m => m("cardinal","\\mathfrak u_{514}")+"\\;:=\\;"+m("minimum","\\min")+"\\left\\{"+m("family","|\\mathcal F|")+"\\;:\\;\\begin{array}{l}"+
      m("scope","\\mathcal F\\subseteq\\mathcal G")+",\\\\[3pt]"+
      m("forall","\\forall f\\in\\mathcal E_{\\mathrm{tr}}")+",\\\\[3pt]"+
      m("comparison","\\exists\\Phi\\in\\mathcal F")+",\\quad"+m("path","\\exists\\gamma\\in\\Gamma")+",\\\\[6pt]"+
      m("limit","\\displaystyle\\lim_{t\\to+\\infty}")+"\\frac{"+m("numerator","|f(\\gamma(t))|")+"}{"+m("denominator","\\Phi("+m("modulus","M_f(|\\gamma(t)|)")+")")+"}\\mathrel{"+m("diverges","=+\\infty")+"}\\end{array}\\right\\}",
  },
  {
    id: "dominating-number",
    title: "The dominating number",
    field: "02 / Set theory · infinite combinatorics",
    note: "Standard definition of the dominating number on Baire space. No assertion about its equality to the comparison cardinal is made here.",
    reading: "The least size of a family of natural-number sequences such that every natural-number sequence is eventually bounded above by some member of the family.",
    parts: [
      p("scope","D\\subseteq\\omega^\\omega","Baire space","A family of sequences.","Each member is a function from the natural numbers to the natural numbers.","\\omega^\\omega=\\{g\\mid g:\\omega\\to\\omega\\}"),
      p("forall","\\forall g\\in\\omega^\\omega","Every sequence","An arbitrary sequence.","The dominating property must hold for every natural-number-valued function."),
      p("witness","\\exists h\\in D","Dominating witness","Choose a member of D.","The witness can depend on the sequence g."),
      p("cardinal","\\mathfrak d","Dominating number","The invariant being defined.","The smallest cardinality of a dominating family."),
      p("minimum","\\min","Minimum size","Minimize over families.","The full Baire space is itself dominating, so the collection of admissible cardinalities is nonempty."),
      p("family","|D|","Cardinality","Count the family.","This counts sequences, not the individual entries of a sequence."),
      p("domination","g\\leq^*h","Eventual domination","Ignore a finite initial segment.","After some index, h is at least as large as g at every index.","g\\leq^*h\\iff\\exists N\\in\\omega\\;\\forall n\\geq N,\\;g(n)\\leq h(n)"),
    ],
    compose: m => m("cardinal","\\mathfrak d")+"\\;:=\\;"+m("minimum","\\min")+"\\left\\{"+m("family","|D|")+"\\;:\\;\\begin{array}{l}"+m("scope","D\\subseteq\\omega^\\omega")+",\\\\[3pt]"+m("forall","\\forall g\\in\\omega^\\omega")+"\\\\[3pt]"+m("witness","\\exists h\\in D")+"\\quad "+m("domination","g\\leq^*h")+"\\end{array}\\right\\}",
  },
  {
    id: "euler",
    title: "Euler's identity",
    field: "03 / Complex analysis · elementary identity",
    note: "An exact mathematical identity, obtained from Euler's formula at angle pi.",
    reading: "Rotate the unit complex number by half a turn. The result is minus one; adding one gives zero.",
    parts: [
      p("base","e","Exponential base","Euler's number.","The base of the natural exponential function.","e=\\lim_{n\\to\\infty}(1+1/n)^n","/latin/e-constant"),
      p("imaginary","i","Imaginary unit","A square root of minus one.","Multiplication by i is a quarter-turn in the complex plane.","i^2=-1","/latin/i-imaginary"),
      p("angle","\\pi","Angle","Half a turn in radians.","Euler's formula at pi gives cosine minus one and sine zero.","e^{i\\theta}=\\cos\\theta+i\\sin\\theta","/letter/pi"),
      p("one","+1","Add one","Translate by one.","The exponential evaluates to minus one; adding the real number one cancels it."),
      p("equal","=","Equality","Exact, not approximate.","Both expressions denote the same complex number."),
      p("zero","0","Zero","The additive identity.","The origin of the complex plane."),
    ],
    compose: m => m("base","e")+"^{"+m("imaginary","i")+m("angle","\\pi")+"}\\mathbin{"+m("one","+1")+"}\\mathrel{"+m("equal","=")+"}"+m("zero","0"),
  },
];

export function anatomyLatex(equation: AnatomyEquation, annotated = false) {
  return equation.compose((id, latex) => annotated ? "\\htmlClass{anatomy-anchor anatomy-"+id+"}{"+latex+"}" : latex);
}
