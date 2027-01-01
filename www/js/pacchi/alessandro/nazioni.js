// Popoli, articoli dei luoghi, doti e insegne.
const v=(t,k,o={})=>({t,k,...o}),L=n=>Array.from({length:n},(_,k)=>k);
// le insegne sono disegnate attorno allo zero: la griglia del gioco ha il centro in 12,12
const sposta=d=>d.replace(/[A-Z]|-?\d*\.?\d+/g,x=>/[A-Z]/.test(x)?x:` ${+(+x+12).toFixed(2)}`),centro=q=>q.map(([d,f])=>[/a/.test(d)?d:sposta(d),f]);
const gira=(a,l)=>l.map(([x,y])=>`${(x*Math.cos(a)-y*Math.sin(a)).toFixed(2)} ${(x*Math.sin(a)+y*Math.cos(a)).toFixed(2)}`),raggio=(a,l)=>'M'+gira(a,l).join('L')+'Z';
export default {
 naz:{
  XMA:{n:'Macedonia',a:'la',c:'#b8862b',th:10,cap:'aepel',el:'cap',ag:'macedone',no:'htk',mx:{inf:5.5,art:1.6,mec:1.2,arm:2.4,mar:.2,bun:.1,dd:.4,tra:.5},fig:{inf:'falangita'}},
  XGR:{n:'Lega greca',a:'la',c:'#3f74ad',th:8,cap:'aeate',el:'cap',ag:'della Lega greca',no:'htk',mx:{inf:5.5,art:1.5,mec:1.8,arm:.8,mar:.5,bun:.3,dd:1,cr:.3,tra:.6},fig:{inf:'oplita'}},
  XPE:{n:'Persia',a:'la',c:'#7c4a9c',th:9,cap:'aeper',el:'cap',ag:'persiana',no:'cr bb',mx:{inf:6,art:.8,mec:2.4,arm:1.4,htk:.6,bun:.3,dd:.2,tra:.2},fig:{inf:'persiano',htk:'carrofal'}},
  XSA:{n:'Satrapi',a:'i',c:'#b5472f',th:8,cap:'aesar',el:'cap',ag:'dei satrapi',no:'htk',mx:{inf:5.5,art:1,mec:1.8,arm:.8,mar:.4,bun:.5,dd:1,cr:.5,tra:.6},fig:{inf:'persiano',mar:'oplita'}},
  XIN:{n:'India',a:'l’',c:'#4f8f63',th:8,cap:'aeida',el:'cap',ag:'indiana',no:'cr bb mar',mx:{inf:6,art:.5,mec:1.4,arm:.4,htk:1.6,bun:.2,dd:.1,tra:.1},fig:{inf:'persiano'}}},
 arti:{la:'aetra aetes aecap aecil aesir aepar aecar aeged aebat aesog','l’':'aearm aeatr aeirc aeari aeara aeida',il:'aeprp',i:'aemal aecat'},
 nel:'aeprp aeida aemal aecat',
 schieramenti:{Macedonia:'la',Persia:'la'},
 doti:{
  XMA:[v('Miniere del Pangeo: 1 moneta in più a round.','res',{v:[1,0,0]})],
  XGR:[v('Cavalieri tessali: +2 dadi quando attacca con almeno 2 squadroni di cavalleria leggera.','atk',{u:'mec',m:2,d:2})],
  XPE:[v('Cavalleria delle satrapie: +2 dadi quando difende con almeno 2 squadroni di cavalleria leggera.','def',{u:'mec',m:2,d:2})],
  XSA:[v('Rematori fenici: +2 dadi nelle battaglie navali.','sea',{d:2})],
  XIN:[v('Muro di elefanti: +2 dadi quando difende con almeno 1 elefante.','def',{u:'htk',m:1,d:2})]},
 insegne:({O})=>Object.fromEntries(Object.entries({
  // stella macedone a sedici raggi, lunghi e corti
  XMA:[[O(11),'#7a1f1a'],...L(16).map(k=>[raggio(k*Math.PI/8,[[-.9,-3.2],[0,k%2?-7:-9.4],[.9,-3.2]]),'#f0c14f']),[O(3.4),'#f0c14f'],[O(1.7),'#7a1f1a']],
  // civetta di Atene
  XGR:[[O(11),'#234f7d'],[O(8.8),'#eef0e2'],['M-4.6 -6.8L-2.4 -5.4H2.4L4.6 -6.8C5.4 -4.4 5.2 -1.8 4 0C4.6 3 3 6 0 7.2C-3 6 -4.6 3 -4 0C-5.2 -1.8 -5.4 -4.4 -4.6 -6.8Z','#234f7d'],[O(2,9.8,9),'#eef0e2'],[O(2,14.2,9),'#eef0e2'],[O(.9,9.8,9),'#234f7d'],[O(.9,14.2,9),'#234f7d'],['M0 -2L1 -.4L0 1.2L-1 -.4Z','#c9962e'],['M-2.2 3H2.2V3.9H-2.2ZM-1.6 4.9H1.6V5.7H-1.6Z','#eef0e2']],
  // rosetta di Persepoli
  XPE:[[O(11),'#4f2a6b'],...L(12).map(k=>{const a=k*Math.PI/6,p=q=>gira(a,q);const [b,c,d,e,f]=p([[0,-1.6],[-2.3,-4],[-1.9,-8.6],[1.9,-8.6],[2.3,-4]]);return[`M${b}C${c} ${d} ${gira(a,[[0,-8.9]])}C${e} ${f} ${b}Z`,k%2?'#e8c26a':'#f6ead0']}),[O(2.9),'#b5472f'],[O(1.4),'#f6ead0']],
  // cavaliere dell'asta: arco e lancia delle monete dei satrapi
  XSA:[[O(11),'#7e2a1c'],[O(8.8),'#f3dfa8'],['M-4.6 -6.6C4.4 -6.4 6.4 4.4 -1.2 7.4L-1.8 5.9C3.4 3.2 2.4 -4.6 -4.9 -5.2Z','#7e2a1c'],['M-4.9 -6.4L-4.1 -6.5L-1 7L-1.8 7.2Z','#a0632c'],['M-7.4 2.7L4.6 -1.5L4.2 -3L8.2 -1.6L5.6 1.6L5.1 .1L-6.9 4.2Z','#c9862e']],
  // elefante, come sui sigilli e sulle monete dell'India
  XIN:[[O(11),'#2f6343'],[O(8.8),'#f1e6c8'],['M-6.8 5.6V-.6C-6.8 -3.6 -4.4 -5.2 -1.4 -5.2C0 -6.6 3 -6.6 4.6 -5C6.6 -4.6 7.4 -2.6 7.2 0C7.1 2 7.4 3.4 8 4.4L6.6 5C5.6 3.8 5.4 1.8 5.4 .4L4 1.2V5.6H1.8V2H-2.6V5.6H-4.8V.6L-5.6 5.6Z','#2f6343'],['M.6 -4.6C2.4 -4.8 3.2 -3.4 2.8 -1.2C1.6 -.4 .4 -1.4 .2 -2.6Z','#f1e6c8'],['M5 .8C6 1.8 7.4 2 8.4 1.4L8 2.6C6.6 3.2 5.2 2.8 4.6 1.8Z','#c9962e'],[O(.6,16.6,9),'#f1e6c8']]}).map(([n,q])=>[n,centro(q)]))};
