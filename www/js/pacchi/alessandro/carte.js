// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo sono già quelle dell’era: denaro, fucina, strade.
export default K=>{const {P,C,R,E,qui,att,dif,mar,con,pochi,rin,dono,medaglie,mira,mine,taglio,fiacca,calma,pari,spedisci,amico,arriva,cifra,num,terra}=K;
P('XMA',{
 aesarisse:{t:'Selva di sarisse',d:'+3 dadi nelle battaglie di terra in cui hai almeno 4 fanterie.',...pari(3,con(4,'inf'))},
 aemolo:{t:'Il molo nel mare',d:'+4 dadi quando attacchi Tiro, Gaza o Alicarnasso.',...att(4,qui(['aetir','aegaz','aeali']))},
 aenodo:{t:'Il nodo di Gordio',d:'Ricevi subito 2 medaglie.',...medaglie},
 aemedico:{t:'La coppa del medico',d:'Alessandro guarisce subito dalla ferita e la Macedonia perde fino a 3 punti di stress.',ia:'calma',se:(g,n)=>(g.sp.fer||0)>=g.round||g.nat[n].stress>1,do:(g,n)=>{g.sp.fer=0;g.nat[n].stress-=Math.min(3,g.nat[n].stress);return'Alessandro beve la medicina di Filippo e torna in sella.'}},
 aeleva:{t:'Antipatro manda la leva',d:'3 fanterie arrivano subito a Pella, a Sardi o a Menfi.',...rin(['aepel','aesar','aemen'],'inf',3)},
 aecuneo:{t:'Il cuneo dei Compagni',d:'Dopo la tua prima conquista del round, la cavalleria pesante superstite occupa anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'}});
P('XGR',{
 aetessali:{t:'L’ala di Parmenione',d:'+3 dadi quando difendi con almeno 2 squadroni di cavalleria.',...dif(3,con(2,'mec','arm'))},
 aedamasco:{t:'Il tesoro di Damasco',d:'Ricevi subito 4 monete. Serve la Siria in mano al tuo schieramento; altrimenti ne ricevi 2.',ia:'dono',do:(g,n)=>K.dai(g,n,[amico(g,n,'aesir')?4:2,0,0])},
 aescudi:{t:'Trecento armature ad Atena',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 aemacchine:{t:'Le macchine di Diade',d:'2 catapulte arrivano subito in un tuo territorio.',...rin(null,'art',2)},
 aeflotta:{t:'Navi da Atene',d:'2 triremi arrivano subito nel Mare Egeo o nel Mar Ionio, se non ci sono navi nemiche.',ia:'dono',mete:(g,n)=>['aeege','aeion'].filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>arriva(g,i,n,'dd',2)},
 aetradito:{t:'Il sentiero del pastore',d:'Scegli un territorio nemico confinante con il tuo: chi lo difende lancia 2 dadi in meno, per questo round.',...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))}});
P('XPE',{
 aecarri:{t:'Il campo spianato',d:'+4 dadi nelle battaglie di terra in cui hai almeno 1 carro falcato.',...pari(4,con(1,'htk'))},
 aemelofori:{t:'Le lance dalle mele d’oro',d:'3 fanterie arrivano subito a Babilonia, a Susa o a Persepoli.',...rin(['aebab','aesus','aeper'],'inf',3)},
 aeregia:{t:'La Via Regia',d:'Fino a 3 fanterie passano subito da Susa a un altro territorio in mano al tuo schieramento.',...spedisci('aesus',(g,n,i)=>amico(g,n,i)&&!R[i].isl)},
 aeagide:{t:'L’oro per re Agide',d:'Sparta, se è ancora neutrale, entra in guerra con il suo esercito accanto alla Persia.',ia:'dono',se:g=>g.reg.aespa.own==='NEU'&&!g.reg.aespa.nside,do:(g,n)=>{const r=g.reg.aespa,u=r.u.NEU||{};delete r.u.NEU;r.own=n;for(const t in u)E.add(g,'aespa',n,t,u[t]);return'Sparta entra in guerra accanto alla Persia.'}},
 aeporte:{t:'Le Porte Persiane',d:'+4 dadi quando difendi Persepoli, Susa o Ecbatana.',...dif(4,qui(['aeper','aesus','aeecb']))},
 aeofferta:{t:'L’offerta di Dario',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)}});
P('XSA',{
 aeterra:{t:'Il consiglio di Memnone',d:'I territori dei satrapi che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'},
 aefenici:{t:'Le navi dei Fenici',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 aemercen:{t:'Mercenari greci',d:'2 reparti di fanti di marina arrivano subito ad Alicarnasso, a Rodi o a Cipro.',...rin(['aeali','aerod','aecip'],'mar',2)},
 aesortita:{t:'Fuoco alle torri',d:'Un nemico a tua scelta perde fino a 3 ferro e 1 provvista.',...taglio([0,3,1])},
 aerocche:{t:'Le due rocche',d:'+3 dadi quando difendi un territorio con non più di 4 tue unità di terra.',...dif(3,pochi)},
 aeriva:{t:'La riva del Granico',d:'+4 dadi quando difendi Dascilio, Sardi o Gordio con almeno 1 squadrone di cavalleria.',...dif(4,x=>['aedas','aesar','aegor'].includes(x.i)&&num(x.mio,'mec','arm')>0)}});
P('XIN',{
 aeelefanti:{t:'Il recinto degli elefanti',d:'1 elefante arriva subito sull’Idaspe, a Patala o tra i Catei.',...rin(['aeida','aepat','aecat'],'htk',1)},
 aemonsone:{t:'Settanta giorni di pioggia',d:'In questo round chi combatte contro di te in India o a Taxila lancia 2 dadi in meno.',fx:'inverno',dd:-2,f:x=>!x.sea&&['aeida','aecat','aemal','aepat','aetax'].includes(x.i)},
 aevedette:{t:'Vedette lungo il fiume',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 aearchi:{t:'Archi alti come un uomo',d:'+3 dadi quando difendi con almeno 3 fanterie.',...dif(3,con(3,'inf'))},
 aefreccia:{t:'La freccia dei Malli',d:'Alessandro è ferito: in questo round non combatte.',ia:'dono',se:g=>!!g.nat.XMA?.alive&&(g.sp.fer||0)<g.round,do:g=>{g.sp.fer=g.round;return'Una freccia ferisce Alessandro: in questo round non combatte.'}},
 aesemi:{t:'Riso, cotone e avorio',d:'Ricevi subito 2 monete, 1 ferro e 3 provviste.',...dono([2,1,3])}});
return C};
