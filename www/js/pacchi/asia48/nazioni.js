// I cinque comandi, articoli dei luoghi, doti e insegne. Le unità sono quelle degli anni Quaranta: mezzi americani, britannici e giapponesi avanzati dalla guerra.
const v=(t,k,o={})=>({t,k,...o});
export default {
 naz:{
  MPL:{n:'Cina comunista',a:'la',c:'#a8443b',th:9,cap:'ashar',el:'cap',ag:'comunista',no:'bmb tac par mar ss dd cr cv bb htk',mx:{inf:7,art:3,arm:.8,mec:.8,bun:.2,ftr:.2,tra:.1}},
  MVM:{n:'Viet Minh e insorti',a:'i',c:'#dcbb3d',th:8,cap:'asvib',max:6,mil:1,el:'cono',ag:'degli insorti',no:'bmb tac par mar ss dd cr cv bb htk arm mec bun ftr tra',mx:{inf:4,art:1.6}},
  MNA:{n:'Cina nazionalista',a:'la',c:'#4f7fb0',th:10,cap:'asnan',el:'USA',ag:'nazionalista',no:'ss cv bb htk',mx:{inf:7,art:2,arm:1,mec:.5,ftr:.8,bmb:.3,bun:.8,dd:.2}},
  MFR:{n:'Francia',a:'la',c:'#8a7fc4',th:8,cap:'assai',max:7,el:'USA',ag:'francese',no:'bb ss htk',mx:{inf:5,art:2,arm:.8,mec:.8,par:1.4,ftr:.7,bun:.8,dd:.2}},
  MUK:{n:'Commonwealth',a:'il',c:'#c9ae7a',th:8,cap:'asmal',max:6,el:'UK',ag:'del Commonwealth',no:'bb ss htk',mx:{inf:5,art:1.6,mec:.8,mar:1,ftr:.7,cr:.3,dd:.4}}},
 // chi manca è una città o non vuole l’articolo
 arti:{la:'asbir asmal',il:'assui asfuz asvib aspah asbor assia',lo:'asreh asyim askun',i:'asdab asyom','l’':'asann'},
 nel:'assui asfuz asvib aspah asbor assia asreh asyim askun asdab asyom',
 schieramenti:{'Blocco rivoluzionario':'il','Blocco occidentale':'il'},
 vesti:{},
 doti:{
  MPL:[v('Ferrovie riparate: nei round pari, 1 fanteria gratuita a Harbin.','inf',{r:'ashar',m:1}),v('Massa di cannoni: +2 dadi quando attacca con almeno 3 artiglierie.','atk',{u:'art',m:3,d:2})],
  MVM:[v('Armi nascoste: 1 ferro e 1 provvista in più a ogni round.','res',{v:[0,1,1]})],
  MNA:[v('Crediti americani: 1 petrolio e 1 ferro in più a ogni round.','res',{v:[1,1,0]})],
  MFR:[v('Battaglioni del cielo: +2 dadi quando attacca con almeno 2 paracadutisti.','atk',{u:'par',m:2,d:2})],
  MUK:[v('Vecchie rotte: +1 dado nelle battaglie navali.','sea',{d:1})]},
 insegne:({O,star})=>{const st=(x,y,k,R=10)=>star(R*k,R*.4*k).replace(/([\d.]+) ([\d.]+)/g,(_,a,b)=>`${(+a-12+x).toFixed(2)} ${(+b-12+y).toFixed(2)}`);return{
  // stella rossa bordata d’oro; stella d’oro su campo rosso e verde; sole bianco a dodici raggi; coccarda francese; coccarda britannica d’Asia
  MPL:[[O(11),'#f1e3b4'],[star(11,4.600),'#d9a92e'],[star(9,3.700),'#c1271c']],
  MVM:[[O(11),'#f2c53d'],[O(9.300),'#b8271c'],['M2.700 12A9.300 9.300 0 0 0 21.300 12Z','#2f6b46'],[st(12,11.600,.7),'#f2c53d']],
  MNA:[[O(11),'#c1271c'],[O(9),'#1f3f8a'],[star(8.200,4.400,12),'#f7f6f0'],[O(4),'#1f3f8a'],[O(3.200),'#f7f6f0']],
  MFR:[[O(11),'#c0392b'],[O(7.600),'#f4f2ea'],[O(4),'#26437c']],
  MUK:[[O(11),'#26437c'],[O(7.200),'#f4f2ea'],['M9.800 2H14.200V9.800H22V14.200H14.200V22H9.800V14.200H2V9.800H9.800Z','#c0392b'],[O(3.400),'#26437c']]}}};
