// Popoli, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  RCO:{n:'Coloni',a:'i',c:'#4f9f6e',th:8,cap:'pisol',el:'cap',ag:'dei Coloni',no:'htk bb ss',mx:{inf:5,art:2.4,mec:1.8,arm:1.6,bun:.5,ftr:1.3,tac:.4,mar:.6,par:.4,dd:.5,cr:.4}},
  RNO:{n:'Nomadi',a:'i',c:'#d9a441',th:8,cap:'picar',el:'cap',ag:'dei Nomadi',no:'htk bun art',mx:{inf:5,arm:2.2,mec:2,ftr:1.5,tac:.6,mar:1.4,par:1,dd:.7,cr:.7,cv:.3,ss:.3}},
  RCN:{n:'Consorzio',a:'il',c:'#c4573c',th:7,cap:'picas',el:'cap',ag:'del Consorzio',no:'par',mx:{inf:5,art:2.4,arm:2.2,htk:.7,mec:1.4,bun:.4,ftr:1,bmb:.5,mar:.6,cr:.5,bb:.2,ss:.4}},
  RMU:{n:'Murmuri',a:'i',c:'#7d73c9',th:9,cap:'picor',el:'cap',ag:'dei Murmuri',no:'arm mec bb cv',mx:{inf:6,art:2.4,htk:.6,ftr:1,tac:.8,mar:1,par:.6,ss:.7,cr:.4,dd:.3},fig:{inf:'alieno',mar:'alieno'}}},
 // chi manca non vuole l’articolo: Muschiara, Città Marea, Carovana, Cassaforte, Fonderia Nove
 arti:{la:'picup pibar pifos pinub pilan piomb piboc pivet picvi pigen pidis pilas',il:'pisol pimut pimer pifuo pibas piven picor picav',le:'piser pirad pivel pidun pieco',i:'pilin',gli:'piaco','l’':'piarv piato piarn pialb piarr piarb'},
 nel:'pisol pimut pimer pifuo pibas piven picor picav pifos pinub pivet picvi pidis pilas piarv piarn pialb piarr piarb piser pivel pidun pieco pilin piboc',
 schieramenti:{'Patto dell’Eclisse':'il','Lega del Faro':'la'},
 doti:{
  RCO:[v('Tutti alle barricate: nei round pari, 1 fanteria gratuita a Primo Solco.','inf',{r:'pisol',m:1})],
  RNO:[v('Nati tra le stelle: +2 dadi nelle battaglie spaziali.','sea',{d:2})],
  RCN:[v('Mezzi da miniera: +2 dadi quando attacca con almeno 2 carri antigravità.','atk',{u:'arm',m:2,d:2})],
  RMU:[v('Il ghiaccio ascolta: +2 dadi quando difende un territorio dei Murmuri.','def',{w:1,d:2})]},
 insegne:({O})=>({
  // germoglio, vela solare, ingranaggio con la stella chiusa dentro, onda sonora
  RCO:[[O(11),'#1f5a3c'],[O(8.8),'#eef2d8'],['M11.2 19V11H12.8V19Z','#2f7d50'],['M12 12.500C6.500 12.500 5 9 5 5.500C10 5.500 12 8 12 12.500Z','#4f9f6e'],['M12 14C12 9.500 14 7.500 19 7.500C19 11.500 17 14 12 14Z','#2f7d50']],
  RNO:[[O(11),'#7a4d12'],[O(8.8),'#f0b94a'],['M11.300 4.500V19.500H12.700V4.500Z','#4a2e0c'],['M10.500 6L5 15.500H10.500Z','#fff3d2'],['M13.500 6C18 8.500 19 12 18.500 15.500H13.500Z','#fff3d2'],['M7 17.500H17L15 19.800H9Z','#4a2e0c']],
  RCN:[[O(11),'#5c1f14'],[O(8.8),'#dfe3e2'],['M10.500 4H13.500V7H10.500ZM10.500 17H13.500V20H10.500ZM4 10.500H7V13.500H4ZM17 10.500H20V13.500H17Z','#b8432b'],[O(6),'#b8432b'],[O(3.6),'#dfe3e2'],[O(1.900),'#5c1f14']],
  RMU:[[O(11),'#2a2358'],[O(8.8),'#8f86dd'],['M5.500 10.500H7.300V13.500H5.500ZM8.300 8H10.100V16H8.300ZM11.100 5H12.900V19H11.100ZM13.900 8H15.700V16H13.900ZM16.700 10.500H18.500V13.500H16.700Z','#f1f6ff']]})};
