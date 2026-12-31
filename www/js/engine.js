// Motore di regole: nessuna dipendenza dall'interfaccia. Round a sette fasi con ordini segreti; due sistemi di combattimento:
// dadi colorati ('dcol') e dadi con i numeri ('d6').
import {MAP,R,IDS,ORDER,NAT,U,TYPES,ST,DIE,RES,RN,RATE,SETUP,VC,SIDE,uq,na,rg,nv,rv,Up,ZONES,sn,lst} from './data.js';
import {SCEN,setScenario,mods4,has,inPlay,goals,TECH,EVENTS,NUC,uranium,ALC,bids,SERA,seraH} from './modes.js';
import * as Z from './regole.js';import * as V from './trasporti.js';import {TH} from './data.js';import {ability,IND} from './indole.js';import * as C from './carte.js';import {morning,betrays,betray} from './patti.js';
export {inPlay};
// una fabbrica può spostarsi o nascere durante la guerra: g.fab corregge la mappa di partenza
export const ind=(g,i)=>g.fab&&i in g.fab?g.fab[i]:R[i].ind;
export const side=n=>NAT[n].s, foe=s=>s==='AX'?'AL':'AX';
const cl=o=>JSON.parse(JSON.stringify(o));
export const rnd=g=>{g.seed=(g.seed+0x6D2B79F5)|0;let t=Math.imul(g.seed^g.seed>>>15,1|g.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const d6=g=>1+Math.floor(rnd(g)*6), d12=g=>DIE[Math.floor(rnd(g)*12)];
export const log=(g,t,r,p)=>{g.log.push({r:g.round,t,reg:r,...(p?{p}:{})});if(g.log.length>400)g.log.shift()};

export function newGame({human=['GER','ITA'],combat='dcol',victory='cap',seed=Date.now()|0,scen='1942',mods={},lv='norm'}={}){
  mods=mods4(scen,mods);const sc=setScenario(scen),W0=!sc.th,pact=!!sc.pact,set=sc.set||SETUP;if(!sc.vc&&victory!=='sera')victory='cap';
  const g={v:3,round:1,phase:1,seed,cfg:{combat,victory,scen,lv,mods:{...mods}},pact,stalin:W0&&scen!=='1946',sino:W0&&scen!=='1946',peace:{...(sc.peace||{})},ev:'calmo',tech:{},nat:{},reg:{},order:sc.nat.slice(),log:[],over:null,landed:{},cf:{},raided:{}};
  for(const n of ORDER)g.nat[n]={ai:!human.includes(n),oil:0,iron:0,mat:0,stress:0,zone:0,medals:0,orders:[],bid:0,pref:'last',cas:{},alive:sc.nat.includes(n),build:{},traded:false};
  for(const i of IDS){const r=R[i];g.reg[i]={u:{}};if(!r.sea){const o=!inPlay(g,i)?'NEU':sc.own?.[i]||r.o;g.reg[i].own=o!=='NEU'&&!sc.nat.includes(o)?'NEU':o;g.reg[i].bomb=0;const d=sc.neu?.[i]||r.g;if(d&&g.reg[i].own==='NEU'&&inPlay(g,i))g.reg[i].u.NEU={...d}}}
  for(const n in sc.tre||{})RES.forEach((r,k)=>{g.nat[n][r]+=sc.tre[n][k]});
  for(const n in set)for(const i in set[n])g.reg[i].u[n]={...set[n][i]};
  for(const [n,i,u] of bids(scen,combat,{...mods,vic:victory}))for(const t in u)add(g,i,n,t,u[t]); // puntata: rinforzi iniziali che pareggiano lo scenario
  if(mods.nuc){g.nuk={};g.nuke={};for(const n of sc.nat)if(n!=='CHN')g.nuk[n]={m:NUC.lab.includes(n)?1:0,st:0,u:0,h:0,b:0};for(const i of NUC.hw)if(inPlay(g,i))g.reg[i].hw=1;
    if(scen==='1946'){Object.assign(g.nuk.USA,{st:NUC.stages,u:2,h:2});g.reg.usc.rea=1;g.reg.usc.hw=1;g.nuk.USSR.st=1}
    if(scen==='pac'){Object.assign(g.nuk.USA,{st:2,u:1,h:1});g.reg.usw.rea=1;g.reg.usw.hw=1;g.nuk.JAP.m=1;g.reg.cor.hw=1;g.reg.gia.hw=1}}
  V.salpa(g);C.start(g);Z.start(g);g.sv0=svSum(g);if(victory==='sera')g.sera={o:IDS.map(i=>{const o=g.reg[i].own;return!o||o==='NEU'?'-':side(o)==='AX'?'X':'L'}).join(''),h:seraH(scen,combat,mods)};g.loss={};g.hist=[];snap(g,0);return g;
}
const svSum=g=>{const c={AX:0,AL:0};for(const i of IDS){const o=g.reg[i].own;if(o&&o!=='NEU')c[side(o)]+=R[i].sv}return c};
// Serata breve: contano solo i territori presi e ancora in mano a fine round, più i punti di partenza dello scenario
export const presa=i=>R[i].sv+(R[i].vc?SERA.vc:0)+(R[i].cap?SERA.cap:0);
export const punti=g=>{const c={AX:g.sera?.h[0]|0,AL:g.sera?.h[1]|0};if(g.sera)IDS.forEach((i,k)=>{const o=g.reg[i].own;if(o&&o!=='NEU'&&(side(o)==='AX'?'X':'L')!==g.sera.o[k])c[side(o)]+=presa(i)});return c};
// Salvataggi della versione precedente
export const vecchio=t=>t?.replace(/"(osr|hre)":/g,(_,x)=>x==='osr'?'"mat":':'"alc":').replace(/"combat":"wr"/g,'"combat":"dcol"').replace(/città vittoria/g,'città chiave');
export function migrate(g){g.cfg.scen=g.cfg.scen||'1942';g.cfg.mods=g.cfg.mods||{};g.peace=g.peace||{};g.tech=g.tech||{};g.ev=g.ev||'calmo';setScenario(g.cfg.scen);g.sv0=g.sv0||svSum(g);if(g.v<3&&g.nuk){for(const n in g.nuk)if(g.nuk[n].st>=3)g.nuk[n].st=NUC.stages;for(const i in g.nuke)if(typeof g.nuke[i]==='string')g.nuke[i]={n:g.nuke[i],m:'T'};for(const n in g.nat)for(const o of g.nat[n].orders)if(o.nuke===1)o.nuke='T'}g.v=3;V.salpa(g);return g}
export const typesFor=(g,n)=>NAT[n].mil?['inf','art']:TYPES.filter(t=>t==='tra'?V.marina(g,n):TH().no?.includes(t)||NAT[n].no?.split(' ').includes(t)||(TH().dal?.[t]||0)>g.round?false:U[t].nuc?n==='USA'&&has(g,'nuc')&&(has(g,'tech')?!!g.tech.USA?.includes('hvb'):g.round>=3):U[t].sp===2?has(g,'alc')&&!!ALC.lim[n]?.[t]:!U[t].sp||has(g,'units'));
const atPeace=(g,n)=>!!g.peace?.[n];export {atPeace};
export function declareWar(g,n,t){if(!atPeace(g,t))return;delete g.peace[t];g.nat[n].stress+=2;log(g,`${Up(na(n))} ${nv(n,'dichiara','dichiarano')} guerra ${na(t,'a')}: +2 stress per chi attacca.`);if(t==='USSR'&&side(n)==='AX'&&has(g,'alc')){g.nat.USSR.oil+=2;g.nat.USSR.iron+=1;g.nat.USSR.mat+=2;log(g,'Mobilitazione sovietica: +5 risorse.')}}
// ---------- Interrogazioni ----------
export const units=(g,i,n)=>g.reg[i].u[n]||{};
export const add=(g,i,n,t,k)=>{const u=g.reg[i].u,o=u[n]||(u[n]={});o[t]=(o[t]||0)+k;if(o[t]<0)throw Error(`unità negative ${i} ${n} ${t}`);if(!o[t])delete o[t];if(!Object.keys(o).length)delete u[n]};
export const cnt=(o,k)=>{let s=0;for(const t in o)if(!k||U[t].k===k)s+=o[t];return s};
export const sideOf=(g,i,n)=>n==='NEU'?(g.reg[i].nside||null):side(n);
export const hostile=(g,a,b)=>{if(a==='NEU'||b==='NEU')return a!==b;if(side(a)===side(b)||atPeace(g,a)||atPeace(g,b))return false;if(g.pact&&((a==='USSR'&&b==='JAP')||(a==='JAP'&&b==='USSR')))return false;return true};
export const friendlyTerr=(g,n,i)=>{const o=g.reg[i].own;return !R[i].sea&&o!=='NEU'&&side(o)===side(n)&&g.nat[o].alive};
const foes=(g,i,n,k)=>{let s=0;for(const m in g.reg[i].u)if(m==='NEU'?!(g.reg[i].nside===side(n)):hostile(g,n,m))s+=cnt(g.reg[i].u[m],k);return s};
const mates=(g,i,n,k)=>{let s=0;for(const m in g.reg[i].u)if(m!=='NEU'&&side(m)===side(n))s+=cnt(g.reg[i].u[m],k);return s};
export {foes,mates};
export const embattled=(g,i)=>{const k=R[i].sea?'N':'L';const a=[0,0];for(const m in g.reg[i].u){const s=sideOf(g,i,m);if(s)a[s==='AX'?0:1]+=cnt(g.reg[i].u[m],k)}return a[0]>0&&a[1]>0&&!onlyPact(g,i)};
const onlyPact=(g,i)=>{const l=Object.keys(g.reg[i].u);return !l.some(a=>l.some(b=>a!=='NEU'&&b!=='NEU'&&hostile(g,a,b)))&&!l.includes('NEU')};
export const straitOpen=(g,s,z)=>z[2].every(t=>{const o=g.reg[t].own;return o!=='NEU'&&side(o)===s});
export const seaAdj=(g,s,i)=>{const o=R[i].adj.filter(j=>R[j].sea&&inPlay(g,j));for(const z of MAP.straits){if((z[0]===i||z[1]===i)&&inPlay(g,z[0])&&inPlay(g,z[1])&&straitOpen(g,s,z))o.push(z[0]===i?z[1]:z[0])}return o};
const airAdj=i=>{const o=[...R[i].adj];for(const z of MAP.straits){if(z[0]===i)o.push(z[1]);if(z[1]===i)o.push(z[0])}return o};
export const airReach=(i,d=2)=>{const o={[i]:0};let f=[i];for(let k=1;k<=d;k++){const nx=[];for(const a of f)for(const b of airAdj(a))if(!(b in o)){o[b]=k;nx.push(b)}f=nx}return o};
export const maxOrders=(g,n)=>g.cfg.mo||(NAT[n].max||9)-(g.nat[n].zone>=3?3:0)-Z.sorpresa(g,n);
const railOk=(g,n,i)=>friendlyTerr(g,n,i)&&!g.reg[i].bomb&&!C.sabotato(g,i)&&g.nat[g.reg[i].own].zone<2&&!R[i].isl;
export function railReach(g,n,from){ // la ferrovia non entra dove ci sono unità terrestri nemiche
  const o=new Set();if(MAP.th==='fa'||TH().senzaStrade||!railOk(g,n,from))return o;const q=[from];const seen=new Set(q);
  while(q.length){const a=q.shift();for(const b of R[a].adj){if(R[b].sea||seen.has(b)||!railOk(g,n,b)||foes(g,b,n,'L')||!allowed(g,n,b,'L'))continue;seen.add(b);o.add(b);q.push(b)}}
  return o}
// Patti e dottrina di Stalin
export function allowed(g,n,i,k){if(!inPlay(g,i))return false;if(!R[i].sea){const o=g.reg[i].own;if(o!=='NEU'&&side(o)!==side(n)&&(atPeace(g,n)||atPeace(g,o)||Z.fuoriTiro(g,n,i)))return false}
  if(R[i].sea)return k==='A'||!NAT[n].mil&&!(NAT[n].asciutta&&k==='L');const o=g.reg[i].own,w=R[i].w;
  if(g.pact&&((n==='USSR'&&o==='JAP')||(n==='JAP'&&o==='USSR')))return false;
  if(k==='L'){const ax=Object.keys(g.reg[i].u).some(m=>side(m)==='AX'&&cnt(g.reg[i].u[m],'L'));
    if(g.stalin&&(n==='UK'||n==='USA')&&w==='USSR'&&o==='USSR'&&!ax)return false;
    if(g.sino&&((n==='USSR'&&w==='CHN'&&o==='CHN')||(n==='CHN'&&w==='USSR'&&o==='USSR')))return false}
  return true}
// Destinazioni possibili di una categoria (al momento della pianificazione)
export function dests(g,n,from,k,u=null){const o={},S=R[from].sea;
  if(k==='A'){const far=u&&u.b29>0&&!Object.keys(u).some(t=>t!=='b29'&&u[t]>0);const d=airReach(from,(g.ev==='nebbia'?1:2)+(far?1:0)+C.volo(g,n,from)+Z.serbatoi(n));for(const i in d)if(d[i]&&inPlay(g,i)&&(R[i].sea||allowed(g,n,i,'A')))o[i]=d[i]===1?'volo':'volo '+d[i];return o}
  if(k==='N'||k==='T'){for(const a of seaAdj(g,side(n),from)){o[a]='mare';for(const b of seaAdj(g,side(n),a))if(b!==from&&!o[b])o[b]='mare 2'}if(k==='N'&&C.tre(g,n,u))for(const b in rotta3(g,n,from))if(!o[b])o[b]='mare 3';return o}
  if(S){for(const a of seaAdj(g,side(n),from)){o[a]='mare';for(const b of seaAdj(g,side(n),a))if(b!==from&&!o[b])o[b]='mare 2'}
    for(const a of R[from].adj)if(!R[a].sea&&allowed(g,n,a,'L'))o[a]='sbarco';return o}
  if(u&&special(g,n,from,u))for(const a in special(g,n,from,u))o[a]=special(g,n,from,u)[a];
  for(const a of railReach(g,n,from))o[a]='ferrovia';
  for(const a of R[from].adj)if(allowed(g,n,a,'L'))o[a]=R[a].sea?'imbarco':'terra';
  if(Z.traghetto(g,n,from,'qvil')&&(u?cnt(u):1)<=Z.posti(g,n))o.qvil='traghetto';
  if((u?cnt(u):1)<=Z.largaGalleria())for(const a of Z.gallerie(g,n,from))if(!o[a]&&allowed(g,n,a,'L'))o[a]='galleria';
  return o}
// rotte di tre mari, per la flotta veloce: nessuna nave nemica nei due mari di passaggio
function rotta3(g,n,from){const o={},S=side(n);for(const a of seaAdj(g,S,from))if(!foes(g,a,n,'N'))for(const b of seaAdj(g,S,a))if(b!==from&&!foes(g,b,n,'N'))for(const c of seaAdj(g,S,b))if(c!==from&&c!==a&&!o[c])o[c]=[from,a,b,c];return o}
// Sfondamento (corazzati e meccanizzati: 2 territori attraverso terra amica) e lancio dei paracadutisti
function special(g,n,from,u){const ts=Object.keys(u).filter(t=>u[t]>0);if(!ts.length||R[from].sea||!has(g,'units'))return null;const o={};
  if(ts.every(t=>t==='arm'||t==='mec'))for(const a of R[from].adj)if(!R[a].sea&&friendlyTerr(g,n,a)&&!foes(g,a,n,'L')&&allowed(g,n,a,'L'))for(const b of R[a].adj)if(b!==from&&!R[b].sea&&allowed(g,n,b,'L'))o[b]='sfondamento';
  if(ts.every(t=>t==='par')&&friendlyTerr(g,n,from)){const d=airReach(from,g.ev==='nebbia'?1:2);for(const b in d)if(d[b]&&!R[b].sea&&allowed(g,n,b,'L'))o[b]='lancio'}
  return o}
export const free=(g,n,i)=>{const u={...units(g,i,n)};for(const o of g.nat[n].orders)if(o.from===i)for(const t in o.u)u[t]=(u[t]||0)-o.u[t];for(const t in u)if(u[t]<=0)delete u[t];return u};
export function nukeErr(g,n,to,u){const z=g.nuk?.[n];if(!z||z.b-g.nat[n].orders.filter(o=>o.nuke).length<1)return 'Nessuna bomba disponibile';if(!(u.bmb>0||u.b29>0))return 'Serve un bombardiere';if(R[to].sea)return 'Solo su territori';const o=g.reg[to].own;if(o==='NEU'||side(o)===side(n))return 'Solo su territorio nemico';
  if((n==='UK'||n==='USA')&&!(NUC.home[o]||[]).includes(to))return 'Gli Alleati occidentali possono usarla solo sulla madrepatria nemica';if(mates(g,to,n,'L')||g.nat[n].orders.some(q=>q.to===to&&q.k==='L'))return 'Truppe amiche nella regione';return null}
export const nukeModes=(g,i)=>{const q=g.reg[i];return[...(Object.keys(q.u).some(n=>side(n)===side(q.own))?['T']:[]),...(ind(g,i)&&q.bomb<R[i].sv?['I']:[]),...(q.rea||q.hw?['F']:[])]};
export function addOrder(g,n,from,to,u,nuke=false){if(nuke===true)nuke='T';const ts=Object.keys(u).filter(t=>u[t]>0);if(!ts.length)return 'Nessuna unità scelta';const k=U[ts[0]].k;
  if(ts.some(t=>U[t].k!==k))return 'Un ordine può muovere una sola categoria: terra, aria, navi da guerra o trasporti';
  if(u.bun)return 'I bunker non si muovono';const N=g.nat[n];if(N.orders.length>=maxOrders(g,n))return 'Ordini esauriti per questo round';
  if(ts.reduce((a,t)=>a+u[t],0)>8)return 'Massimo 8 unità per ordine';
  const f=free(g,n,from);if(ts.some(t=>(f[t]||0)<u[t]))return 'Unità non disponibili';
  if(!dests(g,n,from,k,u)[to])return 'Destinazione non raggiungibile';
  if(nuke){const e=nukeErr(g,n,to,u);if(e)return e}
  if(k==='L'||k==='T'){const e=V.errore(g,n,{from,to,u:Object.fromEntries(ts.map(t=>[t,u[t]])),k});if(e)return e}
  N.orders.push({from,to,u:Object.fromEntries(ts.map(t=>[t,u[t]])),k,...(nuke?{nuke}:{})});return null}
// ---------- Fase 1 ----------
export function income(g,n){const o=[0,0,0];if(!g.nat[n].alive||g.nat[n].zone>=4)return o;
  for(const i in g.reg)if(g.reg[i].own===n)R[i].r.forEach((v,k)=>o[k]+=yieldOf(g,i,k));
  if(NAT[n].mil)o[0]=0;const x=Z.oltremare(g,n);if(x)x.forEach((v,k)=>o[k]+=v);if(Z.magra(g,n))o[0]>>=1;return o}
export const yieldOf=(g,i,k)=>{if(C.arso(g,i)||Z.chiuso(g,i))return 0;let v=R[i].r[k];if(g.reg[i].rad&&k===R[i].r.indexOf(Math.max(...R[i].r)))v=Math.max(0,v-g.reg[i].rad);return embattled(g,i)||g.nat[R[i].w]?.gone?Math.floor(v/2):v};
// Eventi: quello del round successivo è estratto e annunciato con un round di anticipo
const drawEvent=(g,not)=>{const l=Object.keys(EVENTS).filter(x=>x!=='calmo'&&x!==not&&!(C.on(g)&&['inverno','partigiani','fervore'].includes(x))&&!(x==='inverno'&&!Z.gelo(g)));return l[Math.floor(rnd(g)*l.length)]};
export const lastRound=g=>Math.min((SCEN[g.cfg.scen].max||99)-Z.sconto(g),g.cfg.victory==='lim'?6:99);
// Moduli di inizio round
function roundMods(g){delete g.sab;for(const n in g.peace)if(g.round>=g.peace[n]){delete g.peace[n];log(g,`${Up(na(n))} ${nv(n,'entra','entrano')} in guerra.`)}
  if(has(g,'ev')){g.ev=g.round===1?'calmo':g.nx||drawEvent(g,g.ev);if(g.ev==='inverno'&&!Z.gelo(g))g.ev='calmo';g.nx=g.round>=lastRound(g)?null:drawEvent(g,g.ev);const al=ORDER.filter(n=>g.nat[n].alive);
    if(g.ev==='oro')for(const n of al)if(!NAT[n].mil)g.nat[n].oil+=2;if(g.ev==='sciopero')for(const n of al)g.nat[n].mat=Math.max(0,g.nat[n].mat-1);
    if(g.ev==='fervore'){const n=al.sort((a,b)=>g.nat[b].zone*10+g.nat[b].stress-g.nat[a].zone*10-g.nat[a].stress)[0];g.nat[n].medals+=2;g.evn=n}else delete g.evn;
    if(g.ev==='partigiani'){const c=IDS.filter(i=>{const o=g.reg[i].own;if(TH().res)return!R[i].sea&&o!=='NEU'&&side(o)===TH().res;return !R[i].sea&&o!=='NEU'&&R[i].w!=='NEU'&&side(o)!==side(R[i].w)&&R[i].adj.some(j=>!R[j].sea)});if(c.length)g.sab=c[Math.floor(rnd(g)*c.length)];else g.ev='calmo'}
    if(g.ev!=='calmo')log(g,`Evento: ${EVENTS[g.ev][0]}${g.sab?' ('+R[g.sab].n+')':g.evn?' ('+NAT[g.evn].n+')':''}. ${EVENTS[g.ev][1]}`,g.sab)}
  C.round(g);if(has(g,'alc'))alcRound(g);morning(g);
  if(g.nuk)nukeSupply(g);
  Z.round(g);if(has(g,'adv')&&g.nat.USSR){if(g.round%2===0&&g.nat.USSR.alive&&g.reg.mos.own==='USSR'&&inPlay(g,'mos'))add(g,'mos','USSR','inf',1);
    if(g.nat.USSR.alive&&g.nat.USA.alive&&side('USSR')===side('USA')&&!atPeace(g,'USA')&&!foes(g,'sbar','USSR','N'))for(const r of RES)g.nat.USSR[r]++;
    if(g.cfg.scen==='1946'&&g.nat.UK.alive&&g.nat.USA.alive&&!foes(g,'sisl','UK','N'))for(const r of RES)g.nat.UK[r]++;
    if(g.nat.CHN.alive)for(const i of IDS)if(R[i].w==='CHN'&&inPlay(g,i)&&g.reg[i].own!=='NEU'&&side(g.reg[i].own)!==side('CHN')&&!Object.values(g.reg[i].u).some(u=>cnt(u,'L'))){add(g,i,'CHN','inf',1);log(g,`Insurrezione cinese ${rg(i,'in')}: nasce 1 fanteria.`,i)}}
  for(const n of ORDER){if(!g.nat[n].alive)continue;if(g.tech[n]?.includes('syn'))g.nat[n].oil+=2;if(has(g,'obj')&&g.cfg.scen!=='1946')for(const o of objectives(g,n))if(o.ok){for(const r of RES)if(!(NAT[n].mil&&r==='oil'))g.nat[n][r]++}}}
// ---------- programma atomico ----------
const ready=(g,i,k)=>g.reg[i][k]&&g.reg[i][k]<=g.round&&!g.reg[i].bomb;
const linked=(g,n,i)=>{const c=NAT[n].cap;if(g.reg[c].own!==n)return false;const s=new Set([c]),q=[c];while(q.length){const a=q.pop();if(a===i)return true;for(const b of R[a].adj)if(!R[b].sea&&!s.has(b)&&friendlyTerr(g,n,b)){s.add(b);q.push(b)}}return false};
export const sources=(g,n)=>IDS.flatMap(i=>g.reg[i].own!==n?[]:[...(uranium(g).includes(i)?[[i,'u']]:[]),...(g.reg[i].hw?[[i,'h']]:[])]);
function nukeSupply(g){g.nuke={};for(const n in g.nuk){const z=g.nuk[n];if(!z.m||!g.nat[n].alive)continue;for(const [i,k] of sources(g,n)){if(embattled(g,i)||(k==='h'&&!ready(g,i,'hw')))continue;const what=k==='u'?'uranio':'acqua pesante';
    if(!linked(g,n,i)&&[i,NAT[n].cap].some(x=>R[x].adj.some(y=>R[y].sea&&foes(g,y,n,'N')))&&rnd(g)<4/12){log(g,`Affondato un carico di ${what} partito ${rg(i,'da')} e diretto ${na(n,'a')}.`,i);continue}z[k]++}}}
export const reactor=(g,n)=>IDS.find(i=>g.reg[i].own===n&&ready(g,i,'rea'));
export function atomErr(g,n,a,i){if(!Object.hasOwn(NUC.cost,a))return'Azione non valida';const z=g.nuk?.[n],N=g.nat[n];if(!z)return 'Non disponibile';if(N.oil+N.iron+N.mat<NUC.cost[a])return 'Risorse insufficienti';if(a==='lab')return z.m?'Laboratorio già attivo':null;if(!z.m)return 'Serve un laboratorio';
  if(a==='res')return z.st>=NUC.stages?'Ricerca completata':(N.ar||0)>=NUC.tries?'Massimo 4 tentativi per round':null;
  if(a==='rea'||a==='hw'){if(!i||g.reg[i].own!==n||!ind(g,i))return 'Serve un territorio industriale';return g.reg[i][a]?'Già presente':null}
  if(z.st<NUC.stages)return 'Ricerca non completata';if(z.u<NUC.need||z.h<NUC.need)return 'Servono 3 uranio e 3 acqua pesante';return reactor(g,n)?null:'Serve un reattore attivo e integro'}
const step=(g,n)=>{const z=g.nuk[n],d=1+Math.floor(rnd(g)*12);if(d>=10&&z.st<NUC.stages){z.st++;log(g,`${NAT[n].n}: programma atomico, fase ${z.st} di ${NUC.stages} completata.`,undefined,n);return{d,ok:true}}return{d,ok:false}};
export function atom(g,n,a,i){const e=atomErr(g,n,a,i);if(e)return{e};const N=g.nat[n],z=g.nuk[n];for(let k=0;k<NUC.cost[a];k++)pay(g,n);
  if(a==='lab'){z.m=1;return{}}if(a==='res'){N.ar=(N.ar||0)+1;return step(g,n)}if(a==='bomb'){z.u-=NUC.need;z.h-=NUC.need;z.b++;log(g,`${Up(na(n))} ${nv(n,'assembla','assemblano')} una bomba atomica.`,undefined,n);return{}}
  g.reg[i][a]=g.round+NUC.wait[a];return{}}
export function repairErr(g,n,i){return !g.reg[i]?.bomb||g.reg[i].own!==n?'Nessun danno':g.nat[n].rp?'Una riparazione per round':g.nat[n].iron<9?'Servono 9 ferro':null}
export function repair(g,n,i){const e=repairErr(g,n,i);if(e)return e;g.nat[n].iron-=9;g.nat[n].rp=1;g.reg[i].bomb--;return null}
// Sgancio: dopo lo scontro aereo; il bombardiere che sopravvive colpisce sempre
function* nukeStrike(g,b){const i=b.reg,{n,m}=g.nuke?.[i]||{};if(!n||b.sea||side(n)!==b.att)return;const live=b.B[b.att].filter(x=>!x.dead);if(live.some(x=>U[x.t].k==='L'))return;delete g.nuke[i];const E=b.B[foe(b.att)];
  const cs=live.filter(x=>x.n===n&&isB(x.t)).sort((x,y)=>(y.t==='b29')-(x.t==='b29')),c=cs[0];if(!c){log(g,`Abbattuto il bombardiere atomico diretto ${rg(i,'in')}.`,i);yield{type:'raid',nuke:1,q:b.att,roll:[],d6:1,hits:[],ef:['il bombardiere è stato abbattuto, la bomba è perduta']};return}
  if(g.cfg.combat!=='dcol'){const ic=Math.max(0,E.filter(x=>!x.dead&&x.t==='ftr').length-live.filter(x=>x.t==='ftr').length),v=c.t==='b29'?1:2,roll=[d6(g)];let down=roll[0]===1;for(let k=0;k<ic;k++){const r=d6(g);roll.push(r);if(r<=v)down=true}
    if(down){c.dead=1;log(g,`Abbattuto il bombardiere atomico diretto ${rg(i,'in')}.`,i);yield{type:'raid',nuke:1,q:b.att,roll,d6:1,hits:[],ef:['il bombardiere è stato abbattuto, la bomba è perduta']};return}}
  c.s='strat';c.nk=1;const hits=[],roll=[],r=g.reg[i],ef=[],o=r.own; // un solo bersaglio a scelta: truppe, industria o un impianto
  if(m==='I'){let t=0;for(let k=0;k<6;k++){const v=d6(g);t+=v;roll.push({r:v,h:1})}const x=Math.min(R[i].sv-r.bomb,Math.max(1,Math.round(t/4)));if(ind(g,i)&&x>0){r.bomb+=x;ef.push(r.bomb>=R[i].sv?'industria distrutta':`industria danneggiata (${x})`)}}
  else if(m==='F'){if(r.rea){delete r.rea;ef.push('reattore distrutto')}else if(r.hw){delete r.hw;ef.push('impianto di acqua pesante distrutto')}}
  else{const T=E.filter(x=>!x.dead&&!x.esc).sort((x,y)=>U[y.t].v-U[x.t].v);for(let k=0;k<4;k++){const v=1+Math.floor(rnd(g)*12),h=v<=8;roll.push({r:v,h});const x=h&&T.shift();if(x){x.dead=1;hits.push({t:x.t,n:x.n,k:1})}}}
  r.rad=(r.rad||0)+1;ef.push('territorio contaminato');
  if(g.nat[o]){g.nat[o].stress+=4;ef.push(`+4 stress per ${na(o)}`)}b.nuked=n;log(g,`Bomba atomica ${na(n,'di')} ${rg(i,'su')}: ${m==='T'||!m?hits.length+(hits.length===1?' unità distrutta, ':' unità distrutte, '):''}${ef.join(', ')}.`,i);yield{type:'raid',nuke:1,q:b.att,roll,d6:1,...(m==='I'?{}:{d12:1}),hits,ef}}
// ---------- Alto comando ----------
export const owned=(g,n,t)=>{let k=0;for(const i of IDS)k+=units(g,i,n)[t]||0;for(const i in g.nat[n].build)k+=g.nat[n].build[i][t]||0;return k};
export const limit=(n,t)=>U[t].sp===2?ALC.lim[n]?.[t]||0:Infinity;
function alcRound(g){const A={...ALC.apc,...ALC.apcS[g.cfg.scen]?.(g.cfg.mods)};for(const n in A)if(g.nat[n].alive&&!atPeace(g,n))RES.forEach((r,k)=>g.nat[n][r]+=A[n][k]);
  const k=g.round-ALC.from[g.cfg.scen],S=ALC.ships[k];if(S)for(const [n,c,z] of[['JAP','gia','stok'],['USA','usw','scal']]){if(!g.nat[n].alive||atPeace(g,n)||g.reg[c].own!==n||foes(g,z,n,'N'))continue;for(const t in S)add(g,z,n,t,S[t]);log(g,`Cantieri del Pacifico, ${NAT[n].n}: ${lst(Object.entries(S).map(([t,c])=>uq(t,c)))}.`,z)}}
export function alcErr(g,n,a,i){const N=g.nat[n],q=g.reg[i];if(!has(g,'alc'))return 'Non disponibile';
  if(a==='con')return n!=='USSR'?'Solo Unione Sovietica':g.con?'Già usata':atPeace(g,n)?'Solo in guerra':g.round<2?'Dal round 2':g.reg.mos.own!=='USSR'||embattled(g,'mos')?'Mosca non è sicura':N.mat<1?'Servono provviste':null;
  if(!q||q.own!==n||!ind(g,i))return 'Serve un territorio industriale';if(q[a])return 'Già presente';if(a==='hi'&&R[i].w!==n)return 'Solo industrie originarie';if(q.bomb)return 'Prima ripara i danni';return N.oil+N.iron+N.mat<ALC.cost[a]?'Risorse insufficienti':null}
export function alcDo(g,n,a,i){const e=alcErr(g,n,a,i);if(e)return e;if(a==='con'){const k=Math.min(ALC.con,g.nat[n].mat);g.nat[n].mat-=k;g.con=1;add(g,'mos',n,'inf',k);log(g,`Coscrizione dell’Armata Rossa: ${uq('inf',k)} a Mosca.`,'mos',n);return null}
  for(let k=0;k<ALC.cost[a];k++)pay(g,n);g.reg[i][a]=1;return null}
export const ecoSum=svSum;
const isB=t=>t==='bmb'||t==='b29';
export const objectives=(g,n)=>goals(g.cfg.scen,n).map(([t,f])=>({t,ok:!!f(g)}));
// Ricerca: si sceglie un progetto; riesce con 6, e ogni tentativo fallito sullo stesso progetto abbassa la soglia di 1
export const projects=(g,n)=>Object.keys(TECH).filter(t=>!(g.tech[n]||[]).includes(t)&&!(NAT[n].mil&&t!=='raz'));
export const techNeed=(g,n,t)=>Math.max(2,6-(g.nat[n].prg?.[t]||0));
export function setProject(g,n,t){if(!has(g,'tech')||!projects(g,n).includes(t))return false;g.nat[n].prj=t;return true}
export function research(g,n){const N=g.nat[n],t=N.prj;if(!has(g,'tech')||N.oil+N.iron+N.mat<5||N.res||!projects(g,n).includes(t))return null;for(let k=0;k<5;k++)pay(g,n);N.res=1;const need=techNeed(g,n,t),d=d6(g);N.prg=N.prg||{};
  if(d<need){N.prg[t]=(N.prg[t]||0)+1;return{d,need,next:techNeed(g,n,t)}}delete N.prg[t];delete N.prj;(g.tech[n]=g.tech[n]||[]).push(t);log(g,`${Up(na(n))} ${nv(n,'completa','completano')} una ricerca: ${TECH[t][0].toLowerCase()}.`);return{d,need,t}}
export function phaseEconomy(g){g.phase=1;const rep={};for(const n of ORDER){const N=g.nat[n];N.traded=false;N.orders=[];N.bid=0;const o=income(g,n);RES.forEach((r,k)=>N[r]+=o[k]);delete N.res;delete N.ar;delete N.rp;rep[n]=o}roundMods(g);log(g,`Inizia il round ${g.round}: le nazioni incassano le risorse.`);g.phase=2;return rep}
// ---------- Fase 2 ----------
export function turnOrder(g){const a=ORDER.filter(n=>g.nat[n].alive).map(n=>[n,NAT[n].mil?0:Math.min(g.nat[n].bid,g.nat[n].oil)+(n==='GER'&&has(g,'adv')?2:0),rnd(g)]).sort((x,y)=>y[1]-x[1]||x[2]-y[2]);
  const slot=Array(a.length).fill(null);for(const [n,b] of a){const i=g.nat[n].pref==='first'?slot.indexOf(null):slot.lastIndexOf(null);slot[i]=n;g.nat[n].oil-=Math.min(b,g.nat[n].bid,g.nat[n].oil);g.nat[n].bid=0}
  g.order=slot;g.phase=3;g.landed={};g.drop={};g.cf={};g.raided={};log(g,'Ordine di turno: '+slot.map(n=>NAT[n].n).join(', ')+'.');C.rivela(g);return slot}
// ---------- Fase 3 ----------
const pickLeave=(u,k)=>{ // lascia indietro le unità meno mobili/costose
  const l={},m={...u};for(const t of ['inf','art','sce','mec','mar','par','tdk','arm','htk','gen','esc','ss','dd','cr','cv','bb','shb']){while(k>0&&m[t]>0){m[t]--;l[t]=(l[t]||0)+1;k--}}for(const t in m)if(!m[t])delete m[t];return [l,m]};
const shift=(g,n,a,b,u)=>{for(const t in u){add(g,a,n,t,-u[t]);add(g,b,n,t,u[t])}};
export function execOrder(g,n,o){ // restituisce {ok,msg,path,moved}
  const fail=m=>{const x=`${NAT[n].n}: ordine ${R[o.from].n} → ${R[o.to].n} annullato (${m}).`;log(g,x,o.from);return{ok:false,msg:x}};
  if(o.off)return fail('annullato dal comandante');
  let u={...o.u};const have=units(g,o.from,n);for(const t in u)if((have[t]||0)<u[t])return fail('unità non più presenti');
  const S=side(n),fS=R[o.from].sea,tS=R[o.to].sea;C.viola(g,n,o.to);
  if(!(tS||allowed(g,n,o.to,o.k)))return fail('territorio vietato dai patti');const tr=betrays(g,n,o.to);
  if(o.k==='A'){shift(g,n,o.from,o.to,u);for(const t in u)sbarca(g,o.from,n,t,u[t]);if(o.nuke&&g.nuk?.[n]?.b>0&&!g.nuke[o.to]){g.nuk[n].b--;g.nuke[o.to]={n,m:o.nuke}}return done([o.from,o.to],u)}
  if(o.k==='L'&&!fS){
    const via=Z.traghetto(g,n,o.from,o.to),adj=via||R[o.from].adj.includes(o.to);const sp=!adj&&special(g,n,o.from,u)?.[o.to];if(!adj&&!sp&&!railReach(g,n,o.from).has(o.to)&&!(cnt(u)<=Z.largaGalleria()&&Z.gallerie(g,n,o.from).includes(o.to)))return fail('percorso interrotto');
    const tot=cnt(u),need=Math.max(0,foes(g,o.from,n,'L')-(mates(g,o.from,n,'L')-tot));
    if(need>=tot)return fail('ordine bloccato dal nemico');if(need)[,u]=pickLeave(u,need);
    if(tS){const ok=V.carica(g,n,o.to,u),k=cnt(u)-cnt(ok);if(!cnt(ok))return fail('mancano i trasporti');if(k)log(g,`${NAT[n].n}: ${k===1?'1 unità resta':k+' unità restano'} a terra ${rg(o.from,'in')}, mancano i trasporti.`,o.from);u=ok}
    enter(g,n,o.to,'L');shift(g,n,o.from,o.to,u);if(u.par&&(sp==='lancio'||(!tS&&!friendlyTerr(g,n,o.to))))(g.drop=g.drop||{})[o.to]=1;const esito=done([o.from,o.to],u,need);if(via)Z.inSalvo(g,n,u);return esito}
  // via mare (navi o trasporti)
  const troop=o.k!=='N';const pinAt=i=>{const e=foes(g,i,n,'N'),f=mates(g,i,n,'N');return troop?(e>f&&!C.vale(g,n,'notte')?Infinity:0):e};
  if(troop&&!tS){if(!R[o.from].adj.includes(o.to))return fail('irraggiungibile');if(pinAt(o.from)&&!friendlyTerr(g,n,o.to))return fail('trasporti bloccati da navi nemiche');
    enter(g,n,o.to,'L');shift(g,n,o.from,o.to,u);(g.landed[o.to]=g.landed[o.to]||{})[o.from]=1;return done([o.from,o.to],u)}
  const A=seaAdj(g,S,o.from);let paths=A.includes(o.to)?[[o.from,o.to]]:A.filter(m=>seaAdj(g,S,m).includes(o.to)).map(m=>[o.from,m,o.to]);if(!paths.length&&!troop&&C.tre(g,n,u)){const w=rotta3(g,n,o.from)[o.to];if(w)paths=[w]}if(!paths.length)return fail('rotta chiusa');
  const cost=p=>p.length<3?0:troop?(pinAt(p[1])?1e9:0):Math.max(0,foes(g,p[1],n,'N')-mates(g,p[1],n,'N'));paths.sort((a,b)=>cost(a)-cost(b));const p=paths[0];
  if(troop&&(pinAt(p[0])||(p[2]&&pinAt(p[1]))))return fail('trasporti bloccati da navi nemiche');
  if(troop){const S=V.stiva(g,n),e=V.applica(g,n,S,{...o,u});if(e)return fail(o.k==='T'?'navi occupate':'mancano i trasporti');if(o.k==='L'){const k=V.navi(u);shift(g,n,p[0],o.to,{tra:k})}}
  let left=0;if(!troop){const tot=cnt(u);let need=Math.max(0,foes(g,p[0],n,'N')-(mates(g,p[0],n,'N')-tot));if(need>=tot)return fail('flotta bloccata dal nemico');if(need){left+=need;[,u]=pickLeave(u,need)}
    if(p[2]){need=cost(p);if(need>=cnt(u)){shift(g,n,p[0],p[1],u);return done([p[0],p[1]],u,left)}if(need){left+=need;const [l,m]=pickLeave(u,need);shift(g,n,p[0],p[1],l);u=m}}if(p[3]&&!u.cv)return fail('rotta chiusa')}
  shift(g,n,p[0],o.to,u);return done(p,u,left);
  function done(path,mv,pin){if(tr&&path.at(-1)===o.to)betray(g,n,o.to);const s=lst(Object.entries(mv).map(([t,c])=>uq(t,c)));log(g,`${NAT[n].n}: ${s} ${rg(o.from,'da')} ${rg(path.at(-1),'a')}${pin?` (${pin} unità ${pin===1?'trattenuta':'trattenute'} dal nemico)`:''}.`,path.at(-1));return{ok:true,path,moved:mv,pin}}
}
function enter(g,n,i,k){const r=g.reg[i];if(R[i].sea||r.own!=='NEU'||r.nside)return;r.nside=foe(side(n));g.nat[n].stress+=1;log(g,`${Up(na(n))} ${nv(n,'invade','invadono')} ${rg(i)}, finora neutrale: +1 stress.`,i)}
export function breakPact(g,n){if(!g.pact)return;C.viola(g,n,null);g.pact=false;g.nat[n].stress+=6;log(g,`${Up(na(n))} rompe il patto nippo-sovietico: +6 stress.`)}
export function launchCarriers(g){C.prima(g);g.cf={};for(const n of g.order)for(const i of IDS)if(R[i].sea){const c=units(g,i,n).cv||0;if(!c)continue;
    let to=null;if(foes(g,i,n,'N')+foes(g,i,n,'A'))to=i;else{const c2=R[i].adj.filter(j=>foes(g,j,n)&&(mates(g,j,n,'L')||(R[j].sea&&mates(g,j,n)))&&(R[j].sea||allowed(g,n,j,'A')));c2.sort((a,b)=>foes(g,b,n)-foes(g,a,n));to=c2[0]}
    if(to){(g.cf[to]=g.cf[to]||{})[n]=(g.cf[to][n]||0)+c;}}g.phase=4;g.done={}}
// ---------- Fase 4 ----------
export function hotspots(g){const o=[];for(const i of IDS){if(g.done[i])continue;const t=hotType(g,i);if(t)o.push({reg:i,type:t})}return o}
function sidesAt(g,i){const s={AX:{},AL:{}},r=g.reg[i];for(const n in r.u){const q=sideOf(g,i,n);if(q)s[q][n]={...r.u[n]}}
  for(const n in g.cf[i]||{}){const q=side(n);(s[q][n]=s[q][n]||{}).cf=g.cf[i][n]}
  for(const n in g.peace){delete s.AX[n];delete s.AL[n]}
  if(g.pact&&(s.AX.JAP&&s.AL.USSR)){ // il patto esclude chi ha meno interesse: l'URSS resta fuori se ci sono altri Alleati
    if(Object.keys(s.AL).length>1)delete s.AL.USSR;else if(Object.keys(s.AX).length>1)delete s.AX.JAP;else return null}
  return s}
const scnt=(m,k)=>{let s=0;for(const n in m)s+=cnt(m[n],k);return s};
const invader=(g,i,s)=>{const o=g.reg[i].own;return o==='NEU'?(g.reg[i].nside?foe(g.reg[i].nside):null):foe(side(o))};
export function hotType(g,i){const s=sidesAt(g,i);if(!s)return null;
  if(R[i].sea){const f=q=>scnt(s[q],'N')+scnt(s[q],'A');if(f('AX')&&f('AL'))return 'sea';
    const m=q=>scnt(s[q],'L')+scnt(s[q],'T');if((f('AX')&&m('AL'))||(f('AL')&&m('AX')))return 'troops';
    if(g.ev!=='tempesta')for(const q of['AX','AL'])if(f(q)&&convoysAt(g,i,q).length)return 'convoy';return null}
  const q=invader(g,i,s);if(!q)return null;const a=s[q],d=s[foe(q)];if(!scnt(a))return null;
  if(scnt(d))return 'land';if(scnt(a,'L'))return 'garrison';const b=Object.values(a).reduce((x,u)=>x+(u.bmb||0)+(u.b29||0),0);return b&&(raidable(g,i)||g.nuke?.[i])?'land':null}
export const convoysAt=(g,i,q)=>MAP.convoys.filter(c=>{const o=g.reg[c[1]].own;return c[0]===i&&o!=='NEU'&&side(o)!==q&&g.nat[o].alive&&!atPeace(g,o)});
const raidable=(g,i)=>{const o=g.reg[i].own;if(!ind(g,i)||!g.nat[o]||g.reg[i].ug)return false;return g.reg[i].bomb<R[i].sv};
export function portAdv(g,i,q){return R[i].sea&&R[i].adj.some(j=>{if(R[j].sea)return false;const r=g.reg[j];return r.own!=='NEU'&&side(r.own)===q&&!r.bomb&&g.nat[r.own].zone<2&&g.nat[r.own].alive})}
export function createBattle(g,i){const s=sidesAt(g,i),type=hotType(g,i),sea=!!R[i].sea;let att=sea?null:invader(g,i,s);
  if(sea){for(const n of g.order)if(s[side(n)][n]){att=side(n);break}}
  const b={reg:i,type,sea,att,B:{AX:[],AL:[]},st:{AX:{},AL:{}},round:0,stop:false,lost:{},ev:[]};
  if(type==='sea'||type==='land')for(const q of['AX','AL']){for(const n in s[q])for(const t in s[q][n]){if(U[t].k==='T'||sea&&U[t].k==='L')continue;for(let k=0;k<s[q][n][t];k++)b.B[q].push({n,t,d:0})}}
  b.tech=g.tech||{};b.bon={AX:0,AL:0};b.notes=[];if(fightT(type))bonuses(g,b);
  b.port={AX:portAdv(g,i,'AX'),AL:portAdv(g,i,'AL')};for(const q of['AX','AL'])b.st[q]=defaultStances(g,b,q);return b}
const fightT=t=>t==='sea'||t==='land';
function bonuses(g,b){const i=b.reg,A=has(g,'adv')&&!g.sp,h=(q,n)=>b.B[q].some(x=>x.n===n),give=(q,k,t)=>{b.bon[q]+=k;b.notes.push(`${SIDE[q]} ${k>0?'+':''}${k} dadi: ${t}`)};
  for(const q of['AX','AL']){if(A&&b.sea&&h(q,'JAP')&&['stok','smgi','scie','sfil'].includes(i))give(q,3,'kamikaze');if(A&&b.sea&&h(q,'ITA')&&(i==='smeo'||i==='smee'))give(q,2,'Mare Nostrum');
    if(A&&!b.sea&&b.att!==q&&h(q,'USSR')&&R[i].w==='USSR')give(q,2,'non un passo indietro');
    if(!b.sea&&b.att===q){const c=t=>b.B[q].filter(x=>x.t===t).length;if(g.landed[i]&&c('mar'))give(q,2*c('mar'),'sbarco dei marines');if(A&&g.cfg.scen==='pac'&&g.landed[i]&&h(q,'USA'))give(q,2,'isola dopo isola');if(g.drop?.[i]&&c('par'))give(q,c('par'),g.sp?'assalto dall’aria':'lancio dei paracadutisti')}}
  if(has(g,'alc'))for(const q of['AX','AL']){const L=b.B[q],en=b.B[foe(q)];if(b.sea){if(L.filter(x=>x.n==='GER'&&x.t==='ss').length>2)give(q,ALC.wolf,'branco di lupi');continue}
    if(L.some(x=>x.t==='gen'&&L.filter(y=>y.n===x.n&&y.t!=='gen'&&U[y.t].k==='L').length>3))give(q,3,'quartier generale');const td=L.filter(x=>x.t==='tdk').length;if(td&&b.att!==q&&en.some(x=>['arm','htk','gen'].includes(x.t)))give(q,Math.min(4,td),'cacciacarri');
    const hd={gbr:'UK',gia:'JAP'}[i];if(b.att!==q&&hd&&h(q,hd)&&en.some(x=>U[x.t].k==='L')&&!g.hd?.[hd])give(q,Math.min(ALC.home,L.filter(x=>x.n===hd&&x.t==='inf').length),'difesa della patria')}
  if(has(g,'cmd'))for(const q of['AX','AL']){const n=ability(g,b,q);if(n)give(q,2,IND[n].a.toLowerCase())}
  Z.bonus(g,b,give,h);C.bonus(g,b,give);
  const F=g.ev==='inverno'&&!b.sea&&Z.freddo(i)&&TH().inv.who.find(n=>h('AX',n)||h('AL',n));if(F)give(foe(side(F)),-3,'inverno')}
export const commander=(g,b,q)=>{const l=new Set(b.B[q].map(x=>x.n));if(!l.size)for(const n in g.reg[b.reg].u)if(sideOf(g,b.reg,n)===q)l.add(n);return g.order.find(n=>l.has(n))||null};
export const tallyBoth=b=>({AX:tally(b.B.AX),AL:tally(b.B.AL)});
export const tally=l=>{const o={};for(const x of l)if(!x.dead)o[x.t]=(o[x.t]||0)+1;return o};
// Posture: {tipo:{postura:quantità}}
export function defaultStances(g,b,q){const T=b.sea?ST.S:ST.L,m=tally(b.B[q]),e=tally(b.B[foe(q)]),o={},eA=(e.ftr||0)+(e.cf||0)+(e.bmb||0)+(e.tac||0),attack=b.att===q;
  const eS=Object.keys(e).reduce((s,t)=>s+(U[t].k!=='A'?e[t]:0),0);
  for(const t in m){const k=Object.keys(T[t]),n=m[t];o[t]=Object.fromEntries(k.map(x=>[x,0]));let f=k.at(-1),x=0;
    if(k.length===1){o[t][k[0]]=n;continue}
    if(t==='ftr'||t==='cf'||t==='tac'){x=!eS?n:Math.min(n,Math.ceil(eA*(attack?.7:1)));o[t].air=x;o[t].gnd=n-x;continue}
    if(isB(t)){const s=!b.sea&&attack&&raidable(g,b.reg)&&!eS;o[t][s?'strat':'gnd']=n;continue}
    if(['inf','sce','mec','mar','par','tdk','gen'].includes(t)){x=attack?Math.ceil(n/3):Math.ceil(n*.6);o[t].def=x;o[t].off=n-x;continue}
    if(t==='arm'||t==='htk'){x=Math.floor(n/2);o[t].def=x;o[t].off=n-x;continue}
        if(t==='cr'){x=(m.cv||m.bb)?Math.ceil(n/2):0;o[t].esc=x;o[t].off=n-x;continue}
    x=eA?Math.min(n,Math.ceil(eA/2)):0;o[t].aa=x;o[t][f]=n-x}
  return o}
const applyStances=(b,q)=>{const left=JSON.parse(JSON.stringify(b.st[q]));for(const x of b.B[q]){const o=left[x.t],k=Object.keys(o).find(s=>o[s]>0)||Object.keys(o)[0];o[k]--;x.s=k}};
const row=(b,x)=>(b.sea?ST.S:ST.L)[x.t][x.s];
export const dice=(b,q,st)=>{let n=0;for(const x of b.B[q])if(!x.dead&&!x.esc)n+=val(b,x,st);if(st!=='air'&&b.sea&&b.port[q]&&b.B[q].some(x=>U[x.t].k==='N'&&!x.dead))n+=2;if(st!=='air'&&b.bon&&n)n+=b.bon[q];return Math.max(0,Math.min(30,n))};
const teched=(b,x)=>(b.tech?.[x.n]||[]).some(t=>TECH[t][2].includes(x.t));
// valori mostrati quando si compra, gli stessi usati in battaglia: attacco, difesa, contraerea (solo dadi colorati), regioni a round
export function valori(g,n,t){const p=(g.tech?.[n]||[]).some(x=>TECH[x][2].includes(t))?1:0,k=U[t].k,m=k==='A'?2+(t==='b29'?1:0)+Z.serbatoi(n):k==='N'||k==='T'?2:t==='bun'?0:has(g,'units')&&['arm','mec','par'].includes(t)?2:1;
  if(g.cfg.combat!=='dcol')return{a:k==='T'?0:U[t].a+p,d:k==='T'?0:U[t].d+p,m};
  if(k==='T')return{a:0,d:0,c:0,m};
  const s=Object.values(ST[k==='N'?'S':'L'][t]),z=j=>Math.max(...s.map(x=>x[j])),v=j=>z(j)&&z(j)+p;return{a:v(2),d:z(3),c:v(1),m}}
const val=(b,x,st)=>{const v=row(b,x)[st==='air'?1:2];return v&&teched(b,x)?v+1:v};
export const preview=(b,q,st)=>{applyStances(b,q);return dice(b,q,st)};
const nt=(b,q)=>new Set(b.B[q].filter(x=>U[x.t].k!=='A'&&!x.dead).map(x=>x.t)).size;
function hit(b,q,x,by){ // scorta: l'incrociatore assorbe i colpi diretti a portaerei e corazzate
  if((x.t==='cv'||x.t==='bb'||x.t==='shb')&&b.sea){const e=b.B[q].filter(y=>y.t==='cr'&&y.s==='esc'&&!y.dead);const r=row(b,x)[3]-x.d;if(e.length&&r<=2)x=e.sort((a,c)=>a.d-c.d)[0]}
  x.d++;if(x.d>=row(b,x)[3]){x.dead=1;return{x,k:1}}return{x,k:0}}
function targets(b,q,stage){return b.B[q].filter(x=>!x.dead&&!x.esc&&(stage==='air')===(U[x.t].k==='A'))}
function legal(b,l){const dm={};for(const x of l)if(x.d>0)dm[x.t+x.s]=1;return l.filter(x=>x.d>0||!dm[x.t+x.s])} // prima si finisce il danneggiato della stessa riga
const best=(b,l)=>l.sort((a,c)=>{const f=x=>{const r=row(b,x)[3]-x.d;return (r===1?100:0)+U[x.t].v/r};return f(c)-f(a)})[0];
function assign(b,q,stage,roll,fa){const ev=[];const c={};for(const r of roll)c[r]=(c[r]||0)+1;
  for(const col of 'YBGRKW')for(let k=0;k<(c[col]||0);k++){let l=targets(b,q,stage);
    if(col==='K'){if(fa)continue}else if(col==='W'){if(fa)continue;l=l.filter(x=>{const r=row(b,x);return r[4]&&x.d>0&&x.d===r[3]-1})}else l=l.filter(x=>U[x.t].col===col);
    const x=best(b,legal(b,l));if(!x)continue;const h=hit(b,q,x);ev.push({col,t:h.x.t,n:h.x.n,k:h.k})}
  if(!b.B[foe(q)].some(x=>(x.t==='dd'||x.t==='esc')&&!x.dead))for(const x of b.B[q])if(x.t==='ss'&&x.d>0&&!x.dead)x.esc=1;return ev}
// Generatore: produce eventi da animare, applicando i risultati man mano
export function* runBattle(g,b){if(b.type==='sea'||b.type==='land'){applyStances(b,'AX');applyStances(b,'AL')}
  if(b.type==='convoy')yield*convoyRaid(g,b);else if(b.type==='garrison')yield*garrison(g,b);
  else if(b.type!=='troops'){if(g.cfg.combat==='dcol')yield*dcolBattle(g,b);else yield*d6Battle(g,b)}
  finish(g,b)}
function* dcolBattle(g,b){const first=['AX','AL'].sort((x,y)=>g.order.indexOf(commander(g,b,x))-g.order.indexOf(commander(g,b,y)));
  for(const stage of['air','sup']){
    if(stage==='sup'){yield*nukeStrike(g,b);yield*bombRaid(g,b)}
    if(stage==='air'?!b.B.AX.concat(b.B.AL).some(x=>U[x.t].k==='A'):!(targets(b,'AX',stage).length||targets(b,'AL',stage).length))continue;
    const D={AX:dice(b,'AX',stage),AL:dice(b,'AL',stage)};const t={AX:nt(b,'AX'),AL:nt(b,'AL')};const fa=stage==='sup'?(t.AX>t.AL?'AX':t.AL>t.AX?'AL':null):null;
    if(!targets(b,'AL',stage).length)D.AX=0;if(!targets(b,'AX',stage).length)D.AL=0;
    yield{type:'stage',stage,dice:{...D},fa};
    for(let k=0;k<3;k++)for(const q of first){const m=Math.min(10,D[q]-k*10);if(m<=0)continue;const roll=Array.from({length:m},()=>d12(g));const hits=assign(b,foe(q),stage,roll,fa&&fa!==q);yield{type:'roll',q,roll,hits,stage,poi:{[q]:D[q]>(k+1)*10&&k<2,[foe(q)]:D[foe(q)]>(q===first[0]?k:k+1)*10&&(q===first[0]||k<2)}}}}}
function loseRes(g,o,r,k){const N=g.nat[o],m=Math.min(k,N[r]);N[r]-=m;return m}
function* bombRaid(g,b){if(b.sea)return;const l=b.B[b.att].filter(x=>isB(x.t)&&x.s==='strat'&&!x.dead&&!x.nk);if(!l.length)return;const i=b.reg,o=g.reg[i].own;if(!g.nat[o])return;
  const lim=[0,1,2].map(k=>yieldOf(g,i,k)),bd=g.nat[o].build[i]||{};
  const kill=ts=>{const t=ts.find(t=>bd[t]>0);if(!t)return null;bd[t]--;if(!bd[t])delete bd[t];(g.nat[o].cas[t]=(g.nat[o].cas[t]||0)+1);return uq(t,1)+' in costruzione'};
  const dep=k=>{if(lim[k]>0&&g.nat[o][RES[k]]>0){lim[k]--;loseRes(g,o,RES[k],1);return ['1 petrolio','1 ferro','1 provvista'][k]}return null};
  const bomb=()=>{if(g.reg[i].bomb<R[i].sv){g.reg[i].bomb++;return 'fabbrica'}return null};
  // colpi uguali contati insieme
  const sum=l=>{const m={};for(const e of l){const k=e.replace(/^1 /,'');m[k]=(m[k]||0)+1}return Object.entries(m).map(([k,c])=>k==='fabbrica'?`fabbrica danneggiata${c>1?` (${c})`:''}`:`−${c} ${k==='provvista'&&c>1?'provviste':k}`)};
  const alto=x=>C.vale(g,x.n,'quota');for(const x of l){let roll,ef=[];
    if(g.cfg.combat==='dcol'){roll=Array.from({length:alto(x)?6:4},()=>d12(g));for(const c of roll){const e=c==='Y'?kill(['inf','ss'])||dep(2):c==='B'?kill(['cr','art'])||dep(1):c==='G'?kill(['cv','ftr','arm']):c==='R'?kill(['bb','bmb'])||dep(0):c==='W'?bomb():kill(['bb','cv','bmb','cr','ftr'])||dep(0)||bomb()||dep(1);if(e)ef.push(e)}}
    else{const aa=d6(g);if(aa===1&&!alto(x)){x.dead=1;yield{type:'raid',q:b.att,roll:[aa],d6:1,ef:['bombardiere abbattuto dalla contraerea']};continue}const v=Math.min(6,d6(g)+(alto(x)?2:0));roll=[aa,v];for(let k=0;k<Math.ceil(v/2);k++){const e=dep(0)||dep(1)||dep(2);if(e)ef.push(e)}if(v>=5){const e=bomb();if(e)ef.push(e)}}
    ef=sum(ef);log(g,`Bombardamento strategico ${rg(i,'su')}: ${ef.join(', ')||'nessun effetto'}.`,i);yield{type:'raid',q:b.att,roll,d6:g.cfg.combat!=='dcol',ef}}}
function* d6Battle(g,b){const D=foe(b.att),i=b.reg;yield*nukeStrike(g,b);yield*bombRaid(g,b);
  const inA=new Set(b.B[b.att]),sideX=x=>inA.has(x)?b.att:D;const live=q=>b.B[q].filter(x=>!x.dead&&!x.esc&&x.s!=='strat');
  const soak=(q,h,flt=()=>true)=>{const ev=[];while(h>0){let l=live(q).filter(flt);if(!l.length)break;let x=l.find(y=>(y.t==='bb'&&!y.d)||(y.t==='shb'&&y.d<2));if(x)x.d++;else{x=l.sort((a,c)=>U[a.t].v*(q===b.att&&U[a.t].k==='L'?1:1)-U[c.t].v)[0];
      if(q===b.att&&!b.sea&&U[x.t].k==='L'&&l.filter(y=>U[y.t].k==='L').length===1&&l.length>1)x=l.filter(y=>U[y.t].k!=='L')[0]||x;x.dead=1}ev.push({t:x.t,n:x.n,k:x.dead?1:0});h--}return ev};
  const fire=(l,at)=>{let art=l.filter(x=>x.t==='art').length;const roll=[];let h=0;if(!l.length)return[roll,0];for(const x of l){let v=(at?U[x.t].a:U[x.t].d)+(teched(b,x)?1:0);if(at&&x.t==='inf'&&art-->0)v=2;for(let j=U[x.t].nd||1;j--;){const r=d6(g);roll.push({r,h:r<=v,v});if(r<=v)h++}}return[roll,h]};
  const extra=(q,[roll,h])=>{const k=b.bon[q];if(b.round!==1||!k||!roll.length)return[roll,h];if(k<0){roll=roll.slice(0,Math.max(0,roll.length+k));return[roll,roll.filter(r=>r.h).length]}for(let j=0;j<k;j++){const r=d6(g),x=r<=2;roll.push({r,h:x});if(x)h++}return[roll,h]};
  // Bombardamento navale a supporto dello sbarco: solo se nel mare di partenza non c'è stata battaglia
  if(!b.sea&&g.landed[i])for(const z in g.landed[i]){if(g.done[z]==='sea')continue;const ships=[];for(const n in g.reg[z].u)if(side(n)===b.att)for(const t of['shb','bb','cr'])for(let k=0;k<(g.reg[z].u[n][t]||0);k++)ships.push({t,n});
    const mx=live(b.att).filter(x=>U[x.t].k==='L').length;if(ships.length&&live(D).length){const [roll,h]=fire(ships.slice(0,mx),true);yield{type:'roll',q:b.att,roll,d6:1,hits:soak(D,h,x=>U[x.t].k==='L'),stage:'bomb'}}}
  while(b.round<40){const A=live(b.att),E=live(D);if(!A.length||!E.length)break;if(!b.sea&&!A.some(x=>U[x.t].k==='L')&&!E.some(x=>U[x.t].k==='L')&&b.round>3)break;b.round++;yield{type:'stage',stage:'d6',round:b.round};
    // attacco a sorpresa dei sommergibili (colpiscono solo navi)
    const DD=q=>live(q).some(x=>x.t==='dd'||(x.t==='esc'&&q===D)),dA=DD(b.att),dD=DD(D);const sub=x=>x.t==='ss'&&b.sea&&!(b.att===sideX(x)?dD:dA),nav=x=>U[x.t].k==='N';
    if(b.sea){const sa=fire(A.filter(sub),true),sd=fire(E.filter(sub),false);if(sa[0].length)yield{type:'roll',q:b.att,roll:sa[0],d6:1,hits:soak(D,sa[1],nav),stage:'sub'};if(sd[0].length)yield{type:'roll',q:D,roll:sd[0],d6:1,hits:soak(b.att,sd[1],nav),stage:'sub'}}
    const a=extra(b.att,fire(live(b.att).filter(x=>!sub(x)),true)),e=extra(D,fire(live(D).filter(x=>!sub(x)),false));
    // si tira insieme, ma chi guarda vede prima un tiro e poi l'altro: le perdite dell'attaccante si tolgono solo dopo la risposta.
    // poi: chi deve ancora tirare in questo scambio (le sue unità colpite restano in campo fino ad allora)
    const hA=soak(D,a[1]);if(a[0].length)yield{type:'roll',q:b.att,roll:a[0],d6:1,hits:hA,stage:'gen',poi:{[D]:!!e[0].length}};const hD=soak(b.att,e[1]);if(e[0].length)yield{type:'roll',q:D,roll:e[0],d6:1,hits:hD,stage:'gen'};
    if(live(b.att).length&&live(D).length){yield{type:'ask',q:b.att,round:b.round};if(b.stop){log(g,`Attacco sospeso ${rg(i,'in')}: la regione resta contesa.`,i);break}}}}
function* garrison(g,b){const i=b.reg,o=g.reg[i].own;if(g.cfg.combat!=='dcol'||(o!=='NEU'&&!g.nat[o].alive))return;const roll=[d12(g),d12(g)];let c=null;const [x,y]=roll;if(x!=='W'&&y!=='W'){if(x===y||y==='K')c=x;else if(x==='K')c=y}
  let v=null;if(c)for(const n in g.reg[i].u)if(sideOf(g,i,n)===b.att)for(const t of['htk','arm','tdk','sce','mec','mar','par','art','inf'])if(!v&&g.reg[i].u[n][t]&&(c==='K'||U[t].col===c))v={n,t};
  if(v){add(g,i,v.n,v.t,-1);casual(g,v.n,v.t);log(g,`La guarnigione ${rg(i,'di')} elimina ${uq(v.t,1)}.`,i)}yield{type:'roll',q:foe(b.att),roll,hits:v?[{...v,k:1}]:[],stage:'gar'}}
function* convoyRaid(g,b){const i=b.reg;for(const q of['AX','AL']){let n=0;for(const m in g.reg[i].u)if(side(m)===q&&!atPeace(g,m))n+=cnt(g.reg[i].u[m],'N')+cnt(g.reg[i].u[m],'A')+((m==='GER'||Z.doppi(m))&&has(g,'adv')?g.reg[i].u[m].ss||0:0);const cs=convoysAt(g,i,q);if(!n||!cs.length)continue;if(scnt(sidesAt(g,i)?.[foe(q)]||{},'N'))continue;
    const ef=[],roll=[];n=Math.min(30,n);if(g.cfg.combat==='dcol'){for(let k=0;k<n;k++)roll.push(d12(g));const has=c=>roll.includes(c);let wild=roll.filter(r=>r==='K').length;
      [['Y',2],['B',1],['R',0]].forEach(([c,k])=>{const tot=cs.reduce((s,z)=>s+z[2+k],0);if(!tot)return;if(!has(c)){if(!wild)return;wild--}for(const z of cs){const l=loseRes(g,g.reg[z[1]].own,RES[k],Math.min(z[2+k],yieldOf(g,z[1],k)));if(l)ef.push(`${NAT[g.reg[z[1]].own].n} −${l} ${['petrolio','ferro',l===1?'provvista':'provviste'][k]}`)}})}
    else for(let k=0;k<n;k++){const r=d6(g),h=r<=2;roll.push({r,h});if(h){const z=cs[k%cs.length],c=[0,1,2].find(c=>z[2+c]&&g.nat[g.reg[z[1]].own][RES[c]]);if(c!=null){loseRes(g,g.reg[z[1]].own,RES[c],1);ef.push(`${NAT[g.reg[z[1]].own].n} −1 ${['petrolio','ferro','provvista'][c]}`)}}}
    log(g,`Incursione sui convogli (${R[i].n}): ${ef.join(', ')||'nessuna perdita'}.`,i);yield{type:'raid',q,roll,d6:g.cfg.combat!=='dcol',ef,convoy:1}}}
export const casual=(g,n,t,k=1)=>{if(g.loss&&g.nat[n])g.loss[n]=(g.loss[n]||0)+k;if(g.nat[n])g.nat[n].cas[t]=(g.nat[n].cas[t]||0)+k};
function pay(g,n){const N=g.nat[n];if(!N)return true;const r=RES.reduce((a,c)=>N[c]>N[a]?c:a);if(N[r]<1)return false;N[r]--;return true}
function finish(g,b){const i=b.reg,r=g.reg[i],was=r.own;const dead={AX:{},AL:{}};let rep=0;
  for(const q of['AX','AL'])for(const x of b.B[q]){if(!x.dead&&!x.esc&&g.cfg.combat==='dcol'&&x.d>0&&x.d===row(b,x)[3]-1){ // danneggiata: 1 risorsa o gratis in porto
        const freeR=b.sea&&b.port[q]&&U[x.t].k==='N';if(!freeR){if(pay(g,x.n))rep++;else x.dead=1}}
      if(x.dead){dead[q][x.t]=(dead[q][x.t]||0)+1;if(x.t!=='cf')add(g,i,x.n,x.t,-1);casual(g,x.n,x.t)}}
  b.dead=dead;b.rep=rep;
  if(b.type==='sea'||b.type==='troops'||b.type==='convoy'){const s=sidesAt(g,i)||{AX:{},AL:{}};for(const q of['AX','AL']){const tr=scnt(s[q],'L')+scnt(s[q],'T'),e=foe(q);if(!tr)continue;const eA=scnt(s[e],'A'),eN=scnt(s[e],'N');const mN=scnt(s[q],'N'),mA=scnt(s[q],'A');const onlySub=mN>0&&!mA&&Object.values(s[q]).every(u=>!u.cr&&!u.cv&&!u.bb&&!u.dd&&!u.esc&&!u.shb);
      if((eA+eN)&&(!(mN+mA)||(onlySub&&eA))){for(const n in s[q])for(const t in s[q][n])if(U[t].k==='L'||U[t].k==='T'){add(g,i,n,t,-s[q][n][t]);casual(g,n,t,s[q][n][t]);dead[q][t]=(dead[q][t]||0)+s[q][n][t]}log(g,`${Up(rg(i,'in'))} affondano i trasporti ${sn(q,'di')}.`,i);b.sunk=q}}}
  if(b.type==='sea'||b.type==='land'){const d=q=>lst(Object.entries(dead[q]).map(([t,c])=>uq(t,c)))||'nessuna';log(g,`Battaglia ${rg(i,'in')}. Perdite ${sn('AX','di')}: ${d('AX')}. Perdite ${sn('AL','di')}: ${d('AL')}.`,i)}
  if(!b.sea&&has(g,'alc')){const hd={gbr:'UK',gia:'JAP'}[i];if(hd&&b.notes.some(t=>/difesa della patria/.test(t)))(g.hd=g.hd||{})[hd]=1}
  Z.dopo(g,b);if(!b.sea)control(g,b);delete g.cf[i];g.done[i]=b.type;C.dopo(g,b);epic(g,b,was,dead)}
// la battaglia più importante della guerra, per schieramento: finisce in prima pagina a fine partita
function epic(g,b,f,dead){const k=Object.values(dead).reduce((s,o)=>s+Object.values(o).reduce((a,c)=>a+c,0),0),i=b.reg;if(!b.captured&&!k)return;const n=b.captured||null,v=(n?(R[i].cap?30:0)+(R[i].vc?12:0)+(R[i].sv||0)*2:0)+k,B=g.best=g.best||{},x={r:g.round,i,n,f:f||null,k,v};if(n)B[i]=x;if(!(B.big?.v>=v))B.big=x}
// la conquista più importante di uno schieramento tra quelle che ha ancora in mano
export const proud=(g,s)=>Object.values(g.best||{}).filter(b=>b.n&&side(b.n)===s&&g.reg[b.i].own!=='NEU'&&side(g.reg[b.i].own)===s&&!embattled(g,b.i)).sort((a,b)=>b.v-a.v)[0]||null;
function control(g,b){const i=b.reg,r=g.reg[i],a=b.att,s={AX:0,AL:0};for(const n in r.u){const q=sideOf(g,i,n);if(q)s[q]+=cnt(r.u[n],'L')}
  if(s[a]&&!s[foe(a)]){const l=g.order.filter(n=>side(n)===a&&cnt(units(g,i,n),'L')).sort((x,y)=>cnt(units(g,i,y),'L')-cnt(units(g,i,x),'L'));const cap=l[0];if(!cap)return;capture(g,i,cap);b.captured=cap}
  else if(r.own==='NEU'&&r.nside&&r.u.NEU){const n=g.order.find(n=>side(n)===r.nside&&!NAT[n].mil)||g.order.find(n=>side(n)===r.nside);for(const t in r.u.NEU)r.u[n]={...(r.u[n]||{}),[t]:(r.u[n]?.[t]||0)+r.u.NEU[t]};delete r.u.NEU;r.own=n;log(g,`${Up(rg(i))} ${rv(i,'resiste e si allea','resistono e si alleano')} con ${na(n)}.`,i)}}
export function capture(g,i,n){const r=g.reg[i],old=r.own,w=R[i].w;const neu=old==='NEU';if(neu&&r.u.NEU)delete r.u.NEU;
  if(g.nuk&&r.rea&&!neu&&g.nuk[n]){const a=g.nuk[old],z=g.nuk[n];z.m=1;for(const k of['u','h']){const x=Math.floor((a?.[k]||0)/2);z[k]+=x;if(a)a[k]-=x}log(g,`${Up(na(n))} ${nv(n,'cattura','catturano')} il reattore ${rg(i,'di')}: due ricerche gratuite.`,i);step(g,n);step(g,n)}
  if(g.nuk&&!neu&&NAT[old].cap===i&&g.nuk[old]?.m&&g.nuk[n]){const k=2*g.nuk[old].st;g.nuk[n].m=1;if(k)log(g,`${Up(na(n))} ${nv(n,'cattura','catturano')} il laboratorio nemico: ${k} ricerche gratuite.`,i);for(let j=0;j<k;j++)step(g,n)}
  if(!neu)delete r.hi;
  let to=n;if(!neu&&w!=='NEU'&&w!==n&&side(w)===side(n)&&g.nat[w].alive&&g.nat[w].zone<5)to=w;r.own=to;
  if(!neu){const O=g.nat[old];if(O.alive)O.stress+=R[i].sv;const m=R[i].cap?3:1;g.nat[n].medals+=m;
    const bd=O.build[i];if(bd){delete O.build[i];const N=g.nat[to];N.build[i]={...(N.build[i]||{})};for(const t in bd)if(t!=='sea')N.build[i][t]=(N.build[i][t]||0)+bd[t];if(bd.sea)N.build[i].sea=bd.sea}
    log(g,`${Up(na(n))} ${nv(n,'conquista','conquistano')} ${rg(i)}: +${m} medagli${m>1?'e':'a'}. Per ${na(old)}, +${R[i].sv} stress.`,i);
    if(NAT[old].cap===i){let k=0;for(const x of RES){g.nat[n][x]+=O[x];k+=O[x];O[x]=0}if(k)log(g,`Cade la capitale: ${na(n)} ${nv(n,'saccheggia','saccheggiano')} ${k} ${k===1?'risorsa':'risorse'}.`,i)}
    if(i==='mos'||i==='ger')dissolve(g)}
  else log(g,`${Up(na(n))} ${nv(n,'occupa','occupano')} ${rg(i)}.`,i);delete r.nside;Z.preso(g,i,n,old);C.preso(g,i,n,old)}
const dissolve=g=>{if(g.pact){g.pact=false;log(g,'Il patto nippo-sovietico si dissolve.')}};
// ---------- Fase 5 ----------
// Ogni portaerei amica fa posto a 2 aerei, tra caccia e bombardieri tattici. g.imb: chi è già a bordo
export const PONTE=2;const diPonte=t=>t==='ftr'||t==='tac',alleati=(g,n,m)=>m===n||(m!=='NEU'&&side(m)===side(n)&&!atPeace(g,n)&&!atPeace(g,m));
const bordo=(g,i,n)=>{let k=0;for(const m in g.reg[i].u)if(alleati(g,n,m))for(const t in g.imb?.[i]?.[m]||{})k+=Math.min(g.imb[i][m][t],g.reg[i].u[m][t]||0);return k};
export const posti=(g,n,i)=>{if(!R[i].sea)return 0;let k=0;for(const m in g.reg[i].u)if(alleati(g,n,m))k+=PONTE*(g.reg[i].u[m].cv||0);return k-bordo(g,i,n)};
// Chi deve atterrare e dove può farlo. Prima i territori amici, poi le portaerei con posto; opt vuoto: aerei perduti
export function landings(g){const o=[],senza=[],pr={},libero=(n,i)=>posti(g,n,i)-(pr[i+side(n)]||0);
  for(const i of IDS)for(const n in g.reg[i].u)for(const [ts,rg] of[[['ftr','tac','bmb'],2],[['b29'],3]]){if(n==='NEU')continue;const a={};for(const t of ts)if(g.reg[i].u[n][t])a[t]=g.reg[i].u[n][t];if(!Object.keys(a).length||(friendlyTerr(g,n,i)&&landOk(g,n,i)))continue;
    if(R[i].sea){let sp=posti(g,n,i)+bordo(g,i,n);for(const t of['tac','ftr'])if(a[t]){const c=Math.min(a[t],g.imb?.[i]?.[n]?.[t]||0,Math.max(0,sp));sp-=c;if(!(a[t]-=c))delete a[t]}if(!Object.keys(a).length)continue}
    const d=airReach(i,rg+C.gittata(g,n)+Z.serbatoi(n)),opt=Object.keys(d).filter(j=>friendlyTerr(g,n,j)&&landOk(g,n,j)).sort((x,y)=>score(y)-score(x)),navi=Object.keys(d).filter(j=>inPlay(g,j)&&posti(g,n,j)>0).sort((x,y)=>d[x]-d[y]);function score(j){return (foes(g,j,n,'L')?-20:0)+Math.min(8,mates(g,j,n,'L'))+(R[j].adj.some(k=>!R[k].sea&&!friendlyTerr(g,n,k)&&g.reg[k].own!=='NEU')?3:0)+(R[j].cap?1:0)-d[j]}
    (opt.length?o:senza).push({reg:i,n,u:a,opt,navi})}
  const L=[];for(const x of senza){for(const j of x.navi){const u={};let k=libero(x.n,j);for(const t of['tac','ftr'])while(x.u[t]&&k>0){u[t]=(u[t]||0)+1;k--;if(!--x.u[t])delete x.u[t]}if(cnt(u)){pr[j+side(x.n)]=(pr[j+side(x.n)]||0)+cnt(u);L.push({reg:x.reg,n:x.n,u,opt:[j]})}}if(cnt(x.u))L.push({reg:x.reg,n:x.n,u:x.u,opt:[]})}
  for(const {navi,...x} of o)L.push(Object.keys(x.u).every(diPonte)?{...x,opt:[...x.opt,...navi.filter(j=>libero(x.n,j)>=cnt(x.u))]}:x);return L}
// Prima di confermare: quali aerei di n, con questi ordini, resterebbero senza un posto dove tornare.
// persi: nessuna pista né portaerei; forse: si salvano solo conquistando una delle regioni in via
export function rientro(g,n,ord=g.nat[n].orders){const h={...g,imb:cl(g.imb||{}),reg:cl(g.reg),...(g.phase===2&&g.car?{car:g.nat[n].card?{[n]:g.nat[n].card}:{}}:{})};
  for(const o of ord)if(o.k!=='L')for(const t in o.u){const c=Math.min(o.u[t],units(h,o.from,n)[t]||0);if(c){add(h,o.from,n,t,-c);add(h,o.to,n,t,c);sbarca(h,o.from,n,t,c)}}
  const look=()=>{const m={};for(const L of landings(h))if(L.n===n&&!L.opt.length)for(const t in L.u)(m[L.reg]=m[L.reg]||{})[t]=(m[L.reg]?.[t]||0)+L.u[t];return m};
  const x=look();if(!Object.keys(x).length)return[];const via=IDS.filter(i=>!R[i].sea&&!friendlyTerr(g,n,i)&&(ord.some(o=>o.k==='L'&&o.to===i)||mates(g,i,n,'L')));for(const i of via)h.reg[i].own=n;const y=look();
  return Object.keys(x).map(i=>{const persi=y[i]||{},forse={};for(const t in x[i]){const c=x[i][t]-(persi[t]||0);if(c>0)forse[t]=c}const d=airReach(i,4);return{reg:i,persi,forse,via:via.filter(j=>j in d)}})}
const sbarca=(g,i,n,t,c)=>{const q=g.imb?.[i]?.[n];if(q?.[t])q[t]=Math.max(0,q[t]-c)};
const landOk=(g,n,i)=>allowed(g,n,i,'A')&&Z.pista(n,i)&&!(g.stalin&&(n==='UK'||n==='USA')&&R[i].w==='USSR')&&!(g.sino&&n==='USSR'&&R[i].w==='CHN');
export function land(g,L,to){if(to&&R[to].sea&&posti(g,L.n,to)<cnt(L.u))to=L.opt.find(j=>!R[j].sea);for(const t in L.u){add(g,L.reg,L.n,t,-L.u[t]);if(to){add(g,to,L.n,t,L.u[t]);if(R[to].sea){const q=((g.imb=g.imb||{})[to]=g.imb[to]||{});(q[L.n]=q[L.n]||{})[t]=(q[L.n][t]||0)+L.u[t]}}else casual(g,L.n,t,L.u[t])}if(!to)log(g,`${NAT[L.n].n}: aerei perduti ${rg(L.reg,'in')}, senza una pista o una portaerei dove atterrare.`,L.reg)}
export const cap=(g,i)=>Math.max(0,R[i].sv-g.reg[i].bomb-(g.reg[i].rad||0)+(g.tech?.[g.reg[i].own]?.includes('ind')?1:0)+(g.reg[i].hi?1:0));
export function deploy(g){g.phase=5;for(const i in g.nuke||{}){const n=g.nuke[i].n;g.nuk[n].b++;log(g,`${NAT[n].n}: lancio ${rg(i,'su')} annullato, la bomba rientra.`,i)}if(g.nuk)g.nuke={};delete g.imb;for(const i of IDS)if(R[i].sea)for(const n in g.reg[i].u)for(const t in g.reg[i].u[n])if(U[t].k==='A')((g.imb=g.imb||{})[i]=g.imb[i]||{})[n]={...g.imb[i][n],[t]:g.reg[i].u[n][t]};
    for(const n of g.order){const N=g.nat[n];if(has(g,'alc')&&!NAT[n].mil&&g.reg[NAT[n].cap].own===n){const c={};for(const i in N.build)if(g.reg[i].own===n)for(const t in N.build[i])if(U[t]&&!diMare(t)&&!U[t].sp)c[t]=(c[t]||0)+N.build[i][t];for(const t in c)if(U[t]&&c[t]>=(ALC.tot[t]||ALC.tot[U[t].k])){add(g,NAT[n].cap,n,t,1);log(g,`Guerra totale: ${uq(t,1)} in più per ${na(n)}.`,NAT[n].cap)}}
    for(const i in N.build){if(g.reg[i].own!==n)continue;const b=N.build[i];let left=cap(g,i);const z=b.sea&&ports(g,i).includes(b.sea)?b.sea:bestSea(g,n,i);
      for(const t of['shb','bb','cv','cr','gen','htk','b29','bmb','tac','arm','ftr','dd','ss','esc','tra','tdk','sce','mec','par','mar','art','bun','inf']){const k=b[t]||0;if(!k)continue;const m=Math.min(k,left);left-=m;const to=diMare(t)?z:i;if(m&&to){add(g,to,n,t,m);log(g,`${NAT[n].n}: ${uq(t,m)} in campo ${rg(to,'in')}.`,to)}if(k>m)casual(g,n,t,k-m)}}N.build={}}
  g.phase=6}
export const diMare=t=>U[t].k==='N'||U[t].k==='T';
export const ports=(g,i)=>R[i].adj.filter(j=>R[j].sea&&inPlay(g,j));
export const bestSea=(g,n,i)=>ports(g,i).sort((a,b)=>(mates(g,b,n,'N')-2*foes(g,b,n,'N'))-(mates(g,a,n,'N')-2*foes(g,a,n,'N')))[0];
// ---------- Fase 6 ----------
export const casPts=c=>Object.entries(c).reduce((s,[t,k])=>s+U[t].cas*k,0);
export const casStress=p=>p>=110?6:p>=90?5:p>=70?4:p>=52?3:p>=36?2:p>=20?1:0;
export function moraleCas(g){const rep={};for(const n of ORDER){const N=g.nat[n];if(!N.alive)continue;const p=casPts(N.cas),s=casStress(p);rep[n]={p,s,cas:N.cas};N.stress+=s;N.cas={}}return rep}
export function cancelStress(g,n,k){const N=g.nat[n];k=Math.min(k,N.medals,N.stress);N.medals-=k;N.stress-=k;return k}
export function evalStress(g,n){const N=g.nat[n],z=N.zone,th=NAT[n].th;while(N.stress>=th&&N.zone<5){N.zone++;N.stress-=th}
  let un=0,te=0;for(const i of IDS){un+=cnt(units(g,i,n));if(g.reg[i].own===n)te++}if((!un||!te)&&N.zone<5)N.zone++;if(N.zone>z)log(g,`Il fronte interno ${na(n,'di')} peggiora: zona ${ZONES[N.zone].toLowerCase()}.`)}
export const canRelieve=(g,n)=>g.nat[n].zone>0&&g.nat[n].medals>=NAT[n].th;
export function relieve(g,n){if(!canRelieve(g,n))return;g.nat[n].medals-=NAT[n].th;g.nat[n].zone--;log(g,`${Up(na(n))} ${nv(n,'risolleva','risollevano')} il morale: zona ${ZONES[g.nat[n].zone].toLowerCase()}.`)}
export function penalties(g){for(const n of g.order){const N=g.nat[n];if(!N.alive)continue;if(N.zone>=1)for(let k=0;k<3;k++)pay(g,n);
    if(N.zone>=5){let k=N.stress;const l=[];for(const i of IDS){const u=units(g,i,n);for(const t in u)for(let j=0;j<u[t];j++)l.push([i,t])}l.sort((a,b)=>U[a[1]].v-U[b[1]].v);const c=Math.min(k,l.length);for(let j=0;j<c;j++){add(g,l[j][0],n,l[j][1],-1);casual(g,n,l[j][1])}if(c)log(g,`${NAT[n].n}: ${c===1?'1 unità diserta':c+' unità disertano'}.`)}}
  if(g.nat.USSR){if(g.nat.USSR.zone>=4||g.nat.JAP.zone>=4)dissolve(g);if(embattled(g,'mos')||embattled(g,'ger'))dissolve(g);if(g.nat.USSR.zone>=4){g.stalin=false;g.sino=false}if(g.nat.CHN.zone>=4)g.sino=false}g.phase=7}
// ---------- Fase 7 ----------
export function tradeOptions(g,n){const N=g.nat[n];if(NAT[n].mil||N.traded||!N.alive)return[];const S=side(n);return IDS.filter(i=>R[i].tr&&inPlay(g,i)).filter(i=>{const r=g.reg[i];if(embattled(g,i))return false;if(r.own!=='NEU'&&side(r.own)!==S)return false;
    const ld=R[i].adj.some(j=>!R[j].sea&&g.reg[j].own!=='NEU'&&side(g.reg[j].own)===S&&!embattled(g,j));const se=N.zone<2&&ports(g,i).some(z=>!foes(g,z,n,'N')&&(S==='AL'||r.own!=='NEU'||mates(g,z,n,'N')));return ld||se}).map(i=>({reg:i,get:R[i].tr}))}
export function trade(g,n,o,give){const N=g.nat[n];if(N.traded||give===o.get||N[give]<RATE[give])return false;N[give]-=RATE[give];N[o.get]+=RATE[o.get];N.traded=true;log(g,`${Up(na(n))} ${nv(n,'commercia','commerciano')} con ${rg(o.reg)}: +${RATE[o.get]} ${RN[o.get].toLowerCase()}.`,undefined,n);return true}
export const afford=(g,n,t,k=1)=>U[t].cost.every((c,j)=>g.nat[n][RES[j]]>=c*k);
export function canBuild(g,n,i,t){if(!typesFor(g,n).includes(t))return 'Unità non disponibile';const r=g.reg[i];if(r.own!==n)return 'non controllato';if(Z.chiuso(g,i))return 'accerchiato: qui non arriva nulla';if(U[t].sp===2&&owned(g,n,t)>=limit(n,t))return 'limite raggiunto';const N=g.nat[n];
  if(NAT[n].mil&&t==='inf'){if(!R[i].mob&&!ind(g,i))return 'non è un centro di reclutamento';if((N.mobd?.[i]||0)>=R[i].sv)return 'limite raggiunto'}
  else{if(!ind(g,i))return 'qui non c’è una fabbrica';if(diMare(t)&&!ports(g,i).length)return 'nessun porto';const b=N.build[i]||{};let s=0;for(const x in b)if(x!=='sea')s+=b[x];if(s>=cap(g,i))return 'capacità industriale esaurita'}
  return afford(g,n,t)?null:'risorse insufficienti'}
export function build(g,n,i,t){const e=canBuild(g,n,i,t);if(e)return e;const N=g.nat[n];U[t].cost.forEach((c,j)=>N[RES[j]]-=c);
  if(NAT[n].mil&&t==='inf'){(N.mobd=N.mobd||{})[i]=(N.mobd[i]||0)+1;add(g,i,n,'inf',1);return null}
  const b=N.build[i]||(N.build[i]={});b[t]=(b[t]||0)+1;return null}
export function unbuild(g,n,i,t){const N=g.nat[n];if(NAT[n].mil&&t==='inf'){if(!N.mobd?.[i])return;N.mobd[i]--;add(g,i,n,'inf',-1)}else{const b=N.build[i];if(!b?.[t])return;b[t]--;if(!b[t])delete b[t];if(!Object.keys(b).some(x=>x!=='sea'))delete N.build[i]}U[t].cost.forEach((c,j)=>N[RES[j]]+=c)}
export function buyGoods(g,n){const N=g.nat[n];if(N.oil+N.iron+N.mat<5)return false;for(let k=0;k<5;k++)pay(g,n);N.medals++;return true}
export function vcCount(g){const c={AX:0,AL:0};for(const i of VC){const o=g.reg[i].own;if(o!=='NEU')c[side(o)]++}return c}
// Miniera, impianto, reattore e ricerca completa: una città chiave nel conteggio di fine partita, al massimo una per schieramento
export const nukePower=(g,n)=>!!g.nuk?.[n]&&g.nat[n].alive&&g.nuk[n].st>=NUC.stages&&!!reactor(g,n)&&['u','h'].every(k=>sources(g,n).some(x=>x[1]===k));
// fotografia pubblica a fine round: proprietari, città, perdite. Serve al giornale e al finale
const snap=(g,r)=>{if(g.hist)g.hist.push({r,o:IDS.map(i=>{const k=ORDER.indexOf(g.reg[i].own);return k<0?'-':k}).join(''),v:{...vcCount(g)},l:{...g.loss}})};
export function endRound(g){for(const n of ORDER){const N=g.nat[n];delete N.mobd;if(!N.alive)continue;let un=0;for(const i of IDS)un+=cnt(units(g,i,n));if(!un&&N.zone>=5){N.alive=false;N.gone=true;for(const r of RES)N[r]=0;N.build={};log(g,`${nv(n,'Crolla','Crollano')} ${na(n)}: fuori dalla guerra.`);
      for(const i of IDS)if(g.reg[i].own===n){const a=g.order.find(m=>m!==n&&side(m)===side(n)&&cnt(units(g,i,m)));if(a)g.reg[i].own=a}}}
  const sc={...SCEN[g.cfg.scen]};if(Z.sconto(g))sc.max=Math.max(g.round,sc.max-Z.sconto(g));const ax=sc.cap.AX(g),al=sc.cap.AL(g);
  const v=vcCount(g);let w=null,why='';
  if(g.cfg.victory==='vc'){for(const s of['AX','AL'])if(v[s]>=sc.vc[s]){w=s;why=`${v[s]} città chiave`}}
  else if(g.cfg.victory==='eco'){const e=svSum(g),m=ALC.eco[g.cfg.scen];for(const s of['AX','AL'])if(e[s]>=m[s]){w=s;why=`economia dominante, valore ${e[s]}`}}
  else if(g.cfg.victory!=='sera'&&ax!==al){w=ax?'AX':'AL';why='obiettivi strategici conquistati'}
  if(!w){const z=Z.fine(g);if(z){w=z.w;why=z.why}}
  if(!w)for(const s of['AX','AL'])if(!ORDER.some(n=>side(n)===foe(s)&&g.nat[n].alive)){w=s;why='collasso di tutte le nazioni nemiche'}
  // a pari punti vince chi ha perso meno unità; se sono pari anche quelle, chi partiva in svantaggio
  if(!w&&g.cfg.victory==='sera'){if(g.round>=SERA.round){const p=punti(g),l={AX:0,AL:0};for(const n in g.loss)if(NAT[n])l[side(n)]+=g.loss[n];const d=p.AX-p.AL||l.AL-l.AX||g.sera.h[0]-g.sera.h[1]||-1;w=d>0?'AX':'AL';why=p.AX===p.AL?`${p.AX} punti pari, meno unità perse`:`punteggio finale ${Math.max(p.AX,p.AL)} a ${Math.min(p.AX,p.AL)}`}}
  else if(!w&&sc.goal&&g.cfg.victory==='vc'&&g.round>=sc.max){const np=s=>Object.keys(g.nuk||{}).some(n=>side(n)===s&&nukePower(g,n))?1:0;v.AX+=np('AX')-np('AL');w=v.AX>=sc.goal?'AX':'AL';why=`${v.AX} città chiave su ${sc.goal} richieste all’attaccante dopo ${sc.max} round`}
  else if(!w&&sc.tempo&&g.cfg.victory==='cap'&&g.round>=sc.max){w=sc.tempo;why=`l’attacco si è fermato dopo ${sc.max} round`}
  else if(!w&&sc.max&&g.round>=sc.max){const n=svSum(g),d=s=>n[s]-g.sv0[s];w=d('AX')>d('AL')?'AX':'AL';why=`più valore strategico guadagnato in ${sc.max} round`}
  if(!w&&g.cfg.victory==='lim'&&g.round>=6){const z=s=>ORDER.filter(n=>side(n)===s).reduce((a,n)=>a+(g.nat[n].alive?g.nat[n].zone:6)+(g.nat[n].stress-g.nat[n].medals)/100,0);w=z('AX')<z('AL')?'AX':'AL';why='minor stress dopo 6 round'}
  snap(g,g.round);if(w){g.over={w,why};log(g,`Vittoria: ${SIDE[w]}. ${Up(why)}.`)}g.round++;g.phase=1;return w}
export const clone=cl;
// Probabilità di vittoria: simula lo scontro sulle forze presenti più quelle in arrivo
export function odds(g,n,to,extra,N=160){const h={...g,loss:null,hist:null,nat:cl(g.nat),nuke:{},seed:(g.seed^0x5bd1e995)|0,done:{},cf:{},landed:{...g.landed},drop:{...(g.drop||{})},log:[],...(g.phase===2&&g.car?{car:g.nat[n].card?{[n]:g.nat[n].card}:{}}:{}),reg:{...g.reg,[to]:cl(g.reg[to])}};
  for(const e of extra){const u=h.reg[to].u;u[n]={...(u[n]||{})};for(const t in e.u)u[n][t]=(u[n][t]||0)+e.u[t];if(R[e.from].sea&&!R[to].sea)h.landed[to]={[e.from]:1};if(e.u.par)h.drop[to]=1}
  if(h.reg[to].own==='NEU'&&!R[to].sea)h.reg[to].nside=foe(side(n));const ty=hotType(h,to);if(ty!=='land'&&ty!=='sea')return null;const me=side(n);let win=0,la=0,ld=0;const b0=createBattle(h,to);const A0=b0.B[me].length,D0=b0.B[foe(me)].length;
  for(let k=0;k<N;k++){const b=createBattle(h,to);applyStances(b,'AX');applyStances(b,'AL');for(const e of(g.cfg.combat==='dcol'?dcolBattle(h,b):d6Battle(h,b)))if(b.round>25)b.stop=true;
    const lv=(q,c)=>b.B[q].filter(x=>!x.dead&&(!c||U[x.t].k===c)&&!x.esc).length;la+=A0-b.B[me].filter(x=>!x.dead).length;ld+=D0-b.B[foe(me)].filter(x=>!x.dead).length;const c=R[to].sea?'N':'L';if(!lv(foe(me),c)&&(R[to].sea||lv(me,'L')))win++}
  return{p:win/N,la:la/N,ld:ld/N,a:A0,d:D0}}
