// I cinque eserciti, articoli dei luoghi, nomi delle unità, doti e insegne.
const v=(t,k,o={})=>({t,k,...o}),V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 naz:{
  LMO:{n:'Armata Rossa',a:'l’',c:'#b03a33',th:9,cap:'rvmos',el:'budenov',ag:'rossa',no:'',mx:{inf:7,art:2.6,mec:1.3,arm:1,htk:1.1,ftr:.3,bun:.3,mar:.2,dd:.1}},
  LPI:{n:'Guardie di Pietrogrado',a:'le',c:'#d9845f',th:9,cap:'rvpie',el:'budenov',ag:'rossa',no:'',mx:{inf:7,art:2.4,mec:1.1,arm:.8,htk:.9,ftr:.3,bun:.4,mar:.8,dd:.3,ss:.1}},
  LDE:{n:'Armate del Sud',a:'le',c:'#4a6c9e',th:9,max:6,cap:'rvkub',el:'cap',ag:'antibolscevica',no:'',mx:{inf:5.5,art:2.4,mec:2.2,arm:1,htk:.9,ftr:.4,bun:.4,mar:.1,dd:.2,cr:.1}},
  LKO:{n:'Armata di Siberia',a:'l’',c:'#24908c',th:9,max:6,cap:'rvoms',el:'papacha',ag:'antibolscevica',no:'',mx:{inf:7,art:2.4,mec:1.5,arm:.6,htk:1,ftr:.2,bun:.5,mar:.1,dd:.1}},
  LPO:{n:'Polonia',a:'la',c:'#c9a552',th:9,max:5,cap:'rvvar',el:'rogat',ag:'polacca',no:'mar',fig:{mec:'lanciere'},mx:{inf:6.5,art:2.6,mec:1.8,arm:.7,htk:.7,ftr:.5,bun:.5}}},
 // chi manca non vuole l’articolo: Mosca, Kiev, Omsk…
 arti:{la:'rvcri rvcau rvtom',il:'rvdon','l’':'rvest'},
 nel:'rvdon',
 schieramenti:{Rossi:'i',Bianchi:'i'},
 vesti:{mec:V('Cavalleria','squadrone a cavallo','squadroni a cavallo','percorre 2 territori, se il primo è amico','cavcivile'),
  arm:V('Tačanke','tačanka','tačanke','mitragliatrici su carri a cavalli, veloci in attacco e in difesa','tacanka'),
  htk:V('Treni blindati','treno blindato','treni blindati','rari e quasi inarrestabili, aiutano anche dalla stazione vicina','trenoblind'),
  mar:V('Marinai','battaglione di marinai','battaglioni di marinai','2 dadi in più quando sbarcano','kronstadt')},
 doti:{
  LMO:[v('Linee interne: nei round pari, 1 fanteria gratuita a Mosca.','inf',{r:'rvmos',m:1})],
  LPI:[v('Culla della rivoluzione: +2 dadi quando difende Pietrogrado o Novgorod-Tver’.','def',{r:['rvpie','rvnov'],d:2})],
  LDE:[v('Cavalleria del Don: +2 dadi quando attacca con almeno 2 cavallerie.','atk',{u:'mec',m:2,d:2})],
  LKO:[v('Oro dello zar: 1 petrolio, 1 ferro e 1 provvista in più a ogni round.','res',{v:[1,1,1]})],
  LPO:[v('Una patria ritrovata: +2 dadi quando difende i propri territori originari.','def',{w:1,d:2})]},
 insegne:({O})=>{const star=(x,y,r)=>'M'+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.4:r;return(x+Math.cos(a)*q).toFixed(2)+' '+(y+Math.sin(a)*q).toFixed(2)}).join('L')+'Z';return{
  // stella rossa, stella e ancora, tricolore, croce di sant’Andrea verde e bianca dei siberiani, aquila bianca
  LMO:[[O(11),'#7d1f1c'],[O(9.4),'#f1e8d2'],[star(12,12.3,8.2),'#c0342a']],
  LPI:[[O(11),'#23344f'],[O(9.4),'#d9845f'],[star(12,8.6,4.2),'#c0342a'],['M11 12.200H13V18.300Q16 17.800 16.800 14.800L18.400 16Q16.800 20.300 12 20.700Q7.200 20.300 5.600 16L7.200 14.800Q8 17.800 11 18.300Z','#f1e8d2']],
  LDE:[[O(11),'#24344f'],['M3.200 9A9.300 9.300 0 0 1 20.800 9Z','#f4f1e6'],['M3.200 9H20.800A9.300 9.300 0 0 1 20.800 15H3.200A9.300 9.300 0 0 1 3.200 9Z','#3c62a4'],['M3.200 15H20.800A9.300 9.300 0 0 1 3.200 15Z','#c0342a']],
  LKO:[[O(11),'#2c4a38'],[O(9.4),'#f4f1e6'],['M5 7.200L7.200 5L12 9.800L16.800 5L19 7.200L14.200 12L19 16.800L16.800 19L12 14.200L7.200 19L5 16.800L9.800 12Z','#3d6fa3']],
  LPO:[[O(11),'#f4f1e6'],[O(9.4),'#b32a35'],['M12 7.600Q13.700 5.800 14.300 7.700L13.500 8.700Q13.600 9.900 13.300 10.500Q16 9.800 16.600 6.300Q19 8.700 18.600 12.300Q18 15.300 14.700 15.200L13.700 14.900L13.500 16.800L15.300 18.500L13 18.300L12 20.100L11 18.300L8.700 18.500L10.500 16.800L10.300 14.900L9.300 15.200Q6 15.300 5.400 12.300Q5 8.700 7.400 6.300Q8 9.800 10.700 10.500Q10.700 8.600 12 7.600Z','#f7f4ea'],['M10.700 5.600L11.300 4.300L12 5.200L12.700 4.300L13.300 5.600V6.500H10.700Z','#e3b94c']]}}};
