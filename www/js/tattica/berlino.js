// Berlino, fra il 23 aprile e il 2 maggio 1945. Fiume, canale, strade e luoghi stanno alle coordinate vere;
// il fiume è poi appoggiato ai bordi degli esagoni, così si vede con precisione quali passaggi blocca.
import {griglia,LATO} from './esagoni.js';
export const G=griglia(17,11);
const LON=[13.225,13.5],LAT=[52.575,52.4465],K=[G.W/(LON[1]-LON[0]),G.H/(LAT[0]-LAT[1])];
export const P=([lo,la])=>[(lo-LON[0])*K[0],(LAT[0]-la)*K[1]];
export const SPREA=[[13.51,52.486],[13.475,52.492],[13.46,52.497],[13.445,52.5015],[13.43,52.509],[13.415,52.5135],[13.40,52.518],[13.388,52.5225],[13.376,52.5215],[13.368,52.5225],[13.358,52.519],[13.347,52.519],[13.335,52.523],[13.32,52.523],[13.31,52.527],[13.30,52.526],[13.285,52.531],[13.265,52.533],[13.24,52.535],[13.215,52.537]];
export const CANALE=[[13.452,52.4985],[13.425,52.4955],[13.405,52.4975],[13.385,52.499],[13.368,52.505],[13.35,52.506],[13.335,52.510],[13.322,52.517],[13.318,52.523]];
export const VIE=[[[13.22,52.509],[13.26,52.5095],[13.30,52.512],[13.323,52.5135],[13.35,52.5145],[13.377,52.5163],[13.40,52.5185],[13.413,52.5219],[13.44,52.5175],[13.475,52.514],[13.51,52.512]],
 [[13.413,52.5219],[13.413,52.540],[13.412,52.578]],[[13.413,52.5219],[13.44,52.537],[13.47,52.556],[13.50,52.572]],
 [[13.389,52.5165],[13.379,52.535],[13.36,52.55],[13.335,52.575]],[[13.389,52.5165],[13.39,52.50],[13.387,52.485],[13.386,52.44]],
 [[13.376,52.509],[13.362,52.497],[13.35,52.483],[13.325,52.46],[13.31,52.445]],[[13.418,52.500],[13.435,52.481],[13.46,52.46],[13.48,52.445]],[[13.418,52.500],[13.413,52.5219]],
 [[13.435,52.481],[13.47,52.488],[13.51,52.475]],[[13.335,52.505],[13.313,52.49],[13.285,52.47],[13.26,52.445]],[[13.335,52.505],[13.35,52.5145]],[[13.30,52.512],[13.295,52.53],[13.285,52.555],[13.27,52.578]]];
export function vicinoA(p){return G.presso(...P(p))}
// il corso d'acqua segue i vertici degli esagoni: cammino più corto che resta vicino alla linea vera
export function letto(L){
  const k=(x,y)=>Math.round(x)+','+Math.round(y),N=new Map();for(let i=0;i<G.n;i++)for(let j=0;j<6;j++){const a=G.ang(i,j),b=G.ang(i,j+1),A=k(...a),B=k(...b);if(!N.has(A))N.set(A,{p:a,v:new Set()});if(!N.has(B))N.set(B,{p:b,v:new Set()});N.get(A).v.add(B);N.get(B).v.add(A)}
  const Q=L.map(P),seg=([x,y])=>{let m=1e9;for(let i=1;i<Q.length;i++){const [a,b]=Q[i-1],[c,d]=Q[i],l=(c-a)**2+(d-b)**2||1,t=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/l));m=Math.min(m,Math.hypot(x-a-t*(c-a),y-b-t*(d-b)))}return m};
  for(const v of N.values())v.d=seg(v.p);const pr=q=>[...N].reduce((a,b)=>Math.hypot(a[1].p[0]-q[0],a[1].p[1]-q[1])<Math.hypot(b[1].p[0]-q[0],b[1].p[1]-q[1])?a:b)[0],s=pr(Q[0]),e=pr(Q.at(-1)),D={[s]:0},F={},vis=new Set();
  for(;;){let c=null;for(const u in D)if(!vis.has(u)&&(c===null||D[u]<D[c]))c=u;if(c===null||c===e)break;vis.add(c);for(const b of N.get(c).v){const w=D[c]+1+(N.get(b).d/16)**2;if(!(D[b]<=w)){D[b]=w;F[b]=c}}}
  const o=[e];while(o[0]!==s)o.unshift(F[o[0]]);return o.map(u=>N.get(u).p)}
const H=(c,r)=>c+r*G.C,HS=s=>s.split(' ').map(x=>H(...x.split(',').map(Number)));
export const FIUMI=[letto(SPREA),letto(CANALE)];
// lati di esagono bagnati: chiave a*n+b con a<b
export const lato=(a,b)=>a<b?a*G.n+b:b*G.n+a;
export const ACQUA=new Set();
{const K=(p,q)=>[p,q].map(v=>v.map(Math.round).join()).sort().join('|'),B=new Set();for(const L of FIUMI)for(let i=1;i<L.length;i++)B.add(K(L[i-1],L[i]));
 for(let i=0;i<G.n;i++)G.V[i].forEach((j,k)=>{if(j>i&&B.has(K(G.ang(i,k),G.ang(i,k+1))))ACQUA.add(lato(i,j))})}
// percorsi: le stesse strade come fila di caselle, per disegnarle morbide
export const STRADE=new Set(),PERCORSI=[];
for(const L of VIE){let u=-1;const Q=L.map(P),W=[];PERCORSI.push(W);for(let i=1;i<Q.length;i++)for(let k=0;k<=60;k++){const h=G.presso(Q[i-1][0]+(Q[i][0]-Q[i-1][0])*k/60,Q[i-1][1]+(Q[i][1]-Q[i-1][1])*k/60);if(h<0||h===u)continue;if(u>=0&&G.V[u].includes(h))STRADE.add(lato(u,h));W.push(h);u=h}}
// ---------- terreni ----------
export const TERRA={campo:{n:'Terreno aperto',d:0},case:{n:'Periferia',d:1},citta:{n:'Isolati',d:2},parco:{n:'Parco',d:1},forte:{n:'Fortezza',d:4}};
export const T=Array.from({length:G.n},(_,i)=>{const x=G.X[i],y=G.Y[i],e=Math.hypot((x-900)/470,(y-560)/390);return e<1?'citta':e<1.75?'case':'campo'});
for(const i of HS('7,4 8,5 0,8 0,9 1,8 1,9 2,9 1,7 0,7 3,2 4,1 14,7 13,6 10,8'))T[i]='parco';for(const i of HS('11,8 11,9'))T[i]='campo';
for(const i of HS('9,4 9,5 7,5 10,2 12,4'))T[i]='forte';
// i punti che decidono la battaglia
export const PUNTI=[['Reichstag',H(9,4),3],['Cancelleria',H(9,5),2],['Alexanderplatz',H(11,4),1],['Stazione di Slesia',H(12,5),1],['Humboldthain',H(10,2),1],['Tempelhof',H(11,8),1],['Zoo',H(7,5),2],['Charlottenburg',H(4,4),1]].map(([n,i,v])=>({n,i,v}));
// torri della contraerea: finché reggono, gli aerei vicini lanciano meno dadi
export const TORRI=HS('10,2 12,4 7,5');
export const LUOGHI=[['Moabit',H(7,3)],['Siemensstadt',H(2,2)],['Weissensee',H(14,1)],['Friedrichshain',H(12,4)],['Neukölln',H(13,7)],['Schöneberg',H(8,8)],['Wilmersdorf',H(5,7)],['Grunewald',H(1,8)],['Stadio Olimpico',H(0,4)],['Lichtenberg',H(16,5)],['Wedding',H(7,1)],['Tiergarten',H(8,5)],['Kreuzberg',H(11,6)],['Treptow',H(14,7)],['Pankow',H(11,1)]];
// ---------- reparti: [lato, tipo, casella, forza, trincee, nome] ----------
export const SCHIERA=[
 ['R','fuc',H(16,3),8,0,'5ª Armata d’assalto'],['R','ass',H(15,4),8,0,'9° Corpo'],['R','car',H(16,4),8,0,'11° Corpo corazzato'],['R','art',H(16,2),7,0,'Artiglieria di Berzarin'],
 ['R','fuc',H(14,1),8,0,'3ª Armata d’assalto'],['R','ass',H(13,0),8,0,'79° Corpo'],['R','car',H(12,0),7,0,'2ª Armata corazzata'],['R','raz',H(15,1),6,0,'Katjuša del nord'],['R','esp',H(10,0),5,0,'Esploratori del nord'],
 ['R','fuc',H(15,8),8,0,'8ª Armata della Guardia'],['R','ass',H(14,8),8,0,'4° Corpo della Guardia'],['R','car',H(13,10),8,0,'1ª Armata corazzata'],['R','art',H(15,9),7,0,'Artiglieria di Čujkov'],
 ['R','car',H(8,10),7,0,'3ª Armata corazzata'],
 ['D','fan',H(13,3),10,2,'Divisione Müncheberg'],['D','vol',H(14,4),8,1,'Volkssturm di Lichtenberg'],['D','fan',H(12,4),9,2,'Presidio di Friedrichshain'],['D','vol',H(11,1),8,1,'Volkssturm di Pankow'],['D','fan',H(10,2),9,3,'Presidio di Humboldthain'],
 ['D','fan',H(13,7),9,1,'Divisione Neukölln'],['D','par',H(11,8),10,2,'9ª Paracadutisti'],['D','car',H(12,6),9,0,'Panzer di Weidling'],['D','vol',H(8,8),8,1,'Volkssturm di Schöneberg'],
 ['D','art',H(8,5),9,1,'Batterie del Tiergarten'],['D','fan',H(9,4),10,3,'Presidio del Reichstag'],['D','fan',H(9,5),9,3,'Presidio della Cancelleria'],['D','fan',H(7,5),9,3,'Presidio dello Zoo'],['D','vol',H(5,3),8,1,'Volkssturm di Charlottenburg'],['D','fan',H(11,4),9,2,'Presidio di Alexanderplatz']];
export const RINFORZI=[{t:3,q:['R','fuc',H(5,0),8,0,'47ª Armata']},{t:3,q:['R','car',H(6,0),7,0,'9° Corpo corazzato']},{t:4,q:['D','fan',H(2,5),9,0,'18ª Divisione granatieri']},{t:5,q:['R','fuc',H(5,10),8,0,'28ª Armata']}];
export const TURNI=10,GIORNI=['23 aprile','24 aprile','25 aprile','26 aprile','27 aprile','28 aprile','29 aprile','30 aprile','1 maggio','2 maggio'];
// da dove arrivano i rifornimenti
export const FONTI={R:HS('16,0 16,1 16,2 16,3 16,4 16,8 16,9 16,10 14,0 12,0 10,0 8,0 6,0 4,0 14,10 12,10 10,10 8,10 6,10 4,10'),D:HS('9,5 0,5')};
