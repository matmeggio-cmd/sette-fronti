// Sei carte per nazione. K: attrezzi di carte2.js.
export default K=>{const {C,P,R,E,S,NAT,mine,miei,nemico,rg,DA,qui,att,dif,con,cielo,ally,rin,cifra,spedisci,taglio,fiacca,calma,colpisci,trappola,dono,arriva,num}=K;
const LINEA=['wfsum','wfmuo','wftai'],FORESTA=['wfsal','wftol','wfilo','wflie','wfkuh','wfsuo','wfsla'],rossi=(g,i)=>g.order.filter(m=>S(m)==='AX').reduce((k,m)=>k+E.cnt(E.units(g,i,m),'L'),0),fin=(g,i)=>g.reg[i].own!=='NEU'&&S(g.reg[i].own)==='AL';
P('AIS',{
 wfbottiglie:{t:'Bottiglie contro i carri',d:'+4 dadi quando difendi un territorio attaccato da almeno 1 carro.',...dif(4,x=>x.en.some(y=>y.t==='arm'||y.t==='htk'))},
 wfnotte:{t:'Pale e tronchi, di notte',d:'Un settore danneggiato della linea Mannerheim recupera subito 2 dadi.',ia:'presidio',mete:g=>LINEA.filter(i=>fin(g,i)&&(g.sp.lin?.[i]??4)<4),do:(g,n,i)=>{g.sp.lin[i]=Math.min(4,(g.sp.lin[i]||0)+2);return`La linea Mannerheim è riparata ${rg(i,'a')}: ora chi difende lancia ${g.sp.lin[i]} dadi in più.`}},
 wfradio:{t:'Ordini letti via radio',d:DA.cifra,...cifra},
 wfriservisti:{t:'Padri e figli al fronte',d:'3 fanterie arrivano subito a Viipuri, a Kotka o a Käkisalmi.',...rin(['wfvii','wfkot','wfkak'],'inf',3)},
 wfginevra:{t:'Espulsi da Ginevra',d:'Un nemico a tua scelta riceve 3 punti di stress.',...fiacca(3)},
 wfsauna:{t:'Una sauna in prima linea',d:'Perdi subito fino a 5 punti di stress.',...calma(5)}});
P('ANO',{
 wfmotti:{t:'Motti',d:'Scegli un territorio di foresta con almeno 6 unità sovietiche di terra: 2 unità in coda alla colonna si arrendono subito.',ia:'trappola',mete:g=>FORESTA.filter(i=>rossi(g,i)>5&&R[i].adj.concat(i).some(j=>!R[j].sea&&fin(g,j))),do:(g,n,i)=>{let k=0;while(k<2){const q=g.order.filter(m=>S(m)==='AX').flatMap(m=>['inf','art','mec','arm'].filter(t=>E.units(g,i,m)[t]>0).map(t=>[E.units(g,i,m)[t],m,t])).sort((a,b)=>b[0]-a[0])[0];if(!q)break;E.add(g,i,q[1],q[2],-1);E.casual(g,q[1],q[2]);k++}return k?`Colonna tagliata ${rg(i,'a')}: ${k===1?'1 unità si arrende':k+' unità si arrendono'}.`:''}},
 wfcecchino:{t:'Un’ombra tra le betulle',d:'Un territorio nemico confinante con il tuo perde 1 fanteria. Deve averne almeno 2.',...trappola},
 wfsvedesi:{t:'Volontari dalla Svezia',d:'2 fanterie e 1 caccia arrivano subito a Rovaniemi o a Oulu.',ia:'presidio',mete:(g,n)=>['wfrov','wfoul'].filter(i=>mine(g,n,i)),do:(g,n,i)=>{E.add(g,i,n,'ftr',1);return arriva(g,i,n,'inf',2)}},
 wfsalsicce:{t:'La zuppa ancora calda',d:'Un nemico a tua scelta perde fino a 1 ferro e 3 provviste.',...taglio([0,1,3])},
 wfpista:{t:'Ottanta chilometri sugli sci',d:'Fino a 3 fanterie passano subito da Oulu a un altro tuo territorio.',...spedisci('wfoul',(g,n,i)=>mine(g,n,i))},
 wfbuio:{t:'Cinque ore di luce',d:'+4 dadi quando attacchi con almeno 1 reparto di sciatori.',...att(4,con(1,'mec'))}});
P('APL',{
 wfgranate:{t:'Un giorno di granate',d:'Un settore della linea Mannerheim perde subito 2 dadi.',ia:'trappola',mete:g=>LINEA.filter(i=>fin(g,i)&&(g.sp.lin?.[i]??4)>0),do:(g,n,i)=>{g.sp.lin[i]=Math.max(0,(g.sp.lin[i]??4)-2);return`Trecentomila granate ${rg(i,'su')}: ora chi difende ${g.sp.lin[i]?`lancia ${g.sp.lin[i]===1?'1 dado':g.sp.lin[i]+' dadi'} in più`:'non lancia più dadi in più'}.`}},
 wfslitte:{t:'Slitte dietro i carri',d:'+4 dadi quando attacchi con almeno 2 fanterie e 1 carro leggero.',...att(4,x=>con(2,'inf')(x)&&con(1,'arm')(x))},
 wfbaia:{t:'La baia di notte',d:'+5 dadi quando attacchi Viipuri, Kotka o Käkisalmi. Si gioca dal round 4.',se:g=>g.round>=4,...att(5,qui(['wfvii','wfkot','wfkak']))},
 wfaddestra:{t:'Si ricomincia da capo',d:'4 fanterie arrivano subito a Leningrado o a Volchov.',...rin(['wflen','wfvol'],'inf',4)},
 wfcestini:{t:'Cestini dal cielo',d:DA.col,...colpisci},
 wfgigante:{t:'Un gigante d’acciaio',d:'1 carro pesante arriva subito a Leningrado.',...rin(['wflen'],'htk',1)}});
P('AKA',{
 wfgoverno:{t:'Un governo di carta',d:'Ricevi subito 1 medaglia, e altre 2 se Terijoki è sovietica.',ia:'caminetto',do:(g,n)=>{const k=fin(g,'wfter')?1:3;g.nat[n].medals+=k;return`Le Armate della Carelia ricevono ${k===1?'1 medaglia':k+' medaglie'}.`}},
 wfsiberia:{t:'Sciatori di Siberia',d:'2 reparti di sciatori arrivano subito a Petrozavodsk o a Kem’.',...rin(['wfpek','wfkem'],'mec',2)},
 wfstrada:{t:'Una strada più larga',d:'In questo round, nella foresta, combattono fino a 8 unità sovietiche invece di 5.',se:g=>FORESTA.some(i=>R[i].adj.concat(i).some(j=>!R[j].sea&&rossi(g,j)>5)),ia:'dono',do:g=>{g.sp.str=g.round;return'I genieri allargano le strade nella foresta.'}},
 wfpacchi:{t:'Pacchi sulla neve',d:'Ricevi subito 1 petrolio, 1 ferro e 3 provviste.',...dono([1,1,3])},
 wfferrovia:{t:'La ferrovia di Murmansk',d:'Fino a 3 fanterie passano subito da Murmansk a un altro tuo territorio.',...spedisci('wfmur',(g,n,i)=>mine(g,n,i))},
 wfcerchio:{t:'Carri in cerchio',d:'+4 dadi quando difendi con almeno 1 carro leggero.',...dif(4,con(1,'arm'))}});
return C};
