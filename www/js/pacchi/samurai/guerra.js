// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['JTY','JMO','JSH'],AL=['JTO','JDA'];
export default {
 teatro:{n:'Giappone dei samurai',ord:['JTY','JTO','JMO','JDA','JSH'],no:['par','ftr','tac','bmb','b29','cv','bb','ss'],inv:null,scena:'giappone',col:['#3f6f78','#234650'],terra:'#93906c',
  ev:{inverno:null,nebbia:null,calmo:W('Cielo sereno','Nessun evento in questo round.'),tempesta:W('Tifone','Nessuna incursione sui convogli in questo round.'),oro:W('Buon raccolto','Ogni clan vende il riso in più e riceve 2 monete.'),partigiani:W('Leghe di contadini','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Cerimonia del tè','Il clan più provato riceve 2 medaglie.'),sciopero:W('Riso bagnato','Ogni clan perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Salve a rotazione','+1 dado alle armi da fuoco'),pan:W('Corazze a prova di palla','+1 dado ai samurai e alla guardia'),ind:W('Fonderie di quartiere','1 unità in più per ogni fucina'),syn:W('Nuove miniere d’argento','+2 monete a round')}},
 monumenti:{sjset:'castellojp',sjmus:'castellojp',sjhig:'castellojp',sjowa:'castellojp',sjued:'castellojp',sjaiz:'castellojp',sjyam:'pagoda',sjyat:'pagoda',sjise:'torii',sjizu:'torii',sjaki:'torii',sjsur:'monte',sjkai:'monte'},
 quadro:[960,560,900],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'Giappone dei samurai',d:'Autunno 1600. Due eserciti di samurai si contendono il Giappone, e qualche signore non ha ancora deciso da che parte stare.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Esercito dell’Ovest',AL:'Esercito dell’Est'},vc:{AX:11,AL:11},max:10,du:2,bid:{d6:[['JTY','sjset',{inf:1},m=>!m.cmd],['JTY','sjomi',{inf:1},m=>!m.cmd],['JTO','sjowa',{arm:2,art:1},m=>m.cmd&&!m.crt]],dcol:[['JTY','sjset',{inf:2},m=>!m.cmd],['JTO','sjowa',{arm:2,art:1},m=>m.cmd]]},focus:'sjomi',zoom:.8,own:{},
   cap:{AX:g=>all(g,'AX',['sjowa','sjmus']),AL:g=>all(g,'AL',['sjomi','sjset'])},capT:'Esercito dell’Ovest: Kiyosu (Owari) ed Edo (Musashi). Esercito dell’Est: Sawayama (Omi) e Osaka (Settsu).',
   breve:['Onore e tradimenti: chi ha meno onore può perdere un clan, che passa al nemico. L’onore si vince nei grandi castelli.','Grandi castelli: in 10 province chi difende lancia dadi in più, ma dopo due assalti le mura cedono.','Strada del Tokaido: tra Edo e Kyoto le truppe avanzano di 2 tappe con un ordine solo.'],
   sp:['Onore e tradimenti: ogni grande castello preso, e ogni assalto respinto da un grande castello, vale 1 punto d’onore. All’inizio dei round 3, 5, 7 e 9 lo schieramento con meno onore può perdere un clan incerto, che passa al nemico con le sue truppe. Un clan incerto resta fedele se nella sua provincia ci sono almeno 4 unità di terra.','Grandi castelli: in 10 province chi difende lancia 4 dadi in più al primo assalto e 2 al secondo. Poi le mura cedono. Se passa un round senza assalti, le mura tornano intere.','Strada del Tokaido: tra Edo e Kyoto fino a 4 unità di terra per ordine avanzano di 2 tappe, anche in una provincia nemica, se la tappa in mezzo è amica e senza nemici.'],
   set:setup({
    JTY:{sjset:'4inf 2art 2arm 1bun',sjyam:'3inf 1art',sjomi:'6inf 2art 2arm 1htk',sjmin:'5inf 2art 1arm 1bun',sjech:'4inf 1art',sjhar:'3inf',sjyat:'2inf',sjbiz:'4inf 1art 1arm',sjawa:'2inf',sjued:'3inf 1art 1bun',sjaiz:'6inf 2art 2arm 1mec 1bun',sjmos:'1cr 1dd'},
    JMO:{sjaki:'4inf 1art 1arm',sjnag:'2inf',sjizu:'2inf',sjina:'3inf 1art',sjchi:'3inf 1art',sjtos:'3inf 1mec',sjmse:'1cr 2dd 1tra'},
    JSH:{sjsat:'4inf 2art 1arm',sjhyu:'4inf 1art 1mec',sjhiz:'3inf 1art',sjmsa:'1cr 1dd'},
    JTO:{sjmus:'5inf 2art 3arm 1htk',sjsag:'2inf',sjsur:'3inf 1art 1arm',sjmik:'3inf 1mec',sjowa:'4inf 2art 1arm 1bun',sjkai:'2inf 1mec',sjshn:'3inf 1arm',sjsmt:'3inf 1art 1arm',sjkaz:'1inf',sjhit:'2inf 1mec',sjkag:'2inf 1arm',sjise:'2inf',sjtan:'2inf 1bun',sjhig:'4inf 1art 1arm 1bun',sjbun:'3inf 1art',sjiyo:'3inf 1art',sjmsg:'1cr 1dd'},
    JDA:{sjmiy:'4inf 2art 2mec',sjdew:'4inf 1art 1arm',sjnan:'2inf',sjego:'3inf',sjmka:'1dd'}})},
  obj:{
   JTY:[['La strada per l’Est: Owari e Ise',g=>all(g,'AX',['sjowa','sjise'])],['Il castello di Tanabe: Tango',g=>held(g,'AX','sjtan')]],
   JMO:[['Le due rive del Mare Interno: Iyo e Awa',g=>all(g,'AX',['sjiyo','sjawa'])],['Porta di Kyushu: Bungo',g=>held(g,'AX','sjbun')]],
   JSH:[['Tutta Kyushu: Higo e Bungo',g=>all(g,'AX',['sjhig','sjbun'])],['Mercanti di Hakata: Hizen e Chikuzen',g=>all(g,'AX',['sjhiz','sjchi'])]],
   JTO:[['Fino a Sekigahara: Mino',g=>held(g,'AL','sjmin')],['La via dei monti: Ueda e Shinano',g=>all(g,'AL',['sjued','sjshn'])]],
   JDA:[['Conto aperto con gli Uesugi: Aizu',g=>held(g,'AL','sjaiz')],['Il nord unito: Dewa, Echigo e Hitachi',g=>all(g,'AL',['sjdew','sjego','sjhit'])]]}}),
 sera:{d6:[-1,{ev:-2,tech:-2,cmd:4}],dcol:[-3,{tech:-1,cmd:3,crt:1}]}};
