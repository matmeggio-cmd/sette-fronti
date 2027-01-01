// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['MPL','MVM'],AL=['MNA','MFR','MUK'];
export default {
 teatro:{n:'Asia 1948',ord:['MPL','MNA','MVM','MFR','MUK'],no:['htk','bb','ss'],inv:null,res:'AL',col:['#3a6a70','#20454f'],terra:'#8c8a6a',
  ev:{calmo:W('Risaie tranquille','Nessun effetto particolare.'),inverno:null,tempesta:W('Tifone','Nessuna incursione sui convogli in questo round.'),nebbia:W('Monsone','Gli aerei volano una regione in meno per questo round.'),partigiani:W('Binari divelti','Le ferrovie di un territorio occupato sono ferme per questo round.'),fervore:W('Lettere dal villaggio','La nazione più provata riceve 2 medaglie.'),sciopero:W('Piena del fiume','Ogni nazione perde 1 provvista.')},
  tech:{jet:null,sub:null,hvb:null}},
 quadro:[880,900,1000],
 scen:({setup,all,some,held})=>({
  scen:{n:'Asia 1948',d:'Settembre 1948: in Cina la guerra civile si decide attorno a poche città circondate. Più a sud gli imperi europei tornano nelle loro colonie, e trovano chi non li vuole più.',t:'Partita completa',nat:['MPL','MVM','MNA','MFR','MUK'],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Blocco rivoluzionario',AL:'Blocco occidentale'},vc:{AX:20,AL:30},max:10,goal:14,tempo:'AL',du:3,bid:{d6:[],dcol:[]},focus:'asxuz',zoom:.9,own:{},
   cap:{AX:g=>all(g,'AX',['asbei','asnan'])&&some(g,'AX',['ashan','assha']),AL:g=>all(g,'AL',['asshi','asyan'])&&some(g,'AL',['asvib','ashar'])},capT:'Blocco rivoluzionario: Pechino, Nanchino e una città tra Shanghai e Hanoi. Blocco occidentale: Shijiazhuang, Yan’an e una sede tra il Viet Bac e Harbin.',
   sp:['Guarnigioni isolate: una città cinese nazionalista senza una strada amica fino a Nanchino, Chongqing o Canton resiste un round intero, poi cambia parte senza combattere. Ogni aereo nazionalista entro 2 regioni ne rifornisce una e la salva.','Basi nelle campagne: dove non c’è una città chiave, i territori del Blocco rivoluzionario crescono di 1 livello a ogni round senza battaglie, fino a 3. Chi li difende lancia 1 dado in più per livello. Al livello 3 nasce 1 fanteria nei round pari. Ogni attacco respinto toglie 1 livello.','Moneta e isola: finché il governo nazionalista è a Nanchino, a fine round perde metà delle risorse non spese. Se Nanchino cade si trasferisce a Taiwan: la moneta torna stabile e l’isola dà 2 risorse di ogni tipo a round.'],
   set:setup({
    MPL:{ashar:'5inf 2art 1arm',asjil:'5inf 2art',asreh:'7inf 3art 1arm',asshi:'6inf 2art 1mec',asyan:'4inf 1art',asyim:'6inf 2art 1mec',asdab:'4inf 1art'},
    MVM:{asvib:'5inf 2art',asngh:'4inf 1art',aspah:'3inf',asyom:'3inf'},
    MNA:{aschg:'4inf 1art',asshe:'5inf 2art 1arm',asjin:'4inf 1art',assui:'3inf 1mec',asbei:'5inf 2art 1arm 1ftr',astai:'4inf 1art 1bun',asjia:'3inf 1art',asxuz:'5inf 2art 2arm 1ftr',askai:'3inf 1art',asxia:'3inf 1art',aslan:'2inf 1mec',asnan:'4inf 1art 1arm 1ftr 1bmb',assha:'3inf 1art 1ftr',aswuh:'4inf 1art',ascsh:'1inf',asfuz:'1inf',ascan:'2inf 1art',asgui:'1inf',aschq:'2inf 1art',askun:'1inf',ashai:'1inf',astwn:'2inf 1ftr',azcin:'1dd',azfor:'1dd 1tra'},
    MFR:{ashan:'4inf 2art 1mec 1par',asann:'3inf 1art 1bun',assai:'3inf 1art 1par 1ftr',aslao:'2inf',azton:'1cr',azmer:'1dd 1tra'},
    MUK:{asmal:'4inf 1art 1mec 1ftr',ashkg:'2inf 1art 1mar',asbor:'1inf 1mar',azhon:'1cr 1dd',azmac:'1dd 1tra'}})},
  obj:{
   MPL:[['Le porte della Manciuria: Jinzhou e Shenyang',g=>all(g,'AX',['asjin','asshe'])],['Oltre il Fiume Azzurro: Wuhan o Changsha',g=>some(g,'AX',['aswuh','ascsh'])]],
   MVM:[['Il delta è nostro: Hanoi',g=>held(g,'AX','ashan')],['Tre fronti accesi: Nghe An, Pahang e Monti di Pegu',g=>g.round>5&&all(g,'AX',['asngh','aspah','asyom'])]],
   MNA:[['Il Nord resiste: Pechino e Taiyuan',g=>g.round>5&&all(g,'AL',['asbei','astai'])],['Ritorno a Yan’an',g=>held(g,'AL','asyan')]],
   MFR:[['La strada mandarina: Hanoi, Nghe An e Annam',g=>all(g,'AL',['ashan','asngh','asann'])],['Il santuario violato: Viet Bac',g=>held(g,'AL','asvib')]],
   MUK:[['La foresta è sicura: Pahang',g=>held(g,'AL','aspah')],['Il porto franco: Hong Kong e Canton',g=>g.round>5&&all(g,'AL',['ashkg','ascan'])]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
