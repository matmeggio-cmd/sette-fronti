// Teatro, schieramento, obiettivi e vantaggio della partita in una sera.
const W=(n,d)=>[n,d],AX=['RCN','RMU'],AL=['RCO','RNO'];
export default {
 teatro:{n:'I mondi del Faro',ord:['RCN','RMU','RCO','RNO'],no:[],inv:null,col:['#0b1226','#04060f'],terra:'#20283c',
  ev:{inverno:null,calmo:W('Spazio tranquillo','Nessun evento in questo round.'),tempesta:null,nebbia:W('Polvere di cometa','I caccia e i bombardieri possono muoversi di una sola regione.'),oro:W('Vento di plasma','Ogni nazione riceve 2 plasma.'),partigiani:W('Radio pirata','Le monorotaie di un territorio occupato sono ferme per questo round.'),fervore:W('Messaggi da casa','La nazione più provata riceve 2 medaglie.'),sciopero:W('Serre gelate','Ogni nazione perde 1 provvista.')},
  tech:{jet:W('Ali a impulso','+1 dado ai caccia stellari'),sub:W('Scafi invisibili','+1 dado alle navi fantasma'),raz:W('Lenti al quarzo','+1 dado ai cannoni al plasma'),hvb:W('Mirini orbitali','+1 dado ai bombardieri orbitali'),pan:W('Corazze di ceramica','+1 dado ai carri antigravità e ai mech'),ind:W('Stampanti giganti','1 unità in più per ogni fabbrica'),syn:W('Reattori in serie','+2 plasma a round')}},
 quadro:[1100,680,2160],
 scen:({setup,all,some,held,quante})=>({
  scen:{n:'I mondi del Faro',d:'Una stella morta illumina nove mondi. C’è chi vive della sua luce, e chi vuole spegnerla per sempre.',t:'Partita media',nat:[...AX,...AL],sides:Object.fromEntries([...AX.map(n=>[n,'AX']),...AL.map(n=>[n,'AL'])]),names:{AX:'Patto dell’Eclisse',AL:'Lega del Faro'},vc:{AX:7,AL:7},max:10,du:2,bid:{d6:[['RMU','pifos',{inf:1}],['RCN','pifuo',{inf:1}],['RCN','piomb',{inf:2},m=>!quante(m)]],dcol:[['RMU','pifos',{inf:2}],['RCN','pifuo',{inf:3}],['RCN','piomb',{inf:1}],['RMU','pifos',{art:1},m=>!!m.cmd||!quante(m)],['RCN','pifon',{inf:3,arm:1},m=>!!m.cmd&&!m.tech],['RCN','pifon',{inf:2},m=>!!m.crt||!quante(m)],['RCN','piomb',{inf:2},m=>!!m.crt],['RCN','piboc',{art:1,inf:1},m=>!m.tech||(quante(m)>0&&!m.cmd)]]},focus:'pilan',zoom:.7,own:{},neu:{pilan:{inf:6,art:2}},
   cap:{AX:g=>all(g,'AX',['pilan','pimar']),AL:g=>all(g,'AL',['pilan','pifon'])},capT:'Patto dell’Eclisse: Lanterna e Città Marea. Lega del Faro: Lanterna e Fonderia Nove.',
   sp:['Portali: quattro archi antichi collegano a due a due mondi lontani, e a ogni round cambiano destinazione. Le truppe di terra li attraversano come un confine, fino a 8 unità per ordine, anche verso un arco nemico.','Il raggio del Faro: a ogni round la stella illumina due zone di spazio opposte, poi passa alle due seguenti. Chi sbarca da una zona illuminata lancia 3 dadi in meno.','Scudi planetari: finché la Lega tiene la Cupola di Perla e il Patto la Cupola di Scoria, chi sbarca su Smeralda o su Ocra lancia 4 dadi in meno. Portali e capsule da sbarco aggirano lo scudo.'],
   set:setup({
    RCN:{picas:'4inf 1art 1arm 1ftr',piarr:'3inf 1art',pidun:'1inf',pivet:'2inf 1art 1mec',picvi:'1inf',piven:'1inf',pigen:'3inf',pidis:'1inf',pifon:'4inf 1art 1arm 1htk 1ftr',pifuo:'4inf 1art 1arm',piboc:'2inf 1mec',piomb:'5inf 2art 1arm',pirot:'1cr 1dd 2tra'},
    RMU:{picor:'4inf 1art 1ftr 1tac',piarb:'4inf 1art',piaco:'1inf',pilas:'2inf 1mar',pieco:'3inf 1art 1htk',picav:'1inf',pifos:'5inf 2art 1htk',pighi:'1cr 1ss 2tra'},
    RCO:{pisol:'4inf 1art 1arm 1ftr',piarv:'3inf 1art',piser:'1inf 1art',pimus:'1inf',pirad:'1inf',pilin:'1inf',picup:'2inf 1bun',pimut:'1inf',pimar:'6inf 1art 1bun 1ftr',pibar:'4inf 1art 1mec',piato:'3inf 1art',piorb:'1cr 1dd 2tra'},
    RNO:{picar:'4inf 2arm 1ftr',pinub:'2inf',piarn:'4inf 1arm',pimer:'3inf 1mec 1par',pivel:'3inf 1mar',pialb:'5inf 2arm 1mec',pibas:'5inf 1arm 1mec 1mar',pivuo:'1cr 1dd 1tra',piqui:'1cr 1tra'}})},
  obj:{
   RCO:[['Un giardino sott’acqua: Barriera Bianca, Atollo Lungo e Fossa Cantante',g=>all(g,'AL',['pibar','piato','pifos'])],['Accendete la Lanterna',g=>held(g,'AL','pilan')]],
   RNO:[['La stazione è di tutti: Lanterna e Banchina Ombra',g=>all(g,'AL',['pilan','piomb'])],['Fuoco spento: Bocca Nera o Lago di Fuoco',g=>some(g,'AL',['piboc','pifuo'])]],
   RCN:[['Nessun inquilino: Rifugio di Basalto',g=>held(g,'AX','pibas')],['Diritti di scavo: Officina Alba o Lanterna',g=>some(g,'AX',['pialb','pilan'])]],
   RMU:[['Tutta l’acqua canta: Città Marea o Barriera Bianca',g=>some(g,'AX',['pimar','pibar'])],['Silenzio, finalmente: Lanterna e Officina Alba',g=>all(g,'AX',['pilan','pialb'])]]}}),
 sera:{d6:[0,{}],dcol:[0,{}]}};
