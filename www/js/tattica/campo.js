// Un campo di battaglia a esagoni preso da coordinate vere: fiumi appoggiati ai bordi delle caselle, strade come file di caselle
import {griglia} from './esagoni.js';
export function campo({C,R,LON,LAT,fiumi,vie,proietta}){
const G=griglia(C,R),K=proietta?0:[G.W/(LON[1]-LON[0]),G.H/(LAT[0]-LAT[1])],P=proietta?proietta(G):([lo,la])=>[(lo-LON[0])*K[0],(LAT[0]-la)*K[1]];
const H=(c,r)=>c+r*G.C,HS=s=>s.split(' ').map(x=>H(...x.split(',').map(Number)));
// il corso d'acqua segue i vertici degli esagoni: cammino più corto che resta vicino alla linea vera
function letto(L){
  const k=(x,y)=>Math.round(x)+','+Math.round(y),N=new Map();for(let i=0;i<G.n;i++)for(let j=0;j<6;j++){const a=G.ang(i,j),b=G.ang(i,j+1),A=k(...a),B=k(...b);if(!N.has(A))N.set(A,{p:a,v:new Set()});if(!N.has(B))N.set(B,{p:b,v:new Set()});N.get(A).v.add(B);N.get(B).v.add(A)}
  const Q=L.map(P),seg=([x,y])=>{let m=1e9;for(let i=1;i<Q.length;i++){const [a,b]=Q[i-1],[c,d]=Q[i],l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/l));m=Math.min(m,Math.hypot(x-a-t*(c-a),y-b-t*(d-b)))}return m};
  for(const v of N.values())v.d=seg(v.p);const pr=q=>[...N].reduce((a,b)=>Math.hypot(a[1].p[0]-q[0],a[1].p[1]-q[1])<Math.hypot(b[1].p[0]-q[0],b[1].p[1]-q[1])?a:b)[0],s=pr(Q[0]),e=pr(Q.at(-1)),D={[s]:0},F={},vis=new Set();
  for(;;){let c=null;for(const u in D)if(!vis.has(u)&&(c===null||D[u]<D[c]))c=u;if(c===null||c===e)break;vis.add(c);for(const b of N.get(c).v){const w=D[c]+1+(N.get(b).d/16)**2;if(!(D[b]<=w)){D[b]=w;F[b]=c}}}
  const o=[e];while(o[0]!==s)o.unshift(F[o[0]]);return o.map(u=>N.get(u).p)}
const FIUMI=fiumi.map(letto);
// lati di esagono bagnati: chiave a*n+b con a<b
const lato=(a,b)=>a<b?a*G.n+b:b*G.n+a;
const ACQUA=new Set();
{const K=(p,q)=>[p,q].map(v=>v.map(Math.round).join()).sort().join('|'),B=new Set();for(const L of FIUMI)for(let i=1;i<L.length;i++)B.add(K(L[i-1],L[i]));
 for(let i=0;i<G.n;i++)G.V[i].forEach((j,k)=>{if(j>i&&B.has(K(G.ang(i,k),G.ang(i,k+1))))ACQUA.add(lato(i,j))})}
// percorsi: le stesse strade come fila di caselle, per disegnarle morbide
const STRADE=new Set(),PERCORSI=[];
for(const L of vie){let u=-1;const Q=L.map(P),W=[];PERCORSI.push(W);for(let i=1;i<Q.length;i++)for(let k=0;k<=60;k++){const h=G.presso(Q[i-1][0]+(Q[i][0]-Q[i-1][0])*k/60,Q[i-1][1]+(Q[i][1]-Q[i-1][1])*k/60);if(h<0||h===u)continue;if(u>=0&&G.V[u].includes(h))STRADE.add(lato(u,h));W.push(h);u=h}}
return{G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA:p=>G.presso(...P(p))}}
