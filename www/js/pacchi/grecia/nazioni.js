// Popoli, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o});
// le insegne sono disegnate attorno allo zero: la griglia del gioco ha il centro in 12,12
const sposta=d=>d.replace(/[A-Z]|-?\d*\.?\d+/g,x=>/[A-Z]/.test(x)?x:` ${+(+x+12).toFixed(2)}`),centro=q=>q.map(([d,f])=>[/a/.test(d)?d:sposta(d),f]);
export default {
 naz:{
  YAT:{n:'Atene',a:'',c:'#2f6fb0',th:9,cap:'gcate',el:'cap',ag:'ateniese',no:'htk',mx:{inf:4.5,art:.8,mec:.7,arm:.3,mar:1,bun:.3,dd:2.2,cr:.5,tra:1},fig:{inf:'oplita',mar:'peltasta',art:'ariete',cr:'trirpes'}},
  YDE:{n:'Lega di Delo',a:'la',c:'#2f9c95',th:8,cap:'gcsam',el:'cap',ag:'della Lega di Delo',no:'htk',mx:{inf:4.5,art:.6,mec:.6,arm:.2,mar:1.6,bun:.4,dd:2,cr:.3,tra:1},fig:{inf:'oplita',mar:'peltasta',art:'ariete',cr:'trirpes'}},
  YSP:{n:'Sparta',a:'',c:'#b0322a',th:10,cap:'gcspa',el:'cap',ag:'spartana',no:'cr bun',mx:{inf:6,art:.8,mec:.7,arm:.3,htk:1.1,mar:.3,dd:.5,tra:.6},fig:{inf:'oplita',htk:'spartano',mar:'peltasta',art:'ariete',cr:'trirpes'}},
  YCO:{n:'Corinto',a:'',c:'#d0892c',th:8,cap:'gccor',el:'cap',ag:'corinzia',no:'htk',mx:{inf:4.8,art:.9,mec:.7,arm:.4,mar:.8,bun:.4,dd:1.6,cr:.8,tra:.9},fig:{inf:'oplita',mar:'peltasta',art:'ariete',cr:'trirpes'}},
  YTE:{n:'Tebe',a:'',c:'#7b4f8f',th:8,cap:'gcteb',el:'cap',ag:'tebana',no:'htk cr',mx:{inf:5.5,art:.9,mec:1.4,arm:1.3,mar:.5,bun:.3,dd:.4,tra:.4},fig:{inf:'oplita',mar:'peltasta',art:'ariete',cr:'trirpes'}}},
 arti:{la:'gctes gcmac gccar gcfoc gcmes','l’':'gcarc gcatt gceub gcaca gceto gcepi gcach gceli',il:'gcses'},
 nel:'gcses',
 schieramenti:{'Lega del Peloponneso':'la','Lega di Delo':'la'},
 doti:{
  YAT:[v('Rematori del Pireo: +2 dadi nelle battaglie navali.','sea',{d:2})],
  YDE:[v('Gente di mare: +2 dadi quando attacca con uno sbarco.','lan',{d:2})],
  YSP:[v('Addestrati da bambini: +2 dadi quando attacca con almeno 4 fanterie.','atk',{u:'inf',m:4,d:2})],
  YCO:[v('Pedaggi dell’Istmo: 1 denaro in più a round.','res',{v:[1,0,0]})],
  YTE:[v('Righe profonde: +2 dadi quando difende con almeno 4 fanterie.','def',{u:'inf',m:4,d:2})]},
 insegne:({O})=>Object.fromEntries(Object.entries({
  // ramo d’ulivo con le bacche
  YAT:[[O(11),'#1f4f86'],[O(8.8),'#f3efdc'],['M-.7 7.4C-1.4 2 -1 -3 .6 -7.2L1.6 -6.9C.4 -2.8 .2 2.200 .9 7.2Z','#5b6b2c'],...[[-1,4.6,-1],[-.9,1,-1],[-.4,-2.6,-1],[.7,3,1],[.6,-.7,1],[1,-4.1,1]].map(([x,y,s])=>[`M${x} ${y}C${x+s*1.2} ${y-3} ${x+s*4} ${y-3.6} ${x+s*5.6} ${y-2.8}C${x+s*4.6} ${y-.6} ${x+s*2} ${y+.6} ${x} ${y}Z`,'#1f4f86']),[O(1.1,9.4,17.6),'#5b6b2c'],[O(1.1,14.8,16.2),'#5b6b2c']],
  // delfino di Delo sopra le onde
  YDE:[[O(11),'#1d6b66'],[O(8.8),'#f1ecd4'],['M-7 1.6C-5.4 -3.6 -1 -6.4 3.4 -5.4C5.2 -5 6.4 -3.6 7.8 -3.2C6.8 -2 5.4 -1.8 4.200 -2C2.4 -1.2 .8 -.4 -.6 .4C.6 .8 1.200 1.8 1.200 3C-.4 3 -1.8 2.200 -2.8 1.2C-3.8 1.6 -4.6 2.200 -5 3C-4.8 4.4 -5.4 5.4 -6.6 6C-6.6 4.8 -6.8 4 -7.6 3.2C-8.6 3 -9 2.4 -9.2 1.6C-8.4 1.2 -7.6 1.2 -7 1.6Z','#1d6b66'],['M-1.6 -5.4C-1.4 -7 -.4 -8 1 -8.2C.8 -7.200 1 -6.4 1.6 -5.7Z','#1d6b66'],['M-3.6 6.200C-2 4.8 -.6 4.8 1 6.200C2.6 7.4 4 7.2 5.6 6L6 7.2C4 8.6 2.200 8.4 .4 7.2C-1 6.200 -2 6.200 -3.2 7.4Z','#2f9c95'],[O(.7,16.2,8.6),'#f1ecd4']],
  // lambda di Lacedemone
  YSP:[[O(11),'#c9962e'],[O(9),'#a3271f'],['M-1.6 -7H1.6L6.8 6.4H3.4L0 -3L-3.4 6.4H-6.8Z','#f6e7bd']],
  // tridente di Poseidone, il dio dell’Istmo
  YCO:[[O(11),'#8a4f12'],[O(8.8),'#fbeecb'],['M-.9 8V1.4H-3.4C-5.4 1.4 -6 -.4 -6 -2.4V-4L-7 -3.6L-5.2 -7.4L-3.4 -3.6L-4.4 -4V-2.2C-4.4 -.8 -4 -.2 -3 -.2H-.9V-5L-2 -4.6L0 -8.6L2 -4.6L.9 -5V-.2H3C4 -.2 4.4 -.8 4.4 -2.2V-4L3.4 -3.6L5.2 -7.4L7 -3.6L6 -4V-2.4C6 -.4 5.4 1.4 3.4 1.4H.9V8Z','#8a4f12']],
  // scudo beotico, come sulle monete di Tebe
  YTE:[[O(11),'#4d2c5c'],['M0 -8.4C4.6 -8.4 7.4 -5.4 7.4 -2.200C5.8 -2.200 4.6 -1.2 4.6 0C4.6 1.2 5.8 2.200 7.4 2.200C7.4 5.4 4.6 8.4 0 8.4C-4.6 8.4 -7.4 5.4 -7.4 2.200C-5.8 2.200 -4.6 1.2 -4.6 0C-4.6 -1.2 -5.8 -2.200 -7.4 -2.200C-7.4 -5.4 -4.6 -8.4 0 -8.4Z','#ecd9a0'],['M0 -6.4C3 -6.4 5 -5 5.4 -3.6C3.6 -2.8 2.8 -1.4 2.8 0C2.8 1.4 3.6 2.8 5.4 3.6C5 5 3 6.4 0 6.4C-3 6.4 -5 5 -5.4 3.6C-3.6 2.8 -2.8 1.4 -2.8 0C-2.8 -1.4 -3.6 -2.8 -5.4 -3.6C-5 -5 -3 -6.4 0 -6.4Z','#7b4f8f'],['M-.8 -6.4H.8V6.4H-.8Z','#ecd9a0']]}).map(([n,q])=>[n,centro(q)]))};
