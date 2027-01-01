// Sei carte per nazione. K: attrezzi di carte2.js.
export default K=>{const {C,P,R,E,mine,DA,qui,att,dif,mar,con,pochi,rin,dono,cifra,affonda,taglio,spedisci,mira,pari,arriva,land,dai}=K;
const CAMPAGNE=['rvtam','rvsam','rvkaz','rvvor','rvkie','rvode','rvufa','rvorb','rvsta','rvleo','rvtom','rvcel'];
P('LMO',{
 rvtreno:{t:'Il treno del commissario',d:'Fino a 3 fanterie passano subito da Mosca a un altro tuo territorio.',...spedisci('rvmos',(g,n,i)=>mine(g,n,i))},
 rvleva:{t:'Tutti al fronte',d:'3 fanterie arrivano subito a Mosca, a Nižnij Novgorod o a Jaroslavl’.',...rin(['rvmos','rvniz','rvyar'],'inf',3)},
 rvsella:{t:'Operai a cavallo',d:'2 squadroni a cavallo arrivano subito a Orël-Kursk, a Voronež o a Tambov.',...rin(['rvorl','rvvor','rvtam'],'mec',2)},
 rvofficina:{t:'Officine senza riscaldamento',d:'Apri per sempre una fabbrica in un tuo territorio che non ce l’ha.',...K.fabbrica},
 rvterra:{t:'Il decreto sulla terra',d:'1 fanteria nasce in ogni tua campagna inquieta, fino a 4 territori. Prima quelle senza truppe.',ia:'dono',se:(g,n)=>CAMPAGNE.some(i=>mine(g,n,i)&&!E.embattled(g,i)),do:(g,n)=>{const l=CAMPAGNE.filter(i=>mine(g,n,i)&&!E.embattled(g,i)).sort((a,b)=>E.cnt(E.units(g,a,n))-E.cnt(E.units(g,b,n))).slice(0,4);for(const i of l)E.add(g,i,n,'inf',1);return`Nuove fanterie: ${l.map(i=>R[i].n).join(', ')}.`}},
 rvcorazza:{t:'Corazze sui binari',d:'+3 dadi quando attacchi con almeno 1 treno blindato.',...att(3,con(1,'htk'))}});
P('LPI',{
 rvmarinai:{t:'I marinai di Kronštadt',d:'2 battaglioni di marinai arrivano subito a Pietrogrado o a Novgorod-Tver’.',...rin(['rvpie','rvnov'],'mar',2)},
 rvneva:{t:'Barricate sulla Neva',d:'+4 dadi quando difendi Pietrogrado, Novgorod-Tver’ o Vologda.',...dif(4,qui(['rvpie','rvnov','rvvol']))},
 rvcorsa:{t:'Sempre più a ovest',d:'Dopo la tua prima conquista del round, le tačanke e i treni blindati superstiti occupano anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 rvvolanti:{t:'Volantini in trincea',d:'Un nemico a tua scelta riceve 2 punti di stress.',...K.fiacca(2)},
 rvgolfo:{t:'Mine sotto il ghiaccio',d:'Scegli un mare tra Golfo di Finlandia e Mar Baltico: affonda 1 nave nemica.',...affonda(['rvsfi','rvsba'])},
 rvputilov:{t:'I torni della Putilov',d:'Ricevi subito 4 ferro e 1 provvista.',...dono([0,4,1])}});
P('LDE',{
 rvsbuffo:{t:'Dietro le linee rosse',d:'Scegli un territorio nemico confinante con uno amico: '+DA.ferma,...K.sab(()=>1)},
 rvghiaccio:{t:'La marcia sul ghiaccio',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)},
 rvcasse:{t:'Casse dal Mar Nero',d:'Ricevi subito 1 petrolio, 3 ferro e 3 provviste. Dal round 6 gli Alleati sono stanchi: ricevi solo 1 ferro e 1 provvista.',ia:'dono',do:(g,n)=>dai(g,n,g.round<6?[1,3,3]:[0,1,1])},
 rvsciabole:{t:'Sciabole al sole',d:'+4 dadi quando attacchi con almeno 3 cavallerie.',...att(4,con(3,'mec'))},
 rvsquadra:{t:'La squadra di Sebastopoli',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 rvistmo:{t:'Il muro sull’istmo',d:'1 fortino sorge subito in Crimea, a Rostov o a Ekaterinodar.',...rin(['rvcri','rvros','rvkub'],'bun',1)}});
P('LKO',{
 rvlegione:{t:'La Legione cecoslovacca',d:'4 fanterie arrivano subito a Čeljabinsk, a Omsk o in Siberia centrale.',...rin(['rvcel','rvoms','rvtom'],'inf',4)},
 rvoro:{t:'Ventotto vagoni d’oro',d:'Ricevi subito 3 petrolio, 2 ferro e 1 provvista.',...dono([3,2,1])},
 rvkama:{t:'Neve alta sulla Kama',d:'+4 dadi nelle battaglie a Perm’, a Vjatka, a Ufa o a Kazan’.',...pari(4,qui(['rvper','rvvja','rvufa','rvkaz']))},
 rvponti:{t:'Ponti saltati negli Urali',d:'I territori dell’Armata di Siberia che il nemico conquista in questo round non gli rendono nulla per 2 round.',fx:'bruciata',ia:'bruciata'},
 rvmissione:{t:'Missioni alleate',d:'Scegli un alleato: riceve subito 1 petrolio, 3 ferro e 1 provvista.',...K.aiuti([1,3,1])},
 rvcroci:{t:'Croci di San Giorgio',d:DA.med,...K.medaglie}});
P('LPO',{
 rvradio:{t:'Radio sotto ascolto',d:DA.cifra,...cifra},
 rvvistola:{t:'Agosto sulla Vistola',d:'+5 dadi quando difendi Varsavia.',...dif(5,qui(['rvvar']))},
 rvazzurra:{t:'L’Armata azzurra',d:'2 artiglierie arrivano subito a Varsavia o a Cracovia-Lublino.',...rin(['rvvar','rvcra'],'art',2)},
 rvfianco:{t:'Un varco nel fronte',d:'Scegli un territorio nemico confinante con il tuo: '+DA.mira,...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))},
 rvpatria:{t:'Dopo centoventitré anni',d:'Perdi fino a 4 punti di stress.',...K.calma(4)},
 rvvagoni:{t:'Vagoni presi al nemico',d:'Un nemico a tua scelta perde fino a 2 petrolio e 2 provviste.',...taglio([2,0,2])}});
return C};
