// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo: denaro, ferrovie, cannoni.
export default K=>{const {C,P,R,E,S,mine,nemico,rg,DA,qui,att,dif,mar,con,pochi,ally,rin,cifra,aiuti,spedisci,mira,pari,land,trappola,fiacca,calma,esposti}=K;
const FORTI=['fppar','fpmet','fpbel'],stretta=(g,i)=>R[i].adj.filter(j=>!R[j].sea&&g.reg[j].own!=='NEU'&&S(g.reg[j].own)!==S(g.reg[i].own)).length,assediata=(g,i)=>FORTI.includes(i)&&stretta(g,i)>2;
P('DPR',{
 fpkrupp:{t:'Granate dalla collina',d:'+3 dadi quando attacchi con almeno 2 cannoni.',...att(3,con(2,'art'))},
 fporario:{t:'Un treno ogni dieci minuti',d:'Fino a 3 fanterie passano subito da Berlino a un altro tuo territorio.',...spedisci('fpber',(g,n,i)=>mine(g,n,i))},
 fpulani:{t:'Quattro ulani all’orizzonte',d:'Scegli un territorio nemico confinante con il tuo: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
 fpdivisi:{t:'Divisi in marcia, uniti in battaglia',d:'+4 dadi quando attacchi un territorio insieme a un alleato.',...att(4,ally)},
 fpdispaccio:{t:'Un telegramma da Ems',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)},
 fpfame:{t:'Topi in vetrina',d:'Scegli una fortezza nemica assediata: altre 2 unità si arrendono subito.',ia:'trappola',mete:(g,n)=>FORTI.filter(i=>nemico(g,n,i)&&assediata(g,i)&&E.foes(g,i,n,'L')>0),do:(g,n,i)=>{let k=0;while(k<2){const q=g.order.filter(m=>S(m)!==S(n)).flatMap(m=>Object.entries(E.units(g,i,m)).filter(([t,c])=>c>0&&t!=='bun').map(([t,c])=>[c,m,t])).sort((a,b)=>b[0]-a[0])[0];if(!q)break;E.add(g,i,q[1],q[2],-1);E.casual(g,q[1],q[2]);k++}return k?`Assedio ${rg(i,'di')}: ${k===1?'1 unità si arrende':k+' unità si arrendono'} per fame.`:''}}});
P('DBA',{
 fpcase:{t:'Casa per casa a Bazeilles',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)},
 fpbirra:{t:'Una botte per reggimento',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 fppontoni:{t:'Barche in fila sul Reno',d:'+4 dadi quando attacchi Strasburgo, Belfort o Nancy.',...att(4,qui(['fpstr','fpbel','fpnan']))},
 fpcorona:{t:'Una corona allo specchio',d:'Ricevi subito 1 medaglia, e altre 2 se Parigi è assediata o tedesca.',ia:'caminetto',do:(g,n)=>{const k=S(g.reg.fppar.own)===S(n)||assediata(g,'fppar')?3:1;g.nat[n].medals+=k;return`Gli Stati del Sud ricevono ${k===1?'1 medaglia':k+' medaglie'}.`}},
 fplandwehr:{t:'Padri di famiglia in uniforme',d:'3 fanterie arrivano subito a Monaco, in Franconia o nel Württemberg.',...rin(['fpmon','fpnor','fpwur'],'inf',3)},
 fpcavalleggeri:{t:'Cavalleggeri senza sosta',d:'Dopo la tua prima conquista del round, i corazzieri e la Guardia superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'}});
P('DRE',{
 fpmitra:{t:'La macchina di Meudon',d:'Le mitragliatrici sparano a ventaglio: +4 dadi quando difendi con almeno 1 cannone.',...dif(4,con(1,'art'))},
 fpcarica:{t:'Corazzieri tra i luppoli',d:'+4 dadi quando attacchi con almeno 2 corazzieri.',...att(4,con(2,'arm'))},
 fpsortita:{t:'Porte aperte all’alba',d:'+4 dadi quando attacchi un territorio vicino a Parigi, Metz o Belfort, se quella fortezza è assediata.',...att(4,x=>FORTI.some(f=>R[f].adj.includes(x.i)&&S(x.g.reg[f].own)===S(x.n)&&assediata(x.g,f)))},
 fppallone:{t:'Posta in mongolfiera',d:'Un alleato a tua scelta riceve 1 moneta, 1 ferro e 2 provviste.',...aiuti([1,1,2])},
 fpriserva:{t:'La riserva muove da Châlons',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 fpcartucce:{t:'L’ultima cartuccia',d:'+3 dadi quando difendi con non più di 4 tue unità di terra.',...dif(3,pochi)}});
P('DLO',{
 fpfranchi:{t:'Spari dal bosco',d:'I franchi tiratori colpiscono: un territorio nemico confinante con il tuo perde 1 fanteria. Deve averne almeno 2.',...trappola},
 fpcoulmiers:{t:'La mattina di Coulmiers',d:'+4 dadi nelle battaglie a Orléans, a Chartres o a Le Mans.',...pari(4,qui(['fporl','fpcht','fplem']))},
 fpministro:{t:'Il ministro vola su Parigi',d:'4 fanterie arrivano subito a Tours, a Bourges o ad Amiens.',...rin(['fptou','fpbou','fpami'],'inf',4)},
 fpcamicie:{t:'Camicie rosse a Digione',d:'+4 dadi quando difendi Digione, Besançon o Langres.',...dif(4,qui(['fpdig','fpbes','fplan']))},
 fpneve:{t:'Un popolo nella neve',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',se:(g,n)=>land().some(i=>mine(g,n,i)),do:esposti,ia:'dono'},
 fpflotta:{t:'Carbone per la flotta',d:'+4 dadi nelle battaglie navali.',...mar(4)}});
return C};
