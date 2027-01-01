// I quattro comandi, articoli dei luoghi, nomi delle unità, doti e insegne.
const v=(t,k,o={})=>({t,k,...o}),V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 naz:{
  DPR:{n:'Prussia',a:'la',c:'#4a5f86',th:9,cap:'fpber',el:'cap',ag:'prussiana',no:'mar',mx:{inf:7,art:3.4,mec:1.4,arm:1,htk:.6,bun:.3,dd:.2,cr:.2,bb:.1},fig:{inf:'prussiano',art:'krupp',mec:'ulano',htk:'prussiano'}},
  DBA:{n:'Stati del Sud',a:'gli',c:'#7fb4d8',th:8,cap:'fpmon',el:'cap',ag:'bavarese',no:'mar dd cr bb',mx:{inf:6,art:2.6,mec:1.4,arm:.8,htk:.3,bun:.4},fig:{inf:'bavaro',art:'krupp',mec:'ulano',htk:'bavaro'}},
  DRE:{n:'Armata del Reno',a:'l’',c:'#b9473c',th:9,cap:'fppar',el:'cap',ag:'francese',no:'',mx:{inf:7,art:2.4,mec:1.2,arm:1.2,htk:.5,mar:.2,bun:.8,dd:.1,cr:.1}},
  DLO:{n:'Armata della Loira',a:'l’',c:'#dba451',th:9,cap:'fptou',el:'cap',ag:'francese',no:'htk',mx:{inf:8,art:2.4,mec:1.4,arm:.6,mar:.5,bun:.4,dd:.2,cr:.2,bb:.1},fig:{mec:'cavkepi'}}},
 // chi manca non vuole l’articolo: Parigi, Metz, Berlino…
 arti:{la:'fpcae fpwes fpsas fpnor',il:'fpmec fppal fpbad fpwur',i:'fpvos'},
 nel:'fpvos fpmec fppal fpbad fpwur',
 schieramenti:{'Alleanza tedesca':'l’',Francia:'la'},
 vesti:{inf:V('Fanteria di linea','battaglione di linea','battaglioni di linea','','kepi'),art:V('Cannoni','cannone','cannoni','','cannone6'),
  arm:V('Corazzieri','squadrone di corazzieri','squadroni di corazzieri','','corazziere'),mar:V('Fanteria di marina','battaglione di marina','battaglioni di marina','2 dadi in più quando sbarcano','kepi'),
  tra:V('Navi da trasporto','nave da trasporto','navi da trasporto','ognuna porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','brigantino'),dd:V('Cannoniere','cannoniera','cannoniere','veloci da costruire, buone in ogni flotta','piroscafo'),
  cr:V('Corvette corazzate','corvetta corazzata','corvette corazzate','','monitor'),bb:V('Fregate corazzate','fregata corazzata','fregate corazzate','','corazzata6')},
 doti:{
  DPR:[v('Cannoni d’acciaio: +2 dadi quando attacca con almeno 3 cannoni.','atk',{u:'art',m:3,d:2}),v('Orari di guerra: nei round pari, 1 fanteria gratuita a Colonia.','inf',{r:'fpcol',m:1})],
  DBA:[v('Cacciatori bavaresi: +2 dadi quando attacca con almeno 4 fanterie.','atk',{u:'inf',m:4,d:2})],
  DRE:[v('Fucili a lunga gittata: +2 dadi quando difende con almeno 3 fanterie.','def',{u:'inf',m:3,d:2})],
  DLO:[v('Prestito nazionale: 1 moneta, 1 ferro e 1 provvista in più a ogni round.','res',{v:[1,1,1]})]},
 insegne:({O,star})=>({
  // aquila nera semplice, losanghe bianche e azzurre, aquila d’oro su tricolore, berretto e tricolore della Repubblica
  DPR:[[O(11),'#1b1f24'],[O(8.900),'#f4f1e6'],['M12 7.200C12.800 6 14.300 5.800 15 6.900L13.700 7.600L13.900 9.300C15.800 8.300 17.900 7.300 19.300 7.600C19.500 10.500 17.900 13.200 15.100 14.200L16.200 16.900L13.800 16.200L12 19.300L10.200 16.200L7.800 16.900L8.900 14.200C6.100 13.200 4.500 10.500 4.700 7.600C6.100 7.300 8.200 8.300 10.700 9.800Z','#1b1f24']],
  DBA:[[O(11),'#2f78b4'],[O(8.900),'#f4f1e6'],['M7.600 5.200L10.300 10.200L7.600 15.200L4.900 10.200ZM12 3.200L14.200 7L12 10.900L9.800 7ZM16.400 5.200L19.100 10.200L16.400 15.200L13.700 10.200ZM12 12L14.700 16.600L12 20.800L9.300 16.600Z','#2f78b4']],
  DRE:[[O(11),'#e5b53c'],[O(8.900),'#f4f1e6'],['M9 3.620A8.900 8.900 0 0 0 9 20.380Z','#23407f'],['M15 3.620A8.900 8.900 0 0 1 15 20.380Z','#c0342a'],['M12 6.300A1.600 1.600 0 0 1 13.400 8.400L13.600 9.600L18.200 6.800Q18.300 11 14.500 13L16 16.800L12 15.200L8 16.800L9.500 13Q5.700 11 5.800 6.800L10.400 9.600L10.600 8.400A1.600 1.600 0 0 1 12 6.300Z','#d99b1f'],['M8.200 17.400H15.800V18.800H8.200Z','#a8761c']],
  DLO:[[O(11),'#23407f'],[O(8.900),'#f4f1e6'],['M6.200 15.400C5.600 9.600 9 5.600 13.400 6C17 6.300 18.600 9.400 17.200 11.600C16.600 10.200 15.600 9.900 14.900 10.600C16.700 12.200 17.300 13.800 17.300 15.400Z','#c0342a'],['M5.600 15.400H17.900V17.900H5.600Z','#8f2219'],[O(2,8.800,15.800),'#23407f'],[O(1.300,8.800,15.800),'#f4f1e6'],[O(.7,8.800,15.800),'#c0342a']]})};
