// Sei carte per nazione. K: attrezzi di carte2.js. Le parole a schermo sono già quelle dell’era: denaro, fucina, strade.
export default K=>{const {P,C,R,E,U,qui,att,dif,mar,con,pochi,sbarco,rin,medaglie,mira,mine,taglio,calma,pari,spedisci,amico,arriva,cifra,fabbrica,esposti,dono,na,dai}=K;
const mare=(l,t,k)=>({ia:'dono',mete:(g,n)=>l.filter(i=>!E.foes(g,i,n,'N')),do:(g,n,i)=>arriva(g,i,n,t,k)}),navi=l=>l.filter(u=>U[u.t].k==='N').length;
const TRIB=['gcles','gcchi','gcsam','gcnas','gcrod','gclem'],DIOLKOS=['gcgco','gcsrn'],guerra=(g,i,n)=>Object.entries(E.units(g,i,n)).filter(([t,k])=>U[t].k==='N'&&k>0);
P('YAT',{
 gcmura:{t:'Tutti dentro le mura',d:'+4 dadi quando difendi Atene o l’Attica.',...dif(4,qui(['gcate','gcatt']))},
 gctributo:{t:'Il tributo delle isole',d:'Ricevi subito 1 moneta per ogni isola tra Lesbo, Chio, Samo, Nasso, Rodi e Lemno in mano al tuo schieramento.',ia:'dono',se:(g,n)=>TRIB.some(i=>amico(g,n,i)),do:(g,n)=>dai(g,n,[TRIB.filter(i=>amico(g,n,i)).length,0,0])},
 gcpilo:{t:'Un forte a Pilo',d:'Gli iloti scappano dai padroni: Sparta perde 1 fanteria in Messenia, se c’è, e riceve 2 punti di stress.',ia:'dono',se:g=>g.nat.YSP.alive,do:g=>{const c=E.units(g,'gcmes','YSP').inf>0;if(c){E.add(g,'gcmes','YSP','inf',-1);E.casual(g,'YSP','inf')}g.nat.YSP.stress+=2;return`Gli iloti fuggono a Pilo: per Sparta ${c?'1 fanteria in meno e ':''}2 punti di stress.`}},
 gcformione:{t:'I remi di Formione',d:'+4 dadi nelle battaglie navali in cui non hai più navi del nemico.',...mar(4,x=>navi(x.L)<=navi(x.en))},
 gccoloni:{t:'Coloni sulle isole',d:'2 fanterie arrivano subito in Eubea, a Naupatto o a Corcira.',...rin(['gceub','gcnau','gccrc'],'inf',2)},
 gcargo:{t:'Alleanza con Argo',d:'Argo, se è ancora neutrale, entra in guerra con il suo esercito accanto ad Atene. Si gioca dal round 3.',ia:'dono',se:g=>g.round>2&&g.reg.gcarg.own==='NEU'&&!g.reg.gcarg.nside,do:(g,n)=>{const r=g.reg.gcarg,u=r.u.NEU||{};delete r.u.NEU;r.own=n;for(const t in u)E.add(g,'gcarg',n,t,u[t]);return'Argo entra in guerra accanto ad Atene.'}}});
P('YDE',{
 gcfionde:{t:'Frombolieri di Rodi',d:'+3 dadi nelle battaglie di terra in cui hai almeno 1 reparto di peltasti.',...pari(3,con(1,'mar'))},
 gcgrano:{t:'Le navi del grano',d:'Ricevi subito 1 moneta e 4 provviste.',...dono([1,0,4])},
 gcdelo:{t:'La festa di Delo',d:'Perdi subito fino a 4 punti di stress.',...calma(4)},
 gcsquadra:{t:'Le navi di Chio',d:'2 triremi arrivano subito nel Mare Egeo, nel Mare di Tracia o nel Mare Icario, se non ci sono navi nemiche.',...mare(['gcege','gctra','gcica'],'dd',2)},
 gcfuochi:{t:'Fuochi sulle torri',d:'Scegli un tuo territorio: se viene attaccato, prima della battaglia accorrono fino a 3 tue unità di terra dai territori vicini.',...cifra},
 gcalba:{t:'Alba sulla spiaggia',d:'+3 dadi quando attacchi un territorio con uno sbarco.',...att(3,sbarco)}});
P('YSP',{
 gcflauti:{t:'Al passo dei flauti',d:'+3 dadi quando attacchi con almeno 1 reparto di opliti scelti.',...att(3,con(1,'htk'))},
 gciloti:{t:'Settecento iloti armati',d:'3 fanterie arrivano subito a Sparta, in Messenia o in Arcadia.',...rin(['gcspa','gcmes','gcarc'],'inf',3)},
 gcbrasida:{t:'La marcia di Brasida',d:'Fino a 3 fanterie passano subito da Sparta a Potidea, ad Ambracia, in Focide o a Megara, se sono in mano al tuo schieramento.',...spedisci('gcspa',(g,n,i)=>['gcpot','gcamb','gcfoc','gcmeg'].includes(i)&&amico(g,n,i))},
 gcpeste:{t:'La peste ad Atene',d:'La città è piena di profughi: Atene perde fino a 2 fanterie nella capitale e riceve 2 punti di stress.',ia:'dono',se:g=>g.nat.YAT.alive,do:g=>{const k=Math.min(2,E.units(g,'gcate','YAT').inf||0);if(k){E.add(g,'gcate','YAT','inf',-k);for(let j=0;j<k;j++)E.casual(g,'YAT','inf')}g.nat.YAT.stress+=2;return`La peste entra ad Atene: ${k===1?'1 fanteria in meno e ':k?k+' fanterie in meno e ':''}2 punti di stress.`}},
 gcdecelea:{t:'Un forte a Decelea',d:'Un nemico a tua scelta perde fino a 3 monete e 1 ferro.',...taglio([3,1,0])},
 gcscitala:{t:'Il messaggio sul bastone',d:'Scegli un territorio nemico confinante con il tuo: chi lo difende lancia 2 dadi in meno, per questo round.',...mira((g,n,i)=>R[i].adj.some(j=>mine(g,n,j)))}});
P('YCO',{
 gccantieri:{t:'Nuovi cantieri',d:'Apri per sempre una fucina in un tuo territorio che non ce l’ha.',...fabbrica},
 gcdiolkos:{t:'Navi sopra l’Istmo',d:'Fino a 3 tue navi da guerra passano subito a terra dal Golfo di Corinto al Golfo Saronico, o al contrario. Serve Corinto.',ia:'dono',se:(g,n)=>mine(g,n,'gccor')&&DIOLKOS.some(i=>guerra(g,i,n).length&&!E.foes(g,i,n,'N')),mete:(g,n)=>DIOLKOS.filter((i,k)=>{const da=DIOLKOS[1-k];return guerra(g,da,n).length&&!E.foes(g,da,n,'N')}),do:(g,n,i)=>{const da=DIOLKOS[1-DIOLKOS.indexOf(i)];let k=0;while(k<3){const q=guerra(g,da,n).sort((a,b)=>U[b[0]].v-U[a[0]].v)[0];if(!q)break;E.add(g,da,n,q[0],-1);E.add(g,i,n,q[0],1);k++}return`Corinto trascina ${k===1?'1 nave':k+' navi'} sopra l’Istmo.`}},
 gccavalieri:{t:'I cavalieri di Siracusa',d:'2 squadroni di cavalleria leggera arrivano subito a Siracusa, a Corinto o ad Ambracia.',...rin(['gcsir','gccor','gcamb'],'mec',2)},
 gcprue:{t:'Prue rinforzate',d:'+4 dadi nelle battaglie navali in cui hai almeno 1 trireme pesante.',...mar(4,con(1,'cr'))},
 gctrofeo:{t:'Un trofeo sull’Istmo',d:'Ricevi subito 2 medaglie.',...medaglie},
 gctemplari:{t:'L’oro dei santuari',d:'Ricevi subito 2 monete, più 1 per Delfi e 1 per Olimpia, se la Focide e l’Elide sono in mano al tuo schieramento.',ia:'dono',do:(g,n)=>dai(g,n,[2+['gcfoc','gceli'].filter(i=>amico(g,n,i)).length,0,0])}});
P('YTE',{
 gcrighe:{t:'Venticinque file di scudi',d:'+4 dadi quando attacchi con almeno 5 fanterie.',...att(4,con(5,'inf'))},
 gcfuoco:{t:'Il tubo che soffia fuoco',d:'+4 dadi quando attacchi un territorio difeso da mura.',...att(4,x=>x.en.some(y=>y.t==='bun'))},
 gcplatea:{t:'Notte di pioggia a Platea',d:'+3 dadi quando attacchi un territorio con non più di 4 tue unità di terra.',...att(3,pochi)},
 gccavalli:{t:'I cavalli della Beozia',d:'Dopo la tua prima conquista del round, la cavalleria pesante superstite occupa anche un territorio vicino rimasto senza difensori.',fx:'sfonda',ia:'sfonda'},
 gccollina:{t:'Dietro la collina',d:'+3 dadi quando difendi con almeno 2 squadroni di cavalleria.',...dif(3,con(2,'mec','arm'))},
 gclega:{t:'Undici capi per la Beozia',d:'1 fanteria nasce subito in ognuno dei tuoi 2 territori più esposti.',do:esposti}});
return C};
