// Il computer nella battaglia tattica: usa solo ciò che il suo lato vede, con le stesse stime mostrate a chi gioca
import {G,T,TERRA,TIPI,PUNTI,altro,di,su,nemici,vede,raggio,rifornite,puo,conto,stima,torri,puoVolare,dadiAerei,muovi,attacca,avanza,incursione,fiume} from './regole.js';
const SD=.95,TD=.5;
const PRE={art:1.25,raz:1.2,car:1.25,ass:1.15,par:1.15,fan:1,fuc:1,esp:.8,vol:.65};
// quanto conviene un attacco: danni attesi, contro perdite attese; di più se il nemico può cadere o cedere un punto
export function vale(g,u,e,da,R,D,sp){const c=conto(g,u,e,da,R,D),q=stima(c),p=PUNTI.find(p=>p.i===e.x),cade=q.e>=e.f*.85?1:0,cede=q.e>=3&&q.e>q.a&&T[e.x]!=='forte'?1:0;
  return Math.min(q.e,e.f)*PRE[e.t]*(1+(10-e.f)*.03)-Math.min(q.a,u.f)*PRE[u.t]*sp-(q.a>=u.f*.9?3:0)+cade*2.2+cede*1.2+(p?(cade+cede)*2.5*p.v+.35*p.v:0)}
const meta=(g,s)=>PUNTI.filter(p=>g.own[p.i]!==s);
// una mossa alla volta: ritorna {k:'muovi'|'attacca'|'aerei', ...} oppure null quando ha finito
export function scegli(g,fatti=new Set()){const s=g.q,at=s==='R',sp=at?.72:SD,V=vede(g,s),N=nemici(g,s,V),R=rifornite(g,s),D=rifornite(g,altro(s)),NX=new Set(N.map(e=>e.x));
  if(at&&puoVolare(g)&&N.length){const l=N.map(e=>[e,Math.min(dadiAerei(g,e)/3,e.f)*PRE[e.t]+(PUNTI.some(p=>p.i===e.x)?.8:0)+(N.length&&di(g,'R').some(u=>G.dist(u.x,e.x)<=2)?.6:0)]).sort((a,b)=>b[1]-a[1])[0];if(l[1]>1.2)return{k:'aerei',e:l[0].id}}
  const ordine=u=>(TIPI[u.t].l?0:u.t==='esp'?1:u.t==='car'?3:2),M=di(g,s).filter(u=>!fatti.has(u.id)&&!(u.mo&&u.at)).sort((a,b)=>ordine(a)-ordine(b)||b.f-a.f);
  for(const u of M){const raggi=raggio(g,u,NX),pos=Object.keys(raggi).map(Number);let best=null;
    for(const x of pos){let p=posto(g,s,u,x,N,at);if(u.mo&&x!==u.x)continue;let a=null;if(!u.at)for(const e of N)if(puo(g,u,e,x)){const w=vale(g,u,e,x,R,D,sp);if(!a||w>a[1])a=[e,w]}
      const tot=p+(a&&a[1]>(at?.15:TD)?a[1]*1.5:0);if(!best||tot>best.v+1e-9)best={v:tot,x,e:a&&a[1]>(at?.15:TD)?a[0]:null}}
    if(best&&best.x!==u.x&&!u.mo)return{k:'muovi',u:u.id,x:best.x};if(best?.e)return{k:'attacca',u:u.id,e:best.e.id};fatti.add(u.id)}
  return null}
function posto(g,s,u,x,N,at){const d=TERRA[T[x]].d,vic=N.filter(e=>!TIPI[e.t].l&&G.dist(e.x,x)===1).length,L=TIPI[u.t].l;let v=d*.22+(x===u.x?u.tr*.35:0);
  if(L){const m=Math.min(9,...N.map(e=>G.dist(e.x,x)));v-=vic*2.5;v-=Math.abs(m-TIPI[u.t].g)*.25}else v-=vic*(u.f<5?1.2:.25);
  const p=PUNTI.find(p=>p.i===x);
  if(at){const M=meta(g,s);if(p&&g.own[x]!==s)v+=4+p.v*2;else if(p&&N.some(e=>G.dist(e.x,x)<=2))v+=1.2*p.v;const k=M.length?Math.min(...M.map(q=>G.dist(q.i,x)*1.05-q.v*.7-(q.i===PUNTI[0].i&&g.t>5?1.2:0)+affollato(g,s,u,q.i))):0;v-=k*(L?.75:1.05);if(u.f<=3)v-=vic*2}
  else{for(const q of PUNTI){const m=g.own[q.i]===s,k=G.dist(q.i,x),mi=Math.min(8,...N.map(e=>G.dist(e.x,q.i)));if(k===0&&!L)v+=m?q.v*1.3+(mi<=3?2.6:1.2):q.v*3;else if(k<=3)v+=(m?(mi<=3?.45:.2):.7)*q.v*(3-k)/2}
    const m=Math.min(9,...N.map(e=>G.dist(e.x,x)));if(!L&&m>3)v-=(m-3)*.12}
  return v}
// non tutti sullo stesso bersaglio
const affollato=(g,s,u,i)=>Math.max(0,di(g,s).filter(a=>a!==u&&G.dist(a.x,i)<=2).length-4)*.7;
export function passo(g,f){const m=scegli(g,f);if(!m)return null;if(m.k==='aerei')return{m,r:incursione(g,m.e)};if(m.k==='muovi'){const r=muovi(g,m.u,m.x);if(!r){f.add(m.u);return passo(g,f)}return{m,r}}
  const r=attacca(g,m.u,m.e);if(!r){f.add(m.u);return passo(g,f)}if(r.avanza&&vuole(g,m.u,r.j))r.av=avanza(g,m.u,r.j);return{m,r}}
const vuole=(g,id,j)=>{const u=g.u.find(x=>x.id===id);if(!u)return false;const p=PUNTI.find(p=>p.i===j);if(p)return true;if(u.s==='R')return u.f>3;return!PUNTI.some(p=>p.i===u.x)&&u.f>5&&T[j]!=='campo'};
