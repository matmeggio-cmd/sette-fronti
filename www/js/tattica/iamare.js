// Il computer in mare. Conosce solo ciò che vede, gli ultimi avvistamenti e la posizione di Midway.
// Recluta: cerca quasi a caso e giudica male. Veterano: cerca dove serve, colpisce bene. Stratega: concentra i colpi e ritira le portaerei dopo l’attacco
export function ammiraglio(E){const {G,T,TIPI,PUNTI,TURNI,ISOLA,altro,di,su,nemici,raggio,puo,conto,stima,aria,limite,esplora,arriva,muovi,attacca,avanza,listino,porte,compra}=E;
const PRE={por:2.4,cor:1.1,inc:1,cac:.8,som:.8,tra:1.5,aer:.75},SERIE={por:3,aer:2.6,cor:2,som:1.6,inc:1.4,cac:1,tra:0};
const caos=(a,b,c)=>{let t=Math.imul(a^b*7919^c*104729,0x5bd1e995);t^=t>>>13;t=Math.imul(t,0x5bd1e995);return((t^t>>>15)>>>0)/4294967296-.5};
let PV={};
// danni attesi contro perdite attese; per il Giappone contano le portaerei, per gli Stati Uniti anche chi può sbarcare
function vale(g,u,e,da,_,__,sp=.8){const c=conto(g,u,e,da),q=stima(c),m=limite(u,e),d=Math.min(q.e,m),cade=e.f-q.e<=e.f*.15&&m===e.f?1:0;let p=PRE[e.t]*(PV[e.t]??1);if(e.t==='tra')p+=Math.max(0,5-G.dist(e.x,ISOLA))*.35;if(u.t==='tra'&&e.x===ISOLA)p+=2;if(e.t==='por'&&E.ponti(g,e.s)===1)p+=1.5;
  return d*p*(1+(10-e.f)*.06)-Math.min(q.a,u.f)*PRE[u.t]*sp+cade*p*(PV.cade??2.2)}
// pesi trovati con centinaia di battaglie di prova. es: paura di finire a tiro delle portaerei nemiche; at: voglia di attaccare; sp: peso delle perdite; id: distanza cercata; so: attacco minimo
const PIANO={R:[{rum:1,es:0,at:1.6,sp:.7,id:5,so:.35},{rum:.3,es:.5,at:1.6,sp:.7,id:5,so:.35},{rum:0,es:0,at:1.6,sp:.7,id:5,so:.4,sc:0,te:2,aer:2,li:.3}],
 D:[{rum:1,es:0,at:1.6,sp:.75,id:3,te:2,so:.35},{rum:.3,es:1,at:1.6,sp:.75,id:7,so:.35},{rum:0,es:1.5,at:1.6,sp:.4,id:7,so:.4,sc:.45,te:1,tra:2.5,gu:.5,li:.2,ca:1.2}]};
const base=g=>su(g,ISOLA);
// dove si pensa che siano i nemici: visti adesso, oppure segnati da poco
const tracce=(g,s,N)=>[...N.map(e=>({x:e.x,por:e.t==='por'})),...g.av[s].filter(a=>!N.some(e=>e.id===a[1])).map(a=>({x:a[0],por:a[3]===1}))];
function posto(g,s,u,x,N,F,liv,P_){let v=T[x]==='nubi'?.9:0;const vic=N.filter(e=>!aria(e)&&G.dist(e.x,x)<=1).length,P=di(g,s).filter(a=>a.t==='por'&&a!==u),dI=G.dist(x,ISOLA),L=F.filter(f=>f.x!==ISOLA),m=L.length?Math.min(...L.map(f=>G.dist(f.x,x))):99,R=s==='R';
  if(u.t==='por'){v-=vic*3;v+=di(g,s).filter(a=>a!==u&&!aria(a)&&a.t!=='som'&&a.t!=='tra'&&G.dist(a.x,x)===1).length*(P_.sc??.45);if(P.length)v-=Math.min(...P.map(p=>Math.max(0,G.dist(p.x,x)-2)))*.35;
    if(m<99){const ideale=u.at||u.f<5?8:P_.id;v-=Math.abs(Math.min(m,9)-ideale)*(m<ideale?.8:.4)*(P_.te??1);v-=L.filter(f=>f.por&&G.dist(f.x,x)<=7).length*P_.es}
    if(R)v-=Math.max(0,dI-5)*.7*(P_.isola||1);else v-=Math.max(0,dI-7)*(L.length?.35:.5)+(dI<4?(4-dI)*.5:0);return v}
  if(u.t==='tra'){const b=base(g),forte=b&&b.f>(P_.forte??4)&&g.t<TURNI-(P_.fretta??3);v-=vic*2;v-=Math.max(0,dI-(forte?3:1))*1.3;if(forte&&dI<3)v-=2;return v}
  if(u.t==='som'){const W=L.length?L:[{x:R?G.presso(G.W*.72,G.H*.35):G.presso(G.W*.3,G.H*.4)}];return v-Math.min(...W.map(f=>G.dist(f.x,x)))*.6}
  if(P.length)v-=Math.max(0,Math.min(...P.map(p=>G.dist(p.x,x)))-1)*(P_.li??(R&&u.t==='cor'?.35:.7));if(R&&u.t!=='cac')v-=Math.max(0,dI-2)*.45;if(!R){const tr=N.filter(e=>e.t==='tra');if(tr.length)v-=Math.min(...tr.map(e=>G.dist(e.x,x)))*(P_.ca||.5);else v-=Math.max(0,dI-(P_.gu?1:6))*(P_.gu||.2)}
  if(u.f<4)v-=vic*2;for(const p of PUNTI)if(p.i===x&&g.own[x]!==s)v+=1.6;return v}
// dove mandare i ricognitori: prima le tracce, poi il mare che non si vede da più tempo lungo le rotte probabili
function occhi(g,s,N,f,liv){const V=E.vede(g,s),R=s==='R',A=g.av[s].filter(a=>!V.has(a[0])),cx=R?G.W*.66:G.W*.3,cy=R?G.H*.5:G.H*.45;let b=null;for(let i=0;i<G.n;i++){if(!arriva(g,i,s))continue;const Z=G.entro(i,2).filter(j=>!V.has(j)&&T[j]!=='nubi');if(!Z.length)continue;let w=Z.length*.16;
    for(const a of A)w+=Math.max(0,4-G.dist(a[0],i))*(liv===2?1.6:1.2);w-=Math.hypot(G.X[i]-cx,G.Y[i]-cy)/G.W*(A.length?1:2.5);if(!R)w+=Math.max(0,6-G.dist(i,ISOLA))*.18*Math.min(1,g.t/3);w+=caos(g.t*13+g.ae,i,s==='R'?3:5)*(liv?1.2:8);if(!b||w>b[1])b=[i,w]}return b?.[0]}
function spesa(g,f){const s=g.q;if(f.spesa)return null;let b=null;const N=nemici(g,s);for(const v of listino(s)){if(v.c>g.ri[s])continue;const P=porte(g,s,v.t);if(!P.length)continue;const n=di(g,s).filter(u=>u.t===v.t).length;let w,i;
      if(v.t==='sqd'){i=P.map(i=>[i,(10-su(g,i).f)*(su(g,i).t==='por'?1.2:.8)]).sort((a,b)=>b[1]-a[1])[0];w=Math.min(3,10-su(g,i[0]).f)*1.35;i=i[0]}else{w={cor:2.6,inc:2.4,cac:2.4,som:2.5,tra:3.2}[v.t]/(1+n*.45)*(v.t==='tra'&&(n||g.t>TURNI-4)?.2:1);i=P.map(i=>[i,G.dist(i,ISOLA)]).sort((a,b)=>a[1]-b[1])[0][0]}
      w*=1+caos(g.t,g.nR+g.nD+3,v.c)*.4;if(!b||w>b.w)b={w,t:v.t,i}}
  // meglio aspettare una squadriglia che comprare una nave che non arriva in tempo
  if(!b||b.t!=='sqd'&&g.t>TURNI-3){f.spesa=1;return null}const u=compra(g,b.t,b.i);if(!u){f.spesa=1;return null}return{m:{k:'compra'},r:{u:u.id,i:b.i,n:u.n,t:b.t}}}
function scegli(g,f,liv){const s=g.q,P_=f.piano||(f.piano=PIANO[s][liv]),N=nemici(g,s),F=tracce(g,s,N),NX=new Set(N.map(e=>e.x)),{sp,so,at:pa}=P_,rum=P_.rum;let best=null;PV=P_;
  if(g.ae>0){const i=occhi(g,s,N,f,liv);if(i!==undefined)return{k:'esplora',i}}
  for(const u of di(g,s)){if(f.has(u.id)||u.mo&&u.at)continue;const r=raggio(g,u,NX);let b=null,qui=0;for(const k in r){const x=+k;if(u.mo&&x!==u.x)continue;let p=posto(g,s,u,x,N,F,liv,P_)+rum*caos(g.t*31+u.id,x,7)*5;if(x===u.x)qui=p;let a=null;if(!u.at)for(const e of N)if(puo(g,u,e,x)){let w=vale(g,u,e,x,0,0,sp)+rum*(caos(g.t,u.id,e.id)*5-1.2);if(!rum&&e.t==='por')w+=(10-e.f)*.12;if(!a||w>a[1])a=[e,w]}
      const at=a&&a[1]>so?a:null,t=p+(at?at[1]*pa:0);if(!b||t>b.t+1e-9)b={t,x,e:at?.[0],w:at?.[1]||0,p}}
    if(!b)continue;
    // lo Stratega prima spara e poi si allontana, se da dove si trova può già colpire
    if(P_.qui&&b.e&&b.x!==u.x&&puo(g,u,b.e))b.x=u.x;
    b.u=u;b.o=b.e?SERIE[u.t]*10+b.w:(b.t-qui>.05?1:-1)*(u.t==='por'?2:1);if(!best||b.o>best.o)best=b}
  if(!best)return null;if(best.x!==best.u.x&&!best.u.mo)return{k:'muovi',u:best.u.id,x:best.x};if(best.e)return{k:'attacca',u:best.u.id,e:best.e.id};f.add(best.u.id);return scegli(g,f,liv)}
function passo(g,f,liv=1){const sp=spesa(g,f);if(sp)return sp;const m=scegli(g,f,liv);if(!m)return null;if(m.k==='esplora')return{m,r:esplora(g,m.i)};if(m.k==='muovi'){const r=muovi(g,m.u,m.x);if(!r){f.add(m.u);return passo(g,f,liv)}return{m,r}}
  const r=attacca(g,m.u,m.e);if(!r){f.add(m.u);return passo(g,f,liv)}if(r.avanza)r.av=avanza(g,m.u,r.j);return{m,r}}
const vale_=(...a)=>{PV={};return vale(...a)};return{vale:vale_,scegli,passo,PIANO}}
