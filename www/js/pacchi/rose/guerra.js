// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AL=['EYO','EGL'],AX=['ELA','ETU','EPE'];
export default {
 teatro:{n:'Guerra delle due rose',ord:['EYO','ELA','EGL','ETU','EPE'],no:['par','ftr','tac','bmb','b29','cv','bb','ss'],inv:null,col:['#3d6b78','#21424e'],terra:'#8a8f6c',
  ev:{inverno:null,nebbia:null,calmo:W('Strade asciutte','Nessun evento in questo round.'),tempesta:W('Vento contrario','Nessuna incursione sui convogli in questo round.'),oro:W('Fiera della lana','Ogni casata riceve 2 monete.'),partigiani:W('Banditi nel bosco','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Ballate nelle taverne','La casata più provata riceve 2 medaglie.'),sciopero:W('Pecore malate','Ogni casata perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null,raz:W('Punte d’acciaio','+1 dado agli arcieri lunghi'),pan:W('Armature milanesi','+1 dado a uomini d’arme e cavalieri del re'),ind:W('Armaioli di contea','1 unità in più per ogni fucina'),syn:W('Dazio sulla lana','+2 monete a round')}},
 monumenti:{rslon:'castello',rswar:'castello',rsgwy:'castello',rspem:'castello',rsnth:'castello',rsmid:'castello',rsshr:'castello',rsyor:'cattedrale',rsken:'cattedrale',rslin:'cattedrale',rsnor:'cattedrale',rsnhp:'mulino',rssuf:'mulino',rsess:'mulino'},
 quadro:[860,680,860],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'Guerra delle due rose',d:'Inghilterra, 1455. Due rami della stessa famiglia vogliono la corona. Il re passa di mano in mano, e molti nobili stanno alla finestra.',t:'Partita breve',nat:[...AX,...AL],sides:Object.fromEntries([...AL.map(n=>[n,'AL']),...AX.map(n=>[n,'AX'])]),names:{AL:'Casa di York',AX:'Casa di Lancaster'},vc:{AL:12,AX:15},max:8,du:3,bid:{d6:[['EYO','rssuf',{inf:1}],['EYO','rsher',{inf:2},m=>m.cmd||m.tech],['EYO','rssuf',{inf:2},m=>m.crt],['EYO','rssuf',{inf:1},m=>m.cmd],['ELA','rsoxf',{inf:1},m=>m.cmd&&!m.crt]],dcol:[['EYO','rsshr',{inf:2}],['EYO','rsher',{inf:2}],['EGL','rswri',{inf:2}],['EGL','rscum',{inf:1}],['EYO','rssuf',{inf:1},m=>m.ev||m.tech],['EYO','rssuf',{inf:2,art:1},m=>m.crt],['EGL','rscum',{inf:1},m=>m.crt||m.adv],['EYO','rssuf',{inf:1},m=>m.cmd],['EYO','rssus',{inf:2},m=>m.crt],['EYO','rssuf',{inf:2},m=>m.adv]]},focus:'rswar',zoom:.8,own:{},
   cap:{AL:g=>all(g,'AL',['rswar','rsyor']),AX:g=>all(g,'AX',['rslon','rsshr'])},capT:'Casa di York: Coventry (Warwickshire) e York (Yorkshire). Casa di Lancaster: Londra e Ludlow (Shropshire).',
   breve:['Il re prigioniero: chi ha re Enrico riceve risorse e dadi in più. Se lo tiene a lungo può vincere la guerra.','Warwick, il creatore di re: dal round 2 manda rinforzi a chi non ha il re.','Nobili alla finestra: tre nobili neutrali si uniscono a chi vince una grande battaglia vicino a loro.'],
   sp:['Il re prigioniero: re Enrico segue l’esercito più forte tra il suo territorio e quelli amici vicini. Chi conquista il territorio dove si trova lo cattura. Chi ha il re riceve 2 monete e 2 provviste a round, e lancia 2 dadi in più dove si trova lui. Dal round 3 conta l’incoronazione: chi tiene insieme il re e Londra alla fine di 4 round di fila vince la guerra. Alla Casa di Lancaster, al posto di Londra, bastano i due castelli degli York: Shropshire e Northamptonshire.',
    'Warwick, il creatore di re: sta sempre con chi non ha il re. Dal round 2 manda ogni volta 2 reparti di fanti: nel Kent per York, nel Devon per Lancaster. Se il suo schieramento tiene Calais i reparti sono 3. Se il porto di arrivo è in mano nemica, non sbarca.',
    'Nobili alla finestra: Stanley nel Cheshire, Grey nel Bedfordshire e Mowbray nel Norfolk aspettano di vedere chi vince. Se uno schieramento vince una battaglia contro almeno 4 unità di terra in un territorio confinante, il nobile si unisce a lui con le sue terre e le sue truppe.'],
   set:setup({
    EYO:{rslon:'5inf 2art 2arm 1bun',rsken:'4inf 1art 1arm',rssus:'2inf',rssuf:'2inf',rsnhp:'6inf 2art 2arm',rsshr:'5inf 2art 2arm',rsher:'3inf 1art',rsgla:'3inf 1art',rscal:'3inf 1art',rsdub:'2inf 1mec',rsmta:'1cr 1dd 1tra',rsmir:'1dd 1tra'},
    EGL:{rsmid:'6inf 2art 2arm 1htk',rswri:'5inf 2art 1arm',rscum:'3inf 1mec'},
    ELA:{rswar:'5inf 2art 2arm 1htk',rslan:'2inf 1art',rslin:'3inf',rsnot:'3inf 1art 1arm',rssta:'2inf 1art',rslei:'3inf 1art',rsglo:'3inf 1art',rsoxf:'7inf 2art 2arm',rsess:'2inf',rsham:'2inf 1art',rswil:'2inf',rssom:'2inf 1arm',rsmma:'1dd'},
    ETU:{rspem:'4inf 2art 1arm',rspow:'3inf 1art',rsgwy:'2inf 1bun',rsdev:'3inf 1art',rscor:'1inf',rsmbr:'1dd 1tra'},
    EPE:{rsnth:'4inf 1art 1arm 1mec',rsdur:'3inf 1art',rsyor:'4inf 1art 1arm 1mec',rsmno:'1dd'}})},
  obj:{
   EYO:[['La marca del Galles: Gloucestershire e Powys',g=>all(g,'AL',['rsglo','rspow'])],['Il fratello dell’est: Norfolk o Bedfordshire',g=>some(g,'AL',['rsnor','rsbed'])]],
   EGL:[['Signore del Nord: Yorkshire e Durham',g=>all(g,'AL',['rsyor','rsdur'])],['Il ducato che porta il suo nome: Gloucestershire',g=>held(g,'AL','rsglo')]],
   ELA:[['Ludlow al sacco: Shropshire',g=>held(g,'AX','rsshr')],['La strada per la capitale: Northamptonshire e Bedfordshire',g=>all(g,'AX',['rsnhp','rsbed'])]],
   ETU:[['Tutto il Galles: Glamorgan e Herefordshire',g=>all(g,'AX',['rsgla','rsher'])],['Una porta sul Kent: Sussex o Kent',g=>some(g,'AX',['rssus','rsken'])]],
   EPE:[['Conto aperto con i Neville: Richmondshire',g=>held(g,'AX','rsmid')],['Il confine sicuro: Cumberland e West Riding',g=>all(g,'AX',['rscum','rswri'])]]}}),
 sera:{d6:[3,{adv:4,crt:-1,ev:-4,tech:-5}],dcol:[-5,{adv:-2,crt:-7,cmd:3}]}};
