// I due comandanti di Berlino. Žukov è lo stesso del gioco; Weidling è disegnato qui, nello stesso stile manifesto
import {arnesi,portrait} from '../people.js';import {volto} from '../volti.js';import {NAT} from '../data.js';import {id} from './scena.js';
const {p,l,o,bust,rib,cap,ray}=arnesi;
const W=bust('#76827a','#59645e')+volto({t:16.5,z:16.8,j:13.5,jy:67,m:7.5,c:77,n:11.5,s:'#e9b48f',d:'#c98a66',h:'#8b8073',oy:46.5,g:8,a:3.8,o:1.9,pl:.8,bo:1.1,ab:1.2,sb:1.7,arc:.8,ir:'#5b7280',nx:4,ny:58.5,gob:.5,my:67.5,mw:6.4,mc:-.7,lb:.35,nl:1.8,fro:2,dop:2})
 +p('M36 75L50 83L64 75L66 84L50 92L34 84Z','#39463f')+l('M50 84V101',1.4,'#0004')+p('M35 78.500L43 82L42.500 87.500L33.500 84Z','#a83028')+p('M65 78.500L57 82L57.500 87.500L66.500 84Z','#7f1f1a')+rib(65,92,['#17201f','#fff','#b3261b','#e5c25a','#17201f','#fff'])
 +cap('#7e8a82','#5f6a63','#2b3633','#17201f',27,8)+l('M32 32.500Q50 28.500 68 32.500',1.400,'#e5c25a')+`<circle cx="58" cy="46.700" r="4.700" fill="#fff3" stroke="#e5c25a" stroke-width="1.200"/>`+l('M62 49.500Q66 60 64 74',.5,'#e5c25a');
// colori facili da distinguere, se scelti nelle impostazioni del gioco
const cb=(()=>{try{return JSON.parse(localStorage.getItem('settefronti.asp'))?.cb}catch{}})();
const BE={R:{n:'Georgij Žukov',l:'Armata Rossa',a:'Fuoco di massa',d:'artiglieria e lanciarazzi lanciano 2 dadi in più',c:cb?'#c9541c':NAT.USSR.c},D:{n:'Helmuth Weidling',l:'Guarnigione di Berlino',a:'Casa per casa',d:'1 dado in più quando si difende fra gli isolati e nelle fortezze',c:cb?'#2d74b5':NAT.GER.c}};
const AR={R:{n:'Hasso von Manteuffel',l:'Quinta Armata corazzata',a:'',d:'',c:cb?'#c9541c':'#6b7078'},D:{n:'George Patton',l:'Stati Uniti',a:'',d:'',c:cb?'#2d74b5':NAT.USA.c}};
export const CAPI=id==='ardenne'?AR:BE;
export const volti=s=>`<svg class="vo" viewBox="14 5 72 72" aria-hidden="true">${s==='R'?portrait('USSR'):`<rect width="100" height="100" fill="${NAT.GER.c}"/>${p(ray,'#fff3')}${p('M0 0H100V100H0Z','#0000001c')}${W}`}</svg>`;
