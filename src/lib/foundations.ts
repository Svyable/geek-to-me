export function euclidSteps(a:number,b:number) {
  const rows:{a:number;b:number;q:number;r:number}[]=[];
  while(b!==0){const q=Math.floor(a/b),r=a%b;rows.push({a,b,q,r});a=b;b=r;}
  return {gcd:a,rows};
}
export const diagonalFlip=(matrix:number[][])=>matrix.map((row,i)=>1-row[i]);
export function primeProduct(s:number,bound:number) {
  let value=1;
  for(let p=2;p<=bound;p++) {
    let prime=true;
    for(let d=2;d*d<=p;d++)if(p%d===0){prime=false;break;}
    if(prime)value/=1-p**(-s);
  }
  return value;
}
export function zetaPartial(s:number,bound:number){
  let value=0;
  for(let n=1;n<=bound;n++)value+=n**(-s);
  return value;
}
