// Le cinque potenze, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  ZFR:{n:'Francia',a:'la',c:'#3f63a8',th:9,cap:'nppar',el:'cap',ag:'francese',no:'',mx:{inf:7,art:3.4,mec:1.4,arm:1.8,htk:1,mar:.2,bun:.4,dd:.3,cr:.4,bb:.2}},
  ZUK:{n:'Regno Unito',a:'il',c:'#b9483d',th:8,cap:'nplon',el:'cap',ag:'britannica',no:'',mx:{inf:4,art:1.6,mec:.6,arm:.6,htk:.4,mar:1.2,bun:.4,dd:1,cr:1,bb:.4},fig:{inf:'giubba',mar:'giubba'}},
  ZAU:{n:'Austria',a:'l’',c:'#d9cfae',th:7,cap:'npvie',el:'cap',ag:'austriaca',no:'mar bb',mx:{inf:6,art:2.6,mec:1.4,arm:1,htk:.4,bun:.6,dd:.2},fig:{inf:'bianco'}},
  ZRU:{n:'Russia',a:'la',c:'#5f8f58',th:9,cap:'nppie',el:'cap',ag:'russa',no:'mar',mx:{inf:7,art:3,mec:1.6,arm:.8,htk:.5,bun:.6,dd:.2,cr:.2},fig:{inf:'pavlov',mec:'ulano'}},
  ZPR:{n:'Prussia',a:'la',c:'#5a6473',th:7,cap:'npber',el:'cap',ag:'prussiana',no:'mar cr bb',mx:{inf:6,art:2.6,mec:1.6,arm:1.2,htk:.6,bun:.5,dd:.2},fig:{inf:'moschettiere',mec:'ulano'}}},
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
  // ape e corona d’oro, croce rossa bordata di bianco su blu, aquila a due teste, sant’Andrea, croce nera
  ZFR:[[O(11),'#23407f'],[O(8.900),'#f3efe2'],[O(7.700),'#23407f'],['M12 9.8C15 5.5 19.4 7.4 18.2 10.8C17.2 13.4 14 12.8 12 11.4C10 12.8 6.8 13.4 5.8 10.8C4.6 7.4 9 5.5 12 9.8Z','#f6e3a6'],['M12 6.4A1.9 1.9 0 0 1 13.7 9.1C14.9 11.1 14.7 15.4 12 18.2C9.3 15.4 9.1 11.1 10.3 9.1A1.9 1.9 0 0 1 12 6.4Z','#e5b53c'],['M9.9 12.4H14.1V13.6H9.9ZM10.2 14.7H13.8V15.9H10.2Z','#7a5312']],
  ZUK:[[O(11),'#f4f1e6'],[O(9.600),'#23407f'],['M4.6 6.7L6.7 4.6L19.4 17.3L17.3 19.4ZM17.3 4.6L19.4 6.7L6.7 19.4L4.6 17.3ZM8.9 2.9H15.1V8.9H21.1V15.1H15.1V21.1H8.9V15.1H2.9V8.9H8.9Z','#f4f1e6'],['M10.2 2.6H13.8V10.2H21.4V13.8H13.8V21.4H10.2V13.8H2.6V10.2H10.2Z','#c0342a']],
  ZAU:[[O(11),'#c0342a'],[O(8.900),'#f1c94b'],['M12 8.8C13 5.4 15.3 4.7 16.9 6.3L15.2 7L15.6 8.8C17.5 7.1 19.3 7.4 19.9 8.8C19.3 12.2 17.2 14.1 14.9 14.5L16.1 17.7L13.7 16.9L12 19.7L10.3 16.9L7.9 17.7L9.1 14.5C6.8 14.1 4.7 12.2 4.1 8.8C4.7 7.4 6.5 7.1 8.4 8.8L8.8 7L7.1 6.3C8.7 4.7 11 5.4 12 8.8Z','#1b1a1c'],['M10.5 11H13.5V13.4Q13.2 14.7 12 15.3Q10.8 14.7 10.5 13.4Z','#c0342a']],
  ZRU:[[O(11),'#2f6b3f'],[O(8.900),'#f4f1e6'],['M5.1 6.6L6.6 5.1L12 10.5L17.4 5.1L18.9 6.6L13.5 12L18.9 17.4L17.4 18.9L12 13.5L6.6 18.9L5.1 17.4L10.5 12Z','#2a5fa5']],
  ZPR:[[O(11),'#1b1f24'],[O(8.900),'#f4f1e6'],['M4.7 8.8L10 10.7L8.8 4.7H15.2L14 10.7L19.3 8.8V15.2L14 13.3L15.2 19.3H8.8L10 13.3L4.7 15.2Z','#1b1f24']]})};
