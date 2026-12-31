// I quattro eserciti, articoli dei luoghi, nomi delle unità, doti e insegne.
const v=(t,k,o={})=>({t,k,...o}),V=(n,s,p,h,f)=>[n,s,p,h,f];
export default {
 naz:{
  TPO:{n:'Armata del Potomac',a:'l’',c:'#3d5f9c',th:9,cap:'cwwas',el:'cap',ag:'dell’Unione',no:'',mx:{inf:6,art:3,mec:1.2,arm:1.2,htk:.5,mar:.6,bun:.4,dd:.8,cr:.5,bb:.2}},
  TOV:{n:'Armate dell’Ovest',a:'le',c:'#4f94a3',th:9,cap:'cwstl',el:'cap',ag:'dell’Unione',no:'',mx:{inf:6,art:3,mec:1.4,arm:1.2,htk:.5,mar:.5,bun:.3,dd:.7,cr:.4,bb:.1}},
  TVI:{n:'Armata della Virginia',a:'l’',c:'#9d9f97',th:9,cap:'cwric',el:'cap',ag:'confederata',no:'bb',mx:{inf:7,art:2.4,mec:1.5,arm:1,htk:.2,mar:.1,bun:1,dd:.2,cr:.1}},
  TTE:{n:'Armata del Tennessee',a:'l’',c:'#c39a62',th:8,cap:'cwatl',el:'cap',ag:'confederata',no:'bb',mx:{inf:7,art:2.4,mec:1.7,arm:1,htk:.2,mar:.1,bun:1,dd:.2,cr:.1}}},
 // chi manca non vuole l’articolo: Richmond, New York, Vicksburg…
 arti:{la:'cwget cwnen cwwvi cwman cwshe cwcha cwflo cwshr',il:'cwkan cwmow cwlou cwpad cwcht cwokl cwgal cwtex','l’':'cwcle cwind cwcai cwiow cwsel cwark'},
 nel:'cwkan cwmow cwlou cwpad cwcht cwokl cwgal cwtex cwcle cwcai cwshe',
 schieramenti:{Unione:'l’',Confederazione:'la'},
 vesti:{inf:V('Fanteria','reggimento di fanteria','reggimenti di fanteria','','kepi'),art:V('Cannoni','cannone','cannoni','','cannone6'),mec:V('Cavalleria','squadrone a cavallo','squadroni a cavallo','percorre 2 territori, se il primo è amico','cavkepi'),
  arm:V('Batterie a cavallo','batteria a cavallo','batterie a cavallo','forti in attacco e in difesa','batteria'),htk:V('Mitragliatrici Gatling','mitragliatrice Gatling','mitragliatrici Gatling','rare e lente, ma quasi inarrestabili','mitragliera'),
  mar:V('Fanti di marina','battaglione di marina','battaglioni di marina','2 dadi in più quando sbarcano','kepi'),bun:V('Ridotte','ridotta','ridotte','non si muovono, ma sono molto forti in difesa','ridotta'),
  tra:V('Vaporetti','vaporetto','vaporetti','ognuno porta 2 fanterie, oppure 1 fanteria e 1 mezzo pesante','vaporetto'),dd:V('Cannoniere','cannoniera','cannoniere','veloci da costruire, buone in ogni flotta','piroscafo'),
  cr:V('Monitori','monitore','monitori','','monitor'),bb:V('Navi corazzate','nave corazzata','navi corazzate','','corazzata6')},
 doti:{
  TPO:[v('Officine del Nord: 1 denaro, 1 ferro e 1 provvista in più a ogni round.','res',{v:[1,1,1]})],
  TOV:[v('Cannoni in prima fila: +2 dadi quando attacca con almeno 2 cannoni.','atk',{u:'art',m:2,d:2})],
  TVI:[v('Linee interne: +2 dadi quando difende la Virginia settentrionale, la Valle dello Shenandoah o Richmond.','def',{r:['cwman','cwshe','cwric'],d:2})],
  TTE:[v('Cavalcate lontane: +2 dadi quando attacca con almeno 2 cavallerie.','atk',{u:'mec',m:2,d:2})]},
 insegne:({O,star})=>{
  const st=(x,y,r)=>star(x,y,r);return{
  // scudo a strisce, freccia, «Stars and Bars» del 1861 semplificata, luna piena su campo blu
  TPO:[[O(11),'#23407f'],[O(8.900),'#f4f1e6'],['M5.6 6.4Q8.8 7.4 12 5.2Q15.2 7.4 18.4 6.4V13Q18 17.2 12 19.8Q6 17.2 5.6 13Z','#c0342a'],['M8.3 10V17.6L9.900 18.7V10ZM11.200 10V19.4L12 19.8L12.800 19.4V10ZM14.100 10V18.7L15.700 17.600V10Z','#f4f1e6'],['M5.6 6.4Q8.8 7.4 12 5.2Q15.2 7.4 18.4 6.4V10.6H5.6Z','#23407f'],[O(1,8.800,8.800)+O(1,12,8.300)+O(1,15.200,8.800),'#f4f1e6']],
  TOV:[[O(11),'#c0342a'],[O(8.900),'#23506a'],['M5.500 16.800L13.900 8.400L10.900 7.300L19 5L16.700 13.100L15.600 10.100L7.200 18.500Z','#f3d98a']],
  TVI:[[O(11),'#6e7069'],['M3.900 8.4A8.900 8.900 0 0 1 20.100 8.4Z','#c0342a'],['M3.900 8.4H20.100A8.900 8.900 0 0 1 20.100 15.600H3.900A8.900 8.900 0 0 1 3.900 8.4Z','#f4f1e6'],['M3.900 15.600H20.100A8.900 8.900 0 0 1 3.900 15.600Z','#c0342a'],['M12.600 3.120A8.900 8.900 0 0 0 3.900 15.600H12.600Z','#2b4a86'],[Array.from({length:7},(_,k)=>{const q=k*2*Math.PI/7;return O(.85,+(8.300+Math.sin(q)*2.700).toFixed(2),+(10.300-Math.cos(q)*2.700).toFixed(2))}).join(''),'#f4f1e6']],
  TTE:[[O(11),'#f4f1e6'],[O(9.300),'#2f4d78'],[O(4.600),'#f4f1e6']]}}};
