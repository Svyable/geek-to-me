import registry from "./equationAnatomy.json";

export type ExpressionNode = { latex: string } | { part: string; children: ExpressionNode[] };
export type AnatomyPart = {
  id: string; latex: string; title: string; summary: string; explanation: string;
  definition?: string; link?: string; ref?: string; role?: string;
};
export type AnatomyEquation = {
  id: string; kind: "theorem" | "definition" | "identity" | "law";
  title: string; field: string; author?: string; year?: string; tickerName?: string; leanStatus?: "formalized" | "starter" | "not-tracked"; note: string; reading: string;
  intuition?: string; lean?: string; parts: AnatomyPart[]; expression: ExpressionNode[];
  sources?: { label: string; url: string }[];
};
export const anatomyEquations = registry.equations as AnatomyEquation[];
export const featuredEquationId = registry.featuredId;
export function anatomyLatex(equation: AnatomyEquation, annotated = false): string {
  const compose = (nodes: ExpressionNode[]): string => nodes.map(node => {
    if ("latex" in node) return node.latex;
    if (!/^[a-z][a-z0-9-]*$/.test(node.part)) throw new Error("Invalid expression anchor");
    const content = compose(node.children);
    return annotated ? "\\htmlClass{anatomy-anchor anatomy-" + node.part + "}{" + content + "}" : content;
  }).join("");
  return compose(equation.expression);
}

export function anatomyIdForTicker(name: string) {
  return anatomyEquations.find(e => e.tickerName === name)?.id;
}
