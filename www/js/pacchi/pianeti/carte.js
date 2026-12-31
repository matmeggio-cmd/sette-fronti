// Sei carte per popolo. K: attrezzi di carte2.js. Le parole a schermo sono già quelle di questa guerra: plasma, monorotaia, spazio.
export default K=>{const {C,P,num,qui,att,dif,mar,con,pochi,ally,rin,dono,medaglie,mira,vicino,pari,cifra,esposti,taglio,fiacca,calma,colpisci,fabbrica,E,Up,na,nv}=K;
P('RCO',{
 pivicini:{t:'Tutti in piazza',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 piraccolto:{t:'Doppio raccolto',d:'Ricevi subito 1 ferro e 4 provviste.',...dono([0,1,4])},
 piradici:{t:'Radici profonde',d:'+4 dadi quando difendi le Radici Alte, i Campi di Lino o Muschiara.',...dif(4,qui(['pirad','pilin','pimus']))},
 picantina:{t:'L’officina in cantina',d:'Apri per sempre una fabbrica in un tuo territorio che non ce l’ha.',...fabbrica},
 piponte:{t:'Un ponte di funi',d:'+3 dadi quando difendi un territorio insieme a un alleato.',...dif(3,ally)},
 pispecchi:{t:'Specchi contro il Faro',d:'Per questo round il raggio del Faro si spegne: nessuno perde dadi sbarcando dalle zone illuminate.',ia:'caminetto',do:g=>{g.sp.buio=g.round;return'Il raggio del Faro è spento per questo round.'}}});
P('RNO',{
 pivele:{t:'Vele spiegate',d:'+4 dadi nelle battaglie spaziali.',...mar(4)},
 pisalto:{t:'Salto a occhi chiusi',d:'+3 dadi quando attacchi con almeno 1 capsula da sbarco.',...att(3,con(1,'par'))},
 piscia:{t:'Scie nel buio',d:'+3 dadi nelle battaglie di terra in cui hai almeno 1 caccia stellare.',...pari(3,con(1,'ftr'))},
 piaffari:{t:'Affari al Mercato',d:'Ricevi subito 3 plasma, 1 ferro e 1 provvista.',...dono([3,1,1])},
 pibrindisi:{t:'Brindisi a gravità zero',d:'Ricevi subito 2 medaglie.',...medaglie},
 picapitani:{t:'Vecchi capitani',d:'1 incrociatore stellare arriva subito nel Vuoto delle Vele o nella Corrente Quieta, se non ci sono navi nemiche.',ia:'dono',mete:(g,n)=>['pivuo','piqui'].filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>K.arriva(g,i,n,'cr',1)}});
P('RCN',{
 pitrivelle:{t:'Trivelle da assalto',d:'+3 dadi quando attacchi con almeno 1 mech.',...att(3,con(1,'htk'))},
 piclausola:{t:'Clausola in piccolo',d:'Un nemico a tua scelta perde fino a 2 plasma e 1 ferro.',...taglio([2,1,0])},
 picottimo:{t:'Avanzata a cottimo',d:'Dopo la tua prima conquista del round, i carri antigravità superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 pistraord:{t:'Straordinari non pagati',d:'Ricevi subito 5 ferro e 1 punto di stress.',ia:'caminetto',do:(g,n)=>{g.nat[n].iron+=5;g.nat[n].stress+=1;return`${Up(na(n))} ${nv(n,'riceve','ricevono')} 5 ferro e 1 punto di stress.`}},
 pisaldi:{t:'Droni in saldo',d:'2 droni da terra arrivano subito a Cassaforte, nella Piana di Vetro o a Fonderia Nove.',...rin(['picas','pivet','pifon'],'mec',2)},
 piguasto:{t:'Uno strano guasto',d:'Colpisci una fabbrica nemica entro 2 regioni da un tuo caccia o bombardiere: 1 danno, e il nemico perde 1 di ogni risorsa.',...colpisci}});
P('RMU',{
 picoro:{t:'Mille voci insieme',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))},
 pivetro:{t:'La nota che spezza il vetro',d:'Scegli un territorio nemico entro 2 regioni da un tuo caccia o cacciabombardiere: chi lo difende lancia 2 dadi in meno, per questo round.',...mira(vicino(2,'ftr','tac'))},
 pilastra:{t:'Sotto la lastra',d:'+3 dadi quando difendi con almeno 3 fanterie.',...dif(3,con(3,'inf'))},
 pibrivido:{t:'Un brivido nella radio',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
 pirisveglio:{t:'Chi dormiva si sveglia',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 pisilenzio:{t:'Silenzio',d:'Perdi subito fino a 4 punti di stress.',...calma(4)}});
return C};
