// Sei carte per casata. K: attrezzi di carte2.js.
export default K=>{const {C,P,E,R,num,terra,mine,amico,qui,att,dif,mar,con,pochi,ally,rin,dono,medaglie,mira,pari,cifra,esposti,spedisci,affonda,taglio,fiacca,calma,fabbrica,trappola,dai}=K;
P('EYO',{
 rssoli:{t:'Tre soli all’alba',d:'+4 dadi quando combatti nell’Herefordshire, nello Shropshire o nel Powys.',...pari(4,qui(['rsher','rsshr','rspow']))},
 rsneve:{t:'Neve in faccia al nemico',d:'Scegli un territorio nemico confinante con il tuo: chi lo difende lancia 2 dadi in meno, per questo round.',...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
 rsporte:{t:'Londra apre le porte',d:'Ricevi subito 4 denaro e 1 provvista. Serve Londra in mano alla Casa di York.',ia:'dono',se:(g,n)=>amico(g,n,'rslon'),do:(g,n)=>dai(g,n,[4,0,1])},
 rsraven:{t:'Mercanti con la spada',d:'2 reparti di mercenari arrivano subito nel Kent, nel Suffolk o nello Yorkshire.',...rin(['rsken','rssuf','rsyor'],'mar',2)},
 rscorsa:{t:'I corsari di Calais',d:'Affondi la nave nemica meno preziosa nella Manica, nella Foce del Tamigi o nella Manica occidentale.',...affonda(['rsmma','rsmta','rsmpl'])},
 rsponte:{t:'Il guado di Ferrybridge',d:'+3 dadi quando attacchi con almeno 2 reparti di arcieri.',...att(3,con(2,'art'))}});
P('EGL',{
 rsultim:{t:'L’ultima carica',d:'+4 dadi quando attacchi con almeno 2 squadroni di uomini d’arme.',...att(4,con(2,'arm'))},
 rsbarne:{t:'Amici nella nebbia',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
 rsconsi:{t:'Il Consiglio del Nord',d:'1 reparto di fanti nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 rsconfi:{t:'Le terre del ribelle',d:'Un nemico a tua scelta perde fino a 2 denaro e 2 ferro.',...taglio([2,2,0])},
 rslibri:{t:'Leggi scritte in inglese',d:'Ricevi subito 2 medaglie.',...medaglie},
 rsberwi:{t:'Cannoni verso il confine',d:'+4 dadi quando attacchi il Northumberland, Durham o il Lothian.',...att(4,qui(['rsnth','rsdur','rssco']))}});
P('ELA',{
 rsregin:{t:'La regina chiama a raccolta',d:'3 reparti di fanti arrivano subito nel Lancashire, nel Lincolnshire o nel Nottinghamshire.',...rin(['rslan','rslin','rsnot'],'inf',3)},
 rscigno:{t:'Il cigno d’argento',d:'+3 dadi quando difendi con almeno 3 reparti di fanti.',...dif(3,con(3,'inf'))},
 rsanger:{t:'In ginocchio ad Angers',d:'Nei prossimi 2 round Warwick sta con la Casa di Lancaster, anche se hai tu il re.',ia:'dono',se:(g,n)=>amico(g,n,'rsdev'),do:g=>{g.sp.pat=g.round+2;return'La regina perdona Warwick: per 2 round sta con la Casa di Lancaster.'}},
 rscarta:{t:'Corona di carta',d:'+4 dadi quando attacchi il West Riding, il Richmondshire o il Cumberland.',...att(4,qui(['rswri','rsmid','rscum']))},
 rscarri:{t:'Carri e pali appuntiti',d:'+3 dadi quando difendi un territorio con almeno 1 reparto di arcieri.',...dif(3,con(1,'art'))},
 rstrent:{t:'A sud del Trent',d:'I territori di Lancaster che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'}});
P('ETU',{
 rsmilfo:{t:'Vele a Milford Haven',d:'2 reparti di mercenari arrivano subito a Pembroke, nel Devon o in Cornovaglia.',...rin(['rspem','rsdev','rscor'],'mar',2)},
 rsdrago:{t:'Il drago di Cadwaladr',d:'+3 dadi quando attacchi un territorio insieme a un alleato.',...att(3,ally)},
 rsharle:{t:'Uomini di Harlech',d:'+3 dadi quando difendi con meno unità di terra del nemico.',...dif(3,x=>terra(x.mio).length>0&&terra(x.L).length<terra(x.en).length)},
 rstenby:{t:'La galleria di Tenby',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 rsbreta:{t:'Quattordici anni in Bretagna',d:'Ricevi subito 3 denaro, 1 ferro e 1 provvista.',...dono([3,1,1])},
 rsstagn:{t:'Stagno di Cornovaglia',d:'Ricevi subito 4 ferro. Serve la Cornovaglia in mano alla Casa di Lancaster.',ia:'dono',se:(g,n)=>amico(g,n,'rscor'),do:(g,n)=>dai(g,n,[0,4,0])}});
P('EPE',{
 rsspero:{t:'Speranza e conforto',d:'+3 dadi quando attacchi con almeno 4 reparti di fanti.',...att(3,con(4,'inf'))},
 rslance:{t:'Lance da oltre il Tweed',d:'2 squadroni di cavalleggeri arrivano subito nel Northumberland, a Durham o nel Cumberland.',...rin(['rsnth','rsdur','rscum'],'mec',2)},
 rsbambu:{t:'Le mura di Bamburgh',d:'+4 dadi quando difendi il Northumberland o Durham.',...dif(4,qui(['rsnth','rsdur']))},
 rsrazzi:{t:'Razzia di confine',d:'Un territorio nemico confinante con il tuo perde 1 reparto di fanti. Deve averne almeno 2.',...trappola},
 rslana:{t:'Lana e carbone',d:'Ricevi subito 4 provviste e 1 denaro.',...dono([1,0,4])},
 rsferma:{t:'Fermi sulla collina',d:'Perdi subito fino a 4 punti di stress.',...calma(4)}});
return C};
