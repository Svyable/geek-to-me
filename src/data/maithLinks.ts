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

/** Reverse projection of mAIth's pinned public concept-to-Atlas mapping.
 * These are pedagogical associations, not mathematical prerequisites or user mastery data. */
export const MAITH_CONCEPT_REVISION="c341591671d43fa14d44a3149adc64879cd278d3";
export const MAITH_CONCEPT_SOURCE="https://github.com/Svyable/maith/blob/"+MAITH_CONCEPT_REVISION+"/src/config/concept-atlas-bridges.ts";
export const maithConceptMappings=[
  {
    "conceptId": "derivatives",
    "objectId": "fundamental-calculus",
    "kind": "context",
    "scope": "Connect a derivative to accumulation through the fundamental theorem, under its stated continuity assumptions.",
    "label": "Derivatives",
    "field": "math",
    "topic": "calculus"
  },
  {
    "conceptId": "antiderivatives",
    "objectId": "fundamental-calculus",
    "kind": "application",
    "scope": "See how an antiderivative evaluates a definite integral under the theorem’s assumptions.",
    "label": "Antiderivatives",
    "field": "math",
    "topic": "calculus"
  },
  {
    "conceptId": "expectation-variance",
    "objectId": "standard-normal-density",
    "kind": "example",
    "scope": "The standard normal is a particular distribution with mean zero and variance one.",
    "label": "Expectation & Variance",
    "field": "math",
    "topic": "probability-stats"
  },
  {
    "conceptId": "expectation-variance",
    "objectId": "real-line-heat-kernel",
    "kind": "example",
    "scope": "The real-line diffusion kernel has variance 2αt for positive α and t.",
    "label": "Expectation & Variance",
    "field": "math",
    "topic": "probability-stats"
  },
  {
    "conceptId": "probability-distributions",
    "objectId": "standard-normal-density",
    "kind": "example",
    "scope": "Explore one continuous probability density, not the entire class of distributions.",
    "label": "Probability Distributions",
    "field": "math",
    "topic": "probability-stats"
  },
  {
    "conceptId": "variational-mechanics",
    "objectId": "euler-lagrange",
    "kind": "application",
    "scope": "Study the stationary-action equation for smooth Lagrangians and fixed-endpoint variations.",
    "label": "Variational Mechanics",
    "field": "physics",
    "topic": "classical-mechanics"
  },
  {
    "conceptId": "classical-chaos-stability",
    "objectId": "logistic-map",
    "kind": "example",
    "scope": "Explore discrete nonlinear dynamics; this map is not a general model of classical mechanical motion.",
    "label": "Chaos & Stability",
    "field": "physics",
    "topic": "classical-mechanics"
  },
  {
    "conceptId": "force-energy-dynamics",
    "objectId": "gravitation",
    "kind": "example",
    "scope": "Explore Newtonian gravitational force for point masses or non-overlapping spherical bodies.",
    "label": "Force, Work & Energy",
    "field": "physics",
    "topic": "classical-mechanics"
  }
] as const;
export function maithConceptsForObject(id?:string){
  return maithConceptMappings.filter(b=>b.objectId===id).map(b=>({...b,
    id:b.conceptId+":"+b.kind+":"+b.objectId,
    href:MAITH_HOME+"learn/"+encodeURIComponent(b.field)+"/"+encodeURIComponent(b.topic)
  }));
}
