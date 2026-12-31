// Sei carte per popolo. K: attrezzi di carte2.js.
export default K=>{const {C,P,E,R,num,terra,mine,amico,qui,att,dif,mar,con,pochi,ally,rin,dono,medaglie,mira,pari,cifra,esposti,spedisci,affonda,taglio,fiacca,calma,distendi,fabbrica,trappola,dai,arriva,nemico,occupati,rg}=K;
P('BDA',{
 vkarmata:{t:'La Grande Armata',d:'+3 dadi quando attaccate con almeno 4 schiere di guerrieri.',...att(3,con(4,'inf'))},
 vkcavall:{t:'I cavalli degli Angli',d:'2 drappelli a cavallo arrivano subito in Anglia orientale o in Deira.',...rin(['vkeas','vkyor'],'mec',2)},
 vkmonast:{t:'Le campane tacciono',d:'Un nemico a tua scelta perde fino a 3 denaro e 1 provvista.',...taglio([3,0,1])},
 vkcampoi:{t:'Campo d’inverno',d:'+4 dadi quando difendete con almeno 1 palizzata, oppure in Mercia, in Deira o in Anglia orientale.',...dif(4,x=>con(1,'bun')(x)||qui(['vkmer','vkyor','vkeas'])(x))},
 vkcorvi:{t:'Lo stendardo del corvo',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
 vkfamigl:{t:'Donne, aratri e semi',d:'1 schiera di guerrieri nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti}});
P('BNO',{
 vkpietra:{t:'Pietra di sole',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 vkalba:{t:'Sbarco all’alba',d:'+3 dadi quando attaccate un territorio con non più di 4 vostre unità di terra.',...att(3,pochi)},
 vkisole:{t:'Fratelli delle isole',d:'3 schiere di guerrieri arrivano subito a Dublino, nelle Orcadi o nelle Ebridi.',...rin(['vkdub','vkork','vkebr'],'inf',3)},
 vkmercat:{t:'Il mercato di Dublino',d:'Ricevi subito 3 denaro e 1 ferro. Serve Dublino in mano ai Popoli del Nord.',ia:'strada',se:(g,n)=>amico(g,n,'vkdub'),do:(g,n)=>dai(g,n,[3,1,0])},
 vkfiordo:{t:'Cantiere nel fiordo',d:'2 navi lunghe arrivano subito nel Mare di Norvegia o nel Mare d’Irlanda, se non ci sono navi nemiche.',ia:'dono',mete:(g,n)=>['vkmno','vkmir'].filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>arriva(g,i,n,'dd',2)},
 vkscaldo:{t:'Lo scaldo canta',d:'Ricevi subito 2 medaglie.',...medaglie}});
P('BWE',{
 vkedingt:{t:'Pietra di Egberto',d:'+4 dadi quando combatti in Wiltshire o in Somerset.',...pari(4,qui(['vkwil','vksom']))},
 vkfocacc:{t:'Le focacce bruciate',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 vkfyrd:{t:'Metà in casa, metà in campo',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 vkremi:{t:'Sessanta remi',d:'1 nave drago arriva subito nella Manica o nel Mare Celtico, se non ci sono navi nemiche.',ia:'dono',mete:(g,n)=>['vkmma','vkmce'].filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>arriva(g,i,n,'cr',1)},
 vkcandel:{t:'Candele e pergamene',d:'Ricevi subito 2 denaro, 1 ferro e 2 provviste.',...dono([2,1,2])},
 vkbattes:{t:'Il battesimo del nemico',d:'+3 dadi quando attacchi l’Anglia orientale, Londra o la Mercia.',...att(3,qui(['vkeas','vklon','vkmer']))}});
P('BAN',{
 vkfortez:{t:'Una fortezza in un’estate',d:'1 palizzata nasce subito in un vostro territorio.',...rin(null,'bun',1)},
 vkcampan:{t:'Campane da York',d:'+4 dadi quando difendete la Deira, la Bernicia o il Lindsey.',...dif(4,qui(['vkyor','vkber','vklin']))},
 vktribut:{t:'Bestiame dal confine',d:'Ricevi subito 5 provviste.',...dono([0,0,5])},
 vkguadi:{t:'Pali nel guado',d:'Un territorio nemico confinante con il tuo perde 1 schiera di guerrieri. Deve averne almeno 2.',...trappola},
 vksorell:{t:'Fratello e sorella',d:'+3 dadi quando attaccate un territorio insieme a un alleato.',...att(3,ally)},
 vkpenny:{t:'Offa conia ancora',d:'Apri per sempre una fucina in un tuo territorio che non ce l’ha.',...fabbrica}});
P('BFR',{
 vkponte:{t:'Il ponte di Pîtres',d:'Affondi la nave nemica meno preziosa nella Manica, nel Golfo di Biscaglia o nel Mare dei Frisoni.',...affonda(['vkmma','vkmbi','vkmfr'])},
 vkscara:{t:'Carica della scara',d:'+4 dadi quando attaccate con almeno 2 schiere scelte.',...att(4,con(2,'arm'))},
 vkgiura:{t:'Il giuramento di Strasburgo',d:'+3 dadi quando difendete un territorio insieme a un alleato.',...dif(3,ally)},
 vkparigi:{t:'Olio bollente dalle torri',d:'+4 dadi quando difendete Parigi, la Neustria o la Turenna.',...dif(4,qui(['vkpar','vkneu','vktur']))},
 vkrobert:{t:'Roberto accorre',d:'Fino a 3 schiere di guerrieri passano subito da Parigi a un altro tuo territorio.',...spedisci('vkpar',(g,n,i)=>mine(g,n,i))},
 vkspada:{t:'Spade del Reno',d:'Ricevi subito 4 ferro. Serve la Lotaringia in mano ai Regni d’Occidente.',ia:'strada',se:(g,n)=>amico(g,n,'vklot'),do:(g,n)=>dai(g,n,[0,4,0])}});
return C};
