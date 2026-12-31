// Carte nazionali degli altri teatri: Grande Guerra, Corea, Vietnam, Guerra fredda, Normandia, Caporetto, Falkland/Malvine, El Alamein, Stalingrado, Sicilia. Sei carte per nazione, coerenti con lo scenario.
// Gli effetti comuni arrivano da carte.js (K); fx = effetto speciale già previsto dal motore; ia = come l'IA valuta la carta.
import {freddo,SENT} from './regole.js';import {PACCHI} from './pacchi.js';
// attrezzi comuni a tutti i mazzi: anche i pacchi li usano. P(nazione,{carta}) aggiunge le carte a C
export const attrezzi=K=>{const {R,U,E,S,num,terra,mine,miei,costa,nemico,occupati,binari,dai,arriva,esposti,amico,rg,land,taglio,fiacca,calma,distendi,spedisci,affonda,colpisci,fabbrica,trappola}=K;
const C={},P=(n,o)=>{for(const k in o)C[k]={n,...o[k]}},qui=l=>x=>l.includes(x.i);
const att=(d,f=()=>1)=>({dd:d,f:x=>x.att&&!x.sea&&f(x)}),dif=(d,f=()=>1)=>({dd:d,f:x=>!x.att&&!x.sea&&f(x)}),mar=(d,f=()=>1)=>({dd:d,f:x=>x.sea&&f(x)});
const con=(k,...t)=>x=>num(x.mio,...t)>=k,pochi=x=>terra(x.mio).length>0&&terra(x.mio).length<5,ally=x=>x.L.some(y=>y.n!==x.n),cielo=x=>x.en.some(y=>U[y.t].k==='A'),sbarco=x=>!!x.g.landed?.[x.i];
const rin=(l,t,k)=>({ia:'presidio',mete:(g,n)=>(l||land()).filter(i=>mine(g,n,i)),do:(g,n,i)=>arriva(g,i,n,t,k)});
const dono=v=>({do:(g,n)=>dai(g,n,v)}),medaglie={ia:'caminetto',do:K.medaglie};
const sab=f=>binari((g,n)=>occupati(g,n,f)),mira=f=>({mir:1,mete:(g,n)=>occupati(g,n,i=>f(g,n,i))});
const vicino=(d,...t)=>(g,n,i)=>K.portata(g,n,t,d).has(i);
const DA={dife:'+3 dadi quando difendi un territorio insieme a un alleato.',art3:'+3 dadi quando attacchi con almeno 3 artiglierie.',pochi:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',ally:'+3 dadi quando attacchi un territorio insieme a un alleato.',inf3:'+3 dadi quando difendi con almeno 3 fanterie.',art1:'+3 dadi quando difendi un territorio con almeno 1 artiglieria.',aer:'+3 dadi quando difendi un territorio attaccato anche dagli aerei.',cifra:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',esp:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',volo:'In questo round i tuoi aerei volano una regione più lontano.',fab:'Apri per sempre una fabbrica in un tuo territorio che non ce l’ha.',ris:'3 fanterie arrivano subito in un tuo territorio.',calma:'Perdi subito fino a 4 punti di stress.',med:'Ricevi subito 2 medaglie.',jet:'+3 dadi nelle battaglie di terra in cui hai almeno 1 caccia.',col:'Colpisci una fabbrica nemica entro 2 regioni da un tuo caccia o bombardiere: 1 danno, e il nemico perde 1 di ogni risorsa.',sfonda:'Dopo la tua prima conquista del round, i corazzati superstiti occupano anche un territorio vicino rimasto senza difensori.',mira:'chi lo difende lancia 2 dadi in meno, per questo round.',ferma:'le ferrovie si fermano e chi lo difende lancia 2 dadi in meno, per questo round.'};
const pari=(d,f)=>({dd:d,f:x=>!x.sea&&f(x)}),cifra={fx:'cifra',ia:'cifra',mete:K.cifra,do:()=>''},insieme={d:DA.ally,...att(3,ally)},gemme={d:DA.esp,do:esposti};
return{...K,C,P,qui,att,dif,mar,con,pochi,ally,cielo,sbarco,rin,dono,medaglie,sab,mira,vicino,DA,pari,cifra,insieme,gemme}};
export default K=>{const {R,U,E,S,num,terra,mine,miei,costa,nemico,occupati,binari,dai,arriva,esposti,amico,rg,land,taglio,fiacca,calma,distendi,spedisci,affonda,colpisci,fabbrica,trappola,C,P,qui,att,dif,mar,con,pochi,ally,cielo,sbarco,rin,dono,medaglie,sab,mira,vicino,DA,pari,cifra,insieme,gemme}=attrezzi(K);
// ---------- Grande Guerra ----------
P('WGE',{
  aladestra:{t:'Ala destra',d:'+3 dadi quando attacchi il Belgio, la Piccardia o Verdun-Champagne.',...att(3,qui(['gbel','gpic','gver']))},
  nube:{t:'Nube gialla',d:'Scegli un territorio nemico confinante con il tuo: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
  assedio:{t:'Cannoni d’assedio',d:DA.art3,...att(3,con(3,'art'))},
  sottomari:{t:'Guerra sotto i mari',d:'+3 dadi nelle battaglie navali in cui hai almeno 1 sommergibile.',...mar(3,con(1,'ss'))},
  assalto:{t:'Truppe d’assalto',d:DA.pochi,...att(3,pochi)},
  verso_est:{t:'Tradotte verso est',d:'Fino a 3 fanterie passano subito dalla Renania a un altro tuo territorio.',...spedisci('gren',(g,n,i)=>mine(g,n,i))}});
P('WAU',{
  mortai:{t:'Mortai boemi',d:'+3 dadi quando attacchi con almeno 2 artiglierie.',...att(3,con(2,'art'))},
  danubio:{t:'Barche sul Danubio',d:'+4 dadi quando attacchi la Serbia, la Romania o la Bulgaria.',...att(4,qui(['gser','grou','gbul']))},
  cime:{t:'Cacciatori delle cime',d:'+4 dadi quando difendi il Tirolo-Trentino o la Croazia-Bosnia.',...dif(4,qui(['gtir','gist']))},
  undici:{t:'Undici lingue, un esercito',...gemme},
  vienna:{t:'Riserve da Vienna',d:DA.ris,...rin(null,'inf',3)},
  fratelli:{t:'Fratelli d’armi',...insieme}});
P('WOT',{
  stretti:{t:'Mine negli Stretti',d:'Affondi la nave nemica meno preziosa nel Mar Nero o nel Mare Egeo.',...affonda(['qner','qege'])},
  scogliere:{t:'Scogliere e trincee',d:'+4 dadi quando difendi Costantinopoli o la Siria-Palestina.',...dif(4,qui(['gcos','gsir']))},
  deserto:{t:'Colonna del deserto',d:'+3 dadi quando attacchi l’Egitto, la Siria-Palestina o la Mesopotamia.',...att(3,qui(['gegi','gsir','gmes']))},
  baghdad:{t:'Ferrovia di Baghdad',d:'Fino a 3 fanterie passano subito da Costantinopoli a un tuo territorio in Asia.',...spedisci('gcos',(g,n,i)=>mine(g,n,i)&&['gana','garm','gsir','gmes'].includes(i))},
  passi:{t:'Passi innevati',d:'+4 dadi quando combatti in Armenia ottomana o nel Caucaso.',...pari(4,qui(['garm','gcau']))},
  duenavi:{t:'Le navi grigie',d:'1 incrociatore arriva subito nel Mar Nero o nel Mare Egeo, se non ci sono navi nemiche.',ia:'dono',mete:(g,n)=>['qner','qege'].filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>arriva(g,i,n,'cr',1)}});
P('WFR',{
  taxi:{t:'Taxi verso il fronte',d:'Fino a 3 fanterie passano subito da Parigi alla Piccardia, a Verdun-Champagne o al Belgio, se sono in mano all’Intesa.',...spedisci('gpar',(g,n,i)=>['gpic','gver','gbel'].includes(i)&&amico(g,n,i))},
  viasacra:{t:'La Via Sacra',d:DA.cifra,...cifra},
  settantacinque:{t:'Cannoni da 75',d:DA.art1,...dif(3,con(1,'art'))},
  posto:{t:'Tenere a ogni costo',d:DA.inf3,...dif(3,con(3,'inf'))},
  carrini:{t:'Carri leggeri',d:'1 carro d’assalto arriva subito a Parigi. Si gioca dal round 4.',se:(g,n)=>g.round>=4&&mine(g,n,'gpar'),ia:'dono',do:(g,n)=>arriva(g,'gpar',n,'arm',1)},
  africani:{t:'Reggimenti d’Africa',d:'2 fanterie arrivano subito in Algeria-Tunisia o a Lione-Provenza.',...rin(['galg','glio'],'inf',2)}});
P('WUK',{
  mostri:{t:'Mostri d’acciaio',d:'+4 dadi quando attacchi con almeno 1 carro d’assalto.',...att(4,con(1,'arm'))},
  blocco:{t:'Blocco navale',d:'Un nemico a tua scelta perde fino a 2 ferro e 2 provviste.',...taglio([0,2,2])},
  volontari:{t:'Volontari per la patria',d:'3 fanterie arrivano subito a Londra o in Scozia-Inghilterra del Nord.',...rin(['glon','gsco'],'inf',3)},
  stanza:{t:'Stanza dei codici',d:'+3 dadi in ogni tua battaglia navale.',...mar(3)},
  oceani:{t:'Da oltre gli oceani',d:'2 fanterie arrivano subito in Egitto o in Irlanda.',...rin(['gegi','girl'],'inf',2)},
  rivolta:{t:'Rivolta nel deserto',d:'Scegli un territorio nemico tra Siria-Palestina, Mesopotamia, Armenia ottomana e Anatolia: le ferrovie si fermano, chi lo difende perde 1 fanteria e lancia 2 dadi in meno, per questo round.',...sab(i=>['gsir','gmes','garm','gana'].includes(i)),do:K.razzia,ia:'trappola'}});
P('WRU',{
  fango:{t:'Fango e neve',d:'In questo round chi combatte contro di te nei territori russi lancia 2 dadi in meno.',fx:'inverno',dd:-2,f:x=>!x.sea&&R[x.i].w==='WRU'},
  rullo:{t:'Rullo compressore',d:'+4 dadi quando attacchi con almeno 5 fanterie.',...att(4,con(5,'inf'))},
  siberiani:{t:'Reggimenti siberiani',d:'3 fanterie arrivano subito a Mosca o nel Don-Kuban.',...rin(['gmos','gdon'],'inf',3)},
  estate:{t:'Offensiva d’estate',d:'+3 dadi quando attacchi la Galizia, la Transilvania o l’Ungheria.',...att(3,qui(['ggal','gtra','gbud']))},
  cosacchi:{t:'Cosacchi',d:'+3 dadi quando attacchi con almeno 1 squadrone di cavalleria.',...att(3,con(1,'mec'))},
  ritirata:{t:'Lunga ritirata',d:'I territori russi che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'}});
P('WIT',{
  arditi:{t:'Arditi',d:'+4 dadi quando chi attacca ha meno unità di terra di chi difende.',...att(4,x=>terra(x.mio).length>0&&terra(x.en).length>terra(x.L).length)},
  ghiacciai:{t:'Guerra sui ghiacciai',d:'+4 dadi quando difendi il Tirolo-Trentino, il Veneto o Milano-Torino.',...dif(4,qui(['gtir','gven','gmil']))},
  barchini:{t:'Motoscafi nella notte',d:'Affondi la nave nemica meno preziosa nel Mare Adriatico o nel Mar Ionio.',...affonda(['qadr','qion'])},
  ragazzi:{t:'Ragazzi del ’99',d:'2 fanterie arrivano subito in un tuo territorio, e perdi fino a 2 punti di stress.',...rin(null,'inf',2),do:(g,n,i)=>{const N=g.nat[n];N.stress-=Math.min(2,N.stress);return arriva(g,i,n,'inf',2)}},
  volantini:{t:'Volantini dal cielo',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
  muli:{t:'Cannoni a dorso di mulo',d:'+3 dadi quando combatti in Tirolo-Trentino, in Veneto o in Croazia-Bosnia con almeno 1 artiglieria.',...pari(3,x=>['gtir','gven','gist'].includes(x.i)&&con(1,'art')(x))}});
// ---------- Vietnam ----------
P('VNN',{
  sentiero:{t:'Il sentiero di notte',d:'Fino a 3 fanterie passano subito da Dong Hoi a una regione del sentiero di Ho Chi Minh in mano al Nord.',...spedisci('vdhg',(g,n,i)=>SENT.includes(i)&&amico(g,n,i))},
  missili:{t:'Missili terra-aria',d:DA.aer,...dif(3,cielo)},
  capodanno:{t:'La notte di Capodanno',d:'+3 dadi quando attacchi una città chiave del Vietnam del Sud.',...att(3,x=>R[x.i].vc&&R[x.i].w==='VNS')},
  biciclette:{t:'Biciclette cariche',d:'Ricevi subito 2 ferro e 2 provviste.',...dono([0,2,2])},
  colline:{t:'Cannoni sulle colline',d:DA.art3,...att(3,con(3,'art'))},
  piloti:{t:'Piloti del delta',d:'1 caccia arriva subito ad Hanoi o ad Haiphong.',...rin(['vhan','vhai'],'ftr',1)}});
P('VNC',{
  cunicoli:{t:'Sotto terra',d:DA.inf3,...dif(3,con(3,'inf'))},
  trappole:{t:'Trappole nella giungla',d:'Un territorio nemico confinante con il tuo perde 1 fanteria. Deve averne almeno 2.',...trappola},
  ponti:{t:'Ponti di notte',d:'Scegli un territorio nemico del Vietnam del Sud: '+DA.ferma,...sab(i=>R[i].w==='VNS')},
  villaggi:{t:'Villaggi amici',...gemme},
  riso:{t:'Riso nascosto',d:'Ricevi subito 1 ferro e 3 provviste.',...dono([0,1,3])},
  mordi:{t:'Mordi e fuggi',d:DA.pochi,...att(3,pochi)}});
P('VNA',{
  cavalieri:{t:'Cavalieri del cielo',d:'+3 dadi quando attacchi con almeno 1 squadra in elicottero.',...att(3,con(1,'par'))},
  pioggia:{t:'Tuono da alta quota',d:'Scegli un territorio nemico entro 2 regioni da un tuo bombardiere: '+DA.mira,...mira(vicino(2,'bmb'))},
  costa:{t:'Tiro dal mare',d:'+3 dadi nelle battaglie di terra accanto a un mare con tue navi.',...pari(3,x=>R[x.i].adj.some(j=>R[j].sea&&E.cnt(E.units(x.g,j,x.n),'N')))},
  spettacolo:{t:'Spettacolo al fronte',d:DA.calma,...calma(4)},
  ascolto:{t:'Radio in ascolto',d:DA.cifra,...cifra},
  piste:{t:'Piste nella giungla',d:DA.volo,volo:()=>1}});
P('VNS',{
  guardie:{t:'Guardie di villaggio',d:'+4 dadi quando difendi un territorio e le tue unità di terra sono solo fanterie.',...dif(4,x=>con(1,'inf')(x)&&terra(x.mio).length===num(x.mio,'inf'))},
  motovedette:{t:'Motovedette sui fiumi',d:'+4 dadi quando difendi Saigon o il Delta del Mekong.',...dif(4,qui(['vsai','vmek']))},
  berretti:{t:'Berretti rossi',d:'2 squadre in elicottero arrivano subito a Saigon.',...rin(['vsai'],'par',2)},
  porti:{t:'Porti pieni',d:'Ricevi subito 2 petrolio, 2 ferro e 2 provviste.',...dono([2,2,2])},
  risaie:{t:'Blindati nelle risaie',d:'+3 dadi quando attacchi con almeno 1 carro armato o reparto su M113.',...att(3,con(1,'arm','mec'))},
  fianco:{t:'Fianco a fianco',d:DA.dife,...dif(3,ally)}});
P('VNK',{
  maninude:{t:'A mani nude',d:'+3 dadi nelle battaglie di terra in cui hai almeno 3 fanterie.',...pari(3,con(3,'inf'))},
  base:{t:'Base delle tigri',d:DA.art1,...dif(3,con(1,'art'))},
  pattuglia:{t:'Pattuglia notturna',d:'Chi attacca un territorio dove hai almeno 2 fanterie lancia 2 dadi in meno.',...dif(-2,con(2,'inf'))},
  porto:{t:'Cambio al fronte',d:'2 fanterie arrivano subito in un tuo territorio.',...rin(null,'inf',2)},
  draghi:{t:'Draghi blu',d:'2 marines arrivano subito a Qui Nhon o a Cam Ranh.',...rin(['vqui','vcam'],'mar',2)},
  paga:{t:'Contratti oltremare',d:'Ricevi subito 2 petrolio, 2 ferro e 1 provvista.',...dono([2,2,1])}});
// ---------- Corea ----------
P('KRN',{
  colonna:{t:'Colonna di carri',d:'+4 dadi quando attacchi con almeno 2 corazzati.',...att(4,con(2,'arm'))},
  tregiorni:{t:'In tre giorni',d:DA.sfonda,fx:'sfonda',ia:'sfonda'},
  infiltrati:{t:'Infiltrati dietro le linee',d:'Scegli un territorio nemico della Corea del Sud: '+DA.ferma,...sab(i=>R[i].w==='KRS')},
  granito:{t:'Sotto le colline',d:DA.inf3,...dif(3,con(3,'inf'))},
  sottoterra:{t:'Fabbrica sotto la montagna',d:DA.fab,...fabbrica},
  mineporto:{t:'Mine nel porto',d:'Affondi la nave nemica meno preziosa nel Mare di Hungnam, nel Mar Giallo o nel Mare di Inchon.',...affonda(['kjan','kgia','kinc'])}});
P('KRC',{
  oltreyalu:{t:'Oltre lo Yalu',d:'3 fanterie arrivano subito a Shenyang o a Jilin.',...rin(['kant','kjil'],'inf',3)},
  trombe:{t:'Trombe nella notte',d:'+4 dadi quando attacchi con almeno 4 fanterie.',...att(4,con(4,'inf'))},
  sottozero:{t:'Trenta sotto zero',d:'In questo round chi combatte contro di te nelle regioni del Nord lancia 2 dadi in meno.',fx:'inverno',dd:-2,f:x=>!x.sea&&freddo(x.i)&&R[x.i].w!=='KRS'},
  marcianotte:{t:'Marcia senza luci',d:DA.cifra,...cifra},
  vicolo:{t:'Il vicolo dei caccia',d:'+4 dadi nelle battaglie di terra contro aerei nemici in cui hai almeno 1 caccia.',...pari(4,x=>con(1,'ftr')(x)&&cielo(x))},
  raccolto:{t:'Raccolto per il fronte',d:'Ricevi subito 2 ferro e 3 provviste.',...dono([0,2,3])}});
P('KRS',{
  pontisaltati:{t:'Ponti fatti saltare',d:'I territori sudcoreani che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'},
  studenti:{t:'Studenti volontari',...gemme},
  busan:{t:'Navi per Busan',d:'2 fanterie arrivano subito a Busan.',...rin(['kpus'],'inf',2)},
  guide:{t:'Guide del posto',...insieme},
  isole:{t:'Partigiani delle isole',d:'Scegli un territorio nemico della Corea del Nord: '+DA.ferma,...sab(i=>R[i].w==='KRN')},
  gerle:{t:'Portatori di montagna',d:'Ricevi subito 2 ferro e 2 provviste.',...dono([0,2,2])}});
P('KRA',{
  marea:{t:'Alta marea',d:'+3 dadi in ogni tuo sbarco.',...att(3,sbarco)},
  riparati:{t:'Riparati in Giappone',d:'1 corazzato arriva subito a Kyushu o a Busan, se è in mano alle Nazioni Unite.',ia:'presidio',mete:(g,n)=>['kkyu','kpus'].filter(i=>amico(g,n,i)),do:(g,n,i)=>arriva(g,i,n,'arm',1)},
  ali:{t:'Ali a freccia',d:DA.jet,...pari(3,con(1,'ftr','cf'))},
  ospedale:{t:'Ospedale da campo',d:DA.calma,...calma(4)},
  vagoni:{t:'Vagoni volanti',d:'Un alleato a tua scelta riceve 1 petrolio, 2 ferro e 1 provvista.',...K.aiuti([1,2,1])},
  centrali:{t:'Bersagli sullo Yalu',d:DA.col,...colpisci}});
P('KRB',{
  baschi:{t:'Incursione dal mare',d:DA.pochi,...att(3,pochi)},
  leggera:{t:'Portaerei leggera',d:'Scegli un territorio nemico affacciato su un mare con tue navi: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>R[j].sea&&E.cnt(E.units(g,j,n),'N')))},
  collina:{t:'La collina non cade',d:DA.dife,...dif(3,ally)},
  continenti:{t:'Da cinque continenti',d:'2 fanterie arrivano subito a Kure o a Busan, se è in mano alle Nazioni Unite.',ia:'presidio',mete:(g,n)=>['kkur','kpus'].filter(i=>amico(g,n,i)),do:(g,n,i)=>arriva(g,i,n,'inf',2)},
  bloccocosta:{t:'Blocco della costa',d:'Un nemico a tua scelta perde fino a 2 petrolio e 2 provviste.',...taglio([2,0,2])},
  te:{t:'Tè in trincea',d:DA.med,...medaglie}});
// ---------- Guerra fredda ----------
P('CUS',{
  telefono:{t:'Telefono rosso',d:'L’allarme atomico risale subito di 1.',...distendi},
  foto:{t:'Fotografie dal cielo',d:'Scegli un territorio nemico entro 2 regioni da un tuo aereo: '+DA.mira,...mira(vicino(2,'ftr','bmb','tac'))},
  ponteaereo:{t:'Ponte aereo su Berlino',d:'2 fanterie arrivano subito in Germania Ovest.',...rin(['fbdr'],'inf',2)},
  gruppo:{t:'Portaerei a tutta forza',d:'In questo round le tue navi che viaggiano con una portaerei si spostano di 3 mari, se la rotta è libera.',navi:1},
  luna:{t:'Obiettivo Luna',d:DA.med,...medaglie},
  scudoradar:{t:'Scudo radar',d:DA.aer,...dif(3,cielo)}});
P('CUK',{
  agente:{t:'Agente doppio',d:'Un nemico a tua scelta perde fino a 1 petrolio, 1 ferro e 2 provviste.',...taglio([1,1,2])},
  caccia_ss:{t:'Caccia al sottomarino',d:'+3 dadi in ogni tua battaglia navale.',...mar(3)},
  speciali:{t:'Reparti speciali',d:DA.pochi,...att(3,pochi)},
  basioltre:{t:'Basi in capo al mondo',d:DA.volo,volo:()=>1},
  verticale:{t:'Decollo verticale',d:'+4 dadi quando attacchi un territorio affacciato sul mare con almeno 1 caccia.',...att(4,x=>con(1,'ftr','cf')(x)&&costa(x.i))},
  petroliere:{t:'Rotta delle petroliere',d:'Ricevi subito 3 petrolio e 1 ferro. Serve almeno un territorio alleato tra Libia, Iran e Medio Oriente.',se:(g,n)=>['flib','fira','fmeo'].some(i=>amico(g,n,i)&&!E.embattled(g,i)),...dono([3,1,0])}});
P('CFR',{
  autonoma:{t:'Fare da soli',d:'+4 dadi quando difendi la Francia-Benelux o l’Italia.',...dif(4,qui(['ffra','fita']))},
  legionari:{t:'Legionari',d:'2 fanterie arrivano subito in un tuo territorio.',...rin(null,'inf',2)},
  veloci:{t:'Carri veloci',d:DA.sfonda,fx:'sfonda',ia:'sfonda'},
  tunnel:{t:'Il tunnel sotto le Alpi',d:DA.cifra,...cifra},
  boom:{t:'Boom economico',d:'Ricevi subito 1 petrolio, 3 ferro e 2 provviste.',...dono([1,3,2])},
  delta:{t:'Caccia ad ala a delta',d:DA.jet,...pari(3,con(1,'ftr','cf'))}});
P('CSU',{
  grandefreddo:{t:'Il grande freddo',d:'In questo round chi combatte contro di te nelle regioni sovietiche più fredde lancia 2 dadi in meno.',fx:'inverno',dd:-2,f:x=>!x.sea&&freddo(x.i)},
  cuba:{t:'Navi per Cuba',d:'2 fanterie arrivano subito a Cuba.',...rin(['fcub'],'inf',2)},
  millecarri:{t:'Mille carri',d:'+3 dadi quando attacchi con almeno 3 carri armati.',...att(3,con(3,'arm'))},
  cosmo:{t:'Primi nel cosmo',d:'Ricevi subito 1 medaglia, e ogni nemico riceve 1 punto di stress.',ia:'dono',do:(g,n)=>{g.nat[n].medals++;for(const m of K.rivali(g,n))g.nat[m].stress++;return'Una medaglia in più, e il mondo guarda in alto: 1 punto di stress a ogni nemico.'}},
  vertice:{t:'Vertice a sorpresa',d:'Perdi subito fino a 3 punti di stress, e ogni tuo alleato ne perde 1.',...calma(3),do:(g,n)=>{const t=calma(3).do(g,n);for(const m of g.order)if(m!==n&&g.nat[m].alive&&E.side(m)===E.side(n)&&g.nat[m].stress>0)g.nat[m].stress--;return t}},
  ghiacci:{t:'Sotto i ghiacci',d:'+3 dadi nelle battaglie navali in cui hai almeno 1 sommergibile.',...mar(3,con(1,'ss'))}});
P('CPW',{
  muro:{t:'Un muro in una notte',d:'+4 dadi quando difendi la Germania Est, la Polonia o la Cecoslovacchia-Ungheria.',...dif(4,qui(['fddr','fpol','fcec']))},
  manovre:{t:'Grandi manovre',...insieme},
  ufficio:{t:'Spie in ufficio',d:'Scegli un territorio nemico in Europa: '+DA.ferma,...sab(i=>['fbdr','ffra','fita','fnor','fgre','fspa'].includes(i))},
  cartoline:{t:'Cartoline di leva',...gemme},
  acciaio:{t:'Acciaio fraterno',d:'Ricevi subito 1 petrolio, 3 ferro e 1 provvista.',...dono([1,3,1])},
  guado:{t:'Carri al guado',d:'+3 dadi quando attacchi con almeno 1 carro armato o reparto di fanteria corazzata.',...att(3,con(1,'arm','mec'))}});
P('CCN',{
  grandemarcia:{t:'Marcia di mille villaggi',d:'Fino a 3 fanterie passano subito da Pechino a un altro tuo territorio.',...spedisci('fcin',(g,n,i)=>mine(g,n,i))},
  milizia:{t:'Milizia popolare',d:'+4 dadi quando difendi un territorio cinese con almeno 4 fanterie.',...dif(4,x=>R[x.i].w==='CCN'&&con(4,'inf')(x))},
  altaquota:{t:'Il tetto del mondo',d:'+4 dadi quando difendi lo Xinjiang-Tibet o il Sichuan-Yunnan.',...dif(4,qui(['fxin','fsic']))},
  massa:{t:'Avanzata di massa',d:'+4 dadi quando attacchi con almeno 5 fanterie.',...att(4,con(5,'inf'))},
  forni:{t:'Forni nei cortili',d:'Ricevi subito 3 ferro e 1 provvista.',...dono([0,3,1])},
  pista:{t:'Pista nella giungla',d:'Scegli un territorio nemico tra Thailandia-Indocina, Corea del Sud e Birmania: '+DA.ferma,...sab(i=>['fsia','fsko','fbir'].includes(i))}});
// ---------- Normandia ----------
P('OGE',{
  riserva:{t:'Colonne dalla riserva',d:'2 corazzati arrivano subito a Bernay, ad Argentan o a Falaise.',...rin(['zber','zarg','zfal'],'arm',2)},
  siepi:{t:'Dietro ogni siepe',d:DA.inf3,...dif(3,con(3,'inf'))},
  pali:{t:'Pali nei campi',d:'+4 dadi quando difendi un territorio da uno sbarco o dai paracadutisti.',...dif(4,x=>sbarco(x)||x.en.some(y=>y.t==='par'))},
  buio:{t:'In marcia solo di notte',d:DA.cifra,...cifra},
  cannalunga:{t:'Canna lunga',d:DA.art1,...dif(3,con(1,'art'))},
  allagati:{t:'Campi allagati',d:'Chi attacca Carentan, Sainte-Mère-Église, Isigny o Ponte Pegasus mentre li difendi lancia 3 dadi in meno.',...dif(-3,qui(['zcar','zsme','zisi','zpeg']))}});
P('OUK',{
  portopezzi:{t:'Un porto a pezzi',d:'Ricevi subito 1 petrolio, 2 ferro e 2 provviste.',...dono([1,2,2])},
  bizzarri:{t:'Carri bizzarri',d:'+4 dadi quando attacchi un territorio affacciato sul mare con almeno 1 corazzato.',...att(4,x=>con(1,'arm')(x)&&costa(x.i))},
  alianti:{t:'Alianti nel buio',d:'2 reparti di paracadutisti arrivano subito a Ponte Pegasus o a Portsmouth.',...rin(['zpeg','zpsm'],'par',2)},
  bordata:{t:'Bordata dal largo',d:'+3 dadi nelle battaglie di terra accanto a un mare con tue navi.',...pari(3,x=>R[x.i].adj.some(j=>R[j].sea&&E.cnt(E.units(x.g,j,x.n),'N')))},
  cornamusa:{t:'La cornamusa sul ponte',...insieme},
  millebomb:{t:'Notte di bombardieri',d:'Scegli un territorio nemico entro 2 regioni da un tuo aereo: '+DA.mira,...mira(vicino(2,'ftr','bmb','tac'))}});
P('OUS',{
  varco:{t:'Il varco',d:DA.sfonda,fx:'sfonda',ia:'sfonda'},
  denti:{t:'Denti contro le siepi',d:'+3 dadi quando attacchi con almeno 2 corazzati.',...att(3,con(2,'arm'))},
  corde:{t:'Corde sulla scogliera',d:'+3 dadi in ogni tuo sbarco.',...att(3,sbarco)},
  autocolonna:{t:'Camion giorno e notte',d:'Fino a 3 fanterie passano subito da Portland a un altro tuo territorio.',...spedisci('zpld',(g,n,i)=>mine(g,n,i))},
  codice:{t:'Messaggi in codice',d:'Scegli un territorio nemico: '+DA.ferma,...sab(()=>1)},
  grilli:{t:'Grilli di latta',d:'+3 dadi quando attacchi con almeno 1 reparto di paracadutisti.',...att(3,con(1,'par'))}});
// ---------- Falkland/Malvine ----------
P('FAR',{
  sabbiamine:{t:'Mine nella sabbia',d:'+4 dadi quando difendi un territorio da uno sbarco.',...dif(4,sbarco)},
  roccia:{t:'Buche tra le rocce',d:'+4 dadi quando difendi Monte Longdon, Monte Harriet o Monte Kent.',...dif(4,qui(['wlon','whar','wken']))},
  hercules:{t:'Atterraggio a luci spente',d:'3 fanterie arrivano subito a Stanley o a Goose Green.',...rin(['wsta','wgoo'],'inf',3)},
  torba:{t:'Obici nella torba',d:DA.art1,...dif(3,con(1,'art'))},
  mate:{t:'Mate caldo in trincea',d:DA.calma,...calma(4)},
  contrattacco:{t:'Contrattacco all’alba',d:DA.pochi,...att(3,pochi)}});
P('FAV',{
  pelodacqua:{t:'Un metro sopra le onde',d:'+4 dadi nelle battaglie navali dello Stretto di San Carlos o delle Acque a sud-est.',...mar(4,qui(['rsou','rsea']))},
  ultimomissile:{t:'Un altro missile',d:'Ricevi subito 1 missile contro le navi.',do:g=>{g.sp.mis=(g.sp.mis||0)+1;return'Un missile contro le navi in più.'}},
  cisterna:{t:'Cisterna in quota',d:DA.volo,volo:()=>1},
  ricognitore:{t:'Lastre dal ricognitore',d:'Scegli un territorio nemico entro 3 regioni da un tuo aereo: '+DA.mira,...mira(vicino(3,'ftr','bmb','tac'))},
  hangar:{t:'Officine accese tutta notte',d:'Ricevi subito 2 petrolio, 2 ferro e 1 provvista.',...dono([2,2,1])},
  scortajet:{t:'Coppia di scorta',d:'+3 dadi in ogni battaglia in cui hai almeno 1 caccia.',dd:3,f:con(1,'ftr')}});
P('FFL',{
  periscopio:{t:'Periscopio all’orizzonte',d:'+3 dadi nelle battaglie navali in cui hai almeno 1 sommergibile.',...mar(3,con(1,'ss'))},
  trampolino:{t:'Il ponte inclinato',d:'+4 dadi nelle battaglie navali in cui hai almeno 1 portaerei.',...mar(4,con(1,'cv'))},
  lungoraggio:{t:'Seimila chilometri di notte',d:'Scegli un territorio nemico entro 3 regioni da un tuo bombardiere: '+DA.mira,...mira(vicino(3,'bmb'))},
  requisite:{t:'Transatlantici in grigio',d:'Ricevi subito 2 petrolio, 1 ferro e 3 provviste.',...dono([2,1,3])},
  stagnola:{t:'Nuvola di stagnola',d:'L’Aviazione argentina perde 1 missile contro le navi.',se:g=>(g.sp?.mis||0)>0,do:g=>{g.sp.mis--;return'Un missile contro le navi va a vuoto.'}},
  cannoninavali:{t:'Cannoni dal largo',d:'+3 dadi nelle battaglie di terra accanto a un mare con tue navi.',...pari(3,x=>R[x.i].adj.some(j=>R[j].sea&&E.cnt(E.units(x.g,j,x.n),'N')))}});
P('FBR',{
  zaino:{t:'Ottanta chilometri a piedi',d:'Fino a 3 fanterie passano subito da San Carlos a un altro tuo territorio.',...spedisci('wsan',(g,n,i)=>mine(g,n,i))},
  bverdi:{t:'Berretti verdi nella nebbia',d:'+3 dadi in ogni tuo sbarco.',...att(3,sbarco)},
  baionette:{t:'Colline di notte',d:'+4 dadi quando attacchi Monte Longdon, Monte Harriet o Monte Kent.',...att(4,qui(['wlon','whar','wken']))},
  superstite:{t:'L’elicottero superstite',d:'2 reparti elitrasportati arrivano subito in un tuo territorio.',...rin(null,'par',2)},
  bengala:{t:'Bengala e mortai',d:'+3 dadi quando attacchi con almeno 2 artiglierie.',...att(3,con(2,'art'))},
  fleggera:{t:'Fanteria leggera',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))}});
// ---------- Caporetto e il Piave ----------
P('PGE',{
  conca:{t:'Gas nella conca',d:'Scegli un territorio nemico confinante con il tuo: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
  fondovalle:{t:'Per il fondovalle',d:DA.pochi,...att(3,pochi)},
  cresta:{t:'Di cresta in cresta',d:'+4 dadi quando attacchi Caporetto, Cividale, Gemona o Monte Grappa.',...att(4,qui(['dcap','dciv','dgem','dgra']))},
  bocche:{t:'Mille bocche da fuoco',d:DA.art3,...att(3,con(3,'art'))},
  zaini:{t:'Zaini leggeri',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))},
  magazzini:{t:'I magazzini abbandonati',d:'Ricevi subito 2 petrolio, 1 ferro e 2 provviste.',...dono([2,1,2])}});
P('PAU',{
  doline:{t:'Doline e caverne',d:'+4 dadi quando difendi Trieste, Aidussina o Idria.',...dif(4,qui(['dtri','dais','didr']))},
  barconi:{t:'Ponte di barche',d:'+4 dadi quando attacchi Montello, Treviso o Musile.',...att(4,qui(['dmtb','dtre','dsdo']))},
  obici:{t:'Obici in quota',d:'+3 dadi quando attacchi con almeno 2 artiglierie.',...att(3,con(2,'art'))},
  tradotte:{t:'Tradotte da Trieste',d:'Fino a 3 fanterie passano subito da Trieste a un altro tuo territorio.',...spedisci('dtri',(g,n,i)=>mine(g,n,i))},
  dueimperi:{t:'Due imperi, un attacco',...insieme},
  lubiana:{t:'Riserve da Lubiana',d:DA.ris,...rin(null,'inf',3)}});
P('PIT',{
  classe:{t:'Diciottenni al fronte',d:'3 fanterie arrivano subito a Padova, a Vicenza o a Treviso.',...rin(['dpad','dvic','dtre'],'inf',3)},
  cpalpini:{t:'Alpini sul Grappa',d:'+4 dadi quando difendi Monte Grappa, Asiago o Feltre.',...dif(4,qui(['dgra','dasi','dfel']))},
  saltaponti:{t:'I ponti saltano',d:'Un nemico a tua scelta perde fino a 2 ferro e 2 provviste.',...taglio([0,2,2])},
  fiamme:{t:'Fiamme nere',d:'+4 dadi quando chi attacca ha meno unità di terra di chi difende.',...att(4,x=>terra(x.mio).length>0&&terra(x.en).length>terra(x.L).length)},
  posta:{t:'Posta da casa',d:DA.calma,...calma(4)},
  salvati:{t:'Cannoni salvati',d:DA.art1,...dif(3,con(1,'art'))}});
P('PTE',{
  retroguardia:{t:'Retroguardia',d:'+4 dadi quando difendi un territorio con non più di 4 tue unità di terra.',...dif(4,pochi)},
  lancieri:{t:'La carica dei lancieri',d:'+3 dadi quando attacchi con almeno 1 squadrone di cavalleria.',...att(3,con(1,'mec'))},
  canneto:{t:'Marinai nel canneto',d:'+4 dadi quando difendi Venezia, Musile o Treviso.',...dif(4,qui(['dven','dsdo','dtre']))},
  pontoni:{t:'Cannoni sui pontoni',d:'+4 dadi quando attacchi Conegliano, Motta, Portogruaro o Latisana.',...att(4,qui(['dcon','dmot','dgru','dlat']))},
  cpcolonna:{t:'Una colonna nella pioggia',d:'Fino a 3 fanterie passano subito da Gorizia a un altro tuo territorio.',...spedisci('dgor',(g,n,i)=>mine(g,n,i))},
  argine:{t:'Fianco a fianco sull’argine',d:DA.dife,...dif(3,ally)}});
// ---------- El Alamein ----------
P('HGE',{
  polvere:{t:'Polvere all’orizzonte',d:DA.sfonda,fx:'sfonda',ia:'sfonda'},
  ottantotto:{t:'Canne lunghe nella sabbia',d:'+4 dadi quando difendi con almeno 2 artiglierie.',...dif(4,con(2,'art'))},
  officinemobili:{t:'Officine mobili di notte',d:'2 corazzati arrivano subito a Marsa Matruh, a El Daba o a Sidi Abd el-Rahman.',...rin(['omat','odab','oabd'],'arm',2)},
  giardini:{t:'Un giardino di mine',d:'+4 dadi quando difendi Miteirya, Deir el-Shein, Bab el-Qattara o Jebel Kalakh.',...dif(4,qui(['omit','oshe','oqtr','okal']))},
  picchiatealba:{t:'Dal sole, in picchiata',d:'Scegli un territorio nemico entro 2 regioni da un tuo aereo: '+DA.mira,...mira(vicino(2,'ftr','bmb','tac'))},
  pozzo:{t:'Un pozzo d’acqua dolce',d:DA.calma,...calma(4)}});
P('HIT',{
  buche:{t:'Buche profonde',d:'+4 dadi quando difendi con almeno 1 reparto di paracadutisti.',...dif(4,con(1,'par'))},
  piume:{t:'Piume al vento',d:DA.pochi,...att(3,pochi)},
  scatolette:{t:'Carri leggeri, cuori grandi',d:'+4 dadi quando attacchi con almeno 1 corazzato.',...att(4,con(1,'arm'))},
  petroliera:{t:'La petroliera è passata',d:'Ricevi subito 4 petrolio e 1 provvista.',...dono([4,0,1])},
  autieri:{t:'Autieri in prima linea',...gemme},
  unabuca:{t:'Due bandiere, una buca',d:DA.dife,...dif(3,ally)}});
P('HUK',{
  millecannoni:{t:'Mille cannoni',d:DA.art3,...att(3,con(3,'art'))},
  cartapesta:{t:'Carri di cartapesta',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
  aerosiluranti:{t:'Siluri alle petroliere',d:'Un nemico a tua scelta perde fino a 3 petrolio.',...taglio([3,0,0])},
  crestafort:{t:'La cresta non si lascia',d:'+4 dadi quando difendi Alam Halfa, Ruweisat o El Alamein.',...dif(4,qui(['ohal','oruw','oala']))},
  dalcapo:{t:'Casse dal Capo di Buona Speranza',d:'2 corazzati arrivano subito ad Alessandria o a Burg el-Arab.',...rin(['oale','obur'],'arm',2)},
  toporagni:{t:'I topi del deserto',d:'+3 dadi quando attacchi con almeno 2 corazzati.',...att(3,con(2,'arm'))}});
P('HAN',{
  haka:{t:'Haka prima dell’assalto',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))},
  lunapiena:{t:'Baionette sotto la luna',d:'+4 dadi quando attacchi Miteirya, Deir el-Shein o Tel el-Aqqaqir.',...att(4,qui(['omit','oshe','oaqq']))},
  sminatori:{t:'Sminatori con la sonda',d:'In questo round i campi minati non tolgono dadi agli Alleati.',ia:'caminetto',do:g=>{g.sp.sm=g.round;return'Gli sminatori aprono la strada agli Alleati.'}},
  trenodeserto:{t:'Il treno del deserto',d:'Fino a 3 fanterie passano subito da Amiriya a un altro tuo territorio.',...spedisci('oami',(g,n,i)=>mine(g,n,i))},
  larghetese:{t:'Cappelli a larghe tese',d:DA.ris,...rin(null,'inf',3)},
  pezzisabbia:{t:'Pezzi sotto le reti',d:DA.art1,...dif(3,con(1,'art'))}});
// ---------- Stalingrado ----------
P('SGE',{
  trasporti:{t:'Trimotori nella neve',d:'Ricevi subito 2 petrolio, 1 ferro e 2 provviste.',...dono([2,1,2])},
  soccorso:{t:'Colonna di soccorso',d:'2 corazzati arrivano subito a Kotel’nikovo, a Morozovsk o a Nižne-Čirskaja.',...rin(['jkot','jmor','jniz'],'arm',2)},
  cantine:{t:'Cantina per cantina',d:'+4 dadi quando difendi Stalingrado o le Fabbriche.',...dif(4,qui(['jcen','jfab']))},
  sirene:{t:'Sirene in picchiata',d:'+3 dadi quando attacchi con almeno 1 aereo.',...att(3,con(1,'ftr','tac'))},
  riccio:{t:'Difesa a riccio',d:DA.inf3,...dif(3,con(3,'inf'))},
  allarme:{t:'Cuochi e furieri al fronte',...gemme}});
P('SRO',{
  galoppo:{t:'Cavalieri nella steppa',d:DA.pochi,...att(3,pochi)},
  rifugi:{t:'Rifugi sotto la neve',d:'+4 dadi quando difendi Bokovskaja, Černyševskaja o Perelazovskij.',...dif(4,qui(['jbok','jcer','jper']))},
  promessi:{t:'I cannoni promessi',d:DA.art1,...dif(3,con(1,'art'))},
  bucarest:{t:'Tradotta da Bucarest',d:DA.ris,...rin(null,'inf',3)},
  accanto:{t:'Una linea, due bandiere',d:DA.dife,...dif(3,ally)},
  polenta:{t:'Polenta calda',d:DA.calma,...calma(4)}});
P('SVA',{
  urano:{t:'Operazione Urano',d:'+4 dadi quando attacchi Bokovskaja, Černyševskaja, Perelazovskij o Golubinskaja.',...att(4,qui(['jbok','jcer','jper','jgol']))},
  nebbiaalba:{t:'Carri nella nebbia',d:DA.sfonda,fx:'sfonda',ia:'sfonda'},
  cannedorgano:{t:'Organi sulla steppa',d:'Scegli un territorio nemico confinante con il tuo: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
  ghiacciodon:{t:'Il ponte di ghiaccio',d:DA.cifra,...cifra},
  bianchi:{t:'Mantelli bianchi',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))},
  trenibui:{t:'Treni a luci spente',d:'Fino a 3 fanterie passano subito da Frolovo a un altro tuo territorio.',...spedisci('jfro',(g,n,i)=>mine(g,n,i))}});
P('SST',{
  angolo:{t:'La casa sull’angolo',d:'+4 dadi quando difendi un territorio con non più di 4 tue unità di terra.',...dif(4,pochi)},
  cecchini:{t:'Occhi tra le rovine',d:'+4 dadi quando attacchi Stalingrado o le Fabbriche.',...att(4,qui(['jcen','jfab']))},
  chiatte:{t:'Chiatte sotto il fuoco',d:'3 fanterie arrivano subito a Beketovka, a Svetlyj Jar o a Stalingrado.',...rin(['jbek','jsve','jcen'],'inf',3)},
  tela:{t:'Biplani di tela',d:'Scegli un territorio nemico entro 2 regioni da un tuo aereo: '+DA.mira,...mira(vicino(2,'ftr','bmb','tac'))},
  montaggio:{t:'Dalla catena al fronte',d:'2 corazzati arrivano subito a Srednjaja Achtuba o a Svetlyj Jar.',...rin(['jsre','jsve'],'arm',2)},
  altoparlanti:{t:'Altoparlanti nella notte',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)}});
// ---------- Sicilia ----------
P('IGE',{
  crinali:{t:'Mitragliatrici sui crinali',d:'+4 dadi quando difendi Troina, Adrano, Randazzo o Sant’Agata.',...dif(4,qui(['qtro','qadn','qran','qsag']))},
  gigantiulivi:{t:'Giganti tra gli ulivi',d:'+4 dadi quando attacchi con almeno 1 corazzato.',...att(4,con(1,'arm'))},
  lanciopiana:{t:'Lancio sulla piana',d:'2 reparti di paracadutisti arrivano subito a Ponte di Primosole, a Catania o a Paternò.',...rin(['qpri','qcat','qpat'],'par',2)},
  bocchestretto:{t:'Cento bocche sullo stretto',d:DA.aer,...dif(3,cielo)},
  colonnenotte:{t:'Colonne a fari spenti',d:DA.cifra,...cifra},
  cucinacampo:{t:'La cucina arriva a Randazzo',d:DA.calma,...calma(4)}});
P('IIT',{
  contrattaccogela:{t:'Contrattacco sulla spiaggia',d:'+4 dadi quando attacchi Gela, Licata, Scoglitti o Agrigento.',...att(4,qui(['qgel','qlic','qsco','qagr']))},
  trenoarmato:{t:'Il treno armato',d:'+4 dadi quando difendi Licata, Agrigento, Siracusa o Palermo.',...dif(4,qui(['qlic','qagr','qsir','qpal']))},
  murettisecco:{t:'Muretti a secco',d:DA.inf3,...dif(3,con(3,'inf'))},
  ciclisti:{t:'Piume e biciclette',d:'Fino a 3 fanterie passano subito da Palermo a un altro tuo territorio.',...spedisci('qpal',(g,n,i)=>mine(g,n,i))},
  mas:{t:'Siluri a mezzanotte',d:'Affondi la nave nemica meno preziosa nello Stretto di Messina, nel Golfo di Catania o nel Mare di Siracusa.',...affonda(['qstr','qsca','qssi'])},
  fichidindia:{t:'Dietro i fichi d’India',...gemme}});
P('IUS',{
  fuoconavi:{t:'Le navi sparano a vista',d:'+4 dadi quando attacchi sbarcando dal mare.',...att(4,sbarco)},
  mulisalita:{t:'Muli in salita',d:'In questo round l’Etna e Ponte di Primosole non tolgono dadi agli Alleati.',ia:'caminetto',do:g=>{g.sp.via=g.round;return'I muli portano gli Alleati oltre le posizioni difficili.'}},
  jeep:{t:'Polvere di jeep',d:DA.sfonda,fx:'sfonda',ia:'sfonda'},
  palermo:{t:'Prima Palermo',d:'+4 dadi quando attacchi Palermo, Corleone, Alcamo o Termini Imerese.',...att(4,qui(['qpal','qcor','qalc','qter']))},
  mezzianfibi:{t:'Camion che galleggiano',d:'Ricevi subito 2 petrolio, 2 ferro e 2 provviste.',...dono([2,2,2])},
  cioccolata:{t:'Cioccolata in piazza',d:DA.med,...medaglie}});
P('IUK',{
  valigetta:{t:'Una valigetta alla deriva',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
  aliantiluna:{t:'Alianti sul ponte',d:'+4 dadi quando attacchi Siracusa, Augusta o Ponte di Primosole.',...att(4,qui(['qsir','qaug','qpri']))},
  cornamuse:{t:'Cornamuse in salita',d:DA.pochi,...att(3,pochi)},
  cannonipiana:{t:'Cannoni sulla piana',d:DA.art3,...att(3,con(3,'art'))},
  daimalta:{t:'Decolli da Malta',d:'Scegli un territorio nemico entro 2 regioni da un tuo aereo: '+DA.mira,...mira(vicino(2,'ftr','bmb','tac'))},
  aranceto:{t:'Tè nell’aranceto',d:DA.dife,...dif(3,ally)}});
for(const q in PACCHI)PACCHI[q].carte(Object.assign(attrezzi(K),{C,P}));
return C};
