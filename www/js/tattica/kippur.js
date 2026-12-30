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
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=campo({C:27,R:16,proietta,fiumi:[CAN,GIO],vie:VIE});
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
export const SCHIERA=[q('R','fuc',[32.24,30.90],8,0,'18ª divisione'),q('R','fuc',[32.25,30.72],9,0,'2ª divisione'),q('R','fuc',[32.24,30.48],8,0,'16ª divisione'),q('R','fuc',[32.44,30.10],8,0,'7ª divisione'),q('R','car',[32.16,30.45],8,0,'21ª corazzata'),q('R','car',[32.42,30.0],8,0,'4ª corazzata'),q('R','art',[32.15,30.75],7,0,'Artiglieria del Canale'),q('R','raz',[32.15,30.58],7,0,'Missili del Canale'),q('R','ass',[32.27,29.95],7,0,'Commando'),
 q('R','fuc',[35.95,33.23],8,0,'7ª divisione'),q('R','fuc',[35.95,33.06],8,0,'9ª divisione'),q('R','fuc',[35.95,32.92],8,0,'5ª divisione'),q('R','car',[36.0,33.0],9,0,'1ª corazzata'),q('R','car',[36.0,33.15],8,0,'3ª corazzata'),q('R','raz',[36.04,33.08],7,0,'Missili del Golan'),q('R','art',[36.04,32.98],7,0,'Artiglieria'),
 q('D','fan',[32.40,31.06],5,3,'Fortino Budapest'),q('D','fan',[32.40,30.70],4,3,'Fortino del Lago'),q('D','fan',[32.62,30.13],4,3,'Fortino del Molo'),q('D','car',[32.62,30.88],7,0,'460ª brigata'),q('D','car',[32.70,30.46],8,0,'14ª brigata'),q('D','car',[32.92,30.02],7,0,'401ª brigata'),q('D','art',[32.88,30.36],6,0,'Artiglieria del Sinai'),
 q('D','car',[35.80,33.14],8,0,'7ª brigata'),q('D','car',[35.83,32.97],7,0,'188ª brigata'),q('D','fan',[35.80,33.325],4,3,'Osservatorio'),q('D','fan',[35.835,33.125],5,2,'Brigata Golani'),q('D','art',[35.75,33.05],6,0,'Artiglieria del Golan')];
export const FONTI={R:[0],D:[COL+1]},RISERVE={R:{base:0,punti:0,max:1,dove:()=>[],tipi:{}},D:{base:0,punti:0,max:1,dove:()=>[],tipi:{}}},TURNI=10,SERVE=99,CIELO='D';
export const GIORNI=['6 ottobre','7 ottobre','8 ottobre','10 ottobre','12 ottobre','14 ottobre','16 ottobre','18 ottobre','21 ottobre','24 ottobre'];
export const presa=()=>false,doti=()=>{},meteo=()=>'sereno',deserto=1,ZC={R:'USSR',D:'USA'},ORLO={R:'#6b2f16',D:'#1f4460'},VELO={R:'#d8481a22',D:'#2f7fc000'},PARTE={R:'AX',D:'AL'},STELLA='#fff',A_TURNI=1;
