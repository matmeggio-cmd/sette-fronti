// Il computer nella battaglia fra corazzate. Conosce solo ciò che vede, gli ultimi avvistamenti, le mine e la strada di casa dei tedeschi.
// Recluta: giudica male e non pensa al ritorno finché non è tardi. Veterano: linea di fila, caccia e rientro. Stratega: pesa anche il fuoco che riceverà e concentra i colpi
export function squadra(E){const {G,T,TIPI,PUNTI,TURNI,altro,di,su,nemici,raggio,puo,conto,stima,esplora,arriva,muovi,attacca,listino,porte,compra,grande,val,mina,casa,notte,assi,SERVE,VISTA}=E;
const PRE={cor:1.25,inb:1.1,vec:.6,inc:.75,cac:.7,som:.7},SERIE={cor:3,inb:3,vec:3,inc:2,cac:1.5,som:1.2};
const caos=(a,b,c)=>{let t=Math.imul(a^b*7919^c*104729,0x5bd1e995);t^=t>>>13;t=Math.imul(t,0x5bd1e995);return((t^t>>>15)>>>0)/4294967296-.5};
// passi fino alle acque tedesche, girando attorno alle mine se conviene
const casaD=new Map(),verso=g=>{const k=g.mi.join();let D=casaD.get(k);if(D)return D;D=Array(G.n).fill(99);const Q=[];for(let i=0;i<G.n;i++)if(casa(i)){D[i]=0;Q.push(i)}while(Q.length){let j=0;for(let m=1;m<Q.length;m++)if(D[Q[m]]<D[Q[j]])j=m;const a=Q.splice(j,1)[0];for(const b of G.V[a])if(b>=0&&T[b]!=='terra'&&T[b]!=='secca'){const w=D[a]+1+(mina(g,a)?2.2:0);if(w<D[b]){D[b]=w;Q.push(b)}}}if(casaD.size>60)casaD.clear();casaD.set(k,D);return D};
const PIANO=E.PILOTA||{R:[{rum:1.8,at:.8,sp:.5,so:.3,ca:.3,fi:0,fu:0},{rum:.25,at:1.2,sp:1.12,so:.3,ca:.8,fi:.5,fu:.25},{rum:0,at:1.2,sp:.22,so:.3,ca:.8,fi:.5,fu:.15,co:.3,cd:3}],
 D:[{rum:1.8,at:.8,sp:.5,so:.3,in:.2,fi:0,fu:0},{rum:.25,at:1.3,sp:.6,so:.3,in:.6,fi:.5,fu:.24,ri:4},{rum:0,at:1.5,sp:.6,so:.3,in:.28,fi:.8,fu:.09,ri:4,co:.3,cd:2.4,id:2.4,ta:.55}]};
// danni attesi contro perdite attese. Le grandi navi decidono la battaglia: affondarle vale di più
function vale(g,u,e,da,K,P_,sp=.8){const c=conto(g,u,e,da),q=stima(c),d=Math.min(q.e,e.f),cade=q.e>=e.f*.85?1:0,p=PRE[e.t]+(val(e)?.35:0);return d*p*(1+(10-e.f)*.06)*(P_?.co?1+P_.co*Math.min(1,(K.get(e.id)||0)/e.f):1)+cade*p*(P_?.cd??2.4)-Math.min(q.a,u.f)*(PRE[u.t]+(val(u)?.25:0))*sp}
const tracce=(g,s,N)=>[...N.map(e=>({x:e.x,g:grande(e),e})),...g.av[s].filter(a=>!N.some(e=>e.id===a[1])).map(a=>({x:a[0],g:a[3]===1}))];
// il fuoco che può arrivare in x al prossimo turno, dai nemici che si vedono
function pericolo(g,u,x,N){let w=0;const nt=notte({me:g.md});for(const e of N){const q=TIPI[e.t],d=G.dist(e.x,x),r=Math.min(q.g,q.s?1:nt?1:VISTA[g.md])+q.m/2;if(d<=r)w+=e.f*q.a[grande(u)?0:u.t==='som'?2:1]/6*(d>r-1?.6:1)*(q.s&&nt?1.4:1)}return w}
// quante caselle può ancora fare prima della fine
const resta=(g,u)=>(TURNI-g.t)*TIPI[u.t].m/2;
function posto(g,s,u,x,N,F,P_,D){let v=0;const R=s==='R',big=grande(u),vic=N.filter(e=>G.dist(e.x,x)<=1).length,L=F.filter(f=>f.g),am=di(g,s);if(mina(g,x))v-=R&&val(u)&&u.f>4&&D[u.x]>1?1.2+(u.f<7?1:0):6;
  if(big){const f=am.filter(a=>a!==u&&grande(a));if(assi(g,u,x).length)v+=P_.fi*1.6;else if(f.some(a=>G.dist(a.x,x)===1))v+=P_.fi*.6;v+=am.filter(a=>a.t==='cac'&&G.dist(a.x,x)===1).length*(notte({me:g.md})?.1:.25);if(notte({me:g.md}))v-=N.filter(e=>TIPI[e.t].s&&G.dist(e.x,x)<=3).length*.5}
  if(P_.fu)v-=Math.min(u.f*1.3,pericolo(g,u,x,N))*P_.fu*(PRE[u.t]+(u.f<5?.5:0));
  if(R&&val(u)){const d=D[x],mar=resta(g,u)-d,fer=u.f<=4?2:u.f<=6?1.3:1;v-=d*P_.ca*fer*(mar<2?2.6:mar<5?1.3:.75+g.t*.05);if(d===0)v+=5+val(u)*2;return v}
  if(R){const B_=am.filter(a=>val(a));if(u.t==='som'||!B_.length){const W=L.length?L:[{x:PUNTI[0].i}];v-=Math.min(...W.map(f=>G.dist(f.x,x)))*.5}else v-=Math.max(0,Math.min(...B_.map(b=>G.dist(b.x,x)))-1)*.45;if(u.t==='vec'){const W=L.length?L:[];if(W.length)v-=Math.max(0,Math.min(...W.map(f=>G.dist(f.x,x)))-3)*.4}if(casa(x))v-=1.5}
  else{// i britannici si mettono fra i tedeschi e le loro acque
   const W=L.length?L:[{x:P_.att??(g.t<4?G.C*6+8:G.C*9+11),v:1}];let m=99;for(const f of W){const dx=G.dist(f.x,x),eta=D[f.x],mio=D[x],ideale=f.v?1:notte({me:g.md})?1:big?P_.id??2.4:u.t==='inc'?2:1;const c=Math.abs(dx-ideale)*(dx<ideale?.5:1)+Math.max(0,mio-eta+1)*(P_.ta??.55);m=Math.min(m,c)}const deb=val(u)&&u.f<=(P_.ri??0);v-=m*(P_.in)*(deb?.1:1);if(deb)v-=pericolo(g,u,x,N)*.6+vic}
  for(const p of PUNTI)if(p.i===x&&g.own[x]!==s)v+=big?.5:1.5;return v}
function occhi(g,s,N,liv){const V=E.vede(g,s),R=s==='R',A=g.av[s].filter(a=>!V.has(a[0])),C=di(g,s).filter(grande);if(!C.length)return;const cx=C.reduce((a,u)=>a+G.X[u.x],0)/C.length,cy=C.reduce((a,u)=>a+G.Y[u.x],0)/C.length;let b=null;for(let i=0;i<G.n;i++){if(!arriva(g,i,s)||casa(i)&&!R)continue;const Z=G.entro(i,2).filter(j=>!V.has(j)&&T[j]!=='terra'&&T[j]!=='casa');if(!Z.length)continue;let w=Z.length*.16;
    for(const a of A)w+=Math.max(0,4-G.dist(a[0],i))*(liv===2?1.6:1.2);w-=Math.hypot(G.X[i]-cx,G.Y[i]+(R?-120:-60)-cy)/G.W*(A.length?1.5:3);w+=caos(g.t*13+g.ae,i,R?3:5)*(liv?1:8);if(!b||w>b[1])b=[i,w]}return b?.[0]}
function spesa(g,f,liv){const s=g.q,R=s==='R';if(f.spesa)return null;let b=null;const D=verso(g),N=nemici(g,s),F=tracce(g,s,N).filter(t=>t.g);for(const v of listino(s)){if(v.c>g.ri[s])continue;const P=porte(g,s,v.t);if(!P.length)continue;const n=di(g,s).filter(u=>u.t===v.t).length;let w,i;
      if(v.t==='min'){if(!F.length||g.t<3)continue;const q=P.map(i=>[i,F.reduce((a,t)=>a+(D[i]<D[t.x]&&D[i]+G.dist(i,t.x)<=D[t.x]+.5?1.5:0),0)-D[i]*.12+(D[i]===1?-9:0)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0])[0];if(q[1]<.5)continue;w=1.2+q[1]*.5;i=q[0]}
      else{w={cac:2.3,inc:1.7,som:1.9,vec:2.2,inb:3.1}[v.t]/(1+n*.3);const W=F.length?F:[{x:R?G.C*6+9:G.C*9+10}];i=P.map(i=>[i,Math.min(...W.map(t=>G.dist(i,t.x)))]).sort((a,b)=>a[1]-b[1]||a[0]-b[0])[0];if(i[1]>(TURNI-g.t)*TIPI[v.t].m/2)continue;i=i[0]}
      w*=1+caos(g.t,g.nR+g.nD+3,v.c)*(liv?.3:1);if(!b||w>b.w)b={w,t:v.t,i}}
  if(!b){f.spesa=1;return null}const u=compra(g,b.t,b.i);if(!u){f.spesa=1;return null}return{m:{k:'compra'},r:{u:u.id,i:b.i,n:u.n,t:b.t}}}
function scegli(g,f,liv){const s=g.q,R=s==='R',P_=f.piano||(f.piano=PIANO[s][liv]),N=nemici(g,s),F=tracce(g,s,N),NX=new Set(N.map(e=>e.x)),D=verso(g),{sp,so,at:pa,rum}=P_;let best=null;
  if(g.ae>0){const i=occhi(g,s,N,liv);if(i!==undefined)return{k:'esplora',i}}
  // quanti colpi possono arrivare in tutto su ogni nemico in questo turno: serve a concentrare il fuoco
  const K=new Map();if(P_.co)for(const e of N){let w=0;for(const u of di(g,s))if(!u.at&&G.dist(u.x,e.x)<=TIPI[u.t].g+(u.mo?0:TIPI[u.t].m/2))w+=stima(conto(g,u,e)).e;K.set(e.id,w)}
  const ultima=R&&E.inmare(g)===1;
  for(const u of di(g,s)){if(f.has(u.id)||u.mo&&u.at)continue;const r=raggio(g,u,NX);let b=null,qui=0;for(const k in r){const x=+k;if(u.mo&&x!==u.x)continue;const por=R&&val(u)&&casa(x);
      // l'ultima grande nave non rientra se i punti non bastano ancora
      if(por&&ultima&&E.punti(g)+val(u)<SERVE&&g.t<TURNI)continue;
      let p=posto(g,s,u,x,N,F,P_,D)+rum*caos(g.t*31+u.id,x,7)*3.5;if(x===u.x)qui=p;let a=null;
      if(!u.at&&!por)for(const e of N)if(puo(g,u,e,x)){let w=vale(g,u,e,x,K,P_,sp)+rum*(caos(g.t,u.id,e.id)*4-.8);if(!a||w>a[1])a=[e,w]}
      const at=a&&a[1]>so?a:null,t=p+(at?at[1]*pa:0);if(!b||t>b.t+1e-9)b={t,x,e:at?.[0],w:at?.[1]||0,p}}
    if(!b)continue;
    // chi può sparare subito spara prima di allontanarsi, se da lì il colpo non è peggiore
    if(b.x!==u.x&&!u.at&&liv){let a=null;for(const e of N)if(puo(g,u,e)){const w=vale(g,u,e,u.x,K,P_,sp);if(!a||w>a[1])a=[e,w]}if(a&&a[1]>so&&a[1]>=b.w-.15){b.x=u.x;b.e=a[0];b.w=a[1]}}
    b.u=u;b.o=b.e?SERIE[u.t]*10+b.w:(b.t-qui>.05?1:-1)+(R&&val(u)?1-D[u.x]*.01:0);if(!best||b.o>best.o)best=b}
  if(!best)return null;if(best.x!==best.u.x&&!best.u.mo)return{k:'muovi',u:best.u.id,x:best.x};if(best.e)return{k:'attacca',u:best.u.id,e:best.e.id};f.add(best.u.id);return scegli(g,f,liv)}
function passo(g,f,liv=1){const sp=spesa(g,f,liv);if(sp)return sp;const m=scegli(g,f,liv);if(!m)return null;if(m.k==='esplora')return{m,r:esplora(g,m.i)};if(m.k==='muovi'){const r=muovi(g,m.u,m.x);if(!r){f.add(m.u);return passo(g,f,liv)}return{m,r}}
  const r=attacca(g,m.u,m.e);if(!r){f.add(m.u);return passo(g,f,liv)}return{m,r}}
return{vale,scegli,passo,PIANO}}
