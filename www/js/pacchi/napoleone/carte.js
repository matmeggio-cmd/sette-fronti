// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo sono già quelle dell’era: denaro, strade, cannoni.
export default K=>{const {C,P,R,qui,att,dif,mar,con,ally,sbarco,rin,dono,medaglie,calma,cifra,affonda,aiuti,taglio,fabbrica,esposti}=K;
P('ZFR',{
 npaquile:{t:'Le aquile al sole',d:'In questo round l’imperatore può guidare 2 battaglie invece di 1.',ia:'caminetto',do:g=>{g.sp.aqu=g.round;return'In questo round l’imperatore può guidare 2 battaglie.'}},
 npbatteria:{t:'La grande batteria',d:'+4 dadi quando attacchi con almeno 3 cannoni.',...att(4,con(3,'art'))},
 npinsegui:{t:'Inseguimento a briglia sciolta',d:'Dopo la tua prima conquista del round, la cavalleria pesante e la Guardia superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 npcoscritti:{t:'I coscritti dell’anno prossimo',d:'4 fanterie arrivano subito a Parigi, nel Belgio o in Alsazia-Renania.',...rin(['nppar','npbel','npren'],'inf',4)},
 npbollettino:{t:'Il bollettino dice vittoria',d:'Ricevi subito 2 medaglie.',...medaglie},
 npnebbia:{t:'Il sole dopo la nebbia',d:'+4 dadi quando attacchi la Boemia, la Moravia o Vienna.',...att(4,qui(['npboe','npmor','npvie']))}});
P('ZUK',{
 nplinea:{t:'Tagliare la linea',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 nporo:{t:'Barili di ghinee',d:'Un alleato a tua scelta riceve 2 monete e 1 provvista.',...aiuti([2,0,1])},
 npquadrato:{t:'Quadrato di baionette',d:'+3 dadi quando difendi con almeno 3 fanterie.',...dif(3,con(3,'inf'))},
 npspiaggia:{t:'Giubbe rosse sulla spiaggia',d:'+4 dadi quando attacchi con uno sbarco dal mare.',...att(4,sbarco)},
 npbrulotti:{t:'Brulotti nella notte',d:'Scegli un mare tra Manica, Golfo di Biscaglia, Trafalgar e Mediterraneo occidentale: affonda 1 nave nemica.',...affonda(['npsma','npsbi','npstr','npsoc'])},
 nplisbona:{t:'Le linee davanti a Lisbona',d:'+4 dadi quando difendi il Portogallo o l’Andalusia.',...dif(4,qui(['nppor','npand']))}});
P('ZAU',{
 npussari:{t:'Ussari dalla pianura',d:'2 cavallerie leggere arrivano subito a Vienna, in Ungheria o in Boemia.',...rin(['npvie','npung','npboe'],'mec',2)},
 npvalzer:{t:'Un valzer per dimenticare',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 npdanubio:{t:'Zattere sul Danubio',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 npcarrozza:{t:'Una carrozza per Parigi',d:'Un matrimonio a corte calma i vicini: la Francia perde 2 medaglie, e tu ricevi 2 monete.',ia:'dono',do:(g,n)=>{const F=g.nat.ZFR,k=Math.min(2,F.medals);F.medals-=k;g.nat[n].oil+=2;return k?`La Francia perde ${k===1?'1 medaglia':k+' medaglie'}, e l’Austria riceve 2 monete.`:'L’Austria riceve 2 monete.'}},
 npmasso:{t:'Massi giù dal passo',d:'+4 dadi quando difendi il Tirolo-Salisburgo, il Veneto o l’Illiria.',...dif(4,qui(['nptir','npven','npill']))},
 npcolonne:{t:'Due imperatori a cavallo',d:'+2 dadi quando attacchi un territorio insieme a un alleato.',...att(2,ally)}});
P('ZRU',{
 npgelo:{t:'La neve arriva presto',d:'In questo round chi combatte contro di te nei territori russi del nord lancia 2 dadi in meno.',fx:'inverno',dd:-2,f:x=>!x.sea&&R[x.i].w==='ZRU'&&R[x.i].cl==='nor'},
 npfienili:{t:'Fienili in fiamme',d:'I territori russi che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'},
 npcosacchi:{t:'Cosacchi alle spalle',d:'Un nemico a tua scelta perde fino a 1 moneta e 2 provviste.',...taglio([1,0,2])},
 nptocsin:{t:'Tutte le campane di Mosca',d:'2 fanterie arrivano subito a Mosca, a Smolensk o in Ucraina.',...rin(['npmos','npsmo','npkie'],'inf',2)},
 npcollina:{t:'La grande ridotta',d:'1 ridotta sorge subito a Mosca, a Smolensk o in Bielorussia.',...rin(['npmos','npsmo','npmin'],'bun',1)},
 npguadi:{t:'Guadi di ghiaccio',d:'+3 dadi quando attacchi con almeno 2 cavallerie leggere.',...att(3,con(2,'mec'))}});
P('ZPR',{
 npavanti:{t:'Avanti, ragazzi!',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))},
 npferro:{t:'Oro in cambio di ferro',d:'Ricevi subito 1 moneta e 4 ferro.',...dono([1,4,0])},
 npcroci:{t:'Croci di latta sui berretti',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 npriforma:{t:'Una scuola per ufficiali',d:'Apri per sempre un arsenale in un tuo territorio che non ce l’ha.',...fabbrica},
 npneri:{t:'Lancieri dal bosco',d:'+3 dadi nelle battaglie di terra in cui hai almeno 2 cavallerie leggere.',...K.pari(3,con(2,'mec'))},
 nppioggia:{t:'Nel fango fino a sera',d:'+2 dadi quando difendi un territorio insieme a un alleato.',...dif(2,ally)}});
return C};
