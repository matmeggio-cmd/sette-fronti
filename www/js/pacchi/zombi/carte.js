// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo sono già quelle di questa guerra: gruppi, staffette, benzina, strade.
export default K=>{const {C,P,R,E,qui,att,dif,con,pochi,ally,rin,medaglie,mira,vicino,cifra,esposti,taglio,calma,fabbrica,trappola,aiuti,nemico,mine,amico,num,dono,rg}=K,LAB=['zbosp','zbser','zbacq'];
P('VFO',{
 zbcoda:{t:'In fila, senza spingere',d:'3 gruppi arrivano subito in un tuo territorio.',...rin(null,'inf',3)},
 zbtram:{t:'L’ultimo tram della notte',d:'2 staffette arrivano subito a Lumera Centro, alla Stazione Grande o nella Periferia.',...rin(['zbcen','zbsta','zbper'],'mec',2)},
 zbclac:{t:'Concerto di clacson',d:'Scegli un territorio nemico confinante con il tuo: nel prossimo round rimbomba, e attira gli infetti anche da lontano.',ia:'parti',mete:(g,n)=>Object.keys(g.reg).filter(i=>!R[i].sea&&nemico(g,n,i)&&R[i].adj.some(j=>mine(g,n,j))),do:(g,n,i)=>{(g.sp.eco=g.sp.eco||{})[i]=g.round+1;return`I clacson suonano tutti insieme ${rg(i,'in')}.`}},
 zbbigl:{t:'Biglietto, prego',d:'Un nemico a tua scelta perde fino a 2 benzina e 1 provvista.',...taglio([2,0,1])},
 zbpunt:{t:'Ora di punta',d:'+3 dadi quando attacchi con almeno 4 gruppi.',...att(3,con(4,'inf'))},
 zbsald:{t:'Saldi di fine mondo',d:'Apri per sempre una fabbrica in un tuo territorio che non ce l’ha.',...fabbrica}});
P('VBR',{
 zbulul:{t:'Un ululato solo',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)},
 zbsent:{t:'Il sentiero si richiude',d:'+4 dadi quando difendi Selvabruna, la Segheria o la Torbiera.',...dif(4,qui(['zbsel','zbseg','zbtor']))},
 zbguar:{t:'Il guardaparco è cresciuto',d:'1 bruto arriva subito a Selvabruna, nella Segheria o nel Campeggio dei Pini.',...rin(['zbsel','zbseg','zbcam'],'htk',1)},
 zblucc:{t:'Lucciole sbagliate',d:'Scegli un territorio nemico entro 2 regioni da una tua squadra volante: chi lo difende lancia 2 dadi in meno, per questo round.',...mira(vicino(2,'ftr'))},
 zbpign:{t:'Pioggia di pigne',d:'+3 dadi quando difendi un territorio con almeno 1 tiratore.',...dif(3,con(1,'art'))},
 zbleta:{t:'Mezz’ora di letargo',d:'Perdi subito fino a 4 punti di stress.',...calma(4)}});
P('VSO',{
 zbsire:{t:'Sirene spiegate',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 zbcord:{t:'Oltre il nastro non si passa',d:'+3 dadi quando difendi un territorio con almeno 1 barricata.',...dif(3,con(1,'bun'))},
 zbprov:{t:'La provetta di scorta',d:'Scegli un laboratorio in mano alla Rete dei Vivi, dove non si combatte: mette da parte subito 1 provetta.',ia:'dono',mete:(g,n)=>LAB.filter(i=>amico(g,n,i)&&!E.embattled(g,i)&&(g.sp.prov?.[i]||0)<2),do:(g,n,i)=>{const p=g.sp.prov=g.sp.prov||{};p[i]=(p[i]||0)+1;return`Una provetta in più ${rg(i,'in')}.`}},
 zbpale:{t:'Pale sopra i tetti',d:'+3 dadi quando attacchi con almeno 1 squadra di elisoccorso o 1 elicottero pesante.',...att(3,con(1,'par','tac'))},
 zbcolo:{t:'La colonna degli aiuti',d:'Un alleato a tua scelta riceve 1 benzina, 2 ferro e 1 provvista.',...aiuti([1,2,1])},
 zbidra:{t:'Idranti a tutta forza',d:'Un territorio nemico confinante con il tuo perde 1 gruppo. Deve averne almeno 2.',...trappola}});
P('VCO',{
 zbsugo:{t:'Il sugo della domenica',d:'Ricevi subito 2 medaglie.',...medaglie},
 zbcons:{t:'Conserve in cantina',d:'Ricevi subito 1 benzina e 4 provviste.',...dono([1,0,4])},
 zbpant:{t:'Tutti in pantofole',d:'In questo round gli infetti non hanno dadi in più dove il rumore rimbomba, e il rumore che fai non li attira.',ia:'caminetto',do:g=>{g.sp.zitti=g.round;return'L’isola cammina in pantofole: per questo round il rumore non conta.'}},
 zbtrat:{t:'Trattori in prima fila',d:'+3 dadi quando attacchi con almeno 1 colosso.',...att(3,con(1,'arm'))},
 zbcane:{t:'Il cane di guardia',d:'1 gruppo nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti},
 zbpass:{t:'Il passaparola',d:'+3 dadi quando difendi un territorio insieme a un alleato.',...dif(3,ally)}});
return C};
