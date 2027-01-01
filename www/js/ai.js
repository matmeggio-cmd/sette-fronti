import {MAP,R,IDS,NAT,U,RES,RATE} from './data.js';
import * as E from './engine.js';
import {has,TECH,NUC} from './modes.js';import {preda,freddo,gelo,cauto,BATT,pregio,presidio,guarnigione,sbarchi,peso,verso,foga,riva,missili,RETRO,serbatoi,traghetto,posti,sconto,salvi,QUOTA,rotta,gallerie,largaGalleria} from './regole.js';import {IND} from './indole.js';import {loyal,bound} from './patti.js';import * as CA from './carte.js';import * as V from './trasporti.js';
const {side,cnt,units,foes,mates,friendlyTerr,rnd}=E;
const PW={inf:2,art:3,arm:5.5,ftr:5,bmb:5,ss:3,cr:6,cv:9,bb:11,cf:5,mec:3,mar:2.6,par:2.6,htk:8,bun:4,tac:6,dd:4,b29:6,sce:4,tdk:4,gen:6,esc:2.5,shb:17,tra:.8};
const pw=(u,k)=>{let s=0;for(const t in u)if(!k||U[t].k===k)s+=u[t]*PW[t];return s};
const foeP=(g,i,n,k)=>{let s=0;for(const m in g.reg[i].u)if(m==='NEU'?1:E.hostile(g,n,m))s+=pw(g.reg[i].u[m],k);return s};
const matP=(g,i,n,k)=>{let s=0;for(const m in g.reg[i].u)if(m!=='NEU'&&side(m)===side(n))s+=pw(g.reg[i].u[m],k);return s};
const enemyT=(g,n,i)=>!R[i].sea&&(g.reg[i].own==='NEU'?preda(g,n,i):side(g.reg[i].own)!==side(n))&&E.allowed(g,n,i,'L');
const worth=(g,n,i)=>R[i].sv*2+R[i].r.reduce((a,b)=>a+b,0)+(R[i].cap?14:0)+(R[i].vc?5:0)+(R[i].w===n?4:0)+(E.ind(g,i)?3:0)+pregio(g,i);
const threat=(g,n,i)=>{let s=foeP(g,i,n,'L');for(const j of R[i].adj)if(!R[j].sea||foes(g,j,n,'L'))s+=foeP(g,j,n,'L')*.8;return s};
const isFront=(g,n,i)=>foes(g,i,n,'L')>0||R[i].adj.some(j=>enemyT(g,n,j)||(R[j].sea&&foes(g,j,n,'L')));
// porto dove si possono costruire navi: nelle retrovie o, con sbarchi(), anche davanti a un mare nemico
const cantiere=(g,n,i)=>!isFront(g,n,i)||!!sbarchi(g,n)&&!foes(g,i,n,'L')&&!R[i].adj.some(j=>!R[j].sea&&enemyT(g,n,j)&&g.reg[j].own!=='NEU');
// forza nemica che può colpire una regione in questo round: truppe e aerei vicini, più sfondamenti e aerei da due territori
export const reach=(g,n,i)=>{let s=foeP(g,i,n,'L')+foeP(g,i,n,'A');const near=new Set([i,...R[i].adj]),far=new Set();for(const j of R[i].adj){s+=foeP(g,j,n,'L')+foeP(g,j,n,'A')*.7;for(const k of R[j].adj)if(!near.has(k))far.add(R[j].sea||!enemyT(g,n,j)?'-'+k:k)}
  for(const x of far){const k=x.replace('-','');if(x!==k&&far.has(k))continue;s+=foeP(g,k,n,'A')*.5;if(x===k&&has(g,'units')&&!R[k].sea)for(const m in g.reg[k].u)if(m!=='NEU'&&E.hostile(g,n,m)){const u=g.reg[k].u[m];s+=(u.arm||0)*PW.arm+(u.mec||0)*PW.mec}}return s};
// difesa della capitale: GUARD.k = quota della forza nemica da trattenere, GUARD.help = quota sotto cui i vicini accorrono
export const GUARD={k:.5,help:1};
const stay=(g,n,i)=>pw(E.free(g,n,i),'L')+pw(E.free(g,n,i),'A')+matP(g,i,n,'L')+matP(g,i,n,'A')-pw(units(g,i,n),'L')-pw(units(g,i,n),'A');
// riduce sul posto un ordine in partenza dalla capitale finché resta la riserva
const guard=(g,n,i,u,K=GUARD.k)=>{const f=presidio(n,i);if(i!==NAT[n].cap&&!f)return;let left=stay(g,n,i)-pw(u);const need=reach(g,n,i)*(f?Math.max(K,f):K);for(const t of['bun','inf','gen','tdk','sce','art','par','mar','ftr','mec','arm','htk','shb'])while(u[t]>0&&left<need){u[t]--;left+=PW[t];if(!u[t])delete u[t]}};
// distanza via mare dal più vicino obiettivo costiero nemico
function seaDist(g,n){const d={},q=[];for(const i of IDS)if(R[i].sea){let w=0;for(const j of R[i].adj)if(enemyT(g,n,j)){const p=foeP(g,j,n);w=Math.max(w,worth(g,n,j)/(6+p))}if(w>0){d[i]=Math.max(0,2.2-w);q.push(i)}}
  q.sort((a,b)=>d[a]-d[b]);while(q.length){const a=q.shift();for(const b of E.seaAdj(g,side(n),a))if(!(b in d)||d[b]>d[a]+1){d[b]=d[a]+1;q.push(b)}}return d}
const nukeMode=(g,n,j)=>{const m=E.nukeModes(g,j);return m.includes('T')&&foeP(g,j,n)>14?'T':m.includes('I')&&R[j].sv>2?'I':m.includes('T')?'T':m[0]||'T'};
// porta un bombardiere a tiro della madrepatria nemica
function rebase(g,n,own,go){const T=Object.entries(NUC.home).filter(([m])=>g.nat[m]?.alive&&side(m)!==side(n)).flatMap(x=>x[1]).filter(i=>E.inPlay(g,i)&&g.reg[i].own!=='NEU'&&side(g.reg[i].own)!==side(n));let best=null;
  for(const i of own){const f=E.free(g,n,i);for(const t of['b29','bmb'])if(f[t]){const rg=t==='b29'?3:2,D=E.airReach(i,14),d0=Math.min(...T.map(j=>D[j]??99));if(d0<=rg)return;const to=Object.keys(E.dests(g,n,i,'A',{[t]:1})).filter(j=>friendlyTerr(g,n,j)&&E.allowed(g,n,j,'A')&&!foes(g,j,n,'L')&&!(g.stalin&&(n==='UK'||n==='USA')&&R[j].w==='USSR'));
    for(const j of to){const d=Math.min(...T.map(x=>E.airReach(j,14)[x]??99));if(d<d0&&(!best||d<best[0]))best=[d,i,j,t]}}}
  if(best)go(best[1],best[2],{[best[3]]:1})}
// ---------- livelli di difficoltà ----------
// atk: soglia di forza per attaccare; need: forza inviata; ev: tiene conto di eventi in corso e annunciati
export const PAR={easy:{atk:1.9,need:1.25,ev:0,guard:.2,help:0},norm:{atk:1.25,need:1.7,ev:1,guard:GUARD.k,help:GUARD.help}};
export const LEVELS={easy:['Recluta','Attacca con prudenza eccessiva, spreca ordini e ignora gli eventi'],norm:['Veterano','Coordina gli attacchi, difende le capitali e sfrutta gli eventi annunciati'],hard:['Stratega','Simula più piani a ogni round e sceglie il migliore. Non conosce i tuoi ordini']};
// la difficoltà vale per gli avversari dei giocatori: gli alleati dell'IA restano al livello Veterano
export function levelOf(g,n){const N=g.nat[n];if(N.lv)return N.lv;const l=g.cfg.lv||'norm';if(l==='norm'||!N.ai)return'norm';const h=Object.keys(g.nat).filter(m=>!g.nat[m].ai).map(side);return h.length&&h.every(q=>q===side(n))?'norm':l}
const style=(g,n,P)=>{if(!has(g,'cmd'))return P;const x=IND[n].P;return{...P,atk:P.atk*x.atk,need:P.need*x.need}};
export function plan(g,n){const l=levelOf(g,n),N=g.nat[n],vuole=CA.on(g)&&(N.ai||!N.card);if(vuole)delete N.card;loyal(g,n);if(l==='hard')think(g,n);else{const P=style(g,n,PAR[l]);planWith(g,n,P);if(vuole&&l==='norm')lontano(g,n,P)}if(vuole&&!N.card)carta(g,n,l);if(l==='easy'){const N=g.nat[n];N.orders=N.orders.filter(()=>rnd(g)>.35);N.bid=0}}
// ---------- carte nazionali ----------
// carte che allungano la strada: si giocano solo se il piano nuovo ne approfitta davvero
function lontano(g,n,P){const N=g.nat[n],k=CA.mano(g,n).find(k=>(CA.CARTE[k].volo||CA.CARTE[k].navi)&&!CA.err(g,n,k));if(!k)return;const o=N.orders,b=N.bid,p=N.pref,s=g.seed;CA.scegli(g,n,k);planWith(g,n,P);const c=N.card;delete N.card;
  if(N.orders.some(o=>!E.dests(g,n,o.from,o.k,o.u)[o.to]))N.card=c;else{N.orders=o;N.bid=b;N.pref=p;g.seed=s}}
// scontri in vista: attacchi ordinati, territori minacciati, mari con navi di entrambi
function scontri(g,n){const o=[],q=side(n),N=g.nat[n],lista=(i,extra)=>{const l=[];for(const m in g.reg[i].u)if(m!=='NEU'&&side(m)===q)for(const t in g.reg[i].u[m])for(let k=g.reg[i].u[m][t];k--;)l.push({n:m,t});for(const x of extra)for(const t in x)for(let k=x[t];k--;)l.push({n,t});return l},nem=i=>{const l=[];for(const m in g.reg[i].u)if(m==='NEU'||side(m)!==q)for(const t in g.reg[i].u[m])for(let k=g.reg[i].u[m][t];k--;)l.push({n:m,t});return l},p=l=>l.reduce((s,x)=>s+PW[x.t],0),land={};
  for(const r of N.orders)if(R[r.from].sea&&r.k==='L')(land[r.to]=land[r.to]||{})[r.from]=1;
  for(const i of IDS){if(!E.inPlay(g,i))continue;const arr=N.orders.filter(r=>r.to===i).map(r=>r.u),L=lista(i,arr),sea=!!R[i].sea;if(!L.some(x=>x.n===n))continue;let en=nem(i),att=!sea&&g.reg[i].own!=='NEU'&&side(g.reg[i].own)!==q||!sea&&g.reg[i].own==='NEU',w=1;
    if(!en.length){if(att)continue;const near=R[i].adj.filter(j=>foes(g,j,n,sea?'N':'L')).sort((a,b)=>foeP(g,b,n)-foeP(g,a,n))[0];if(!near)continue;en=nem(near).filter(x=>x.n!=='NEU'&&(sea?U[x.t].k!=='L':1));w=.45;if(R[near].sea&&!sea)land[i]={[near]:1}}
    if(!en.length)continue;const r=p(L)/Math.max(1,p(en)),v=w*(r>.55&&r<2.4?1:.3)*Math.min(1.7,.5+(sea?6:worth(g,n,i))/12);o.push({x:{g:{...g,landed:land},i,n,sea,att,mio:L.filter(x=>x.n===n),L,en},v})}return o}
// quanto rende adesso una carta: [valore, bersaglio]
export function stima(g,n,k,S){const K=CA.CARTE[k],N=g.nat[n],T=CA.mete(g,n,k),top=f=>T.map(t=>[f(t),t]).sort((a,b)=>b[0]-a[0])[0]||[0],w=t=>worth(g,n,t);
  if(K.f){let v=0;for(const s of S)if(K.dd<0?s.x.L.some(u=>u.n===n)&&K.f(s.x):s.x.mio.length&&K.f(s.x))v+=Math.abs(K.dd)*s.v;return[v]}
  if((K.sab||K.mir)&&!K.ia)return top(t=>(S.some(s=>s.x.i===t&&s.x.att)?2.6:.4)+w(t)/14);
  switch(K.ia||k){case'taglio':return top(t=>2+Math.min(2,(g.nat[t].iron+g.nat[t].mat)/14));case'fiacca':return top(t=>2+Math.min(2.5,g.nat[t].zone*.6+g.nat[t].stress/3));case'calma':return[Math.min(4,N.stress)*(.6+N.zone*.25)];case'distendi':{const d=g.sp.def;return[d.v<3&&d[side(n)]>=d[E.foe(side(n))]?6:(4-d.v)*.6]}case'trappola':return top(t=>2+w(t)/16);case'dono':return T?top(t=>3.4):[3.6];
    case'treni':return top(t=>{const [a,b]=t.split('>');return threat(g,n,a)>pw(units(g,a,n),'L')*1.1&&threat(g,n,b)<threat(g,n,a)*.5?4:0});
    case'siberia':case'presidio':return top(t=>2.5+Math.min(3,threat(g,n,t)/6)+w(t)/20);case'corsa':return top(t=>threat(g,n,t)>matP(g,t,n,'L')?2.2+w(t)/12:.3);
    case'cifra':return top(t=>{const a=foeP(g,t,n,'L')+Math.max(0,...R[t].adj.map(j=>foeP(g,j,n,'L')))*.7;return a>2&&a>matP(g,t,n,'L')*.7?1.5+w(t)/9:0});
    case'maquis':return top(t=>friendlyTerr(g,n,t)?2.8+Math.min(3,threat(g,n,t)/6)+w(t)/20:(S.some(s=>s.x.i===t&&s.x.att)?2.6:.4)+w(t)/14);
    case'trattato':return[g.pact?0:Math.min(6,1.2*Math.max(0,...IDS.filter(i=>R[i].w==='USSR'&&g.reg[i].own==='USSR').map(i=>E.cnt(units(g,i,'JAP'),'L')*2+R[i].adj.reduce((a,j)=>a+E.cnt(units(g,j,'JAP'),'L'),0)*.35)))];
    case'siluri':{let v=0;for(const s of S)if(s.x.sea&&s.x.mio.some(u=>u.t==='ss'))for(const u of s.x.en)if(U[u.t].k==='N'&&!['bb','shb'].includes(u.t))v=Math.max(v,U[u.t].v/3*Math.min(1,s.v+.3));return[v]}
    case'picchiata':return top(t=>2.5+R[t].sv/2);case'arsenale':return top(t=>3+R[t].sv+(isFront(g,n,t)?.5:1));case'incursori':return top(t=>4+E.foes(g,t,n,'N')/9);case'aiuti':return top(t=>4+Math.min(2,threat(g,t,NAT[t].cap)/15)-(NAT[t].mil?2:0));
    case'recupero':return[S.filter(s=>R[s.x.i].w==='USSR'&&s.x.en.some(u=>u.t==='arm'||u.t==='htk')).reduce((a,s)=>a+2*s.v,0)];case'sfonda':return[S.some(s=>s.x.att&&!s.x.sea&&s.x.mio.some(u=>u.t==='arm'||u.t==='htk')&&s.v>.6&&R[s.x.i].adj.some(j=>enemyT(g,n,j)&&!foes(g,j,n)))?4.5:0];
    case'bruciata':return[S.filter(s=>!s.x.att&&!s.x.sea&&R[s.x.i].w===n).length*1.1];case'quota':return[N.orders.some(o=>(o.u.bmb||o.u.b29)&&!o.nuke&&!R[o.to].sea&&E.ind(g,o.to))?3:0];
    case'indie':return[1.5*['ido','mal','fil'].filter(i=>friendlyTerr(g,n,i)).length];case'caminetto':return[N.stress>1||N.zone?3+Math.min(2,N.stress/2):1]}
  return[K.volo||K.navi?0:K.do?4:0]}
// aerei argentini che dalla costa arrivano su un mare
const aria=(g,j)=>{const d=E.airReach(j,3);return RETRO.reduce((s,i)=>s+(i in d?pw(units(g,i,'FAV')):0),0)};
const flotta=(g,n,j)=>R[j].sea?foeP(g,j,n,'N')+foes(g,j,n,'L')*3:foeP(g,j,n,'L')*.8+(R[j].vc?6:0)+(E.embattled(g,j)?4:0);
function carta(g,n,l){const M=CA.mano(g,n).filter(k=>!CA.err(g,n,k));if(!M.length)return;if(l==='easy'){if(rnd(g)<.4){const k=M[Math.floor(rnd(g)*M.length)],t=CA.mete(g,n,k);CA.scegli(g,n,k,t?t[Math.floor(rnd(g)*t.length)]:null)}return}
  const S=scontri(g,n),b=M.map(k=>[k,...stima(g,n,k,S)]).sort((a,b)=>b[1]-a[1])[0];if(b[1]>=(CA.mano(g,n).length>3?1.6:2.4))CA.scegli(g,n,b[0],b[2]??null)}
// un round intero giocato dall'IA, senza interfaccia (serve a prevedere l'effetto di un piano)
export function simRound(g){E.turnOrder(g);for(const n of g.order)for(const o of g.nat[n].orders)E.execOrder(g,n,o);E.launchCarriers(g);
  for(let k=0;k<200;k++){const h=E.hotspots(g);if(!h.length)break;const b=E.createBattle(g,h[0].reg);for(const e of E.runBattle(g,b))if(e.type==='ask'&&retreat(g,b))b.stop=true}
  for(const L of E.landings(g))E.land(g,L,L.opt[0]);}
// valore della situazione per uno schieramento: territori, città, capitali, truppe e morale
export function score(g,S){let v=0;for(const i of IDS){const q=g.reg[i];if(!R[i].sea&&q.own!=='NEU'&&E.inPlay(g,i))v+=(side(q.own)===S?1:-1)*(R[i].sv*3+(R[i].vc?9:0)+(R[i].cap?22:0)-(E.embattled(g,i)?R[i].sv*1.5:0));for(const m in q.u)if(m!=='NEU')v+=(side(m)===S?1:-1)*pw(q.u[m])}
  for(const m in g.nat)if(g.nat[m].alive)v-=(side(m)===S?1:-1)*(g.nat[m].zone*6+g.nat[m].stress*.8);return v}
const TRY=[{},{atk:.95},{atk:1.7},{need:2.4},{atk:1.05,need:1.35,guard:.35},{atk:1.4,need:2.1,help:1.3}];
// Stratega: prova più piani contro la mossa più probabile degli altri e tiene quello che rende di più
export const DEEP={seeds:4};
function think(g,n){const N=g.nat[n],S=side(n),C=[],base=style(g,n,PAR.norm),L=g.log;g.log=[];const snap=E.clone(g);g.log=L;for(const m in snap.nat){snap.nat[m].orders=[];delete snap.nat[m].card}
  for(const t of TRY){const h=E.clone(snap);h.seed=(g.seed+C.length*7919)|0;planWith(h,n,{...base,...t});const o=h.nat[n].orders,k=JSON.stringify(o);if(!C.some(c=>c.k===k))C.push({k,o,bid:h.nat[n].bid,pref:h.nat[n].pref,v:0})}
  const W=[];for(let s=0;s<DEEP.seeds;s++){const w=E.clone(snap);w.seed=(g.seed^(s*104729+17))|0;for(const m in w.nat)if(m!==n&&w.nat[m].alive)planWith(w,m,style(g,m,PAR.norm));W.push(w);for(const c of C){const h=E.clone(w);h.nat[n].orders=E.clone(c.o);h.nat[n].bid=c.bid;h.nat[n].pref=c.pref;simRound(h);c.v+=score(h,S)}}
  C.sort((a,b)=>b.v-a.v);const b=C[0];N.orders=b.o;N.bid=b.bid;N.pref=b.pref;rnd(g);
  // con il piano scelto prova anche le carte: ne gioca una solo se migliora la situazione prevista
  if(CA.on(g)&&!N.card){const Q=scontri(g,n),K=CA.mano(g,n).filter(k=>!CA.err(g,n,k)).map(k=>[k,...stima(g,n,k,Q)]).sort((x,y)=>y[1]-x[1]).slice(0,3);let m=null;for(const [k,z,t] of K){let v=0;for(const w of W){const h=E.clone(w);h.nat[n].orders=E.clone(b.o);h.nat[n].bid=b.bid;h.nat[n].pref=b.pref;CA.scegli(h,n,k,t??null);simRound(h);v+=score(h,S)+z}if(!m||v>m[0])m=[v,k,t,z]}if(m&&m[0]>b.v+DEEP.seeds*1.5&&m[3]>=1)CA.scegli(g,n,m[1],m[2]??null)}}
export function planWith(g,n,P){const N=g.nat[n],max=E.maxOrders(g,n),S=side(n),C=[];N.orders=[];const fr=(i,k)=>{const f=E.free(g,n,i),o={};for(const t in f)if(U[t].k===k)o[t]=f[t];return o};
  const take=(u,k,keep=0)=>{const o={};let c=0;for(const t of['htk','arm','gen','sce','mec','mar','tdk','art','par','inf','tac','b29','bmb','ftr','shb','bb','cv','cr','dd','esc','ss']){let a=u[t]||0;if(t==='inf'&&keep){const z=Math.min(keep,a);a-=z;keep-=z}while(a-->0&&c<Math.min(8,k)){o[t]=(o[t]||0)+1;c++}}return o};
  N.manca=0;const cerca={};
  // chi si imbarca o cambia mare prende solo le truppe che stanno sulle navi; quelle che restano fanno chiamare o comprare altri trasporti
  const imbarca=(a,b,u)=>{if(!R[b].sea||!Object.keys(u).some(t=>U[t].k==='L'))return;if(!R[a].sea){const ok=V.stanno(g,n,b,u),m=V.navi(u)-V.navi(ok);if(m>0){N.manca+=m;cerca[b]=(cerca[b]||0)+m}for(const t in u)if(!(u[t]=ok[t]||0))delete u[t];return}
    while(cnt(u)&&V.errore(g,n,{from:a,to:b,u,k:'L'})){const t=['inf','art','mar','par','mec','sce','tdk','arm','htk','gen'].find(t=>u[t]>0);if(!--u[t])delete u[t]}};
  const go=(a,b,u)=>{if(bound(g,n,b))return false;guard(g,n,a,u,P.guard);imbarca(a,b,u);return cnt(u)&&N.orders.length<max?!E.addOrder(g,n,a,b,u):false};
  const own=IDS.filter(i=>g.reg[i].u[n]),now=P.ev?g.ev:'',nx=P.ev?g.nx:'';
  // Generale Inverno: chi attacca i sovietici in casa loro anticipa se è annunciato e rallenta mentre è in corso; i sovietici fanno il contrario
  const W=g.cfg.combat==='dcol'?[1,1,1,1]:[1.15,.75,.9,1.2]; // con i dadi colorati reagire all'inverno non migliora i risultati e sbilancia 1943 e 1946
  const GE=gelo(g),wint=i=>!freddo(i)||now===nx?1:now==='inverno'?(S===GE?W[0]:W[1]):nx==='inverno'?(S===GE?W[2]:W[3]):1;
  // 1. trasporti già in mare
  const sd=seaDist(g,n),SB=sbarchi(g,n);if(SB)for(const j in SB.mete)for(const z of R[j].adj)if(R[z].sea&&E.allowed(g,n,j,'L')){sd[z]=Math.min(sd[z]??99,0);for(const y of E.seaAdj(g,S,z))sd[y]=Math.min(sd[y]??99,1)}
  for(const i of own.filter(i=>R[i].sea)){let u=fr(i,'L');if(!cnt(u))continue;const p=pw(u);const d=E.dests(g,n,i,'L');const blocked=foes(g,i,n,'N')>mates(g,i,n,'N');
    const tg=Object.keys(d).filter(j=>!R[j].sea).map(j=>{if(enemyT(g,n,j))return blocked&&!SB||cauto(g,n,j)?null:[j,((SB?.mete[j]||0)+worth(g,n,j))*Math.min(2,(p+matP(g,j,n))/(foeP(g,j,n)+2))-((p+matP(g,j,n))<foeP(g,j,n)*.9?99:0)];if(friendlyTerr(g,n,j)&&isFront(g,n,j)&&R[j].isl!==1)return[j,3+(SB?.mete[j]||0)+threat(g,n,j)/10];return SB?.mete[j]&&friendlyTerr(g,n,j)?[j,SB.mete[j]/2]:null}).filter(x=>x&&x[1]>0).sort((a,b)=>b[1]-a[1]);
    // sbarco su più spiagge insieme: a ognuna la forza che serve, l’eccesso alla prima
    if(tg[0]&&(MAP.th==='no'||MAP.th==='fa'||MAP.th==='si')){tg.sort((a,b)=>BATT.includes(a[0])-BATT.includes(b[0]));for(const [j] of tg.slice(0,4)){u=fr(i,'L');if(!cnt(u))break;const f=foeP(g,j,n);go(i,j,take(u,f?Math.ceil((f*1.5+4-matP(g,j,n))/2.6):3))}u=fr(i,'L');if(cnt(u))go(i,tg[0][0],take(u,8));continue}
    if(tg[0]){go(i,tg[0][0],take(u,8));continue}
    const s=Object.keys(d).filter(j=>R[j].sea&&sd[j]!=null&&foes(g,j,n,'N')<=mates(g,j,n,'N')).sort((a,b)=>sd[a]-sd[b])[0];if(s&&sd[s]<(sd[i]??99)){if(go(i,s,take(u,8))){const nv=fr(i,'N');if(cnt(nv))go(i,s,take(nv,8))}}
    else{const f=Object.keys(d).find(j=>friendlyTerr(g,n,j));if(f&&blocked)go(i,f,take(u,8))}}
  // 1b. bomba atomica: bersaglio più prezioso raggiungibile
  const hit={};if(g.nuk?.[n]?.b>0){const c=[];for(const i of own){const f=fr(i,'A');for(const t of['b29','bmb'])if(f[t]){const u={[t]:Math.min(2,f[t]),...(t==='bmb'&&f.ftr?{ftr:Math.min(3,f.ftr)}:{})};for(const j in E.dests(g,n,i,'A',u))if(!E.nukeErr(g,n,j,u)&&!bound(g,n,j)){const v=worth(g,n,j)*(g.reg[j].rad?.4:1)*(g.reg[j].bomb>=R[j].sv?.5:1)+Math.min(24,foeP(g,j,n));if(v>16)c.push([v,i,j,u])}}}c.sort((a,b)=>b[0]-a[0]);if(c[0]&&!E.addOrder(g,n,c[0][1],c[0][2],c[0][3],nukeMode(g,n,c[0][2])))hit[c[0][2]]=1}
  if(g.nuk?.[n]&&(g.nuk[n].b>0||g.nuk[n].st>=NUC.stages)&&!Object.keys(hit).length)rebase(g,n,own,go);
  // 1c. capitale in pericolo: le regioni vicine accorrono prima di attaccare altrove
  const cp=NAT[n].cap;if(P.help&&friendlyTerr(g,n,cp)){let gap=reach(g,n,cp)*P.help-stay(g,n,cp),no=0;if(gap>3)for(const i of own.filter(i=>i!==cp&&!R[i].sea).sort((a,b)=>pw(fr(b,'L'))-pw(fr(a,'L')))){if(gap<=0||no>=3||N.orders.length>=max-1)break;if(!E.dests(g,n,i,'L')[cp])continue;const u=take(fr(i,'L'),Math.ceil(gap/2.4)),pin=Math.max(0,foes(g,i,n,'L')-(mates(g,i,n,'L')-cnt(u)));if(cnt(u)>pin&&go(i,cp,u)){gap-=pw(u);no++}}}
  // sbarchi dei pacchetti: le navi da guerra liberano il mare davanti al porto, poi le truppe si imbarcano con la scorta
  if(SB){let no=0;for(const a of SB.da.filter(a=>friendlyTerr(g,n,a)&&!foes(g,a,n,'L')).sort((a,b)=>pw(fr(b,'L'))-pw(fr(a,'L')))){if(no>=SB.max||N.orders.length>=max-2)break;
    const f=fr(a,'L'),need=Math.max(SB.resta,reach(g,n,a)*SB.riserva);let left=stay(g,n,a);const u={};let c=0;for(const t of['htk','arm','mec','art','mar','inf'])while(f[t]>0&&c<8&&left-PW[t]>=need){f[t]--;left-=PW[t];u[t]=(u[t]||0)+1;c++}if(c<2)continue;
    const z=R[a].adj.filter(j=>R[j].sea&&sd[j]!=null).map(j=>{const e=foeP(g,j,n,'N'),s=own.filter(x=>x!==j&&R[x].sea&&cnt(fr(x,'N'))&&E.dests(g,n,x,'N',fr(x,'N'))[j]).map(x=>[x,fr(x,'N')]);return{j,e,s,m:pw(units(g,j,n),'N'),k:sd[j]}}).filter(x=>x.e<=(x.m+x.s.reduce((t,y)=>t+pw(y[1]),0))*SB.rischio).sort((x,y)=>x.k-y.k||x.e-y.e)[0];if(!z)continue;
    let m=z.m;for(const [x,y] of z.s){if(m*SB.rischio>=z.e+4||N.orders.length>=max-1)break;if(go(x,z.j,take(y,8)))m+=pw(y)}
    if(go(a,z.j,u))no++}}
  // Caporetto: chi sta per essere travolto a est del Piave si sgancia verso il fiume e lascia una retroguardia
  if(MAP.th==='cp'&&g.round<4&&(n==='PIT'||n==='PTE')){let no=0;for(const i of own.filter(i=>!R[i].sea&&isFront(g,n,i)&&reach(g,n,i)>stay(g,n,i)*1.7).sort((a,b)=>pw(fr(b,'L'))-pw(fr(a,'L')))){if(no>=3||N.orders.length>=max-2)break;
    const d=E.dests(g,n,i,'L'),u=take(fr(i,'L'),8,1),b=Object.keys(d).filter(j=>d[j]==='ferrovia'&&friendlyTerr(g,n,j)&&(riva(j)||!isFront(g,n,j))).map(j=>[j,(riva(j)?6:0)+(R[j].cap?2:0)+threat(g,n,j)/3-matP(g,j,n,'L')*.6]).sort((x,y)=>y[1]-x[1])[0];if(b&&cnt(u)>1&&go(i,b[0],u))no++}}
  // Sicilia: l'Asse passa lo stretto se le truppe a Messina avanzano, o se la città è perduta comunque
  if(traghetto(g,n,'qmes','qvil')&&friendlyTerr(g,n,'qmes')&&sconto(g)<2){const f=fr('qmes','L'),r=reach(g,n,'qmes'),s=matP(g,'qmes',n),u=take(f,posti(g,n));if(cnt(u)&&(s-pw(u)>r*1.1+4||s*2.2<r)&&salvi(g)+6*(10-g.round)>=QUOTA)go('qmes','qvil',u)}
  // 1d. un alleato ha chiesto aiuto (N.ask): la difesa si serve subito, l'attacco abbassa la prudenza sull'obiettivo indicato
  const want=N.ask,wa=i=>want?.k==='att'&&want.r===i;if(want?.k==='def'&&friendlyTerr(g,n,want.r)){let no=0;for(const i of own.filter(i=>i!==want.r&&!R[i].sea).sort((a,b)=>pw(fr(b,'L'))-pw(fr(a,'L')))){if(no>=2||N.orders.length>=max-1)break;if(!E.dests(g,n,i,'L')[want.r])continue;const u=take(fr(i,'L'),5,1),pin=Math.max(0,foes(g,i,n,'L')-(mates(g,i,n,'L')-cnt(u)));if(cnt(u)>pin&&go(i,want.r,u))no++}}
  // 2. attacchi terrestri coordinati con l'aviazione
  const air=own.filter(i=>cnt(units(g,i,n),'A')).map(i=>({i,d:E.airReach(i,(g.ev==='nebbia'?1:2)+CA.volo(g,n,i)+serbatoi(n))}));
  const tg=IDS.filter(i=>!R[i].sea&&(enemyT(g,n,i)||(friendlyTerr(g,n,i)&&foes(g,i,n,'L')&&E.allowed(g,n,i,'L')))).map(i=>{const src=R[i].adj.filter(j=>!R[j].sea&&g.reg[j].u[n]);let a=matP(g,i,n);const def=foeP(g,i,n)*(g.reg[i].own!==n?1:.9)+(R[i].isl===1?1:0)+peso(g,n,i);let l=0;for(const j of src)l+=pw(fr(j,'L'));let ar=0;for(const x of air)if(x.d[i]!=null)ar+=pw(fr(x.i,'A'));return{i,src,def,a,l,ar,r:wint(i)*(a+l*.85+Math.min(ar,l))/(def+1.5)}})
    .filter(t=>!hit[t.i]&&!cauto(g,n,t.i)&&!bound(g,n,t.i)&&t.l>0&&t.r>(E.embattled(g,t.i)?.56*P.atk:wa(t.i)?.7*P.atk:P.atk*foga(g,n,t.i))).sort((x,y)=>wa(y.i)-wa(x.i)||worth(g,n,y.i)*Math.min(y.r,2.5)-worth(g,n,x.i)*Math.min(x.r,2.5));
  for(const t of tg){if(N.orders.length>=max-1)break;let need=t.def*P.need+4-t.a,sent=0,no=0;
    for(const j of t.src.sort((a,b)=>pw(fr(b,'L'))-pw(fr(a,'L')))){if(sent>=need||no>=4)break;const th=threat(g,n,j)-foeP(g,t.i,n,'L')*.8;const keep=R[j].cap?Math.min(4,Math.ceil(th/5)):th>4&&matP(g,j,n,'L')<th+6?1:0;const u=take(fr(j,'L'),Math.ceil((need-sent)/2.6),keep);const pin=Math.max(0,foes(g,j,n,'L')-(mates(g,j,n,'L')-cnt(u)));if(cnt(u)>pin&&go(j,t.i,u)){sent+=pw(u);no++}}
    if(sent&&t.def>3)for(const x of air){if(sent>need*1.3||no>=6||N.orders.length>=max)break;if(x.i===t.i||x.d[t.i]==null)continue;const u=take(fr(x.i,'A'),4);if(go(x.i,t.i,u)){sent+=pw(u);no++}}}
  // Falkland/Malvine: l'aviazione cerca le navi, più volentieri quelle con le truppe a bordo, poi le truppe sbarcate
  if(MAP.th==='fa'&&(n==='FAV'||n==='FFL')){const L={};for(const x of air)for(const j in x.d)if(x.d[j]&&(R[j].sea?n==='FAV'&&foes(g,j,n,'N'):foes(g,j,n,'L')&&E.allowed(g,n,j,'A')))(L[j]??=[]).push(x);
    for(const [j,l] of Object.entries(L).sort((a,b)=>flotta(g,n,b[0])-flotta(g,n,a[0]))){const f=foeP(g,j,n),tot=l.reduce((s,x)=>s+pw(fr(x.i,'A')),0)+matP(g,j,n)+(R[j].sea&&missili(g)?5:0);if(tot<f*(R[j].sea?.55:.9)*P.atk+2)continue;let m=0;for(const x of l){if(N.orders.length>=max||m>f*1.7+4)break;const u=take(fr(x.i,'A'),6);if(cnt(u)&&go(x.i,j,u))m+=pw(u)}}}
  // paracadutisti e sfondamenti su obiettivi scoperti
  if(has(g,'units'))for(const i of own){if(R[i].sea||N.orders.length>=max)continue;const f=fr(i,'L');for(const set of[['par'],['arm','mec']]){const u={};let c=0;for(const t of set)if(f[t]){u[t]=Math.min(f[t],8-c);c+=u[t]}if(!c)continue;const p=pw(u);const d=E.dests(g,n,i,'L',u);const b=Object.keys(d).filter(j=>(d[j]==='lancio'||d[j]==='sfondamento')&&enemyT(g,n,j)&&!hit[j]&&!cauto(g,n,j)&&p+matP(g,j,n)>foeP(g,j,n)*1.8+1.5&&(R[j].cap||threat(g,n,j)-foeP(g,j,n,'L')*.8<(p+matP(g,j,n))*1.5)&&!(d[j]==='sfondamento'&&threat(g,n,NAT[n].cap)>12&&!R[j].vc)).sort((x,y)=>worth(g,n,y)-worth(g,n,x))[0];if(b)go(i,b,u)}}
  // passaggi segreti: si sbuca dove il nemico ha lasciato poco, senza scoprire l'ingresso
  for(const i of own){if(R[i].sea||N.orders.length>=max)continue;const L=gallerie(g,n,i);if(!L.length)continue;const f=fr(i,'L'),u=take(f,largaGalleria(),isFront(g,n,i)?1:0),p=pw(u);if(!cnt(u)||Math.max(0,foes(g,i,n,'L')-(mates(g,i,n,'L')-cnt(u)))>=cnt(u))continue;
    const b=L.filter(j=>enemyT(g,n,j)&&!hit[j]&&!cauto(g,n,j)&&!bound(g,n,j)&&E.allowed(g,n,j,'L')&&p+matP(g,j,n)>(foeP(g,j,n)+peso(g,n,j))*1.5*P.atk/1.15+1).sort((x,y)=>worth(g,n,y)-worth(g,n,x))[0];if(b)go(i,b,u)}
  // 3. marina: attacca flotte deboli, scorta, incursioni sui convogli
  for(const i of own.filter(i=>R[i].sea)){const u=fr(i,'N');if(!cnt(u)||N.orders.length>=max)continue;const p=pw(u);if(units(g,i,n)&&cnt(units(g,i,n),'L')&&cnt(fr(i,'L')))continue;const d=E.dests(g,n,i,'N',u);const here=foeP(g,i,n,'N');
    const val=j=>{const e=foeP(g,j,n,'N')+foeP(g,j,n,'A'),f=matP(g,j,n,'N')-(j===i?p:0);let v=0;if(e)v+=p+f>e*1.25?8+e/2:-(e-p-f)-4;if(!e||p+f>e*1.25)for(const c of E.convoysAt(g,j,S))v+=(c[2]+c[3]+c[4])*(now==='tempesta'?.2:nx==='tempesta'?1.3:1);v+=mates(g,j,n,'L')?4:0;if(sd[j]!=null&&!u.ss)v+=Math.max(0,4-sd[j]);const near=R[j].adj.filter(k=>R[k].sea).reduce((s,k)=>s+foeP(g,k,n,'N'),0);v-=near>p+f?3:0;for(const k of R[j].adj)if(!R[k].sea&&g.reg[k].own===n&&R[k].cap&&near)v+=4;if(MAP.th==='si'&&S==='AL'&&g.round>2)v+=j==='qstr'?10:R.qstr.adj.includes(j)?4:j==='qssi'||j==='qspa'?2:0;if(MAP.th==='fa'&&S==='AL')v+=(j==='rest'?5:j==='rnea'?2:0)-aria(g,j)*.12;return v+rotta(g,n,j)+rnd(g)};
    const b=Object.keys(d).sort((x,y)=>cache(y)-cache(x))[0];function cache(j){return(val.m=val.m||{})[j]??(val.m[j]=val(j))}
    if(b&&cache(b)>cache(i)+2&&!(here&&here<p))go(i,b,take(u,8))}
  // 4. rinforzi al fronte (ferrovia) 5. imbarchi; se è annunciata la nebbia gli aerei si avvicinano prima di tutto
  const front=IDS.filter(i=>friendlyTerr(g,n,i)&&R[i].isl!==1&&isFront(g,n,i)&&!MAP.reg[i].sea).map(i=>({i,w:(threat(g,n,i)-matP(g,i,n,'L')*.6)*(R[i].cap?2:1)+worth(g,n,i)*.3+verso(g,n,i)}));
  const rear=own.filter(i=>!R[i].sea&&!isFront(g,n,i)).sort((a,b)=>pw(fr(b,'L'))-pw(fr(a,'L')));
  if(nx==='nebbia'&&now!=='nebbia')planes();
  function rear_(){for(const i of rear){if(N.orders.length>=max)break;const keep=R[i].cap||E.ind(g,i)?1:guarnigione(g,n,i),u=take(fr(i,'L'),8,keep);if(!cnt(u))continue;const d=E.dests(g,n,i,'L');
    let f=front.filter(x=>d[x.i]).sort((a,b)=>b.w-a.w)[0];if(!f){ // cammina verso il fronte
      const q=[i],pr={[i]:null};let hit=null;while(q.length&&!hit){const a=q.shift();for(const b of R[a].adj)if(!(b in pr)&&friendlyTerr(g,n,b)&&E.allowed(g,n,b,'L')){pr[b]=a;if(isFront(g,n,b)){hit=b;break}q.push(b)}}
      if(hit){let x=hit;while(pr[x]!==i)x=pr[x];if(d[x]){go(i,x,u);continue}}
      if(NAT[n].mil||cnt(u)<2)continue;const z=R[i].adj.filter(j=>R[j].sea&&sd[j]!=null&&!foes(g,j,n,'N')&&d[j]).sort((a,b)=>(sd[a]-(mates(g,a,n,'N')?1.5:0))-(sd[b]-(mates(g,b,n,'N')?1.5:0)))[0];
      if(z&&E.airReach(z,1)&&!R[z].adj.some(k=>R[k].sea&&foeP(g,k,n,'N')>matP(g,z,n,'N')+4))go(i,z,take(u,6));continue}
    go(i,f.i,u);f.w-=pw(u)}}
  rear_();
  // aerei nelle retrovie verso il fronte
  function planes(){if(MAP.th==='fa'&&n==='FAV')return;for(const x of air){if(N.orders.length>=max)break;if(R[x.i].sea||isFront(g,n,x.i))continue;const u=take(fr(x.i,'A'),4);const f=front.filter(y=>x.d[y.i]&&matP(g,y.i,n,'L')>4).sort((a,b)=>b.w-a.w)[0];if(cnt(u)&&f&&E.allowed(g,n,f.i,'A')&&!(g.stalin&&(n==='UK'||n==='USA')&&R[f.i].w==='USSR'))go(x.i,f.i,u)}}
  planes();
  // navi vuote lontane: tornano verso i mari dove qualcuno aspetta di imbarcarsi, altrimenti verso i propri porti
  if(V.marina(g,n))for(const z of Object.keys(cerca).sort((a,b)=>cerca[b]-cerca[a]).slice(0,2)){if(N.orders.length>=max)break;const pr={[z]:null},q=[z];let da=null;while(q.length&&!da){const a=q.shift();for(const b of E.seaAdj(g,S,a))if(!(b in pr)&&foes(g,b,n,'N')<=mates(g,b,n,'N')){pr[b]=a;if(V.vuote(g,n,b)){da=b;break}q.push(b)}}
    if(da){let x=pr[da];if(x!==z&&pr[x]!=null)x=pr[x];go(da,x,{tra:Math.min(8,cerca[z],V.vuote(g,n,da))})}}
  N.bid=NAT[n].mil?0:Math.min(Math.max(0,N.oil-3),Math.floor(rnd(g)*3)+(nx==='oro'?2:0));N.pref=tg.length?'first':'last'}
const MIX={GER:{inf:4,art:3,arm:4,ftr:2,bmb:.7,ss:.8},ITA:{inf:4,art:2,arm:2,ftr:1,cr:.4},JAP:{inf:4,art:2,arm:1.5,ftr:1.5,ss:.5,cr:.8,cv:.5},USSR:{inf:6,art:3,arm:3,ftr:1},UK:{inf:3,art:2,arm:2,ftr:2,bmb:.8,cr:1,ss:.4},USA:{inf:3,art:2,arm:2.5,ftr:1.5,bmb:1,cr:1,cv:.5,bb:.3},CHN:{inf:2,art:1}};
const XT={GER:{mec:1.2,htk:.8,tac:.6,par:.4},ITA:{dd:.3,mec:.5},JAP:{mar:1,dd:.6,tac:.4},USSR:{mec:.8,htk:.6,bun:.6,tac:.4},UK:{dd:.8,par:.5,mec:.7,bun:.3},USA:{mar:1.2,dd:.7,mec:.8,par:.4,tac:.5}};
const HX={GER:{sce:.8,gen:.25,tdk:.6,shb:.08},USSR:{sce:1,gen:.25,tdk:.6},UK:{sce:.6,gen:.12,esc:.5,tdk:.3},USA:{sce:.8,gen:.2,esc:.4,shb:.12},JAP:{sce:.5,shb:.12,esc:.3},ITA:{sce:.3,tdk:.3}};
// progetto di ricerca più utile: conta le unità che ne beneficiano, le industrie e la scarsità di petrolio
export function pickTech(g,n){const c={};for(const i of IDS)for(const t in g.reg[i].u[n]||{})c[t]=(c[t]||0)+g.reg[i].u[n][t];const w=t=>(t==='ind'?1.5*IDS.filter(i=>g.reg[i].own===n&&E.ind(g,i)).length:t==='syn'?(N.oil<6?6:2):TECH[t][2].reduce((s,u)=>s+(c[u]||0),0)+(t==='hvb'&&n==='USA'&&g.nuk?8:0))+rnd(g)*3,N=g.nat[n];return E.projects(g,n).map(t=>[t,w(t)]).sort((a,b)=>b[1]-a[1])[0]?.[0]}
export const NAVI={max:2};
export function produce(g,n){const N=g.nat[n];if(!N.alive)return;
  const tr=E.tradeOptions(g,n);if(tr.length){const lo=RES.reduce((a,b)=>N[a]<=N[b]?a:b),hi=RES.reduce((a,b)=>N[a]/RATE[a]>=N[b]/RATE[b]?a:b),o=tr.find(x=>x.get===lo);if(o&&hi!==lo&&N[hi]>=RATE[hi]*2)E.trade(g,n,o,hi)}
  if(g.nuk?.[n])atomAI(g,n);{const i=IDS.filter(i=>g.reg[i].own===n&&E.ind(g,i)&&g.reg[i].bomb).sort((a,b)=>R[b].sv-R[a].sv)[0];if(i&&N.iron>=13)E.repair(g,n,i)}
  const pl=IDS.filter(i=>g.reg[i].own===n&&(E.ind(g,i)||(NAT[n].mil&&R[i].mob))).map(i=>({i,w:threat(g,n,i)+(isFront(g,n,i)?8:0)+(R[i].cap?3:0)+rnd(g)*3})).sort((a,b)=>b.w-a.w);
  if(has(g,'alc')){if(n==='USSR'&&N.mat>5&&(threat(g,n,'mos')>14||g.round>3))E.alcDo(g,n,'con');const T=N.oil+N.iron+N.mat;if(T>20&&pl[0]&&E.ind(g,pl[0].i))E.alcDo(g,n,'hi',pl[0].i);if(T>26&&g.nuk&&E.ind(g,NAT[n].cap))E.alcDo(g,n,'ug',NAT[n].cap)}
  const lv=levelOf(g,n);if(lv!=='easy'&&has(g,'tech')&&N.oil+N.iron+N.mat>22&&rnd(g)<.5){if(!N.prj)E.setProject(g,n,pickTech(g,n));E.research(g,n)}
  // con sbarchi(): prima la scorta, finché la flotta non regge il confronto con quella nemica
  {const SB=sbarchi(g,n);if(SB){const F=q=>IDS.reduce((s,i)=>s+(R[i].sea?q(g,i,n,'N'):0),0),io=(g,i)=>pw(units(g,i,n),'N');for(let k=0;k<SB.navi&&F(io)+k*5<Math.min(SB.flotta,F(foeP)*SB.pari);k++){const t=['cr','dd'].find(t=>E.afford(g,n,t)),p=t&&pl.find(x=>cantiere(g,n,x.i)&&!E.canBuild(g,n,x.i,t));if(!p)break;E.build(g,n,p.i,t)}}}
  // trasporti: ne compra quanti ne sono mancati nel piano rifatto adesso, al massimo 2 a round
  if(lv!=='easy'&&V.marina(g,n)&&E.typesFor(g,n).includes('tra')){const h=E.clone({...g,log:[],hist:[]});for(const m in h.nat)h.nat[m].orders=[];planWith(h,n,style(g,n,PAR.norm));for(let k=Math.min(NAVI.max,h.nat[n].manca||0);k-->0;){const p=pl.filter(x=>E.ports(g,x.i).length&&cantiere(g,n,x.i)).find(x=>!E.canBuild(g,n,x.i,'tra'));if(!p)break;E.build(g,n,p.i,'tra')}}
  const mx={...(MIX[n]||NAT[n].mx),...(has(g,'alc')?HX[n]:{}),...(has(g,'units')&&n!=='CHN'?XT[n]:{})},made={};if(E.typesFor(g,n).includes('b29'))mx.b29=g.nuk?.USA.b||g.nuk?.USA.st>1?1.2:.4;for(let k=0;k<60;k++){const ts=Object.keys(mx).map(t=>[t,(made[t]||0)/mx[t]+rnd(g)*(lv==='easy'?2:.3)]).sort((a,b)=>a[1]-b[1]);let ok=false;for(const [t] of ts){if(!E.afford(g,n,t))continue;const p=pl.find(x=>!E.canBuild(g,n,x.i,t)&&!(U[t].k==='N'&&g.reg[x.i].u&&!cantiere(g,n,x.i)));if(p){E.build(g,n,p.i,t);made[t]=(made[t]||0)+1;ok=true;break}}if(!ok)break}
  while(N.oil+N.iron+N.mat>(lv!=='easy'&&g.nx==='sciopero'?6:14)&&(N.stress||N.zone)&&N.medals<12)if(!E.buyGoods(g,n))break}
function atomAI(g,n){const z=g.nuk[n],N=g.nat[n],T=()=>N.oil+N.iron+N.mat,ind=IDS.filter(i=>g.reg[i].own===n&&E.ind(g,i)).sort((a,b)=>threat(g,n,a)-threat(g,n,b)||R[b].sv-R[a].sv);if(N.zone>2||!ind.length)return;
  if(!z.m){if(n==='UK'&&T()>24)E.atom(g,n,'lab');return}for(let k=0;k<(T()>22?3:2);k++)if(z.st<NUC.stages&&T()>12)E.atom(g,n,'res');if(z.st<1)return;const mine=k=>IDS.some(i=>g.reg[i].own===n&&g.reg[i][k]);
  if(!mine('hw')&&T()>14)E.atom(g,n,'hw',ind[0]);if(!mine('rea')&&T()>16)E.atom(g,n,'rea',ind[0]);if(z.b<2)E.atom(g,n,'bomb')}
export function medals(g,n){const N=g.nat[n],th=NAT[n].th;if(N.stress>=th){const need=N.stress%th+1;if(N.medals>=need)E.cancelStress(g,n,need)}else if(N.zone===0&&N.medals>th)E.cancelStress(g,n,Math.min(N.stress,N.medals-th))}
export function pickBattle(g,n,hs){return hs[0]}
export const retreat=(g,b)=>{const p=q=>pw(E.tally(b.B[q]));return p(b.att)<p(b.att==='AX'?'AL':'AX')*.55};
export function pactPolicy(g){if(!g.nat.USSR)return;
  for(const [a,t] of[['GER','USSR'],['JAP','USA']])if(E.atPeace(g,t)&&g.nat[a].ai&&g.nat[a].alive&&g.round>=3&&(a!=='GER'||g.reg.pol.own==='GER')&&rnd(g)<.45)E.declareWar(g,a,t);
  if(!g.pact)return;const U1=g.nat.USSR;if(U1.ai&&g.round>4&&U1.zone===0&&U1.stress===0&&rnd(g)<.15&&matP(g,'est','USSR','L')>foeP(g,'man','UK','L')*1.5)E.breakPact(g,'USSR')}

CA.conConsiglio((g,n,k)=>stima(g,n,k,scontri(g,n))[1]);
