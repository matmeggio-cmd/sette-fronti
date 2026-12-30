// Midway, 4-7 giugno 1942. Atolli e posizioni delle flotte stanno alle coordinate vere; un esagono è largo circa 50 km
import {campo} from './campo.js';
const LON=[-182.75,-172.85],LAT=[32.9,26.9];
export const {G,P,H,HS,FIUMI,lato,ACQUA,STRADE,PERCORSI,vicinoA}=campo({C:22,R:13,LON,LAT,fiumi:[],vie:[]});
const c={mid:[-177.37,28.21],kur:[-178.31,28.41],per:[-175.84,27.86],luk:[-173.6,32.1]},h=k=>vicinoA(c[k]);
export const ATOLLI=[{k:'mid',p:c.mid,r:1},{k:'kur',p:c.kur,r:.62},{k:'per',p:c.per,r:.8}];
export const TERRA={mare:{n:'Mare aperto',d:0},nubi:{n:'Banco di nubi',d:2},atollo:{n:'Atollo',d:1}};
export const NUBI=[[-181.9,32.2],[-181.3,31.85],[-180.75,32.3],[-180.5,31.6],[-181.6,31.3],[-178.6,30.1],[-178.05,29.85],[-175.2,30.35],[-174.7,30.0]];
export const T=Array(G.n).fill('mare');for(const p of NUBI)T[vicinoA(p)]='nubi';for(const k of['mid','kur','per'])T[h(k)]='atollo';
export const PUNTI=[['Midway','mid',5],['Atollo Kure','kur',1],['Perla e Hermes','per',1]].map(([n,k,v])=>({n,i:h(k),v}));
export const TORRI=[],LUOGHI=[['Punto Fortuna',h('luk')]];
// ---------- la battaglia ----------
const q=(s,t,p,f,tr,n)=>[s,t,vicinoA(p),f,tr,n];
export const SCHIERA=[q('R','por',[-180.1,30.95],8,0,'Akagi'),q('R','por',[-179.55,31.2],8,0,'Kaga'),q('R','por',[-179.7,30.55],7,0,'Soryu'),q('R','por',[-179.15,30.85],7,0,'Hiryu'),q('R','cor',[-180.6,31.15],9,0,'Haruna'),q('R','cac',[-179.1,30.3],7,0,'Cacciatorpediniere'),q('R','tra',[-181.9,28.1],7,0,'Flotta d’invasione'),q('R','inc',[-181.35,28.55],8,0,'Incrociatori di Kurita'),q('R','som',[-176.9,29.4],5,0,'I-168'),
 q('D','por',[-174.7,31.65],10,0,'Enterprise'),q('D','por',[-174.25,31.2],10,0,'Hornet'),q('D','por',[-173.8,31.3],9,0,'Yorktown'),q('D','inc',[-175.15,31.4],8,0,'Incrociatori di Spruance'),q('D','cac',[-174.7,30.95],7,0,'Cacciatorpediniere'),q('D','aer',c.mid,10,0,'Base di Midway'),q('D','som',[-178.7,29.3],5,0,'Nautilus')];
export const PROPRIE=T.map(()=>'M'),TURNI=8,GIORNI=['4 giugno, alba','4 giugno, mattina','4 giugno, pomeriggio','4 giugno, sera','5 giugno, alba','5 giugno, pomeriggio','6 giugno, alba','6 giugno, sera'];
export const FONTI={R:[],D:[]},SPIAGGE=[],A_TURNI=1;
// ricognitori per turno: Nimitz ne ha uno in più, perché i suoi avevano letto i messaggi giapponesi
export const VOLI={R:2,D:3};
const bordo=c=>()=>Array.from({length:G.n},(_,i)=>i).filter(i=>i%G.C===c);
export const RISERVE={
 R:{base:3,inizio:4,punti:.4,max:16,dove:bordo(0),tipi:{sqd:[4,3,'squadriglia'],cac:[4,6,'cacciatorpediniere'],inc:[6,7,'incrociatori'],som:[5,5,'sommergibile'],tra:[8,7,'truppe da sbarco']}},
 D:{base:4,punti:.3,max:16,dove:bordo(21),tipi:{sqd:[4,3,'squadriglia'],cac:[4,6,'cacciatorpediniere'],inc:[6,7,'incrociatori'],som:[5,5,'sommergibile']}}};
export const doti=({g,u,e,L,G,di},A)=>{if(u.s==='R'&&u.t==='por'&&di(g,'R').some(a=>a!==u&&a.t==='por'&&G.dist(a.x,u.x)===1))A.push(['Yamamoto: portaerei unite',1])};
export const meteo=()=>'sereno',oceano=1,ZC={R:'JAP',D:'USA'},ORLO={R:'#7a2a1c',D:'#1f3f5e'},VELO={},PARTE={R:'AX',D:'AL'},STELLA='#fff';
