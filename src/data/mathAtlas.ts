// Curated connections, not proof-dependency edges. Expand only with reviewed sources.
export const atlasLenses = ["anatomy", "history", "people", "experiments", "proof"] as const;
export type AtlasLens = typeof atlasLenses[number];
export interface AtlasObject {
  id: string;
  name: string;
  latex: string;
  field: string;
  summary: string;
  specimenId: string;
  experiment: "complex-plane";
  proofKey: string;
  references: readonly { label: string; path: string }[];
  history: readonly { date: string; text: string; source: string }[];
  people: readonly { name: string; role: string; source: string }[];
}
export const atlasObjects: readonly AtlasObject[] = [{
  id: "euler-identity",
  name: "Euler's Identity",
  latex: String.raw`e^{i\pi}+1=0`,
  field: "Complex analysis",
  summary: "A half-turn in the complex plane connects exponentiation, geometry and the additive and multiplicative identities.",
  specimenId: "euler",
  experiment: "complex-plane",
  proofKey: "Euler's Identity",
  references: [
    { label: "e · natural exponential base", path: "/latin/e-constant" },
    { label: "i · imaginary unit", path: "/latin/i-imaginary" },
    { label: "π · circle constant", path: "/letter/pi" },
  ],
  history: [
    { date: "Early 18th century", text: "De Moivre's work on trigonometric representations of powers of complex numbers helped prepare the way for Euler's formula.", source: "https://mathshistory.st-andrews.ac.uk/HistTopics/e/" },
    { date: "1748", text: "Euler's Introductio in analysin infinitorum developed the relationship between the complex exponential and trigonometric functions. The identity is the specialization at a half-turn; this date refers to the published treatment, not a claim of first discovery of the exact modern notation.", source: "https://mathshistory.st-andrews.ac.uk/Extras/Euler_books/" },
  ],
  people: [
    { name: "Leonhard Euler (1707–1783)", role: "Developed the exponential–trigonometric relationship underlying the identity.", source: "https://mathshistory.st-andrews.ac.uk/Biographies/Euler/" },
    { name: "Abraham de Moivre (1667–1754)", role: "Earlier work on powers of complex numbers and trigonometric functions.", source: "https://mathshistory.st-andrews.ac.uk/Biographies/De_Moivre/" },
  ],
}];
export function atlasObject(id: string | undefined) {
  return atlasObjects.find(item => item.id === id);
}
export function atlasForReference(path: string) {
  return atlasObjects.filter(item => item.references.some(ref => ref.path === path));
}
export function atlasPath(id: string, lens: AtlasLens = "anatomy") {
  return "/atlas/" + id + "?lens=" + lens;
}
export function readAtlasLens(value: string | null): AtlasLens {
  return atlasLenses.find(lens => lens === value) ?? "anatomy";
}
