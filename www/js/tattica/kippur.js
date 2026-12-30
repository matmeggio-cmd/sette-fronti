// Kippur, ottobre 1973: due fronti sullo stesso foglio, il Sinai a ovest e il Golan a est, ognuno nella sua scala. Luoghi, acque e rilievo stanno alle coordinate vere
import {campo} from './campo.js';
export const RIQ={sinai:{lon:[32.10,33.29],lat:[31.21,29.83],c:[0,13]},golan:{lon:[35.515,36.075],lat:[33.365,32.645],c:[15,26]}},COL=14;
const ai=(G,r)=>[r.c[0]?G.X[r.c[0]]-60:0,r.c[1]===G.C-1?G.W:G.X[r.c[1]]+60];
export const proietta=G=>([lo,la])=>{const r=lo<34?RIQ.sinai:RIQ.golan,[a,b]=ai(G,r);return[a+(lo-r.lon[0])/(r.lon[1]-r.lon[0])*(b-a),(r.lat[0]-la)/(r.lat[0]-r.lat[1])*G.H]};
const c={kan:[32.255,30.87],ism:[32.255,30.60],sue:[32.50,29.99],bal:[32.60,31.00],tas:[32.70,30.46],mit:[32.92,30.02],gid:[33.07,30.23],gif:[33.14,30.44],rom:[32.80,30.99],fat:[32.42,30.47],
 kun:[35.835,33.125],naf:[35.755,33.055],mas:[35.765,33.235],hus:[35.835,32.985],elal:[35.735,32.80],ram:[35.80,32.88],bno:[35.655,33.015],ari:[35.655,32.92],kha:[35.91,33.185],sas:[36.02,33.285],naw:[36.03,32.90],her:[35.80,33.325],raf:[35.885,32.945]};
const V=(...k)=>k.map(x=>typeof x==='string'?c[x]:x),CAN=[[32.31,31.25],[32.31,31.0],[32.33,30.80],[32.315,30.62],[32.35,30.46],[32.40,30.38],[32.46,30.28],[32.53,30.20],[32.575,30.09],[32.575,29.97],[32.56,29.92]],GIO=[[35.645,33.39],[35.625,33.12],[35.625,33.0],[35.62,32.90]];
export const CANALE=CAN,GIORDANO=GIO,YARMUK=[[35.575,32.665],[35.66,32.69],[35.76,32.725],[35.88,32.735],[36.09,32.70]],GIORDANO2=[[35.575,32.71],[35.56,32.62]];
export const ACQUE={
 mare:[[32.0,31.4],[32.0,31.27],[32.30,31.265],[32.37,31.215],[32.46,31.13],[32.56,31.075],[32.68,31.05],[32.82,31.045],[32.98,31.075],[33.12,31.12],[33.35,31.165],[33.4,31.4]],
 manzala:[[32.0,31.23],[32.285,31.235],[32.285,31.03],[32.23,30.99],[32.15,31.02],[32.0,31.01]],
 amari:[[32.325,30.43],[32.37,30.43],[32.42,30.39],[32.49,30.34],[32.56,30.30],[32.57,30.215],[32.53,30.185],[32.47,30.20],[32.42,30.245],[32.36,30.29],[32.32,30.345]],
 timsah:[[32.27,30.585],[32.30,30.59],[32.325,30.57],[32.305,30.55],[32.27,30.557]],
 golfo:[[32.545,29.945],[32.575,29.935],[32.605,29.88],[32.66,29.78],[32.30,29.75],[32.375,29.845],[32.455,29.90],[32.505,29.94]],
 tiberiade:[[35.585,32.885],[35.625,32.875],[35.645,32.835],[35.645,32.785],[35.625,32.735],[35.59,32.705],[35.565,32.72],[35.545,32.775],[35.51,32.835],[35.525,32.875],[35.555,32.89]]};
const VIE=[V([32.05,30.56],'ism','fat','tas','gif',[33.32,30.47]),V('ism','kan','bal','rom',[33.32,31.03]),V('bal','tas'),V('tas','mit'),V('tas',[32.90,30.32],'gid','gif'),V([32.05,30.02],'sue','mit',[33.32,29.96]),V('mit','gid'),
 V([35.48,33.01],'bno','naf','kun','kha','sas',[36.11,33.33]),V('mas','kun','raf'),V('naf','hus','raf',[36.10,32.95]),V([35.48,32.94],'ari','ram','raf'),V('elal','ram'),V('naf','mas',[35.77,33.30]),V('naw',[36.09,32.86]),V('raf','naw')];
const K=campo({C:27,R:16,proietta,fiumi:[CAN,GIO],vie:VIE});
export const {P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=K;
// i due fronti distano 400 chilometri: da uno non si vede e non si colpisce l'altro
export const FRONTE=i=>i%K.G.C<COL?0:1,G=(()=>{const n=K.G.n,D=new Uint8Array(n*n),C=new Map();for(let a=0;a<n;a++)for(let b=0;b<n;b++)D[a*n+b]=FRONTE(a)===FRONTE(b)?K.G.dist(a,b):99;
  // distanze e dintorni pronti: il computer li chiede di continuo
  return{...K.G,dist:(a,b)=>a<0||b<0?99:D[a*n+b],entro:(a,r)=>{const k=a*20+r;let l=C.get(k);if(!l)C.set(k,l=K.G.entro(a,r).filter(b=>FRONTE(a)===FRONTE(b)));return l}}})();
export const TERRA={sabbia:{n:'Deserto aperto',d:0},dune:{n:'Dune',d:1},campo:{n:'Campi',d:1,l:1},colle:{n:'Alture',d:1,l:1},passo:{n:'Passo di montagna',d:2,l:1},monte:{n:'Montagna',d:3,l:1},basalto:{n:'Altopiano di pietra',d:1},citta:{n:'Città',d:2,l:1},forte:{n:'Fortino',d:3,l:1},acqua:{n:'Acqua',d:0,x:1},fuori:{n:'Fuori dai due fronti',d:0,x:1}};
export const dentro=(L,x,y)=>{let o=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const [a,b]=L[i],[d,e]=L[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)o=!o}return o},AC=Object.values(ACQUE).map(L=>L.map(P));
// il disegno a mano: Sinai 14 colonne, il margine, Golan 12
const DISEGNO=`..............|bb^^^^^b....
..............|c.b^^^b.....
c.............|c.bb^bb.....
c...:.::......|c.bbbbbb....
c...::::......|c.bbbbbb....
c...:::::.....|c.bbbb......
c...::::..:...|c.bbbbb.....
c...::::.::..^|c.bbbbb.....
c...:::.::..^^|c.bbbb......
....::..:..^^^|c.bbbbb.....
.....:....^^^^|ccbbb.......
.........^^^^^|cc^bb.......
...^....^^^^^.|cc^bb.......
..^^...^^^^^.^|cc^b^.......
.^^^...^^^^^^^|cc^^^^......
.^^.....^^^^.^|ccc^^^......`.split('\n').join('');
export const T=[...DISEGNO].map((k,i)=>k==='|'?'fuori':AC.some(L=>dentro(L,G.X[i],G.Y[i]))?'acqua':({c:'campo',b:'basalto','^':'colle',':':'dune','.':'sabbia'})[k]);
for(let i=0;i<G.n;i++)if(i%G.C>COL&&T[i]==='sabbia')T[i]=i%G.C>21?'campo':'basalto';
{const Y=YARMUK.map(P);for(let i=0;i<G.n;i++)if(i%G.C>COL&&G.X[i]>Y[0][0]){for(let k=1;k<Y.length;k++)if(G.X[i]<=Y[k][0]){const [a,b]=Y[k-1],[d,e]=Y[k];if(G.Y[i]>b+(e-b)*(G.X[i]-a)/(d-a)+14)T[i]='fuori';break}}}
const h=k=>vicinoA(c[k]);for(const k of['ism','sue','kan','kun'])T[h(k)]='citta';for(const k of['mit','gid'])T[h(k)]='passo';T[h('her')]='monte';
// i fortini sulla riva est del Canale
export const FORTI=[[32.40,31.06],[32.40,30.70],[32.62,30.13]].map(p=>vicinoA(p));for(const i of FORTI)if(T[i]!=='acqua')T[i]='forte';
export const PUNTI=[['Passo di Mitla','mit',3],['Passo di Gidi','gid',3],['Bir Gifgafa','gif',2],['Tasa','tas',1],['Baluza','bal',1],['Ponte di Bnot Yaakov','bno',3],['Ponte di Arik','ari',3],['Nafah','naf',2],['Kuneitra','kun',1],['Monte Hermon','her',1]].map(([n,k,v])=>({n,i:h(k),v}));
export const TORRI=[],LUOGHI=[['Ismailia',h('ism')],['Suez',h('sue')],['Kantara',h('kan')],['Khan Arnabeh',h('kha')],['El Al',h('elal')],['Khushniya',h('hus')]];
export const LINEA=[[35.80,33.38],[35.85,33.27],[35.872,33.18],[35.86,33.12],[35.88,33.03],[35.905,32.95],[35.89,32.86],[35.86,32.60]];
// chi sta di qua e di là: il Canale nel Sinai, la linea del cessate il fuoco sul Golan
const xa=(L,y)=>{let b=L.at(-1)[0];for(let k=1;k<L.length;k++){const [a,c]=L[k-1],[d,e]=L[k];if((c-y)*(e-y)<=0&&c!==e)return a+(d-a)*(y-c)/(e-c)}return y<L[0][1]?L[0][0]:b},pr=i=>i%G.C<COL?G.X[i]<xa(FIUMI[0],G.Y[i])?'R':'D':G.X[i]>xa(LINEA.map(P),G.Y[i])?'R':'D';
export const PROPRIE=T.map((t,i)=>t==='acqua'||t==='fuori'?'M':pr(i));
// schieramento di prova, solo per l'anteprima
const usati=new Set(),q=(s,t,p,f,tr,n)=>{const v=vicinoA(p),i=[v,...G.V[v],...G.entro(v,2)].find(i=>i>=0&&!usati.has(i)&&!TERRA[T[i]].x&&PROPRIE[i]===s);usati.add(i);return[s,t,i,f,tr,n]};
export const SCHIERA=[q('R','fuc',[32.24,30.90],9,0,'18ª divisione'),q('R','fuc',[32.25,30.72],10,0,'2ª divisione'),q('R','fuc',[32.24,30.48],9,0,'16ª divisione'),q('R','fuc',[32.44,30.10],9,0,'7ª divisione'),q('R','fuc',[32.44,29.97],9,0,'19ª divisione'),q('R','car',[32.16,30.45],10,0,'21ª divisione corazzata'),q('R','car',[32.42,30.05],10,0,'4ª divisione corazzata'),q('R','car',[32.18,30.85],8,0,'15ª brigata corazzata'),q('R','art',[32.15,30.75],8,0,'Artiglieria del Canale'),q('R','art',[32.36,30.05],8,0,'Artiglieria di Suez'),q('R','mis',[32.15,30.58],7,0,'Missili di Ismailia'),q('R','mis',[32.35,30.12],7,0,'Missili di Suez'),q('R','ass',[32.27,29.95],8,0,'Commando'),
 q('R','fuc',[35.95,33.23],7,0,'7ª divisione siriana'),q('R','fuc',[35.95,33.06],7,0,'9ª divisione siriana'),q('R','fuc',[35.95,32.92],7,0,'5ª divisione siriana'),q('R','car',[36.0,33.0],8,0,'1ª divisione corazzata'),q('R','mis',[36.04,33.08],7,0,'Missili del Golan'),q('R','art',[36.04,32.98],7,0,'Artiglieria siriana'),
 q('D','fan',[32.40,31.06],5,2,'Fortino Budapest'),q('D','fan',[32.40,30.70],4,2,'Fortino del Lago'),q('D','fan',[32.62,30.13],4,2,'Fortino del Molo'),q('D','car',[32.62,30.88],7,0,'460ª brigata'),q('D','car',[32.70,30.46],8,0,'14ª brigata'),q('D','car',[32.92,30.02],7,0,'401ª brigata'),q('D','fan',[33.07,30.23],5,1,'Presidio di Gidi'),q('D','art',[32.88,30.36],6,0,'Artiglieria del Sinai'),
 q('D','car',[35.80,33.14],9,0,'7ª brigata'),q('D','car',[35.83,32.97],8,0,'188ª brigata'),q('D','fan',[35.80,33.325],5,2,'Osservatorio'),q('D','fan',[35.835,33.125],7,2,'Brigata Golani'),q('D','art',[35.75,33.05],7,0,'Artiglieria del Golan'),q('D','fan',[35.80,32.86],6,1,'Paracadutisti di El Al'),q('D','fan',[35.655,33.015],6,2,'Presidio di Bnot Yaakov'),q('D','fan',[35.655,32.92],6,2,'Presidio di Arik'),q('D','fan',[35.755,33.055],6,1,'Comando di Nafah')];
const col=c=>Array.from({length:G.R},(_,r)=>r*G.C+c).filter(i=>!TERRA[T[i]].x);
// Israele riceve riserve e reparti dalla strada centrale, Egitto e Siria dai bordi della mappa
export const INGRESSI=[col(COL-1),col(COL+1)],FONTI={R:[...col(0),...col(G.C-1)],D:INGRESSI.flat()};
export const CAMBIO='D',OMBRELLO=3,CIELO='D',PRONTI=4,DADI=6,TURNI=10,CHIAVI=['mit','gid','bno','ari'].map(h);
export const RAID=t=>t<2?1:2,ordini=(g,s)=>s==='D'&&g.t===1?{n:PRONTI}:null;
export const RISERVE={R:{base:8,punti:.3,max:18,dove:()=>FONTI.R,tipi:{fuc:[4,8,'fucilieri'],car:[7,8,'corazzati'],art:[6,7,'artiglieria']}},
 D:{base:5,punti:.2,max:18,dove:()=>FONTI.D,tipi:{fan:[4,7,'fanteria'],car:[7,8,'corazzati'],art:[6,7,'artiglieria']}}};
export const GIORNI=['6 ottobre','7 ottobre','8 ottobre','10 ottobre','12 ottobre','14 ottobre','16 ottobre','18 ottobre','21 ottobre','24 ottobre'];
// bastano i due passi del Sinai insieme, oppure un ponte sul Giordano, se ancora collegati ai rifornimenti
export const presa=(g,E)=>{const F=E.rifornite(g,'R'),r=k=>g.own[h(k)]==='R'&&F.has(h(k));return r('mit')&&r('gid')||r('bno')||r('ari')};
export const doti=({u,e,da,L},A)=>{const k=lato(da,e.x);if(u.s==='R'&&ACQUA.has(k)&&!STRADE.has(k)&&FRONTE(da)===0&&!L)A.push(['Kamari: ponti sul Canale',3]);if(u.s==='D'&&u.t==='car'&&(u.mo||da!==u.x))A.push(['Harduf: carri in manovra',2])};
// per lo Stratega: quanto è vicina la vittoria di chi attacca, sui due fronti; e i punti da tenere per primi
// copertina sul Golan: centro e ampiezza del movimento, senza la strada centrale
export const COPERTINA=[.82,.07];
export const PESI=[4,4,1,.4,.3,5,5,2,1,.5];
export const valuta=(g,E)=>{const F=E.rifornite(g,'R'),R=E.di(g,'R').filter(u=>F.has(u.x)&&!E.TIPI[u.t].l&&u.t!=='mis'),v=k=>Math.min(9,...R.map(u=>G.dist(u.x,h(k))+(u.f<4?1:0)));return(8-Math.min(v('bno'),v('ari')))*1.6+(8-Math.max(v('mit'),v('gid')))*1.4-8};
export const meteo=()=>'sereno',deserto=1,ZC={R:'USSR',D:'USA'},ORLO={R:'#6b2f16',D:'#1f4460'},VELO={R:'#d8481a22',D:'#2f7fc000'},PARTE={R:'AX',D:'AL'},STELLA='#fff',A_TURNI=1;
