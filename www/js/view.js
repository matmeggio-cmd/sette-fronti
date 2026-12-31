// Che cosa può vedere ogni schermo. Si parte da un elenco di campi ammessi: tutto il resto è segreto.
import {IDS,ORDER,NAT,R,U} from './data.js';import {has} from './modes.js';import {cnt,clone} from './engine.js';import * as P from './patti.js';import * as C from './carte.js';
const PUB=['v','round','phase','cfg','pact','stalin','sino','peace','ev','nx','sab','evn','tech','reg','order','over','landed','cf','raided','done','drop','sv0','sera','hd','loss','hist','best','trad','sp','car','fab','tb','dur','imb','lib','tra','nv'];
const NPUB=['ai','alive','stress','zone','medals','cas'];
// ns: nazioni comandate da chi guarda ([] per il tabellone)
export function viewFor(g,ns=[]){const v={};for(const k of PUB)if(g[k]!==undefined)v[k]=clone(g[k]);v.seed=1;v.nat={};
  for(const n in g.nat){const N=g.nat[n];if(ns.includes(n)){v.nat[n]=clone(C.mia(N));continue}const o=v.nat[n]={oil:0,iron:0,mat:0,orders:[],bid:0,pref:'last',build:{},traded:false};for(const k of NPUB)if(N[k]!==undefined)o[k]=clone(N[k])}
  if(g.nuk){v.nuk={};v.nuke={};for(const n in g.nuk)v.nuk[n]=ns.includes(n)?clone(g.nuk[n]):{m:0,st:0,u:0,h:0,b:0}}
  if(ns.includes('USSR')&&g.con)v.con=g.con;if(g.dip)v.dip=clone(P.seen(g,ns));
  v.log=g.log.filter(l=>!l.p||ns.includes(l.p)).slice(-60).map(({r,t,reg})=>({r,t,reg}));
  if(ns.includes('UK'))v.spy=spyList(g);return v}
// Messaggi decrittati (vantaggio britannico): i tre ordini nemici più grossi, senza le unità
export const spyList=g=>!has(g,'adv')||!g.nat.UK?[]:g.order.filter(m=>NAT[m].s!==NAT.UK.s&&g.nat[m].alive).flatMap(m=>g.nat[m].orders.map(o=>({m,from:o.from,to:o.to,k:cnt(o.u)}))).sort((a,b)=>b.k-a.k).slice(0,3).map(({m,from,to})=>({m,from,to}));
// ---------- risposte ricevute dagli altri dispositivi: chi ospita le ricontrolla con le regole ----------
const okU=u=>{const o={};for(const t in u||{})if(U[t]&&Number.isInteger(u[t])&&u[t]>0&&u[t]<1000)o[t]=u[t];return o};
export function applyPlan(E,g,n,r){const N=g.nat[n];N.orders=[];for(const [a,x] of(Array.isArray(r?.acts)?r.acts:[]).slice(0,9)){if(a==='war'&&NAT[x]&&NAT[x].s!==NAT[n].s&&!E.atPeace(g,n))E.declareWar(g,n,x);if(a==='pact'&&(n==='USSR'||n==='JAP'))E.breakPact(g,n);if(NAT[x]&&a==='tre')P.offer(g,n,x);if(a==='via')P.withdraw(g,n);if(NAT[x]&&(a==='si'||a==='no'))P.reply(g,n,x,a==='si')}
  delete N.card;if(typeof r?.card?.k==='string')C.scegli(g,n,r.card.k,typeof r.card.t==='string'?r.card.t:null);
  let bad=0;for(const o of(Array.isArray(r?.o)?r.o:[]).slice(0,12))if(!g.reg[o?.from]||!g.reg[o?.to]||!R[o.from]||!R[o.to]||E.addOrder(g,n,o.from,o.to,okU(o.u),['T','I','F'].includes(o.nuke)?o.nuke:false))bad++;
  N.bid=!NAT[n].mil&&Number.isInteger(r?.bid)?Math.max(0,Math.min(N.oil,r.bid)):0;N.pref=r?.pref==='first'?'first':'last';return bad}
export const OPS={build:(E,g,n,i,t)=>E.build(g,n,i,t),unbuild:(E,g,n,i,t)=>E.unbuild(g,n,i,t),goods:(E,g,n)=>E.buyGoods(g,n),atom:(E,g,n,a,i)=>E.atom(g,n,a,i),alc:(E,g,n,a,i)=>E.alcDo(g,n,a,i),repair:(E,g,n,i)=>E.repair(g,n,i),
  prj:(E,g,n,t)=>E.setProject(g,n,t),research:(E,g,n)=>E.research(g,n),trade:(E,g,n,i,give)=>{const o=E.tradeOptions(g,n).find(o=>o.reg===i);return o&&['oil','iron','mat'].includes(give)?E.trade(g,n,o,give):false},
  port:(E,g,n,i,z)=>{const b=g.nat[n].build[i];if(b&&E.ports(g,i).includes(z))b.sea=z}};
const ARG={build:[1,2],unbuild:[1,2],atom:[0,1],alc:[0,1],repair:[1],trade:[1,0],port:[1,1]};
export function applyOps(E,g,n,ops,seed){const s=g.seed;g.seed=seed;let bad=0;for(const o of(Array.isArray(ops)?ops:[]).slice(0,600)){const [f,...a]=Array.isArray(o)?o:[];
    if(!Object.hasOwn(OPS,f)||(ARG[f]||[]).some((k,j)=>k===1?!(R[a[j]]&&g.reg[a[j]])&&!(f==='atom'&&a[j]==null):k===2?!U[a[j]]:false)){bad++;continue}
    if(['build','unbuild','repair','port'].includes(f)&&g.reg[a[0]].own!==n){bad++;continue}OPS[f](E,g,n,...a)}g.seed=s;return bad}
