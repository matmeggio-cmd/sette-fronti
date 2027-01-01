// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['FOR','FOM'],AL=['FEL','FNA','FUO'];
export default {
 teatro:{n:'Terre di Aurenda',ord:['FOM','FOR','FNA','FUO','FEL'],no:['par','cv','bb'],inv:null,col:['#2b5f6c','#173842'],terra:'#8d8465',
  ev:{inverno:null,calmo:W('Cielo sereno','Nessun evento in questo round.'),tempesta:null,nebbia:W('Nebbia stregata','Le creature volanti possono muoversi di una sola regione.'),oro:W('Pioggia di stelle','Ogni nazione riceve 2 mana.'),partigiani:W('Radici sulla strada','Le strade di un territorio occupato sono chiuse per questo round.'),fervore:W('Canto intorno al fuoco','La nazione più provata riceve 2 medaglie.'),sciopero:W('Topi nei granai','Ogni nazione perde 1 provvista.')},
  tech:{jet:W('Selle leggere','+1 dado ai grifoni'),sub:W('Scaglie di ferro','+1 dado ai serpenti marini'),raz:W('Dardi infuocati','+1 dado alle baliste'),hvb:W('Briglie runiche','+1 dado a draghi e viverne'),pan:W('Corazze da bestia','+1 dado alle bestie corazzate'),ind:W('Mantici a vento','1 unità in più per ogni fucina'),syn:W('Pozzi di mana','+2 mana a round')}},
 quadro:[1050,600,760],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'Terre di Aurenda',d:'Elfi, nani e uomini contro orchi e ombre. In mezzo dorme un drago, e non dormirà a lungo.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Corona di Cenere',AL:'Patto dell’Alba'},vc:{AX:9,AL:9},max:10,du:2,bid:{d6:[['FOR','fyzan',{inf:2},m=>!m.cmd],['FOM','fyneb',{inf:1},m=>!quante(m)],['FOR','fyzan',{inf:1},m=>m.vic==='cap']],dcol:[['FUO','fygua',{inf:1},m=>quante(m)<2||quante(m)>6||!!m.cmd],['FNA','fyram',{inf:2},m=>m.cmd&&m.crt]]},focus:'fysop',zoom:.8,own:{},neu:{fysop:{inf:4,art:1},fymez:{inf:4,art:1}},
   cap:{AX:g=>all(g,'AX',['fysop','fymar']),AL:g=>all(g,'AL',['fysop','fybra'])},capT:'Corona di Cenere: Monte Sopito e Martelfondo. Patto dell’Alba: Monte Sopito e Bocca di Brace.',
   breve:['Il drago antico: dal round 4, chi tiene il Monte Sopito ha il drago dalla sua parte.','','Foreste antiche: nel bosco fitto chi difende per il Patto dell’Alba lancia 3 dadi in più.','Vie sotto la montagna: i nani passano sottoterra da una miniera all’altra.'],
   sp:['Il drago antico: dal round 4 chi controlla il Monte Sopito sveglia il drago. A ogni round il drago brucia 2 unità di terra nemiche nel territorio più difeso, entro 2 territori dal monte.','La notte lunga: nei round 3, 6 e 9 non sorge il sole. La Corona di Cenere lancia 2 dadi in più quando attacca.','Foreste antiche: nei 5 territori di bosco fitto chi difende per il Patto dell’Alba lancia 3 dadi in più. Se tra gli attaccanti c’è un drago la foresta brucia, e il vantaggio finisce per sempre.','Vie sotto la montagna: i nani passano da una miniera all’altra, fino a 4 unità di terra per ordine, anche se la miniera di arrivo è in mano nemica. Le miniere sono Vena Rossa, Cave di Sale, Miniera Vuota e Pozzo Secco.'],
   set:setup({
    FOM:{fytsp:'4inf 1art 1tac 1bmb',fybra:'4inf 2art 1tac 1htk',fypal:'4inf 1art',fycri:'2inf',fymin:'5inf 2art 1htk',fynot:'1inf',fymut:'1inf',fyneb:'6inf 2art',fycen:'1ss 1cr'},
    FOR:{fykar:'3inf 1art 1arm 1htk',fyzan:'6inf 2art 2mec 1arm',fylup:'2inf 2mec',fyten:'3inf 1art 1mec',fyoss:'2inf',fypoz:'2inf 1tac',fydmk:'1inf',fyurg:'3inf 1art 1arm',fysco:'1inf',fyzne:'2dd'},
    FNA:{fymar:'3inf 2art 1arm 1htk',fypic:'1inf 1art',fyram:'5inf 2art 1arm 1bun',fyven:'3inf 1art 1arm',fycor:'4inf 2art',fysec:'1inf'},
    FUO:{fyalt:'3inf 1art 1ftr 1mec',fydor:'1inf',fypon:'2inf 1art 1mec 1ftr',fytor:'2inf 1mec',fyvel:'1inf',fygua:'5inf 2art 1mec',fycav:'1inf',fyfar:'2inf 1mar',fyvle:'1cr 1dd'},
    FEL:{fyfog:'3inf 1art 1ftr 1mec',fysel:'1inf',fybos:'2inf',fycer:'1inf 1mec',fyfel:'4inf 2art 1mec 1ftr',fysal:'1inf',fyrug:'2inf 1art'}})},
  obj:{
   FEL:[['Il bosco resta verde: Felcebruna, Boscolume e Radura dei Cervi',g=>all(g,'AL',['fyfel','fybos','fycer'])],['Oltre la nebbia: Nebbiascura o Palude dei Sospiri',g=>some(g,'AL',['fyneb','fypal'])]],
   FNA:[['Le gallerie perdute: Miniera Vuota',g=>held(g,'AL','fymin')],['Tre porte chiuse: Porta di Rame, Passo del Corno e Vena Rossa',g=>all(g,'AL',['fyram','fycor','fyven'])]],
   FUO:[['Il golfo è nostro: Mezzaluna e Tende Nere',g=>all(g,'AL',['fymez','fyten'])],['La città libera: Mezzaluna',g=>held(g,'AL','fymez')]],
   FOR:[['Zanne sul fiume: Guado Vecchio o Torrechiara',g=>some(g,'AX',['fygua','fytor'])],['Il mercato brucia: Mezzaluna',g=>held(g,'AX','fymez')]],
   FOM:[['Il gelo scende dai monti: Passo del Corno o Porta di Rame',g=>some(g,'AX',['fycor','fyram'])],['Il re del drago: Monte Sopito e Miniera Vuota',g=>all(g,'AX',['fysop','fymin'])]]}}),
 sera:{d6:[4,{cmd:4,tech:1,ev:1}],dcol:[11,{tech:-1,units:-1}]}};
