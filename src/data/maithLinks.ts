// Sister-product destinations. Only curated topic mappings are advertised as relevant.
export const MAITH_HOME = "https://maith.lovable.app/";
const topics: Record<string,{slug:string;label:string}> = {
  "euler-identity": {slug:"complex-analysis",label:"Complex analysis"},
  fourier: {slug:"differential-equations",label:"Differential equations"},
  heat: {slug:"differential-equations",label:"Differential equations"},
  "real-line-heat-kernel": {slug:"differential-equations",label:"Differential equations"},
  "standard-normal-density": {slug:"probability-stats",label:"Probability & statistics"},
  "brownian-marginal": {slug:"probability-stats",label:"Probability & statistics"},
  "euclidean-algorithm": {slug:"number-theory",label:"Number theory"},
  "euler-prime-product": {slug:"number-theory",label:"Number theory"},
  "cantor-diagonal": {slug:"discrete-math",label:"Discrete mathematics"},
  "fundamental-calculus": {slug:"calculus",label:"Calculus"},
  "schrodinger": {slug:"quantum-mechanics",label:"Quantum mechanics"},
  "gravitation": {slug:"classical-mechanics",label:"Classical mechanics"},
  "euler-lagrange": {slug:"classical-mechanics",label:"Classical mechanics"},
  "gauss": {slug:"electromagnetism",label:"Electromagnetism"},
  "faraday": {slug:"electromagnetism",label:"Electromagnetism"},
  "ampere": {slug:"electromagnetism",label:"Electromagnetism"},
  "mass-energy": {slug:"relativity",label:"Relativity"},
  "einstein-field": {slug:"relativity",label:"Relativity"},
  "boltzmann": {slug:"statistical-physics",label:"Statistical physics"},
  "logistic-map": {slug:"nonlinear-dynamics",label:"Nonlinear dynamics"},
  "logistic-fixed-point": {slug:"nonlinear-dynamics",label:"Nonlinear dynamics"},
  "logistic-lyapunov": {slug:"nonlinear-dynamics",label:"Nonlinear dynamics"},
};
export function maithPractice(id?:string) {
  const topic=id?topics[id]:undefined;
  return topic ? {label:topic.label,href:MAITH_HOME+"?topic="+encodeURIComponent(topic.slug)+"#quiz-setup"} : {label:"Browse practice topics",href:MAITH_HOME+"learn"};
}
