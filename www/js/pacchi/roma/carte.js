// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo sono già quelle dell’era: denaro, fucina, strade.
export default K=>{const {P,C,R,E,qui,att,dif,mar,con,pochi,ally,rin,dono,medaglie,mira,mine,taglio,fiacca,esposti,pari,spedisci,amico,arriva,trappola,Up,na,nv,num,U}=K;
const mare=(l,t,k)=>({ia:'dono',mete:(g,n)=>l.filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>arriva(g,i,n,t,k)});
P('QCA',{
 rcelefanti:{t:'Elefanti dall’Atlante',d:'1 elefante da guerra arriva subito a Cartagine, a Utica o a Cirta.',...rin(['rccar','rcuti','rccir'],'htk',1)},
 rccothon:{t:'Il porto rotondo',d:'2 triremi arrivano subito nel Canale d’Africa o nel Mare di Numidia, se non ci sono navi nemiche.',...mare(['rcafr','rcnum'],'dd',2)},
 rctributo:{t:'Il tributo delle città',d:'Ricevi subito 4 denaro e 2 provviste.',...dono([4,0,2])},
 rcfilippo:{t:'Patto con Filippo V',d:'La Macedonia, se è ancora neutrale, entra in guerra con il suo esercito accanto a Cartagine.',ia:'dono',se:g=>g.reg.rcmac.own==='NEU'&&!g.reg.rcmac.nside,do:(g,n)=>{const r=g.reg.rcmac,u=r.u.NEU||{};delete r.u.NEU;r.own=n;for(const t in u)E.add(g,'rcmac',n,t,u[t]);return'La Macedonia entra in guerra accanto a Cartagine.'}},
 rcmacchine:{t:'Le macchine di Archimede',d:'+4 dadi quando difendi Siracusa, Cartagine o Utica.',...dif(4,qui(['rcsir','rccar','rcuti']))},
 rclocri:{t:'Bomilcare sbarca a Locri',d:'Fino a 3 fanterie passano subito da Cartagine in Bruzio, in Lucania, a Taranto o a Siracusa, se sono in mano al tuo schieramento.',...spedisci('rccar',(g,n,i)=>['rcbru','rcluc','rctar','rcsir'].includes(i)&&amico(g,n,i))}});
P('QBA',{
 rccanne:{t:'La trappola di Canne',d:'+3 dadi nelle battaglie di terra in cui hai almeno 2 squadroni di cavalleria.',...pari(3,con(2,'mec','arm'))},
 rcnebbia:{t:'Nebbia sul Trasimeno',d:'Scegli un territorio nemico confinante con il tuo: chi lo difende lancia 2 dadi in meno, per questo round.',...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
 rcaceto:{t:'Fuoco e aceto sulla roccia',d:'Ricevi subito 3 provviste, e al prossimo round la neve delle Alpi non fa perdere truppe.',ia:'caminetto',do:(g,n)=>{g.sp.ace=g.round+1;g.nat[n].mat+=3;return'I Barca aprono la via tra le rocce: 3 provviste, e niente neve al prossimo round.'}},
 rcbuoi:{t:'Buoi con le corna accese',d:'+3 dadi quando difendi un territorio con non più di 4 tue unità di terra.',...dif(3,pochi)},
 rcanelli:{t:'Anelli d’oro sul pavimento',d:'Ricevi subito 2 medaglie.',...medaglie},
 rciberi:{t:'Guerrieri iberici',d:'3 fanterie arrivano subito a Nuova Cartagine, a Sagunto o a Castulo.',...rin(['rcnov','rcsag','rccst'],'inf',3)}});
P('QGA',{
 rccarnix:{t:'Il grido dei carnix',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
 rclitana:{t:'Agguato nella Selva Litana',d:'Scegli un territorio nemico confinante con il tuo: chi lo difende perde 1 fanteria e lancia 2 dadi in meno, per questo round.',...trappola,mir:1,do:(g,n,i)=>{const m=g.order.filter(m=>E.hostile(g,n,m)).sort((a,b)=>(E.units(g,i,b).inf||0)-(E.units(g,i,a).inf||0))[0];if(!m||!E.units(g,i,m).inf)return'';E.add(g,i,m,'inf',-1);E.casual(g,m,'inf');return`${R[i].n}: gli alberi cadono sulla strada, 1 fanteria in meno.`}},
 rcgesati:{t:'Arrivano i Gesati',d:'3 fanterie arrivano subito in Insubria, a Felsina o nella Valle del Rodano.',...rin(['rcins','rcboi','rcrod'],'inf',3)},
 rctorque:{t:'Collane d’oro',d:'Ricevi subito 2 denaro, 1 ferro e 2 provviste.',...dono([2,1,2])},
 rcscorre:{t:'Scorreria oltre il fiume',d:'Dopo la tua prima conquista del round, la cavalleria pesante superstite occupa anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 rcguide:{t:'Guide per Annibale',d:'+3 dadi quando attacchi un territorio insieme a un alleato.',...att(3,ally)}});
P('QRO',{
 rctempo:{t:'Temporeggiare',d:'I territori romani che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'},
 rcvolones:{t:'Schiavi volontari',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 rcmanipoli:{t:'Corridoi fra i manipoli',d:'+4 dadi nelle battaglie di terra contro almeno 1 elefante.',...pari(4,x=>x.en.some(y=>y.t==='htk'))},
 rclatini:{t:'La fedeltà dei Latini',d:'La fiducia degli Italici torna al massimo e ricevi 2 provviste.',ia:'caminetto',do:(g,n)=>{g.sp.fid=3;g.nat[n].mat+=2;return'La fiducia degli Italici torna al massimo.'}},
 rcmarcello:{t:'La spada di Roma',d:'+4 dadi quando attacchi Capua, Taranto, Siracusa o l’Apulia.',...att(4,qui(['rccap','rctar','rcsir','rcapu']))},
 rcprestito:{t:'I cittadini prestano l’argento',d:'Ricevi subito 2 denaro, 2 ferro e 1 provvista.',...dono([2,2,1])}});
P('QSC',{
 rcmarea:{t:'Bassa marea nella laguna',d:'+4 dadi quando attacchi Nuova Cartagine, Sagunto o Gades.',...att(4,qui(['rcnov','rcsag','rcgad']))},
 rcmassin:{t:'Massinissa sceglie Roma',d:'2 squadroni di cavalleria leggera arrivano subito in un tuo territorio.',...rin(null,'mec',2)},
 rcvele:{t:'Quattrocento navi da carico',d:'2 navi da carico arrivano subito nel Mar Ligure, nel Mar Tirreno o nel Canale d’Africa, se non ci sono navi nemiche.',...mare(['rclgu','rctir','rcafr'],'tra',2)},
 rcincendio:{t:'Incendio negli accampamenti',d:'Un nemico a tua scelta perde fino a 1 ferro e 3 provviste.',...taglio([0,1,3])},
 rcveterani:{t:'I reduci di Canne',d:'+3 dadi quando attacchi con almeno 3 fanterie.',...att(3,con(3,'inf'))},
 rcmassalia:{t:'I piloti di Marsiglia',d:'+4 dadi nelle battaglie navali.',...mar(4)}});
return C};
