// Agio: colori distinguibili senza distinguere le tinte, testo più grande, vibrazione. Scelte di ogni dispositivo, non della partita.
import {NAT,R,IDS} from './data.js';import {TEATRI} from './teatri.js';import {SCEN,alCambio,attuale} from './modes.js';import {native} from './net.js';import {PACCHI} from './pacchi.js';
export const agio={cb:false,tx:1,vib:true,scos:true},TX=[1,1.18,1.36];
// ---------- colori: uno schieramento caldo e uno freddo; dentro lo schieramento cambia la luminosità ----------
const ORI={};for(const n in NAT)ORI[n]=NAT[n].c;
export const CALDI=['#c9541c','#ecb92f','#7a3212'],FREDDI=['#2d74b5','#86c1e6','#27406f','#bfdde2'];export const QUARTO='#5fa8a8'; // nelle guerre a pacchetto il quarto freddo non deve somigliare al bianco dei neutrali
export function colori(){for(const k in TEATRI){const A=SCEN[attuale],S=(A?.th||'ww')===k?A:Object.values(SCEN).find(s=>(s.th||'ww')===k),q={AX:0,AL:0};for(const n of new Set([...S.nat,...TEATRI[k].ord])){const s=S.sides[n]||NAT[n].s;ORI[n]??=NAT[n].c;const C=s==='AX'?CALDI:PACCHI[k]?[...FREDDI.slice(0,3),QUARTO]:FREDDI;NAT[n].c=agio.cb?C[q[s]++]||ORI[n]:ORI[n]}}
  if(globalThis.document)for(const n in ORI)document.querySelector(`#fc-${n} rect`)?.setAttribute('fill',NAT[n].c)}
alCambio.push(()=>{if(agio.cb)colori()});
export const setCb=v=>{v=!!v;if(v===agio.cb)return;agio.cb=v;colori();if(globalThis.document)document.documentElement.classList.toggle('cb',v)};
// righe diagonali sui territori del primo schieramento: si riconosce anche in bianco e nero
let TR=null;export const trama=c=>{if(!TR){const e=document.createElement('canvas');e.width=e.height=16;const q=e.getContext('2d');q.strokeStyle='#1c0f0670';q.lineWidth=2.6;for(const k of[-16,0,16]){q.beginPath();q.moveTo(k-2,18);q.lineTo(k+18,-2);q.stroke()}TR=e}return c.createPattern(TR,'repeat')};
// segni sulle facce dei dadi colorati: giallo triangolo, blu cerchio, verde quadrato, rosso rombo
export const segno=(c,k)=>{c.beginPath();if(k==='B')c.arc(0,0,.21,0,7);else for(const [x,y] of{Y:[[0,-.27],[.26,.19],[-.26,.19]],G:[[-.19,-.19],[.19,-.19],[.19,.19],[-.19,.19]],R:[[0,-.29],[.25,0],[0,.29],[-.25,0]]}[k])c.lineTo(x,y);c.closePath();c.fillStyle='#fffdf2';c.fill();c.strokeStyle='#13211f';c.lineWidth=.06;c.stroke()};
// ---------- testo ----------
export const setTx=v=>{agio.tx=TX.includes(v)?v:1;globalThis.document?.documentElement.style.setProperty('--tx',agio.tx);globalThis.document?.documentElement.classList.toggle('gt',agio.tx>1)};
// ---------- vibrazione: su Android dal browser, su iPhone solo nell'app installata (Safari non la concede) ----------
const V={lancio:14,botta:7,colpo:24,forte:[45,50,90]};let ultima=0;
export const puoVibrare=()=>native()||!!globalThis.navigator?.vibrate&&matchMedia('(pointer:coarse)').matches;
export function vibra(k){if(!agio.vib||!puoVibrare()||document.hidden||navigator.userActivation?.hasBeenActive===false)return;const t=performance.now();if(k!=='forte'&&t-ultima<70)return;ultima=t;try{if(native())globalThis.Capacitor.nativePromise('Vicini','tocco',{k}).catch(()=>{});else navigator.vibrate(V[k])}catch{}}
