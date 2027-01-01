// Battaglia tattica: regole. Nessun disegno qui dentro; il caso viene solo dal seme della partita.
// m passi (un esagono ne costa 2, su strada 1), a dadi contro truppe e contro corazzati: colpisce con quel numero o meno; g gittata, v vista
export const TIPI={
 fan:{n:'Fanteria',m:4,a:[2,1],g:1,v:2},fuc:{n:'Fucilieri',m:4,a:[2,1],g:1,v:2},ass:{n:'Gruppi d’assalto',m:4,a:[2,2],g:1,v:2},par:{n:'Paracadutisti',m:4,a:[2,2],g:1,v:2},vol:{n:'Volkssturm',m:3,a:[1,2],g:1,v:2},
 car:{n:'Corazzati',m:8,a:[2,3],g:1,v:2,c:1},esp:{n:'Esploratori',m:10,a:[2,1],g:1,v:4},art:{n:'Artiglieria',m:4,a:[2,1],g:3,v:1,l:1},raz:{n:'Lanciarazzi',m:5,a:[2,1],g:2,v:1,l:1},mis:{n:'Batteria di missili',m:4,a:[1,1],g:1,v:2},
 gen:{n:'Genieri d’assalto',m:4,a:[2,2],g:1,v:2},bun:{n:'Casematte',m:0,a:[2,2],g:1,v:2},
 ali:{n:'Truppe da aliante',m:4,a:[2,3],g:1,v:2},pon:{n:'Genieri',m:6,a:[1,1],g:1,v:2},fla:{n:'Cannoni da 88',m:3,a:[2,4],g:1,v:2}};
// le regole applicate a una battaglia: B porta mappa, terreni, reparti, punti e giorni
export function motore(B){const {G,T,TERRA,ACQUA,STRADE,PUNTI,TORRI,SCHIERA,TURNI,FONTI,RISERVE,lato}=B,CIELO=B.CIELO||'R',RAID=B.RAID||1,raid=t=>typeof RAID==='function'?RAID(t):RAID;
const altro=s=>s==='R'?'D':'R';
const caso=g=>{g.s=(g.s+0x6D2B79F5)|0;let t=Math.imul(g.s^g.s>>>15,1|g.s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const d6=g=>1+Math.floor(caso(g)*6);
const nuovo=(g,[s,t,x,f,tr,n])=>({id:++g.id,s,t,x,f,tr,n,mo:0,at:0,so:0});
function nuova(seme=1){const g={v:1,s:seme|0,id:0,t:1,q:'R',u:[],own:[],pt:{},me:'sereno',md:'sereno',ae:raid(1),log:[],fine:null,persi:{R:0,D:0},ri:{R:0,D:0},nR:0,nD:0,mc:0,vi:[]};
  g.u=SCHIERA.map(q=>nuovo(g,q));const R=g.u.filter(u=>u.s==='R'),D=g.u.filter(u=>u.s==='D');
  const vic=(i,L)=>Math.min(...L.map(u=>G.dist(i,u.x)));for(let i=0;i<G.n;i++)g.own[i]=B.PROPRIE?.[i]||(vic(i,R)<vic(i,D)?'R':'D');if(B.PROPRIE)for(const u of g.u)g.own[u.x]=u.s;if(!B.SPIAGGE)for(const i of FONTI.R)if(!su(g,i))g.own[i]='R';for(const p of PUNTI)g.own[p.i]='D';
  g.me=B.meteo?.(1)||'sereno';g.md=tempo(g,2);g.ri.R=RISERVE.R.inizio||entrate(g,'R');if(PO){g.rp=[...B.ROTTI];g.vo=B.VOLI(1);g.br=[]}if(B.COLPI){g.co=B.COLPI;g.ae=raid_(g,1)}if(B.GALLERIE){g.ch=[];g.gp=0}return g}
// colpi contati per tutta la battaglia (navi)
const raid_=(g,t)=>Math.min(raid(t),g.co??99);
const tempo=(g,t)=>{const c=caso(g);return B.meteo?B.meteo(t):c<.36?'fumo':'sereno'};
const su=(g,i)=>g.u.find(u=>u.x===i&&u.f>0);
const di=(g,s)=>g.u.filter(u=>u.s===s&&u.f>0);
// dove i ponti possono saltare (B.PONTI) quelli rotti stanno in g.rp, e i mezzi (B.MEZZI) fuori strada non passano fiumi né polder
const PO=B.PONTI,ponte=(a,b,g)=>STRADE.has(lato(a,b))&&!g?.rp?.includes(lato(a,b)),fiume=(a,b,g)=>ACQUA.has(lato(a,b))&&!ponte(a,b,g),fonda=(u,a,b,g)=>!!PO&&B.MEZZI.has(u.t)&&!ponte(a,b,g)&&(!!TERRA[T[b]].pa||fiume(a,b,g));
// ---------- vista: ogni lato sa solo quello che vede ----------
function vede(g,s){const o=new Set();for(const u of di(g,s))for(const i of G.entro(u.x,Math.max(1,TIPI[u.t].v-(g.me==='fumo'&&TIPI[u.t].v>1?1:0))))o.add(i);return o}
const nemici=(g,s,V=vede(g,s))=>di(g,altro(s)).filter(u=>V.has(u.x));
// ---------- rifornimenti: collegato a una fonte passando solo per zone proprie ----------
function inonda(g,s){const o=new Set(),q=[];for(const i of FONTI[s])if(g.own[i]===s&&su(g,i)?.s!==altro(s)&&!g.ch?.includes(i)){o.add(i);q.push(i)}while(q.length){const a=q.pop();for(const b of G.V[a])if(b>=0&&!o.has(b)&&g.own[b]===s&&su(g,b)?.s!==altro(s)&&!(PO&&fiume(a,b,g))){o.add(b);q.push(b)}}return o}
// dove conta la strada (B.PONTI) la rete si chiede per ogni colpo: si rifà solo se sul campo è cambiato qualcosa
const RE={},orma=g=>{let a=7,b=11;const m=x=>{a=Math.imul(a^x,0x5bd1e995);a^=a>>>15;b=Math.imul(b+x,0x1b873593);b^=b>>>13};for(let i=0;i<g.own.length;i++)m(g.own[i]==='R'?i+1:0);for(const u of g.u)if(u.f>0)m(u.x*2+(u.s==='R'?1:0)+1e4);for(const k of g.rp)m(k+1e5);return a+':'+b},rete=PO?(g,s)=>{const h=orma(g);return RE[s]?.h===h?RE[s].o:(RE[s]={h,o:inonda(g,s)}).o}:inonda;
// chi è sceso dal cielo ha scorte per qualche turno, anche se è circondato
const rifornite=(g,s)=>{const o=PO?new Set(rete(g,s)):rete(g,s);if(PO)for(const u of g.u)if(u.s===s&&u.sc>0)o.add(u.x);return o};
// ---------- movimento ----------
const passo=(u,a,b,g)=>{if(TERRA[T[b]].x||fonda(u,a,b,g))return 999;if(fiume(a,b,g)||TERRA[T[a]].sab&&TIPI[u.t].c)return 99;if(STRADE.has(lato(a,b)))return 1;return u.t==='car'&&TERRA[T[b]].l?3:2};
// ordini contati: in certe battaglie solo alcuni reparti al giorno possono muovere (carburante, sorpresa). null = nessun limite
const ordini=(g,s=g.q)=>B.ordini?.(g,s)??null,contato=(g,u)=>{const o=ordini(g,u.s);return!!o&&(!o.t||o.t.includes(u.t))},fermo_=(g,u)=>!TIPI[u.t].m||contato(g,u)&&g.mc>=ordini(g,u.s).n;
const vicinoNemico=(g,s,i,N)=>G.V[i].some(j=>j>=0&&N.has(j));
// caselle raggiungibili: {casella:{r passi rimasti, da}}. Chi arriva accanto a un nemico visto si ferma; senza ponte un fiume chiede tutto il turno
function raggio(g,u,N=new Set(nemici(g,u.s).map(e=>e.x))){const o={[u.x]:{r:TIPI[u.t].m,da:-1}};if(u.mo||u.f<=0||fermo_(g,u))return o;const Q=[u.x];
  while(Q.length){let k=0;for(let j=1;j<Q.length;j++)if(o[Q[j]].r>o[Q[k]].r)k=j;const a=Q.splice(k,1)[0],r=o[a].r;if(a!==u.x&&vicinoNemico(g,u.s,a,N))continue;
    for(const b of G.V[a]){if(b<0||N.has(b))continue;let c=passo(u,a,b,g);if(c===99){if(a!==u.x)continue;c=r}const z=r-c;if(z<0||o[b]&&o[b].r>=z)continue;o[b]={r:z,da:a};if(z>0)Q.push(b)}}
  for(const i in o)if(+i!==u.x&&su(g,+i)?.s===u.s)delete o[i];return o}
function cammino(g,u,to){const r=raggio2(g,u);if(!r[to])return null;const p=[to];while(r[p[0]].da>=0)p.unshift(r[p[0]].da);return p}
const raggio2=(g,u)=>{const o=raggio({...g,u:g.u.map(e=>e.s===u.s&&e!==u?{...e,x:-9}:e)},u,new Set(nemici(g,u.s).map(e=>e.x)));return o};
const prendi=(g,i,s,ev)=>{if(g.own[i]===s)return;g.own[i]=s;const p=PUNTI.find(p=>p.i===i);if(p){g.log.push({t:g.t,s,k:'punto',n:p.n});ev?.push({k:'punto',s,p})}};
// muove; ritorna gli eventi, compreso l'incontro con un nemico che non si vedeva
function muovi(g,id,to){const u=g.u.find(e=>e.id===id);if(!u||u.s!==g.q||u.mo||u.f<=0||g.fine||to===u.x)return null;if(!raggio(g,u)[to])return null;const p=cammino(g,u,to);if(!p)return null;const ev=[],fatto=[u.x];
  for(const b of p.slice(1)){const q=su(g,b);if(q&&q.s!==u.s){ev.push({k:'agguato',i:b});break}fatto.push(b)}
  while(fatto.length>1&&su(g,fatto.at(-1)))fatto.pop();
  if(fatto.length>1){u.x=fatto.at(-1);u.tr=0;for(const b of fatto)prendi(g,b,u.s,ev)}if(contato(g,u))g.mc++;u.mo=1;return{ev,p:fatto}}
// ---------- battaglia ----------
const gittata=u=>TIPI[u.t].g;
const puo=(g,u,e,da=u.x)=>!u.at&&u.f>0&&e.f>0&&u.s!==e.s&&G.dist(da,e.x)<=gittata(u);
const appoggio=(g,e,da)=>di(g,e.s).find(a=>TIPI[a.t].l&&a!==e&&!a.so&&G.dist(a.x,da)<=gittata(a));
// dadi e soglie dei due lati, con le voci da mostrare prima di decidere
function conto(g,u,e,da=u.x,R=rifornite(g,u.s),D=rifornite(g,e.s)){const A=[['Forza',u.f]],B_=[['Forza',e.f]],L=TIPI[u.t].l,t=T[e.x],cu=TERRA[t].d,ce=TIPI[e.t].c?1:0,cc=TIPI[u.t].c?1:0;
  if(cu)A.push([TERRA[t].n,u.t==='raz'?-Math.ceil(cu/2):-cu]);if(e.tr)A.push([e.tr>1?e.tr+' trincee':'1 trincea',-e.tr]);
  if(!L&&fiume(da,e.x,g))A.push(['Attraversa il fiume',-3]);else if(!L&&ACQUA.has(lato(da,e.x)))A.push(['Assalto a un ponte',-1]);
  if(B.SALITA&&!L&&TERRA[t].su&&!TERRA[T[da]].su)A.push(['Attacco in salita',-B.SALITA]);
  if(!R.has(u.x))A.push(['Tagliato fuori',-3]);if(!D.has(e.x))B_.push(['Tagliato fuori',-3]);
  if(di(g,u.s).some(a=>a.t==='esp'&&a!==u&&G.dist(a.x,e.x)<=2))A.push(['Esploratori vicini',2]);
  const am=di(g,u.s).filter(a=>a!==u&&!TIPI[a.t].l&&G.dist(a.x,e.x)===1).length;if(!L&&am)A.push([am>1?'Attacco da più lati':'Un amico sul fianco',Math.min(2,am)]);
  B.doti({g,u,e,da,t,L,E:{ponte,rete,fonda}},A,B_);
  const ap=L?null:appoggio(g,e,da);if(ap)B_.push(['Appoggio: '+TIPI[ap.t].n.toLowerCase(),2]);
  const va=TIPI[u.t].a[ce],vb=TIPI[e.t].a[cc];if(u.t==='ass'&&cu>1)A.push(['Addestrati agli isolati',2]);if(cc&&t==='campo')A.push(['Carri in campo aperto',3]);
  const somma=l=>Math.max(1,Math.min(14,l.reduce((a,x)=>a+x[1],0)));return{A,B:B_,na:somma(A),nb:L&&G.dist(da,e.x)>gittata(e)||L&&!TIPI[e.t].l&&G.dist(da,e.x)>1?0:L&&!TIPI[e.t].l?somma(B_):somma(B_),va,vb,ap:ap?.id}}
const stima=c=>({a:c.nb*c.vb/6,e:c.na*c.va/6});
const fuga=(g,e,da)=>{const N=di(g,altro(e.s));return G.V[e.x].filter(b=>b>=0&&!su(g,b)&&!fiume(e.x,b,g)&&!fonda(e,e.x,b,g)&&g.own[b]===e.s&&G.dist(b,da)>=G.dist(e.x,da)).map(b=>[b,N.filter(n=>G.dist(n.x,b)===1).length*2-TERRA[T[b]].d-G.dist(b,da)]).sort((a,b)=>a[1]-b[1])[0]?.[0]};
const togli=(g,u,k,ev)=>{const p=Math.min(u.f,k);u.f-=p;g.persi[u.s]+=p;if(u.f<=0){g.u=g.u.filter(x=>x!==u);ev.push({k:'distrutto',s:u.s,i:u.x,n:u.n,t:u.t})}return p};
function attacca(g,id,ide){const u=g.u.find(x=>x.id===id),e=g.u.find(x=>x.id===ide);if(!u||!e||g.fine||u.s!==g.q||!puo(g,u,e))return null;const D=rifornite(g,e.s),c=conto(g,u,e,u.x,rifornite(g,u.s),D),ev=[],da=[...Array(c.na)].map(()=>d6(g)),db=[...Array(c.nb)].map(()=>d6(g)),ha=da.filter(x=>x<=c.va).length,hb=db.filter(x=>x<=c.vb).length;
  u.at=1;u.tr=0;if(c.ap)g.u.find(x=>x.id===c.ap).so=1;const x0=e.x,o={c,da,db,u:u.id,e:e.id,i:u.x,j:x0,ev};
  o.pe=togli(g,e,ha,ev);o.pu=togli(g,u,hb,ev);if(TIPI[u.t].l&&e.tr>0&&ha)e.tr--;
  // chi difende cede se perde almeno 3 punti e più di chi attacca; dalle fortezze non ci si ritira
  if(e.f>0&&!TIPI[u.t].l&&o.pe>=4&&o.pe>o.pu&&T[e.x]!=='forte'){const b=TIPI[e.t].m?fuga(g,e,u.x):undefined;if(b!==undefined){e.x=b;e.tr=0;ev.push({k:'ritirata',s:e.s,da:x0,a:b,n:e.n})}
    else if(!D.has(e.x)&&e.f<=4&&B.OLTRANZA!==e.s){const n=e.f;togli(g,e,n,[]);ev.push({k:'resa',s:e.s,i:x0,n:e.n})}else{const n=togli(g,e,2,ev);ev.push({k:'stretto',s:e.s,i:x0,n:e.n,p:n})}}
  else if(e.f>0&&!D.has(e.x)&&e.f<=2&&B.OLTRANZA!==e.s){togli(g,e,e.f,[]);ev.push({k:'resa',s:e.s,i:x0,n:e.n})}
  o.avanza=u.f>0&&!TIPI[u.t].l&&!su(g,x0)&&!fiume(u.x,x0,g)&&!fonda(u,u.x,x0,g);g.log.push({t:g.t,s:u.s,k:'lotta',i:x0,n:u.n,m:e.n,pu:o.pu,pe:o.pe});return o}
function avanza(g,id,i){const u=g.u.find(x=>x.id===id);if(!u||su(g,i)||!G.V[u.x].includes(i))return null;u.x=i;u.tr=0;u.mo=1;const ev=[];prendi(g,i,u.s,ev);return ev}
// ---------- aerei: una incursione a turno, solo con il cielo sereno ----------
const torri=(g,i)=>TORRI.filter(t=>G.dist(t,i)<=2&&su(g,t)?.s==='D').length;
// certe battaglie hanno le navi al posto degli aerei: colpiscono solo vicino alla costa
const puoVolare=g=>g.q===CIELO&&g.ae>0&&g.me==='sereno'&&!g.fine,coperto=(g,i)=>!!B.OMBRELLO&&di(g,altro(CIELO)).some(u=>u.t==='mis'&&G.dist(u.x,i)<=B.OMBRELLO),arriva=(i,g)=>(!B.TIRO||B.TIRO.has(i))&&!(g&&coperto(g,i));
const dadiAerei=(g,e)=>Math.max(2,(B.DADI||9)-3*torri(g,e.x)-Math.ceil(TERRA[T[e.x]].d/2));
function incursione(g,ide){const e=g.u.find(x=>x.id===ide);if(!e||e.s===CIELO||!puoVolare(g)||!arriva(e.x,g))return null;g.ae--;if(g.co)g.co--;const n=dadiAerei(g,e),da=[...Array(n)].map(()=>d6(g)),h=da.filter(x=>x<=2).length,ev=[],j=e.x;if(e.tr&&h)e.tr--;const pe=togli(g,e,h,ev);g.log.push({t:g.t,s:CIELO,k:'aerei',i:j,m:e.n,pe});return{da,pe,j,ev,va:2}}
// ---------- cambio di fronte: dove due fronti sono lontani, un reparto libero parte oggi e arriva al turno dopo ----------
const liberi=(g,s,k)=>B.INGRESSI[k].filter(i=>g.own[i]===s&&!su(g,i)&&!g.vi.some(v=>v.x===i)&&!G.V[i].some(j=>j>=0&&su(g,j)?.s===altro(s)));
const cambio=(g,u)=>u.s!==B.CAMBIO||u.s!==g.q||g.fine||u.mo||u.at||u.f<=0||fermo_(g,u)||G.V[u.x].some(j=>j>=0&&su(g,j)?.s===altro(u.s))||!rifornite(g,u.s).has(u.x)?[]:liberi(g,u.s,1-B.FRONTE(u.x));
function cambia(g,id,i){const u=g.u.find(e=>e.id===id);if(!u||!cambio(g,u).includes(i))return null;if(contato(g,u))g.mc++;g.u=g.u.filter(e=>e!==u);g.vi.push({...u,x:i,tr:0});return{n:u.n,i,t:u.t}}
// chi trova la strada occupata aspetta un altro turno
const giungi=(g,s,ev)=>{const r=g.vi;g.vi=[];const resta=[];for(const u of r){const L=liberi(g,s,B.FRONTE(u.x)),i=L.includes(u.x)?u.x:L.sort((a,b)=>G.dist(a,u.x)-G.dist(b,u.x)||a-b)[0];if(i===undefined){resta.push(u);continue}g.u.push({...u,x:i,mo:0,at:0,so:0});ev.push({k:'giunto',s,i,n:u.n})}g.vi=resta};
// ---------- gallerie: chi sta su un ingresso aperto riappare su un altro, libero, anche dietro il nemico. Genieri e corazzati fermi su un ingresso lo chiudono per sempre ----------
const sbocchi=(g,u)=>!B.GALLERIE||u.s!==B.TALPE||u.s!==g.q||g.fine||u.mo||u.f<=0||TIPI[u.t].l||TIPI[u.t].c||fermo_(g,u)||g.gp>=B.PASSAGGI||!B.GALLERIE.includes(u.x)||g.ch.includes(u.x)?[]:B.GALLERIE.filter(i=>i!==u.x&&!g.ch.includes(i)&&!su(g,i));
function sbuca(g,id,i){const u=g.u.find(e=>e.id===id);if(!u||!sbocchi(g,u).includes(i))return null;const da=u.x,ev=[];g.gp++;u.x=i;u.tr=0;u.mo=1;prendi(g,i,u.s,ev);return{n:u.n,da,i,ev}}
const sigilla=(g,s,ev)=>{for(const u of di(g,s))if(s!==B.TALPE&&(u.t==='gen'||TIPI[u.t].c)&&B.GALLERIE.includes(u.x)&&!g.ch.includes(u.x)){g.ch.push(u.x);ev.push({k:'chiusa',s,i:u.x,n:u.n})}};
const troppe=g=>!!B.TROPPE&&g.persi.R>=B.TROPPE;
// ---------- lanci, mine e ponti Bailey ----------
const CIELI=new Set(B.DALCIELO||[]),capo=(g,u,p)=>[p.a,p.b].some(i=>i===u.x||G.dist(i,u.x)===1&&su(g,i)?.s===u.s&&!fiume(u.x,i,g)),oltre=(p,i)=>p.a===i?p.b:p.a;
// dove si può scendere: terreno aperto e libero; gli alianti non si posano nei polder
const zone=(g,t)=>!g.vo||g.me!=='sereno'?[]:T.map((_,i)=>i).filter(i=>TERRA[T[i]].la&&!(t==='ali'&&TERRA[T[i]].pa)&&!su(g,i)&&!PUNTI.some(p=>p.i===i));
// dadi della contraerea (1-3 toglie 1) e probabilità su 6 di finire nella casella accanto
const rischio=(g,t,i,N=di(g,altro(g.q)))=>({d:N.reduce((a,e)=>a+(e.t==='fla'&&G.dist(e.x,i)<=2?2:G.dist(e.x,i)===1?1:0),0),v:t==='ali'||T[i]==='brughiera'?0:3});
function atterra(g,t,i){const r=rischio(g,t,i);let x=i;if(r.v&&d6(g)<=r.v){const V=G.V[i].filter(j=>j>=0&&!su(g,j)&&!PUNTI.some(p=>p.i===j));if(V.length)x=V[Math.floor(caso(g)*V.length)]}const p=[...Array(r.d)].filter(()=>d6(g)<=3).length+(TERRA[T[x]].la?0:1);return{v:i,x,p}}
// i tedeschi fanno saltare un ponte da uno dei due capi: più difficile se sull'altra riva c'è già un nemico. Le cariche si provano una volta sola (g.br)
const minabili=(g,u)=>!PO||u.s!=='D'||g.q!=='D'||g.fine||u.at||u.f<=0?[]:PO.filter(p=>p.m&&(p.a===u.x||p.b===u.x)&&!g.rp.includes(p.k)&&!g.br.includes(p.k)),soglia=(g,u,p)=>su(g,oltre(p,u.x))?.s==='R'?B.MINA[1]:B.MINA[0];
function brilla(g,id,k){const u=g.u.find(e=>e.id===id),p=u&&minabili(g,u).find(p=>p.k===k);if(!p)return null;const s=soglia(g,u,p),d=d6(g),ok=d>=s;u.at=1;g.br.push(k);if(ok)g.rp.push(k);g.log.push({t:g.t,s:'D',k:'mina',n:p.n,p:k,ok});return{d,s,ok,p,n:u.n}}
// i genieri lavorano un turno intero dalla riva, o da dietro se la riva è tenuta da un reparto amico: il ponte è pronto all'inizio del turno dopo, se sono ancora al loro posto
const gettabili=(g,u)=>!PO||u.t!=='pon'||u.s!==g.q||g.fine||u.at||u.f<=0?[]:PO.filter(p=>g.rp.includes(p.k)&&capo(g,u,p)&&!di(g,u.s).some(e=>e!==u&&e.ba===p.k));
function getta(g,id,k){const u=g.u.find(e=>e.id===id),p=u&&gettabili(g,u).find(p=>p.k===k);if(!p)return null;u.mo=u.at=1;u.ba=k;return p}
const finisci=(g,ev)=>{for(const u of di(g,'R')){if(u.ba&&g.rp.includes(u.ba)&&capo(g,u,PO.find(p=>p.k===u.ba))){g.rp=g.rp.filter(k=>k!==u.ba);g.log.push({t:g.t,s:'R',k:'bailey',p:u.ba});ev.push({k:'bailey',s:'R',i:u.x,p:PO.find(p=>p.k===u.ba)})}delete u.ba}};
// ---------- fine turno ----------
const tenuti=(g,s)=>PUNTI.filter(p=>g.own[p.i]===s);
const valore=(g,s)=>tenuti(g,s).reduce((a,p)=>a+p.v,0);
const TOTALE=PUNTI.reduce((a,p)=>a+p.v,0),SERVE=B.SERVE||0;
const presa=g=>B.presa?B.presa(g,E_):g.own[PUNTI[0].i]==='R'&&valore(g,'R')>=SERVE;
// zone vuote rimaste chiuse dietro il fronte: passano a chi le circonda
const pulisci=(g,s)=>{const e=altro(s),F=rifornite(g,e),V=new Set();for(let i=0;i<G.n;i++){if(g.own[i]!==e||V.has(i)||F.has(i))continue;const z=[i];V.add(i);for(const a of z)for(const b of G.V[a])if(b>=0&&g.own[b]===e&&!V.has(b)){V.add(b);z.push(b)}if(!z.some(a=>su(g,a)||PUNTI.some(p=>p.i===a)))for(const a of z)g.own[a]=s}};
function chiudi(g){if(B.PULISCE)pulisci(g,g.q);const s=g.q,F=rifornite(g,s),FR=PO&&rete(g,s),ev=[],N=new Set(di(g,altro(s)).map(e=>e.x));
  for(const u of di(g,s)){const fermo=!u.mo&&!u.at,sotto=vicinoNemico(g,s,u.x,N);if(!u.mo&&!u.at||!u.mo&&TIPI[u.t].l)u.tr=Math.min(T[u.x]==='campo'?2:3,u.tr+(fermo?B.SCAVA?.[s]||1:0));if(fermo&&(PO?FR:F).has(u.x)&&u.f<10)u.f=Math.min(10,u.f+(sotto?1:2));if(!F.has(u.x)&&u.f>1&&g.t>1){u.f--;g.persi[s]++}u.mo=u.at=0;if(PO){if(u.sc&&!--u.sc)delete u.sc;delete u.la}}
  for(const u of di(g,altro(s)))u.so=0;for(const u of di(g,s))u.so=0;
  if(B.GALLERIE){sigilla(g,s,ev);g.gp=0}if(!(s==='R'&&presa(g))&&troppe(g)){g.fine={v:'D',t:g.t};return ev}
  if(s==='R'){if(presa(g)){g.fine={v:'R',t:g.t};return ev}g.q='D';g.mc=0;if(CIELO==='D')g.ae=raid_(g,g.t);incassa(g);if(B.CAMBIO==='D'&&g.vi.length)giungi(g,'D',ev);return ev}
  if(PO)finisci(g,ev);if(g.t>=TURNI){g.fine={v:'D',t:g.t};return ev}g.t++;g.q='R';g.mc=0;g.me=g.md;g.md=tempo(g,g.t+1);if(CIELO==='R')g.ae=raid_(g,g.t);if(PO)g.vo=g.me==='sereno'?B.VOLI(g.t):0;incassa(g);return ev}
// ---------- riserve: ogni giorno arrivano rifornimenti, chi gioca sceglie quali reparti e in quale casella ----------
const entrate=(g,s)=>{const r=RISERVE[s];return r.base+Math.floor(tenuti(g,s).reduce((a,p)=>a+p.v,0)*r.punti)};
const incassa=g=>{if(g.t>1||g.q==='D')g.ri[g.q]=Math.min(RISERVE[g.q].max,g.ri[g.q]+entrate(g,g.q))};
// dove possono arrivare: caselle libere, collegate ai rifornimenti e lontane dai nemici
const porte=(g,s=g.q,F=rifornite(g,s),t='')=>{if(typeof F==='string'){t=F;F=rete(g,s)}if(s==='R'&&CIELI.has(t))return zone(g,t);if(RISERVE[s].porte)return RISERVE[s].porte(g,E_);const N=di(g,altro(s));return RISERVE[s].dove(g,E_).filter(i=>g.own[i]===s&&F.has(i)&&!su(g,i)&&!N.some(e=>G.dist(e.x,i)<2))};
const listino=s=>Object.entries(RISERVE[s].tipi).map(([t,[c,f,n]])=>({t,c,f,n}));
const compra=(g,t,i)=>{const s=g.q,v=RISERVE[s].tipi[t];if(!v||g.fine||g.ri[s]<v[0]||!(PO?porte(g,s,t):porte(g)).includes(i))return null;g.ri[s]-=v[0];const la=s==='R'&&CIELI.has(t)?atterra(g,t,i):null;if(la){i=la.x;la.p=Math.min(la.p,v[1]-2);g.vo--}const u=nuovo(g,[s,t,i,v[1],v[3]||0,la&&B.nome?.(g,t,i)||`${++g['n'+s]}ª riserva: ${v[2]}`]);if(la){u.f-=la.p;g.persi[s]+=la.p;u.sc=B.SCORTE;u.la=la;g.log.push({t:g.t,s,k:'lancio',z:i,a:t==='ali'?1:0})}u.mo=1;u.at=la?0:1;u.ar=g.t;g.u.push(u);prendi(g,i,s);return u};
// le partite salvate prima delle riserve
const adatta=g=>{g.ri??={R:0,D:0};g.nR??=0;g.nD??=0;g.mc??=0;g.vi??=[];return g};
// una partita letta da un file deve avere solo cose che esistono
function regge(x){try{const g=x.g,n=v=>Number.isInteger(v),due=s=>s==='R'||s==='D';if(g.v!==1||!due(x.io)||!n(g.s)||!n(g.t)||g.t<1||g.t>TURNI||!due(g.q)||!['fumo','sereno'].includes(g.me)||!['fumo','sereno'].includes(g.md)||!Array.isArray(g.log)||!n(g.persi.R)||!n(g.persi.D))return false;
  if(g.fine&&(!due(g.fine.v)||!n(g.fine.t)||!(g.fine.t>=1&&g.fine.t<=TURNI)))return false;if(!Array.isArray(g.own)||g.own.length!==G.n||!g.own.every((o,i)=>due(o)||o==='M'&&TERRA[T[i]].x)||!Array.isArray(g.u)||g.u.length>200)return false;const X=new Set(),I=new Set();
  for(const u of g.u){if(!due(u.s)||!Object.hasOwn(TIPI,u.t)||!n(u.x)||u.x<0||u.x>=G.n||!n(u.f)||u.f>10||!n(u.tr)||u.tr<0||u.tr>3||!n(u.id)||u.id>g.id||I.has(u.id)||typeof u.n!=='string')return false;I.add(u.id);if(u.f>0){if(X.has(u.x))return false;X.add(u.x)}}
  if(B.GALLERIE&&(!Array.isArray(g.ch)||!g.ch.every(i=>B.GALLERIE.includes(i))||!n(g.gp)||g.gp<0||g.u.some(u=>TERRA[T[u.x]]?.x))||B.COLPI&&!(n(g.co)&&g.co>=0&&g.co<=B.COLPI))return false;const c=JSON.parse(JSON.stringify(adatta(g)));if(!Array.isArray(c.vi)||c.vi.length&&!B.CAMBIO||c.vi.length>40||!c.vi.every(u=>u&&u.s===B.CAMBIO&&Object.hasOwn(TIPI,u.t)&&B.INGRESSI.some(L=>L.includes(u.x))&&n(u.f)&&u.f>0&&u.f<=10&&u.tr===0&&n(u.id)&&u.id<=c.id&&!I.has(u.id)&&I.add(u.id)&&typeof u.n==='string'))return false;if(PO&&(!Array.isArray(c.rp)||!c.rp.every(k=>PO.some(p=>p.k===k))||new Set(c.rp).size!==c.rp.length||!Array.isArray(c.br)||!c.br.every(n)||!n(c.vo)||c.vo<0||c.vo>9||!c.u.every(u=>u.sc===undefined||n(u.sc)&&u.sc>0&&u.sc<=B.SCORTE)))return false;if(![c.ri.R,c.ri.D,c.nR,c.nD,c.mc,c.ae].every(k=>n(k)&&k>=0&&k<999))return false;if(!c.fine){for(const u of di(c,c.q))raggio(c,u);chiudi(c)}return true}catch{return false}}
const E_={GALLERIE:B.GALLERIE,sbocchi,sbuca,CHIAVI:new Set(B.CHIAVI||[]),TIPI,G,T,TERRA,ACQUA,STRADE,PUNTI,TORRI,TURNI,lato,altro,caso,nuova,su,di,ponte,fiume,vede,nemici,rifornite,rete,fonda,CIELI,PONTI:PO,rischio,minabili,soglia,brilla,gettabili,getta,raggio,cammino,muovi,gittata,puo,conto,stima,attacca,avanza,torri,puoVolare,arriva,coperto,PIANI:B.PIANI,CAMBIO:B.CAMBIO,FRONTE:B.FRONTE,cambio,cambia,raid,dadiAerei,incursione,tenuti,valore,TOTALE,presa,chiudi,regge,SERVE,CIELO,ordini,fermo:fermo_,entrate,porte,listino,compra,adatta};return E_}
