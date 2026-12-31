import {MAP as MONDO} from './mapdata.js';import {RAIL,FERRY} from './raildata.js';import vn from './mappe/vn.js';import kr from './mappe/kr.js';import gg from './mappe/gg.js';import gf from './mappe/gf.js';import no from './mappe/no.js';import st from './mappe/st.js';import cp from './mappe/cp.js';import fa from './mappe/fa.js';import al from './mappe/al.js';import si from './mappe/si.js';import {NAZ,ARTI,NEL,VESTI,TEATRI} from './teatri.js';import {PACCHI} from './pacchi.js';
// MAP, IDS, ORDER e VC descrivono il teatro in uso e cambiano sul posto; R e NAT contengono tutti i teatri (gli id non si ripetono)
export const MAPPE={ww:{...MONDO,th:'ww',wrap:1,rail:RAIL,ferry:FERRY},vn,kr,gg,gf,no,st,cp,fa,al,si,...Object.fromEntries(Object.entries(PACCHI).map(([k,q])=>[k,q.mappa]))};
export const MAP={...MAPPE.ww};
export const R=Object.assign({},...Object.values(MAPPE).map(m=>m.reg)), IDS=[...MAP.ids];
export const ORDER=[...TEATRI.ww.ord];
export const NAT={
  GER:{n:'Germania',s:'AX',c:'#66707f',th:6,cap:'ger'}, ITA:{n:'Italia',s:'AX',c:'#7f9d4b',th:4,cap:'ita',max:6}, JAP:{n:'Giappone',s:'AX',c:'#d9772f',th:7,cap:'gia'},
  USSR:{n:'Unione Sovietica',s:'AL',c:'#a8443b',th:6,cap:'mos'}, UK:{n:'Inghilterra',s:'AL',c:'#c9ae7a',th:6,cap:'gbr'}, USA:{n:'Stati Uniti',s:'AL',c:'#4f8c5c',th:5,cap:'use'}, CHN:{n:'Cina',s:'AL',c:'#dcbb3d',th:4,cap:'cin',max:6,mil:1},
  ...NAZ,NEU:{n:'Neutrale',s:null,c:'#cdcdc2'}};
export const SIDE={AX:'Asse',AL:'Alleati'};
// k: categoria; col: colore del dado che colpisce; cost [petrolio,ferro,provviste]; cas: punti perdita; a/d/v: valori classici d6
export const U={
  inf:{n:'Fanteria',k:'L',col:'Y',cost:[0,0,2],cas:2,a:1,d:2,v:3}, art:{n:'Artiglieria',k:'L',col:'B',cost:[0,2,1],cas:2,a:2,d:2,v:4}, arm:{n:'Corazzati',k:'L',col:'G',cost:[1,2,1],cas:4,a:3,d:3,v:6},
  ftr:{n:'Caccia',k:'A',col:'G',cost:[2,1,1],cas:4,a:3,d:4,v:10}, bmb:{n:'Bombardieri',k:'A',col:'R',cost:[2,2,1],cas:6,a:4,d:1,v:12},
  ss:{n:'Sommergibili',k:'N',col:'Y',cost:[1,2,1],cas:6,a:2,d:1,v:6}, cr:{n:'Incrociatori',k:'N',col:'B',cost:[2,3,2],cas:10,a:3,d:3,v:12}, cv:{n:'Portaerei',k:'N',col:'G',cost:[4,3,3],cas:20,a:1,d:2,v:14}, bb:{n:'Corazzate',k:'N',col:'R',cost:[3,4,3],cas:20,a:4,d:4,v:20},
  mec:{n:'Meccanizzati',k:'L',col:'Y',cost:[1,1,2],cas:3,a:1,d:2,v:4.5,sp:1}, mar:{n:'Marines',k:'L',col:'Y',cost:[0,1,2],cas:3,a:1,d:2,v:4,sp:1}, par:{n:'Paracadutisti',k:'L',col:'Y',cost:[1,0,2],cas:3,a:1,d:2,v:4,sp:1},
  htk:{n:'Carri pesanti',k:'L',col:'G',cost:[2,3,1],cas:6,a:4,d:4,v:9,sp:1}, bun:{n:'Bunker',k:'L',col:'B',cost:[0,3,1],cas:2,a:0,d:3,v:5,sp:1}, tac:{n:'Bombardieri tattici',k:'A',col:'G',cost:[2,2,1],cas:5,a:4,d:3,v:11,sp:1}, dd:{n:'Cacciatorpediniere',k:'N',col:'B',cost:[1,2,1],cas:6,a:2,d:2,v:8,sp:1},
  b29:{n:'B-29',k:'A',col:'R',cost:[2,3,1],cas:7,a:5,d:2,v:14,nuc:1},
  sce:{n:'Truppe scelte',k:'L',col:'Y',cost:[0,1,3],cas:3,a:2,d:3,v:5,sp:2}, tdk:{n:'Cacciacarri',k:'L',col:'B',cost:[1,2,1],cas:4,a:2,d:4,v:5.5,sp:2}, gen:{n:'Quartieri generali',k:'L',col:'G',cost:[2,2,2],cas:8,a:3,d:3,v:13,sp:2},
  esc:{n:'Corvette',k:'N',col:'Y',cost:[1,1,1],cas:4,a:1,d:2,v:5.5,sp:2}, shb:{n:'Super corazzate',k:'N',col:'R',cost:[4,6,4],cas:26,a:5,d:5,v:26,nd:2,sp:2},
  tra:{n:'Trasporti',k:'T',col:'Y',cost:[1,1,1],cas:3,a:0,d:0,v:4},
  cf:{n:'Caccia imbarcati',k:'A',col:'G',cost:[0,0,0],cas:4,a:3,d:4,v:10}};
export const TYPES=['inf','sce','mec','mar','par','art','tdk','arm','htk','gen','bun','ftr','tac','bmb','b29','tra','ss','esc','dd','cr','cv','bb','shb'];
export const HINT={sce:'più forti della fanteria in attacco e in difesa',tdk:'in difesa, 1 dado in più contro i corazzati',gen:'3 dadi in più se hanno con sé 4 unità di terra della stessa nazione',esc:'costano poco e scovano i sommergibili',shb:'ogni nazione ne ha poche; servono 4 colpi per affondarle',b29:'volano fino a 3 regioni, si difendono meglio e portano l’atomica',mec:'percorrono 2 territori, se il primo è amico',mar:'2 dadi in più quando sbarcano',par:'si lanciano fino a 2 regioni di distanza, con 1 dado in più',htk:'lenti, ma quasi inarrestabili',bun:'non si muovono, ma sono molto forti in difesa',tac:'i più efficaci contro terra e navi',dd:'impediscono ai sommergibili di immergersi',tra:'ognuno porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante'};
// Posture: [nome, dadi contro aerei, dadi contro superficie, colpi per eliminare, vulnerabile al bianco]
export const ST={
  L:{sce:{def:['Difensiva',0,3,2,1],off:['Offensiva',0,4,2,1]},tdk:{def:['Difensiva',0,3,2,1],off:['Offensiva',0,2,2,1]},gen:{def:['Difensiva',1,2,3,1],off:['Offensiva',0,3,3,1]},mec:{def:['Difensiva',0,2,2,1],off:['Offensiva',0,3,2,1]},mar:{def:['Difensiva',0,1,2,1],off:['Offensiva',0,2,2,1]},par:{def:['Difensiva',0,1,2,1],off:['Offensiva',0,2,2,1]},htk:{def:['Difensiva',1,3,3,1],off:['Offensiva',0,5,3,1]},bun:{std:['Fissa',1,3,3,1]},tac:{air:['Aria',2,0,2,1],gnd:['Suolo',0,4,2,1]},inf:{def:['Difensiva',0,1,2,1],off:['Offensiva',0,2,1,1]},art:{aa:['Antiaerea',2,1,2,1],gnd:['Terrestre',0,2,2,1]},arm:{def:['Difensiva',1,2,3,1],off:['Offensiva',0,4,2,1]},
     ftr:{air:['Aria',3,0,2,1],gnd:['Suolo',0,3,2,1]},cf:{air:['Aria',3,0,2,1],gnd:['Suolo',0,3,2,1]},b29:{gnd:['Aria/Suolo',2,4,2,1],strat:['Strategica',2,0,2,1]},bmb:{gnd:['Aria/Suolo',1,4,2,1],strat:['Strategica',1,0,2,1]}},
  S:{esc:{std:['Scorta',1,1,2,1]},shb:{aa:['Antiaerea',2,5,4,1],off:['Offensiva',1,6,4,1]},dd:{std:['Caccia',1,2,2,1]},tac:{air:['Aria',2,0,2,1],gnd:['Superficie',0,4,2,1]},ss:{std:['Attacco',0,2,2,0]},cr:{esc:['Scorta',2,2,2,0],off:['Offensiva',1,3,2,1]},cv:{aa:['Antiaerea',2,1,3,1],off:['Offensiva',1,2,3,1]},bb:{aa:['Antiaerea',2,3,3,1],off:['Offensiva',1,4,3,1]},
     ftr:{air:['Aria',3,0,2,1],gnd:['Superficie',0,3,2,1]},cf:{air:['Aria',3,0,2,1],gnd:['Superficie',0,3,2,1]},b29:{gnd:['Superficie',2,3,2,1]},bmb:{gnd:['Superficie',1,3,2,1]}}};
export const DIE='YYYYBBBGGRKW'; // d12: 4 gialle, 3 blu, 2 verdi, 1 rossa, 1 nera, 1 bianca
export const ZONES=['Bianca','Blu','Gialla','Arancione','Rossa','Grigia'];
export const ZDESC=['Il paese regge: nessuna penalità','Disordini civili: paghi 3 risorse a ogni round','Ferrovie e porti fuori uso: niente scambi via mare','Rifornimenti interrotti: 3 ordini in meno','Collasso economico: nessuna nuova risorsa','Diserzioni di massa: perdi tante unità quanto è lo stress'];
export const PHASES=['','Economia','Pianificazione','Movimento','Combattimento','Schieramento','Morale','Produzione'];
export const RES=['oil','iron','mat'],RN={oil:'Petrolio',iron:'Ferro',mat:'Provviste'},RATE={oil:2,iron:3,mat:5};
const p=s=>Object.fromEntries(s.split(' ').map(x=>{const [,n,t]=x.match(/^(\d+)(\w+)$/);return [t,+n]}));
// Schieramento iniziale originale (primavera 1942)
export const SETUP={
  GER:{ger:'3inf 1art 2arm 2ftr 1bmb',fra:'3inf 1art 1arm 1ftr',pol:'2inf 1art 1arm',blc:'2inf 1arm',nor:'2inf 1ftr',fin:'3inf',ucr:'4inf 1art 3arm 1ftr',bie:'4inf 2art 2arm 1ftr',alg:'1inf 1arm',lib:'1inf 1arm',sbal:'1ss 1cr',soce:'3ss',sisl:'2ss',snrv:'1bb 1ss'},
  ITA:{ita:'3inf 1art 1arm 1ftr',gre:'2inf',lib:'2inf 1art 1arm 1ftr',smee:'1bb 1cr 1ss'},
  JAP:{gia:'4inf 1art 1arm 2ftr 1bmb',cor:'1inf',man:'3inf 1art 1arm 1ftr',pec:'2inf 1art',sha:'4inf 1art 1ftr',for:'1inf 1ftr',ics:'2inf 1art 1ftr',bir:'2inf 1art',mal:'2inf',ido:'2inf',fil:'2inf 1art',iwo:'1inf',car:'1inf 1ftr',mar:'1inf',sal:'2inf',stok:'1bb 2cv 1cr',sfil:'1cv 1cr 1ss',scrl:'1cr 1cv 1ss',scis:'1cr'},
  USSR:{mos:'7inf 2art 3arm 2ftr',len:'5inf 2art 1ftr',sta:'6inf 1art 2arm',ura:'3inf 1art 1arm 1bmb',kaz:'1inf',sib:'2inf',est:'4inf 1art',sbar:'1ss 1cr',sbal:'1ss'},
  UK:{gbr:'3inf 1art 1arm 3ftr 2bmb',can:'1inf 1arm',cao:'1inf',egi:'3inf 1art 2arm 1ftr',meo:'1inf',ira:'1inf',ind:'5inf 1art 1ftr',saf:'1inf',afe:'1inf',auo:'1inf',aue:'2inf 1art 1ftr',nzl:'1inf',gui:'1inf',snrd:'1bb 2cr 1cv',smee:'1cr',sibe:'1cr 1ss',srab:'1cr 1cv',slab:'1cr',ssud:'1cr'},
  USA:{use:'3inf 1art 2arm 1ftr 1bmb',usc:'2inf 1arm 1bmb',usw:'2inf 1art 1ftr',ala:'1inf',mes:'1inf',haw:'2inf 1ftr',bra:'1inf',gbr:'1inf 1ftr',gro:'1inf',sesu:'2cr 1ss 1bb',shaw:'1cv 1cr 1ss',scal:'1cv 1cr 1bb',scor:'1cv 1cr'},
  CHN:{cin:'6inf 1art',cis:'5inf 1art',cno:'2inf'}};
for(const n in SETUP)for(const r in SETUP[n])SETUP[n][r]=p(SETUP[n][r]);
export const VC=IDS.filter(i=>R[i].vc);
const SG={sce:'reparto scelto',tdk:'cacciacarri',gen:'quartier generale',esc:'corvetta',shb:'super corazzata',inf:'fanteria',art:'artiglieria',arm:'corazzato',ftr:'caccia',bmb:'bombardiere',ss:'sommergibile',cr:'incrociatore',cv:'portaerei',bb:'corazzata',cf:'caccia imbarcato',b29:'B-29',mec:'meccanizzato',mar:'reparto di marines',par:'reparto di paracadutisti',htk:'carro pesante',bun:'bunker',tac:'bombardiere tattico',dd:'cacciatorpediniere',tra:'trasporto'};
const PL={inf:'fanterie',art:'artiglierie',b29:'B-29',mar:'reparti di marines',par:'reparti di paracadutisti',sce:'reparti scelti'};
const UN=Object.fromEntries(Object.keys(U).map(t=>[t,[U[t].n,SG[t],PL[t],HINT[t]]]));
// nome con la maiuscola accanto a un numero: «1 Torre incantata», ma «1 Fanteria»
export const un1=(t,c)=>c!==1||/^(fanteria|artiglieria|reparto|squadr|battaglion|branco|ciurma|capsula)/.test(SG[t])?U[t].n:SG[t][0].toUpperCase()+SG[t].slice(1);
export const uq=(t,c)=>`${c} ${c===1?SG[t]:PL[t]||U[t].n.toLowerCase()}`;
// ---------- italiano: articoli e preposizioni articolate per nazioni, territori e mari ----------
const ART={la:'la ger fra pol nor fin bie gre lib sib gbr nzl gui cor man cis mal bir tur spa sve mon gro ven','l’':'ita ucr alg kaz est egi ira ind afe afo auo aue ala ics ara afg arg',il:'can cao meo saf sud con mad mes bra gia',i:'blc',gli:'ura use usc usw',le:'haw ido fil car mar sal',lo:'cno'},AN={GER:'la',ITA:'l’',JAP:'il',USSR:'l’',UK:'l’',USA:'gli',CHN:'la',NEU:'i'};
for(const n in NAZ)AN[n]=NAZ[n].a;const LA={};for(const A of[ART,ARTI])for(const a in A)for(const i of A[a].split(' '))LA[i]=a;
<<<<<<< HEAD
const mare=n=>/^(Mar|Mare|Largo|Golfo|Capo|Canale|Mediterraneo|Pacifico|Tirreno|Basso)\b/.test(n)?'il':/^Stretto/.test(n)?'lo':/^(Atlantico|Oceano|Alto)/.test(n)?'l’':/^Approcci/.test(n)?'gli':/^(Acque|Bocche)/.test(n)?'le':'la';
=======
const mare=n=>/^(Mar|Mare|Largo|Golfo|Capo|Canale|Mediterraneo|Pacifico|Tirreno|Vuoto|Settore)\b/.test(n)?'il':/^Stretto/.test(n)?'lo':/^(Atlantico|Oceano|Abisso|Orbita|Anello)/.test(n)?'l’':/^Approcci/.test(n)?'gli':/^(Acque|Bocche)/.test(n)?'le':'la';
>>>>>>> catalogo
const RAD={di:'de',a:'a',da:'da',in:'ne',su:'su'},COD={la:'lla ','l’':'ll’',il:'l ',i:'i ',gli:'gli ',le:'lle ',lo:'llo '};
export const uni=(a,p,n)=>!a?(p?(p==='in'?'a':p)+' ':'')+n:!p?a+(a==='l’'?'':' ')+n:RAD[p]?RAD[p]+COD[a]+n:`${p} ${a}${a==='l’'?'':' '}${n}`;
// arti:{in:'…'} vale per le regioni senza articolo in cui si sta «in» e non «a» («in Satsuma»)
// na('GER','di') → «della Germania»; rg('mos','in') → «a Mosca»; rg('fra','in') → «in Francia»
export const na=(n,p='')=>n==='NEU'?uni('i',p,'neutrali'):uni(AN[n],p,NAT[n].n);
export const rg=(i,p='')=>{const x=R[i],a=x.sea?mare(x.n):LA[i]||'';if(a==='in')return p==='in'?'in '+x.n:uni('',p,x.n);return p==='in'&&!x.sea&&!NEL.includes(i)&&['la','l’','il'].includes(a)?'in '+x.n:uni(a,p,x.n)};
export const PARTI={Asse:'l’',Occidente:'l’',Alleati:'gli','Blocco orientale':'il',Nord:'il',Sud:'il','Nazioni Unite':'le','Imperi centrali':'gli',Intesa:'l’','Unione Sovietica':'l’',Italia:'l’',Argentina:'l’','Regno Unito':'il',...Object.assign({},...Object.values(PACCHI).map(q=>q.schieramenti))};
export const sn=(q,p='')=>{const n=SIDE[q];return uni(PARTI[n]??'il',p,n)};
// elenco con la «e» prima dell'ultimo
export const lst=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a.at(-1);
export const Up=s=>s[0].toUpperCase()+s.slice(1);
// verbo al singolare o al plurale secondo il soggetto
export const nv=(n,s,p)=>['gli','i','le'].includes(AN[n])?p:s,rv=(i,s,p)=>['i','gli','le'].includes(R[i].sea?mare(R[i].n):LA[i])?p:s;

// ---------- cambio di teatro ----------
const subs=[];
// f viene chiamata subito e a ogni cambio di mappa
export const onMap=f=>{subs.push(f);f()};
export const TH=()=>TEATRI[MAP.th];
// guerre senza treni né ciminiere: strade, carri e fucine al posto di binari, treni e fabbriche. teatro.strade lo decide, se l’epoca non basta
export const strade=()=>TH().strade??['antica','medio','fantasy'].includes(TH().era);
// teatro di una nazione e figura con cui vi appare un'unità
const TN={};for(const k in TEATRI)for(const n of TEATRI[k].ord)TN[n]=k;
export const teatroDi=n=>TN[n]||MAP.th,veste=(t,k=MAP.th)=>VESTI[k][t]?.[4]||t;
export function teatro(k='ww'){if(MAP.th===k)return;const m=MAPPE[k];for(const x of Object.keys(MAP))delete MAP[x];Object.assign(MAP,m);const put=(a,l)=>a.splice(0,a.length,...l);put(IDS,m.ids);put(ORDER,TEATRI[k].ord);put(VC,IDS.filter(i=>R[i].vc));
  for(const t in U){const b=UN[t],v=VESTI[k][t]||[];U[t].n=v[0]||b[0];SG[t]=v[1]||b[1];if(v[2]||b[2])PL[t]=v[2]||b[2];else delete PL[t];if(v[3]||b[3])HINT[t]=v[3]||b[3]}
  for(const f of subs)f()}
// Tabelle senza eredità: una chiave come «constructor», arrivata da un altro dispositivo, non deve sembrare una voce valida
for(const t of[R,NAT,U])Object.setPrototypeOf(t,null);
