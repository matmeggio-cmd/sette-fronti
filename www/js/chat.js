// Consultazioni tra alleati. I messaggi passano da chi ospita, che li consegna solo a chi può leggerli.
// Non entrano mai nello stato della partita né nei messaggi per il tabellone.
import {R,NAT,ORDER,rg,rv,Up} from './data.js';import * as E from './engine.js';import * as A from './ai.js';
const S=n=>NAT[n]?.s;
export const sees=(m,ns)=>ns.some(n=>S(n)===S(m.f)&&(!m.to||n===m.to||n===m.f));
const plain=s=>String(s??'').replace(/[<>"&]/g,c=>({'<':'‹','>':'›','"':'”','&':'+'}[c])).replace(/\s+/g,' ').trim().slice(0,200);
const KIND=['msg','att','def','plan','ask'];
// ricontrolla un messaggio: si parla solo a nome di una propria nazione e solo con alleati. ns: nazioni di chi scrive
export function clean(g,m,ns){if(!m||!ns.includes(m.f)||!g.nat[m.f]||!KIND.includes(m.k))return null;const o={f:m.f,to:null,k:m.k,t:plain(m.t),q:g.round};if(m.to!=null){if(!g.nat[m.to]||m.to===m.f||S(m.to)!==S(m.f))return null;o.to=m.to}
  if(m.r!=null){if(!Object.hasOwn(g.reg,m.r))return null;o.r=m.r}if((m.k==='att'||m.k==='def')&&!o.r)return null;
  if(m.k==='plan'){o.o=(Array.isArray(m.o)?m.o:[]).filter(x=>x&&Object.hasOwn(g.reg,x.a)&&Object.hasOwn(g.reg,x.b)).slice(0,9).map(x=>({a:x.a,b:x.b,n:Math.max(1,Math.min(99,x.n|0))}));if(!o.o.length)return null}
  if(m.k==='msg'&&!o.t)return null;return o}
const N=o=>E.cnt(o.u),big=L=>L.slice().sort((a,b)=>N(b)-N(a));
const units=k=>k===1?'1 unità':k+' unità';
// un alleato dell'IA valuta la richiesta: se può, cambia davvero gli ordini; altrimenti spiega perché
export function answer(g,n,m){const Q=g.nat[n];if(!Q?.ai||!Q.alive)return null;const say=(t,x={})=>({f:n,to:m.to?m.f:null,k:'msg',t,q:g.round,...x});
  if(g.phase!==2)return say('Gli ordini di questo round sono partiti. Ne parliamo al prossimo.');
  if(m.k==='att'||m.k==='def'){const i=m.r,own=g.reg[i].own;if(R[i].sea)return say('Indicami un territorio: le flotte le muovo io.');
    if(m.k==='att'&&S(own)===S(n)&&!E.embattled(g,i))return say(`${Up(rg(i))} ${rv(i,'è','sono')} già in mano nostra.`);if(m.k==='def'&&S(own)!==S(n))return say(`${Up(rg(i))} non ${rv(i,'è','sono')} in mano nostra: serve prima la conquista.`);
    if(m.k==='att'&&E.atPeace(g,n))return say('Non siamo ancora in guerra: posso solo prepararmi.');
    const old={orders:Q.orders,bid:Q.bid,pref:Q.pref};Q.ask={k:m.k,r:i};A.plan(g,n);const L=big(Q.orders.filter(o=>o.to===i));
    if(L.length){const c=L.reduce((s,o)=>s+N(o),0),da=[...new Set(L.map(o=>rg(o.from,'da')))].slice(0,2).join(' e ');return say(m.k==='att'?`D’accordo: attacco ${rg(i)} ${da} con ${units(c)}.`:`D’accordo: mando ${units(c)} ${rg(i,'in')} ${da}.`,{r:i})}
    Object.assign(Q,old);delete Q.ask;const near=R[i].adj.some(j=>g.reg[j].u[n]&&!R[j].sea);if(m.k==='def'&&g.reg[i].u[n]&&!Q.orders.some(o=>o.from===i))return say(`Ho già truppe ${rg(i,'in')}: tengo la posizione.`,{r:i});return say(!near?`${R[i].n}: non ho truppe abbastanza vicine.`:m.k==='att'?`${R[i].n}: difese troppo forti per me da solo. Colpisci prima tu, poi arrivo io.`:`Non posso mandare altro ${rg(i,'in')} senza scoprire il mio fronte.`)}
  if(m.k==='plan')return say('Ricevuto. Tengo conto del tuo piano.');const L=big(Q.orders);
  return say(L.length?`Il mio piano: ${L.slice(0,2).map(o=>`${R[o.from].n} → ${R[o.to].n} con ${units(N(o))}`).join('; ')}.`:'Questo round resto in difesa.')}
// a inizio pianificazione l'alleato IA con l'attacco più grosso avvisa i giocatori della sua parte
export function proposals(g){const out=[];for(const s of['AX','AL']){if(!ORDER.some(n=>S(n)===s&&g.nat[n]&&!g.nat[n].ai&&g.nat[n].alive))continue;const c=ORDER.filter(n=>S(n)===s&&g.nat[n]?.ai&&g.nat[n].alive).flatMap(n=>big(g.nat[n].orders.filter(o=>!R[o.to].sea&&E.hostile(g,n,g.reg[o.to].own)&&g.reg[o.to].own!=='NEU')).slice(0,1).map(o=>[n,o])).sort((a,b)=>N(b[1])-N(a[1]))[0];
    if(c&&N(c[1])>2)out.push({f:c[0],to:null,k:'msg',t:`Attacco ${rg(c[1].to)} ${rg(c[1].from,'da')} con ${units(N(c[1]))}. Puoi aiutarmi?`,r:c[1].to,q:g.round})}return out}
// ---------- archivio di chi ospita ----------
export class Desk{constructor(){this.l=[];this.k=0;this.rate={}}
  add(m){const x={i:++this.k,...m};this.l.push(x);if(this.l.length>240)this.l.shift();return x}
  load(l){this.l=(Array.isArray(l)?l:[]).filter(m=>NAT[m?.f]);this.k=this.l.reduce((a,m)=>Math.max(a,m.i|0),0)}
  // non più di 12 messaggi ogni 10 secondi per dispositivo
  ok(who){const t=Date.now(),r=(this.rate[who]||[]).filter(x=>t-x<1e4);this.rate[who]=r;return r.length<12&&!!r.push(t)}
  for(ns){return this.l.filter(m=>sees(m,ns))}}
export const LABEL={att:'Attacco richiesto',def:'Difesa richiesta',plan:'Ordini condivisi'};
