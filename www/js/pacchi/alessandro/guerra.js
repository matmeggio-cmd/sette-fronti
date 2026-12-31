// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['XMA','XGR'],AL=['XPE','XSA','XIN'];
export default {
 teatro:{n:'Alessandro Magno',ord:['XMA','XSA','XGR','XPE','XIN'],no:['par','cv','ss','ftr','tac','bmb'],inv:null,scena:'oriente',col:['#2c7480','#17414f'],
  monumenti:{aepel:'colonne',aeate:'acropoli',aespa:'colonne',aetes:'tempio',aetra:'mura',aemit:'faro',aerod:'faro',aeali:'mura',aesar:'tempio',aecip:'tempio',aetir:'mura',aemen:'piramide',aeteb:'piramide',aebab:'ziggurat',aesus:'ziggurat',aeper:'colonne',aeecb:'mura',aebat:'mura',aeprp:'monte',aearm:'monte'},
  ev:{inverno:null,calmo:W('Auspici favorevoli','Nessun evento in questo round.'),tempesta:null,nebbia:null,oro:W('Bottino di guerra','Ogni nazione riceve 2 denaro.'),partigiani:W('Briganti sulla strada','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Giochi in onore degli dei','La nazione più provata riceve 2 medaglie.'),sciopero:W('Raccolto scarso','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,raz:W('Corde di tendine','+1 dado alle catapulte'),hvb:null,pan:W('Morsi e selle nuove','+1 dado alla cavalleria pesante'),ind:W('Forni più grandi','1 unità in più per ogni fucina'),syn:W('Zecche del re','+2 denaro a round')}},
 vesti:{htk:['Elefanti e carri','elefante o carro falcato','elefanti o carri falcati','lenti, ma quasi inarrestabili','elefante']},
 quadro:[20,60,1000],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'Alessandro Magno',d:'334 a.C.: un re di poco più di vent’anni passa in Asia con un piccolo esercito. Davanti ha l’impero più grande del mondo.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Macedonia',AL:'Persia'},vc:{AX:9,AL:15},max:10,goal:7,du:2,tempo:'AL',bid:{d6:[['XMA','aetra',{inf:2,arm:1},m=>m.vic==='cap']],dcol:[['XMA','aetra',{inf:2,arm:2},()=>1],['XGR','aeaby',{inf:2,art:1},()=>1]]},focus:'aesar',zoom:.9,
   cap:{AX:g=>some(g,'AX',['aemen','aebab','aesus','aeper']),AL:g=>held(g,'AL','aepel')||all(g,'AL',['aeate','aemit'])},capT:'Macedonia: una capitale tra Menfi, Babilonia, Susa e Persepoli. Persia: Pella, oppure Atene e Mitilene insieme.',
   sp:['Il re in persona: Alessandro cavalca dove la cavalleria pesante macedone è più numerosa, con almeno 2 squadroni. Nella sua battaglia lancia 3 dadi in più. Se la perde è ferito: per tutto il round dopo non combatte, e la Macedonia riceve 2 punti di stress.','Le capitali del Gran Re: chi strappa al nemico Pella, Sardi, Menfi, Babilonia, Susa, Persepoli o Battra apre il suo tesoro, 6 denaro una volta sola. E se la tiene, al round dopo si arrendono i territori nemici confinanti con meno di 2 unità.','Vincere il mare da terra: la flotta persiana vive dei porti di Alicarnasso, Cipro e Tiro. Per ogni porto perduto lancia 1 dado in meno nelle battaglie del Mediterraneo. Se li perde tutti e tre, a ogni round 2 sue navi tornano a casa.'],
   set:setup({
    XMA:{aepel:'3inf 1art',aetra:'9inf 2art 6arm 2mec',aeege:'3dd 1cr 5tra'},
    XGR:{aeaby:'8inf 2art 3mec 2arm',aeate:'4inf 1art 1bun',aetes:'2inf 1mec',aemit:'2inf',aeion:'1dd'},
    XSA:{aesar:'3inf 1art 1mec 1bun',aedas:'3inf 2mec 1arm',aeali:'3inf 1art 1bun',aegor:'1inf',aecap:'1inf 1mec',aecil:'1inf',aerod:'2inf',aecip:'2inf',aetir:'2inf 1bun',aecpr:'3dd 1cr 1tra',aecrt:'1dd 1tra'},
    XPE:{aesir:'2inf',aegaz:'1inf 1bun',aemen:'2inf',aeteb:'1inf',aetap:'1inf',aearm:'1inf 1mec',aegau:'1inf 1mec',aebab:'4inf 1htk 1arm 1mec',aesus:'3inf 1mec',aeper:'3inf 1arm 1bun',aeecb:'2inf 1mec',aeatr:'1mec',aeirc:'1inf',aepar:'1mec',aecar:'1inf',aeged:'1inf',aeari:'1inf',aeara:'1inf',aebat:'2inf 2mec 1arm',aeprp:'1inf',aesog:'1mec',aegol:'1dd 1tra'},
    XIN:{aeida:'3inf 2htk 1mec',aecat:'2inf',aemal:'2inf',aepat:'2inf 1htk',aebab:'2inf 1htk 1mec',aeeri:'2tra'}})},
  obj:{
   XMA:[['Il figlio di Ammone: Menfi',g=>held(g,'AX','aemen')],['Il trono del Gran Re: Susa o Persepoli',g=>some(g,'AX',['aesus','aeper'])]],
   XGR:[['Liberare i Greci d’Asia: Sardi e Alicarnasso',g=>all(g,'AX',['aesar','aeali'])],['Le basi della flotta: Tiro e Cipro',g=>all(g,'AX',['aetir','aecip'])]],
   XPE:[['La Via Regia resta aperta: Gordio e Tapsaco',g=>all(g,'AL',['aegor','aetap'])],['Il granaio dell’impero: Menfi e Gaza',g=>all(g,'AL',['aemen','aegaz'])]],
   XSA:[['La guerra in Grecia: Mitilene o Atene',g=>some(g,'AL',['aemit','aeate'])],['Ributtarli in mare: Abido',g=>held(g,'AL','aeaby')]],
   XIN:[['Oltre il fiume: Taxila',g=>held(g,'AL','aetax')],['Alleati del Gran Re: Battria e Paropamiso',g=>all(g,'AL',['aebat','aeprp'])]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
