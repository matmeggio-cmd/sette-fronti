// Battaglia tattica: regole. Nessun disegno qui dentro; il caso viene solo dal seme della partita.
// m passi (un esagono ne costa 2, su strada 1), a dadi contro truppe e contro corazzati: colpisce con quel numero o meno; g gittata, v vista
export const TIPI={
 fan:{n:'Fanteria',m:4,a:[2,1],g:1,v:2},fuc:{n:'Fucilieri',m:4,a:[2,1],g:1,v:2},ass:{n:'Gruppi d’assalto',m:4,a:[2,2],g:1,v:2},par:{n:'Paracadutisti',m:4,a:[2,2],g:1,v:2},vol:{n:'Volkssturm',m:3,a:[1,2],g:1,v:2},
 car:{n:'Corazzati',m:8,a:[2,3],g:1,v:2,c:1},esp:{n:'Esploratori',m:10,a:[2,1],g:1,v:4},art:{n:'Artiglieria',m:4,a:[2,1],g:3,v:1,l:1},raz:{n:'Lanciarazzi',m:5,a:[2,1],g:2,v:1,l:1}};
// le regole applicate a una battaglia: B porta mappa, terreni, reparti, punti e giorni
export function motore(B){const {G,T,TERRA,ACQUA,STRADE,PUNTI,TORRI,SCHIERA,RINFORZI,TURNI,FONTI,lato}=B;
const altro=s=>s==='R'?'D':'R';
const caso=g=>{g.s=(g.s+0x6D2B79F5)|0;let t=Math.imul(g.s^g.s>>>15,1|g.s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const d6=g=>1+Math.floor(caso(g)*6);
let U0=0;const nuovo=(g,[s,t,x,f,tr,n])=>({id:++g.id,s,t,x,f,tr,n,mo:0,at:0,so:0});
function nuova(seme=1){const g={v:1,s:seme|0,id:0,t:1,q:'R',u:[],own:[],pt:{},me:'sereno',md:'sereno',ae:1,log:[],fine:null,persi:{R:0,D:0}};
  g.u=SCHIERA.map(q=>nuovo(g,q));const R=g.u.filter(u=>u.s==='R'),D=g.u.filter(u=>u.s==='D');
  const vic=(i,L)=>Math.min(...L.map(u=>G.dist(i,u.x)));for(let i=0;i<G.n;i++)g.own[i]=B.PROPRIE?.[i]||(vic(i,R)<vic(i,D)?'R':'D');if(B.PROPRIE)for(const u of g.u)g.own[u.x]=u.s;for(const i of FONTI.R)if(!su(g,i))g.own[i]='R';for(const p of PUNTI)g.own[p.i]='D';
  g.md=tempo(g);luce(g);return g}
const tempo=g=>caso(g)<.36?'fumo':'sereno';
const su=(g,i)=>g.u.find(u=>u.x===i&&u.f>0);
const di=(g,s)=>g.u.filter(u=>u.s===s&&u.f>0);
const ponte=(a,b)=>STRADE.has(lato(a,b)),fiume=(a,b)=>ACQUA.has(lato(a,b))&&!ponte(a,b);
// ---------- vista: ogni lato sa solo quello che vede ----------
function vede(g,s){const o=new Set();for(const u of di(g,s))for(const i of G.entro(u.x,Math.max(1,TIPI[u.t].v-(g.me==='fumo'&&TIPI[u.t].v>1?1:0))))o.add(i);return o}
const nemici=(g,s,V=vede(g,s))=>di(g,altro(s)).filter(u=>V.has(u.x));
function luce(){}
// ---------- rifornimenti: collegato a una fonte passando solo per zone proprie ----------
function rifornite(g,s){const o=new Set(),q=[];for(const i of FONTI[s])if(g.own[i]===s&&su(g,i)?.s!==altro(s)){o.add(i);q.push(i)}while(q.length){const a=q.pop();for(const b of G.V[a])if(b>=0&&!o.has(b)&&g.own[b]===s&&su(g,b)?.s!==altro(s)){o.add(b);q.push(b)}}return o}
// ---------- movimento ----------
const passo=(u,a,b)=>{if(fiume(a,b))return 99;if(STRADE.has(lato(a,b)))return 1;return u.t==='car'&&T[b]!=='campo'&&T[b]!=='case'?3:2};
const vicinoNemico=(g,s,i,N)=>G.V[i].some(j=>j>=0&&N.has(j));
// caselle raggiungibili: {casella:{r passi rimasti, da}}. Chi arriva accanto a un nemico visto si ferma; senza ponte un fiume chiede tutto il turno
function raggio(g,u,N=new Set(nemici(g,u.s).map(e=>e.x))){const o={[u.x]:{r:TIPI[u.t].m,da:-1}};if(u.mo||u.f<=0)return o;const Q=[u.x];
  while(Q.length){let k=0;for(let j=1;j<Q.length;j++)if(o[Q[j]].r>o[Q[k]].r)k=j;const a=Q.splice(k,1)[0],r=o[a].r;if(a!==u.x&&vicinoNemico(g,u.s,a,N))continue;
    for(const b of G.V[a]){if(b<0||N.has(b))continue;let c=passo(u,a,b);if(c===99){if(a!==u.x)continue;c=r}const z=r-c;if(z<0||o[b]&&o[b].r>=z)continue;o[b]={r:z,da:a};if(z>0)Q.push(b)}}
  for(const i in o)if(+i!==u.x&&su(g,+i)?.s===u.s)delete o[i];return o}
function cammino(g,u,to){const r=raggio2(g,u);if(!r[to])return null;const p=[to];while(r[p[0]].da>=0)p.unshift(r[p[0]].da);return p}
const raggio2=(g,u)=>{const o=raggio({...g,u:g.u.map(e=>e.s===u.s&&e!==u?{...e,x:-9}:e)},u,new Set(nemici(g,u.s).map(e=>e.x)));return o};
const prendi=(g,i,s,ev)=>{if(g.own[i]===s)return;g.own[i]=s;const p=PUNTI.find(p=>p.i===i);if(p){g.log.push({t:g.t,s,k:'punto',n:p.n});ev?.push({k:'punto',s,p})}};
// muove; ritorna gli eventi, compreso l'incontro con un nemico che non si vedeva
function muovi(g,id,to){const u=g.u.find(e=>e.id===id);if(!u||u.s!==g.q||u.mo||u.f<=0||g.fine||to===u.x)return null;if(!raggio(g,u)[to])return null;const p=cammino(g,u,to);if(!p)return null;const ev=[],fatto=[u.x];
  for(const b of p.slice(1)){const q=su(g,b);if(q&&q.s!==u.s){ev.push({k:'agguato',i:b});break}fatto.push(b)}
  while(fatto.length>1&&su(g,fatto.at(-1)))fatto.pop();
  if(fatto.length>1){u.x=fatto.at(-1);u.tr=0;for(const b of fatto)prendi(g,b,u.s,ev)}u.mo=1;return{ev,p:fatto}}
// ---------- battaglia ----------
const gittata=u=>TIPI[u.t].g;
const puo=(g,u,e,da=u.x)=>!u.at&&u.f>0&&e.f>0&&u.s!==e.s&&G.dist(da,e.x)<=gittata(u);
const appoggio=(g,e,da)=>di(g,e.s).find(a=>TIPI[a.t].l&&a!==e&&!a.so&&G.dist(a.x,da)<=gittata(a));
// dadi e soglie dei due lati, con le voci da mostrare prima di decidere
function conto(g,u,e,da=u.x,R=rifornite(g,u.s),D=rifornite(g,e.s)){const A=[['Forza',u.f]],B=[['Forza',e.f]],L=TIPI[u.t].l,t=T[e.x],cu=TERRA[t].d,ce=TIPI[e.t].c?1:0,cc=TIPI[u.t].c?1:0;
  if(cu)A.push([TERRA[t].n,u.t==='raz'?-Math.ceil(cu/2):-cu]);if(e.tr)A.push([e.tr>1?e.tr+' trincee':'1 trincea',-e.tr]);
  if(!L&&fiume(da,e.x))A.push(['Attraversa il fiume',-3]);else if(!L&&ACQUA.has(lato(da,e.x)))A.push(['Assalto a un ponte',-1]);
  if(!R.has(u.x))A.push(['Tagliato fuori',-3]);if(!D.has(e.x))B.push(['Tagliato fuori',-3]);
  if(di(g,u.s).some(a=>a.t==='esp'&&a!==u&&G.dist(a.x,e.x)<=2))A.push(['Esploratori vicini',2]);
  const am=di(g,u.s).filter(a=>a!==u&&!TIPI[a.t].l&&G.dist(a.x,e.x)===1).length;if(!L&&am)A.push([am>1?'Attacco da più lati':'Un amico sul fianco',Math.min(2,am)]);
  if(L&&u.s==='R')A.push(['Žukov: fuoco di massa',2]);if(e.s==='D'&&(t==='citta'||t==='forte')&&!L)B.push(['Weidling: casa per casa',1]);
  const ap=L?null:appoggio(g,e,da);if(ap)B.push(['Appoggio: '+TIPI[ap.t].n.toLowerCase(),2]);
  const va=TIPI[u.t].a[ce],vb=TIPI[e.t].a[cc];if(u.t==='ass'&&cu>1)A.push(['Addestrati agli isolati',2]);if(cc&&t==='campo')A.push(['Carri in campo aperto',3]);
  const somma=l=>Math.max(1,Math.min(14,l.reduce((a,x)=>a+x[1],0)));return{A,B,na:somma(A),nb:L&&G.dist(da,e.x)>gittata(e)||L&&!TIPI[e.t].l&&G.dist(da,e.x)>1?0:L&&!TIPI[e.t].l?somma(B):somma(B),va,vb,ap:ap?.id}}
const stima=c=>({a:c.nb*c.vb/6,e:c.na*c.va/6});
const fuga=(g,e,da)=>{const N=di(g,altro(e.s));return G.V[e.x].filter(b=>b>=0&&!su(g,b)&&!fiume(e.x,b)&&g.own[b]===e.s&&G.dist(b,da)>=G.dist(e.x,da)).map(b=>[b,N.filter(n=>G.dist(n.x,b)===1).length*2-TERRA[T[b]].d-G.dist(b,da)]).sort((a,b)=>a[1]-b[1])[0]?.[0]};
const togli=(g,u,k,ev)=>{const p=Math.min(u.f,k);u.f-=p;g.persi[u.s]+=p;if(u.f<=0){g.u=g.u.filter(x=>x!==u);ev.push({k:'distrutto',s:u.s,i:u.x,n:u.n,t:u.t})}return p};
function attacca(g,id,ide){const u=g.u.find(x=>x.id===id),e=g.u.find(x=>x.id===ide);if(!u||!e||g.fine||u.s!==g.q||!puo(g,u,e))return null;const D=rifornite(g,e.s),c=conto(g,u,e,u.x,rifornite(g,u.s),D),ev=[],da=[...Array(c.na)].map(()=>d6(g)),db=[...Array(c.nb)].map(()=>d6(g)),ha=da.filter(x=>x<=c.va).length,hb=db.filter(x=>x<=c.vb).length;
  u.at=1;u.tr=0;if(c.ap)g.u.find(x=>x.id===c.ap).so=1;const x0=e.x,o={c,da,db,u:u.id,e:e.id,i:u.x,j:x0,ev};
  o.pe=togli(g,e,ha,ev);o.pu=togli(g,u,hb,ev);if(TIPI[u.t].l&&e.tr>0&&ha)e.tr--;
  // chi difende cede se perde almeno 3 punti e più di chi attacca; dalle fortezze non ci si ritira
  if(e.f>0&&!TIPI[u.t].l&&o.pe>=4&&o.pe>o.pu&&T[e.x]!=='forte'){const b=fuga(g,e,u.x);if(b!==undefined){e.x=b;e.tr=0;ev.push({k:'ritirata',s:e.s,da:x0,a:b,n:e.n})}
    else if(!D.has(e.x)&&e.f<=4){const n=e.f;togli(g,e,n,[]);ev.push({k:'resa',s:e.s,i:x0,n:e.n})}else{const n=togli(g,e,2,ev);ev.push({k:'stretto',s:e.s,i:x0,n:e.n,p:n})}}
  else if(e.f>0&&!D.has(e.x)&&e.f<=2){togli(g,e,e.f,[]);ev.push({k:'resa',s:e.s,i:x0,n:e.n})}
  o.avanza=u.f>0&&!TIPI[u.t].l&&!su(g,x0)&&!fiume(u.x,x0);g.log.push({t:g.t,s:u.s,k:'lotta',i:x0,n:u.n,m:e.n,pu:o.pu,pe:o.pe});return o}
function avanza(g,id,i){const u=g.u.find(x=>x.id===id);if(!u||su(g,i)||!G.V[u.x].includes(i))return null;u.x=i;u.tr=0;u.mo=1;const ev=[];prendi(g,i,u.s,ev);return ev}
// ---------- aerei: una incursione a turno, solo con il cielo sereno ----------
const torri=(g,i)=>TORRI.filter(t=>G.dist(t,i)<=2&&su(g,t)?.s==='D').length;
const puoVolare=g=>g.q==='R'&&g.ae>0&&g.me==='sereno'&&!g.fine;
const dadiAerei=(g,e)=>Math.max(2,9-3*torri(g,e.x)-Math.ceil(TERRA[T[e.x]].d/2));
function incursione(g,ide){const e=g.u.find(x=>x.id===ide);if(!e||e.s!=='D'||!puoVolare(g))return null;g.ae=0;const n=dadiAerei(g,e),da=[...Array(n)].map(()=>d6(g)),h=da.filter(x=>x<=2).length,ev=[],j=e.x;if(e.tr&&h)e.tr--;const pe=togli(g,e,h,ev);g.log.push({t:g.t,s:'R',k:'aerei',i:j,m:e.n,pe});return{da,pe,j,ev,va:2}}
// ---------- fine turno ----------
const tenuti=(g,s)=>PUNTI.filter(p=>g.own[p.i]===s);
const valore=(g,s)=>tenuti(g,s).reduce((a,p)=>a+p.v,0);
const TOTALE=PUNTI.reduce((a,p)=>a+p.v,0),SERVE=8;
const presa=g=>g.own[PUNTI[0].i]==='R'&&valore(g,'R')>=SERVE;
function chiudi(g){const s=g.q,F=rifornite(g,s),ev=[],N=new Set(di(g,altro(s)).map(e=>e.x));
  for(const u of di(g,s)){const fermo=!u.mo&&!u.at,sotto=vicinoNemico(g,s,u.x,N);if(!u.mo&&!u.at||!u.mo&&TIPI[u.t].l)u.tr=Math.min(T[u.x]==='campo'?2:3,u.tr+(fermo?1:0));if(fermo&&F.has(u.x)&&u.f<10)u.f=Math.min(10,u.f+(sotto?1:2));if(!F.has(u.x)&&u.f>1&&g.t>1){u.f--;g.persi[s]++}u.mo=u.at=0}
  for(const u of di(g,altro(s)))u.so=0;for(const u of di(g,s))u.so=0;
  if(s==='R'){if(presa(g)){g.fine={v:'R',t:g.t};return ev}g.q='D';arriva(g,ev);return ev}
  if(g.t>=TURNI){g.fine={v:'D',t:g.t};return ev}g.t++;g.q='R';g.me=g.md;g.md=tempo(g);g.ae=1;arriva(g,ev);return ev}
// finché tiene la Cancelleria, la guarnigione richiama ogni giorno gli ultimi uomini validi in un punto ancora suo
function leva(g,ev){const P0=PUNTI.find(p=>p.n==='Cancelleria');if(g.t<2||g.t>8||g.own[P0.i]!=='D')return;const N=di(g,'R'),l=PUNTI.filter(p=>g.own[p.i]==='D').flatMap(p=>[p.i,...G.V[p.i]]).filter(i=>i>=0&&!su(g,i)&&g.own[i]==='D'&&T[i]!=='campo').map(i=>[i,Math.min(...N.map(e=>G.dist(e.x,i)))]).filter(x=>x[1]>1).sort((a,b)=>a[1]-b[1]||a[0]-b[0])[0];if(!l)return;
  const u=nuovo(g,['D','vol',l[0],LEVA,1,'Volkssturm, leva del '+(22+g.t>30?g.t-8:22+g.t)]);g.u.push(u);ev.push({k:'rinforzo',s:'D',i:l[0],n:u.n})}
const LEVA=7;
function arriva(g,ev){if(g.q==='D')leva(g,ev);for(const r of RINFORZI)if(r.t===g.t&&r.q[0]===g.q){const q=[...r.q];const l=[q[2],...G.entro(q[2],2)].find(i=>!su(g,i)&&(i===q[2]||g.own[i]===q[0]));if(l===undefined)continue;q[2]=l;const u=nuovo(g,q);g.u.push(u);prendi(g,l,u.s,ev);ev.push({k:'rinforzo',s:u.s,i:l,n:u.n})}}
// una partita letta da un file deve avere solo cose che esistono
function regge(x){try{const g=x.g,n=v=>Number.isInteger(v),due=s=>s==='R'||s==='D';if(g.v!==1||!due(x.io)||!n(g.s)||!n(g.t)||g.t<1||g.t>TURNI||!due(g.q)||!['fumo','sereno'].includes(g.me)||!['fumo','sereno'].includes(g.md)||!Array.isArray(g.log)||!n(g.persi.R)||!n(g.persi.D))return false;
  if(g.fine&&(!due(g.fine.v)||!n(g.fine.t)||!(g.fine.t>=1&&g.fine.t<=TURNI)))return false;if(!Array.isArray(g.own)||g.own.length!==G.n||!g.own.every(due)||!Array.isArray(g.u)||g.u.length>200)return false;const X=new Set(),I=new Set();
  for(const u of g.u){if(!due(u.s)||!Object.hasOwn(TIPI,u.t)||!n(u.x)||u.x<0||u.x>=G.n||!n(u.f)||u.f>10||!n(u.tr)||u.tr<0||u.tr>3||!n(u.id)||u.id>g.id||I.has(u.id)||typeof u.n!=='string')return false;I.add(u.id);if(u.f>0){if(X.has(u.x))return false;X.add(u.x)}}
  const c=JSON.parse(JSON.stringify(g));if(!c.fine){for(const u of di(c,c.q))raggio(c,u);chiudi(c)}return true}catch{return false}}
return{TIPI,G,T,TERRA,ACQUA,STRADE,PUNTI,TORRI,TURNI,lato,altro,caso,nuova,su,di,ponte,vede,nemici,rifornite,raggio,cammino,muovi,gittata,puo,conto,stima,attacca,avanza,torri,puoVolare,dadiAerei,incursione,tenuti,valore,TOTALE,presa,chiudi,regge,SERVE}}
