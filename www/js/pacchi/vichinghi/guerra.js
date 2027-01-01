// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['BDA','BNO'],AL=['BWE','BAN','BFR'];
export default {
 teatro:{n:'Vichinghi',ord:['BDA','BWE','BNO','BAN','BFR'],no:['par','ftr','tac','bmb','b29','cv','bb','ss'],inv:null,scena:'nordico',col:['#33606e','#1b3a47'],terra:'#848a6d',
  ev:{inverno:null,nebbia:null,calmo:W('Mare calmo','Nessun evento in questo round.'),tempesta:W('Burrasca di primavera','Nessuna incursione sui convogli in questo round.'),oro:W('Fiera di Pasqua','Tutte le nazioni ricevono 2 monete.'),partigiani:W('Guadi allagati','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Canti nella sala','La nazione più provata riceve 2 medaglie.'),sciopero:W('Moria del bestiame','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Archi di tasso','+1 dado agli arcieri'),pan:W('Cotte di maglia','+1 dado a schiere scelte e arieti'),ind:W('Fabbri di corte','1 unità in più per ogni fucina'),syn:W('Argento d’Oriente','+2 monete a round')}},
 monumenti:{vksel:'sala',vkvik:'sala',vkrog:'sala',vkjut:'sala',vkhed:'palizzata',vkdub:'palizzata',vkeas:'palizzata',vkmer:'sala',vksog:'monte',vkhor:'monte',vkopp:'monte',vkpit:'monte'},
 quadro:[600,760,860],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'Vichinghi',d:'Dall’865 le navi lunghe non vengono più solo a saccheggiare: vogliono restare. Cinquant’anni di storia in una guerra sola, con i capi di due generazioni.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Popoli del Nord',AL:'Regni d’Occidente'},vc:{AX:15,AL:20},max:10,du:2,bid:{d6:[['BAN','vklon',{inf:2},m=>m.ev&&m.cmd&&!m.adv&&m.vic==='vc'],['BDA','vkhed',{inf:1,art:1}],['BNO','vkdub',{inf:1}],['BDA','vkeas',{inf:1,art:1},m=>m.units],['BDA','vkeas',{arm:1},m=>!m.cmd&&(m.tech||m.vic!=='vc')],['BDA','vkeas',{inf:1},m=>!m.cmd&&(m.tech||m.vic==='vc')]],dcol:[['BAN','vklon',{inf:1},m=>!m.cmd&&!m.tech]]},focus:'vkeas',zoom:.8,own:{},
   cap:{AX:g=>all(g,'AX',['vkyor','vklon']),AL:g=>all(g,'AL',['vkeas','vkhed','vkjut'])},capT:'Popoli del Nord: York (Deira) e Londra. Regni d’Occidente: Thetford (Anglia orientale), Hedeby e Jelling (Jutland).',
   breve:['Navi lunghe: dalla foce di un fiume i Vichinghi possono colpire tutto il suo corso.','Danegeld: un regno ricco paga i Vichinghi, e per un round il suo fiume è in pace.','Burh di Alfredo: dal round 4 le città fortificate vicine si aiutano: fino a 3 dadi in più in difesa.'],
   sp:['Navi lunghe: con almeno 1 nave lunga o nave drago alla foce, e nessuna nave nemica, fino a 4 unità vichinghe per ordine partono da una costa amica di quel mare e colpiscono lungo tutto il fiume. Una palizzata nemica ferma le navi: oltre non si passa.','Danegeld: un regno che a fine round ha almeno 6 monete, e un fiume con la foce in mano ai Vichinghi, ne paga 3 alla loro flotta. Nel round dopo nessuna nave risale quel fiume.','Burh di Alfredo: dal round 4, in 8 territori del Wessex e degli Angli, chi difende lancia 1 dado in più per ogni burh vicino ancora presidiato, fino a 3.'],
   set:setup({
    BDA:{vkeas:'12inf 4art 3arm 2mec',vksel:'4inf 1art 1arm',vkjut:'3inf 1art',vkhed:'6inf 3art 2arm 2bun',vksca:'2inf',vkmfr:'2dd 2cr 2tra',vkmka:'1dd'},
    BNO:{vkvik:'3inf 1art 1arm',vkrog:'3inf 1art 1arm',vkhor:'2inf',vksog:'1inf',vkopp:'1inf',vkork:'2inf',vkebr:'1inf',vkdub:'7inf 2art 3arm 2mar',vkmir:'2dd 1cr 2tra',vkmno:'1dd 1tra'},
    BWE:{vkwin:'4inf 1art 2arm',vkwil:'2inf 1art',vksom:'2inf 1mec',vkdev:'2inf',vkken:'3inf 1art',vkmma:'1dd'},
    BAN:{vkber:'2inf',vkyor:'4inf 1art 1arm 1bun',vklin:'3inf 1art',vkmer:'5inf 1art 2arm',vkhwi:'2inf',vklon:'3inf 1art 1bun'},
    BFR:{vkfri:'4inf 2art',vkfia:'4inf 1art',vkneu:'4inf 1art',vkpar:'4inf 1art 2arm 1bun',vkcha:'2inf',vkang:'2inf 1mec',vktur:'2inf 1art',vklot:'5inf 2art 1arm',vksas:'6inf 2art 1mec',vkmbi:'1dd'}})},
  obj:{
   BDA:[['Il regno di York: Deira e Bernicia',g=>all(g,'AX',['vkyor','vkber'])],['Mercanti della costa: Frisia o Fiandre',g=>some(g,'AX',['vkfri','vkfia'])]],
   BNO:[['Il mare in mezzo: Strathclyde e Ulster',g=>all(g,'AX',['vkstr','vkuls'])],['Vigne sulla Loira: Angiò o Turenna',g=>some(g,'AX',['vkang','vktur'])]],
   BWE:[['Un solo regno: Londra e Anglia orientale',g=>all(g,'AL',['vklon','vkeas'])],['I re gallesi rendono omaggio: Galles',g=>held(g,'AL','vkgal')]],
   BAN:[['Pagani fuori da Thetford: Anglia orientale',g=>held(g,'AL','vkeas')],['Dal Humber al Clyde: Deira e Strathclyde',g=>all(g,'AL',['vkyor','vkstr'])]],
   BFR:[['Oltre l’Eider: Hedeby',g=>held(g,'AL','vkhed')],['La marca di Bretagna: Bretagna e Neustria',g=>all(g,'AL',['vkbre','vkneu'])]]}}),
 sera:{d6:[29,{crt:2}],dcol:[28,{}]}};
