// Patti segreti tra nazioni nemiche: una tregua di due round che solo i due firmatari conoscono.
// Le proposte partono con gli ordini e si decidono a inizio round, così nessuno tradisce per sbaglio.
import {R,NAT,IDS,na,rg,nv,Up} from './data.js';import {has,SCEN} from './modes.js';import {IND} from './indole.js';import {log,rnd,cnt,atPeace,embattled} from './engine.js';
export const PREZZO={stress:4,med:2,premio:2,round:2};
const D=g=>g.dip||(g.dip={off:[],pac:[],rep:{},out:[]});
export const on=g=>has(g,'pat')&&SCEN[g.cfg.scen].nat.length>2;
export const pact=(g,n)=>g.dip?.pac.find(p=>p.a===n||p.b===n);
export const partner=(g,n)=>{const p=pact(g,n);return p?(p.a===n?p.b:p.a):null};
// motivo per cui a e b non possono accordarsi, o null
export function err(g,a,b){if(!on(g)||!g.nat[a]?.alive||!g.nat[b]?.alive||NAT[a].s===NAT[b].s)return'Non disponibile';if(atPeace(g,a)||atPeace(g,b))return'Non siete in guerra';if(pact(g,a))return'Hai già un patto in corso';return null}
export const offers=(g,n)=>(g.dip?.off||[]).filter(o=>o.t===n&&!o.ok);
export const sent=(g,n)=>(g.dip?.off||[]).find(o=>o.f===n&&o.r===g.round);
export const outcome=(g,n)=>(g.dip?.out||[]).filter(o=>o.n===n&&o.r===g.round);
export function offer(g,f,t){const e=err(g,f,t);if(e)return e;if(sent(g,f))return'Una sola proposta per round';D(g).off.push({f,t,r:g.round});return null}
export function withdraw(g,f){const d=D(g);d.off=d.off.filter(o=>!(o.f===f&&o.r===g.round))}
export function reply(g,n,f,yes){const d=D(g),o=d.off.find(o=>o.f===f&&o.t===n);if(!o)return;if(!yes){d.off=d.off.filter(x=>x!==o);d.no=[...(d.no||[]),{f,t:n}]}else o.ok=1}
// attaccare un territorio o una flotta del firmatario è un tradimento; dove si combatteva già, no
export function betrays(g,n,i){const p=partner(g,n);if(!p)return null;if(embattled(g,i)&&cnt(g.reg[i].u[n]||{}))return null;return g.reg[i].own===p||cnt(g.reg[i].u[p]||{})?p:null}
export function betray(g,n,i){const v=partner(g,n),d=D(g);if(!v)return;d.pac=d.pac.filter(p=>p.a!==n&&p.b!==n);const N=g.nat[n];N.stress+=PREZZO.stress;N.medals-=Math.min(N.medals,PREZZO.med);g.nat[v].medals+=PREZZO.premio;d.rep[n]=(d.rep[n]||0)+1;(g.trad=g.trad||[]).push({n,v,r:g.round,i});log(g,`Tradimento: ${na(n)} ${nv(n,'rompe','rompono')} il patto segreto con ${na(v)}.`,i)}
// peso delle truppe di a che possono colpire b
const press=(g,a,b)=>{let s=0;for(const i of IDS){const k=cnt(g.reg[i].u[a]||{});if(k&&(g.reg[i].own===b||R[i].adj.some(j=>g.reg[j].own===b)))s+=k}return s};
function wants(g,n,f){if(g.dip.rep[f])return false;const x=press(g,f,n),y=press(g,n,f);return rnd(g)<Math.max(.15,Math.min(.85,.2+.45*x/(y+1)))}
const say=(g,n,t)=>{D(g).out.push({n,t,r:g.round});log(g,t,undefined,n)};
// inizio round: scadenze, risposte, nuove proposte dell'IA ai giocatori
export function morning(g){if(!on(g))return;const d=D(g);d.out=[];
  for(const p of d.pac.filter(p=>p.til<g.round||!g.nat[p.a].alive||!g.nat[p.b].alive)){d.pac=d.pac.filter(x=>x!==p);for(const [n,m] of[[p.a,p.b],[p.b,p.a]])if(g.nat[n].alive){g.nat[n].medals++;(d.fe=d.fe||{})[n]=(d.fe[n]||0)+1;say(g,n,`Patto con ${na(m)} rispettato fino in fondo: +1 medaglia.`)}}
  for(const {f,t} of d.no||[])say(g,f,`${Up(na(t))} ${nv(t,'rifiuta','rifiutano')} la tregua.`);delete d.no;
  const L=d.off;d.off=[];for(const o of L){if(g.nat[o.t].ai)o.ok=!err(g,o.t,o.f)&&wants(g,o.t,o.f);if(o.ok&&!err(g,o.f,o.t)&&!err(g,o.t,o.f)){d.pac.push({a:o.f,b:o.t,til:g.round+PREZZO.round-1});for(const [n,m] of[[o.f,o.t],[o.t,o.f]])say(g,n,`Patto segreto con ${na(m)}: tregua fino al round ${g.round+PREZZO.round-1}.`)}
    else if(!o.ok&&!g.nat[o.t].ai&&!err(g,o.t,o.f)&&!err(g,o.f,o.t)){if(o.r===g.round-1)d.off.push(o);else say(g,o.f,`Nessuna risposta alla proposta di tregua: ${NAT[o.t].n}.`)}else say(g,o.f,`${Up(na(o.t))} ${nv(o.t,'rifiuta','rifiutano')} la tregua.`)}
  // solo l'IA propone ai giocatori: patti tra IA cambierebbero l'equilibrio senza che nessuno li veda
  if(g.round>1)for(const n of g.order){if(!g.nat[n].ai||!g.nat[n].alive||pact(g,n))continue;const T=g.order.filter(m=>!g.nat[m].ai&&!err(g,n,m)&&!err(g,m,n)&&!d.rep[m]&&!d.off.some(o=>o.t===m)&&press(g,m,n)>3);if(T.length&&rnd(g)<.22){d.off.push({f:n,t:T[0],r:g.round});break}}}
// l'IA decide una volta per round se restare fedele
export function loyal(g,n){const N=g.nat[n];delete N.trad;if(!N.ai||!partner(g,n))return;if(rnd(g)<IND[n].b)N.trad=g.round}
export const bound=(g,n,i)=>g.dip?.pac.length&&g.nat[n].trad!==g.round&&!!betrays(g,n,i);
// ciò che può sapere chi comanda le nazioni ns
export const seen=(g,ns)=>g.dip?{off:g.dip.off.filter(o=>ns.includes(o.t)||ns.includes(o.f)).map(o=>({f:o.f,t:o.t,r:o.r,...(ns.includes(o.t)&&o.ok?{ok:1}:{})})),pac:g.dip.pac.filter(p=>ns.includes(p.a)||ns.includes(p.b)),rep:g.dip.rep,out:g.dip.out.filter(o=>ns.includes(o.n))}:undefined;
