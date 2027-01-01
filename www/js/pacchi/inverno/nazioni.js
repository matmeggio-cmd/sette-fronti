// I quattro comandi, articoli dei luoghi, nomi delle unità, doti e insegne.
const v=(t,k,o={})=>({t,k,...o}),V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 naz:{
  AIS:{n:'Armata dell’Istmo',a:'l’',c:'#4f86b8',th:9,cap:'wfhel',el:'GER',ag:'finlandese',no:'mar htk bmb',mx:{inf:7,art:2.4,mec:1,bun:1.4,ftr:.6,arm:.3,dd:.1,ss:.1},fig:{inf:'fante_neve',art:'controcarro'}},
  ANO:{n:'Gruppo del Nord',a:'il',c:'#a9cfdc',th:9,cap:'wfoul',el:'GER',ag:'finlandese',no:'mar htk bmb arm cr',mx:{inf:7,mec:3,art:1.6,bun:.5,ftr:.4},fig:{inf:'fante_neve',art:'controcarro'}},
  APL:{n:'Fronte di Leningrado',a:'il',c:'#a8443b',th:9,cap:'wflen',el:'GER',ag:'sovietica',no:'',mx:{inf:6,art:4,arm:2.4,htk:1,ftr:.8,bmb:.5,mec:.5,mar:.2,dd:.1,cr:.1}},
  AKA:{n:'Armate della Carelia',a:'le',c:'#d08a4e',th:9,cap:'wfpek',el:'cap',ag:'sovietica',no:'htk mar',mx:{inf:7,art:2.6,arm:1.4,mec:1.6,ftr:.5,bmb:.3}}},
 // chi manca non vuole l’articolo: Viipuri, Summa, Helsinki…
 arti:{},
 schieramenti:{Finlandia:'la'},
 vesti:{mec:V('Sciatori','reparto di sciatori','reparti di sciatori','percorrono 2 territori, se il primo è amico','sciatore'),arm:V('Carri leggeri','carro leggero','carri leggeri','','arm'),bun:V('Fortini','fortino','fortini','non si muovono, ma sono molto forti in difesa','bun'),
  cr:V('Navi corazzate','nave corazzata','navi corazzate','','cr'),mar:V('Fanteria di marina','battaglione di marina','battaglioni di marina','2 dadi in più quando sbarcano','mar')},
 doti:{
  AIS:[v('Sisu: +2 dadi quando difende i propri territori originari.','def',{w:1,d:2})],
  ANO:[v('Sci ai piedi: +2 dadi quando attacca con almeno 2 reparti di sciatori.','atk',{u:'mec',m:2,d:2})],
  APL:[v('Montagne di granate: +2 dadi quando attacca con almeno 4 artiglierie.','atk',{u:'art',m:4,d:2})],
  AKA:[v('Divisioni in treno: nei round pari, 2 fanterie gratuite a Petrozavodsk.','inf',{r:'wfpek',m:2})]},
 insegne:({O,star})=>({
  // croce azzurra in campo bianco, coccarda bianca e azzurra, stella rossa, stella d’oro su rosso
  AIS:[[O(11),'#1d4f91'],[O(8.900),'#f4f1e6'],['M7.300 4.100L10.300 3.250V10.500H20.750V13.500H10.300V20.750L7.300 19.900V13.500H3.250V10.500H7.300Z','#1d4f91']],
  ANO:[[O(11),'#f4f1e6'],[O(9.400),'#5b9bd0'],[O(6.300),'#f4f1e6'],[O(3),'#5b9bd0']],
  APL:[[O(11),'#e5c25a'],[O(9.600),'#f4f1e6'],[star(12,12.300,8.400),'#c0342a']],
  AKA:[[O(11),'#f4f1e6'],[O(9.600),'#b3261b'],[star(12,12.300,7.400),'#e5c25a']]})};
