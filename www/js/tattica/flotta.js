// Battaglia tattica fra navi da battaglia: linea di fila e T, visibilità che cambia, notte e siluri, campi minati, ritorno in porto. Stessa forma degli altri motori
// a: contro grandi navi, contro navi leggere e contro sommergibili; g gittata in caselle, m due passi per casella; l grande nave, c sott’acqua, s porta siluri
import {motore} from './regole.js';
export const TIPI={
 cor:{n:'Corazzate',m:4,a:[2,1,1],g:4,l:1},inb:{n:'Incrociatori da battaglia',m:6,a:[2,1,1],g:4,l:1},vec:{n:'Vecchie corazzate',m:4,a:[2,1,1],g:3,l:1},
 inc:{n:'Incrociatori leggeri',m:8,a:[1,2,2],g:2},cac:{n:'Cacciatorpediniere',m:8,a:[3,2,3],g:1,s:1},som:{n:'Sommergibile',m:4,a:[3,2,1],g:1,c:1,s:1},min:{n:'Campo minato',m:0,a:[3,3,3],g:0}};
export const OCCHIO=2,VOLO=6; // un idrovolante arriva a 6 caselle da un incrociatore, il dirigibile dappertutto; scoprono il mare entro 2
export function flotta(B){const M=motore(B),{G,T,TERRA,PUNTI,TURNI,altro,caso,su,di}=M,{RISERVE,VALE,SERVE,VISTA,VOLI,CIELO_}=B,TUTTE=new Set(Array.from({length:G.n},(_,i)=>i));
const d6=g=>1+Math.floor(caso(g)*6),grande=u=>!!TIPI[u.t].l,notte=g=>g.me==='notte',casa=i=>T[i]==='casa',val=u=>VALE[u.t]||0,CIELI=Object.keys(VISTA);
const cielo=(g,t)=>{const c=caso(g);return CIELO_(t)||(c<.34?'chiaro':c<.78?'foschia':'nebbia')},raid=(s,g)=>VOLI[g?.me||'foschia'];
function nuova(seme=1){const g=M.nuova(seme);g.own=T.map(()=>'M');for(const p of PUNTI)g.own[p.i]=p.o;g.oc={R:[],D:[]};g.av={R:[],D:[]};g.pt={R:0};g.ca=[];g.mi=[];g.me='foschia';g.md=cielo(g,2);g.ae=raid('R',g);return g}
const mina=(g,i)=>T[i]==='mine'||g.mi.includes(i);
// ---------- vista: dipende dalla foschia e dall'ora; gli incrociatori e le siluranti vedono una casella più lontano, di giorno ----------
const occhi=(g,u)=>u.t==='som'||notte(g)?1:VISTA[g.me]+(u.t==='inc'||u.t==='cac'?1:0);
function vede(g,s){const o=new Set();for(const u of di(g,s))for(const i of G.entro(u.x,occhi(g,u)))o.add(i);for(const c of g.oc[s])for(const i of G.entro(c,OCCHIO))o.add(i);return o}
const nemici=(g,s,V=vede(g,s))=>di(g,altro(s)).filter(u=>V.has(u.x)),lancia=u=>u.t==='inc'||u.t==='inb';
const puoVolare=g=>g.ae>0&&!g.fine&&(g.q==='R'||di(g,g.q).some(lancia)),arriva=(g,i,s=g.q)=>!TERRA[T[i]].x&&(s==='R'||di(g,s).some(u=>lancia(u)&&G.dist(u.x,i)<=VOLO));
function esplora(g,i){if(!puoVolare(g)||!arriva(g,i))return null;const s=g.q,P=new Set(nemici(g,s).map(e=>e.id));let da=s==='R'?PUNTI[0].i:-1,k=99;if(s==='D')for(const u of di(g,s))if(lancia(u)&&G.dist(u.x,i)<k){k=G.dist(u.x,i);da=u.x}g.ae--;g.oc[s].push(i);const V=vede(g,s);g.av[s]=g.av[s].filter(a=>!V.has(a[0]));return{i,da,n:nemici(g,s,V).filter(e=>!P.has(e.id)).map(e=>e.id)}}
// ---------- movimento: due passi per casella. Sulle secche passano solo le navi leggere, nelle acque tedesche solo i tedeschi. Le mine fermano ----------
const entra=(u,b)=>{const t=T[b];return!(TERRA[t].x||t==='secca'&&(grande(u)||u.t==='som')||t==='casa'&&u.s==='D')};
const raggio=(g,u,N=new Set(nemici(g,u.s).map(e=>e.x)),amici)=>{const o={[u.x]:{r:TIPI[u.t].m,da:-1}};if(u.mo||u.f<=0)return o;const Q=[u.x];while(Q.length){const a=Q.shift(),r=o[a].r;if(r<2||a!==u.x&&(mina(g,a)||val(u)&&casa(a)||!(B.VIRA===u.s&&grande(u))&&G.V[a].some(j=>j>=0&&N.has(j))))continue;for(const b of G.V[a])if(b>=0&&!o[b]&&!N.has(b)&&entra(u,b)){o[b]={r:r-2,da:a};Q.push(b)}}if(!amici)for(const i in o)if(+i!==u.x&&su(g,+i)?.s===u.s)delete o[i];return o};
function cammino(g,u,to){const r=raggio(g,u,undefined,1);if(!r[to])return null;const p=[to];while(r[p[0]].da>=0)p.unshift(r[p[0]].da);return p}
const prendi=(g,i,s,ev)=>{const p=PUNTI.find(p=>p.i===i);if(!p||g.own[i]===s)return;g.own[i]=s;g.log.push({t:g.t,s,k:'punto',n:p.n});ev?.push({k:'punto',s,p})};
function togli(g,u,k,ev){const p=Math.min(u.f,k);u.f-=p;g.persi[u.s]+=p;if(u.f<=0){g.u=g.u.filter(x=>x!==u);if(u.s==='D')g.pt.R+=val(u);g.log.push({t:g.t,s:u.s,k:'fondo',n:u.n,i:u.x});ev.push({k:'distrutto',s:u.s,i:u.x,n:u.n,t:u.t})}return p}
function muovi(g,id,to){const u=g.u.find(e=>e.id===id);if(!u||u.s!==g.q||u.mo||u.f<=0||g.fine||to===u.x||!raggio(g,u)[to])return null;const p=cammino(g,u,to),ev=[],fatto=[u.x];for(const b of p.slice(1)){const q=su(g,b);if(q&&q.s!==u.s){ev.push({k:'agguato',i:b});break}fatto.push(b)}
  while(fatto.length>1&&su(g,fatto.at(-1)))fatto.pop();u.mo=1;if(fatto.length>1){u.x=fatto.at(-1);prendi(g,u.x,u.s,ev);if(mina(g,u.x)){const h=[...Array(B.MINE_DADI||5)].map(()=>d6(g)).filter(x=>x<=3).length,p=Math.min(u.f,h);ev.push({k:'mina',s:u.s,i:u.x,n:u.n,p});togli(g,u,h,ev)}
    if(u.f>0&&val(u)&&casa(u.x)){g.u=g.u.filter(x=>x!==u);g.pt.R+=val(u);g.ca.push([u.t,u.f,u.n]);g.log.push({t:g.t,s:'R',k:'porto',n:u.n});ev.push({k:'porto',s:'R',i:u.x,n:u.n,v:val(u)})}}return{ev,p:fatto}}
// ---------- linea di fila: tre o più grandi navi amiche su una riga dritta di caselle. Forte di fianco, debole di punta ----------
// assi della linea in cui sta una nave messa in x: 0 nord-sud, 1 e 2 le due diagonali
function assi(g,u,x=u.x){if(!grande(u))return[];const A=i=>{const q=su(g,i);return q&&q.id!==u.id&&q.s===u.s&&grande(q)},o=[];for(let k=0;k<3;k++){let n=1;for(const d of[k,k+3])for(let i=G.V[x][d];i>=0&&A(i);i=G.V[i][d])n++;if(n>2)o.push(k)}return o}
// direzione del bersaglio rispetto all'asse: di punta se sta entro 30 gradi dalla prua o dalla poppa
const punta=(a,b,k)=>{const j=Math.PI*(k/3-.5),x=G.X[b]-G.X[a],y=G.Y[b]-G.Y[a];return Math.abs(x*Math.cos(j)+y*Math.sin(j))/Math.hypot(x,y)>.8661};
const fianco=(g,u,x,b)=>assi(g,u,x).some(k=>!punta(x,b,k)),diPunta=(g,e,da)=>{const A=assi(g,e);return A.length>0&&A.every(k=>punta(e.x,da,k))};
// le linee da disegnare: coppie di caselle vicine nella stessa fila
function linee(g,s,V){const o=[],L=di(g,s).filter(u=>grande(u)&&(!V||V.has(u.x))),X=new Map(L.map(u=>[u.x,u]));for(const u of L)for(const k of assi(g,u)){const j=G.V[u.x][k+3];if(j>=0&&X.has(j))o.push([u.x,j])}return o}
// ---------- battaglia ----------
const gittata=u=>TIPI[u.t].g,puo=(g,u,e,da=u.x)=>!u.at&&u.f>0&&e.f>0&&u.s!==e.s&&G.dist(da,e.x)<=gittata(u);
const fumo=(g,e)=>di(g,e.s).filter(a=>a!==e&&a.t==='cac'&&G.dist(a.x,e.x)===1).length,classe=u=>grande(u)?0:u.t==='som'?2:1;
function conto(g,u,e,da=u.x){const A=[['Forza',u.f]],R=[],q=TIPI[u.t],d=G.dist(da,e.x),N=notte(g),k=fumo(g,e);
  if(grande(e)&&!q.s)A.push(['Corazza',-(B.CORAZZA??3)]);if(d>2&&!q.s)A.push(['Tiro lungo',2-d]);if(N)A.push(q.s?['Siluri di notte',3]:['Buio',-3]);else if(u.t==='cac'&&grande(e))A.push(['Siluri con la luce',-3]);if(!N&&k&&grande(e))A.push([k>1?'Cortine di fumo':'Cortina di fumo',-Math.min(3,1+k)]);
  if(grande(u)&&fianco(g,u,da,e.x))A.push(['Linea di fila',2]);const T_=diPunta(g,e,da);if(T_)A.push(['Taglio della T',2]);
  if(e.t==='inb'&&e.s==='D'&&grande(u))A.push(['Munizioni esposte',2]);B.doti({g,u,e,da,d,G,grande,N,fianco:()=>fianco(g,u,da,e.x),T_},A,R);
  // chi è colpito risponde con metà dei cannoni, se arriva a chi spara
  if(d<=gittata(e)&&u.t!=='som'||u.t==='som'&&e.t!=='som'&&!grande(e)){R.push(['Cannoni pronti',Math.ceil(e.f*(B.RISP||.5))]);if(T_)R.push(['Di punta',-2]);if(d>2)R.push(['Tiro lungo',2-d]);if(N&&grande(e))R.push(['Buio',-1])}
  return{A,B:R,na:Math.max(1,Math.min(14,A.reduce((a,x)=>a+x[1],0))),nb:Math.max(0,R.reduce((a,x)=>a+x[1],0)),va:q.a[classe(e)],vb:TIPI[e.t].a[classe(u)]}}
const stima=c=>({a:c.nb*c.vb/6,e:c.na*c.va/6});
function attacca(g,id,ide){const u=g.u.find(x=>x.id===id),e=g.u.find(x=>x.id===ide);if(!u||!e||g.fine||u.s!==g.q||!puo(g,u,e)||!vede(g,u.s).has(e.x))return null;const c=conto(g,u,e),ev=[],da=[...Array(c.na)].map(()=>d6(g)),db=[...Array(c.nb)].map(()=>d6(g)),ha=da.filter(x=>x<=c.va).length,hb=db.filter(x=>x<=c.vb).length,o={c,da,db,u:id,e:ide,i:u.x,j:e.x,ev};
  u.at=1;o.pe=togli(g,e,ha,ev);o.pu=togli(g,u,hb,ev);
  // chi è colpito vede le vampe e sa da dove è arrivato il colpo
  if(u.f>0){g.av[e.s]=g.av[e.s].filter(a=>a[1]!==u.id);g.av[e.s].push([u.x,u.id,g.t,grande(u)?1:0])}o.avanza=false;g.log.push({t:g.t,s:u.s,k:'lotta',i:o.j,n:u.n,m:e.n,pu:o.pu,pe:o.pe});return o}
const avanza=()=>null;
// ---------- fine turno ----------
const tenuti=(g,s)=>PUNTI.filter(p=>g.own[p.i]===s),valore=(g,s)=>tenuti(g,s).reduce((a,p)=>a+p.v,0),TOTALE=PUNTI.reduce((a,p)=>a+p.v,0);
const punti=g=>g.pt.R,inmare=g=>di(g,'R').filter(u=>val(u)).length,presa=g=>punti(g)>=SERVE;
const entrate=(g,s)=>RISERVE[s].base+Math.floor(valore(g,s)*RISERVE[s].punti),incassa=g=>{if(g.t>1||g.q==='D')g.ri[g.q]=Math.min(RISERVE[g.q].max,g.ri[g.q]+entrate(g,g.q))};
function chiudi(g){const s=g.q,e=altro(s),N=nemici(g,s),V=vede(g,s),ev=[];for(const u of di(g,s)){if(!u.mo&&!u.at&&u.f<10&&!N.some(n=>G.dist(n.x,u.x)<=1))u.f++;u.mo=u.at=0}
  const I=new Set(N.map(n=>n.id));g.av[s]=[...g.av[s].filter(a=>!I.has(a[1])&&!V.has(a[0])&&g.t-a[2]<2),...N.map(n=>[n.x,n.id,g.t,grande(n)?1:0])];
  if(presa(g)){g.fine={v:'R',t:g.t};return ev}if(!inmare(g)||s==='D'&&g.t>=TURNI){g.fine={v:'D',t:g.t};return ev}
  if(s==='D'){g.t++;g.me=g.md;g.md=cielo(g,g.t+1)}g.q=e;g.ae=raid(e,g);g.oc[e]=[];incassa(g);return ev}
// ---------- riserve: le squadre arrivano dalle basi; le mine si posano vicino alle proprie navi leggere ----------
const porte=(g,s=g.q,t)=>{const N=nemici(g,s);return t==='min'?g.mi.length>=B.MINE?[]:[...TUTTE].filter(i=>T[i]==='mare'&&!mina(g,i)&&!PUNTI.some(p=>p.i===i)&&!di(g,s).some(u=>u.x===i)&&di(g,s).some(u=>(u.t==='inc'||u.t==='cac')&&G.dist(u.x,i)<=2)&&!N.some(e=>G.dist(e.x,i)<2)):RISERVE[s].dove(g).filter(i=>!su(g,i)&&!N.some(e=>G.dist(e.x,i)<2))};
const listino=s=>Object.entries(RISERVE[s].tipi).map(([t,[c,f,n]])=>({t,c,f,n}));
function compra(g,t,i){const s=g.q,v=Object.hasOwn(RISERVE[s].tipi,t)&&RISERVE[s].tipi[t];if(!v||g.fine||g.ri[s]<v[0]||!porte(g,s,t).includes(i))return null;g.ri[s]-=v[0];if(t==='min'){g.mi.push(i);return{n:'Campo minato',t,x:i,id:0,f:0}}const u={id:++g.id,s,t,x:i,f:v[1],tr:0,n:`${++g['n'+s]}ª riserva: ${v[2]}`,mo:1,at:1,so:0,ar:g.t};g.u.push(u);return u}
// una partita letta da un file deve avere solo cose che esistono
function regge(x){try{const g=x.g,n=Number.isInteger,due=s=>s==='R'||s==='D',ca=i=>n(i)&&i>=0&&i<G.n;if(g.v!==1||!due(x.io)||!n(g.s)||!n(g.t)||g.t<1||g.t>TURNI||!due(g.q)||!CIELI.includes(g.me)||!CIELI.includes(g.md)||!Array.isArray(g.log)||!n(g.persi.R)||!n(g.persi.D)||!n(g.pt?.R)||g.pt.R<0||g.pt.R>99)return false;
  if(g.fine&&(!due(g.fine.v)||!n(g.fine.t)||g.fine.t<1||g.fine.t>TURNI))return false;if(!Array.isArray(g.own)||g.own.length!==G.n||!g.own.every((o,i)=>PUNTI.some(p=>p.i===i)?due(o):o==='M')||!Array.isArray(g.u)||g.u.length>200)return false;
  if(!Array.isArray(g.mi)||g.mi.length>B.MINE||!g.mi.every(i=>ca(i)&&T[i]==='mare')||!Array.isArray(g.ca)||g.ca.length>40||!g.ca.every(a=>Array.isArray(a)&&Object.hasOwn(VALE,a[0])&&n(a[1])&&typeof a[2]==='string'))return false;
  for(const s of['R','D'])if(!Array.isArray(g.oc[s])||g.oc[s].length>9||!g.oc[s].every(ca)||!Array.isArray(g.av[s])||g.av[s].length>200||!g.av[s].every(a=>ca(a[0])&&n(a[1])&&n(a[2])))return false;const X=new Set(),I=new Set();
  for(const u of g.u){if(!due(u.s)||u.t==='min'||!Object.hasOwn(TIPI,u.t)||!ca(u.x)||!entra(u,u.x)||!n(u.f)||u.f>10||!n(u.id)||u.id>g.id||I.has(u.id)||typeof u.n!=='string')return false;I.add(u.id);if(u.f>0){if(X.has(u.x))return false;X.add(u.x)}}
  if(![g.ri.R,g.ri.D,g.nR,g.nD,g.ae].every(k=>n(k)&&k>=0&&k<999))return false;const c=JSON.parse(JSON.stringify(g));if(!c.fine)chiudi(c);return true}catch{return false}}
return{...M,TIPI,nuova,vede,nemici,rifornite:()=>TUTTE,raggio,cammino,muovi,gittata,puo,conto,stima,attacca,avanza,puoVolare,arriva,esplora,raid,VOLI_:g=>VOLI[g.me],torri:()=>0,ordini:()=>null,fermo:()=>false,tenuti,valore,TOTALE,SERVE,VISTA,punti,inmare,presa,chiudi,regge,entrate,porte,listino,compra,grande,val,mina,casa,notte,assi,linee,entra,occhi,PILOTA:B.PILOTA}}
