import { anatomyEquations, anatomyLatex } from "./equationAnatomy";
export const atlasLenses = ["anatomy", "history", "people", "experiments", "proof"] as const;
export type AtlasLens = typeof atlasLenses[number];
type Source = { date: string; text: string; source: string };
type Person = { name: string; role: string; source: string };
type Reference = { label: string; path: string };
type Curated = { history: Source[]; people: Person[]; references?: Reference[]; experiment?: "complex-plane" | "fourier-series" | "heat-spectrum" | "diffusion-bridge" | "chaos-lab" | "foundations"; related?: string[] };
const fourierHistory = [
  { date:"1807", text:"Fourier presented work on heat propagation to the Institut de France.", source:"https://mathshistory.st-andrews.ac.uk/Extras/Grattan-Guinness_books/" },
  { date:"1822", text:"His Analytical Theory of Heat was published, developing trigonometric series in the study of heat conduction. This is historical context for modern Fourier analysis, not a priority claim for the modern transform notation.", source:"https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/" },
];
const fourierPeople = [{name:"Joseph Fourier (1768–1830)",role:"Developed the mathematical theory of heat conduction and used trigonometric series to solve it.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/"}];
const curated: Record<string, Curated> = {
  "pythagorean-theorem": {history:[{date:"c. 300 BCE",text:"Euclid's Elements I.47 records a proof of the right-triangle area relationship; this is a documented milestone, not a claim of first discovery.",source:"https://www.euclids-elements.org/elements/books/bookI/propositions/propI47/"}],people:[{name:"Euclid",role:"Compiled the Elements, including a proof of the right-triangle theorem.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"}],experiment:"foundations",related:[]},
  "euclidean-algorithm": {history:[{date:"c. 300 BCE",text:"Book VII of the Elements gives a procedure for finding the greatest common divisor.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"}],people:[{name:"Euclid",role:"Recorded the algorithm in Book VII.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Euclid/"}],experiment:"foundations",related:["euler-prime-product"]},
  "completing-square": {history:[{date:"9th century",text:"Al-Khwarizmi presented methods for quadratic equations, including geometric completion of the square.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/"}],people:[{name:"Al-Khwarizmi",role:"Systematized algebraic equation solving in a treatise on completion and balancing.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/"}],experiment:"foundations",related:["pythagorean-theorem"]},
  "fundamental-calculus": {history:[{date:"17th century",text:"The work of Barrow, Newton and Leibniz helped establish the relationship between differentiation and integration.",source:"https://mathshistory.st-andrews.ac.uk/HistTopics/The_rise_of_calculus/"}],people:[{name:"Isaac Newton",role:"Developed calculus and explicitly articulated the fundamental theorem.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Newton/"},{name:"Gottfried Wilhelm Leibniz",role:"Independently developed calculus and its influential notation.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Leibniz/"}],experiment:"foundations",related:["euler-lagrange","fourier"]},
  "euler-prime-product": {history:[{date:"1737",text:"Euler's work on infinite series connected a sum over integers to a product over primes; the date is the year assigned to the work by the Euler Archive.",source:"https://scholarlycommons.pacific.edu/euler-works/72/"}],people:[{name:"Leonhard Euler",role:"Developed the prime product relation underlying analytic number theory.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Euler/"}],experiment:"foundations",related:["euler"]},
  "cantor-diagonal": {history:[{date:"1891",text:"Cantor presented his diagonal method at the first meeting of the German Mathematical Society.",source:"https://mathshistory.st-andrews.ac.uk/Societies/German/"}],people:[{name:"Georg Cantor",role:"Developed set theory and methods for distinguishing infinite cardinalities.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/"}],experiment:"foundations",related:["dominating-number","eventual-domination"]},

  "logistic-map": {history:[{date:"1976",text:"Robert May used simple population models to illustrate how deterministic nonlinear maps generate periodic and irregular dynamics.",source:"https://doi.org/10.1038/261459a0"}],people:[],experiment:"chaos-lab",related:["logistic-fixed-point","logistic-lyapunov","brownian-marginal"]},
  "logistic-fixed-point": {history:[],people:[],experiment:"chaos-lab",related:["logistic-map"]},
  "logistic-lyapunov": {history:[],people:[],experiment:"chaos-lab",related:["logistic-map"]},
  "standard-normal-density": {history:[],people:[],experiment:"diffusion-bridge",related:["real-line-heat-kernel"]},
  "real-line-heat-kernel": {history:[],people:[],experiment:"diffusion-bridge",related:["heat","fourier","brownian-marginal"]},
  "brownian-marginal": {history:[],people:[],experiment:"diffusion-bridge",related:["standard-normal-density"]},
  euler: {
    history: [{date:"Early 18th century",text:"De Moivre's formula provided a precursor to Euler's exponential–trigonometric relationship.",source:"https://mathshistory.st-andrews.ac.uk/HistTopics/e/"},{date:"1748",text:"Euler's Introductio developed the connection between the complex exponential and trigonometric functions; the identity is its half-turn specialization.",source:"https://mathshistory.st-andrews.ac.uk/HistTopics/e/"}],
    people: [{name:"Leonhard Euler (1707–1783)",role:"Developed the exponential–trigonometric relationship underlying the identity.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/Euler/"},{name:"Abraham de Moivre (1667–1754)",role:"Earlier work on complex powers and trigonometric functions.",source:"https://mathshistory.st-andrews.ac.uk/Biographies/De_Moivre/"}],
    experiment:"complex-plane",related:["fourier"],
  },
  fourier: {history:fourierHistory,people:fourierPeople,experiment:"fourier-series",related:["euler","heat"],references:[{label:"Complex exponential base",path:"/latin/e-constant"},{label:"Imaginary unit",path:"/latin/i-imaginary"},{label:"Circle constant",path:"/letter/pi"},{label:"Integral",path:"/symbol/integral"},{label:"Frequency variable ξ",path:"/letter/xi"}]},
  heat: {history:fourierHistory,people:fourierPeople,experiment:"heat-spectrum",related:["fourier"],references:[{label:"Partial derivative",path:"/symbol/partial-derivative"},{label:"Thermal diffusivity α",path:"/letter/alpha"},{label:"Nabla operator in the Laplacian",path:"/symbol/nabla"}]},
};
const stableId = (id: string) => id==="euler"?"euler-identity":id;
export const atlasObjects = anatomyEquations.map(specimen => {
  const extra: Curated | undefined = curated[specimen.id];
  const references = [...new Map([...specimen.parts.flatMap(p=>p.link?[{label:p.title,path:p.link}]:[]),...(extra?.references??[])].map(ref=>[ref.path,ref])).values()];
  return {id:stableId(specimen.id),name:specimen.tickerName??specimen.title,latex:anatomyLatex(specimen),field:specimen.field,summary:specimen.reading,scope:specimen.note,specimenId:specimen.id,proofKey:specimen.tickerName,kind:specimen.kind,author:specimen.author,year:specimen.year,history:extra?.history??[],people:extra?.people??[],references,experiment:extra?.experiment,related:(extra?.related??[]).map(stableId),definitions:specimen.parts.flatMap(p=>p.ref?[stableId(p.ref)]:[]),sources:specimen.sources??[],lean:specimen.lean};
});
export type AtlasObject = typeof atlasObjects[number];
export function atlasObject(id: string | undefined) { return atlasObjects.find(item=>item.id===id); }
export function atlasForReference(path:string) {return atlasObjects.filter(item=>item.references.some(ref=>ref.path===path));}
export function atlasPath(id:string,lens:AtlasLens="anatomy") {return "/atlas/"+id+"?lens="+lens;}
export function readAtlasLens(value:string|null):AtlasLens {return atlasLenses.find(lens=>lens===value)??"anatomy";}
export function atlasNeighbors(id:string) {
  const object=atlasObject(id);
  if(!object)return [];
  return atlasObjects.filter(other=>other.id!==id&&(object.related.includes(other.id)||other.related.includes(id)||object.definitions.includes(other.id)||other.definitions.includes(id)||object.references.some(ref=>other.references.some(candidate=>candidate.path===ref.path))));
}
