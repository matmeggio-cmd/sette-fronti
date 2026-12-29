// Griglia a esagoni con il lato piatto in alto: colonne dispari più basse di mezzo esagono
export const LATO=60,ALT=LATO*Math.sqrt(3);
export function griglia(C,R){
  const n=C*R,X=[],Y=[],V=[];
  for(let i=0;i<n;i++){const c=i%C,r=(i/C)|0;X[i]=LATO*(1.5*c+1);Y[i]=ALT*(r+.5+(c&1)*.5)}
  // vicini in senso orario, a partire da quello sopra; -1 se fuori dalla mappa. Il lato k è fra gli angoli k e k+1
  for(let i=0;i<n;i++){const c=i%C,r=(i/C)|0,o=c&1;V[i]=[[0,-1],[1,o-1],[1,o],[0,1],[-1,o],[-1,o-1]].map(([a,b])=>c+a>=0&&c+a<C&&r+b>=0&&r+b<R?i+a+b*C:-1)}
  const ang=(i,k)=>{const a=(k%6)*Math.PI/3-2*Math.PI/3;return[X[i]+LATO*Math.cos(a),Y[i]+LATO*Math.sin(a)]};
  const cubo=i=>{const c=i%C,r=((i/C)|0)-((c-(c&1))>>1);return[c,r,-c-r]};const Q=Array.from({length:n},(_,i)=>cubo(i));
  const dist=(a,b)=>Math.max(Math.abs(Q[a][0]-Q[b][0]),Math.abs(Q[a][1]-Q[b][1]),Math.abs(Q[a][2]-Q[b][2]));
  const presso=(x,y)=>{let b=-1,d=1e9;for(let i=0;i<n;i++){const e=(X[i]-x)**2+(Y[i]-y)**2;if(e<d){d=e;b=i}}return d<LATO*LATO*1.02?b:-1};
  const entro=(i,d)=>{const o=[];for(let j=0;j<n;j++)if(dist(i,j)<=d)o.push(j);return o};
  return{C,R,n,X,Y,V,ang,dist,presso,entro,W:LATO*(1.5*C+.5),H:ALT*(R+.5)}}
