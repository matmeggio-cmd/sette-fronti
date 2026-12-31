// Popoli, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  FEL:{n:'Elfi',a:'gli',c:'#5c9a5a',th:7,cap:'fyfog',el:'cap',ag:'elfica',no:'arm htk bmb tac ss mar',mx:{inf:5,art:2,mec:1.8,ftr:1.2,bun:.4,dd:.2},fig:{inf:'elfo',mec:'cervo'}},
  FNA:{n:'Nani',a:'i',c:'#c08a3e',th:9,cap:'fymar',el:'cap',ag:'nanica',no:'mec ftr bmb tac ss dd cr mar',asciutta:1,mx:{inf:5,art:3,arm:2,htk:.6,bun:.5},fig:{inf:'nano',art:'cannonenano',htk:'golem'}},
  FUO:{n:'Uomini',a:'gli',c:'#5a88bd',th:7,cap:'fyalt',el:'cap',ag:'degli uomini',no:'arm htk bmb tac ss',mx:{inf:5,art:2.4,mec:2,ftr:1.4,mar:.6,cr:.4,dd:.5}},
  FOR:{n:'Orchi',a:'gli',c:'#b4583a',th:8,cap:'fykar',el:'cap',ag:'orchesca',no:'ftr bmb ss bun',mx:{inf:6,art:1.6,arm:1.8,mec:1.8,htk:.6,tac:.5,mar:.3,dd:.2},fig:{inf:'orco',mar:'orco',mec:'lupo'}},
  FOM:{n:'Ombre',a:'le',c:'#77589a',th:9,cap:'fytsp',el:'cap',ag:'delle Ombre',no:'mec arm ftr mar dd',mx:{inf:6,art:2.4,htk:.5,tac:1,bmb:.7,bun:.4,ss:.3,cr:.2},fig:{inf:'scheletro'}}},
 // chi manca non vuole l’articolo: Fogliachiara, Altamarea, Karguz…
 arti:{la:'fycer fysal fyram fyven fycri fymin fynot fymut fypal fylup fybra',il:'fypic fycor fysec fyrug fygua fysop fypoz',le:'fycav fyten fyoss',lo:'fysco','l’':'fyfar'},
 nel:'fypic fycor fygua fysop fypoz fysec fyrug fynot fypal fymin fylup fycer fycri fysal fyram fyven fymut fybra fyfar',
 schieramenti:{'Corona di Cenere':'la','Patto dell’Alba':'il'},
 doti:{
  FEL:[v('Arcieri fra i rami: +2 dadi quando difende con almeno 3 fanterie.','def',{u:'inf',m:3,d:2})],
  FNA:[v('Porte di pietra: +2 dadi quando difende un territorio dei nani.','def',{w:1,d:2})],
  FUO:[v('Gente di mare: +2 dadi nelle battaglie navali.','sea',{d:2})],
  FOR:[v('Carica dei lupi: +2 dadi quando attacca con almeno 2 cavalcature veloci.','atk',{u:'mec',m:2,d:2})],
  FOM:[v('I caduti si rialzano: nei round pari, 1 fanteria gratuita alla Cripta dei Re.','inf',{r:'fycri',m:1})]},
 insegne:({O})=>({
  FEL:[[O(11),'#2f6b3f'],[O(8.8),'#e9e2c4'],['M0 -7.500C6 -4 6 3 0 7.500C-6 3 -6 -4 0 -7.500Z','#3f8a4c'],['M-.6 8.200V-5H.6V8.200ZM0 -1L3 -3.200V-2L0 .3ZM0 2L3.300 -.2V1L0 3.300ZM0 .5L-3 -1.700V-.5L0 1.800ZM0 3.500L-3.300 1.300V2.500L0 4.800Z','#e9e2c4']],
  FNA:[[O(11),'#6b4420'],[O(8.8),'#e0ab4e'],['M-7 4.500L-3.600 -2L-1.600 1L1.400 -5.500L7 4.500Z','#4a3322'],['M1.400 -5.500L3.600 -1.600L1.600 -2.300L.4 -.9L-.5 -1.400Z','#f6ecd0'],['M-6.500 5.300H6.500V6.900H-6.500Z','#4a3322']],
  FUO:[[O(11),'#24507f'],[O(8.8),'#f1ead2'],['M-7.200 1.600Q-4.800 -.6 -2.400 1.600T2.400 1.600T7.200 1.600V4Q4.800 1.800 2.400 4T-2.400 4T-7.200 4Z','#2f6ea8'],['M-3.400 0A3.400 3.400 0 0 1 3.400 0Z','#d79b2e'],['M-.5 -4.600H.5V-7.400H-.5ZM2.700 -3.600L4.500 -5.700L5.300 -5L3.400 -3ZM-2.700 -3.600L-4.500 -5.700L-5.300 -5L-3.400 -3Z','#d79b2e']],
  FOR:[[O(11),'#5a2116'],[O(8.8),'#d8693f'],['M-6 -5C-2.500 -4.500 -1.200 -1 -1.500 5.500C-5.500 3.500 -7.500 -1 -6 -5ZM6 -5C2.500 -4.500 1.200 -1 1.500 5.500C5.500 3.500 7.500 -1 6 -5Z','#f4e8cc'],['M-1 -7L0 -4.500L1 -7L.6 -2.500H-.6Z','#2a120c']],
  FOM:[[O(11),'#2c2038'],[O(8.8),'#8f72b5'],['M-6 3.800L-6.600 -4L-3.200 -.8L0 -6L3.200 -.8L6.600 -4L6 3.800Z','#1f1629'],[O(1.5),'#c9f08a'],['M-6 4.800H6V6.400H-6Z','#1f1629']]})};
