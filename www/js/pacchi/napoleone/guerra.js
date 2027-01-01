// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['ZFR'],AL=['ZUK','ZAU','ZRU','ZPR'];
export default {
 teatro:{n:'Napoleone',ord:['ZFR','ZUK','ZAU','ZRU','ZPR'],strade:true,no:['ftr','tac','bmb','par','ss','cv'],inv:{who:['ZRU'],w:['ZRU'],nor:1,foto:'npmos'},col:['#33606e','#1c3a45'],terra:'#8d8a68',
  ev:{calmo:W('Quartieri tranquilli','Nessun effetto particolare.'),inverno:W('Inverno russo','Chi combatte contro la Russia nelle sue terre del nord lancia 3 dadi in meno.'),tempesta:W('Burrasche sull’Atlantico','Nessuna incursione sui convogli in questo round.'),nebbia:null,oro:W('Prestito dei banchieri','Tutte le nazioni ricevono 2 denaro.'),partigiani:W('Ponti bruciati','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Inno al bivacco','La nazione più provata riceve 2 medaglie.'),sciopero:W('Raccolto magro','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Artiglieria a cavallo','+1 dado ai cannoni'),pan:W('Rimonta dei cavalli','+1 dado a cavalleria pesante e Guardia'),ind:W('Forniture di Stato','1 unità in più per ogni arsenale'),syn:W('Carta moneta','2 denaro in più a round')}},
 quadro:[930,640,900],
 scen:({setup,all,some,held})=>({
  scen:{n:'Napoleone',d:'Un uomo contro quattro potenze. Da Lisbona a Mosca, l’Europa cambia padrone a passo di marcia.',t:'Partita completa',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Francia',AL:'Coalizione'},vc:{AX:20,AL:30},max:10,goal:13,du:3,bid:{d6:[['ZAU','npboe',{inf:1},m=>m.ev||m.tech],['ZAU','npvie',{inf:1},m=>m.ev],['ZFR','npren',{inf:2},m=>m.obj&&m.adv]],dcol:[['ZFR','npren',{inf:5,art:2}],['ZFR','npbav',{inf:1,art:1},m=>m.crt],['ZFR','npren',{inf:2,art:1},m=>m.obj],['ZFR','npmil',{inf:2},m=>m.adv],['ZAU','npvie',{inf:4,art:1},m=>m.cmd],['ZRU','npkie',{inf:3,art:1,mec:1},m=>m.cmd],['ZAU','npvie',{inf:1},m=>m.tech],['ZRU','npmin',{inf:2},m=>m.adv&&m.ev]]},focus:'npbav',zoom:.85,own:{},
   peace:{ZPR:3},tri:{ZPR:['npdan','npmor']},
   cap:{AX:g=>all(g,'AX',['npvie','npber']),AL:g=>all(g,'AL',['npmil','npren'])},capT:'Francia: Vienna e Berlino. Coalizione: Alsazia-Renania e Lombardia-Piemonte.',
   sp:['L’imperatore: a ogni round, nella prima battaglia di terra in cui combatte la Guardia francese, la Francia lancia 3 dadi in più. Se la perde, riceve 2 punti di stress.','Blocco continentale: ogni porto aperto al commercio britannico rende 1 risorsa a round al Regno Unito. I porti sono 10, e quelli della Francia sono chiusi.','Guerriglia: dal round 3, un territorio spagnolo o portoghese occupato dalla Francia insorge se ci sono meno di 3 sue unità di terra. Non rende nulla, non riceve truppe nuove, e chi lo attacca lancia 2 dadi in più.','La Prussia resta neutrale fino al round 3. Entra prima se la Francia prende la Danimarca o la Moravia, o se le dichiara guerra.'],
   set:setup({
    ZFR:{nppar:'4inf 1art 1htk',npbel:'3inf 1art',npgua:'2inf',nplio:'3inf 1art',npren:'11inf 6art 2mec 3arm 2htk',npola:'2inf 1art',nphan:'4inf 2art 1mec',npbav:'6inf 3art 1mec 1arm',npmil:'7inf 3art 1mec 1arm',nptos:'4inf 2art',npmad:'3inf 1art',npcat:'2inf',npand:'2inf 1art',npstr:'1bb 2cr 1dd',npsoc:'1cr 1dd 1tra'},
    ZUK:{nplon:'3inf 1art 1mar',npsco:'1inf',nppor:'3inf 1art',npnap:'2inf 1art',npsic:'1inf 1mar',npsma:'1cr 1dd 1tra',npsat:'1cr 1tra',npsnd:'1cr',npsbi:'1bb 1cr',npsio:'1cr 1dd 1tra'},
    ZAU:{npvie:'4inf 2art 1htk',npboe:'4inf 2art 1mec',npmor:'2inf 1art',nptir:'3inf 1art',npven:'5inf 2art',npill:'1inf',npung:'2inf 1mec',npgal:'1inf',npsad:'1dd'},
    ZRU:{npkie:'4inf 1art 1mec',npmin:'3inf 1art 1mec',nplit:'3inf 1art',nppie:'2inf 1art 1htk',npmos:'2inf 1art',npsmo:'1inf',npode:'2inf 1mec',npsbl:'1cr 1dd 1tra',npsne:'1dd'},
    ZPR:{npber:'4inf 2art 1arm',npsas:'4inf 1art 1mec',npsle:'2inf 1art',npvar:'2inf 1mec',npkon:'2inf'}})},
  obj:{
   ZFR:[['La strada di Vienna: Tirolo-Salisburgo o Vienna',g=>some(g,'AX',['nptir','npvie'])],['Tutta l’Italia: Veneto e Regno di Napoli',g=>all(g,'AX',['npven','npnap'])],['Il ducato di Varsavia: Varsavia-Posnania o Slesia',g=>some(g,'AX',['npvar','npsle'])],['Blocco al nord: Hannover e Danimarca',g=>all(g,'AX',['nphan','npdan'])]],
   ZUK:[['Una porta sul continente: Belgio o Olanda',g=>some(g,'AL',['npbel','npola'])],['La Spagna libera: Castiglia e Andalusia',g=>all(g,'AL',['npmad','npand'])]],
   ZAU:[['Di nuovo a Milano: Lombardia-Piemonte',g=>held(g,'AL','npmil')],['Rivincita sul Danubio: Baviera-Svevia',g=>held(g,'AL','npbav')]],
   ZRU:[['Lo zar sul Danubio: Valacchia-Moldavia e Rumelia',g=>all(g,'AL',['npval','npcos'])],['I cosacchi sul Reno: Alsazia-Renania o Olanda',g=>some(g,'AL',['npren','npola'])]],
   ZPR:[['Il premio promesso: Hannover',g=>held(g,'AL','nphan')],['La battaglia delle nazioni: Sassonia e Boemia',g=>all(g,'AL',['npsas','npboe'])]]}}),
 sera:{d6:[18,{adv:-2,crt:-4,ev:4,cmd:2}],dcol:[6,{crt:-3,obj:-3,tech:3,cmd:-6}]}};
