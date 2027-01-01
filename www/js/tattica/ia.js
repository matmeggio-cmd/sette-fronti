// Il computer nella battaglia tattica: usa solo ciò che il suo lato vede, con le stesse stime mostrate a chi gioca.
// Tre livelli, stessi dadi e stesse regole per tutti. Recluta: giudica male e attacca poco. Veterano: un reparto alla volta, in ordine.
// Stratega: a ogni mossa guarda tutti i reparti insieme e comincia dall'attacco che apre la strada agli altri
export function pensatore(E){const {GALLERIE,CHIAVI,G,T,CIELO,listino,porte,compra,TERRA,TIPI,PUNTI,altro,di,su,nemici,vede,raggio,rifornite,puo,conto,stima,torri,puoVolare,arriva,dadiAerei,muovi,attacca,avanza,incursione,chiudi,CAMBIO,FRONTE,cambio,cambia,PIANI:PROPRI}=E;
const SD=.95,TD=.5;
const PRE={mis:1.5,art:1.25,raz:1.2,car:1.25,ass:1.15,par:1.15,fan:1,fuc:1,esp:.8,vol:.65,ali:1.15,pon:.9,fla:1.1};
Object.assign(PRE,{gen:1.3,bun:1});
// quanto conviene un attacco: danni attesi, contro perdite attese; di più se il nemico può cadere o cedere un punto
function vale(g,u,e,da,R,D,sp){const c=conto(g,u,e,da,R,D),q=stima(c),p=PUNTI.find(p=>p.i===e.x),cade=q.e>=e.f*.85?1:0,cede=q.e>=3&&q.e>q.a&&T[e.x]!=='forte'?1:0;
  return Math.min(q.e,e.f)*PRE[e.t]*(1+(10-e.f)*.03)-Math.min(q.a,u.f)*PRE[u.t]*sp-(q.a>=u.f*.9?3:0)+cade*2.2+cede*1.2+(p?(cade+cede)*2.5*p.v+.35*p.v:0)-(CHIAVI.has(da)&&da===u.x&&!TIPI[u.t].l?u.tr*.8:0)}
const meta=(g,s)=>PUNTI.filter(p=>g.own[p.i]!==s);
// una mossa alla volta: ritorna {k:'muovi'|'attacca'|'aerei', ...} oppure null quando ha finito
const caos=(a,b,c)=>{let t=Math.imul(a^b*7919^c*104729,0x5bd1e995);t^=t>>>13;t=Math.imul(t,0x5bd1e995);return((t^t>>>15)>>>0)/4294967296-.5};
function scegli(g,fatti=new Set(),liv=1){if(liv===2)return stratega(g,fatti);const s=g.q,at=s==='R',sp=at?.72:SD,V=vede(g,s),N=nemici(g,s,V),R=rifornite(g,s),D=rifornite(g,altro(s)),NX=new Set(N.map(e=>e.x));
  if(puoVolare(g)&&N.some(e=>arriva(e.x,g))&&(liv||g.t%2)){const l=N.filter(e=>arriva(e.x,g)).map(e=>[e,Math.min(dadiAerei(g,e)/3,e.f)*PRE[e.t]+(PUNTI.some(p=>p.i===e.x)?.8:0)+(N.length&&di(g,s).some(u=>G.dist(u.x,e.x)<=2)?.6:0)]).sort((a,b)=>b[1]-a[1])[0];if(l[1]>1.2)return{k:'aerei',e:l[0].id}}
  const ordine=u=>(TIPI[u.t].l?0:u.t==='esp'?1:u.t==='car'?3:2),M=di(g,s).filter(u=>!fatti.has(u.id)&&!(u.mo&&u.at)).sort((a,b)=>ordine(a)-ordine(b)||b.f-a.f);
  for(const u of M){const raggi=raggio(g,u,NX),pos=Object.keys(raggi).map(Number);let best=null;
    for(const x of pos){let p=posto(g,s,u,x,N,at)+(liv?0:caos(g.t*31+u.id,x,7)*7);if(u.mo&&x!==u.x)continue;let a=null;if(!u.at)for(const e of N)if(puo(g,u,e,x)){const w=vale(g,u,e,x,R,D,sp)+(liv?0:caos(g.t,u.id,e.id)*3-.9);if(!a||w>a[1])a=[e,w]}
      const tot=p+(a&&a[1]>(at?.15:TD)?a[1]*1.5:0);if(!best||tot>best.v+1e-9)best={v:tot,x,e:a&&a[1]>(at?.15:TD)?a[0]:null}}
    if(best&&best.x!==u.x&&!u.mo)return{k:'muovi',u:u.id,x:best.x};if(best?.e)return{k:'attacca',u:u.id,e:best.e.id};fatti.add(u.id)}
  return null}
// lo Stratega confronta ogni reparto con ogni posto e ogni bersaglio, e sceglie la mossa migliore di tutte
function stratega(g,fatti){const s=g.q,at=s==='R',P=fatti.piano||(fatti.piano=pensa(g,s)),{sp,p:PA}=P,V=vede(g,s),N=nemici(g,s,V),R=rifornite(g,s),D=rifornite(g,altro(s)),NX=new Set(N.map(e=>e.x));
  if(puoVolare(g)&&N.some(e=>arriva(e.x,g))){const l=N.filter(e=>arriva(e.x,g)).map(e=>[e,Math.min(dadiAerei(g,e)/3,e.f)*PRE[e.t]+(PUNTI.find(p=>p.i===e.x)?.v||0)*.6+(di(g,s).filter(u=>G.dist(u.x,e.x)<=3).length)*.25+(e.f<=3?.8:0)]).sort((a,b)=>b[1]-a[1])[0];return{k:'aerei',e:l[0].id}}
  const M=di(g,s).filter(u=>!fatti.has(u.id)&&!(u.mo&&u.at));let best=null;
  for(const u of M){const r=raggio(g,u,NX);let qui=null,b=null;for(const k in r){const x=+k;if(u.mo&&x!==u.x)continue;const p=posto(g,s,u,x,N,at,P.w)+riposo(P,u,x,N,R);if(x===u.x)qui=p;let a=null;if(!u.at)for(const e of N)if(puo(g,u,e,x)){let w=vale(g,u,e,x,R,D,sp);
        if(!D.has(e.x))w+=.5;if(P.k&&!TIPI[u.t].l&&x===u.x)w-=u.tr*P.k;if(P.c&&x!==u.x)w-=P.c;if(!a||w>a[1])a=[e,w]}
      const att=a&&a[1]>(at?.1:P.t??.45)?a:null,t=p+(att?att[1]*PA:0);if(!b||t>b.t+1e-9)b={t,p,x,e:att?.[0],w:att?.[1]||0}}
    if(!b)continue;b.u=u;
    // prima chi spara da lontano, poi gli attacchi migliori, per ultimi gli spostamenti
    b.o=b.e?(TIPI[u.t].l?100:u.t==='esp'?20:50)+b.w:(u.t==='esp'?70:TIPI[u.t].l?5:10)+(b.t-(qui??b.t))*.1;if(!best||b.o>best.o)best=b}
  if(!best)return null;if(best.x!==best.u.x&&!best.u.mo)return{k:'muovi',u:best.u.id,x:best.x};if(best.e)return{k:'attacca',u:best.u.id,e:best.e.id};fatti.add(best.u.id);return stratega(g,fatti)}
// chi è logoro e al sicuro resta fermo e si rimette in forze
const riposo=(P,u,x,N,R)=>u.f<=P.f&&x===u.x&&!u.mo&&R.has(x)&&!N.some(e=>!TIPI[e.t].l&&G.dist(e.x,x)===1)?P.r*(1-u.f/10):0;
// pesi trovati con centinaia di battaglie di prova: sp perdite proprie, p attacchi, r riposo sotto forza f
const PIANO={R:{sp:.9,p:1.5,f:5,r:6},D:{sp:.95,p:1.2,f:5,r:6}};
// piani fra cui scegliere all'inizio del turno: più prudente, più deciso, concentrato sul centro
const PIANI={R:[{},{sp:1.2,r:9},{sp:.7,p:2,r:4},{f:7,r:8}],D:[{},{k:1,t:1,r:10},{sp:.75,p:1.6,t:.1},{w:[6,3,2,.6,1,0,2,.3],sp:1.2},{k:.7,r:0}],...PROPRI};
const giudizio=(g,s)=>{if(g.fine)return g.fine.v===s?60:-60;let v=0;for(const u of g.u)v+=(u.s===s?1:-1)*PRE[u.t]*(u.f+.8);const p=PUNTI.reduce((a,q)=>a+(g.own[q.i]===s?1:-1)*q.v,0);return v+p*CE.p+(g.own[PUNTI[0].i]===s?1:-1)*3};
const CE={n:4,h:2,p:1.6};
// prova ogni piano nella mente: i nemici non visti non ci sono, i dadi sono inventati e non quelli veri della partita
function pensa(g,s){if(PIANI[s].length===1)return{...PIANO[s],...PIANI[s][0]};const V=vede(g,s),base={...g,log:[],u:g.u.filter(u=>u.s===s||V.has(u.x))};let best=null;for(const q of PIANI[s]){const P={...PIANO[s],...q};let t=0;for(let k=0;k<CE.n;k++){const c=JSON.parse(JSON.stringify(base));c.s=(g.t*7919+k*104729+g.u.length*31+(s==='R'?5:9))|0;let f=new Set();f.piano=P;while(passo(c,f,2));chiudi(c);for(let h=0;h<CE.h*2-1&&!c.fine;h++){f=new Set();while(passo(c,f,1));chiudi(c)}t+=giudizio(c,s)}if(!best||t>best[0])best=[t,P]}return best[1]}
function posto(g,s,u,x,N,at,W){const d=TERRA[T[x]].d,vic=N.filter(e=>!TIPI[e.t].l&&G.dist(e.x,x)===1).length,MI=u.t==='mis',L=TIPI[u.t].l||MI;let v=d*.22+(x===u.x?u.tr*.35:0);
  if(L){const m=Math.min(9,...N.map(e=>G.dist(e.x,x)));v-=vic*2.5;v-=MI?Math.abs(m-3)*.6+vic*3:Math.abs(m-TIPI[u.t].g)*.25}else v-=vic*(u.f<5?1.2:.25);
  const p=PUNTI.find(p=>p.i===x);
  // nelle battaglie decise da poche alture chi le tiene non le lascia vuote
  if(!L&&CHIAVI.has(x)&&(g.own[x]===s||!at))v+=x===u.x||u.f>4?6:2;
  if(at){const M=meta(g,s);if(p&&g.own[x]!==s)v+=4+p.v*2;else if(p&&N.some(e=>G.dist(e.x,x)<=2))v+=1.2*p.v;const k=M.length?Math.min(...M.map(q=>G.dist(q.i,x)*1.05-q.v*.7-(q.i===PUNTI[0].i&&g.t>5?1.2:0)+affollato(g,s,u,q.i))):0;v-=k*(L?.75:1.05);if(u.f<=3)v-=vic*2}
  else{for(const [j,q0] of PUNTI.entries()){const q=W?{i:q0.i,v:W[j]??q0.v}:q0,m=g.own[q.i]===s,k=G.dist(q.i,x),mi=Math.min(8,...N.map(e=>G.dist(e.x,q.i)));if(k===0&&!L)v+=m?q.v*1.3+(mi<=3?2.6:1.2):q.v*3;else if(k<=3)v+=(m?(mi<=3?.45:.2):.7)*q.v*(3-k)/2}
    const m=Math.min(9,...N.map(e=>G.dist(e.x,x)));if(!L&&m>3)v-=(m-3)*.12}
  if(GALLERIE)v+=buca(g,s,u,x,N,at);
  return v}
// gallerie: genieri e carri vanno a chiudere gli ingressi, i fanti li tengono occupati; chi le usa li difende
const buca=(g,s,u,x,N,at)=>{if(!at)return GALLERIE.includes(x)&&!g.ch.includes(x)&&!TIPI[u.t].l?1:0;const ch=u.t==='gen'||TIPI[u.t].c,A=GALLERIE.filter(i=>!g.ch.includes(i));if(A.includes(x))return ch?BU.c:BU.f;if(!ch||!A.length)return 0;return-Math.min(5,...A.filter(i=>g.own[i]===s||T[i]).map(i=>G.dist(i,x)+(g.own[i]===s?0:.5)))*BU.v};
const BU={c:4,f:.6,v:.35,g:-1};
function galleria(g,f,liv){if(!GALLERIE||!liv||f.gal)return null;const s=g.q,N=nemici(g,s),Q=di(g,s).filter(u=>!f.has(u.id)&&E.sbocchi(g,u).length);let b=null;if(Q.length&&N.length){const R=rifornite(g,s),D=rifornite(g,altro(s)),val=(u,x)=>{let a=0;if(!u.at)for(const e of N)if(puo(g,u,e,x))a=Math.max(a,vale(g,u,e,x,R,D,SD));return posto(g,s,u,x,N,false)+(a>TD?a*1.5:0)+(x===u.x||g.own[x]===s?0:1.5)};
    for(const u of Q){const q=Math.max(val(u,u.x),...(N.some(e=>G.dist(e.x,u.x)<4)?Object.keys(raggio(g,u)).map(x=>val(u,+x)):[]));for(const i of E.sbocchi(g,u)){const v=val(u,i)-q;if(v>BU.g&&(!b||v>b[0]))b=[v,u.id,i]}}}
  if(!b){f.gal=1;return null}return{m:{k:'galleria',u:b[1]},r:E.sbuca(g,b[1],b[2])}}
// non tutti sullo stesso bersaglio
const affollato=(g,s,u,i)=>Math.max(0,di(g,s).filter(a=>a!==u&&G.dist(a.x,i)<=2).length-4)*.7;
// riserve: un reparto alla volta, finché bastano i rifornimenti. Chi manca di più arriva prima, vicino a dove serve
const GUSTO={fan:3,fuc:3,ass:3,par:2.6,vol:2.2,car:3.4,art:2.4,raz:2,esp:.8};Object.assign(GUSTO,{gen:3.4,bun:2});
function spesa(g,f){const s=g.q,at=s==='R';if(f.spesa)return null;const L=listino(s),M=di(g,s),n=t=>M.filter(u=>u.t===t).length,N=nemici(g,s);const l=L.map(v=>[v,GUSTO[v.t]*v.f/v.c/(1+n(v.t)*.22)*(1+caos(g.t,g.nR+g.nD+7,v.c*31+v.f)*.5)]).sort((a,b)=>b[1]-a[1]);
  if(l[0][0].c>g.ri[s]){f.spesa=1;return null}const P=porte(g);if(!P.length){f.spesa=1;return null}
  const W=at?meta(g,s):PUNTI.filter(p=>g.own[p.i]===s),k=i=>Math.min(...W.map(p=>G.dist(p.i,i)-(at?1:2)*.35*p.v+(at?0:Math.min(8,...N.map(e=>G.dist(e.x,p.i)))*.8)))-TERRA[T[i]].d*.2;const i=P.map(i=>[i,k(i)]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])[0][0],u=compra(g,l[0][0].t,i);
  if(!u){f.spesa=1;return null}return{m:{k:'compra'},r:{u:u.id,i,n:u.n,t:u.t}}}
// due fronti: un reparto a turno va dove il nemico preme di più, se nessuno lo tiene impegnato
function trasloco(g,f){if(!CAMBIO||g.q!==CAMBIO||f.cambio)return null;f.cambio=1;const N=nemici(g,g.q),M=di(g,g.q),z=[0,1].map(k=>(N.filter(e=>FRONTE(e.x)===k).reduce((a,e)=>a+e.f*PRE[e.t],0)+8)/(M.concat(g.vi).filter(u=>FRONTE(u.x)===k).reduce((a,u)=>a+u.f*PRE[u.t],0)+8)),k=z[0]>z[1]?0:1;if(z[k]<z[1-k]*1.6)return null;
  const u=M.filter(u=>FRONTE(u.x)===1-k&&u.f>4&&!TIPI[u.t].l&&!CHIAVI.has(u.x)&&!N.some(e=>G.dist(e.x,u.x)<=3)&&cambio(g,u).length).sort((a,b)=>b.f*TIPI[b.t].m-a.f*TIPI[a.t].m||a.id-b.id)[0];if(!u)return null;
  const P=PUNTI.filter(p=>g.own[p.i]===g.q&&FRONTE(p.i)===k),q=p=>Math.min(9,...N.map(e=>G.dist(e.x,p.i)))-p.v*.5,c=P.sort((a,b)=>q(a)-q(b))[0],L=cambio(g,u),i=c?L.sort((a,b)=>G.dist(a,c.i)-G.dist(b,c.i)||a-b)[0]:L[0];return{m:{k:'cambia',u:u.id},r:cambia(g,u.id,i)}}
function passo(g,f,liv=1){const tr=liv?trasloco(g,f):null;if(tr)return tr;const ga=galleria(g,f,liv);if(ga)return ga;const sp=spesa(g,f);if(sp)return sp;const m=scegli(g,f,liv);if(!m)return null;if(m.k==='aerei')return{m,r:incursione(g,m.e)};if(m.k==='muovi'){const r=muovi(g,m.u,m.x);if(!r){f.add(m.u);return passo(g,f,liv)}return{m,r}}
  const r=attacca(g,m.u,m.e);if(!r){f.add(m.u);return passo(g,f,liv)}if(r.avanza&&vuole(g,m.u,r.j))r.av=avanza(g,m.u,r.j);return{m,r}}
const vuole=(g,id,j)=>{const u=g.u.find(x=>x.id===id);if(!u)return false;const p=PUNTI.find(p=>p.i===j);if(p)return true;if(u.s==='R')return u.f>3;return!PUNTI.some(p=>p.i===u.x)&&u.f>5&&T[j]!=='campo'};
return{vale,scegli,PIANO,PIANI,CE,BU,passo}}
