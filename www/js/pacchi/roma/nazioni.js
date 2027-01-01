// Popoli, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
// le insegne sono disegnate attorno allo zero: la griglia del gioco ha il centro in 12,12
const sposta=d=>d.replace(/[A-Z]|-?\d*\.?\d+/g,x=>/[A-Z]/.test(x)?x:` ${+(+x+12).toFixed(2)}`);
const centro=L=>L.map(([d,f])=>[/a/.test(d)?d:sposta(d),f]);
export default {
 naz:{
  QCA:{n:'Cartagine',a:'',c:'#7d4a8c',th:8,cap:'rccar',el:'cap',ag:'cartaginese',mx:{inf:5,art:1.6,mec:1.6,arm:.8,htk:.8,mar:.4,bun:.2,dd:.8,cr:.5,tra:1},fig:{inf:'oplita'}},
  QBA:{n:'Barca',a:'i',c:'#c9862e',th:9,cap:'rcnov',el:'cap',ag:'dei Barca',mx:{inf:5,art:1.4,mec:2,arm:1.6,htk:.7,bun:.2,dd:.2},fig:{inf:'falangita'}},
  QGA:{n:'Galli',a:'i',c:'#5a8f56',th:7,cap:'rcins',el:'cap',ag:'gallica',no:'htk bun dd cr bb mar tra',asciutta:1,mx:{inf:7,art:.6,mec:1.6,arm:1.8},fig:{inf:'gallo'}},
  QRO:{n:'Roma',a:'',c:'#b23a2e',th:9,cap:'rcrom',el:'cap',ag:'romana',no:'htk',mx:{inf:6,art:1.8,mec:.9,arm:.7,mar:.4,bun:.4,dd:.5,cr:.8,tra:.5},fig:{inf:'legionario'}},
  QSC:{n:'Scipioni',a:'gli',c:'#3f7fa6',th:8,cap:'rcetr',el:'cap',ag:'degli Scipioni',no:'htk',mx:{inf:5.5,art:1.8,mec:1.4,arm:.9,mar:.6,dd:.4,cr:.5,tra:.6},fig:{inf:'legionario'}}},
 // chi manca non vuole l’articolo: Roma, Capua, Siracusa…
 arti:{la:'rccel rclus rcrod rclig rcluc rcsar rcmac',il:'rcpic rcsam rcbru',le:'rcbal rcalp','l’':'rcins rcetr rcapu'},
 nel:'rcrod rcpic rcsam rcbru rcbal rcalp',
 schieramenti:{Cartagine:'',Roma:''},
 doti:{
  QCA:[v('Carica degli elefanti: +2 dadi quando attacca con almeno 1 elefante.','atk',{u:'htk',m:1,d:2})],
  QBA:[v('Argento di Castulo: 1 moneta in più a round.','res',{v:[1,0,0]})],
  QGA:[v('Furia gallica: +2 dadi quando attacca con almeno 4 fanterie.','atk',{u:'inf',m:4,d:2})],
  QRO:[v('Il corvo: +2 dadi nelle battaglie navali.','sea',{d:2})],
  QSC:[v('Leva in Etruria: nei round pari, 1 fanteria gratuita in Etruria.','inf',{r:'rcetr',m:1})]},
 insegne:({O})=>Object.fromEntries(Object.entries({
  // Tanit: triangolo, traversa e disco
  QCA:[[O(11),'#54296a'],[O(8.8),'#f1e6c8'],['M0 -1.200L4.800 6.600H-4.800Z','#54296a'],['M-5.600 -2.600H5.600V-1H-5.600Z','#54296a'],[O(2.300,12,6.800),'#54296a']],
  // palma, come sulle monete puniche di Spagna
  QBA:[[O(11),'#8a4f12'],[O(8.8),'#f3dfa8'],['M-.8 7V-1.500H.8V7ZM-3.500 7.600V6.400H3.500V7.600Z','#8a4f12'],['M0 -1C-2 -4.500 -5.500 -4.500 -7 -1C-4.500 -2.200 -2.500 -1.800 0 -1ZM0 -1C2 -4.500 5.500 -4.500 7 -1C4.500 -2.200 2.500 -1.800 0 -1ZM0 -1C-3.200 -.8 -4.800 1.200 -4.600 3.800C-3 1.800 -1.500 .8 0 -1ZM0 -1C3.200 -.8 4.800 1.200 4.600 3.800C3 1.800 1.500 .8 0 -1ZM0 -1C-1.800 -3.500 -1.500 -6 0 -7.500C1.500 -6 1.800 -3.500 0 -1Z','#4f7f3a']],
  // triscele
  QGA:[[O(11),'#2f5f35'],[O(8.8),'#efe3b8'],...[0,1,2].map(k=>{const a=k*2*Math.PI/3,r=(x,y)=>`${(x*Math.cos(a)-y*Math.sin(a)).toFixed(2)} ${(x*Math.sin(a)+y*Math.cos(a)).toFixed(2)}`;return[`M${r(0,0)}C${r(-3.600,-1)} ${r(-4.200,-6.200)} ${r(0,-7.200)}C${r(3.400,-7.600)} ${r(4.600,-3.800)} ${r(2,-3.200)}C${r(2.600,-5)} ${r(.6,-5.600)} ${r(-.2,-4.300)}C${r(-1.200,-2.600)} ${r(.4,-1.200)} ${r(1.400,.2)}Z`,'#2f5f35']})],
  // aquila
  QRO:[[O(11),'#8e2119'],[O(8.8),'#f4e6bd'],['M0 -5.800C1.500 -5.800 2 -4.600 1.700 -3.400C4 -3.900 6.500 -4.600 7.800 -6.200C8 -2.500 5.600 .6 2.400 1.300L3.600 5.400L0 7L-3.600 5.400L-2.400 1.300C-5.600 .6 -8 -2.500 -7.800 -6.200C-6.500 -4.600 -4 -3.900 -1.700 -3.400C-2.100 -4.200 -2.900 -4.300 -3.100 -4.800C-2.200 -5.600 -1.200 -5.800 0 -5.800Z','#8e2119']],
  // fulmine, come sugli scudi della repubblica
  QSC:[[O(11),'#22506f'],[O(8.8),'#eef0e2'],['M0 -8L2.300 -3.500L1 -3.700V3.700L2.300 3.500L0 8L-2.300 3.500L-1 3.700V-3.700L-2.300 -3.500Z','#22506f'],['M-1 -1.200L-6.800 -4.300L-5.300 -1.800L-7.200 -.6L-5.300 .8L-6.800 4.300L-1 1.200ZM1 -1.200L6.800 -4.300L5.300 -1.800L7.200 -.6L5.300 .8L6.800 4.300L1 1.200Z','#c9962e']]}).map(([n,L])=>[n,centro(L)]))};
