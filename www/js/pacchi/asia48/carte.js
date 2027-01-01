// Sei carte per nazione. K: attrezzi di carte2.js.
export default K=>{const {C,P,R,E,S,mine,terra,num,rg,DA,qui,att,dif,mar,con,pari,pochi,sbarco,rin,dono,sab,mira,vicino,spedisci,trappola,fiacca,calma,aiuti,arriva,dai,cifra}=K;
const campi=(g,n,i)=>mine(g,n,i)&&!R[i].sea&&!R[i].vc,basi=(g,f)=>Object.keys(g.sp?.bas||{}).filter(i=>g.sp.bas[i]>0&&g.reg[i].own!=='NEU'&&S(g.reg[i].own)==='AX'&&f(i));
const chiuse=g=>{const t=Object.keys(g.reg).filter(i=>!R[i].sea),al=i=>g.reg[i].own!=='NEU'&&S(g.reg[i].own)==='AL',q=['asnan','asbei','aschq','ascan'].filter(al),v=new Set(q);for(const x of q)for(const j of R[x].adj)if(!R[j].sea&&!v.has(j)&&al(j)){v.add(j);q.push(j)}return t.filter(i=>g.reg[i].own==='MNA'&&!R[i].isl&&!v.has(i))};
P('MPL',{
 asjinzhou:{t:'Prima di tutto Jinzhou',d:'+4 dadi quando attacchi Jinzhou, Shenyang o Changchun.',...att(4,qui(['asjin','asshe','aschg']))},
 ascarriole:{t:'Carriole di grano',d:'Fino a 3 fanterie passano subito dallo Shandong orientale a un altro tuo territorio.',...spedisci('asyim',(g,n,i)=>mine(g,n,i))},
 ascannoni:{t:'Cannoni presi al nemico',d:'+3 dadi quando attacchi con almeno 2 artiglierie.',...att(3,con(2,'art'))},
 astrattativa:{t:'Una trattativa nella notte',d:'Scegli una guarnigione isolata confinante con il tuo: 2 sue fanterie passano con te, in un tuo territorio vicino.',ia:'trappola',mete:(g,n)=>chiuse(g).filter(i=>(E.units(g,i,'MNA').inf||0)>2&&R[i].adj.some(j=>!R[j].sea&&mine(g,n,j))),do:(g,n,i)=>{const j=R[i].adj.find(j=>!R[j].sea&&mine(g,n,j));E.add(g,i,'MNA','inf',-2);E.add(g,j,n,'inf',2);return`2 fanterie nazionaliste lasciano ${rg(i)} e passano alla Cina comunista.`}},
 asgiunche:{t:'Giunche nel vento',d:'+4 dadi quando sbarchi.',...att(4,sbarco)},
 asmanifesti:{t:'Muri coperti di manifesti',d:'Un nemico a tua scelta riceve 2 punti di stress.',...fiacca(2)}});
P('MVM',{
 ascurva:{t:'Dietro la curva',d:'Un territorio nemico confinante con il tuo perde 1 fanteria. Deve averne almeno 2.',...trappola},
 asstrada4:{t:'La strada coloniale numero 4',d:'Scegli un territorio nemico in Indocina: '+DA.ferma,...sab(i=>['ashan','asann','assai','aslao','asvib','asngh'].includes(i))},
 asbici:{t:'Duecento chili a bicicletta',d:'+4 dadi quando attacchi con almeno 1 artiglieria e 2 fanterie.',...att(4,x=>num(x.mio,'art')>0&&num(x.mio,'inf')>1)},
 astalpe:{t:'Scavare di notte',d:'Una tua base nelle campagne sale subito al livello 3, e lì nasce 1 fanteria.',ia:'presidio',mete:(g,n)=>Object.keys(g.reg).filter(i=>campi(g,n,i)),do:(g,n,i)=>{g.sp.bas[i]=3;return arriva(g,i,n,'inf',1)}},
 asriso:{t:'Riso sotto il pavimento',d:'Ricevi subito 1 ferro e 3 provviste.',...dono([0,1,3])},
 asombre:{t:'Ombre tra gli alberi della gomma',d:DA.pochi,...att(3,pochi)}});
P('MNA',{
 aspacchi:{t:'Sacchi di riso dal cielo',d:'Per questo round tutte le tue guarnigioni isolate sono rifornite, e in ognuna nasce 1 fanteria.',ia:'dono',se:(g,n)=>chiuse(g).length>0,do:(g,n)=>{const l=chiuse(g);for(const i of l){if(g.sp.iso)g.sp.iso[i]=-1;E.add(g,i,n,'inf',1)}return`Lanci di viveri: ${l.length===1?'1 guarnigione isolata riceve':l.length+' guarnigioni isolate ricevono'} 1 fanteria.`}},
 asoro:{t:'Oro in stiva',d:'Ricevi subito 1 petrolio, 1 ferro e 1 provvista. All’inizio del prossimo round le tue risorse non si dimezzano.',ia:'dono',do:(g,n)=>{g.sp.oro=g.round+1;return dai(g,n,[1,1,1])}},
 asfortini:{t:'Fortini sul fiume Huangpu',d:'+4 dadi quando difendi Nanchino, Shanghai o Taiwan.',...dif(4,qui(['asnan','assha','astwn']))},
 ascarri:{t:'Carri in colonna verso Xuzhou',d:'+4 dadi quando attacchi con almeno 2 corazzati.',...att(4,con(2,'arm'))},
 asorsi:{t:'Gli orsi sulla spiaggia',d:'+4 dadi quando difendi un territorio in cui il nemico sbarca.',...dif(4,sbarco)},
 asleva:{t:'Leva nelle province del sud',d:'4 fanterie arrivano subito a Chongqing, a Canton o nello Yunnan.',...rin(['aschq','ascan','askun'],'inf',4)}});
P('MFR',{
 asalba:{t:'Paracadute all’alba',d:'Scegli una base nemica nelle campagne, in Indocina, in Siam o in Birmania: torna al livello 0 e perde 1 fanteria.',ia:'trappola',mete:g=>basi(g,i=>['asngh','aslao','asann','asyom','assia','asbir'].includes(i)),do:(g,n,i)=>{const b=g.reg[i].own;g.sp.bas[i]=0;if((E.units(g,i,b).inf||0)>1){E.add(g,i,b,'inf',-1);E.casual(g,b,'inf')}return`La base nemica ${rg(i,'in')} è distrutta.`}},
 aslinea:{t:'Cemento intorno al delta',d:'2 bunker sorgono subito ad Hanoi o in Annam.',...rin(['ashan','asann'],'bun',2)},
 asfiumi:{t:'Flottiglie sui fiumi',d:'+3 dadi quando combatti ad Hanoi o a Saigon.',...pari(3,qui(['ashan','assai']))},
 aslegione:{t:'Il quadrato della Legione',d:DA.inf3,...dif(3,con(3,'inf'))},
 asbengala:{t:'Bengala sul campo trincerato',d:'Scegli un territorio nemico entro 2 regioni da un tuo caccia: '+DA.mira,...mira(vicino(2,'ftr'))},
 aspiroscafo:{t:'Il piroscafo da Marsiglia',d:'2 squadre di paracadutisti arrivano subito a Saigon o in Annam.',...rin(['assai','asann'],'par',2)}});
P('MUK',{
 asvillaggi:{t:'Villaggi nuovi',d:'Le basi nemiche nel Pahang e nei Monti di Pegu scendono di 2 livelli, e gli insorti perdono fino a 2 provviste.',ia:'dono',se:g=>basi(g,i=>['aspah','asyom'].includes(i)).length>0,do:g=>{for(const i of basi(g,i=>['aspah','asyom'].includes(i)))g.sp.bas[i]=Math.max(0,g.sp.bas[i]-2);const N=g.nat.MVM,k=Math.min(2,N.mat);N.mat-=k;return`Nuovi villaggi sorvegliati: le basi nella foresta perdono 2 livelli${k?` e gli insorti ${k===1?'1 provvista':k+' provviste'}`:''}.`}},
 asgurkha:{t:'Gurkha sul sentiero',d:'+4 dadi quando attacchi e le tue unità di terra sono solo fanterie.',...att(4,x=>num(x.mio,'inf')>0&&terra(x.mio).length===num(x.mio,'inf'))},
 asfregata:{t:'La fregata a luci spente',d:'+4 dadi nelle battaglie navali.',...mar(4)},
 asgomma:{t:'Gomma e stagno',d:'Un alleato a tua scelta riceve 1 petrolio, 2 ferro e 1 provvista.',...aiuti([1,2,1])},
 astempler:{t:'Cuori e menti',d:DA.calma,...calma(4)},
 asguarn:{t:'Rinforzi sul Peak',d:'2 unità di marines arrivano subito a Hong Kong o nel Borneo britannico.',...rin(['ashkg','asbor'],'mar',2)}});
return C};
