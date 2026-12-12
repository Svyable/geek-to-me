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

/** Area decomposition of a completed square (geometric interpretation for x,b > 0). */
export function completingSquareAreas(x:number,b:number) {
  const half=b/2,side=x+half;
  return {half,side,original:x*x,strip:x*half,corner:half*half,total:side*side};
}

/** Partition a positive integer dividend into full divisor-sized segments and a remainder. */
export function divisionBarSegments(a:number,b:number) {
  const q=Math.floor(a/b);
  return {groups:Array.from({length:q},(_,i)=>({start:i*b,length:b})),remainder:{start:q*b,length:a%b}};
}

/** Exterior squares on a right triangle with positive perpendicular legs a and b.
 * Coordinates use the SVG convention (positive y downward). */
type Point = [number, number];
export function pythagoreanSquares(a:number,b:number) {
  const o:Point=[0,0],u:Point=[a,0],v:Point=[0,-b];
  const squares:{label:string;area:number;points:Point[]}[]=[
    {label:"a²",area:a*a,points:[o,u,[a,a],[0,a]]},
    {label:"b²",area:b*b,points:[v,o,[-b,0],[-b,-b]]},
    {label:"c²",area:a*a+b*b,points:[u,v,[b,-b-a],[a+b,-a]]},
  ];
  return {triangle:[o,u,v],squares};
}
