import { atlasObject, atlasPath, type AtlasLens } from "./mathAtlas";

type Stop = { id:string; lens:AtlasLens; chapter:string; question:string; answer:string; bridge:string };
export const rotationExpedition = {
  title:"From rotation to randomness",
  description:"Six stops through complex numbers, Fourier analysis, diffusion and probability. Follow one mathematical idea as it changes form.",
  stops:[
    {id:"euler-identity",lens:"experiments",chapter:"Rotation",question:"What happens to the point on the unit circle when the angle reaches π?",answer:"It reaches (−1, 0): e^(iπ) = −1. The identity follows by adding 1.",bridge:"Complex exponentials encode oscillation; Fourier analysis uses them as building blocks."},
    {id:"fourier",lens:"experiments",chapter:"Waves",question:"Can a sum of smooth periodic waves reproduce a jump exactly at the jump?",answer:"For the square-wave Fourier series shown here, the value at the jump converges to the midpoint of the two one-sided limits. Increasing the number of terms does not eliminate the Gibbs overshoot near a jump.",bridge:"The heat equation damps high-frequency Fourier modes more rapidly than low-frequency ones."},
    {id:"heat",lens:"experiments",chapter:"Diffusion",question:"With positive diffusivity, which periodic Fourier mode decays faster: k = 1 or k = 3?",answer:"Mode 3. The exponential decay rate is proportional to k², so its rate is nine times that of mode 1.",bridge:"Moving from a periodic ring to the real line leads to the Gaussian heat kernel."},
    {id:"real-line-heat-kernel",lens:"experiments",chapter:"A spreading kernel",question:"For fixed positive diffusivity, what happens to the variance when time doubles?",answer:"It doubles: variance is 2αt, while standard deviation grows by a factor of √2.",bridge:"The kernel is a normal density with time-dependent variance."},
    {id:"standard-normal-density",lens:"experiments",chapter:"The bell curve",question:"How do you standardize a normal variable with mean μ and positive standard deviation σ?",answer:"Subtract μ and divide by σ. The standardized variable has mean zero and variance one.",bridge:"Brownian motion supplies a stochastic process whose one-time distributions are Gaussian."},
    {id:"brownian-marginal",lens:"experiments",chapter:"Random motion",question:"Does knowing that B(t) is normal at each fixed time fully characterize a Brownian motion?",answer:"No. Standard Brownian motion also has independent stationary increments, starts at zero, and has continuous sample paths almost surely. One-time distributions alone do not determine its joint laws.",bridge:"The heat equation and Brownian motion describe related diffusion phenomena; their link is mathematical, not a proof from a simulation."},
  ] satisfies Stop[],
};
export function expeditionPosition(id:string|undefined) {
  const index=rotationExpedition.stops.findIndex(s=>s.id===id);
  if(index<0)return undefined;
  return { index, stop:rotationExpedition.stops[index], previous:rotationExpedition.stops[index-1], next:rotationExpedition.stops[index+1] };
}
export function expeditionHref(stop:Stop) {return atlasPath(stop.id,stop.lens);}
export function expeditionTitle(id:string) {return atlasObject(id)?.name??id;}
