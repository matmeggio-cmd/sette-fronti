// Sei carte per clan. K: attrezzi di carte2.js.
export default K=>{const {C,P,E,R,num,terra,mine,amico,qui,att,dif,mar,con,pochi,ally,rin,dono,medaglie,mira,pari,cifra,esposti,spedisci,affonda,taglio,fiacca,calma,fabbrica,dai,Up,na,nv}=K;
P('JTY',{
 sjtesoro:{t:'Le casse di Hideyoshi',d:'Ricevi subito 3 denaro, 2 ferro e 1 provvista.',...dono([3,2,1])},
 sjhideyo:{t:'In nome di Hideyori',d:'3 reparti di ashigaru arrivano subito in un tuo territorio.',...rin(null,'inf',3)},
 sjotani:{t:'Otani dalla portantina',d:'+3 dadi quando difendi un territorio insieme a un alleato.',...dif(3,ally)},
 sjnebbia:{t:'Nebbia a Sekigahara',d:'+3 dadi quando combatti in Mino, in Omi, in Owari o in Echizen.',...pari(3,qui(['sjmin','sjomi','sjowa','sjech']))},
 sjostagg:{t:'Ostaggi a Osaka',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
 sjmonete:{t:'Sei monete sulla bandiera',d:'+4 dadi quando difendi Ueda o Aizu.',...dif(4,qui(['sjued','sjaiz']))}});
P('JMO',{
 sjvele:{t:'Vele dei Murakami',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 sjfrecce:{t:'Tre frecce non si spezzano',d:'+3 dadi quando attacchi un territorio insieme a un alleato.',...att(3,ally)},
 sjargent:{t:'Argento di Iwami',d:'Ricevi subito 4 denaro. Serve Izumo in mano all’Esercito dell’Ovest.',ia:'strada',se:(g,n)=>amico(g,n,'sjizu'),do:(g,n)=>dai(g,n,[4,0,0])},
 sjbarche:{t:'Fuochi nella rada',d:'Affondi la nave nemica meno preziosa nel Mare Interno, nel Canale di Kii o nel Mare di Genkai.',...affonda(['sjmse','sjmos','sjmge'])},
 sjmantic:{t:'I mantici di Izumo',d:'Apri per sempre una fucina in un tuo territorio che non ce l’ha.',...fabbrica},
 sjsbarco:{t:'Remi nella notte',d:'2 ciurme dei Murakami arrivano subito in Aki, in Nagato o in Tosa.',...rin(['sjaki','sjnag','sjtos'],'mar',2)}});
P('JSH',{
 sjresta:{t:'Chi resta indietro',d:'+4 dadi quando difendi con meno unità di terra del nemico.',...dif(4,x=>terra(x.mio).length>0&&terra(x.L).length<terra(x.en).length)},
 sjtanega:{t:'Il fabbro di Tanegashima',d:'+3 dadi quando difendi un territorio con almeno 1 reparto con armi da fuoco.',...dif(3,con(1,'art'))},
 sjcentro:{t:'Dritti in mezzo al nemico',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)},
 sjgoshi:{t:'Samurai di campagna',d:'1 reparto di ashigaru nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 sjryukyu:{t:'Giunche dalle Ryukyu',d:'Ricevi subito 2 denaro e 2 provviste.',...dono([2,0,2])},
 sjgranai:{t:'Granai vuoti a Satsuma',d:'I territori degli Shimazu che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'}});
P('JTO',{
 sjcuculo:{t:'Aspettare che il cuculo canti',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 sjletter:{t:'Centottanta lettere',d:'L’Esercito dell’Est guadagna subito 1 punto d’onore.',ia:'caminetto',do:(g,n)=>{g.sp.on.AL++;return'Le lettere di Ieyasu convincono molti signori: 1 punto d’onore all’Esercito dell’Est.'}},
 sjmarcia:{t:'Avanti sul Tokaido',d:'Fino a 3 reparti di ashigaru passano subito da Musashi a un’altra provincia amica del Tokaido.',...spedisci('sjmus',(g,n,i)=>['sjsag','sjsur','sjmik','sjowa','sjise','sjomi','sjyam'].includes(i)&&amico(g,n,i))},
 sjliefde:{t:'I cannoni della Liefde',d:'+3 dadi quando attacchi con almeno 2 reparti con armi da fuoco.',...att(3,con(2,'art'))},
 sjtadaka:{t:'Tadakatsu non arretra',d:'+3 dadi quando difendi con almeno 2 reparti di samurai.',...dif(3,con(2,'arm'))},
 sjkanto:{t:'Riso del Kanto',d:'Ricevi subito 1 ferro e 4 provviste.',...dono([0,1,4])}});
P('JDA',{
 sjluna:{t:'Falce di luna sull’elmo',d:'+4 dadi quando attacchi con almeno 2 squadroni di cavalieri.',...att(4,con(2,'mec'))},
 sjhasedo:{t:'Le mura di Hasedo',d:'+4 dadi quando difendi Dewa o Miyagi.',...dif(4,qui(['sjdew','sjmiy']))},
 sjcavall:{t:'I cavalli di Nanbu',d:'2 squadroni di cavalieri arrivano subito a Miyagi, a Nanbu o in Dewa.',...rin(['sjmiy','sjdew','sjnan'],'mec',2)},
 sjneve:{t:'Prima neve sui passi',d:'Scegli un territorio nemico confinante con il tuo: chi lo difende lancia 2 dadi in meno, per questo round.',...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
 sjocchio:{t:'Un occhio basta',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 sjbanche:{t:'Banchetto a Iwadeyama',d:'Ricevi subito 2 medaglie.',...medaglie}});
return C};
