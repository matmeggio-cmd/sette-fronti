// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo: denaro, ferrovie, cannoni.
export default K=>{const {C,P,R,E,mine,amico,occupati,binari,DA,qui,att,dif,mar,con,pochi,sbarco,rin,dono,cifra,affonda,taglio,spedisci,mira,pari,arriva,land,dai}=K;
const PORTI={cwnor:'cwsch',cwwil:'cwsha',cwcha:'cwsca',cwsav:'cwsca'},nemiche=(g,m)=>['TPO','TOV'].some(n=>E.cnt(E.units(g,m,n),'N')>0);
P('TPO',{
 cwtreni:{t:'Tutti i vagoni disponibili',d:'Fino a 3 fanterie passano subito da Washington a un altro tuo territorio.',...spedisci('cwwas',(g,n,i)=>mine(g,n,i))},
 cwproclama:{t:'Il proclama di emancipazione',d:'Gli schiavi del Sud ribelle sono liberi: ogni nazione confederata riceve 1 punto di stress, e tu ne perdi fino a 3. Si gioca dal round 3.',se:g=>g.round>2,ia:'caminetto',do:(g,n)=>{for(const m of['TVI','TTE'])if(g.nat[m].alive)g.nat[m].stress+=1;const N=g.nat[n],k=Math.min(3,N.stress);N.stress-=k;return'Emancipazione: +1 stress a ogni nazione confederata.'}},
 cwtorretta:{t:'Una torretta che gira',d:'+4 dadi nelle battaglie navali in cui hai almeno 1 monitore.',...mar(4,con(1,'cr'))},
 cwcresta:{t:'Tre giorni sulla cresta',d:'+4 dadi quando difendi la Pennsylvania centrale, Washington o Filadelfia.',...dif(4,qui(['cwget','cwwas','cwphi']))},
 cwnovanta:{t:'Arruolati per tre anni',d:'4 fanterie arrivano subito a New York, a Filadelfia o nella Nuova Inghilterra.',...rin(['cwnyo','cwphi','cwnen'],'inf',4)},
 cwpallone:{t:'Un pallone sopra le linee',d:'+3 dadi quando attacchi con almeno 2 cannoni.',...att(3,con(2,'art'))}});
P('TOV',{
 cwfiumi:{t:'Sbarco sotto le batterie',d:'+4 dadi quando attacchi con uno sbarco dal mare o dal fiume.',...att(4,sbarco)},
 cwliberi:{t:'Liberi e in uniforme',d:'3 fanterie di soldati neri si arruolano in un territorio della Confederazione che controlli.',ia:'presidio',mete:(g,n)=>land().filter(i=>mine(g,n,i)&&['TVI','TTE'].includes(R[i].w)),do:(g,n,i)=>arriva(g,i,n,'inf',3)},
 cwrotaie:{t:'Rotaie attorno agli alberi',d:'Un nemico a tua scelta perde fino a 2 ferro e 2 provviste.',...taglio([0,2,2])},
 cwassedio:{t:'Quarantasette giorni di assedio',d:'Scegli un territorio nemico confinante con il tuo: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
 cwmarcia:{t:'Marcia verso il mare',d:'Dopo la tua prima conquista del round, le batterie a cavallo e le Gatling superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 cwgranai:{t:'Granai dell’Illinois',d:'Ricevi subito 1 denaro, 1 ferro e 4 provviste.',...dono([1,1,4])}});
P('TVI',{
 cwmuro:{t:'Il muretto in fondo al prato',d:'+3 dadi quando difendi con almeno 3 fanterie.',...dif(3,con(3,'inf'))},
 cwfianco:{t:'Un sentiero nel bosco',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)},
 cwbinario:{t:'Rinforzi in treno',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 cwpiastre:{t:'Piastre di ferro a Norfolk',d:'1 monitore scende in mare nella Baia di Chesapeake, se controlli Norfolk.',ia:'dono',se:(g,n)=>mine(g,n,'cwnor'),do:(g,n)=>arriva(g,'cwsch',n,'cr',1)},
 cwbattello:{t:'Otto uomini sott’acqua',d:'Scegli un mare tra Chesapeake, Hatteras e Charleston: affonda 1 nave nemica.',...affonda(['cwsch','cwsha','cwsca'])},
 cwcotone:{t:'Cotone in cambio di fucili',d:'Ricevi subito 1 denaro e 2 ferro, e altri 2 ferro se hai almeno un porto aperto.',ia:'dono',do:(g,n)=>dai(g,n,[1,Object.keys(PORTI).some(i=>mine(g,n,i)&&!E.embattled(g,i)&&!nemiche(g,PORTI[i]))?4:2,0])}});
P('TTE',{
 cwpontebru:{t:'Il ponte che non c’è più',d:'Scegli un territorio nemico confinante con uno amico: '+DA.ferma,...K.sab(()=>1)},
 cwchicka:{t:'La nebbia sul torrente',d:'+4 dadi nelle battaglie nel Tennessee orientale o ad Atlanta.',...pari(4,qui(['cwcht','cwatl']))},
 cwscogliera:{t:'Cannoni sulla scogliera',d:'1 ridotta sorge subito a Vicksburg, a Memphis o a New Orleans.',...rin(['cwvic','cwmem','cwnol'],'bun',1)},
 cwindietro:{t:'Un passo indietro alla volta',d:'I territori dell’Armata del Tennessee che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'},
 cwtexani:{t:'Cavalieri dal Texas',d:'2 squadroni a cavallo arrivano subito in Arkansas, in Texas orientale o in Louisiana occidentale.',...rin(['cwark','cwgal','cwshr'],'mec',2)},
 cwmine:{t:'Barili di polvere nella baia',d:'+4 dadi nelle battaglie navali.',...mar(4)}});
return C};
