// Popoli, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  FEL:{n:'Elfi',a:'gli',c:'#5c9a5a',th:7,cap:'fyfog',el:'cap',ag:'elfica',no:'arm htk bmb tac ss mar',mx:{inf:5,art:2,mec:1.8,ftr:1.2,bun:.4,dd:.2},fig:{inf:'elfo',mec:'cervo'}},
  FNA:{n:'Nani',a:'i',c:'#c08a3e',th:9,cap:'fymar',el:'cap',ag:'nanica',no:'mec ftr bmb tac ss dd cr mar',asciutta:1,mx:{inf:5,art:3,arm:2,htk:.6,bun:.5},fig:{inf:'nano',art:'balistanano',htk:'golem'}},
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
  FEL:[[O(11),'#2f6b3f'],[O(8.8),'#e9e2c4'],['M12 4.5C18 8 18 15 12 19.5C6 15 6 8 12 4.5Z','#3f8a4c'],['M11.4 20.2V7H12.6V20.2ZM12 11L15 8.8V10L12 12.3ZM12 14L15.3 11.8V13L12 15.3ZM12 12.5L9 10.3V11.5L12 13.8ZM12 15.5L8.7 13.3V14.5L12 16.8Z','#e9e2c4']],
  FNA:[[O(11),'#6b4420'],[O(8.8),'#e0ab4e'],['M5 16.5L8.4 10L10.4 13L13.4 6.5L19 16.5Z','#4a3322'],['M13.4 6.5L15.6 10.4L13.6 9.7L12.4 11.1L11.5 10.6Z','#f6ecd0'],['M5.5 17.3H18.5V18.9H5.5Z','#4a3322']],
  FUO:[[O(11),'#24507f'],[O(8.8),'#f1ead2'],['M4.8 13.6Q7.2 11.4 9.6 13.6T14.4 13.6T19.2 13.6V16Q16.8 13.8 14.4 16T9.6 16T4.8 16Z','#2f6ea8'],['M8.6 12A3.4 3.4 0 0 1 15.4 12Z','#d79b2e'],['M11.5 7.4H12.5V4.6H11.5ZM14.7 8.4L16.5 6.3L17.3 7L15.4 9ZM9.3 8.4L7.5 6.3L6.7 7L8.6 9Z','#d79b2e']],
  FOR:[[O(11),'#5a2116'],[O(8.8),'#d8693f'],['M6 7C9.5 7.5 10.8 11 10.5 17.5C6.5 15.5 4.5 11 6 7ZM18 7C14.5 7.5 13.2 11 13.5 17.5C17.5 15.5 19.5 11 18 7Z','#f4e8cc'],['M11 5L12 7.5L13 5L12.6 9.5H11.4Z','#2a120c']],
  FOM:[[O(11),'#2c2038'],[O(8.8),'#8f72b5'],['M6 15.8L5.4 8L8.8 11.2L12 6L15.2 11.2L18.6 8L18 15.8Z','#1f1629'],[O(1.500),'#c9f08a'],['M6 16.8H18V18.4H6Z','#1f1629']]})};
