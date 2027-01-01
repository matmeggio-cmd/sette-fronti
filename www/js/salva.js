// Copia di sicurezza: partita, carriera, trofei e preferenze in un file, da rimettere qui o su un altro dispositivo.
// Un file può arrivare da chiunque: si accettano solo le voci note, senza codice HTML, e la partita deve reggere alle regole.
import * as E from './engine.js';import {IDS,NAT,U,R} from './data.js';import {SCEN,setScenario} from './modes.js';import {pulita} from './carriera.js';import {pulito} from './premi/premi.js';import {pulite} from './scelte.js';import {viewFor} from './view.js';import {motore} from './tattica/regole.js';import * as BERLINO from './tattica/berlino.js';import * as ARDENNE from './tattica/ardenne.js';import * as GALLIPOLI from './tattica/gallipoli.js';import * as MIDWAY from './tattica/midway.js';import * as KIPPUR from './tattica/kippur.js';import * as ARNHEM from './tattica/arnhem.js';import * as IWOJIMA from './tattica/iwojima.js';import {marina} from './tattica/mare.js';import * as JUTLAND from './tattica/jutland.js';import {flotta} from './tattica/flotta.js';
const PRE='settefronti.',VOCI={v1:'o',slot:'o',carriera:'o',sfide:'o',trofei:'o',corredo:'o',rivali:'o',nomi:'o',tempi:'o',guida:'o',tips:'o',asp:'o',audio:'o',vel:'n',tut:'n',piu:'n',casa:'n',scelte:'o','berlino.1.lv':'n','ardenne.1.lv':'n','gallipoli.1.lv':'n','midway.1.lv':'n','kippur.1.lv':'n','arnhem.1.lv':'n','jutland.1.lv':'n','iwojima.1.lv':'n','iwojima.1':'o','berlino.1':'o','ardenne.1':'o','gallipoli.1':'o','midway.1':'o','kippur.1':'o','arnhem.1':'o','jutland.1':'o'},TATT={'berlino.1':BERLINO,'ardenne.1':ARDENNE,'gallipoli.1':GALLIPOLI,'midway.1':MIDWAY,'kippur.1':KIPPUR,'arnhem.1':ARNHEM,'jutland.1':JUTLAND,'iwojima.1':IWOJIMA};
export const LIMITE=4e6;
const somma=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(16)};
export function esporta(ls,ora=new Date()){const dati={};for(const k in VOCI){const t=ls.getItem(PRE+k);if(t===null)continue;try{dati[k]=JSON.parse(E.vecchio(t))}catch{}}
  const d=JSON.stringify(dati);return JSON.stringify({gioco:'sette-fronti',v:1,quando:ora.toISOString(),somma:somma(d),dati:d})}
export const nomeFile=(ora=new Date())=>`sette-fronti-${ora.getFullYear()}-${String(ora.getMonth()+1).padStart(2,'0')}-${String(ora.getDate()).padStart(2,'0')}.json`;
// niente segni che possano diventare HTML, niente chiavi speciali, profondità limitata
const netto=(x,d=0)=>{if(d>16)return null;if(typeof x==='string')return x.replace(/[<>`]/g,'').replace(/"/g,'”').slice(0,2000);if(x===null||typeof x==='boolean')return x;if(typeof x==='number')return Number.isFinite(x)?x:0;if(Array.isArray(x))return x.slice(0,5000).map(v=>netto(v,d+1));
  const o={};for(const k in x)if(Object.hasOwn(x,k)&&/^[\w.:-]{1,60}$/.test(k)&&!['__proto__','constructor','prototype'].includes(k))o[k]=netto(x[k],d+1);return o};
const num=o=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.values(o).every(k=>Number.isInteger(k)&&k>=0&&k<1000);
// la partita in corso deve avere scenario, territori, nazioni e unità che esistono, e sopravvivere a un giro di regole
export function regge(g){try{if(!g||!SCEN[g.cfg?.scen||'1942'])return false;g=E.migrate(E.clone(g));const S=setScenario(g.cfg.scen);if(!['d6','dcol'].includes(g.cfg.combat)||!Number.isInteger(g.round)||g.round<1||g.round>99||![1,2,3,4,5,6,7].includes(g.phase)||!Number.isInteger(g.seed)||!Array.isArray(g.log)||!Array.isArray(g.order)||!g.order.every(n=>S.nat.includes(n)))return false;
    for(const i of IDS){const q=g.reg[i];if(!q?.u||!R[i].sea&&!(NAT[q.own]))return false;for(const n in q.u)if(!NAT[n]||!num(q.u[n])||Object.keys(q.u[n]).some(t=>!U[t]))return false}
    for(const i in g.reg)if(!R[i])return false;for(const n of S.nat){const N=g.nat[n];if(!N||!Array.isArray(N.orders)||!['oil','iron','mat','stress','zone','medals'].every(k=>Number.isInteger(N[k])&&N[k]>=0))return false}for(const n in g.nat)if(!NAT[n])return false;
    for(const l of g.log)if(typeof l?.t!=='string')return false;viewFor(g,[]);E.vcCount(g);E.ecoSum(g);const h=E.clone(g);h.phase=7;E.endRound(h);if(!h.over)E.phaseEconomy(h);return true}catch{return false}}
// ---------- partite messe da parte dal giocatore ----------
// Ogni voce è una copia dell'ultimo salvataggio automatico: {t: quando, g, cfg, seat, chat}
export const POSTI=6,SLOT=PRE+'slot';
export const elenco=o=>Object.entries(o||{}).filter(([k,x])=>/^s\w{1,20}$/.test(k)&&x?.g?.cfg&&SCEN[x.g.cfg.scen||'1942']).map(([id,x])=>({id,...x,t:Number.isFinite(x.t)?x.t:0})).sort((a,b)=>b.t-a.t);
export const chi=g=>Object.keys(g.nat).filter(n=>NAT[n]&&!g.nat[n].ai);
// stesso scenario, stesso momento, stesse nazioni: si aggiorna la voce invece di farne una uguale
const stessa=(a,b)=>a.cfg.scen===b.cfg.scen&&a.round===b.round&&a.phase===b.phase&&a.cfg.combat===b.cfg.combat&&chi(a).join()===chi(b).join();
export const inCorso=v=>v?.g?.cfg&&!v.g.over?v:null;
const libero=(o,t)=>{while(o['s'+t.toString(36)])t++;return's'+t.toString(36)};
// restituisce l'elenco aggiornato, oppure null se non c'è più posto e non è stato detto che cosa sostituire
export function metti(o,v,al,t=Date.now()){o={...(o||{})};const L=elenco(o),id=al||L.find(x=>stessa(x.g,v.g))?.id||(L.length<POSTI?libero(o,t):null);if(!id)return null;o[id]={t,g:v.g,cfg:v.cfg,seat:v.seat||{},chat:v.chat||[]};return{o,id}}
// mette in ordine una partita letta da un file; la partita sparisce se non regge alle regole
const sana=v=>{const c=v.cfg;if(!c||!SCEN[c.scen]||!Array.isArray(c.human)||!c.human.every(n=>NAT[n]))v.cfg={human:['GER'],combat:'d6',dv:1,victory:'vc',scen:'1942',lv:'norm',mods:{cmd:1,pat:1}};let ok=true;if(v.g&&!regge(v.g)){delete v.g;ok=false}v.chat=Array.isArray(v.chat)?v.chat:[];if(!v.seat||typeof v.seat!=='object')v.seat={};return ok};
export function leggi(t){const no=err=>({err});if(typeof t!=='string'||t.length>LIMITE)return no('Il file è troppo grande per essere un salvataggio.');let f;try{f=JSON.parse(t)}catch{return no('Questo file non è un salvataggio di Sette Fronti.')}
  if(f?.gioco!=='sette-fronti'||typeof f.dati!=='string')return no('Questo file non è un salvataggio di Sette Fronti.');if(f.v!==1)return no('Il file viene da una versione più recente del gioco: aggiorna Sette Fronti e riprova.');
  if(somma(f.dati)!==f.somma)return no('Il file è rovinato o incompleto: usa un’altra copia.');let d;try{d=JSON.parse(f.dati)}catch{return no('Il file è rovinato o incompleto: usa un’altra copia.')}
  const o={};for(const k in VOCI)if(d&&Object.hasOwn(d,k)){const x=netto(d[k]);if(VOCI[k]==='n'?typeof x==='number':x&&typeof x==='object'&&!Array.isArray(x))o[k]=x}
  let persa=false;if(o.v1)persa=!sana(o.v1);
  if(o.slot){const q={};for(const x of elenco(o.slot).slice(0,POSTI)){const {id,...v}=x;if(sana(v))q[id]=v;else persa=true}o.slot=q}
  for(const k in TATT)if(o[k]&&!(TATT[k].flotta?flotta:TATT[k].oceano?marina:motore)(TATT[k]).regge(o[k])){delete o[k];persa=true}
  if(o.carriera)o.carriera=pulita(o.carriera);if(o.corredo)o.corredo=pulito(o.corredo);if(o.scelte)o.scelte=pulite(o.scelte);return{dati:o,quando:Number.isFinite(Date.parse(f.quando))?f.quando:null,persa}}
// scenari delle partite nel testo di un file: le loro guerre vanno caricate prima di leggi()
export const scenari=d=>[d?.v1?.cfg?.scen,d?.v1?.g?.cfg?.scen,...Object.values(d?.slot||{}).map(x=>x?.g?.cfg?.scen)].filter(k=>typeof k==='string'&&Object.hasOwn(SCEN,k));
export const scenariNelFile=t=>{try{return typeof t==='string'&&t.length<=LIMITE?scenari(JSON.parse(JSON.parse(t).dati)):[]}catch{return[]}};
// ciò che si mostra prima di sostituire
export const riassunto=d=>{const c=pulita(d.carriera),g=d.v1?.g;return{g:g?{scen:g.cfg.scen,r:g.round}:null,p:c.p|0,v:c.v|0,gl:c.g|0,s:elenco(d.slot).length,t:Object.values(d.trofei||{}).reduce((a,x)=>a+(x|0),0)}};
export const qui=ls=>{const o={};for(const k of['v1','slot','carriera','trofei'])try{o[k]=JSON.parse(E.vecchio(ls.getItem(PRE+k)))||undefined}catch{}return o};
// scrive tutto o niente: se lo spazio non basta si torna com'era. Ciò che nel file manca resta com'è
export function scrivi(ls,d){const pr={};try{for(const k in d){pr[k]=ls.getItem(PRE+k);ls.setItem(PRE+k,JSON.stringify(d[k]))}return true}catch{for(const k in pr)try{pr[k]===null?ls.removeItem(PRE+k):ls.setItem(PRE+k,pr[k])}catch{}return false}}
