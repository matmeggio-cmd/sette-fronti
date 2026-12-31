// I cinque popoli, articoli dei luoghi, nomi delle unità, doti e insegne.
const v=(t,k,o={})=>({t,k,...o}),FIG={inf:'vichingo',arm:'huscarl',mar:'vichingo'},SAS={inf:'sassone',arm:'huscarl',cr:'snekkja',tra:'cocca'};
export default {
 naz:{
  BDA:{n:'Danesi',a:'i',c:'#b1483c',th:8,cap:'vksel',el:'cap',ag:'dei Danesi',mx:{inf:5,art:2,arm:2.2,mec:.8,mar:1,htk:.4,bun:.2,dd:1,cr:.4},fig:FIG},
  BNO:{n:'Norvegesi',a:'i',c:'#cf8a3a',th:8,cap:'vkvik',el:'cap',ag:'dei Norvegesi',mx:{inf:5,art:1.8,arm:1.8,mec:.4,mar:1.2,htk:.3,bun:.2,dd:1.2,cr:.5},fig:FIG},
  BWE:{n:'Wessex',a:'il',c:'#4f8c5c',th:8,cap:'vkwin',el:'cap',ag:'del Wessex',no:'mar',mx:{inf:5,art:2,arm:2,mec:.8,htk:.4,bun:.8,dd:.6,cr:.2},fig:SAS},
  BAN:{n:'Angli',a:'gli',c:'#4c7aae',th:7,cap:'vkmer',el:'cap',ag:'degli Angli',no:'mar',mx:{inf:5,art:2.2,arm:1.8,mec:.6,htk:.4,bun:1,dd:.4,cr:.1},fig:SAS},
  BFR:{n:'Franchi',a:'i',c:'#8a70ad',th:8,cap:'vkpar',el:'cap',ag:'dei Franchi',no:'mar',mx:{inf:5,art:2.2,arm:2.4,mec:1.2,htk:.7,bun:.8,dd:.6,cr:.2},fig:{inf:'sassone',arm:'cavnor',cr:'snekkja',tra:'cocca'}}},
 vesti:{inf:['Guerrieri','schiera di guerrieri','schiere di guerrieri','','sassone'],
  art:['Arcieri','schiera di arcieri','schiere di arcieri','','arciere'],
  mec:['Uomini a cavallo','drappello a cavallo','drappelli a cavallo','percorrono 2 territori, se il primo è amico','cavmed'],
  arm:['Guerrieri scelti','schiera scelta','schiere scelte','la scorta del re, con spada e cotta di maglia','huscarl'],
  htk:['Arieti','ariete','arieti','lenti, ma quasi inarrestabili','ariete'],
  mar:['Predoni','banda di predoni','bande di predoni','2 dadi in più quando sbarcano','vichingo'],
  bun:['Palizzate','palizzata','palizzate','non si muovono, sono forti in difesa e fermano le navi sui fiumi','palizzata'],
  tra:['Navi da carico','nave da carico','navi da carico','ognuna porta 2 schiere di guerrieri, oppure 1 di guerrieri e 1 scelta','knarr'],
  dd:['Navi lunghe','nave lunga','navi lunghe','veloci da costruire, risalgono i fiumi','snekkja'],
  cr:['Navi drago','nave drago','navi drago','le più grandi, anche loro risalgono i fiumi','drakkar']},
 arti:{la:'vksel vksca vkfri vkneu vkcha vktur vklot vksas vkber vkyor vkmer vkbre vkpit vkhwi','l’':'vkeas vkopp vkhor vkuls vkwin vkang',il:'vkgot vksve vkvik vkrog vksog vkstr vkcon vkmun vkgal vklin vkwil vksom vkdev vkken',lo:'vkjut',le:'vkork vkebr vkfia'},
 nel:'vkgot vksve vkvik vkrog vkopp vkhor vksog vkcon vkmun vkgal vklin vkwil vksom vkdev vkken vkwin vkuls vkstr vkpit vkhwi',
 schieramenti:{'Popoli del Nord':'i','Regni d’Occidente':'i'},
 doti:{
  BDA:[v('Grande Armata: +2 dadi quando attaccano con almeno 5 schiere di guerrieri.','atk',{u:'inf',m:5,d:2})],
  BNO:[v('Nati sul mare: +2 dadi nelle battaglie navali.','sea',{d:2})],
  BWE:[v('Nebbie di Athelney: +2 dadi quando difende Hampshire, Wiltshire o Somerset.','def',{r:['vkwin','vkwil','vksom'],d:2})],
  BAN:[v('Leva di Mercia: nei round pari, 1 schiera di guerrieri gratuita in Mercia.','inf',{r:'vkmer',m:1})],
  BFR:[v('Cavalieri franchi: +2 dadi quando attaccano con almeno 2 schiere scelte.','atk',{u:'arm',m:2,d:2})]},
 // corvo, nave lunga, drago del Wessex, croce a punte larghe degli Angli, croce e quattro perle dei Franchi
 insegne:({O})=>({
  BDA:[[O(11),'#6e1f1a'],[O(9),'#f1e4c6'],['M4.600 9.600L8.200 7.600C9.400 6.400 11.400 6.600 12.200 8.200C15.600 8.400 18.200 10.400 19.800 14.200L16.600 13.400L17.800 16L14.400 14.800C13.600 15.800 12.800 16.300 11.900 16.500L12.600 18.800H11.300L10.600 16.600L9.600 16.500L9.400 18.800H8.100L8.200 15.900C6.800 14.600 6.600 12.400 7.400 10.200Z','#23201f'],['M9 8.600a.6 .6 0 1 0 1.200 0a.6 .6 0 1 0 -1.200 0Z','#f1e4c6']],
  BNO:[[O(11),'#7a4a12'],[O(9),'#f3e6c4'],['M4.400 13.600C6 15 7.500 15.400 12 15.400C16.500 15.400 18 15 19.600 13.600C20 11.800 19.400 10.800 18.300 10.900C19 11.900 18.500 13 17.400 13.300H6.600C5.500 13 5 11.900 5.700 10.900C4.600 10.800 4 11.800 4.400 13.600Z','#7a4a12'],['M8 6H16V11.600Q12 12.800 8 11.600Z','#b1483c'],['M10 6H11.300V12.100L10 11.900ZM12.700 6H14V11.900L12.700 12.100Z','#f3e6c4'],['M5.400 17Q7 16 8.700 17T12 17T15.300 17T18.600 17V18.200Q17 19.200 15.300 18.200T12 18.200T8.700 18.200T5.400 18.200Z','#3f7f8c']],
  BWE:[[O(11),'#8a1f1c'],[O(9.200),'#b3302a'],['M6 6.200L9.800 5.300L10.900 6.900L9.200 7.500C10.600 8.500 11.200 9.500 11.100 10.700L15.600 6.300L15.300 9.800L18.600 9.600L15.400 13C16.600 14.400 16.300 16.700 14.400 17.700C16.600 18 18 17.200 18.500 15.500L19.500 17.300C18.500 19.300 15.700 20 12.700 19C10.200 18.200 9.400 16.600 10.300 15.300L8.600 17.200L7.300 16.600L8.700 13.800C7.500 12.300 7.300 10.400 8 8.500L6.300 8.200Z','#f0c44c']],
  BAN:[[O(11),'#1f3f6b'],[O(9),'#2f5f9a'],['M10.300 3.800H13.700L12.900 11.100L20.200 10.300V13.700L12.900 12.900L13.700 20.200H10.300L11.100 12.900L3.800 13.700V10.300L11.100 11.100Z','#f2dfa0']],
  BFR:[[O(11),'#46356b'],[O(9),'#f3ecd8'],['M11 4.600H13V11H19.400V13H13V19.400H11V13H4.600V11H11Z','#46356b'],...[[8,8],[16,8],[8,16],[16,16]].map(([x,y])=>[`M${x-1.400} ${y}a1.400 1.400 0 1 0 2.800 0a1.400 1.400 0 1 0 -2.800 0Z`,'#c0912f'])]})};
