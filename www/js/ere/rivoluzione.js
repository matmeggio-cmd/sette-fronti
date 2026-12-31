// Figure della Rivoluzione e della guerra civile russa, usabili da ogni guerra moderna: non è un'epoca, porta solo disegni.
import pezzi from './pezzi.js';import {imperi as V} from './icone.js';
const C=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const stella=(x,y,r)=>'M'+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;return(x+Math.cos(a)*q).toFixed(2)+' '+(y+Math.sin(a)*q).toFixed(2)}).join('L')+'Z';
// copricapi, scelti con NAT[…].el: budenovka a punta, papacha di pelo, rogatywka a quattro punte, berretto da marinaio
const elmi={
 budenov:(p,q,x,y)=>[q('M-7.5,3C-9,-4 -5,-8 -1,-9L0.8,-14.5L2.6,-9C7,-8 9,-4 8,1L6,2L-2,1.5L-3,7L-7.5,6.5Z',p.D),q('M-7.5,3C-9,-4 -5,-8 -1,-9L0.8,-14.5L1,-9C-2,-6 -3,-2 -3,1.5L-4,6.8L-7.5,6.5Z',p.L),q('M2,-0.5L9,0L11.5,2.2L3,2Z',p.X),[stella(x+4.4,y-4.2,3),'#c0342a']],
 papacha:(p,q)=>[q('M-8,2C-10,-3 -8,-11 -4,-11.5C-1,-13 4,-13 6,-11C9.500,-10 9.500,-3 8,1.5C3,3 -4,3.2 -8,2Z','#3c332c'),q('M-8,2C-10,-3 -8,-11 -4,-11.5C-3,-9 -5,-7 -4,-5C-6,-3 -4,0 -5,2.5Z','#75675a'),q('M-1,-10L1.500,-8L0,-6Z','#75675a'),q('M3,-4L5.500,-2L3,0Z','#5a4d43')],
 rogat:(p,q,x,y)=>[q('M-7,1.500L-8.500,-8.500L0,-6.500L8.500,-9.500L7.500,1Z',p.D),q('M-7,1.500L-8.500,-8.500L0,-6.500L-1.500,1.300Z',p.L),q('M4,0.300L12,2.300L6,3.700Z',p.K),[C(x+4.6,y-3.2,1.7),'#f4f1e6']],
 nastro:(p,q)=>[q('M-9,-3.500C-10,-9.500 8,-10.500 9,-4.500L7,-2.500H-7Z','#23324a'),q('M-9,-3.500C-10,-9.500 -2,-9.800 0,-9.400C-4,-7 -4,-5 -4,-2.500H-7Z','#41587c'),q('M-7,-3H7.300L7.300,1H-7.300Z','#1a2434'),q('M-7,-0.500L-13,4L-11.500,5.500L-7,2Z','#1a2434'),[`M-3 0`,'#0000']].slice(0,4)};
const figure=K0=>{const Z=pezzi(K0),{f,bar,o,bx,rnd,run,kneel,helm,CU,NE=['#4d5051','#2c3031','#191c1d'],FE,SC,ORO,TE,metti,gonna,busto,cinta,testa,braccio,mano,cavallo,briglia,gamba,seduto,sciabola,lancia,ruota,P}=Z;
 const N3=['#4d5051','#2c3031','#191c1d'],stiv=N3,ferma=[bar(29,-44,12,-50,2),CU[2]];
 // cavaliere col cappotto lungo; copricapo e colori vengono dalla nazione
 const cav=(p,k)=>[...cavallo(p,{m:k.m,z:'G'}),...briglia(CU[2]),ferma,
  ['M-22-51C-12-52-2-51 10-52L13-36L-6-35L-24-33Z',CU[2]],['M-22-51C-14-52-8-51.500-4-51L-6-35L-24-33Z',CU[1]],[bar(-24,-51,-15,-51.500,6.500),'#7d7a63'],[bar(-24,-52,-15,-52.500,2.400),'#aaa588'],
  ...gamba(p,TE(p),stiv),['M-9-55L8-55L15-36L4-28L-2-34L-13-30Z',p.D],['M-9-55L-1-55L0-37L-13-30Z',p.M],['M-9-55L-5-55L-8-33L-13-30Z',p.L],
  ...seduto([...busto(TE(p)),...(k.gaz?[-48,-45.500,-43].map(y=>[bar(0,y+2,6,y+1.500,1.300),ORO]):[-48,-43,-38].map(y=>[o(4,y,.9),ORO])),...cinta(N3[1],-35.500),[bar(-8,-51,7,-36,1.900),CU[2]],...testa(p,3.500,-59),...helm(p,3.500,-61)]),
  ...(k.lancia?[...metti([[bar(-27,0,58,0,2),CU[1]],[bar(-27,-.6,58,-.6,.8),CU[0]],['M52-1C46-4 40 1 28-3L33-8L27-14C40-10 46-15 52-12Z','#c0342a'],['M52-6.500C46-9 40-5 31-9L27-14C40-10 46-15 52-12Z','#f4f1e6'],['M57-1.300L62-2.300L68 0L62 2.300L57 1.300Z',FE[1]],['M57-1.300L62-2.300L68 0H57Z',FE[0]]],2,-60,-1,.86),...braccio(p,[-8,-70],[-13,-59],[1,-59],[p.D,p.L])]:[...sciabola(-14,-83,-.35,33),...braccio(p,[-8,-70],[-18,-73],[-14,-83],[p.D,p.L])])];
 const manto={LDE:'sauro',LMO:'baio',LPI:'morello',LKO:'grigio'};
 // mitragliatrice a bocca piena d'acqua, con scudo
 const maxim=(x,y,s=1)=>metti([[bar(0,0,24,-1.500,6),N3[1]],[bar(0,-1.700,24,-3.200,2.200),'#8b9391'],[bar(24,-1.500,31,-2,2.600),N3[2]],[bx(-12,-4.500,13,8),N3[0]],[bx(-12,-4.500,13,3),'#8b9391'],['M-1-12L4-13L6 9L1 10Z',SC[1]],['M-1-12L1.500-12.500L3 9.500L1 10Z','#8b9391'],[bar(-12,0,-17,4,2),CU[1]],['M-7 3L-2 3L4 13H-12Z',N3[1]]],x,y,0,s);
 const servente=(p,x,y,s)=>metti([...gonna(TE(p),-24),...busto(TE(p)),...cinta(N3[1],-35.500),...testa(p,3,-59),...helm(p,3,-61),...braccio(p,[-4,-49],[5,-39],[16,-42],[p.D,p.L])],x,y,0,s);
 // la tačanka si è voltata: i cavalli guardano indietro, la mitragliatrice il nemico
 const tacanka=p=>[...metti([...cavallo(p,{m:'morello',z:'T'}),...briglia(CU[2])],-34,-3,0,-.74,.74),...metti([...cavallo(p,{m:'baio',z:'T'}),...briglia(CU[2]),[bar(12,-56,16,-34,2),CU[2]]],-42,0,0,-.78,.78),[bar(-62,-34,6,-22,1.700),CU[2]],[bar(-24,-26,8,-15,2.400),CU[2]],
  ...ruota(46,-10,10,8),['M4-29C2-22 8-13 18-13H52C60-13 63-21 62-28L56-26H14Z',p.D],['M4-29C2-22 8-13 18-13H34L32-26H14Z',p.M],['M4-29L14-26H56L62-28L61-24.500H5Z',p.L],['M2-31L6-38L9-37L10-26L4-27Z',CU[1]],
  ...servente(p,20,2,.74),...maxim(42,-34),...ruota(18,-9,9,8),['M6-19C10-24 28-24 31-16L28-15C26-20 13-20 9-16Z',CU[2]],...rnd(p.n,39,-19.500,4)];
 const chiodi=(x,y,n,g)=>Array.from({length:n},(_,i)=>[o(x+i*g,y,.7),'#ffffff44']);
 const carrello=(p,x,n=2)=>[[bx(x-4,-10,n*15+2,4),N3[2]],...Array.from({length:n},(_,i)=>[[o(x+5+i*14,-6,6),N3[2]],[o(x+4.500+i*14,-6.500,4.200),'#6d7674'],[o(x+5+i*14,-6,1.700),N3[2]]]).flat()];
 // treno blindato: carro con torretta davanti, locomotiva corazzata dietro
 const treno=p=>[[bar(-92,.8,92,.8,2.200),'#6d7674'],...[-88,-74,-60,-46,-32,-18,-4,10,24,38,52,66,80].map(x=>[bx(x,1.500,8,3),CU[2]]),
  [o(-46,-66,7),'#a5a093'],[o(-58,-74,9),'#bdb8a8'],[o(-73,-78,11),'#cfcabb'],[o(-49,-68,4),'#cfcabb'],[o(-61,-77,5),'#ddd9cc'],
  ...carrello(p,-84,4),...carrello(p,6),...carrello(p,56),[bx(-14,-14,14,3),N3[1]],
  ['M-90-12V-44L-84-50H-60V-46H-24L-14-34V-12Z',p.D],['M-90-12V-44L-84-50H-60V-46H-46L-48-12Z',p.M],['M-90-44L-84-50H-60V-46H-24L-21-42.500H-90Z',p.L],['M-86-41H-64V-34H-86Z',N3[2]],[bx(-85,-40,8,2),'#c9dfe2'],['M-52-46L-50-60H-40L-38-46Z',N3[1]],['M-52-46L-50-60H-46L-47-46Z','#8b9391'],[bx(-52,-62,14,3),N3[0]],...[-54,-42,-30].map(x=>[bx(x,-36,8,3),N3[2]]),...chiodi(-88,-15,12,6.300),...chiodi(-56,-41,6,6),...rnd(p.n,-75,-25,5.500),
  ['M-2-12V-32L4-38H80L88-28V-12Z',p.D],['M-2-12V-32L4-38H40L38-12Z',p.M],['M-2-32L4-38H80L83-34H0Z',p.L],...[6,20,34,48,62].map(x=>[bx(x,-28,8,3.400),N3[2]]),...chiodi(1,-15,14,6.200),[stella(74,-23,0),'#0000'],
  [bar(60,-46,95,-49,4.400),N3[1]],[bar(60,-47.500,95,-50.500,1.500),'#8b9391'],[bx(91,-52,5,6),N3[2]],['M38-38L40-52H60L68-46V-38Z',p.D],['M38-38L40-52H52L50-38Z',p.M],['M40-52H60L64-49H39.600Z',p.L],['M46-52V-56H56V-52Z',N3[1]],
  [bar(14,-40,14,-56,1.300),N3[1]],...metti([[bar(0,0,14,-1,4),N3[1]],[bar(0,-1.300,14,-2.300,1.400),'#8b9391'],['M-8-3H1V4H-8Z',N3[0]]],16,-41)].filter(x=>x[1]!=='#0000');
 const nave=p=>({...p,L:'#4a6288',M:'#2f4361',D:'#223149',X:'#172132'});
 const kron=(p,k)=>{const q=nave(p),h=(_,x,y)=>elmi.nastro(q,(d,c)=>[d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>`${(+a+x).toFixed(1)} ${(+b+y).toFixed(1)}`),c],x,y);return[...k(q,h),...(k===run?[['M0-52.500L5-52.800L4-43Z','#f4f1e6'],[bar(1,-50.500,4.600,-50.700,1),'#3c62a4'],[bar(2,-48,4.300,-48.200,1),'#3c62a4'],[bar(-9,-50,7,-34,2.400),CU[1]],[bar(-8,-36,7,-50,2.400),CU[1]]]:[[bar(-8,-43,6,-26,2.400),CU[1]]])]};
 return{cavcivile:p=>cav(p,{m:manto[p.n]||'baio',gaz:p.n==='LDE'}),lanciere:p=>cav(p,{m:'baio',lancia:1}),tacanka:p=>metti(tacanka(p),0,0,0,.86),trenoblind:p=>metti(treno(p),0,0,0,.74),kronstadt:p=>kron(p,run),kronstadt2:p=>kron(p,kneel)}};
const icone={cavcivile:V.ussaro,lanciere:V.ulano,
 kronstadt:'M2.500 9C2.500 5.500 7 3.500 12.500 3.500S22 6 22 9.500L19.500 11.300H5ZM5.500 12.500H19.500V16H5.500ZM4.300 13.500V15.800L3.800 21.500L1.500 20.200ZM5 17.200H7.500L6.500 22L4 20.800Z',
 trenoblind:'M.8 6H7V4.500H8.500V2.500H11V4.500H12.500V14.500H.8ZM2.500 7.500V9.500H6V7.500ZM13.500 9H16L17 6.500H20L20.800 7.200L23.500 6.800V8.300L21 8.600V9H23.500V14.500H13.500ZM15 10.500V11.800H17.500V10.500ZM19 10.500V11.800H21.500V10.500Z'+C(3.3,17,2)+C(7.300,17,2)+C(10.900,17,1.600)+C(16,17,2)+C(20.700,17,2)+'M.5 20H23.500V21.500H.5Z',
 tacanka:'M9 5.500A2 2 0 1 1 9 9.500A2 2 0 1 1 9 5.500ZM6.500 10H10.500L12.500 11.200V9L14 8.500L14.500 10.300L22.500 9.700V11.700L14.500 12.300L14.800 14H21.500C21.500 16.500 20 17.500 18 17.500H6C4 17.500 3 16 2.500 13L.8 12L1.500 10.700L4.500 12.500H6.300Z'+C(7,19,3.200)+C(17.500,19.200,3)};
export default{icone,elmi,figure,base:{cavcivile:'mec',lanciere:'mec',tacanka:'arm',trenoblind:'htk',kronstadt:'mar'},
 riq:{cavcivile:[-46,-112,96,114],lanciere:[-46,-128,96,130],tacanka:[-69,-54,136,56],trenoblind:[-70,-68,143,73],kronstadt:[-32,-74,64,76],kronstadt2:[-30,-66,70,68]}};
