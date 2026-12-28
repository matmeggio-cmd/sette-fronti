// Teatri: ogni guerra ha mappa, nazioni, comandanti, unità, eventi e regole proprie. Qui ci sono solo dati, senza dipendenze dal motore.
// Nazioni: mil = milizia (solo fanteria e artiglieria, arruola nei centri di mobilitazione, niente navi); no = unità che non può costruire;
// el = elmo nelle illustrazioni; ag = aggettivo per il giornale; mx = produzione preferita dall'IA.
export const NAZ={
  VNN:{n:'Vietnam del Nord',a:'il',c:'#a8443b',th:7,cap:'vhan',el:'sun',ag:'nordvietnamita',no:'bb cv cr dd ss mar',mx:{inf:5,art:3,arm:1.4,ftr:1,mec:.6,bun:.6}},
  VNC:{n:'Viet Cong',a:'i',c:'#dcbb3d',th:7,cap:'vtay',max:6,mil:1,el:'cono',ag:'dei Viet Cong',mx:{inf:3,art:1}},
  VNA:{n:'Stati Uniti',a:'gli',c:'#4f8c5c',th:5,cap:'vdan',el:'USA',ag:'americana',mx:{inf:3,art:2,arm:1.4,ftr:1.3,bmb:1,mar:1.2,par:1.6,tac:1,mec:.8,cr:.3,cv:.2}},
  VNS:{n:'Vietnam del Sud',a:'il',c:'#c9ae7a',th:5,cap:'vsai',el:'USA',ag:'sudvietnamita',no:'bb cv',mx:{inf:5,art:2,arm:1.2,ftr:.8,par:.6,mec:.6}},
  VNK:{n:'Corea del Sud',a:'la',c:'#5b86b8',th:5,cap:'vqui',max:6,el:'USA',ag:'sudcoreana',no:'bb cv cr dd ss bmb',mx:{inf:4,art:2,arm:.6,mar:.8}},
  KRN:{n:'Corea del Nord',a:'la',c:'#a8443b',th:6,cap:'knpy',el:'GER',ag:'nordcoreana',no:'bb cv cr mar par',mx:{inf:5,art:3,arm:2,ftr:.6}},
  KRC:{n:'Cina',a:'la',c:'#dcbb3d',th:7,cap:'kant',el:'cap',ag:'cinese',no:'bb cv cr dd ss mar par htk',mx:{inf:7,art:2.5,ftr:1,arm:.6}},
  KRS:{n:'Corea del Sud',a:'la',c:'#5b86b8',th:6,cap:'kpus',el:'USA',ag:'sudcoreana',no:'bb cv cr',mx:{inf:5,art:2,arm:.7,bun:.5}},
  KRA:{n:'Stati Uniti',a:'gli',c:'#4f8c5c',th:5,cap:'kkyu',el:'USA',ag:'americana',mx:{inf:3,art:2,arm:2,ftr:1.5,bmb:1,mar:1.2,tac:.8,cr:.4,cv:.2}},
  KRB:{n:'Inghilterra',a:'l’',c:'#c9ae7a',th:5,cap:'kkur',max:6,el:'UK',ag:'inglese',mx:{inf:3,art:1.5,arm:1.2,ftr:.8,cr:.4,dd:.4}},
  WGE:{n:'Germania',a:'la',c:'#66707f',th:7,cap:'gber',el:'chiodo',ag:'tedesca',mx:{inf:6,art:4,bun:.6,ftr:.8,bmb:.4,mec:.6,ss:.9,arm:.7}},
  WAU:{n:'Austria-Ungheria',a:'l’',c:'#b98a8a',th:5,cap:'gvie',el:'cap',ag:'austro-ungarica',mx:{inf:6,art:3,mec:.8,bun:.5,ftr:.4}},
  WOT:{n:'Impero ottomano',a:'l’',c:'#7f9d4b',th:5,cap:'gcos',max:6,el:'fez',ag:'ottomana',mx:{inf:6,art:2,mec:.8,bun:.4}},
  WFR:{n:'Francia',a:'la',c:'#5b86b8',th:6,cap:'gpar',el:'USA',ag:'francese',mx:{inf:5,art:4,arm:1.6,ftr:1,bun:.6,mec:.4}},
  WUK:{n:'Inghilterra',a:'l’',c:'#c9ae7a',th:6,cap:'glon',el:'UK',ag:'inglese',mx:{inf:5,art:3,arm:1.8,ftr:.8,cr:.4,dd:.4,bmb:.3}},
  WRU:{n:'Russia',a:'la',c:'#9c5a48',th:6,cap:'gpie',el:'cap',ag:'russa',mx:{inf:7,art:2.5,mec:1,ftr:.3}},
  WIT:{n:'Italia',a:'l’',c:'#5a9a76',th:5,cap:'grom',max:6,el:'USA',ag:'italiana',mx:{inf:5,art:3,ftr:.5,bun:.4}},
  CUS:{n:'Stati Uniti',a:'gli',c:'#4f7fb0',th:7,cap:'fwas',el:'USA',ag:'americana',mx:{inf:3,art:2,arm:2.2,ftr:1.6,bmb:1.1,par:.7,mar:.8,mec:1,tac:.7,cv:.4,ss:.5}},
  CUK:{n:'Inghilterra',a:'l’',c:'#c9ae7a',th:6,cap:'fgbr',el:'UK',ag:'inglese',mx:{inf:3,art:2,arm:1.6,ftr:1.4,cr:.5,ss:.5,dd:.6,par:.4}},
  CFR:{n:'Francia',a:'la',c:'#8a7fc4',th:6,cap:'ffra',el:'USA',ag:'francese',mx:{inf:4,art:2,arm:1.8,ftr:1.2,par:.5,bun:.4}},
  CSU:{n:'Unione Sovietica',a:'l’',c:'#a8443b',th:7,cap:'fmos',el:'GER',ag:'sovietica',mx:{inf:4,art:3,arm:3.2,ftr:1.3,mec:1,ss:.8,bmb:.5,par:.4}},
  CPW:{n:'Patto di Varsavia',a:'il',c:'#cf7f52',th:5,cap:'fpol',max:6,el:'GER',ag:'del Patto di Varsavia',no:'bb cv',mx:{inf:5,art:3,arm:2,ftr:.8,mec:.6}},
  CCN:{n:'Cina',a:'la',c:'#dcbb3d',th:6,cap:'fcin',el:'cap',ag:'cinese',no:'bb cv shb',mx:{inf:7,art:2.5,arm:1,ftr:.8,ss:.3}},
  OGE:{n:'Germania',a:'la',c:'#66707f',th:9,cap:'zcae',el:'GER',ag:'tedesca',no:'bb cv cr dd mar bmb',asciutta:1,mx:{inf:4,art:2.5,arm:2.2,ftr:.5,mec:.9,bun:.8,htk:.5,tac:.3}},
  OUK:{n:'Inghilterra',a:'l’',c:'#c9ae7a',th:6,cap:'zpsm',el:'UK',ag:'inglese',no:'htk bun',mx:{inf:4,art:2,arm:2.2,ftr:.8,bmb:.4,par:.4,mec:.8,tac:.4}},
  OUS:{n:'Stati Uniti',a:'gli',c:'#4f8c5c',th:6,cap:'zpld',el:'USA',ag:'americana',no:'htk bun',mx:{inf:4,art:2,arm:2.4,ftr:.8,bmb:.4,par:.5,mec:1,tac:.4}}};
// articoli dei territori nuovi: gli altri mari li riconosce la regola generale; chi manca non vuole articolo (Hanoi, Saigon…)
export const ARTI={la:'lgia tchm kjeo gren gbay gals gpru gsle gboe ggal gist gtra gsir gmes gpic gbre gsco gbie gfin gser gsar glib gdan gsve gsvi gspa grou gbul ggre fgro fgbr ffra fbdr fddr fpol fcec frob fjug fgre fspa fnor fsve ffin ftur fsib fyak fkam fman fmon fnko fsko fsia fbir flib','l’':'lbol tsud gbud gana garm galg girl gegi gola fala farc fisl faus fita fucr fkaz find fira fara fegi',il:'vbac vtay vmek cstu gtir gcau gdon fcau kkyu kjil gbel gven fcan fcao fcau fsic fgia fvnn fpak fmeo fmag',gli:'vkon fwas fsou fcal fura',i:'ccon',le:'fmid ffil',lo:'fxin'};
export const NEL='gtir gcau gdon fcau vtay vmek vbac cstu lbol tsud lgia farc'.split(' '); // «nel Delta del Mekong», non «in Delta»
// come si chiamano le unità in ogni teatro: [nome, singolare, plurale, suggerimento, figura]
export const VESTI={ww:{},no:{},
  vn:{par:['Aviotruppe in elicottero','squadra in elicottero','squadre in elicottero','volano fino a 2 regioni di distanza e attaccano con 1 dado in più','eli'],mec:['Truppe su M113','reparto su M113','reparti su M113','percorrono 2 territori, se il primo è amico','m113'],tac:['Elicotteri d’attacco','elicottero d’attacco','elicotteri d’attacco','i più efficaci contro terra e navi','cobra'],ftr:['Caccia a reazione','caccia a reazione','caccia a reazione','','jet'],cf:['Jet imbarcati','jet imbarcato','jet imbarcati','','jet'],bmb:['Bombardieri strategici','bombardiere strategico','bombardieri strategici','','b52'],arm:['Carri armati','carro armato','carri armati','','carro'],bun:['Gallerie','galleria','gallerie','non si muovono, ma sono molto forti in difesa','bun']},
  kr:{ftr:['Caccia a reazione','caccia a reazione','caccia a reazione','','jet'],cf:['Jet imbarcati','jet imbarcato','jet imbarcati','','jet'],bmb:['Superfortezze','Superfortezza','Superfortezze','','bmb'],tac:['Cacciabombardieri','cacciabombardiere','cacciabombardieri','i più efficaci contro terra e navi','tac']},
  gg:{mec:['Cavalleria','squadrone di cavalleria','squadroni di cavalleria','percorre 2 territori, se il primo è amico','cav'],ftr:['Biplani','biplano','biplani','','bip'],bmb:['Dirigibili','dirigibile','dirigibili','','zep'],arm:['Carri d’assalto','carro d’assalto','carri d’assalto','arrivano dal round 4 e superano le trincee','mk4'],bun:['Fortini','fortino','fortini','non si muovono, ma sono molto forti in difesa','bun'],dd:['Torpediniere','torpediniera','torpediniere','impediscono ai sommergibili di immergersi','dd']},
  gf:{par:['Truppe elitrasportate','reparto elitrasportato','reparti elitrasportati','volano fino a 2 regioni di distanza e attaccano con 1 dado in più','eli'],mec:['Fanteria corazzata','reparto di fanteria corazzata','reparti di fanteria corazzata','percorre 2 territori, se il primo è amico','m113'],tac:['Cacciabombardieri','cacciabombardiere','cacciabombardieri','i più efficaci contro terra e navi','jet'],ftr:['Caccia a reazione','caccia a reazione','caccia a reazione','','jet'],cf:['Jet imbarcati','jet imbarcato','jet imbarcati','','jet'],bmb:['Bombardieri strategici','bombardiere strategico','bombardieri strategici','','b52'],arm:['Carri armati','carro armato','carri armati','','carro'],ss:['Sottomarini','sottomarino','sottomarini','','sot'],bun:['Basi fortificate','base fortificata','basi fortificate','non si muovono, ma sono molto forti in difesa','bun']}};
const W=(n,d)=>[n,d];
// ord: nazioni; via: moduli non disponibili; no: unità escluse; dal: round da cui un'unità è disponibile; inv: inverno {chi, dove}
// col: [mare, bordo]; ev e tech: testi propri del teatro (null = non esiste)
export const TEATRI={
  ww:{n:'Seconda guerra mondiale',ord:['USSR','GER','UK','ITA','JAP','CHN','USA'],inv:{who:['USSR'],w:['USSR'],foto:'mos'},col:['#2b6470','#1d4550']},
  vn:{n:'Vietnam',ord:['VNN','VNC','VNA','VNS','VNK'],via:['nuc','alc','pat'],on:['units'],no:['htk','bb','ss'],inv:null,col:['#2a6a6b','#17393d'],terra:'#5e6f5c',
    ev:{inverno:null,tempesta:W('Tifone','Nessuna incursione sui convogli in questo round.'),nebbia:W('Monsone','Nubi basse: gli aerei e gli elicotteri possono muoversi di una sola regione.'),oro:W('Carburante dagli alleati','Ogni nazione riceve 2 petrolio, tranne i Viet Cong.'),partigiani:W('Sabotaggio','Le strade di un territorio occupato sono fuori uso per questo round.'),fervore:W('Visita al fronte','La nazione più provata riceve 2 medaglie.')},
    tech:{jet:W('Missili aria-aria','+1 dado ai caccia'),sub:null,raz:W('Artiglieria a razzo','+1 dado all’artiglieria'),hvb:W('Guida radar','+1 dado a bombardieri ed elicotteri d’attacco'),pan:W('Corazze migliorate','+1 dado ai carri armati'),ind:W('Ponte aereo','1 unità in più per ogni fabbrica'),syn:W('Oleodotto','+2 petrolio a round')}},
  kr:{n:'Corea',ord:['KRN','KRC','KRS','KRA','KRB'],via:['nuc','alc','pat'],on:['units'],no:['htk'],inv:{who:['KRN','KRC'],nor:1,foto:'kham'},col:['#2b5f74','#183a4a'],terra:'#66726a',
    ev:{inverno:W('Inverno coreano','Trenta gradi sotto zero: nelle regioni del Nord le Nazioni Unite lanciano 3 dadi in meno.'),oro:W('Carburante dagli alleati','Ogni nazione riceve 2 petrolio.'),partigiani:W('Sabotaggio','Le ferrovie di un territorio occupato sono fuori uso per questo round.')},
    tech:{jet:W('Ali a freccia','+1 dado ai caccia'),sub:null,hvb:W('Mirini radar','+1 dado a bombardieri e cacciabombardieri'),pan:W('Corazze inclinate','+1 dado ai corazzati'),syn:W('Ponte navale','+2 petrolio a round')}},
  gg:{n:'Grande Guerra',ord:['WGE','WAU','WOT','WFR','WUK','WRU','WIT'],via:['nuc','alc'],on:['units'],no:['htk','tac','mar','par','cv'],dal:{arm:4},inv:{who:['WRU'],w:['WRU'],foto:'gmos',not:['gser','gcau']},col:['#3a6468','#223f44'],terra:'#8b8a72',
    ev:{inverno:W('Gelo russo','Chi combatte contro i russi nei loro territori lancia 3 dadi in meno.'),nebbia:W('Nebbia fitta','Aerei e dirigibili possono muoversi di una sola regione.'),oro:W('Prestito di guerra','Ogni nazione riceve 2 petrolio.'),partigiani:W('Sabotaggio','Le ferrovie di un territorio occupato sono fuori uso per questo round.'),fervore:W('Tregua di Natale','La nazione più provata riceve 2 medaglie.'),sciopero:W('Tessera del pane','Ogni nazione perde 1 provvista.')},
    tech:{jet:W('Mitragliatrice sincronizzata','+1 dado ai biplani'),sub:W('Siluri a lunga gittata','+1 dado ai sommergibili'),raz:W('Fuoco di sbarramento','+1 dado all’artiglieria'),hvb:W('Dirigibili giganti','+1 dado ai dirigibili'),pan:W('Carri leggeri','+1 dado ai carri d’assalto'),ind:W('Economia di guerra','1 unità in più per ogni fabbrica'),syn:W('Carbone razionato','+2 petrolio a round')}},
  gf:{n:'Guerra fredda',ord:['CUS','CUK','CFR','CSU','CPW','CCN'],via:['nuc','alc'],on:['units'],no:['htk','bb'],inv:{who:['CSU'],w:['CSU'],nor:1,foto:'fmos'},col:['#17394d','#0b1c28'],terra:'#39505c',
    ev:{inverno:W('Generale Inverno','Chi combatte contro i sovietici nelle loro regioni fredde lancia 3 dadi in meno.'),oro:W('Nuovi pozzi','Ogni nazione riceve 2 petrolio.'),partigiani:W('Spie','Le ferrovie di un territorio occupato sono fuori uso per questo round.'),fervore:W('Corsa allo spazio','La nazione più provata riceve 2 medaglie.')},
    tech:{jet:W('Volo supersonico','+1 dado ai caccia'),sub:W('Sottomarini nucleari','+1 dado ai sottomarini'),raz:W('Missili tattici','+1 dado all’artiglieria'),hvb:W('Bombardieri a lungo raggio','+1 dado a bombardieri e cacciabombardieri'),pan:W('Corazze composite','+1 dado ai carri armati'),ind:W('Automazione','1 unità in più per ogni fabbrica'),syn:W('Energia atomica','+2 petrolio a round')}},
  no:{n:'Normandia',ord:['OGE','OUK','OUS'],via:['nuc','alc','pat'],on:['units'],no:['ss'],inv:null,res:'AX',col:['#3a6468','#223f44'],terra:'#8b8a72',
    ev:{inverno:null,tempesta:null,nebbia:W('Nubi basse','Gli aerei possono muoversi di una sola regione.'),oro:W('Oleodotto sotto la Manica','Ogni nazione riceve 2 petrolio.'),partigiani:W('La Resistenza','Le ferrovie di un territorio tedesco sono fuori uso per questo round.')},
    tech:{sub:null}}};
// Vantaggi nazionali come dati: def difende (r: regioni, w: territori propri), atk attacca con almeno k unità di tipo t, sea battaglie navali (r: mari),
// lan sbarchi, inf fanterie gratuite nei round pari, res risorse a ogni round, conv sommergibili doppi contro i convogli
const v=(t,k,o={})=>({t,k,...o});
export const DOTI={
  VNN:[v('Guerra di popolo: +2 dadi quando difende i propri territori originari.','def',{w:1,d:2}),v('Aiuti da nord: 1 ferro e 1 provvista in più a ogni round.','res',{v:[0,1,1]})],
  VNC:[v('Cunicoli: +2 dadi quando difende il Triangolo di Ferro o i santuari cambogiani.','def',{r:['vtay','ccon'],d:2})],
  VNA:[v('Cavalleria dell’aria: +2 dadi quando attacca con almeno 2 squadre in elicottero.','atk',{u:'par',m:2,d:2}),v('Settima Flotta: +2 dadi nelle battaglie navali.','sea',{d:2})],
  VNS:[v('Milizie locali: nei round pari, 1 fanteria gratuita a Saigon.','inf',{r:'vsai',m:1})],
  VNK:[v('Divisione Tigre: +2 dadi quando difende un territorio.','def',{d:2})],
  KRN:[v('Punta corazzata: +2 dadi quando attacca con almeno 2 corazzati.','atk',{u:'arm',m:2,d:2})],
  KRC:[v('Assalto di massa: nei round pari, 2 fanterie gratuite a Shenyang.','inf',{r:'kant',m:2})],
  KRS:[v('Perimetro di Busan: +3 dadi quando difende Busan o Taegu.','def',{r:['kpus','ktgu'],d:3})],
  KRA:[v('Dal mare: +2 dadi negli sbarchi.','lan',{d:2})],
  KRB:[v('Squadra navale: +2 dadi nelle battaglie navali.','sea',{d:2})],
  WGE:[v('Artiglieria pesante: +2 dadi quando attacca con almeno 3 artiglierie.','atk',{u:'art',m:3,d:2}),v('Guerra sottomarina: ogni sommergibile lancia due dadi contro i convogli.','conv')],
  WAU:[v('Fortezze alpine: +2 dadi quando difende il Tirolo-Trentino o la Croazia-Bosnia.','def',{r:['gtir','gist'],d:2})],
  WOT:[v('Gallipoli: +3 dadi quando difende Costantinopoli.','def',{r:['gcos'],d:3})],
  WFR:[v('Non passeranno: +2 dadi quando difende i propri territori originari.','def',{w:1,d:2})],
  WUK:[v('Grande Flotta: +2 dadi nelle battaglie navali.','sea',{d:2})],
  WRU:[v('Leva di massa: nei round pari, 2 fanterie gratuite a Mosca.','inf',{r:'gmos',m:2})],
  WIT:[v('Linea del Piave: +2 dadi quando difende il Veneto o Milano-Torino.','def',{r:['gven','gmil'],d:2})],
  CUS:[v('Comando strategico: +2 dadi quando attacca con almeno 2 bombardieri strategici.','atk',{u:'bmb',m:2,d:2})],
  CUK:[v('Varco del Nord: +2 dadi nelle battaglie navali dell’Atlantico del Nord, del Mare del Nord e del Mare di Norvegia.','sea',{r:['xnat','xnrd','xnrv'],d:2})],
  CFR:[v('Forza d’urto: +2 dadi quando difende i propri territori originari.','def',{w:1,d:2})],
  CSU:[v('Guardie corazzate: +2 dadi quando attacca con almeno 3 carri armati.','atk',{u:'arm',m:3,d:2}),v('Flotta sottomarina: ogni sottomarino lancia due dadi contro i convogli.','conv')],
  CPW:[v('Esercito di leva: nei round pari, 1 fanteria gratuita in Polonia.','inf',{r:'fpol',m:1})],
  CCN:[v('Esercito popolare: nei round pari, 2 fanterie gratuite a Pechino.','inf',{r:'fcin',m:2})],
  OGE:[v('Siepi del bocage: +2 dadi quando difende Saint-Lô, Caumont, Vire o Villers-Bocage.','def',{r:['zslo','zcau','zvir','ztil'],d:2})],
  OUK:[v('Fuoco dal mare: +2 dadi negli sbarchi.','lan',{d:2})],
  OUS:[v('Colonne corazzate: +2 dadi quando attacca con almeno 3 corazzati.','atk',{u:'arm',m:3,d:2})]};
