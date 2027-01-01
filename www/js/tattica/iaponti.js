// Il computer ad Arnhem: una strada sola, ponti da prendere, da rompere e da rifare, reparti che scendono dal cielo.
// Vede solo ciò che vede il suo lato e usa le stesse stime mostrate a chi gioca. Recluta giudica male, Veterano è il livello su cui è fatto l'equilibrio, Stratega pesa meglio ogni scelta
export function geniere(E,B){const {G,T,TERRA,TIPI,PUNTI,PONTI,altro,di,su,nemici,vede,raggio,rifornite,rete,puo,conto,stima,puoVolare,dadiAerei,muovi,attacca,avanza,incursione,chiudi,listino,porte,compra,rischio,minabili,soglia,brilla,gettabili,getta,CIELI,lato,STRADE,ACQUA}=E,{VIA,MEZZI}=B;
const PRE={art:1.25,car:1.25,par:1.15,ali:1.15,fan:1,esp:.8,gen:.9,fla:1.1},IV=new Map(VIA.map((i,k)=>[i,k])),ARN=PUNTI[0].i,KP=new Set(PONTI.filter(p=>p.r||IV.has(p.a)).flatMap(p=>[p.a,p.b]));
// pesi (c: errore di giudizio della Recluta; k: voglia di sgombrare la strada davanti alla colonna): sp perdite proprie, p attacchi, t soglia d'attacco, r riposo sotto forza f, m voglia di arrivare alla meta, b valore dei ponti
const PESI={R:[{sp:.72,p:1.5,t:.15,f:0,r:0,m:1,b:1,v:1,h:1,n:4,l:1,c:8},{sp:.9,p:1.5,t:.2,f:3,r:3,m:1,b:1.1,v:.8,h:1,n:4,l:1},{sp:.45,p:1.5,t:.15,f:3,r:3,m:1,b:1,v:.9,h:1,n:4,l:1,k:4}],D:[{sp:1.3,p:1.1,t:1.1,f:0,r:0,m:.5,b:.4,v:1,h:.6,n:2,l:1,c:10},{sp:.95,p:1.5,t:.5,f:3,r:3,m:1,b:1,v:1,h:1,n:4,l:1},{sp:1.9,p:.93,t:.18,f:4,r:.8,m:.69,b:1.68,v:.37,h:1,n:4.63,l:1}]};
const caos=(a,b,c)=>{let t=Math.imul(a^b*7919^c*104729,0x5bd1e995);t^=t>>>13;t=Math.imul(t,0x5bd1e995);return((t^t>>>15)>>>0)/4294967296-.5};
// distanza vera da una casella alle mete, in passi da una casella: la strada costa metà, i mezzi non entrano nei polder e aspettano davanti ai ponti rotti
const CO=new Map();
function strada(g,L,mz){const k=(mz?'m':'p')+L.join()+'|'+g.rp.join();let D=CO.get(k);if(D)return D;if(CO.size>400)CO.clear();D=new Float64Array(G.n).fill(99);const Q=[];for(const i of L){D[i]=0;Q.push(i)}
  while(Q.length){let m=0;for(let j=1;j<Q.length;j++)if(D[Q[j]]<D[Q[m]])m=j;const b=Q.splice(m,1)[0];for(const a of G.V[b]){if(a<0)continue;const l=lato(a,b),in_=STRADE.has(l),ro=g.rp.includes(l),bag=ACQUA.has(l);let c=in_&&!ro?.5:bag?(mz?in_?4:12:2.5):TERRA[T[b]].pa&&mz?9:mz&&TERRA[T[b]].l?1.5:1;if(D[b]+c<D[a]-1e-9){D[a]=D[b]+c;Q.push(a)}}}
  CO.set(k,D);return D}
// com'è messa la strada: fb prima casella non collegata, av la testa della colonna
function quadro(g){const F=rete(g,'R');let fb=VIA.findIndex(i=>!F.has(i));if(fb<0)fb=VIA.length-1;const ter=di(g,'R').filter(u=>!CIELI.has(u.t));let av=fb;for(let k=VIA.length-1;k>fb;k--)if(g.own[VIA[k]]==='R'&&ter.some(u=>G.dist(u.x,VIA[k])<=1)){av=Math.min(VIA.length-1,k+1);break}
  const rotti=PONTI.filter(p=>g.rp.includes(p.k)&&(IV.has(p.a)&&IV.has(p.b)||p.r&&g.own[p.a]==='R'));return{F,fb,av,rotti}}
// capo da cui lavorano i genieri: quello dalla parte della strada già presa
const riva=(q,p)=>q.F.has(p.a)?p.a:p.b;
const attesi=(s,g,q)=>s==='R'?[...new Set([VIA[q.fb],VIA[q.av]])]:0;
function posto(g,s,u,x,N,Q,P){const te=TERRA[T[x]],L=TIPI[u.t].l,vic=N.filter(e=>!TIPI[e.t].l&&G.dist(e.x,x)===1).length,mz=MEZZI.has(u.t),sk=u.sc>0||CIELI.has(u.t);let v=te.d*.22+(x===u.x?u.tr*.35:0);
  if(L){const m=Math.min(9,...N.map(e=>G.dist(e.x,x)));v-=vic*2.5+Math.abs(m-TIPI[u.t].g)*.25}else v-=vic*(u.f<5?1.2:.25)*P.v;
  const p=PUNTI.find(p=>p.i===x),k=IV.get(x),q=Q;
  if(s==='R'){
    if(u.t==='gen'){const r=q.rotti.filter(p=>q.F.has(p.a)||q.F.has(p.b)),L=r.length?r.map(p=>riva(q,p)):[VIA[Math.max(0,q.fb-2)]];return v-strada(g,L,1)[x]*1.4-vic*3}
    for(const p of q.rotti)if(x===riva(q,p))v+=1.5;else if(G.dist(x,riva(q,p))===1&&q.F.has(x)&&k!==undefined&&di(g,'R').some(e=>e.t==='gen'&&G.dist(e.x,x)<=4))v-=6;
    if(p&&g.own[x]!=='R')v+=3+p.v*1.5;else if(p&&N.some(e=>G.dist(e.x,x)<=2))v+=1.2*p.v;
    if(k!==undefined&&g.own[x]!=='R')v+=1.5;
    if(KP.has(x)&&!L)v+=(N.some(e=>G.dist(e.x,x)<=3)?2.5:1)*P.b*(x===ARN?2:1);
    let d;if(sk&&!q.F.has(u.x)){const K=PONTI.filter(p=>(p.r||IV.has(p.a))&&[p.a,p.b].some(i=>g.own[i]!=='R')).flatMap(p=>[p.a,p.b]).filter(i=>g.own[i]!=='R');d=K.length?Math.min(...K.map(i=>strada(g,[i],0)[x]-(i===ARN?1.5:0))):strada(g,[VIA[q.fb]],0)[x]*.5}
    else{d=Math.min(...attesi(s,g,q).map(i=>strada(g,[i],mz)[x]));if(!L&&q.fb>4&&!mz&&d>3&&N.some(e=>G.dist(e.x,x)<=3)&&k!==undefined)v+=2}
    v-=d*(L?.75*P.l:1.05*P.m);if(u.f<=3)v-=vic*2}
  else{const R=N.filter(e=>!TIPI[e.t].l);
    for(const q0 of PUNTI){const m=g.own[q0.i]==='D',kk=G.dist(q0.i,x),mi=Math.min(8,...N.map(e=>G.dist(e.x,q0.i)));if(kk===0&&!L)v+=(m?q0.v*1.3+(mi<=3?2.6:1.2):q0.v*3)*P.h;else if(kk<=3)v+=(m?(mi<=3?.45:.2):.7)*q0.v*(3-kk)/2}
    if(!L&&k!==undefined){if(g.own[x]==='R')v+=3*P.b;else if(k>=q.fb)v+=(1+(k-q.fb<5?1.2:0)+(KP.has(x)?1.2:0))*P.b}
    if(x===ARN&&!L)v+=P.n;
    const M=VIA.filter((i,j)=>j>=q.fb||g.own[i]==='R');const t=R.filter(e=>!q.F.has(e.x)).map(e=>e.x),Z=[...new Set([...t,VIA[q.fb]])].sort((a,b)=>a-b);v-=Math.min(9,strada(g,Z,mz)[x])*.45*P.m;if(!M.length)v+=0}
  return v}
function vale(g,u,e,da,R,D,sp){const c=conto(g,u,e,da,R,D),q=stima(c),p=PUNTI.find(p=>p.i===e.x),cade=q.e>=e.f*.85?1:0,cede=q.e>=3&&q.e>q.a?1:0;
  return Math.min(q.e,e.f)*PRE[e.t]*(1+(10-e.f)*.03)-Math.min(q.a,u.f)*PRE[u.t]*sp-(q.a>=u.f*.9?3:0)+cade*2.2+cede*1.2+(p?(cade+cede)*2.5*p.v+.35*p.v:0)+(KP.has(e.x)||IV.has(e.x)?(cade+cede)*1.5+.4:0)+(e.ba?2.5:0)-(KP.has(da)&&da===u.x&&!TIPI[u.t].l?u.tr*.5:0)}
const riposo=(P,u,x,N,F)=>u.f<=P.f&&x===u.x&&!u.mo&&F.has(x)&&!N.some(e=>!TIPI[e.t].l&&G.dist(e.x,x)===1)?P.r*(1-u.f/10):0;
function scegli(g,f,liv=1){const s=g.q,P=PESI[s][liv],V=vede(g,s),N=nemici(g,s,V),R=rifornite(g,s),D=rifornite(g,altro(s)),NX=new Set(N.map(e=>e.x)),Q=quadro(g),TR=new Set(s==='R'?[VIA[Q.fb],VIA[Q.fb+1]]:[]);
  // il ponte prima di tutto: si rompe se il nemico è vicino, si rifà appena si può
  for(const u of di(g,s)){if(f.has('p'+u.id))continue;const b=s==='D'?minabili(g,u)[0]:0;if(b){const m=Math.min(...N.map(e=>Math.min(G.dist(e.x,b.a),G.dist(e.x,b.b))),9),vic=IV.has(b.a)?Math.abs(Math.min(IV.get(b.a),IV.get(b.b))-Q.fb):9;
      if((m<=3||vic<=5)&&(liv||caos(g.t,u.id,3)>0)&&(soglia(g,u,b)<6||!N.some(e=>puo(g,u,e)&&vale(g,u,e,u.x,R,D,P.sp)>.8)))return{k:'brilla',u:u.id,p:b.k};f.add('p'+u.id)}
    const c=s==='R'&&gettabili(g,u).find(p=>Q.rotti.includes(p));if(c&&Q.F.has(u.x))return{k:'getta',u:u.id,p:c.k}}
  if(puoVolare(g)&&N.length&&(liv||g.t%2)){const l=N.map(e=>[e,Math.min(dadiAerei(g,e)/3,e.f)*PRE[e.t]+(PUNTI.some(p=>p.i===e.x)?.8:0)+(KP.has(e.x)?.8:0)+(di(g,s).some(u=>G.dist(u.x,e.x)<=2)?.6:0)]).sort((a,b)=>b[1]-a[1])[0];if(l[1]>1.2)return{k:'aerei',e:l[0].id}}
  const ordine=u=>TIPI[u.t].l?0:u.t==='esp'?1:u.t==='gen'?5:u.t==='car'?2:3,prof=u=>s==='R'?strada(g,[VIA[Q.fb]],MEZZI.has(u.t))[u.x]*.01:0,M=di(g,s).filter(u=>!f.has(u.id)&&!(u.mo&&u.at)).sort((a,b)=>ordine(a)+prof(a)-ordine(b)-prof(b)||b.f-a.f||a.id-b.id);
  for(const u of M){let best=null;const r=raggio(g,u,NX);for(const k in r){const x=+k;if(u.mo&&x!==u.x)continue;const p=posto(g,s,u,x,N,Q,P)+riposo(P,u,x,N,Q.F)+(liv?0:caos(g.t*31+u.id,x,7)*P.c);let a=null;if(!u.at&&u.t!=='gen')for(const e of N)if(puo(g,u,e,x)){const w=vale(g,u,e,x,R,D,P.sp)+(P.k&&TR.has(e.x)?P.k:0)+(liv?0:caos(g.t,u.id,e.id)*P.c/2-.9);if(!a||w>a[1])a=[e,w]}
      const ok=a&&a[1]>P.t,t=p+(ok?a[1]*P.p:0);if(!best||t>best.t+1e-9)best={t,x,e:ok?a[0]:null}}
    if(best&&best.x!==u.x&&!u.mo)return{k:'muovi',u:u.id,x:best.x};if(best?.e)return{k:'attacca',u:u.id,e:best.e.id};f.add(u.id)}
  return null}
// ---------- riserve ----------
// quanto conta ogni ponte per i lanci, e quanto i vari acquisti: lo Stratega ha i suoi pesi
const V_={a:5,ni:4.5,g:3.2,ve:2,s:2.2,o:2.5,so:1.1,co:.6,pv:1.7,pl:.45,car:3.4,fan:3,art:2.2,gen:3},ACQ=[V_,V_,{...V_,pv:2.2,pl:.3}],NP={'Ponte di Arnhem':'a','Ponte di Nimega':'ni','Ponte di Grave':'g','Ponte di Veghel':'ve','Ponte di Son':'s','Ponte di Oosterbeek':'o'};
// chi scende accanto a un nemico può attaccarlo subito: quanto vale il colpo di mano
const colpo=(g,t,i,N,r)=>{const u={id:-1,s:'R',t,x:i,f:Math.max(2,Math.round(8-r.d*.5)),tr:0,at:0},R=new Set([i]),D=rifornite(g,'D');return Math.max(0,...N.filter(e=>G.dist(e.x,i)===1).map(e=>vale(g,u,e,i,R,D,.72)))*(r.v?.6:1)};
function zona(g,t,N,Q,S=V_){let b=null;const U=di(g,'R'),lon=p=>{const k=IV.has(p.a)?Math.min(IV.get(p.a),IV.get(p.b)):VIA.length-1,r=k-Q.av;return g.t===1?1:r<-2?.1:r<=6?S.pv:S.pl};for(const i of porte(g,'R',t)){const r=rischio(g,t,i,N);let v=-r.d*.45-r.v*.06-N.filter(e=>G.dist(e.x,i)===1).length*.35+colpo(g,t,i,N,r)*S.co+(g.t>1?Math.min(3,U.filter(u=>G.dist(u.x,i)===1).length)*.3:0);
    for(const p of PONTI){if(!NP[p.n])continue;const w=S[NP[p.n]]*lon(p);const pr=[p.a,p.b].every(j=>g.own[j]==='R'),n=U.filter(u=>CIELI.has(u.t)&&Math.min(G.dist(u.x,p.a),G.dist(u.x,p.b))<=3).length,d=Math.min(G.dist(i,p.a),G.dist(i,p.b));if(d<=3)v+=w*(pr?.35:1)/(1+d*.45)/(1+n*.55)+(d===0&&p.m&&!pr&&!g.br.includes(p.k)&&!g.rp.includes(p.k)?1.6*(1-r.v/6):0)}
    if(!b||v>b[1]+1e-9)b=[i,v]}return b}
function spesa(g,f,liv){const s=g.q,S=ACQ[liv];if(f.spesa)return null;const M=di(g,s),n=t=>M.filter(u=>u.t===t).length,N=nemici(g,s),L=listino(s),fatto=(t,i)=>{const u=compra(g,t,i);if(!u){f.spesa=1;return null}return{m:{k:'compra'},r:{u:u.id,i:u.x,n:u.n,t:u.t,la:u.la}}},Q=quadro(g),costo=t=>L.find(x=>x.t===t).c;
  if(s==='R'){
    if(g.vo>0&&g.ri.R>=5){const t=g.ri.R>=6&&caos(g.t,g.vo,5)>.25?'ali':'par',z=zona(g,t,N,Q,S)||zona(g,'par',N,Q,S);if(z&&z[1]>(g.t===1?.4:S.so))return fatto(porte(g,'R',t).includes(z[0])?t:'par',z[0])}
    const P=porte(g);if(!P.length){f.spesa=1;return null}let t=Math.min(S.gen,Q.rotti.filter(p=>!p.r).length+1)>n('gen')?'gen':['car','fan','art'].map(t=>[t,S[t]*(1+caos(g.t,g.nR+7,costo(t))*.5)/(1+n(t)*.25)]).sort((a,b)=>b[1]-a[1])[0][0];if(costo(t)>g.ri.R){f.spesa=1;return null}
    return fatto(t,P.sort((a,b)=>strada(g,[VIA[0]],1)[a]-strada(g,[VIA[0]],1)[b]||a-b)[0])}
  const l=L.map(v=>[v,({fan:3,par:2.7,car:3.6,fla:1.8,art:2.2})[v.t]*v.f/v.c/(1+n(v.t)*.2)*(1+caos(g.t,g.nD+7,v.c*31+v.f)*.5)]).sort((a,b)=>b[1]-a[1])[0][0];if(l.c>g.ri.D){f.spesa=1;return null}const P=porte(g);if(!P.length){f.spesa=1;return null}
  const mz=MEZZI.has(l.t),nord=VIA.slice(Math.min(Q.fb+3,VIA.length-1)),Z=[...new Set([VIA[Math.min(Q.fb+2,VIA.length-1)],...N.filter(e=>!Q.F.has(e.x)).map(e=>e.x)])].sort((a,b)=>a-b),D=strada(g,Z,mz),A=strada(g,[ARN],mz),no=liv&&g.nD%2;
  return fatto(l.t,P.sort((a,b)=>(no?A[a]-A[b]:D[a]-D[b])||a-b)[0])}
const vuole=(g,id,j)=>{const u=g.u.find(x=>x.id===id);if(!u)return false;if(PUNTI.some(p=>p.i===j)||KP.has(j)||IV.has(j))return u.f>1;if(KP.has(u.x)||PUNTI.some(p=>p.i===u.x))return false;return u.s==='R'?u.f>3:u.f>5};
function passo(g,f,liv=1){const sp=spesa(g,f,liv);if(sp)return sp;for(let k=0;k<200;k++){const m=scegli(g,f,liv);if(!m)return null;if(m.k==='brilla')return{m,r:brilla(g,m.u,m.p)};if(m.k==='getta')return{m,r:getta(g,m.u,m.p)};if(m.k==='aerei')return{m,r:incursione(g,m.e)};
    if(m.k==='muovi'){const r=muovi(g,m.u,m.x);if(!r){f.add(m.u);continue}return{m,r}}const r=attacca(g,m.u,m.e);if(!r){f.add(m.u);continue}if(r.avanza&&vuole(g,m.u,r.j))r.av=avanza(g,m.u,r.j);return{m,r}}return null}
return{ACQ,vale:(g,u,e,da,R,D,sp)=>vale(g,u,e,da,R,D,sp),scegli,passo,quadro,PESI,strada,zona}}
