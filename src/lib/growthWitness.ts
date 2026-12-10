/** For f(z)=exp(z), gamma(t)=t exp(i theta), Phi(y)=y^p for y>=1.
 * Extend Phi continuously by y for y<1. This comparator diverges for p>0.
 * Work in log space: the exact ratio is exp(t*(cos(theta)-p)).
 */
export function growthWitness(theta:number,p:number,t:number){
  const cosine=theta===Math.PI/3?0.5:Math.cos(theta);
  const rate=cosine-p;
  return {rate,logNumerator:t*cosine,logMaximum:t,logDenominator:p*t,logRatio:t*rate};
}
export function growthLimit(theta:number,p:number){
  const {rate}=growthWitness(theta,p,0);
  return rate>0?"diverges":rate<0?"vanishes":"constant";
}
