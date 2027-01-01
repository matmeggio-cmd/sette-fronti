// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['VFO','VBR'],AL=['VSO','VCO'];
export default {
 teatro:{n:'L’isola del Brusio',ord:['VFO','VBR','VSO','VCO'],scena:'citta',no:['ss','cv','bb','bmb'],inv:null,col:['#1f4a52','#0f2a30'],terra:'#6f7a63',
  monumenti:{zbcas:'castello',zbosp:'ospedale',zbmna:'campanile',zbmul:'mulino',zbfar:'faro',zbrad:'antenna',zbter:'colonne',zbiss:'ospedale',zbpri:'mura',zbgin:'campanile',zbrif:'monte',zbcor:'monte',zbser:'cupola'},
  ev:{inverno:null,calmo:W('Silenzio strano','Nessun evento in questo round.'),tempesta:null,nebbia:W('Nebbia sulla baia','Chi vola può muoversi di una sola regione.'),oro:W('Autocisterna ritrovata','Ogni nazione riceve 2 benzina.'),partigiani:W('Auto in doppia fila','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Una canzone alla radio','La nazione più provata riceve 2 medaglie.'),sciopero:W('Scatolette scadute','Ogni nazione perde 1 provvista.')},
  tech:{jet:W('Motori truccati','+1 dado agli stormi'),sub:null,raz:W('Mira paziente','+1 dado ai lanciatori'),hvb:W('Fari da ricerca','+1 dado agli elicotteri pesanti'),pan:W('Paraurti rinforzati','+1 dado ai pesi massimi e ai bruti'),ind:W('Turni di notte','1 unità in più per ogni fabbrica'),syn:W('Pompe di riserva','+2 benzina a round')}},
 quadro:[1180,640,1500],
 scen:({setup,all,some,held})=>({
  scen:{n:'L’isola del Brusio',d:'Invasione di zombi sull’isola di Tramonda. I vivi cercano una cura, gli infetti cercano compagnia.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Grande Brusio',AL:'Rete dei Vivi'},vc:{AX:9,AL:9},max:10,du:2,bid:{d6:[],dcol:[]},focus:'zbbiv',zoom:.8,own:{},neu:{zbser:{inf:3,bun:1},zbbiv:{inf:4,art:1}},
   cap:{AX:g=>all(g,'AX',['zbbiv','zbmer','zbdig']),AL:g=>all(g,'AL',['zbbiv','zbsta','zbseg'])},capT:'Grande Brusio: Bivio Rosso, Mercati Generali e Diga del Lago. Rete dei Vivi: Bivio Rosso, Stazione Grande e Segheria.',
   sp:['Chi cade si rialza: ogni 3 unità di terra perse dai vivi in una battaglia, 1 gruppo si rialza con gli infetti rimasti, fino a 2 per battaglia. Se invece i vivi eliminano lì tutti gli infetti, almeno 3 unità, e tengono 2 laboratori, 1 gruppo guarisce e passa con loro.','Il rumore: se i vivi combattono con almeno 3 unità rumorose, cioè lanciatori, pesi massimi, stormi o elicotteri, il territorio rimbomba. Nel round dopo gli infetti ci arrivano anche da 2 territori di distanza, fino a 4 unità per ordine, e lì attaccano con 2 dadi in più. Se i vivi attaccano senza unità rumorose vanno in punta di piedi: 2 dadi in più.','La cura: a inizio round ogni laboratorio tranquillo in mano ai vivi mette da parte 1 provetta, fino a 2. In mano agli infetti ne perde 1. Con 2 provette in tutti e 3 i laboratori, dal round 6, la Rete dei Vivi vince. I laboratori sono Ospedale Grande, Serra Sperimentale e Acquario.'],
   set:setup({
    VFO:{zbcen:'4inf 1art 1arm 1ftr',zbsta:'5inf 2art 1htk',zbper:'4inf 1art 1mec',zbpor:'4inf 1art 1arm',zbacq:'3inf 1art',zbfie:'3inf',zbgra:'1inf',zbaer:'2inf 1ftr',zbzoo:'1arm',zblid:'1inf',zbsir:'1dd 1tra'},
    VBR:{zbsel:'3inf 1art 1arm 1htk',zbseg:'5inf 1art 2mec',zbcam:'4inf 1art 2mec',zbtor:'4inf 1arm',zbrif:'4inf 1art',zbcav:'4inf 1art 1mec',zbter:'2inf 1ftr',zbcor:'1inf',zbfar:'1inf'},
    VSO:{zbcas:'3inf 1art 1arm 1ftr',zbbas:'1inf',zbosp:'3inf 1art 1mec',zbpri:'5inf 1art 1bun',zbdig:'6inf 2art 1arm 1bun',zbrad:'4inf 1art 1arm',zbpon:'2inf',zbiss:'2inf',zbpnt:'1dd 1tra'},
    VCO:{zbgin:'3inf 1art 1arm',zbmul:'1inf',zbscu:'3inf 1art 1mec',zbmer:'6inf 2art 1arm 1bun',zbvig:'2inf 1mec',zbcal:'2inf 1mar',zbmna:'1inf',zbsos:'6inf 2art 1mec 1bun 1ftr',zbsud:'1dd 1tra'}})},
  obj:{
   VFO:[['La fila si allunga: Mercati Generali',g=>held(g,'AX','zbmer')],['Tutti al luna park: Isola della Fiera e Cala Pescatori',g=>all(g,'AX',['zbfie','zbcal'])]],
   VBR:[['Il bosco avanza: Diga del Lago o Area di Sosta',g=>some(g,'AX',['zbdig','zbsos'])],['Niente medicine amare: Serra Sperimentale e Ospedale Grande',g=>all(g,'AX',['zbser','zbosp'])]],
   VSO:[['Sentieri sicuri: Campeggio dei Pini o Torbiera',g=>some(g,'AL',['zbcam','zbtor'])],['Due laboratori al lavoro: Ospedale Grande e Serra Sperimentale',g=>all(g,'AL',['zbosp','zbser'])]],
   VCO:[['Un tetto per tutti: Borgo Ginestra, Scuola Media, Mercati Generali e Area di Sosta',g=>all(g,'AL',['zbgin','zbscu','zbmer','zbsos'])],['Giostre di nuovo accese: Isola della Fiera',g=>held(g,'AL','zbfie')]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
