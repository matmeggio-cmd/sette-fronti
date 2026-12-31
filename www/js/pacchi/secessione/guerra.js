// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['TPO','TOV'],AL=['TVI','TTE'];
export default {
 teatro:{n:'Guerra civile americana',ord:['TPO','TVI','TOV','TTE'],strade:false,no:['ftr','tac','bmb','par','ss','cv'],dal:{htk:4},inv:null,col:['#33606e','#1c3a45'],terra:'#8d8a68',monumenti:{cwwas:'palazzo',cwric:'colonne',cwnyo:'campanile',cwphi:'campanile',cwcha:'faro',cwget:'mulino',cwshe:'mulino',cwnas:'colonne'},
  ev:{calmo:W('Accampamenti tranquilli','Nessun effetto particolare.'),inverno:null,tempesta:W('Uragano sulla costa','Nessuna incursione sui convogli in questo round.'),nebbia:null,oro:W('Prestito di guerra','Tutte le nazioni ricevono 2 denaro.'),partigiani:W('Binari divelti nella notte','Le ferrovie di un territorio occupato sono ferme per questo round.'),fervore:W('Lettere da casa','La nazione più provata riceve 2 medaglie.'),sciopero:W('Raccolto perduto','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Canne rigate','+1 dado ai cannoni'),pan:W('Cartucce metalliche','+1 dado a batterie a cavallo e Gatling'),ind:W('Turni di notte','1 unità in più per ogni fabbrica'),syn:W('Banconote verdi','2 denaro in più a round')}},
 lessico:{it:{petrolio:'denaro'},en:{oil:'gold'},es:{'petróleo':'dinero'}},
 quadro:[1010,560,880],
 scen:({setup,all,some,held})=>({
  scen:{n:'Guerra civile americana',d:'1861: undici stati hanno lasciato l’Unione per conservare la schiavitù. Quattro anni di treni, fiumi e trincee decidono se quattro milioni di persone saranno libere.',t:'Partita completa',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Unione',AL:'Confederazione'},vc:{AX:21,AL:20},max:10,goal:18,tempo:'AL',du:3,bid:{d6:[['TVI','cwman',{inf:2},m=>m.vic!=='cap'],['TTE','cwnas',{inf:2,art:1},m=>m.units]],dcol:[['TTE','cwnas',{inf:3},m=>m.vic!=='cap'],['TPO','cwwas',{inf:1},m=>m.vic==='cap'&&!m.units]]},focus:'cwlou',zoom:.8,own:{},
   cap:{AX:g=>['cwric','cwatl','cwvic'].filter(i=>held(g,'AX',i)).length>1,AL:g=>held(g,'AL','cwwas')||all(g,'AL',['cwget','cwlou'])},capT:'Unione: 2 città tra Richmond, Atlanta e Vicksburg. Confederazione: Washington, oppure Pennsylvania centrale e Kentucky orientale.',
   sp:['Il blocco navale: ogni porto confederato aperto rende 1 denaro e 1 ferro a round a chi lo tiene. I porti sono 7. Una nave da guerra dell’Unione al largo, se non c’è una nave da guerra nemica, chiude quel porto.','Il Mississippi: chi ha navi da guerra sul fiume, senza navi da guerra nemiche, lancia 2 dadi in più nelle battaglie sulle sue rive. Se l’Unione tiene Memphis, Vicksburg e New Orleans, i territori confederati a ovest del fiume non rendono nulla e non ricevono truppe nuove.','Il Kentucky è neutrale. Se uno schieramento ne invade una metà, l’altra passa subito al nemico con le sue truppe e 3 fanterie in più. Se nessuno lo tocca, al round 4 si unisce all’Unione.'],
   set:setup({
    TPO:{cwwas:'9inf 4art 1arm 2mec',cwphi:'4inf 1art',cwget:'3inf',cwpit:'2inf 1art',cwnyo:'4inf 1art',cwnen:'2inf 1mar',cwwvi:'5inf 2art',cwsny:'1bb 1dd 2tra',cwsch:'2cr 1dd 2tra'},
    TOV:{cwstl:'6inf 3art 1mec',cwcai:'7inf 3art 1arm 1mec',cwcin:'6inf 2art 1mec',cwind:'4inf 1art',cwcle:'3inf',cwchi:'3inf 1art',cwiow:'2inf',cwkan:'2inf 1mec',cwfal:'2dd 1cr 2tra',cwsge:'1cr 1dd 2tra'},
    TVI:{cwric:'3inf 1art 1arm',cwman:'6inf 3art 1mec',cwshe:'3inf 1art 1mec',cwnor:'3inf 1art',cwral:'2inf',cwwil:'2inf',cwcha:'2inf 1art 1bun',cwsav:'2inf',cwflo:'1inf'},
    TTE:{cwatl:'2inf 1art',cwnas:'4inf 2art 1arm',cwmem:'4inf 2art 1mec',cwcht:'2inf',cwcor:'2inf',cwvic:'2inf 1art',cwsel:'2inf',cwmob:'1inf 1bun',cwnol:'2inf 1art 1bun',cwark:'2inf 1mec',cwmow:'2inf 1mec',cwshr:'1inf',cwgal:'1inf 1mec',cwtex:'1inf',cwokl:'1inf',cwfba:'2dd'}})},
  obj:{
   TPO:[['Avanti fino a Richmond: Virginia settentrionale e Norfolk',g=>all(g,'AX',['cwman','cwnor'])],['Dove tutto è cominciato: Carolina del Sud',g=>held(g,'AX','cwcha')]],
   TOV:[['Il fiume libero: Memphis e Vicksburg',g=>all(g,'AX',['cwmem','cwvic'])],['Le ferrovie del Sud: Nashville e Tennessee orientale',g=>all(g,'AX',['cwnas','cwcht'])]],
   TVI:[['Oltre il Potomac: Pennsylvania centrale o Washington',g=>some(g,'AL',['cwget','cwwas'])],['Le montagne: Virginia occidentale',g=>held(g,'AL','cwwvi')]],
   TTE:[['Tutto il Kentucky: Kentucky orientale e Kentucky occidentale',g=>all(g,'AL',['cwlou','cwpad'])],['Il Missouri: Saint Louis',g=>held(g,'AL','cwstl')]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
