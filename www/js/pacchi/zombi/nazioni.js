// Chi si contende Tramonda: due masse di infetti, due alleanze di vivi. Articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  VFO:{n:'Folla',a:'la',c:'#8a5fb0',th:9,cap:'zbcen',el:'cap',ag:'della Folla',no:'bun par tac cr',mx:{inf:6.5,art:1.8,mec:1.4,arm:1,htk:.5,ftr:.7,mar:.8,dd:.2},fig:{inf:'infetto',mar:'infetto',mec:'corridore',art:'sputatore',arm:'mostro',htk:'bruto',ftr:'stormo'}},
  VBR:{n:'Branco',a:'il',c:'#6f8f3c',th:9,cap:'zbsel',el:'cap',ag:'del Branco',no:'bun par tac cr dd',mx:{inf:5.5,art:1.4,mec:2.4,arm:1.6,htk:.7,ftr:.8,mar:.3},fig:{inf:'infetto',mar:'infetto',mec:'corridore',art:'sputatore',arm:'mostro',htk:'bruto',ftr:'stormo'}},
  VSO:{n:'Soccorso',a:'il',c:'#d98032',th:7,cap:'zbcas',el:'cap',ag:'del Soccorso',no:'htk',mx:{inf:5,art:2.2,mec:1,arm:1.6,bun:.7,ftr:1,tac:.5,par:.6,mar:.3,dd:.5,cr:.4}},
  VCO:{n:'Comunità',a:'le',c:'#4f97a8',th:8,cap:'zbgin',el:'cap',ag:'delle Comunità',no:'htk par tac cr',mx:{inf:6,art:2,mec:1.8,arm:1,bun:.9,ftr:.7,mar:.5,dd:.4},fig:{inf:'superstite',mar:'superstite',ftr:'bip',arm:'trattore'}}},
 // chi manca non vuole l’articolo e si dice con «a»: Forte Ponente, Roccachiusa, Ponte Lungo, Bivio Rosso, Selvabruna…
 arti:{la:'zbdig zbscu zbcal zbser zbseg zbtor zbcav zbsta zbper',il:'zbfie zbmna zbcam zbrif',le:'zbvig zbter',i:'zbmer zbgra',lo:'zbzoo','l’':'zbosp zbiss zbsos zbaer zbacq'},
 nel:'zbosp zbdig zbiss zbscu zbmer zbvig zbcal zbmna zbsos zbser zbseg zbcam zbtor zbcav zbter zbrif zbsta zbgra zbaer zbzoo zbper zbacq zbfie',
 schieramenti:{'Grande Brusio':'il','Rete dei Vivi':'la'},
 doti:{
  VFO:[v('Tutti in coda: nei round pari, 1 gruppo gratuito a Lumera Centro.','inf',{r:'zbcen',m:1})],
  VBR:[v('Corsa nel sottobosco: +2 dadi quando attacca con almeno 2 staffette.','atk',{u:'mec',m:2,d:2})],
  VSO:[v('Nastro giallo: +2 dadi quando difende con almeno 2 lanciatori.','def',{u:'art',m:2,d:2})],
  VCO:[v('Porte sprangate: +2 dadi quando difende un territorio delle Comunità.','def',{w:1,d:2})]},
 insegne:({O})=>({
  // folla: tre teste e occhi accesi; branco: impronta; soccorso: croce a otto punte con cerchio; comunità: casa con antenna
  VFO:[[O(11),'#3a2352'],[O(8.8),'#b48fd6'],['M7 10a2.2 2.2 0 1 1 .01 0ZM17 10a2.2 2.2 0 1 1 .01 0ZM3.8 18C4 13 10 13 10.200 18ZM13.800 18C14 13 20 13 20.200 18Z','#5c3a80'],['M12 11.500a3 3 0 1 1 .01 0ZM7 19.500C7 11.500 17 11.500 17 19.500Z','#2a1740'],['M10.800 8.800h.9v.9h-.9ZM12.600 8.800h.9v.9h-.9Z','#ffd34e']],
  VBR:[[O(11),'#2f4219'],[O(8.8),'#c7d98a'],['M12 11C15.500 11 18 15 16.500 17.500C15.300 19.300 13.500 17.800 12 17.800S8.700 19.300 7.500 17.500C6 15 8.500 11 12 11Z','#3c5520'],['M6 12.500a1.700 2.300 0 1 1 .01 0ZM18 12.500a1.700 2.300 0 1 1 .01 0ZM9.500 9.600a1.700 2.500 0 1 1 .01 0ZM14.500 9.600a1.700 2.500 0 1 1 .01 0Z','#3c5520']],
  VSO:[[O(11),'#8a4312'],[O(8.8),'#fff1dc'],['M12 4.500L18.500 8.200V15.800L12 19.500L5.500 15.800V8.200Z','#e0762a'],['M12.800 6.800L9 12.700H11.600L10.800 17.300L15 11.200H12.300Z','#fff1dc']],
  VCO:[[O(11),'#1f4c58'],[O(8.8),'#e9f2ea'],['M4.800 12.500L11 7.200L17.200 12.500V18.500H4.800Z','#3b7f90'],['M9.500 18.500V14.500H12.500V18.500Z','#e9f2ea'],['M15.600 11V5H16.800V11ZM13.600 4.800H18.800V5.900H13.600ZM14.400 7H18V8H14.400Z','#c9622f']]})};
