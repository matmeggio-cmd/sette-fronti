// Carte nazionali: un mazzo di sei carte per nazione, sette per l'Unione Sovietica se c'è il Giappone. Si gioca una carta coperta insieme agli ordini; si svelano in ordine di turno.
// Qui ci sono solo le regole: il disegno delle carte è in mazzo.js. La mano (N.mano), il mazzo (N.mz) e la scelta (N.card) sono segreti;
// g.car contiene le carte svelate in questo round ed è pubblico.
import {R,IDS,NAT,RES,U,na,nv,rg,uq,Up,lst} from './data.js';import * as E from './engine.js';import {has,inPlay} from './modes.js';import {freddo} from './regole.js';import altre,{attrezzi} from './carte2.js';import {quando} from './carica.js';import {betrays} from './patti.js';
const S=n=>NAT[n].s,own=(g,i)=>g.reg[i].own,mine=(g,n,i)=>inPlay(g,i)&&own(g,i)===n,quiet=(g,i)=>!E.embattled(g,i),land=()=>IDS.filter(i=>!R[i].sea);
const amico=(g,n,i)=>inPlay(g,i)&&E.friendlyTerr(g,n,i),nemico=(g,n,i)=>inPlay(g,i)&&!R[i].sea&&own(g,i)!=='NEU'&&S(own(g,i))!==S(n)&&!E.atPeace(g,own(g,i))&&!E.atPeace(g,n);
const costa=i=>R[i].adj.some(j=>R[j].sea),miei=(g,n)=>land().filter(i=>mine(g,n,i)&&quiet(g,i)),num=(l,...t)=>l.filter(x=>t.includes(x.t)).length,terra=l=>l.filter(x=>U[x.t].k==='L');
export const PACIFICO=['iwo','car','mar','sal','haw','gia','for','fil','ido','gui'];
const PISTE=[...PACIFICO,'ala','usw','aue'];
const EUROPA=['fra','nor','blc','gre','pol'],GOLFO=['egi','meo','ira'],ORIENTE=['ido','mal','fil'];
// risorse in dono: [petrolio, ferro, provviste]
const dai=(g,n,v)=>{const l=[];RES.forEach((r,k)=>{const x=NAT[n].mil&&!k?0:v[k];if(x){g.nat[n][r]+=x;l.push(`${x} ${['petrolio','ferro',x===1?'provvista':'provviste'][k]}`)}});return`${Up(na(n))} ${nv(n,'riceve','ricevono')} ${lst(l)}.`};
const arriva=(g,i,n,t,k)=>{E.add(g,i,n,t,k);return`${NAT[n].n}: ${uq(t,k)} in campo ${rg(i,'in')}.`};
const occupati=(g,n,f)=>land().filter(i=>nemico(g,n,i)&&f(i)&&R[i].adj.some(j=>!R[j].sea));
const binari=t=>({mete:t,do:(g,n,i)=>`Ferrovie ferme ${rg(i,'in')} per questo round.`,sab:1});
const flotte=(g,i)=>Object.keys(g.reg[i].u).filter(m=>m!=='NEU').map(m=>[m,Object.keys(g.reg[i].u[m]).filter(t=>U[t].k==='N').sort((a,b)=>U[a].v-U[b].v)[0]]).filter(x=>x[1]);
// f: condizione per i dadi in battaglia. x: {g,i,sea,att,n,mio unità della nazione,L schierati,en nemici}
// mete: bersagli tra cui scegliere (elenco vuoto: non giocabile); se: condizione per giocarla; do: effetto immediato, restituisce il testo
const medaglie=(g,n)=>{g.nat[n].medals+=2;return`${Up(na(n))} ${nv(n,'riceve','ricevono')} 2 medaglie.`};
const esposti=(g,n)=>{const e=i=>R[i].adj.filter(j=>nemico(g,n,j)).length*2+E.foes(g,i,n,'L');const l=land().filter(i=>mine(g,n,i)).sort((a,b)=>e(b)-e(a)).slice(0,2);if(!l.length)return'';for(const i of l)E.add(g,i,n,'inf',1);return`Nuove fanterie: ${l.map(i=>R[i].n).join(', ')}.`};
const portata=(g,n,t,d)=>{const s=new Set();for(const i of IDS)if(t.some(x=>E.units(g,i,n)[x]))for(const j in E.airReach(i,d))s.add(j);return s};
const colpisci={mete:(g,n)=>{const s=portata(g,n,['ftr','tac','bmb'],2);return land().filter(i=>s.has(i)&&nemico(g,n,i)&&E.allowed(g,n,i,'A')&&E.ind(g,i)&&!g.reg[i].ug&&g.reg[i].bomb<R[i].sv)},do:(g,n,i)=>{const o=own(g,i);g.reg[i].bomb++;for(const r of RES)g.nat[o][r]=Math.max(0,g.nat[o][r]-1);return`Fabbrica danneggiata ${rg(i,'in')}.`}};
const affonda=mari=>({ia:'incursori',mete:(g,n)=>mari.filter(i=>inPlay(g,i)&&flotte(g,i).some(([m])=>E.hostile(g,n,m))),do:(g,n,i)=>{const [m,t]=flotte(g,i).filter(([m])=>E.hostile(g,n,m)).sort((a,b)=>U[a[1]].v-U[b[1]].v)[0];E.add(g,i,m,t,-1);E.casual(g,m,t);return`Affonda ${uq(t,1)} ${na(m,'di')}.`}});
const fabbrica={ia:'arsenale',mete:(g,n)=>miei(g,n).filter(i=>!E.ind(g,i)&&!g.reg[i].bomb),do:(g,n,i)=>{g.fab={...g.fab,[i]:1};return`Una nuova fabbrica ${rg(i,'in')}.`}};
const cifrato=(g,n)=>land().filter(i=>mine(g,n,i)&&R[i].adj.some(j=>!R[j].sea&&E.cnt(E.units(g,j,n),'L')));
const aiuti=v=>({ia:'aiuti',mete:(g,n)=>g.order.filter(m=>m!==n&&g.nat[m].alive&&S(m)===S(n)),do:(g,n,m)=>dai(g,m,v)});
// fino a 3 fanterie lasciano subito una regione per un'altra
const spedisci=(da,f)=>({ia:'corsa',se:(g,n)=>quiet(g,da)&&E.units(g,da,n).inf>0,mete:(g,n)=>land().filter(i=>i!==da&&inPlay(g,i)&&f(g,n,i)),do:(g,n,i)=>{const k=Math.min(3,E.units(g,da,n).inf||0);if(!k)return'';E.add(g,da,n,'inf',-k);return arriva(g,i,n,'inf',k)}});
const rivali=(g,n)=>E.atPeace(g,n)?[]:g.order.filter(m=>g.nat[m].alive&&S(m)!==S(n)&&!E.atPeace(g,m));
const taglio=v=>({ia:'taglio',mete:(g,n)=>rivali(g,n).filter(m=>RES.some((r,k)=>v[k]&&g.nat[m][r]>0)),do:(g,n,m)=>{const l=[];RES.forEach((r,k)=>{const x=Math.min(v[k],g.nat[m][r]);if(x>0){g.nat[m][r]-=x;l.push(`${x} ${['petrolio','ferro',x===1?'provvista':'provviste'][k]}`)}});return l.length?`${Up(na(m))} ${nv(m,'perde','perdono')} ${lst(l)}.`:''}});
const fiacca=k=>({ia:'fiacca',mete:rivali,do:(g,n,m)=>{g.nat[m].stress+=k;return`${Up(na(m))} ${nv(m,'riceve','ricevono')} ${k} punti di stress.`}});
const calma=k=>({ia:'calma',se:(g,n)=>g.nat[n].stress>0,do:(g,n)=>{const x=Math.min(k,g.nat[n].stress);g.nat[n].stress-=x;return x?`${Up(na(n))} ${nv(n,'perde','perdono')} ${x===1?'1 punto':x+' punti'} di stress.`:''}});
const distendi={ia:'distendi',se:g=>g.sp?.def?.v<5,do:g=>{const d=g.sp.def;if(d.v>=5)return'';d.v++;return`Allarme atomico: la tensione cala, livello ${d.v}.`}};
const razzia=(g,n,i)=>{const m=g.order.filter(m=>E.hostile(g,n,m)).sort((a,b)=>(E.units(g,i,b).inf||0)-(E.units(g,i,a).inf||0))[0];if(!m||!(E.units(g,i,m).inf>1))return`Ferrovie ferme ${rg(i,'in')} per questo round.`;E.add(g,i,m,'inf',-1);E.casual(g,m,'inf');return`${R[i].n}: ${na(m)} ${nv(m,'perde','perdono')} ${uq('inf',1)}.`};
const trappola={ia:'trappola',mete:(g,n)=>land().filter(i=>nemico(g,n,i)&&R[i].adj.some(j=>mine(g,n,j))&&g.order.some(m=>E.hostile(g,n,m)&&E.units(g,i,m).inf>1)),do:razzia};
export const CARTE={
  // Unione Sovietica
  inverno:{n:'USSR',fx:'inverno',t:'Generale Inverno',d:'In questo round chi combatte contro di te nei territori sovietici lancia 2 dadi in meno.',dd:-2,f:x=>!x.sea&&freddo(x.i)},
  treni:{n:'USSR',t:'Fabbriche sui treni',d:'Sposta per sempre una fabbrica intatta in un tuo territorio confinante. La capitale non si sposta.',mete:(g,n)=>miei(g,n).filter(i=>E.ind(g,i)&&!R[i].cap&&!['bomb','rad','rea','hw','hi','ug'].some(k=>g.reg[i][k])).flatMap(i=>R[i].adj.filter(j=>!R[j].sea&&mine(g,n,j)&&quiet(g,j)&&!E.ind(g,j)).map(j=>i+'>'+j)),do:(g,n,t)=>{const [a,b]=t.split('>');g.fab={...g.fab,[a]:0,[b]:1};return`La fabbrica si sposta ${rg(a,'da')} ${rg(b,'a')}.`}},
  recupero:{n:'USSR',t:'Officine da campo',d:'Quando vinci in un territorio sovietico contro corazzati nemici, ne recuperi 1. Vale una volta nel round.'},
  siberia:{n:'USSR',t:'Divisioni siberiane',d:'2 fanterie arrivano subito in un tuo territorio a est del Volga.',mete:(g,n)=>['ura','kaz','sib','est'].filter(i=>mine(g,n,i)),do:(g,n,i)=>arriva(g,i,n,'inf',2)},
  parti:{n:'USSR',t:'Partigiani',d:'Scegli un territorio sovietico occupato: le ferrovie si fermano e chi lo difende lancia 2 dadi in meno, per questo round.',...binari((g,n)=>occupati(g,n,i=>R[i].w==='USSR'))},
  trattato:{n:'USSR',t:'Trattato di non aggressione',d:'Se in questo round il Giappone attacca un tuo territorio sovietico, 4 fanterie accorrono lì prima della battaglia. Se non attacca, riprendi la carta. Non vale più se sei tu ad attaccare per primo.',se:g=>!g.tra&&!!g.nat.JAP?.alive,fx:'trattato'},
  organi:{n:'USSR',t:'Pioggia di fuoco',d:'+3 dadi quando attacchi con almeno 3 artiglierie.',dd:3,f:x=>x.att&&!x.sea&&num(x.mio,'art')>2},
  // Germania
  sfonda:{n:'GER',t:'Lampo d’acciaio',d:'Dopo la tua prima conquista del round, i corazzati superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda'},
  vallo:{n:'GER',t:'Spiagge minate',d:'+4 dadi quando difendi un territorio da uno sbarco.',dd:4,f:x=>!x.att&&!x.sea&&x.g.landed?.[x.i]},
  picchiata:{n:'GER',t:'Bombe sotto le ali',d:'Colpisci una fabbrica nemica entro 2 regioni da un tuo caccia o bombardiere: 1 danno, e il nemico perde 1 di ogni risorsa.',...colpisci,ia:'picchiata'},
  cannoni:{n:'GER',t:'Casematte',d:'+3 dadi quando difendi un territorio con almeno 1 artiglieria.',dd:3,f:x=>!x.att&&!x.sea&&num(x.mio,'art')>0},
  officine:{n:'GER',t:'Economia di guerra',d:'Ricevi subito 3 petrolio, 3 ferro e 2 provviste.',do:(g,n)=>dai(g,n,[3,3,2])},
  agguato:{n:'GER',t:'Agguato in immersione',d:'+3 dadi nelle battaglie navali in cui hai almeno 1 sommergibile.',dd:3,f:x=>x.sea&&num(x.mio,'ss')>0},
  // Gran Bretagna
  occhi:{n:'UK',t:'Occhi nel cielo',d:'+3 dadi quando difendi un territorio attaccato anche dagli aerei.',dd:3,f:x=>!x.att&&!x.sea&&x.en.some(y=>U[y.t].k==='A')},
  insieme:{n:'UK',t:'Stesso obiettivo',d:'+3 dadi quando attacchi un territorio insieme a un alleato.',dd:3,f:x=>x.att&&!x.sea&&x.L.some(y=>y.n!==x.n)},
  cifra:{n:'UK',t:'Messaggio decifrato',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',fx:'cifra',mete:cifrato,do:()=>''},
  golfo:{n:'UK',t:'Pozzi del Golfo',d:'In questo round i tuoi aerei volano una regione più lontano. Serve almeno un territorio alleato tra Egitto, Medio Oriente e Iran.',se:(g,n)=>GOLFO.some(i=>amico(g,n,i)&&quiet(g,i)),volo:()=>1},
  arsenale:{n:'UK',t:'Officine d’oltremare',d:'Apri per sempre una fabbrica in un tuo territorio che non ce l’ha.',...fabbrica},
  maquis:{n:'UK',t:'Resistenza',d:'Scegli un territorio in Europa. Se gli Alleati lo hanno liberato, vi insorgono 3 tue fanterie. Se è ancora nemico, le ferrovie si fermano e chi lo difende lancia 2 dadi in meno, per questo round.',ia:'maquis',sab:1,mete:(g,n)=>[...EUROPA.filter(i=>g.lib?.[i]&&amico(g,n,i)&&E.allowed(g,n,i,'L')),...occupati(g,n,i=>EUROPA.includes(i))],do:(g,n,i)=>{if(amico(g,n,i)){g.car[n].ins=1;return arriva(g,i,n,'inf',3)}return`Ferrovie ferme ${rg(i,'in')} per questo round.`}},
  // Italia
  incursori:{n:'ITA',t:'Uomini rana',d:'Affondi la nave nemica meno preziosa in uno dei due mari del Mediterraneo.',...affonda(['smeo','smee'])},
  colpo:{n:'ITA',t:'Colpo di mano',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',dd:3,f:x=>x.att&&!x.sea&&terra(x.mio).length<5&&terra(x.mio).length>0},
  presidio:{n:'ITA',t:'Battaglione di riserva',d:'3 fanterie arrivano subito in un tuo territorio.',mete:(g,n)=>land().filter(i=>mine(g,n,i)),do:(g,n,i)=>arriva(g,i,n,'inf',3)},
  alpini:{n:'ITA',t:'Linea di montagna',d:'+4 dadi quando difendi l’Italia o la Grecia.',dd:4,f:x=>!x.att&&(x.i==='ita'||x.i==='gre')},
  notte:{n:'ITA',t:'Convogli di notte',d:'In questo round le navi nemiche non fermano i tuoi trasporti di truppe, e nei tuoi sbarchi hai +3 dadi.',dd:3,f:x=>x.att&&!x.sea&&x.g.landed?.[x.i]},
  fede:{n:'ITA',t:'Oro alla patria',d:'Ricevi subito 2 petrolio, 3 ferro e 2 provviste.',do:(g,n)=>dai(g,n,[2,3,2])},
  // Giappone
  gallerie:{n:'JAP',t:'Gallerie nella roccia',d:'+3 dadi quando difendi un’isola del Pacifico, Giappone compreso.',dd:3,f:x=>!x.att&&!x.sea&&PACIFICO.includes(x.i)},
  alba:{n:'JAP',t:'Carica all’alba',d:'+4 dadi quando attacchi con almeno 2 fanterie o marines e nessun’altra tua unità di terra.',dd:4,f:x=>x.att&&!x.sea&&num(x.mio,'inf','mar')>1&&terra(x.mio).length===num(x.mio,'inf','mar')},
  corsa:{n:'JAP',t:'Corsa nella notte',d:'Fino a 3 fanterie raggiungono subito, dal Giappone, un tuo territorio affacciato sul mare.',se:(g,n)=>mine(g,n,'gia')&&quiet(g,'gia')&&E.units(g,'gia',n).inf>0,mete:(g,n)=>land().filter(i=>i!=='gia'&&mine(g,n,i)&&costa(i)),do:(g,n,i)=>{const k=Math.min(3,E.units(g,'gia',n).inf||0);if(!k)return'';E.add(g,'gia',n,'inf',-k);return arriva(g,i,n,'inf',k)}},
  siluri:{n:'JAP',t:'Lunga gittata',d:'Un tuo sommergibile che incontra navi nemiche si sacrifica: prima della battaglia affonda la più preziosa, ma non le corazzate. Vale una volta nel round.',fx:'siluri'},
  sbarchi:{n:'JAP',t:'Due spiagge, una notte',d:'+2 dadi in ogni tuo sbarco. Dopo il primo che riesce, fino a 2 fanterie o marines occupano anche un altro territorio nemico senza difensori sullo stesso mare.',dd:2,f:x=>x.att&&!x.sea&&x.g.landed?.[x.i],fx:'sbarchi'},
  indie:{n:'JAP',t:'Rotta del Sud',d:'Ricevi 2 petrolio e 1 ferro per ogni territorio dell’Asse tra Indie orientali, Malesia e Filippine.',se:(g,n)=>ORIENTE.some(i=>amico(g,n,i)&&quiet(g,i)),do:(g,n)=>{const k=ORIENTE.filter(i=>amico(g,n,i)&&quiet(g,i)).length;return dai(g,n,[2*k,k,0])}},
  // Cina
  bruciata:{n:'CHN',t:'Terra bruciata',d:'I territori cinesi che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata'},
  contadini:{n:'CHN',t:'Un popolo in armi',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',se:(g,n)=>land().some(i=>mine(g,n,i)),do:esposti},
  guerriglia:{n:'CHN',t:'Guerriglia',d:'Scegli un territorio cinese occupato: le ferrovie si fermano e chi lo difende lancia 2 dadi in meno, per questo round.',...binari((g,n)=>occupati(g,n,i=>R[i].w==='CHN'))},
  imboscata:{n:'CHN',t:'Imboscata',d:'+3 dadi quando difendi con almeno 3 fanterie.',dd:3,f:x=>!x.att&&!x.sea&&num(x.mio,'inf')>2},
  strada:{n:'CHN',t:'Strada della Birmania',d:'Ricevi subito 2 ferro e 2 provviste. Serve l’India in mano agli Alleati.',se:(g,n)=>amico(g,n,'ind')&&quiet(g,'ind'),do:(g,n)=>dai(g,n,[0,2,2])},
  tigri:{n:'CHN',t:'Volontari dell’aria',d:'1 caccia americano arriva subito a Chongqing. Gli Stati Uniti devono essere in guerra.',se:(g,n)=>mine(g,n,'cin')&&g.nat.USA?.alive&&S('USA')===S(n)&&!E.atPeace(g,'USA'),do:g=>arriva(g,'cin','USA','ftr',1)},
  // Stati Uniti
  flotta:{n:'USA',t:'Flotta veloce',d:'In questo round le tue navi che viaggiano con una portaerei si spostano di 3 mari, se la rotta è libera.',navi:1},
  basi:{n:'USA',t:'Piste sulle isole',d:'In questo round i tuoi aerei che partono dalle isole e dalle coste del Pacifico volano una regione più lontano.',se:(g,n)=>PISTE.some(i=>amico(g,n,i)),volo:i=>PISTE.includes(i)?1:0},
  ponte:{n:'USA',t:'Ponte sull’Himalaya',d:'2 fanterie cinesi arrivano subito a Chongqing.',se:(g,n)=>g.nat.CHN?.alive&&S('CHN')===S(n)&&mine(g,'CHN','cin'),do:g=>arriva(g,'cin','CHN','inf',2)},
  quota:{n:'USA',t:'Sopra le nuvole',d:'In questo round la contraerea non può abbattere i tuoi bombardieri, che fanno più danni alle fabbriche.'},
  caminetto:{n:'USA',t:'Discorso al caminetto',d:'Ricevi subito 2 medaglie.',do:medaglie},
  aiuti:{n:'USA',t:'Navi piene di aiuti',d:'Un alleato a tua scelta riceve 1 petrolio, 2 ferro e 1 provvista. La Cina non riceve petrolio.',...aiuti([1,2,1])}};
const K_={na,nv,Up,lst,R,U,E,S,num,terra,mine,miei,costa,nemico,occupati,binari,dai,arriva,esposti,amico,rg,land,medaglie,portata,rivali,cifra:cifrato,taglio,fiacca,calma,distendi,spedisci,affonda,colpisci:{...colpisci,ia:'picchiata'},fabbrica,trappola,razzia,aiuti};Object.assign(CARTE,altre(K_));
export const MAZZI={};for(const k in CARTE)(MAZZI[CARTE[k].n]=MAZZI[CARTE[k].n]||[]).push(k);
// i mazzi dei pacchi arrivano con la loro guerra
quando((_,q)=>{if(!q.carte)return;const K=attrezzi(K_);q.carte(K);for(const k in K.C){CARTE[k]=K.C[k];(MAZZI[K.C[k].n]??=[]).push(k)}});
export const INIZIO=2,OGNI=2;
// carte che in uno scenario non avrebbero mai effetto: restano fuori dal mazzo
const LUOGHI={siberia:['ura','kaz','sib','est'],golfo:GOLFO,maquis:EUROPA,incursori:['smeo','smee'],alpini:['ita','gre'],gallerie:PACIFICO,indie:ORIENTE,strada:['ind'],tigri:['cin'],ponte:['cin'],basi:PACIFICO};
const utile=(g,k)=>(!LUOGHI[k]||LUOGHI[k].some(i=>inPlay(g,i)))&&(!['insieme','aiuti'].includes(k)||g.order.some(m=>m!==CARTE[k].n&&S(m)===S(CARTE[k].n)))&&(k!=='trattato'||g.order.includes('JAP')&&S('JAP')!==S('USSR'))&&(!['ponte','tigri'].includes(k)||g.order.includes('CHN')&&g.order.includes('USA')&&S('CHN')===S('USA'))&&(!['vallo','sbarchi','agguato','siluri'].includes(k)||g.order.some(m=>m!==CARTE[k].n&&S(m)!==S(CARTE[k].n)&&m!=='USSR'));
export const on=g=>has(g,'crt');
export function start(g){if(!on(g))return;g.car={};for(const n of g.order){const N=g.nat[n],m=(MAZZI[n]||[]).filter(k=>utile(g,k));for(let i=m.length-1;i>0;i--){const j=Math.floor(E.rnd(g)*(i+1));[m[i],m[j]]=[m[j],m[i]]}N.mano=m.splice(0,INIZIO);N.mz=m}}
// inizio round: le carte svelate prima tornano nella scatola; ogni due round se ne pesca una
// il trattato torna in mano se il Giappone non ha attaccato
export function round(g){if(!on(g))return;const T=g.car?.USSR;if(T?.k==='trattato'&&!T.u&&!g.tra&&g.nat.USSR.alive&&!g.nat.USSR.mano.includes('trattato'))g.nat.USSR.mano.push('trattato');g.car={};for(const n in g.nat){const N=g.nat[n];delete N.card;delete N.pes;if(N.alive&&g.round>1&&g.round%OGNI===1&&N.mz?.length){const k=N.mz.shift();N.mano.push(k);N.pes=k}}}
export const mano=(g,n)=>on(g)?g.nat[n]?.mano||[]:[];
// null se la carta non ha bisogno di un bersaglio
export const mete=(g,n,k)=>CARTE[k].mete?CARTE[k].mete(g,n):null;
export function err(g,n,k,t=null){if(!on(g))return'Non disponibile';if(!mano(g,n).includes(k)||!Object.hasOwn(CARTE,k))return'Non hai questa carta';if(E.atPeace(g,n)&&(CARTE[k].sab||CARTE[k].mir))return'Sei in pace';if(CARTE[k].se&&!CARTE[k].se(g,n))return'Ora non avrebbe effetto';
  const m=mete(g,n,k);if(m&&!m.length)return'Nessun bersaglio possibile';return m&&t!=null&&!m.includes(t)?'Bersaglio non valido':null}
// bersaglio proposto in partenza a chi gioca: lo sceglie lo stato maggiore
let consigliere=null;export const conConsiglio=f=>{consigliere=f};export const consiglio=(g,n,k,m)=>{const t=consigliere?.(g,n,k);return m.includes(t)?t:m[0]};
export function scegli(g,n,k,t=null){const e=err(g,n,k,t);if(e)return e;if(CARTE[k].mete&&t==null)return'Scegli un bersaglio';g.nat[n].card={k,...(CARTE[k].mete?{t}:{})};pulisci(g,n);return null}
export function togli(g,n){delete g.nat[n].card;return pulisci(g,n)}
// gli ordini che valevano solo grazie a una carta ripresa in mano si cancellano
function pulisci(g,n){const N=g.nat[n],k=N.orders.length;N.orders=N.orders.filter(o=>E.dests(g,n,o.from,o.k,o.u)[o.to]);return k-N.orders.length}
// la carta che vale per i movimenti di n: svelata, oppure scelta mentre pianifica
export const attiva=(g,n)=>g.car?.[n]||g.nat[n]?.card||null;
export const vale=(g,n,k)=>{const c=g.car?.[n];return!!c&&(c.k===k||CARTE[c.k].fx===k)};
// c'è una carta del gelo sul tavolo
export const gela=g=>!!g.car&&Object.keys(g.car).some(n=>vale(g,n,'inverno'));
export const volo=(g,n,i)=>{const c=on(g)&&attiva(g,n);return c&&CARTE[c.k].volo?CARTE[c.k].volo(i):0};
// chi vola più lontano deve anche poter tornare
export const gittata=(g,n)=>on(g)&&CARTE[g.car?.[n]?.k]?.volo?1:0;
export const tre=(g,n,u)=>!!(on(g)&&u?.cv>0&&CARTE[attiva(g,n)?.k]?.navi);
export const sabotato=(g,i)=>g.sab===i||!!g.car&&Object.values(g.car).some(c=>CARTE[c.k].sab&&!c.ins&&c.t===i);
// tutte le carte si svelano in ordine di turno, prima dei movimenti. Una carta diventata inutile resta in mano
export function rivela(g){if(!on(g))return;g.car={};for(const n of g.order){const N=g.nat[n],c=N.card;delete N.card;if(!c||err(g,n,c.k,c.t??null)||CARTE[c.k].mete&&c.t==null)continue;const C=CARTE[c.k];N.mano=N.mano.filter(k=>k!==c.k);g.car[n]={k:c.k,...(c.t!=null?{t:c.t}:{})};E.log(g,`${NAT[n].n}: carta «${C.t}».`,g.reg[c.t]?c.t:undefined);const x=C.do?.(g,n,c.t);if(x){g.car[n].x=x;E.log(g,x,g.reg[c.t]?c.t:undefined)}else if(C.fx==='trattato')g.car[n].x='Quattro fanterie aspettano una mossa giapponese.';else if(C.fx==='cifra')g.car[n].x=`Riserve pronte a correre ${rg(c.t,'a')}.`}sfoltisci(g)}
// se una carta ha tolto unità già impegnate in un ordine, partono quelle rimaste
function sfoltisci(g){for(const n in g.nat){const u={};for(const o of g.nat[n].orders||[])for(const t in o.u){const k=o.from+t,v=u[k]??E.units(g,o.from,n)[t]??0,c=Math.min(o.u[t],v);u[k]=v-c;if(c<o.u[t]&&E.cnt(o.u)-o.u[t]+c>0){if(c)o.u[t]=c;else delete o.u[t]}}}}
// ---------- battaglie ----------
export function bonus(g,b,give){if(!on(g)||!g.car)return;const i=b.reg;for(const q of['AX','AL']){const L=b.B[q],en=b.B[E.foe(q)];for(const n in g.car){if(S(n)!==q)continue;const c=g.car[n],C=CARTE[c.k],lab=C.t[0].toLowerCase()+C.t.slice(1);
    if((C.sab||C.mir)&&!c.ins&&c.t===i&&!b.sea&&b.att===q){give(E.foe(q),-2,lab);continue}if(!C.f)continue;const mio=L.filter(x=>x.n===n);if(mio.length&&C.f({g,i,n,sea:b.sea,att:b.att===q,mio,L,en}))give(C.dd<0?E.foe(q):q,C.dd,lab)}}}
// prima delle battaglie: le riserve richiamate da un messaggio decifrato
// siluri: dove un sommergibile della carta incontra navi nemiche, e quale nave può affondare
const PREDE=['cv','cr','dd','esc','ss'];
export const preda=(g,n)=>IDS.filter(i=>R[i].sea&&E.units(g,i,n).ss>0).flatMap(i=>g.order.filter(m=>E.hostile(g,n,m)).flatMap(m=>PREDE.filter(t=>E.units(g,i,m)[t]>0).map(t=>({i,m,t})))).sort((a,b)=>U[b.t].v-U[a.t].v)[0];
// il primo attacco sovietico al Giappone, o il patto rotto, fa cadere il trattato
export function viola(g,n,i){if(n==='USSR'&&g.nat.JAP&&(i==null||g.reg[i].own==='JAP'||R[i].sea&&E.cnt(E.units(g,i,'JAP'))>0&&E.hostile(g,'USSR','JAP')))g.tra=1}
function anticipi(g){for(const n in g.car||{}){const c=g.car[n],fx=CARTE[c.k].fx;if(c.u)continue;
    if(fx==='siluri'){const p=preda(g,n);if(!p)continue;c.u=1;E.add(g,p.i,n,'ss',-1);E.casual(g,n,'ss');E.add(g,p.i,p.m,p.t,-1);E.casual(g,p.m,p.t);E.log(g,`${CARTE[c.k].t}: un sommergibile si sacrifica ${rg(p.i,'in')}. Affonda ${uq(p.t,1)} ${na(p.m,'di')}.`,p.i)}
    if(fx==='trattato'&&!g.tra){const i=IDS.filter(i=>R[i].w==='USSR'&&own(g,i)==='USSR'&&E.hostile(g,'USSR','JAP')&&E.cnt(E.units(g,i,'JAP'),'L')).sort((a,b)=>R[b].sv-R[a].sv)[0];if(!i)continue;c.u=1;E.add(g,i,'USSR','inf',4);E.log(g,`${CARTE[c.k].t}: ${uq('inf',4)} in campo ${rg(i,'in')}.`,i)}}}
export function prima(g){anticipi(g);for(const n in g.car||{}){const c=g.car[n];if(CARTE[c.k].fx!=='cifra'||!E.foes(g,c.t,n,'L')||!E.allowed(g,n,c.t,'L'))continue;let k=3;for(const j of R[c.t].adj.filter(j=>!R[j].sea&&inPlay(g,j)&&!E.foes(g,j,n,'L')).sort((a,b)=>E.cnt(E.units(g,b,n),'L')-E.cnt(E.units(g,a,n),'L')))for(const t of['htk','arm','mec','art','tdk','sce','mar','par','inf'])while(k&&E.units(g,j,n)[t]>0&&E.cnt(E.units(g,j,n),'L')>1){E.add(g,j,n,t,-1);E.add(g,c.t,n,t,1);k--}
    if(k<3)E.log(g,`${CARTE[c.k].t}: ${3-k===1?'accorre 1 unità':`accorrono ${3-k} unità`} ${rg(c.t,'in')}.`,c.t)}}
export function dopo(g,b){if(!on(g)||b.sea||!g.car)return;const i=b.reg,r=g.reg[i],vinto=n=>r.own!=='NEU'&&S(r.own)===S(n)&&!E.foes(g,i,n,'L');
  for(const n in g.car)if(vale(g,n,'sbarchi')&&!g.car[n].u&&g.landed?.[i]&&b.captured&&S(b.captured)===S(n)&&vinto(n)){const u=E.units(g,i,n),k=Math.min(2,(u.inf||0)+(u.mar||0),E.mates(g,i,n,'L')-1);if(k<1)continue;
    const [z,j]=Object.keys(g.landed[i]).flatMap(z=>R[z].adj.filter(j=>j!==i&&nemico(g,n,j)&&!g.done[j]&&E.allowed(g,n,j,'L')&&!E.foes(g,j,n)&&!betrays(g,n,j)).map(j=>[z,j])).sort((x,y)=>R[y[1]].sv-R[x[1]].sv)[0]||[];if(!j)continue;g.car[n].u=1;const sp={};let m=k;for(const t of['mar','inf'])while(m&&E.units(g,i,n)[t]>0){E.add(g,i,n,t,-1);E.add(g,j,n,t,1);sp[t]=(sp[t]||0)+1;m--}(g.landed[j]=g.landed[j]||{})[z]=1;E.log(g,`${CARTE[g.car[n].k].t}: ${lst(Object.entries(sp).map(([t,c])=>uq(t,c)))} ${rg(i,'da')} ${rg(j,'a')}.`,j)}
  if(vale(g,'USSR','recupero')){const c=g.car.USSR,q=S('USSR');if(!c.u&&R[i].w==='USSR'&&vinto('USSR')&&b.B[q].some(x=>x.n==='USSR')&&num(b.B[E.foe(q)],'arm','htk')){c.u=1;E.add(g,i,'USSR','arm',1);E.log(g,`Officine da campo: ${uq('arm',1)} in più ${rg(i,'in')}.`,i)}}
  for(const n in g.car)if(vale(g,n,'sfonda')&&!g.car[n].u&&b.captured&&S(b.captured)===S(n)&&vinto(n)){const u=E.units(g,i,n),k=Math.min((u.arm||0)+(u.htk||0),E.mates(g,i,n,'L')-1);if(k<1)continue;
    const j=R[i].adj.filter(j=>nemico(g,n,j)&&!g.done[j]&&E.allowed(g,n,j,'L')&&!E.foes(g,j,n)&&!betrays(g,n,j)).sort((x,y)=>R[y].sv-R[x].sv)[0];if(!j)continue;g.car[n].u=1;let m=k;for(const t of['arm','htk'])while(m&&E.units(g,i,n)[t]>0){E.add(g,i,n,t,-1);E.add(g,j,n,t,1);m--}E.log(g,`${CARTE[g.car[n].k].t}: ${uq('arm',k)} ${rg(i,'da')} ${rg(j,'a')}.`,j)}}
export function preso(g,i,n,old){if(on(g)&&EUROPA.includes(i)&&NAT[old]&&S(old)!==S(n)){if(S(n)===S('UK'))(g.lib=g.lib||{})[i]=1;else if(g.lib)delete g.lib[i]}
  const m=R[i].w;if(NAT[m]&&vale(g,m,'bruciata')&&S(n)!==S(m)){(g.tb=g.tb||{})[i]=g.round+2;E.log(g,`${CARTE[g.car[m].k].t}: per due round il nemico non incassa nulla ${rg(i,'da')}.`,i)}}
export const arso=(g,i)=>!!g.tb&&g.tb[i]>=g.round&&g.reg[i].own!=='NEU'&&S(g.reg[i].own)!==S(R[i].w);
export const nomeMeta=t=>t==null?'':t.includes('>')?t.split('>').map(i=>R[i].n).join(' → '):R[t]?.n||NAT[t]?.n||'';
// mano di una nazione come può vederla chi la comanda: quante carte restano, ma non quali
export const mia=N=>{const o={...N};if(o.mz){o.mzk=o.mz.length;delete o.mz}return o};
