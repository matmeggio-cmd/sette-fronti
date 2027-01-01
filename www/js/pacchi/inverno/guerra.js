// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['APL','AKA'],AL=['AIS','ANO'];
export default {
 teatro:{n:'Guerra d’inverno',ord:['APL','AIS','AKA','ANO'],no:['bb','cv','tac','par'],dal:{htk:4},inv:{who:AL,foto:'wfsuo'},res:'AX',col:['#3c6474','#22404c'],terra:'#8f9a94',
  ev:{calmo:W('Neve che cade','Nessun effetto particolare.'),inverno:W('Quaranta sotto zero','In ogni battaglia di terra l’Unione Sovietica lancia 3 dadi in meno.'),tempesta:W('Mare di lastre','Nessuna incursione sui convogli in questo round.'),nebbia:W('Notte polare','Gli aerei possono muoversi di una sola regione.'),oro:W('Cisterne dalla ferrovia','Ogni nazione riceve 2 petrolio.'),partigiani:W('Pattuglie sugli sci','Le ferrovie di un territorio in mano sovietica sono fuori uso per questo round.'),fervore:W('Posta dal fronte','La nazione più provata riceve 2 medaglie.'),sciopero:W('Pane gelato','Ogni nazione perde 1 provvista.')},
  tech:{jet:W('Motori al caldo','+1 dado ai caccia'),sub:null,hvb:null,raz:W('Tiro preparato','+1 dado all’artiglieria'),pan:W('Carri dipinti di bianco','+1 dado ai carri armati'),ind:W('Turni di notte','1 unità in più per ogni fabbrica'),syn:W('Legna al posto della benzina','+2 petrolio a round')}},
 quadro:[620,930,860],
 scen:({setup,all,some,held})=>({
  scen:{n:'Guerra d’inverno',d:'30 novembre 1939: l’Armata Rossa attacca la Finlandia senza dichiarare guerra. Ha molti più uomini, carri e aerei. Ma le strade sono poche, la notte è lunga e la neve è alta un metro.',t:'Partita completa',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Unione Sovietica',AL:'Finlandia'},vc:{AX:12,AL:15},max:9,goal:10,tempo:'AL',du:2,bid:{d6:[['AIS','wfvii',{inf:1},m=>!m.ev],['APL','wflen',{inf:2},m=>m.ev]],dcol:[['AIS','wfmuo',{inf:1},m=>!m.ev&&m.vic!=='cap'],['ANO','wfsor',{inf:1},m=>!m.ev&&m.vic!=='cap'],['APL','wflen',{inf:2},m=>m.ev],['APL','wflen',{inf:1},m=>m.ev&&!m.cmd&&m.vic==='cap']]},focus:'wfvii',zoom:.9,own:{},
   cap:{AX:g=>all(g,'AX',['wfvii','wfkak','wfsor']),AL:g=>all(g,'AL',['wfpek','wfmur'])},capT:'Unione Sovietica: Viipuri, Käkisalmi e Sortavala. Finlandia: Petrozavodsk e Murmansk, oppure resistere fino alla fine.',
   sp:['La linea Mannerheim ha tre settori: Summa, Muolaa e Taipale. Chi li difende lancia 4 dadi in più. Ogni attacco sovietico con almeno 3 artiglierie toglie 1 dado a quel settore, per sempre.','Le strade nella foresta: a Salmi, Tolvajärvi, Ilomantsi, Lieksa, Kuhmo, Suomussalmi e Salla combattono al massimo 5 unità sovietiche di terra. Se la colonna è più lunga, le altre restano in coda e la Finlandia lancia 2 dadi in più.','Dal round 4 il mare e il Ladoga gelano lungo le rive. Si può passare sul ghiaccio, con 4 unità per ordine, tra Terijoki e Viipuri, tra Summa e Kotka, tra Rautu e Käkisalmi, tra Salmi e Sortavala. Chi attacca solo dal ghiaccio lancia 2 dadi in meno.'],
   set:setup({
    APL:{wflen:'12inf 5art 4arm 2ftr 2bmb',wfvol:'5inf 2art',wfsgf:'1cr 2dd 1ss 1tra'},
    AKA:{wfolo:'7inf 2art 1arm',wfpek:'6inf 2art 1ftr',wfreb:'4inf 1art',wfuch:'7inf 2art 1arm',wfkem:'2inf',wfkan:'5inf 1art 1arm',wfmur:'4inf 1art 1ftr',wfsar:'2dd'},
    AIS:{wfter:'2inf',wfrau:'2inf',wfsum:'6inf 2art 2bun',wfmuo:'5inf 1art 2bun',wftai:'5inf 1art 2bun',wfvii:'5inf 2art 1arm',wfkak:'2inf',wfkot:'1inf',wfmik:'2inf',wfhel:'3inf 1ftr',wftam:'1inf',wftur:'1inf',wfsbo:'1cr 1ss'},
    ANO:{wfsor:'4inf 1art 1mec',wfsal:'1inf',wftol:'2inf',wfilo:'2inf',wflie:'1inf',wfkuh:'1inf',wfsuo:'2inf',wfjoe:'2inf 1mec',wfkaj:'2inf 2mec',wfkuo:'1inf',wfvaa:'1inf',wfoul:'3inf 1art',wfrov:'2inf 1mec',wfsla:'1inf',wfpet:'1inf'}})},
  obj:{
   APL:[['Il porto sul golfo: Viipuri',g=>held(g,'AX','wfvii')],['Le due ali della linea: Summa e Taipale',g=>all(g,'AX',['wfsum','wftai'])]],
   AKA:[['Tagliare in due il paese: Kajaani o Oulu',g=>some(g,'AX',['wfkaj','wfoul'])],['La riva nord del Ladoga: Salmi e Sortavala',g=>all(g,'AX',['wfsal','wfsor'])]],
   AIS:[['La linea tiene: Summa, Muolaa e Taipale',g=>g.round>3&&all(g,'AL',['wfsum','wfmuo','wftai'])],['Città al sicuro: Viipuri e Käkisalmi',g=>g.round>5&&all(g,'AL',['wfvii','wfkak'])]],
   ANO:[['Nessuno passa: Suomussalmi e Kuhmo',g=>g.round>2&&all(g,'AL',['wfsuo','wfkuh'])],['Oltre il confine: Reboly o Uchta',g=>some(g,'AL',['wfreb','wfuch'])]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
