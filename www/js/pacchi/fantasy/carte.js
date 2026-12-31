// Sei carte per popolo. K: attrezzi di carte2.js. Le parole a schermo sono già quelle dell’era: mana, fucina, strade.
export default K=>{const {C,P,E,num,qui,att,dif,mar,con,pochi,ally,rin,dono,medaglie,mira,vicino,pari,cifra,mine,esposti,taglio,fiacca,calma,colpisci,fabbrica,Up,na,nv}=K;
P('FEL',{
 fyfrecce:{t:'Pioggia di frecce',d:'+3 dadi quando difendi un territorio con almeno 1 balista.',...dif(3,con(1,'art'))},
 fyradici:{t:'Le radici camminano',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 fycanto:{t:'Canto della luna piena',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 fycorni:{t:'Corni nel bosco',d:'2 cavalcature veloci arrivano subito a Fogliachiara, nella Radura dei Cervi o a Boscolume.',...rin(['fyfog','fycer','fybos'],'mec',2)},
 fygermogli:{t:'Il bosco ricresce',d:'Tutte le foreste bruciate tornano verdi e ricevi 1 mana e 2 provviste.',ia:'caminetto',do:(g,n)=>{const k=Object.keys(g.sp.arse||{}).length;g.sp.arse={};g.nat[n].oil+=1;g.nat[n].mat+=2;return k?'Le foreste bruciate tornano verdi.':'Il bosco dona 1 mana e 2 provviste.'}},
 fyocchi:{t:'Occhi tra i rami',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)}});
P('FNA',{
 fyasce:{t:'Asce in cerchio',d:'+3 dadi quando difendi con almeno 3 fanterie.',...dif(3,con(3,'inf'))},
 fyforgia:{t:'La forgia non dorme',d:'2 bestie corazzate arrivano subito a Martelfondo o nella Porta di Rame.',...rin(['fymar','fyram'],'arm',2)},
 fyvena:{t:'Una vena d’argento',d:'Ricevi subito 1 mana e 4 ferro.',...dono([1,4,0])},
 fyportoni:{t:'Chiudete i portoni!',d:'+4 dadi quando difendi Martelfondo, la Porta di Rame o il Passo del Corno.',...dif(4,qui(['fymar','fyram','fycor']))},
 fytalpe:{t:'Talpe da guerra',d:'+4 dadi quando attacchi un territorio con una miniera.',...att(4,qui(['fyven','fycav','fymin','fypoz']))},
 fybirra:{t:'Birra scura per tutti',d:'Ricevi subito 2 medaglie.',...medaglie}});
P('FUO',{
 fyvele:{t:'Vele contro il sole',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 fylance:{t:'Lance all’alba',d:'+3 dadi quando attacchi con almeno 2 cavalcature veloci.',...att(3,con(2,'mec'))},
 fyfiera:{t:'La fiera d’autunno',d:'Ricevi subito 1 mana, 1 ferro e 3 provviste.',...dono([1,1,3])},
 fymura:{t:'Spalla a spalla',d:'+3 dadi quando difendi un territorio insieme a un alleato.',...dif(3,ally)},
 fystormo:{t:'Ali sopra il campo',d:'+3 dadi nelle battaglie di terra in cui hai almeno 1 grifone.',...pari(3,con(1,'ftr'))},
 fyfucina:{t:'Il fabbro del villaggio',d:'Apri per sempre una fucina in un tuo territorio che non ce l’ha.',...fabbrica}});
P('FOR',{
 fytamburi:{t:'Tamburi nella polvere',d:'+3 dadi quando attacchi con almeno 4 fanterie.',...att(3,con(4,'inf'))},
 fybranco:{t:'Il branco ha fame',d:'Dopo la tua prima conquista del round, le bestie corazzate superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 fygranai:{t:'Razzia ai granai',d:'Un nemico a tua scelta perde fino a 3 provviste.',...taglio([0,0,3])},
 fytroll:{t:'Chi ha svegliato i troll?',d:'1 gigante arriva subito a Karguz o a Urgrul.',...rin(['fykar','fyurg'],'htk',1)},
 fyorda:{t:'L’orda si raduna',d:'3 fanterie arrivano subito in un tuo territorio.',...rin(null,'inf',3)},
 fyossa:{t:'Le ossa hanno parlato',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)}});
P('FOM',{
 fymorti:{t:'I morti non dormono',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 fybruma:{t:'Una bruma che striscia',d:'Scegli un territorio nemico entro 2 regioni da una tua creatura volante: chi lo difende lancia 2 dadi in meno, per questo round.',...mira(vicino(2,'tac','bmb'))},
 fyvampa:{t:'Una vampa sui tetti',d:'Colpisci una fucina nemica entro 2 regioni da una tua creatura volante: 1 danno, e il nemico perde 1 di ogni risorsa.',...colpisci},
 fypatto:{t:'Un patto con il buio',d:'Ricevi subito 5 mana e 1 punto di stress.',ia:'caminetto',do:(g,n)=>{g.nat[n].oil+=5;g.nat[n].stress+=1;return`${Up(na(n))} ${nv(n,'riceve','ricevono')} 5 mana e 1 punto di stress.`}},
 fylapidi:{t:'Lapidi come muri',d:'+4 dadi quando difendi la Cripta dei Re, Nebbiascura o la Palude dei Sospiri.',...dif(4,qui(['fycri','fyneb','fypal']))},
 fyeclissi:{t:'Eclissi',d:'Per questo round scende la notte lunga: la Corona di Cenere attacca con 2 dadi in più. Non si somma alla notte dei round 3, 6 e 9.',ia:'caminetto',se:g=>![3,6,9].includes(g.round),do:g=>{g.sp.ecl=g.round;return'Eclissi: per questo round la Corona di Cenere attacca con 2 dadi in più.'}}});
return C};
