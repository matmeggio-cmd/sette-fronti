// Carriera del giocatore: gloria, gradi e onorificenze. Vive solo sul dispositivo; non cambia le regole.
import {ORDER,NAT,teatroDi} from './data.js';import {TEATRI} from './teatri.js';import * as P from './premi/premi.js';import {SCEN} from './modes.js';
export const GRADI=[[0,'Sottotenente'],[80,'Tenente'],[200,'Capitano'],[400,'Maggiore'],[700,'Colonnello'],[1100,'Generale di brigata'],[1700,'Generale di divisione'],[2600,'Generale d’armata'],[4000,'Maresciallo']];
const n_=o=>Object.keys(o||{}).length,sc=()=>Object.keys(SCEN);
// id: nome, come si ottiene, nastro, simbolo, avanzamento [fatto, serve]
export const MED={
  battesimo:['Battesimo del fuoco','Completa la prima battaglia guidata',['#c9ae7a','#a8443b','#c9ae7a'],'dado',c=>[c.tut?1:0,1]],
  vittoria:['Prima vittoria','Vinci una partita',['#a8443b','#f4e9cf','#a8443b'],'alloro',c=>[c.v,1]],
  fronti:['Da entrambe le parti','Vinci con l’Asse e con gli Alleati',['#5b3340','#f4e9cf','#254a63'],'spade',c=>[n_(c.s),2]],
  sette:['Sette bandiere','Vinci almeno una volta con ogni nazione',['#4f8c5c','#dcbb3d','#4f8c5c'],'stella',c=>[TEATRI.ww.ord.filter(n=>c.n[n]).length,7]],
  giungla:['Oltre la giungla','Vinci in Vietnam',['#3f7350','#dcbb3d','#3f7350'],'elica',c=>[c.w.viet?1:0,1]],
  parallelo:['Trentottesimo parallelo','Vinci in Corea',['#5b86b8','#f4e9cf','#a8443b'],'parallelo',c=>[c.w.corea?1:0,1]],
  trincea:['Fuori dalla trincea','Vinci la Grande Guerra',['#7a6a4a','#f4e9cf','#66707f'],'filo',c=>[c.w['1914']?1:0,1]],
  disgelo:['Disgelo','Vinci la guerra fredda del 1962',['#4f7fb0','#f4e9cf','#a8443b'],'cristallo',c=>[c.w.fredda?1:0,1]],
  spiaggia:['Testa di ponte','Vinci in Normandia',['#c9ae7a','#254a63','#4f8c5c'],'onde',c=>[c.w.normandia?1:0,1]],
  vulcano:['Sotto il vulcano','Vinci in Sicilia',['#4c4a45','#c9532e','#f2dcae'],'etna',c=>[c.w.sicilia?1:0,1]],
  sabbia:['Oltre la sabbia','Vinci a El Alamein',['#a8553f','#f2dcae','#3a6468'],'palma',c=>[c.w.alamein?1:0,1]],
  isole:['In capo all’Atlantico','Vinci alle Falkland/Malvine',['#c3a04e','#eef3f4','#5f8f63'],'ancora',c=>[c.w.falkland?1:0,1]],
  argine:['L’ultimo fiume','Vinci a Caporetto e sul Piave',['#5a9a76','#eef3f4','#b98a8a'],'fiume',c=>[c.w.caporetto?1:0,1]],
  tenaglia:['La tenaglia','Vinci a Stalingrado',['#a8443b','#eef3f4','#66707f'],'tenaglia',c=>[c.w.stalingrado?1:0,1]],
  macerie:['Casa per casa','Vinci a Berlino nel 1945',['#66707f','#f4e9cf','#a8443b'],'porta',c=>[c.w.berlino?1:0,1]],
  nebbia:['Natale nella neve','Vinci nelle Ardenne nel 1944',['#4f8c5c','#eef3f4','#66707f'],'abete',c=>[c.w.ardenne?1:0,1]],
  alture:['Sopra lo stretto','Vinci a Gallipoli nel 1915',['#a8803f','#eef3f4','#5f8038'],'collina',c=>[c.w.gallipoli?1:0,1]],
  ponte:['Il punto giusto','Vinci a Midway nel 1942',['#b8503a','#eef3f4','#3f6f9c'],'portaerei',c=>[c.w.midway?1:0,1]],
  fila:['In linea di fila','Vinci allo Jutland nel 1916',['#5c646b','#eef3f4','#2f5f8f'],'corazzata',c=>[c.w.jutland?1:0,1]],
  duefronti:['Due fronti','Vinci nella battaglia di Kippur del 1973',['#b0643a','#eef3f4','#2f6a96'],'bivio',c=>[c.w.kippur?1:0,1]],
  corridoio:['Paracadute sul Reno','Vinci ad Arnhem nel 1944',['#8a6a34','#eef3f4','#66707f'],'paracadute',c=>[c.w.arnhem?1:0,1]],
  sottoterra:['Sotto la cenere','Vinci a Iwo Jima nel 1945',['#55743f','#eef3f4','#a8473a'],'grotta',c=>[c.w.iwojima?1:0,1]],
  elmo:['Le Lunghe Mura','Vinci nella guerra tra Atene e Sparta',['#2f6fb0','#f4e9cf','#b0322a'],'elmo',c=>[c.w.grecia?1:0,1]],
  nodo:['Il nodo tagliato','Vinci nella guerra di Alessandro Magno',['#b8862b','#f4e9cf','#7c4a9c'],'nodo',c=>[c.w.alessandro?1:0,1]],
  elefante:['Elefanti nella neve','Vinci nella guerra tra Roma e Cartagine',['#b23a2e','#f4e9cf','#7d4a8c'],'elefante',c=>[c.w.roma?1:0,1]],
  drakkar:['Vento del Nord','Vinci nella guerra dei Vichinghi',['#b1483c','#eef3f4','#4c7aae'],'drakkar',c=>[c.w.vichinghi?1:0,1]],
  rosa:['Una rosa sola','Vinci nella Guerra delle due rose',['#b23a36','#f4e9cf','#b23a36'],'rosa',c=>[c.w.rose?1:0,1]],
  torii:['Autunno a Sekigahara','Vinci nel Giappone dei samurai',['#cf9a35','#17201f','#4a78b0'],'torii',c=>[c.w.samurai?1:0,1]],
  bicorno:['Il cappello a due punte','Vinci nelle guerre di Napoleone',['#3f63a8','#f4e9cf','#b9483d'],'bicorno',c=>[c.w.napoleone?1:0,1]],
  casa:['La casa divisa','Vinci nella guerra civile americana',['#3d5f9c','#eef3f4','#7c8187'],'casa',c=>[c.w.secessione?1:0,1]],
  pallone:['Il pallone di Parigi','Vinci nella guerra franco-prussiana',['#4a5f86','#dba451','#b9473c'],'pallone',c=>[c.w.prussia?1:0,1]],
  blindato:['Binari nella neve','Vinci nella guerra civile russa',['#b03a33','#eef3f4','#24908c'],'blindato',c=>[c.w.russia?1:0,1]],
  sci:['Centocinque giorni','Vinci nella Guerra d’inverno',['#4f86b8','#eef3f4','#a8443b'],'sci',c=>[c.w.inverno?1:0,1]],
  pagoda:['Oltre il Fiume Azzurro','Vinci in Asia nel 1948',['#a8443b','#dcbb3d','#4f7fb0'],'pagoda',c=>[c.w.asia48?1:0,1]],
  drago:['Il drago si è svegliato','Vinci nelle Terre di Aurenda',['#77589a','#c08a3e','#5c9a5a'],'drago',c=>[c.w.fantasy?1:0,1]],
  provetta:['L’ultima provetta','Vinci sull’isola del Brusio',['#8a5fb0','#eef3f4','#d98032'],'provetta',c=>[c.w.zombi?1:0,1]],
  pianeta:['La luce del Faro','Vinci tra i mondi del Faro',['#7d73c9','#17201f','#d9a441'],'pianeta',c=>[c.w.pianeti?1:0,1]],
  // sedici erano le guerre quando è nata: con le guerre nuove non diventa più difficile
  mondo:['Giro del mondo','Vinci in 16 scenari diversi',['#2f74c0','#f4e9cf','#2f74c0'],'globo',c=>[sc().filter(k=>c.w[k]).length,16]],
  maestro:['Contro i migliori','Vinci al livello più difficile',['#17201f','#d9a514','#17201f'],'corona',c=>[c.hard?1:0,1]],
  lampo:['Campagna lampo','Vinci entro 5 round',['#d9772f','#17201f','#d9772f'],'lampo',c=>[c.fast?1:0,1]],
  parola:['Parola d’onore','Rispetta un patto segreto fino in fondo',['#f4e9cf','#2f74c0','#f4e9cf'],'stretta',c=>[c.parola?1:0,1]],
  doppio:['Doppio gioco','Vinci una partita in cui hai tradito',['#66707f','#c42d22','#66707f'],'maschera',c=>[c.doppio?1:0,1]],
  rivincita:['Rivincita','Vinci dopo essere stato tradito',['#7f9d4b','#f4e9cf','#c42d22'],'scudo',c=>[c.rivincita?1:0,1]],
  compagnia:['Stesso tavolo','Finisci una partita con altri giocatori',['#dcbb3d','#254a63','#dcbb3d'],'tavolo',c=>[c.insieme?1:0,1]],
  tre:['Ordine perfetto','Ottieni 3 stelle in una sfida del giorno',['#d9a514','#f4e9cf','#d9a514'],'tre',(c,r)=>[Object.values(r).some(x=>x.st===3)?1:0,1]],
  settimana:['Una settimana al fronte','Gioca la sfida per 7 giorni di fila',['#4f8c5c','#f4e9cf','#a8443b'],'sole',(c,r)=>[Math.min(7,fila(r)),7]],
  veterano:['Veterano','Supera 15 sfide del giorno',['#a8443b','#17201f','#dcbb3d'],'bersaglio',(c,r)=>[Object.values(r).filter(x=>x.st).length,15]]};
// serie più lunga di giorni consecutivi
export function fila(r){let m=0,k=0,p=null;for(const d of Object.keys(r).map(Number).sort((a,b)=>a-b)){k=p===d-1?k+1:1;p=d;m=Math.max(m,k)}return m}
export const {vuota,pulita}=P;
// metallo di una medaglia: 0 non vinta, 1 bronzo, 2 argento, 3 oro
export const metallo=(id,c,r={})=>P.metallo(id,c,r,()=>{const[a,b]=MED[id][4](c,r);return a>=b});
export const grado=g=>{let k=0;while(k<GRADI.length-1&&g>=GRADI[k+1][0])k++;const a=GRADI[k],b=GRADI[k+1];return{k,n:a[1],su:b?.[1]||null,da:a[0],a:b?.[0]||null,q:b?(g-a[0])/(b[0]-a[0]):1}};
export const LIV={easy:.7,norm:1,hard:1.5};
// ev: {t:'fine',g,won,io:[nazioni],altri} | {t:'sfida',r,primo} | {t:'tut'}
export function registra(c0,ev,rec={}){const c=structuredClone(pulita(c0)),prima=grado(c.g),avanti=c.g,T0=P.vinti(c),M0=Object.fromEntries(Object.keys(MED).map(k=>[k,metallo(k,c,rec)]));
  if(ev.t==='tut'){if(!c.tut)c.g+=30;c.tut=1}
  if(ev.t==='sfida'&&ev.r.ok&&ev.id)c.sd[ev.id]=1;
  if(ev.t==='sfida'&&ev.primo)c.g+=Math.round(ev.r.tot/20)+(ev.r.ok?20:0);
  if(ev.t==='fine'){const g=ev.g,io=ev.io,lv=g.cfg.lv||'norm',rd=g.round-1,tr=g.trad||[];c.p++;c.g+=Math.round((ev.won?120:35)*(LIV[lv]||1));if(ev.altri)c.insieme=1;if(g.log.some(l=>(io.includes(l.p)||ev.remoto&&!l.p)&&/rispettato fino in fondo/.test(l.t)))c.parola=1;P.segna(c,P.daPartita(ev));
    if(ev.won){c.v++;c.w[g.cfg.scen]=1;for(const n of io)c.n[n]=1;if(teatroDi(io[0])==='ww')c.s[NAT[io[0]].s]=1;if(lv==='hard')c.hard=1;if(rd<=5&&g.cfg.victory!=='sera')c.fast=1;if(tr.some(t=>io.includes(t.n)))c.doppio=1;if(tr.some(t=>io.includes(t.v)))c.rivincita=1}}
  // battaglie tattiche: stessa gloria; tb le tiene fuori dal conto della guida «una regola alla volta»
  if(ev.t==='tattica'){c.p++;c.tb=(c.tb|0)+1;c.g+=Math.round((ev.won?120:35)*(LIV[ev.lv]||1));if(ev.won){c.v++;c.w[ev.k]=1;c.s[ev.s]=1;if(ev.lv==='hard')c.hard=1}P.segna(c,{id:ev.id,won:ev.won,scen:ev.k,lv:ev.lv,lato:ev.s,ia:1,persi:ev.persi})}
  const nuove=[],salite=[];for(const id in MED)if(!c.m[id]){const[a,b]=MED[id][4](c,rec);if(a>=b){c.m[id]=ev.d||1;c.g+=50;nuove.push(id)}}
  // un metallo più alto si festeggia solo se arriva in partita; quello scritto non scende mai
  for(const id in MED)if(c.m[id]){const t=metallo(id,c,rec);if(t>M0[id]&&M0[id]){c.g+=t===3?50:25;salite.push([id,t])}c.m[id]=Math.max(c.m[id],t)}
  const dopo=grado(c.g);return{c,piu:c.g-avanti,nuove,salite,trofei:P.vinti(c).filter(k=>!T0.includes(k)),su:dopo.k>prima.k?dopo.n:null}}
// ---------- disegni ----------
const st=(x,y,r,f,n=5,q=.45)=>`<path d="M${Array.from({length:n*2},(_,k)=>{const a=k*Math.PI/n-Math.PI/2,z=k%2?r*q:r;return`${(x+z*Math.cos(a)).toFixed(1)} ${(y+z*Math.sin(a)).toFixed(1)}`}).join('L')}Z" fill="${f}"/>`;
// controspallina: barre, poi stelle, poi stelle e fronde
export const mostrina=(k,c='')=>{const G='#e5c25a',bar=(n)=>Array.from({length:n},(_,j)=>`<rect x="13" y="${46-j*8}" width="22" height="4.500" rx="1" fill="${G}"/>`).join(''),s=n=>Array.from({length:n},(_,j)=>st(24,45-j*10,5.2,G)).join('');return`<svg class="mst ${c}" viewBox="0 0 48 64" aria-hidden="true"><path d="M8 60V16Q8 4 24 4Q40 4 40 16V60Z" fill="#7a2a24" stroke="#0c1f26" stroke-width="2.500"/><path d="M11.500 57V16.500Q11.500 7.500 24 7.500Q36.500 7.500 36.500 16.500V57Z" fill="none" stroke="${G}" stroke-width="1.200"/><circle cx="24" cy="13" r="2.600" fill="${G}"/>${k<3?bar(k+1):k<5?bar(1)+Array.from({length:k-2},(_,j)=>st(24,37-j*10,5.2,G)).join(''):k<8?s(k-4)+'<path d="M15 54Q24 59 33 54" stroke="#e5c25a" stroke-width="2" fill="none"/>':st(24,36,11,G,7,.55)+'<path d="M13 30Q9 46 24 54Q39 46 35 30" stroke="#e5c25a" stroke-width="2" fill="none"/>'}</svg>`};
