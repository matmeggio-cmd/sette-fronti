// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['DPR','DBA'],AL=['DRE','DLO'];
export default {
 teatro:{n:'Guerra franco-prussiana',ord:['DRE','DPR','DLO','DBA'],strade:false,no:['ftr','tac','bmb','par','ss','cv'],inv:null,col:['#33606e','#1c3a45'],terra:'#8d8a68',monumenti:{fppar:'arco',fpstr:'cattedrale',fpmet:'cattedrale',fpcha:'cattedrale',fpcht:'cattedrale',fpcol:'cattedrale',fpber:'colonne',fpmon:'palazzo',fpver:'mura',fpbel:'mura',fpami:'mulino'},
  ev:{calmo:W('Bivacchi tranquilli','Nessun effetto particolare.'),inverno:null,tempesta:W('Mareggiata sulla Manica','Nessuna incursione sui convogli in questo round.'),nebbia:null,oro:W('Prestito di guerra','Tutte le nazioni ricevono 2 denaro.'),partigiani:W('Un ponte saltato in aria','Le ferrovie di un territorio occupato sono ferme per questo round.'),fervore:W('Canti alla stazione','La nazione più provata riceve 2 medaglie.'),sciopero:W('Raccolto magro','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Granate a percussione','+1 dado ai cannoni'),pan:W('Cavalli freschi','+1 dado a corazzieri e Guardia'),ind:W('Forniture di Stato','1 unità in più per ogni arsenale'),syn:W('Carta moneta','2 denaro in più a round')}},
 lessico:{it:{petrolio:'denaro'},en:{oil:'gold'},es:{'petróleo':'dinero'}},
 quadro:[930,860,900],
 scen:({setup,all,some,held})=>({
  scen:{n:'Guerra franco-prussiana',d:'Luglio 1870: per un telegramma la Francia dichiara guerra alla Prussia. I treni tedeschi corrono verso il Reno, e in sei mesi cambiano un impero, una repubblica e la carta d’Europa.',t:'Partita completa',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Alleanza tedesca',AL:'Francia'},vc:{AX:23,AL:23},max:10,goal:20,tempo:'AL',du:3,bid:{d6:[],dcol:[]},focus:'fpnan',zoom:.95,own:{},
   cap:{AX:g=>all(g,'AX',['fppar','fporl']),AL:g=>all(g,'AL',['fpfra','fpcol'])},capT:'Alleanza tedesca: Parigi e Orléans. Francia: Francoforte e Colonia.',
   sp:['Le fortezze di Parigi, Metz e Belfort: chi le difende lancia 4 dadi in più. Se il nemico tiene almeno 3 territori vicini, la fortezza è assediata: non rende nulla, non riceve truppe nuove e, a ogni round, 2 unità di terra si arrendono per fame.','I nodi ferroviari sono 6: Strasburgo, Nancy, Châlons, Orléans, Digione e Francoforte. Nei round pari ognuno porta 1 fanteria a chi lo controlla, se una strada di territori amici lo unisce a una capitale. Nel primo round la Francia si mobilita in disordine: 2 ordini in meno per nazione.','La Repubblica: quando la Francia ha perso 2 città tra Strasburgo, Metz, Sedan e Parigi, l’Impero cade ma la guerra continua. 3 fanterie accorrono a Tours, a Lione e a Lilla, e ogni nazione francese perde fino a 6 punti di stress.'],
   set:setup({
    DPR:{fpsaa:'3inf 1art',fptre:'7inf 4art 1mec 2arm',fpcol:'5inf 2art 1mec',fpfra:'6inf 2art 1mec 1htk',fpwes:'3inf 1art',fphan:'3inf 1art',fpham:'3inf 1bun',fpmec:'1inf',fpmag:'2inf 1art',fpber:'4inf 1art 1arm 1htk',fpsas:'5inf 2art 1mec',fpshe:'1cr 1dd',fpsba:'1dd 1tra'},
    DBA:{fppal:'6inf 3art 1mec 1arm',fpbad:'5inf 2art 1mec',fpwur:'3inf 1art 1mec',fpnor:'3inf 1art',fpmon:'3inf 1art'},
    DRE:{fpmet:'6inf 2art 1mec 1arm 1htk',fpstr:'5inf 2art 1mec',fpbel:'2inf 1bun',fpnan:'2inf 1art 1arm',fpvos:'1inf',fpver:'1inf 1bun',fpsed:'1inf',fpcha:'4inf 2art 1mec',fpsoi:'1inf',fplan:'1inf',fppar:'4inf 1art 1htk 1bun'},
    DLO:{fplil:'2inf 1art',fpami:'1inf',fprou:'1inf',fpcae:'2mar',fplem:'1inf',fpcht:'1inf',fporl:'2inf 1art',fptou:'2inf 1art',fpbou:'1inf',fpnev:'1inf',fpdig:'1inf',fpbes:'2inf',fplio:'2inf 1art',fpsma:'1cr 1dd',fpsno:'1bb 1dd'}})},
  obj:{
   DPR:[['La trappola sulla Mosa: Sedan e Verdun',g=>all(g,'AX',['fpsed','fpver'])],['Fino al mare: Amiens o Rouen',g=>some(g,'AX',['fpami','fprou'])]],
   DBA:[['Le due rive del Reno: Strasburgo e Belfort',g=>all(g,'AX',['fpstr','fpbel'])],['La strada per Orléans: Langres e Orléans',g=>all(g,'AX',['fplan','fporl'])]],
   DRE:[['Oltre il confine: Saarbrücken o Palatinato',g=>some(g,'AL',['fpsaa','fppal'])],['La Lorena resta francese: Metz e Nancy',g=>g.round>5&&all(g,'AL',['fpmet','fpnan'])]],
   DLO:[['Dividere la Germania: Baden o Württemberg',g=>some(g,'AL',['fpbad','fpwur'])],['Una spiaggia nemica: Hannover o Amburgo',g=>some(g,'AL',['fphan','fpham'])]]}}),
 sera:{d6:[18,{}],dcol:[18,{}]}};
