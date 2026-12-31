// Le cinque potenze, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  ZFR:{n:'Francia',a:'la',c:'#3f63a8',th:9,cap:'nppar',el:'cap',ag:'francese',no:'',mx:{inf:7,art:3.4,mec:1.4,arm:1.8,htk:1,mar:.2,bun:.4,dd:.3,cr:.4,bb:.2}},
  ZUK:{n:'Regno Unito',a:'il',c:'#b9483d',th:8,cap:'nplon',el:'cap',ag:'britannica',no:'',mx:{inf:4,art:1.6,mec:.6,arm:.6,htk:.4,mar:1.2,bun:.4,dd:1,cr:1,bb:.4}},
  ZAU:{n:'Austria',a:'l’',c:'#d9cfae',th:7,cap:'npvie',el:'cap',ag:'austriaca',no:'mar bb',mx:{inf:6,art:2.6,mec:1.4,arm:1,htk:.4,bun:.6,dd:.2}},
  ZRU:{n:'Russia',a:'la',c:'#5f8f58',th:9,cap:'nppie',el:'cap',ag:'russa',no:'mar',mx:{inf:7,art:3,mec:1.6,arm:.8,htk:.5,bun:.6,dd:.2,cr:.2},fig:{mec:'ulano'}},
  ZPR:{n:'Prussia',a:'la',c:'#5a6473',th:7,cap:'npber',el:'cap',ag:'prussiana',no:'mar cr bb',mx:{inf:6,art:2.6,mec:1.6,arm:1.2,htk:.6,bun:.5,dd:.2},fig:{mec:'ulano'}}},
 arti:{la:'npgua npbav npmil nptos npmad npcat npsco npsic npboe npmor npgal npsas npsle npkon nplit npmin npode npdan npser npval npcos',il:'npbel nppor npnap nptir npven','l’':'npren npola npand npill npung npkie',lo:'nphan'},
 nel:'npnap npven nptir npode',
 schieramenti:{Francia:'la',Coalizione:'la'},
 doti:{
  ZFR:[v('Carica di cavalleria: +2 dadi quando attacca con almeno 2 cavallerie pesanti.','atk',{u:'arm',m:2,d:2}),v('Tributi dei vinti: 1 denaro, 1 ferro e 1 provvista in più a ogni round.','res',{v:[1,1,1]})],
  ZUK:[v('Padroni del mare: +2 dadi nelle battaglie navali.','sea',{d:2})],
  ZAU:[v('Tiratori di montagna: +2 dadi quando difende il Tirolo-Salisburgo o l’Illiria.','def',{r:['nptir','npill'],d:2})],
  ZRU:[v('Baionette e pazienza: +2 dadi quando difende con almeno 4 fanterie.','def',{u:'inf',m:4,d:2})],
  ZPR:[v('Riservisti: nei round pari, 1 fanteria gratuita a Berlino.','inf',{r:'npber',m:1})]},
 insegne:({O,star})=>({
  // ape e corona d’oro, croce rossa su bianco, aquila a due teste, sant’Andrea, croce nera
  ZFR:[[O(11),'#23407f'],[O(8.900),'#f3efe2'],[O(7.700),'#23407f'],['M0-2.200C3-6.500 7.400-4.600 6.200-1.200C5.200 1.400 2 .8 0-.6C-2 .8-5.200 1.400-6.200-1.200C-7.400-4.600-3-6.500 0-2.200Z','#f6e3a6'],['M0-5.600A1.900 1.900 0 0 1 1.700-2.900C2.900-.9 2.700 3.400 0 6.200C-2.700 3.400-2.900-.9-1.700-2.900A1.900 1.900 0 0 1 0-5.600Z','#e5b53c'],['M-2.100 .4H2.100V1.600H-2.100ZM-1.800 2.700H1.800V3.900H-1.800Z','#7a5312']],
  ZUK:[[O(11),'#23407f'],[O(8.900),'#f4f1e6'],['M-1.900-8.700H1.900V-1.900H8.700V1.900H1.900V8.700H-1.900V1.900H-8.700V-1.900H-1.900Z','#c0342a']],
  ZAU:[[O(11),'#c0342a'],[O(8.900),'#f1c94b'],['M0-3.200C1-6.600 3.300-7.300 4.900-5.700L3.200-5L3.600-3.200C5.500-4.900 7.300-4.600 7.900-3.200C7.300 .2 5.200 2.100 2.900 2.500L4.100 5.700L1.700 4.900L0 7.700L-1.700 4.900L-4.100 5.700L-2.900 2.500C-5.200 2.100-7.300 .2-7.900-3.200C-7.300-4.600-5.500-4.900-3.600-3.200L-3.200-5L-4.900-5.700C-3.300-7.300-1-6.600 0-3.200Z','#1b1a1c'],['M-1.500-1H1.500V1.400Q1.200 2.700 0 3.300Q-1.200 2.700-1.500 1.400Z','#c0342a']],
  ZRU:[[O(11),'#2f6b3f'],[O(8.900),'#f4f1e6'],['M-6.900-5.400L-5.400-6.900L0-1.500L5.400-6.900L6.900-5.400L1.500 0L6.900 5.400L5.400 6.900L0 1.500L-5.400 6.900L-6.900 5.400L-1.500 0Z','#2a5fa5']],
  ZPR:[[O(11),'#1b1f24'],[O(8.900),'#f4f1e6'],['M-7.300-3.200L-2-1.300L-3.200-7.300H3.200L2-1.300L7.300-3.200V3.200L2 1.300L3.200 7.300H-3.200L-2 1.300L-7.300 3.200Z','#1b1f24']]})};
