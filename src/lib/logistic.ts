export const logisticStep = (r: number, x: number) => r*x*(1-x);
export function logisticOrbit(r: number, x: number, count: number, burn = 0) {
  for(let i=0;i<burn;i++) x=logisticStep(r,x);
  return Array.from({length:count},()=>{const current=x; x=logisticStep(r,x); return current;});
}
export function finiteLyapunov(r:number, orbit:number[]) {
  if(!orbit.length) return NaN;
  return orbit.reduce((sum,x)=>sum+Math.log(Math.abs(r*(1-2*x))),0)/orbit.length;
}
export function bifurcationSamples(min:number,max:number,columns:number,burn=600,keep=80) {
  return Array.from({length:columns},(_,i)=>{
    const r=min+(max-min)*i/(columns-1);
    return {r, values:logisticOrbit(r,.371,keep,burn)};
  });
}
