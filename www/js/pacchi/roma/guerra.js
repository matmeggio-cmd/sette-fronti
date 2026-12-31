// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['QCA','QBA','QGA'],AL=['QRO','QSC'];
export default {
 teatro:{n:'Roma contro Cartagine',ord:['QBA','QGA','QRO','QCA','QSC'],no:['par','cv','ss','ftr','tac','bmb'],inv:null,col:['#2f6f7c','#1a3d49'],
  ev:{inverno:null,calmo:W('Auspici favorevoli','Nessun evento in questo round.'),tempesta:null,nebbia:null,oro:W('Bottino di guerra','Ogni nazione riceve 2 denaro.'),partigiani:W('Briganti sulla strada','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Giochi in onore degli dei','La nazione più provata riceve 2 medaglie.'),sciopero:W('Raccolto scarso','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,raz:W('Corde di tendine','+1 dado alle catapulte'),hvb:null,pan:W('Morsi e selle nuove','+1 dado alla cavalleria pesante'),ind:W('Forni più grandi','1 unità in più per ogni fucina'),syn:W('Miniere d’argento','+2 denaro a round')}},
 quadro:[1010,330,860],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'Roma contro Cartagine',d:'218 a.C.: Annibale è sulle Alpi con gli elefanti. Due famiglie, due città e un solo mare.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Cartagine',AL:'Roma'},vc:{AX:12,AL:12},max:10,goal:10,du:2,tempo:'AL',bid:{d6:[['QBA','rcalp',{inf:2},m=>m.vic==='cap'],['QGA','rcins',{inf:2,arm:1},m=>m.vic==='cap'],['QCA','rcuti',{inf:2,art:1},m=>m.vic==='cap'],['QBA','rcalp',{inf:3,arm:1},m=>m.vic!=='cap'],['QCA','rcuti',{inf:2,art:1},m=>m.vic!=='cap'&&quante(m)<1]],dcol:[['QGA','rcins',{inf:2},m=>m.vic==='cap']]},focus:'rclig',zoom:.8,own:{},
   cap:{AX:g=>held(g,'AX','rcrom')||['rcpla','rcetr','rccap','rctar','rcsir'].filter(i=>held(g,'AX',i)).length>1,AL:g=>held(g,'AL','rccar')||all(g,'AL',['rcnov','rcsag','rccir'])},capT:'Cartagine: Roma, oppure due città tra Piacenza, Arezzo, Capua, Taranto e Siracusa. Roma: Cartagine, oppure Nuova Cartagine, Sagunto e Cirta insieme.',
   sp:['Le Alpi: non ci passano strade. A ogni nuovo round chi si trova lassù perde nella neve 1 unità ogni 3. Ma chi attacca scendendo dalle Alpi lancia 3 dadi in più.','Alleati incerti: la fiducia degli Italici in Roma parte da 2 e può arrivare a 3. In Italia e in Sicilia ogni battaglia persa da Roma con almeno 2 unità la abbassa di 1, ogni battaglia vinta la rialza. A zero una città del sud passa ad Annibale. Chi ha almeno 4 unità di guarnigione resta fedele.','Cavalleria numida: chi controlla Cirta lancia 2 dadi in più nelle battaglie di terra in cui ha più cavalleria del nemico.'],
   set:setup({
    QBA:{rcalp:'8inf 3mec 3arm 1htk',rcnar:'2inf',rcile:'2inf 1mec',rcnov:'2inf 1art 1arm',rcsag:'2inf 1art',rcgad:'2inf',rccst:'2inf 1mec',rcbae:'2dd 1tra'},
    QGA:{rcins:'5inf 1arm 1mec',rcboi:'4inf 1arm',rclig:'2inf',rcrod:'2inf 1mec',rcalp:'2inf'},
    QCA:{rccar:'2inf 1art 1htk 1mec',rcuti:'2inf 1art',rchad:'2inf 1arm',rccir:'1inf 2mec',rczam:'1inf 1mec',rclep:'1inf',rcico:'1inf',rcbal:'2inf',rcafr:'2dd 1cr 4tra',rcnum:'1dd'},
    QRO:{rcrom:'4inf 1art 1arm',rcpla:'4inf 1art 1arm 1bun',rcven:'2inf 1mec',rcpic:'3inf 1art',rcsam:'1inf',rccap:'2inf',rcapu:'1inf',rctar:'2inf 1bun',rcluc:'1inf',rcbru:'1inf',rcsar:'2inf',rclil:'3inf 1art 1mar',rcmes:'1inf',rcsir:'2inf 1bun',rcapo:'2inf',rctir:'1dd 2cr 1tra',rcion:'1cr'},
    QSC:{rcetr:'3inf 1art 1arm',rctau:'3inf 1mec',rcmas:'4inf 1art 1mec 1arm',rcemp:'4inf 1art 1mec 1bun',rclgu:'1dd 1cr 2tra'}})},
  obj:{
   QCA:[['Le isole perdute: Sardegna o Lilibeo',g=>some(g,'AX',['rcsar','rclil'])],['La città di Archimede: Siracusa',g=>held(g,'AX','rcsir')]],
   QBA:[['Tutta l’Iberia sul mare: Emporion e Sagunto',g=>all(g,'AX',['rcemp','rcsag'])],['Oltre il Rubicone: Capua o Apulia',g=>some(g,'AX',['rccap','rcapu'])]],
   QGA:[['Il Po è nostro: Piacenza e Taurasia',g=>all(g,'AX',['rcpla','rctau'])],['Come ai tempi di Brenno: Etruria o Roma',g=>some(g,'AX',['rcetr','rcrom'])]],
   QRO:[['Nessun Gallo a sud del Po: Piacenza e Felsina',g=>all(g,'AL',['rcpla','rcboi'])],['Le città fedeli: Capua, Taranto e Siracusa',g=>all(g,'AL',['rccap','rctar','rcsir'])]],
   QSC:[['La base dei Barca: Nuova Cartagine o Sagunto',g=>some(g,'AL',['rcnov','rcsag'])],['Sbarco in Africa: Utica o Adrumeto',g=>some(g,'AL',['rcuti','rchad'])]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
