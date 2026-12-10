export const C = 299792458;
export const G = 6.67430e-11;
export const EPS0 = 8.8541878128e-12;
export const MU0 = 1.25663706212e-6;
export const restEnergy=(massKg:number)=>massKg*C*C;
export const gravity=(m1:number,m2:number,r:number)=>G*m1*m2/(r*r);
export const electricFlux=(charge:number,inside:boolean)=>inside?charge/EPS0:0;
export const wireField=(current:number,r:number)=>MU0*current/(2*Math.PI*r);
export const inducedEmf=(amplitude:number,frequency:number,time:number)=>-amplitude*2*Math.PI*frequency*Math.cos(2*Math.PI*frequency*time);
export function binomial(n:number,k:number){let v=1;for(let j=1;j<=k;j++)v*= (n-j+1)/j;return Math.round(v);}
export const entropyUnits=(n:number,k:number)=>Math.log(binomial(n,k));
export function oscillator(t:number,k:number,m:number){const w=Math.sqrt(k/m);return {x:Math.cos(w*t),v:-w*Math.sin(w*t),energy:k/2};}
/** Normalized 1D infinite well, length 1, hbar=mass=1; equal superposition of levels 1 and 2. */
export function wellDensity(x:number,t:number){const a=Math.sin(Math.PI*x),b=Math.sin(2*Math.PI*x);return a*a+b*b+2*a*b*Math.cos(1.5*Math.PI*Math.PI*t);}
/** Flat dust-only FLRW model with Lambda=0 and a(1)=1. */
export function dustUniverse(t:number){return {scale:t**(2/3),hubble:2/(3*t),densityRatio:t**(-2)};}
export function sampledModulus(r:number,n:number){return {exact:r**n+r,sampled:Math.max(...Array.from({length:256},(_,i)=>{const t=i*Math.PI/128;return Math.hypot(r**n*Math.cos(n*t)+r*Math.cos(t),r**n*Math.sin(n*t)+r*Math.sin(t));}))};}
export function finiteDomination(g:number[],h:number[]){return g.reduce((last,x,i)=>x>h[i]?i+1:last,0);}
