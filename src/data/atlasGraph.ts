import { atlasObject, atlasObjects } from "./mathAtlas";
import { libraryEntries } from "./mathLibrary";

export type AtlasRelation = { from: string; to: string; kind: "definition-reference" | "curated-context" | "shared-notation"; evidence: string[] };

/** These are catalogue relationships, not a certified proof-dependency graph. */
export const atlasRelations: AtlasRelation[] = [
  ...atlasObjects.flatMap(o => o.definitions.map(to => ({from:o.id,to,kind:"definition-reference" as const,evidence:["Authored workshop component reference"]}))),
  ...atlasObjects.flatMap(o => o.related.map(to => ({from:o.id,to,kind:"curated-context" as const,evidence:["Authored Atlas context link"]}))),
  ...atlasObjects.flatMap((o,i) => atlasObjects.slice(i+1).flatMap(other => {
    const shared=o.references.filter(ref=>other.references.some(candidate=>candidate.path===ref.path)).map(ref=>ref.path);
    return shared.length ? [{from:o.id,to:other.id,kind:"shared-notation" as const,evidence:shared}] : [];
  })),
];

export function relationsBetween(a:string,b:string) {
  return atlasRelations.filter(e=>(e.from===a&&e.to===b)||(e.from===b&&e.to===a));
}

export type ReadingRelation = { objectId: string; url: string; kind: "historical-context" | "modern-reference"; reason: string };
const newton="https://cudl.lib.cam.ac.uk/view/PR-ADV-B-00039-00001/1";
const euler="https://www.e-rara.ch/doi/10.3931/e-rara-8740";
const fourier="https://digitalcollections.hkust.edu.hk/Detail/objects/b458351";
const maxwell="https://www.loc.gov/item/03015568/";
const einstein="https://www.gutenberg.org/ebooks/5001";
const dlmf="https://dlmf.nist.gov/";
export const readingRelations: ReadingRelation[] = [
  {objectId:"gravitation",url:newton,kind:"historical-context",reason:"Newton's geometric treatment of gravitation and orbital motion; not the modern scalar notation."},
  {objectId:"euler-identity",url:euler,kind:"historical-context",reason:"Historical development of the complex exponential and trigonometric functions."},
  {objectId:"fourier",url:fourier,kind:"historical-context",reason:"The study of heat using trigonometric series, a precursor to modern Fourier analysis."},
  {objectId:"heat",url:fourier,kind:"historical-context",reason:"Fourier's mathematical theory of heat propagation."},
  ...["gauss","faraday","ampere"].map(objectId=>({objectId,url:maxwell,kind:"historical-context" as const,reason:"Historical synthesis of electricity and magnetism; modern vector notation differs."})),
  ...["mass-energy","einstein-field"].map(objectId=>({objectId,url:einstein,kind:"historical-context" as const,reason:"Einstein's popular exposition of relativity, not a derivation of the displayed equation."})),
  ...["standard-normal-density","real-line-heat-kernel","brownian-marginal"].map(objectId=>({objectId,url:dlmf,kind:"modern-reference" as const,reason:"Reference for Gaussian integrals and error functions; not a proof of the stochastic model."})),
  {objectId:"fourier",url:dlmf,kind:"modern-reference",reason:"Modern reference for integral transforms and special functions."},
  {objectId:"maximum-modulus",url:euler,kind:"historical-context",reason:"Historical background on analytic functions, not a source for the modern maximum modulus theorem."},
  {"objectId":"euler-identity","url":"https://dlmf.nist.gov/4","kind":"modern-reference","reason":"Elementary exponential and trigonometric functions; modern reference, not historical evidence."},
  {"objectId":"maximum-modulus","url":"https://textbooks.aimath.org/textbooks/approved-textbooks/beck-marchesi-pixton-sabalka/","kind":"modern-reference","reason":"Complex analysis textbook for holomorphic functions and maximum principles."},
  {"objectId":"heat","url":"https://textbooks.aimath.org/textbooks/approved-textbooks/lebl-de/","kind":"modern-reference","reason":"Differential equations textbook with introductory PDE treatment."},
  {"objectId":"real-line-heat-kernel","url":"https://dlmf.nist.gov/7","kind":"modern-reference","reason":"Error functions and Gaussian integrals relevant to diffusion."},
  {"objectId":"standard-normal-density","url":"https://dlmf.nist.gov/7","kind":"modern-reference","reason":"Error functions provide a representation of the Gaussian cumulative distribution."},
  {"objectId":"brownian-marginal","url":"https://dlmf.nist.gov/7","kind":"modern-reference","reason":"Error-function formulas for Gaussian marginal probabilities, not a construction of Brownian motion."},
  {"objectId":"standard-normal-density","url":"https://textbooks.aimath.org/textbooks/approved-textbooks/grinstead-snell/","kind":"modern-reference","reason":"Probability textbook covering continuous distributions."},
  {"objectId":"standard-normal-density","url":"https://textbooks.aimath.org/textbooks/approved-textbooks/diez-barr-cetinkaya-rundel/","kind":"modern-reference","reason":"Statistical context for normal distributions."},
  {"objectId":"growth-theorem","url":"https://textbooks.aimath.org/textbooks/approved-textbooks/beck-marchesi-pixton-sabalka/","kind":"modern-reference","reason":"Complex-analysis prerequisites; not a proof or source of the featured research theorem."},
  {"objectId":"eventual-domination","url":"https://textbooks.aimath.org/textbooks/approved-textbooks/hammack/","kind":"modern-reference","reason":"Background on sets and functions; not a source for the cardinal invariant."},
  {"objectId":"euler-lagrange","url":"https://www.gutenberg.org/ebooks/33283","kind":"historical-context","reason":"Elementary calculus prerequisites, not a derivation of the variational equation."},
];
export function readingsForObject(id:string) {
  return readingRelations.filter(e=>e.objectId===id).flatMap(relation=>{
    const entry=libraryEntries.find(e=>e.url===relation.url);
    return entry?[{relation,entry}]:[];
  });
}
export function objectsForReading(url:string) {
  return readingRelations.filter(e=>e.url===url).flatMap(relation=>{
    const object=atlasObject(relation.objectId);
    return object?[{relation,object}]:[];
  });
}
export function graphSnapshot() {
  return {schemaVersion:1, semantics:"Catalogue associations, not proof dependencies", objects:atlasObjects.map(o=>({id:o.id,name:o.name,field:o.field,latex:o.latex,kind:o.kind,scope:o.scope})), readings:libraryEntries, relations:atlasRelations, readingRelations};
}
