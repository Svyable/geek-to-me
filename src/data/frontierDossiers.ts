// Editorial research dossiers. Status is a dated observation, never local proof certification.
export const clayUpdate = "https://www.claymath.org/news/millennium-prize-problems-update/";
export const clayRules = "https://www.claymath.org/millennium-problems/rules/";
export const reviewedOn = "2026-12-10";
export type FrontierStatus = "open" | "announced-under-evaluation" | "resolved";
export type FrontierDossier = {
  id:string; title:string; field:string; status:FrontierStatus; statement:string;
  statusNote:string; source:string; statusSource:string;
  study:{label:string;note:string;atlasId?:string;source?:string}[];
  graphId:string; question:string;
};
const clay="https://www.claymath.org/millennium/";
export const frontierDossiers: FrontierDossier[] = [
  {id:"riemann-hypothesis",title:"Riemann hypothesis",field:"Analytic number theory",status:"announced-under-evaluation",
   statement:"Every nontrivial zero of the analytically continued Riemann zeta function has real part 1/2.",
   statusNote:"Clay's 4 December 2026 update acknowledges the 20 November announcement of a formally verified proof and describes ongoing efforts toward rigorous human understanding. This dossier does not independently replay or certify that proof, or assert a prize award.",
   source:clay+"riemann-hypothesis/",statusSource:clayUpdate,graphId:"open-problem:riemann-hypothesis",
   study:[{label:"Euler product",atlasId:"euler-prime-product",note:"Connects primes with the zeta function in the domain of absolute convergence, not a proof about its continued zeros."},{label:"Complex analysis",atlasId:"maximum-modulus",note:"Background in holomorphic functions; no logical dependency asserted."},{label:"Riemann's 1859 manuscript",source:"https://www.claymath.org/collections/riemanns-1859-manuscript/",note:"Historical context for the question."}],
   question:"How does analytic continuation change which identities and arguments can legitimately be used outside their original convergence domains?"},
  {id:"navier-stokes",title:"Navier–Stokes existence and smoothness",field:"Partial differential equations",status:"announced-under-evaluation",
   statement:"For the specified three-dimensional incompressible equations, establish one of the alternatives in Clay's official existence and regularity problem.",
   statusNote:"Clay's September 2026 announcement and 4 December update acknowledge claims that the problem has been settled and continuing analysis. The atlas has not independently verified a solution or certified a prize decision.",
   source:clay+"navier-stokes-equation/",statusSource:clayUpdate,graphId:"open-problem:navier-stokes",
   study:[{label:"Heat equation",atlasId:"heat",note:"A linear diffusion comparison, not a proof of nonlinear regularity."},{label:"Fourier transform",atlasId:"fourier",note:"Analytic background for PDE estimates."},{label:"Real-line heat kernel",atlasId:"real-line-heat-kernel",note:"A one-dimensional linear model; not the three-dimensional fluid problem."}],
   question:"Which regularity arguments for linear diffusion fail in the presence of nonlinear advection?"},
  {id:"p-vs-np",title:"P versus NP",field:"Computational complexity",status:"open",
   statement:"Does every decision problem whose yes-instances have polynomial-time verifiable certificates also admit a deterministic polynomial-time decision algorithm?",
   statusNote:"Clay's problem page lists the problem as unsolved.",source:clay+"p-vs-np/",statusSource:clay+"p-vs-np/",graphId:"open-problem:p-vs-np",
   study:[{label:"Euclidean algorithm",atlasId:"euclidean-algorithm",note:"A concrete example of efficient computation, not an NP-completeness argument."},{label:"Official problem description",source:clay+"p-vs-np/",note:"Start with decision problems, reductions and the precise definitions of P and NP."}],
   question:"Why does efficient verification of a candidate certificate not immediately supply an efficient way to find one?"},
  {id:"birch-swinnerton-dyer",graphId:"open-problem:birch-swinnerton-dyer",title:"Birch and Swinnerton-Dyer conjecture",field:"Arithmetic geometry",status:"open",
   statement:"The rank of the group of rational points of an elliptic curve over the rationals equals the order of vanishing of its L-function at s=1. The full conjecture includes a leading-coefficient formula.",
   statusNote:"Clay's problem page lists the problem as unsolved.",source:clay+"birch-and-swinnerton-dyer-conjecture/",statusSource:clay+"birch-and-swinnerton-dyer-conjecture/",
   study:[{label:"Euler product",atlasId:"euler-prime-product",note:"Background analogy for L-functions, not a deduction for elliptic curves."},{label:"Official description and lectures",source:clay+"birch-and-swinnerton-dyer-conjecture/",note:"Study elliptic curves, rational points and the arithmetic L-function."}],
   question:"Why might local point counts carry information about global rational points?"},
  {id:"hodge",graphId:"open-problem:hodge",title:"Hodge conjecture",field:"Algebraic geometry",status:"open",
   statement:"On a smooth complex projective variety, rational Hodge classes are rational linear combinations of cohomology classes of algebraic cycles.",
   statusNote:"Clay's problem page lists the problem as unsolved.",source:clay+"hodge-conjecture/",statusSource:clay+"hodge-conjecture/",
   study:[{label:"Official description and lectures",source:clay+"hodge-conjecture/",note:"Study complex projective varieties, cohomology, Hodge decomposition and algebraic cycles."}],
   question:"What extra information is needed to represent a topological cohomology class by algebraic cycles?"},
  {id:"yang-mills",graphId:"open-problem:yang-mills",title:"Yang–Mills existence and mass gap",field:"Mathematical physics",status:"open",
   statement:"Construct a nontrivial four-dimensional quantum Yang–Mills theory for each compact simple gauge group satisfying the required axioms and exhibiting a strictly positive mass gap.",
   statusNote:"The official problem remains listed among Clay's unsolved problems.",source:clay+"yang-mills-the-maths-gap/",statusSource:"https://www.claymath.org/problem/unsolved/",
   study:[{label:"Schrödinger equation",atlasId:"schrodinger",note:"Quantum-mechanical background, not a construction of quantum Yang–Mills theory."},{label:"Gauss's law",atlasId:"gauss",note:"Classical electromagnetism as introductory field-theory context."},{label:"Official problem description",source:clay+"yang-mills-the-maths-gap/",note:"Distinguish rigorous continuum existence from computational or experimental evidence."}],
   question:"Why is a numerical mass-gap signal not the same as an axiomatic continuum construction?"},
  {id:"poincare",graphId:"open-problem:poincare",title:"Poincaré conjecture",field:"Geometric topology",status:"resolved",
   statement:"Every closed simply connected three-manifold is homeomorphic to the three-sphere.",
   statusNote:"Clay records Grigory Perelman's resolution via work posted in 2002 and 2003. This is an established historical resolution, not a local Lean certificate.",
   source:clay+"poincare-conjecture/",statusSource:clay+"poincare-conjecture/",
   study:[{label:"Ricci flow and the Poincaré conjecture",source:"https://www.claymath.org/resource/ricci-flow-and-the-poincare-conjecture/",note:"A detailed mathematical account of the proof method."}],
   question:"How can geometric evolution reveal the underlying topology of a manifold?"},
];
export const statusLabels:Record<FrontierStatus,string>={open:"Open in cited record","announced-under-evaluation":"Solution announced / under evaluation",resolved:"Established resolution"};
export function frontierPath(id?:string){return "/frontier"+(id?"?problem="+encodeURIComponent(id):"");}
export function findDossier(id:string|null){return frontierDossiers.find(p=>p.id===id);}
export function filterDossiers(query:string,status?:FrontierStatus){
  const q=query.trim().toLowerCase();
  return frontierDossiers.filter(p=>(!status||p.status===status)&&[p.title,p.field,p.statement].join(" ").toLowerCase().includes(q));
}
