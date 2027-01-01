// Trofei, metalli delle medaglie ed equipaggiamento. Solo aspetto: nessuna regola, costo o dado cambia.
// Un premio è aperto se la sua condizione è vera sulla carriera: non esiste un elenco salvato che possa andare fuori passo.
import {NAT} from '../data.js';import {SCEN,TATTICHE,EPOCHE} from '../modes.js';
const LV={easy:1,norm:2,hard:3},METE=['vc','cap','eco','lim','sera'],ha=(o,k)=>Object.hasOwn(o,k),n_=o=>Object.keys(o||{}).length,S_=r=>Object.values(r||{});
const int=(x,max)=>Number.isInteger(x)&&x>0?Math.min(x,max):0,og=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
// si accettano chiavi dalla forma giusta anche se qui non si conoscono (le situazioni della sfida, per esempio): scartarle cancellerebbe progressi
const chiave=k=>/^\w{1,16}$/.test(k)&&!k.startsWith('__'),mappa=(x,ok,max)=>{const o={};let n=0;for(const k in og(x))if(ha(x,k)&&ok(k)&&int(x[k],max)&&n++<240)o[k]=int(x[k],max);return o};
export const vuota=()=>({g:0,p:0,v:0,w:{},n:{},s:{},m:{},l:{},b:{},x:{},o:{},d:{},sd:{},k:{na:0,ae:0,di:0,mp:0},am:0,sq:0,sc:0,lr:0,u:[]});
const BAND=['tut','hard','fast','parola','doppio','rivincita','insieme'];
// l: livello migliore vinto (1–3) · b: parti con cui si è vinto (1 AX, 2 AL, 3 tutte e due) · x: perse · o: obiettivi · d: dadi · sd: situazioni della sfida · k: navi, aerei, difese, vittorie con meno perdite
export function pulita(c0){const c=og(c0),o=vuota();
  o.g=int(c.g,1e7);o.p=int(c.p,1e5);o.v=int(c.v,1e5);if(int(c.tb,1e5))o.tb=int(c.tb,1e5);for(const k of BAND)if(c[k])o[k]=1;
  o.w=mappa(c.w,chiave,1);o.n=mappa(c.n,k=>chiave(k)&&k!=='NEU',1);o.s=mappa(c.s,k=>k==='AX'||k==='AL',1);o.m=mappa(c.m,chiave,3);
  // carriera nata prima dei metalli: il livello non era scritto, vale Veterano, quello di partenza del gioco
  if(c.l===undefined){for(const k in o.w)o.l[k]=2;if(o.hard&&n_(o.w)===1)o.l[Object.keys(o.w)[0]]=3}else{o.l=mappa(c.l,k=>chiave(k)&&!!o.w[k],3);for(const k in o.w)o.l[k]=o.l[k]||1}
  o.b=mappa(c.b,k=>chiave(k)&&!!o.w[k],3);o.x=mappa(c.x,chiave,1);o.o=mappa(c.o,k=>METE.includes(k),1);o.d=mappa(c.d,k=>k==='d6'||k==='dcol',1);o.sd=mappa(c.sd,chiave,1);
  const q=og(c.k);for(const k in o.k)o.k[k]=int(q[k],99999);o.am=c.am===undefined?(o.insieme?1:0):int(c.am,99999);for(const k of['sq','sc','lr'])o[k]=c[k]?1:0;
  o.u=(Array.isArray(c.u)?c.u:[]).filter(x=>typeof x==='string'&&/^\w{4,24}$/.test(x)).slice(-40);return o}
// dal risultato di una partita ai conti. e: {id,won,scen,lv,vic,dadi,lato,ia,due,altri,amico,persi:[miei,nemici],sta,al}. La stessa partita finita due volte non somma due volte
export function segna(c,e){const visto=!!e.id&&c.u.includes(e.id);if(e.id&&!visto)c.u=[...c.u,e.id].slice(-40);const k=e.scen;
  if(!visto){for(const[a,b]of[['navi','na'],['aerei','ae'],['difese','di']])c.k[b]=Math.min(99999,c.k[b]+int(e.sta?.[a],999));if(e.altri)c.am++}
  if(!e.won){if(!e.due)c.x[k]=1;return c}
  c.l[k]=Math.max(c.l[k]||0,e.ia&&!e.due?LV[e.lv]||1:1);if(!e.due){c.b[k]=(c.b[k]||0)|(e.lato==='AX'?1:2);if(c.x[k])c.sc=1;if(!visto&&e.persi&&e.persi[0]<e.persi[1])c.k.mp++;if(e.amico)c.sq=1}
  if(METE.includes(e.vic))c.o[e.vic]=1;if(e.dadi)c.d[e.dadi]=1;if(k==='fredda'&&e.al>=4)c.lr=1;return c}
// partita strategica: tutto quello che serve sta già nello stato finale. Sulle nazioni del dispositivo, non su quelle degli altri
export function daPartita(ev){const g=ev.g,io=ev.io,lati=new Set(io.map(n=>NAT[n]?.s)),lato=NAT[io[0]]?.s,N=g.nat,P=[0,0];for(const n in g.loss||{})if(NAT[n])P[NAT[n].s===lato?0:1]+=g.loss[n]|0;
  const sta=ev.sta||{};if(!ev.sta)for(const n of io)for(const k of['navi','aerei','difese'])sta[k]=(sta[k]||0)+(g.sta?.[n]?.[k]|0);
  return{id:g.cfg.pid,won:ev.won,scen:g.cfg.scen,lv:g.cfg.lv||'norm',vic:g.cfg.victory,dadi:g.cfg.combat,lato,due:lati.size>1,ia:!N||Object.keys(N).some(n=>N[n].ai&&NAT[n]?.s!==lato),altri:ev.altri,amico:!!N&&Object.keys(N).some(n=>!N[n].ai&&!io.includes(n)&&NAT[n]?.s===lato),persi:g.loss?P:null,sta,al:g.sp?.def?.v}}
// ---------- trofei ----------
const OGNI=()=>[...Object.keys(SCEN).filter(k=>!SCEN[k].sfida),...Object.keys(TATTICHE)],liv=(c,q)=>OGNI().filter(k=>c.l[k]>=q).length,fra=(c,L)=>L.filter(k=>c.w[k]).length,EP=e=>[...e.s,...(e.t||[])];
// nome, come si ottiene, premio [gruppo, voce], avanzamento [fatto, serve]; se: segreto; am: solo con gli amici
export const TROFEI={
  primo:['Primo rapporto','Finisci una partita, anche se la perdi.',['dadi','ottone'],c=>[c.p,1]],
  gavetta:['Fatta la gavetta','Diventa Maggiore.',['mimetica','bosco'],c=>[c.g,400]],
  sponde:['Le due sponde','Vinci la stessa battaglia da una parte e poi dall’altra.',['cornice','ottone'],c=>[Math.max(0,...S_(c.b).map(x=>x===3?2:1)),2]],
  dadi:['Numeri e colori','Vinci una partita con i dadi numerati e una con quelli colorati.',['dadi','bachelite'],c=>[n_(c.d),2]],
  strade:['Tre strade','Vinci con tre obiettivi diversi, scelti in «Nuova partita».',['sfondo','tenda'],c=>[n_(c.o),3]],
  epoche:['Tre epoche','Vinci una battaglia in tre epoche diverse del menu.',['sfondo','ottone'],c=>[S_(EPOCHE).filter(e=>EP(e).some(k=>c.w[k])).length,3]],
  atlante:['Giro d’orizzonte','Vinci su 6 mappe diverse, a esagoni o no.',['cornice','alloro'],c=>[fra(c,OGNI()),6]],
  deserto:['Dal deserto all’isola','Vinci a El Alamein e in Sicilia.',['mimetica','deserto'],c=>[fra(c,['alamein','sicilia']),2]],
  trincee:['Fango e filo spinato','Vinci tre battaglie della Grande Guerra.',['dadi','pietra'],c=>[fra(c,EP(EPOCHE.gg)),3]],
  est:['Dal Volga alla Sprea','Vinci Fronte orientale, Stalingrado e Berlino.',['mimetica','inverno'],c=>[fra(c,['east','stalingrado','berlino']),3]],
  blocchi:['Oltre la cortina','Vinci 3 battaglie dell’epoca Guerra fredda.',['dadi','acciaio'],c=>[fra(c,EP(EPOCHE.gf)),3]],
  misura:['Senza sprechi','Vinci 4 partite in cui la tua parte perde meno del nemico.',['dadi','avorio'],c=>[c.k.mp,4]],
  difesa:['Di qui non si passa','Respingi 15 attacchi, sommando le partite.',['cornice','corda'],c=>[c.k.di,15]],
  mare:['Mare aperto','Affonda 20 navi, sommando le partite.',['mimetica','dazzle'],c=>[c.k.na,20]],
  cielo:['Cielo sgombro','Abbatti 30 aerei, sommando le partite.',['dorso','cielo'],c=>[c.k.ae,30]],
  veterani:['Alla pari','Vinci 5 battaglie diverse al livello Veterano o più alto.',['sfondo','plancia'],c=>[liv(c,2),5]],
  stratega:['Scacco allo Stratega','Vinci 3 battaglie diverse al livello Stratega.',['cornice','oro'],c=>[liv(c,3),3]],
  missioni:['Cinque missioni','Supera 5 situazioni diverse della sfida del giorno, anche in giorni lontani.',['timbro','posta'],c=>[n_(c.sd),5]],
  tavolata:['Posto fisso','Finisci 3 partite con altri giocatori.',['titolo','compagnia'],c=>[c.am,3],{am:1}],
  squadra:['Gioco di squadra','Vinci dalla stessa parte di un altro giocatore.',['titolo','spalla'],c=>[c.sq,1],{am:1}],
  seconda:['Seconda occasione','Vinci una battaglia che avevi perso.',['titolo','mai'],c=>[c.sc,1],{se:1}],
  linea:['Linea rossa','Vinci la guerra fredda del 1962 con l’allarme atomico a 4 o 5.',['titolo','filo'],c=>[c.lr,1],{se:1}]};
export const vinti=c=>Object.keys(TROFEI).filter(k=>{const[a,b]=TROFEI[k][3](c);return a>=b});
// ---------- metalli: 0 non vinta, 1 bronzo, 2 argento, 3 oro ----------
export const SC={giungla:'viet',parallelo:'corea',trincea:'1914',disgelo:'fredda',spiaggia:'normandia',vulcano:'sicilia',sabbia:'alamein',isole:'falkland',argine:'caporetto',tenaglia:'stalingrado',macerie:'berlino',nebbia:'ardenne',alture:'gallipoli',ponte:'midway',duefronti:'kippur',corridoio:'arnhem',fila:'jutland',sottoterra:'iwojima',
  elmo:'grecia',nodo:'alessandro',elefante:'roma',drakkar:'vichinghi',rosa:'rose',torii:'samurai',bicorno:'napoleone',casa:'secessione',pallone:'prussia',blindato:'russia',sci:'inverno',pagoda:'asia48',drago:'fantasy',provetta:'zombi',pianeta:'pianeti'};
const mondi=()=>Object.keys(SCEN).filter(k=>!SCEN[k].sfida),SOGLIE={vittoria:[c=>c.v,()=>[1,10,25],'vittorie'],mondo:[c=>fra(c,mondi()),()=>[6,12,16],'scenari'],maestro:[c=>Math.max(liv(c,3),c.hard?1:0),()=>[1,3,6],'battaglie'],tre:[(c,r)=>S_(r).filter(x=>x.st===3).length,()=>[1,5,15],'sfide'],veterano:[(c,r)=>S_(r).filter(x=>x.st).length,()=>[15,30,60],'sfide'],
  sette:[c=>Object.keys(c.n).filter(n=>ha(NAT,n)).length,()=>[7,15,25],'nazioni']};
export const UNICHE=['battesimo','fronti','lampo','parola','doppio','rivincita','compagnia','settimana'];
export function metallo(id,c,r={},base=()=>false){let t=0;if(SC[id])t=c.w[SC[id]]?c.l[SC[id]]||1:0;else if(id==='sette')t=base()?1+SOGLIE.sette[1]().slice(1).filter(x=>SOGLIE.sette[0](c)>=x).length:0;else if(SOGLIE[id])t=SOGLIE[id][1]().filter(x=>SOGLIE[id][0](c,r)>=x).length;else t=base()?1:0;return Math.max(t,c.m[id]||0)}
// ripiani della bacheca: le imprese, poi le guerre di ogni epoca nell’ordine del menu
export const RIPIANI=()=>{const d=k=>Object.entries(EPOCHE).find(([,e])=>EP(e).includes(SC[k]))?.[0],o=Object.fromEntries([['imprese',[]],...Object.keys(EPOCHE).map(e=>[e,[]])]);return[o,k=>o[d(k)||'imprese'].push(k),k=>k==='imprese'?'Imprese':EPOCHE[k].n]};
// che cosa manca al metallo dopo: {l:livello} oppure [fatto, serve, che cosa]
export function manca(id,c,r,t){if(t>2||t<1||UNICHE.includes(id))return null;if(SC[id])return{l:t+1};const[f,s,u]=SOGLIE[id];return[f(c,r),s()[t],u]}
// ---------- equipaggiamento ----------
export const CORREDO={dadi:['Dadi',{classico:'Classici',ottone:'Ottone',pietra:'Pietra',avorio:'Color avorio',bachelite:'Bachelite',acciaio:'Acciaio'}],mimetica:['Mimetica',{nessuna:'Nessuna',bosco:'Bosco',deserto:'Deserto',inverno:'Inverno',dazzle:'Navi a strisce'}],cornice:['Cornice del ritratto',{semplice:'Semplice',ottone:'Ottone',corda:'Corda',alloro:'Alloro',oro:'Oro'}],sfondo:['Sfondo della bacheca',{legno:'Legno',ottone:'Ottone',tenda:'Tenda da campo',plancia:'Plancia di comando'}],titolo:['Titolo',{no:'Nessuno',compagnia:'Buona compagnia',spalla:'Spalla a spalla',mai:'Mai dire mai',filo:'Filo diretto'}],timbro:['Prima pagina',{no:'Senza timbro',posta:'Timbro postale'}],dorso:['Retro delle carte',{no:'Classico',cielo:'Color cielo'}]};
export const DA={};for(const k in TROFEI){const[q,v]=TROFEI[k][2];DA[q+'.'+v]=k}
export const base=()=>Object.fromEntries(Object.keys(CORREDO).map(k=>[k,Object.keys(CORREDO[k][1])[0]]));
export const pulito=x=>{const o=base();for(const k in o)if(typeof og(x)[k]==='string'&&ha(CORREDO[k][1],x[k]))o[k]=x[k];return o};
export const aperto=(c,q,v)=>{const t=DA[q+'.'+v];if(!t)return true;const[a,b]=TROFEI[t][3](c);return a>=b};
// ciò che si vede davvero: se un premio è chiuso si torna alla base, senza cancellare la scelta
export const inUso=(x,c)=>{const o=pulito(x),b=base();for(const k in o)if(!aperto(c,k,o[k]))o[k]=b[k];return o};
