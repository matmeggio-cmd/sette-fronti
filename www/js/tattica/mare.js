// Battaglia tattica in mare: portaerei, ricognitori, flotte nascoste. Stessa forma del motore di terra (regole.js), così la pagina è una sola.
// a: contro navi e contro sommergibili; g gittata in caselle, v vista, m due passi per casella; l colpisce con gli aerei, c sott’acqua
import {motore} from './regole.js';
export const TIPI={
 por:{n:'Portaerei',m:4,a:[2,1],g:5,v:2,l:1},cor:{n:'Corazzata',m:4,a:[3,1],g:2,v:2},inc:{n:'Incrociatori',m:6,a:[2,1],g:2,v:2},cac:{n:'Cacciatorpediniere',m:6,a:[2,3],g:1,v:2},
 som:{n:'Sommergibile',m:4,a:[3,1],g:1,v:1,c:1},tra:{n:'Truppe da sbarco',m:4,a:[2,1],g:1,v:1},aer:{n:'Base aerea',m:0,a:[2,2],g:5,v:3,l:1},sqd:{n:'Squadriglia',m:0,a:[2,1],g:5,v:0,l:1}};
export const LONTANO=5,OCCHIO=2; // un ricognitore arriva a 5 caselle da chi lo lancia e scopre il mare entro 2
export function marina(B){const M=motore(B),{G,T,TERRA,PUNTI,TURNI,altro,caso,su,di}=M,{RISERVE}=B,ISOLA=PUNTI[0].i,TUTTE=new Set(Array.from({length:G.n},(_,i)=>i)),raid=s=>B.VOLI[s];
const d6=g=>1+Math.floor(caso(g)*6),aria=u=>!!TIPI[u.t].l,lancia=u=>u.t==='por'||u.t==='aer'||u.t==='inc'||u.t==='cor';
function nuova(seme=1){const g=M.nuova(seme);g.own=T.map(()=>'M');for(const p of PUNTI)g.own[p.i]='D';g.oc={R:[],D:[]};g.av={R:[],D:[]};g.ae=raid('R');return g}
// ---------- vista: poche caselle attorno alle navi, più il mare guardato dai ricognitori. Dentro le nubi si vede solo da accanto ----------
function vede(g,s){const o=new Set(),nu=i=>T[i]==='nubi';for(const u of di(g,s))for(const i of G.entro(u.x,TIPI[u.t].v))if(!nu(i)||G.dist(i,u.x)<=1)o.add(i);for(const c of g.oc[s])for(const i of G.entro(c,OCCHIO))if(!nu(i))o.add(i);return o}
const nemici=(g,s,V=vede(g,s))=>di(g,altro(s)).filter(u=>V.has(u.x));
const puoVolare=g=>g.ae>0&&!g.fine&&di(g,g.q).some(lancia),arriva=(g,i,s=g.q)=>di(g,s).some(u=>lancia(u)&&G.dist(u.x,i)<=LONTANO);
function esplora(g,i){if(!puoVolare(g)||!arriva(g,i))return null;const s=g.q,P=new Set(nemici(g,s).map(e=>e.id));let da=-1,k=99;for(const u of di(g,s))if(lancia(u)&&G.dist(u.x,i)<k){k=G.dist(u.x,i);da=u.x}g.ae--;g.oc[s].push(i);const V=vede(g,s);g.av[s]=g.av[s].filter(a=>!V.has(a[0]));return{i,da,n:nemici(g,s,V).filter(e=>!P.has(e.id)).map(e=>e.id)}}
// ---------- movimento: due passi per casella; accanto a un nemico visto ci si ferma. A Midway sbarcano solo le truppe ----------
const raggio=(g,u,N=new Set(nemici(g,u.s).map(e=>e.x)),amici)=>{const o={[u.x]:{r:TIPI[u.t].m,da:-1}};if(u.mo||u.f<=0)return o;const Q=[u.x];while(Q.length){const a=Q.shift(),r=o[a].r;if(r<2||a!==u.x&&G.V[a].some(j=>j>=0&&N.has(j)))continue;for(const b of G.V[a])if(b>=0&&!o[b]&&!N.has(b)&&(b!==ISOLA||u.t==='tra')){o[b]={r:r-2,da:a};Q.push(b)}}if(!amici)for(const i in o)if(+i!==u.x&&su(g,+i)?.s===u.s)delete o[i];return o};
function cammino(g,u,to){const r=raggio(g,u,undefined,1);if(!r[to])return null;const p=[to];while(r[p[0]].da>=0)p.unshift(r[p[0]].da);return p}
const prendi=(g,i,s,ev)=>{const p=PUNTI.find(p=>p.i===i);if(!p||g.own[i]===s)return;g.own[i]=s;g.log.push({t:g.t,s,k:'punto',n:p.n});ev?.push({k:'punto',s,p})};
function muovi(g,id,to){const u=g.u.find(e=>e.id===id);if(!u||u.s!==g.q||u.mo||u.f<=0||g.fine||to===u.x||!raggio(g,u)[to])return null;const p=cammino(g,u,to),ev=[],fatto=[u.x];for(const b of p.slice(1)){const q=su(g,b);if(q&&q.s!==u.s){ev.push({k:'agguato',i:b});break}fatto.push(b)}
  while(fatto.length>1&&su(g,fatto.at(-1)))fatto.pop();if(fatto.length>1){u.x=fatto.at(-1);prendi(g,u.x,u.s,ev)}u.mo=1;return{ev,p:fatto}}
// ---------- battaglia ----------
const gittata=u=>TIPI[u.t].g,puo=(g,u,e,da=u.x)=>!u.at&&u.f>0&&e.f>0&&u.s!==e.s&&G.dist(da,e.x)<=gittata(u);
const scorta=(g,e)=>di(g,e.s).filter(a=>a!==e&&['cac','inc','cor'].includes(a.t)&&G.dist(a.x,e.x)===1).length;
function conto(g,u,e,da=u.x){const A=[['Forza',u.f]],R=[],L=aria(u),sub=!!TIPI[u.t].c,k=scorta(g,e),d=G.dist(da,e.x);
  if(TERRA[T[e.x]].d&&e.t!=='aer')A.push([TERRA[T[e.x]].n,-TERRA[T[e.x]].d]);if(k&&(L||sub))A.push([k>1?'Navi di scorta':'Nave di scorta',-Math.min(2,k)]);
  if(e.pi)A.push(['Ponte pieno di aerei',4]);if(e.t==='aer'&&L)A.push(['Piste e difese',-3]);if(!L){const am=di(g,u.s).filter(a=>a!==u&&!aria(a)&&G.dist(a.x,e.x)===1).length;if(am)A.push([am>1?'Attacco da più lati':'Un amico sul fianco',Math.min(2,am)])}
  B.doti({g,u,e,da,L,G,di},A,R);let nb=0,vb=1;
  // gli aerei perdono contro caccia e contraerea; le navi rispondono al fuoco se arrivano a chi spara
  if(L){R.push(['Contraerea',2]);if(aria(e)&&!e.pi)R.push(['Caccia in volo',2]);if(k)R.push(['Navi di scorta',Math.min(2,k)]);nb=e.t==='som'||e.t==='tra'&&!k?1:R.reduce((a,x)=>a+x[1],0);if(nb===1)R.splice(0,9,['Contraerea',1])}
  else if(aria(e)){R.push([e.t==='aer'?'Batterie della costa':'Cannoni di bordo',e.t==='aer'?Math.max(3,Math.min(6,e.f)):3]);nb=R.reduce((a,x)=>a+x[1],0);vb=TIPI[e.t].a[sub?1:0]}
  else if(d<=gittata(e)){R.push(['Forza',e.f]);nb=e.f;vb=TIPI[e.t].a[sub?1:0]}
  return{A,B:R,na:Math.max(1,Math.min(14,A.reduce((a,x)=>a+x[1],0))),nb:Math.max(0,nb),va:TIPI[u.t].a[e.t==='som'?1:0],vb}}
const stima=c=>({a:c.nb*c.vb/6,e:c.na*c.va/6});
const togli=(g,u,k,ev)=>{const p=Math.min(u.f,k);u.f-=p;g.persi[u.s]+=p;if(u.f<=0){g.u=g.u.filter(x=>x!==u);ev.push({k:'distrutto',s:u.s,i:u.x,n:u.n,t:u.t})}return p};
// Midway non affonda: bombe e cannoni la riducono a 1, solo lo sbarco la prende
const limite=(u,e)=>e.t==='aer'&&u.t!=='tra'?e.f-1:e.f;
function attacca(g,id,ide){const u=g.u.find(x=>x.id===id),e=g.u.find(x=>x.id===ide);if(!u||!e||g.fine||u.s!==g.q||!puo(g,u,e)||!vede(g,u.s).has(e.x))return null;const c=conto(g,u,e),ev=[],da=[...Array(c.na)].map(()=>d6(g)),db=[...Array(c.nb)].map(()=>d6(g)),ha=da.filter(x=>x<=c.va).length,hb=db.filter(x=>x<=c.vb).length,o={c,da,db,u:id,e:ide,i:u.x,j:e.x,ev};
  u.at=1;if(u.t==='por')u.pi=1;o.pe=togli(g,e,Math.min(ha,limite(u,e)),ev);o.pu=togli(g,u,hb,ev);
  // chi è colpito sa da dove è arrivato l’attacco
  if(u.f>0){g.av[e.s]=g.av[e.s].filter(a=>a[1]!==u.id);g.av[e.s].push([u.x,u.id,g.t,u.t==='por'?1:0])}
  o.avanza=u.f>0&&u.t==='tra'&&o.j===ISOLA&&!su(g,ISOLA);g.log.push({t:g.t,s:u.s,k:'lotta',i:o.j,n:u.n,m:e.n,pu:o.pu,pe:o.pe});return o}
function avanza(g,id,i){const u=g.u.find(x=>x.id===id);if(!u||su(g,i)||!G.V[u.x].includes(i)||i===ISOLA&&u.t!=='tra')return null;u.x=i;u.mo=1;const ev=[];prendi(g,i,u.s,ev);return ev}
// ---------- fine turno ----------
const tenuti=(g,s)=>PUNTI.filter(p=>g.own[p.i]===s),valore=(g,s)=>tenuti(g,s).reduce((a,p)=>a+p.v,0),TOTALE=PUNTI.reduce((a,p)=>a+p.v,0);
const ponti=(g,s)=>di(g,s).filter(u=>u.t==='por').length,presa=g=>g.own[ISOLA]==='R'||!ponti(g,'D');
const entrate=(g,s)=>RISERVE[s].base+Math.floor(valore(g,s)*RISERVE[s].punti),incassa=g=>{if(g.t>1||g.q==='D')g.ri[g.q]=Math.min(RISERVE[g.q].max,g.ri[g.q]+entrate(g,g.q))};
function chiudi(g){const s=g.q,e=altro(s),N=nemici(g,s),V=vede(g,s),ev=[];for(const u of di(g,s)){if(!u.mo&&!u.at&&u.f<10&&!N.some(n=>G.dist(n.x,u.x)<=1))u.f=Math.min(10,u.f+(u.t==='aer'?2:1));u.mo=u.at=0}
  // gli ultimi avvistamenti restano segnati per due turni
  const I=new Set(N.map(n=>n.id));g.av[s]=[...g.av[s].filter(a=>!I.has(a[1])&&!V.has(a[0])&&g.t-a[2]<2),...N.map(n=>[n.x,n.id,g.t,n.t==='por'?1:0])];
  if(s==='R'){if(presa(g)){g.fine={v:'R',t:g.t};return ev}}else{if(g.t>=TURNI){g.fine={v:'D',t:g.t};return ev}g.t++}
  g.q=e;g.ae=raid(e);g.oc[e]=[];for(const u of di(g,e))u.pi=0;incassa(g);return ev}
// ---------- riserve: navi nuove dal bordo della mappa, squadriglie sulle portaerei e a Midway ----------
const porte=(g,s=g.q,t)=>t==='sqd'?di(g,s).filter(u=>aria(u)&&u.f<10).map(u=>u.x):RISERVE[s].dove(g).filter(i=>!su(g,i)&&!di(g,altro(s)).some(e=>G.dist(e.x,i)<2));
const listino=s=>Object.entries(RISERVE[s].tipi).map(([t,[c,f,n]])=>({t,c,f,n}));
function compra(g,t,i){const s=g.q,v=Object.hasOwn(RISERVE[s].tipi,t)&&RISERVE[s].tipi[t];if(!v||g.fine||g.ri[s]<v[0]||!porte(g,s,t).includes(i))return null;g.ri[s]-=v[0];if(t==='sqd'){const u=su(g,i);u.f=Math.min(10,u.f+v[1]);return u}const u={id:++g.id,s,t,x:i,f:v[1],tr:0,n:`${++g['n'+s]}ª riserva: ${v[2]}`,mo:1,at:1,so:0,ar:g.t};g.u.push(u);return u}
const adatta=g=>{g.oc??={R:[],D:[]};g.av??={R:[],D:[]};return M.adatta(g)};
// una partita letta da un file deve avere solo cose che esistono
function regge(x){try{const g=x.g,n=Number.isInteger,due=s=>s==='R'||s==='D',ca=i=>n(i)&&i>=0&&i<G.n;if(g.v!==1||!due(x.io)||!n(g.s)||!n(g.t)||g.t<1||g.t>TURNI||!due(g.q)||g.me!=='sereno'||g.md!=='sereno'||!Array.isArray(g.log)||!n(g.persi.R)||!n(g.persi.D))return false;
  if(g.fine&&(!due(g.fine.v)||!n(g.fine.t)||g.fine.t<1||g.fine.t>TURNI))return false;if(!Array.isArray(g.own)||g.own.length!==G.n||!g.own.every((o,i)=>PUNTI.some(p=>p.i===i)?due(o):o==='M')||!Array.isArray(g.u)||g.u.length>200)return false;
  for(const s of['R','D'])if(!Array.isArray(g.oc[s])||g.oc[s].length>9||!g.oc[s].every(ca)||!Array.isArray(g.av[s])||g.av[s].length>200||!g.av[s].every(a=>ca(a[0])&&n(a[1])&&n(a[2])))return false;const X=new Set(),I=new Set();
  for(const u of g.u){if(!due(u.s)||u.t==='sqd'||!Object.hasOwn(TIPI,u.t)||!ca(u.x)||!n(u.f)||u.f>10||!n(u.id)||u.id>g.id||I.has(u.id)||typeof u.n!=='string')return false;I.add(u.id);if(u.f>0){if(X.has(u.x))return false;X.add(u.x)}}
  if(![g.ri.R,g.ri.D,g.nR,g.nD,g.ae].every(k=>n(k)&&k>=0&&k<999))return false;const c=JSON.parse(JSON.stringify(g));if(!c.fine)chiudi(c);return true}catch{return false}}
return{...M,TIPI,nuova,vede,nemici,rifornite:()=>TUTTE,raggio,cammino,muovi,gittata,puo,conto,stima,attacca,avanza,puoVolare,arriva,esplora,raid,torri:()=>0,ordini:()=>null,fermo:()=>false,tenuti,valore,TOTALE,ponti,presa,chiudi,regge,entrate,porte,listino,compra,adatta,aria,limite,ISOLA}}
