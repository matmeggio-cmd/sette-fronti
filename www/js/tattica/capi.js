// I due comandanti di Berlino. Žukov è lo stesso del gioco; Weidling è disegnato qui, nello stesso stile manifesto
import {arnesi,portrait,figure} from '../people.js';import {volto} from '../volti.js';import {NAT} from '../data.js';import {id} from './scena.js';
const {p,l,o,bust,rib,cap,ray}=arnesi;
const W=bust('#76827a','#59645e')+volto({t:16.5,z:16.8,j:13.5,jy:67,m:7.5,c:77,n:11.5,s:'#e9b48f',d:'#c98a66',h:'#8b8073',oy:46.5,g:8,a:3.8,o:1.9,pl:.8,bo:1.1,ab:1.2,sb:1.7,arc:.8,ir:'#5b7280',nx:4,ny:58.5,gob:.5,my:67.5,mw:6.4,mc:-.7,lb:.35,nl:1.8,fro:2,dop:2})
 +p('M36 75L50 83L64 75L66 84L50 92L34 84Z','#39463f')+l('M50 84V101',1.4,'#0004')+p('M35 78.500L43 82L42.500 87.500L33.500 84Z','#a83028')+p('M65 78.500L57 82L57.500 87.500L66.500 84Z','#7f1f1a')+rib(65,92,['#17201f','#fff','#b3261b','#e5c25a','#17201f','#fff'])
 +cap('#7e8a82','#5f6a63','#2b3633','#17201f',27,8)+l('M32 32.500Q50 28.500 68 32.500',1.400,'#e5c25a')+`<circle cx="58" cy="46.700" r="4.700" fill="#fff3" stroke="#e5c25a" stroke-width="1.200"/>`+l('M62 49.500Q66 60 64 74',.5,'#e5c25a');
// Manteuffel: minuto, viso affilato, bustina e croce al collo
const M=bust('#6f7a74','#525d58')+volto({t:15.2,z:15.6,j:11.6,jy:66.5,m:6.6,c:76.5,n:10.2,s:'#ecbd9a',d:'#cd9470',h:'#6b5844',oy:46.5,g:7.8,a:3.7,o:1.9,pl:.7,bo:1,ab:1.1,sb:1.4,arc:.7,ir:'#6f8791',nx:3.6,ny:58,gob:.6,my:67,mw:6,mc:-.3,lb:.35,nl:1.5,fro:1,dop:0})
 +p('M36 75L50 83L64 75L66 84L50 92L34 84Z','#2f3833')+l('M50 84V101',1.4,'#0004')+p('M35 78.500L43 82L42.500 87.500L33.500 84Z','#17201f')+p('M65 78.500L57 82L57.500 87.500L66.500 84Z','#17201f')+l('M36 81L41.500 83.600',1.1,'#e8ebea')+l('M64 81L58.500 83.600',1.1,'#e8ebea')
 +p('M48.700 84.500H51.300V87H53.800V89.600H51.300V92.100H48.700V89.600H46.200V87H48.700Z','#17201f')+l('M48.700 84.500H51.300V87H53.800V89.600H51.300V92.100H48.700V89.600H46.200V87H48.700Z',.7,'#dfe4e2')
 +cap('#77837c','#56615b','#2b3633','#17201f',25.5,7.4)+l('M33 32.500Q50 28.800 67 32.500',1.3,'#dfe4e2');
// colori facili da distinguere, se scelti nelle impostazioni del gioco
const cb=(()=>{try{return JSON.parse(localStorage.getItem('settefronti.asp'))?.cb}catch{}})();
const BE={R:{n:'Georgij Žukov',l:'Armata Rossa',a:'Fuoco di massa',d:'artiglieria e lanciarazzi lanciano 2 dadi in più',c:cb?'#c9541c':NAT.USSR.c},D:{n:'Helmuth Weidling',l:'Guarnigione di Berlino',a:'Casa per casa',d:'1 dado in più quando si difende fra gli isolati e nelle fortezze',c:cb?'#2d74b5':NAT.GER.c}};
const AR={R:{n:'Hasso von Manteuffel',l:'Quinta Armata corazzata',a:'Colpo lungo la strada',d:'i corazzati lanciano 2 dadi in più quando attaccano lungo una strada',c:cb?'#c9541c':'#6b7078'},D:{n:'George Patton',l:'Stati Uniti',a:'Avanti i corazzati',d:'i corazzati lanciano 2 dadi in più quando attaccano',c:cb?'#2d74b5':NAT.USA.c}};
const GA={R:{n:'Ian Hamilton',l:'Corpo di spedizione alleato',a:'Dal mare',d:'2 dadi in più quando si attacca da una casella sulla costa ovest',c:cb?'#c9541c':'#a8803f'},D:{n:'Mustafa Kemal',l:'Impero ottomano',a:'Tenere le alture',d:'2 dadi in più quando si difende sulle alture',c:cb?'#2d74b5':'#5f8038'}};
const MI={R:{n:'Isoroku Yamamoto',l:'Marina imperiale giapponese',a:'Portaerei unite',d:'una portaerei lancia 1 dado in più quando ne ha un’altra accanto',c:cb?'#c9541c':'#b8503a'},D:{n:'Chester Nimitz',l:'Flotta del Pacifico',a:'Sapeva dove cercare',d:'3 ricognitori a turno, contro i 2 dei giapponesi',c:cb?'#2d74b5':'#3f6f9c'}};
// comandanti inventati
const KI={R:{n:'Idris Kamari',l:'Egitto e Siria',a:'Ponti sul Canale',d:'attaccare attraverso il Canale non toglie dadi',c:cb?'#c9541c':'#b0643a'},D:{n:'Noam Harduf',l:'Israele',a:'Carri in manovra',d:'i corazzati lanciano 2 dadi in più quando attaccano dopo essersi mossi',c:cb?'#2d74b5':'#2f6a96'}};
const IW={R:{n:'Harry Schmidt',l:'Marines degli Stati Uniti',a:'Carri e fanti insieme',d:'la fanteria lancia 2 dadi in più quando attacca con un corazzato accanto',c:cb?'#2d74b5':'#55743f'},D:{n:'Tadamichi Kuribayashi',l:'Guarnigione giapponese',a:'Aspettare, poi colpire',d:'2 dadi in più quando attacca chi sta sulla cenere nera delle spiagge',c:cb?'#c9541c':'#a8473a'}};
export const TUTTI={berlino:BE,ardenne:AR,gallipoli:GA,midway:MI,kippur:KI,iwojima:IW},CAPI=TUTTI[id];
const fondo=(c,f)=>`<rect width="100" height="100" fill="${c}"/>${p(ray,'#fff3')}${p('M0 0H100V100H0Z','#0000001c')}${f}`;
// Kuribayashi ha un fondo senza raggi
const piano=(c,f)=>`<rect width="100" height="100" fill="${c}"/>${p('M0 62Q25 52 50 62T100 62V100H0Z','#0000001f')}${p('M0 76Q25 66 50 76T100 76V100H0Z','#0000001f')}${f}`;
const V=id==='iwojima'?{R:()=>fondo('#55743f',figure('SMD')),D:()=>piano('#a8473a',figure('KUB'))}:id==='kippur'?{R:()=>fondo('#b0643a',figure('KAM')),D:()=>fondo('#2f6a96',figure('HRD'))}:id==='midway'?{R:()=>fondo('#b8503a',figure('JAP')),D:()=>fondo('#3f6f9c',figure('NIM'))}:id==='gallipoli'?{R:()=>fondo('#a8803f',figure('HAM')),D:()=>fondo('#5f8038',figure('WOT'))}:id==='ardenne'?{R:()=>fondo('#6b7078',M),D:()=>fondo(NAT.USA.c,figure('IUS'))}:{R:()=>portrait('USSR'),D:()=>fondo(NAT.GER.c,W)};
export const volti=s=>`<svg class="vo" viewBox="14 5 72 72" aria-hidden="true">${V[s]()}</svg>`;
