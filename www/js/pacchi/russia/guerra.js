// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['LMO','LPI'],AL=['LDE','LKO','LPO'];
export default {
 teatro:{n:'Guerra civile russa',ord:['LMO','LKO','LPI','LDE','LPO'],no:['tac','bmb','par','cv','bb'],inv:null,col:['#3a626e','#213e4b'],terra:'#8d8b74',
  ev:{calmo:W('Neve sui binari','Nessun effetto particolare.'),inverno:null,tempesta:W('Ghiaccio nei porti','Nessuna incursione sui convogli in questo round.'),nebbia:W('Tifo tra le truppe','La malattia corre con i treni: in questo round gli aerei non volano.'),oro:W('Requisizioni','Tutte le nazioni ricevono 2 petrolio.'),partigiani:W('Binari divelti','Le ferrovie di un territorio occupato sono ferme per questo round.'),fervore:W('Una lettera da casa','La nazione più provata riceve 2 medaglie.'),sciopero:W('Fame nelle città','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Osservatori sul pallone','+1 dado all’artiglieria'),pan:W('Corazze di traversine','+1 dado a tačanke e treni blindati'),ind:W('Turni di notte','1 unità in più per ogni fabbrica'),syn:W('Pozzi riaperti','2 petrolio in più a round')}},
 quadro:[930,640,1000],
 scen:({setup,all,some,held})=>({
  scen:{n:'Guerra civile russa',d:'1919: l’impero degli zar non c’è più. Rossi, Bianchi e popoli che vogliono uno Stato si combattono lungo le ferrovie. Fame, tifo e terrore, di una parte e dell’altra, uccidono milioni di civili.',t:'Partita completa',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Rossi',AL:'Bianchi'},vc:{AX:22,AL:23},max:10,du:3,bid:{d6:[['LMO','rvmos',{inf:3,art:1},m=>m.vic==='cap'],['LMO','rvvor',{inf:3,art:1},m=>m.vic!=='cap'],['LPI','rvsmo',{inf:2},m=>m.vic!=='cap'],['LMO','rvcha',{inf:2},m=>m.vic!=='cap'&&m.cmd&&!m.tech]],dcol:[['LMO','rvmos',{inf:3,art:1},m=>m.vic==='cap'],['LMO','rvvor',{inf:4,art:1},m=>m.vic!=='cap'],['LPI','rvsmo',{inf:3},m=>m.vic!=='cap'&&(!m.adv||m.cmd)],['LMO','rvcha',{inf:2},m=>m.vic!=='cap'&&m.cmd&&!m.tech]]},focus:'rvtam',zoom:.8,own:{},
   cap:{AX:g=>['rvoms','rvkub','rvvar'].filter(i=>held(g,'AX',i)).length>1,AL:g=>held(g,'AL','rvmos')||all(g,'AL',['rvpie','rvcar'])},capT:'Rossi: 2 città tra Omsk, Ekaterinodar e Varsavia. Bianchi: Mosca, oppure Pietrogrado e Caricyn.',
   sp:['Treni blindati: quattro grandi linee attraversano la mappa. In una battaglia su una linea, ogni treno blindato amico fermo in una stazione vicina della stessa linea dà 1 dado in più, fino a 3. Vale per chi attacca e per chi difende.','Rivolte contadine: dal round 2, a ogni round, in ogni schieramento può insorgere una campagna rimasta senza truppe. Il territorio diventa neutrale, con 2 fanterie di contadini. Basta 1 unità per evitarlo.','Cambiare bandiera: in una battaglia di terra tra Rossi e Bianchi russi, chi vince arruola 1 fanteria ogni 3 fanterie perse dal nemico, fino a 2. La Polonia combatte per i propri confini: non arruola e non perde uomini così.'],
   set:setup({
    LMO:{rvmos:'5inf 2art 1htk',rvyar:'2inf',rvniz:'3inf 1art',rvkaz:'5inf 2art 1bun',rvsam:'5inf 2art 1mec 1bun',rvsar:'2inf 1htk',rvtam:'2inf',rvvor:'5inf 2art 1mec',rvorl:'3inf 1art',rvcar:'5inf 2art 1bun',rvast:'3inf 1art',rvcha:'5inf 2art 1arm 1bun',rvscs:'1dd 1tra'},
    LPI:{rvpie:'4inf 1art 2mar 1htk',rvnov:'3inf 1art',rvvol:'4inf 1art',rvvja:'5inf 2art 1bun',rvsmo:'3inf 1art',rvmin:'5inf 2art 1bun',rvkie:'5inf 2art 1arm 1bun',rvode:'3inf 1art',rvsfi:'2dd 1ss 1tra'},
    LDE:{rvkub:'4inf 1art',rvros:'4inf 2art 2mec 1htk',rvdon:'5inf 2art 1mec 1arm 1bun',rvsta:'3inf 1mec',rvcri:'2inf 1art',rvsne:'1cr 1dd 2tra'},
    LKO:{rvoms:'3inf 1art',rvtom:'2inf',rvcel:'3inf 1art 1htk',rvekb:'3inf 1art',rvper:'4inf 2art',rvufa:'5inf 2art 1mec',rvorb:'3inf 1art 2mec',rvarc:'4inf 1art',rvmur:'3inf 1art 1bun',rvpsk:'4inf 1art 1arm',rvsbi:'1cr 1dd 1tra'},
    LPO:{rvvar:'3inf 1art 1ftr',rvcra:'2inf 1art',rvbre:'4inf 2art 1mec',rvleo:'5inf 2art 1mec'}})},
  obj:{
   LMO:[['La via della Siberia: Ufa e Čeljabinsk',g=>all(g,'AX',['rvufa','rvcel'])],['Pane e carbone: Rostov o Bacino del Donec',g=>some(g,'AX',['rvros','rvdon'])]],
   LPI:[['I porti del Nord: Arcangelo o Murmansk',g=>some(g,'AX',['rvarc','rvmur'])],['Verso ovest: Brest-Litovsk e Leopoli-Volinia',g=>all(g,'AX',['rvbre','rvleo'])]],
   LDE:[['La strada di Mosca: Char’kov e Orël-Kursk',g=>all(g,'AL',['rvcha','rvorl'])],['Il gomito del Volga: Caricyn',g=>held(g,'AL','rvcar')]],
   LKO:[['Fino al Volga: Kazan’ o Samara',g=>some(g,'AL',['rvkaz','rvsam'])],['La strada del nord: Vjatka e Vologda',g=>all(g,'AL',['rvvja','rvvol'])]],
   LPO:[['Confini a est: Minsk e Kiev',g=>all(g,'AL',['rvmin','rvkie'])],['Porta di Smolensk: Smolensk',g=>held(g,'AL','rvsmo')]]}}),
 sera:{d6:[20,{}],dcol:[20,{}]}};
