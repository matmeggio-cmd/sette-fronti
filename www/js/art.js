// Pedine sagomate, simboli NATO, coccarde e rilievi: tutto disegnato per questo gioco.
import {MAP,NAT,veste} from './data.js';import {ICONE,BASE} from './vesti.js';import {PACCHI} from './pacchi.js';import {quandoEre} from './carica.js';
const w=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const MAN='M8.6 5.6C8.6 1.9 15 1.9 15 5.6H16.2V6.7H14.6V8.4H9.8V6.7H7.6V5.6ZM8.2 9.2H15.2L17 12.4L21.8 9.6L22.5 10.8L15.6 15.2L15 14.8';
export const ART={
  inf:MAN+'L16.6 22H13.6L11.9 17L9.9 22H6.8L8.8 15Z',
  mar:MAN+'L15.4 17H8.4L8.8 15ZM1.5 19Q4 16.6 6.7 18.6T12 18.6T17.3 18.6T22.5 18.6V22H1.5Z',
  par:'M1.5 10.5C1.5-.6 22.5-.6 22.5 10.5L19 9L15.5 10.5L12 9L8.5 10.5L5 9ZM2.3 10.8L10.3 17L10.3 22H13.7V17L21.7 10.8L20.6 10.7L13 16H11L3.4 10.7Z',
  mec:'M1 6.5H12V9H16L18 12H22.5V15.5H1ZM3.5 4.5H9V5.7H3.5Z'+w(19,17.8,2.7)+'M1.5 16.4H14L15.2 18.2L13 20.6H4L1.5 18.2ZM4 17.6V19.2H12V17.6Z',
  art:'M8.5 10.5L21.7 3L22.8 5L10 12.7ZM11.5 6.5L14 5L16.5 12.5L13.5 14Z'+w(10,15.5,5)+w(10,15.5,2.4)+'M6 16.5L.8 20.5L1.8 22L8 19.5Z',
  arm:'M7.5 6H14.5L16 8H23.5V9.8H16.2L15.5 11.5H6.5ZM2 12H21.5L23 14.5L19.5 19.5H5L1 14.5Z'+w(6.5,15.8,1.5)+w(12,15.8,1.5)+w(17.5,15.8,1.5),
  htk:'M5 4H14.5V6H23.8V8.3H14.5V10.5H4.5ZM.8 11.3H22.5L23.5 14.5L20.5 20.8H3.5L.5 14.5Z'+w(5.5,16.2,1.9)+w(10,16.2,1.9)+w(14.5,16.2,1.9)+w(19,16.2,1.7),
  bun:'M1.5 20L5 8.5H19L22.5 20ZM7 11.5V14.2H17V11.5ZM8.5 5.5H15.5V8H8.5Z',
  ftr:'M12 1.5C13.2 1.5 13.5 3.5 13.5 7L22.8 9.5V12.7L13.5 13.2L13 18L16.3 19.7V21.7H7.7V19.7L11 18L10.5 13.2L1.2 12.7V9.5L10.5 7C10.5 3.5 10.8 1.5 12 1.5Z',
  tac:'M12 .8C13.5 .8 13.8 4 13.8 7.5L16 8V4.5H18.5V8.6L23.3 10.5V13L13.7 14L13 18.5L17 20.2V22.2H7V20.2L11 18.5L10.3 14L.7 13V10.5L5.5 8.6V4.5H8V8L10.2 7.5C10.2 4 10.5 .8 12 .8Z',
  bmb:'M12 .5C13.7 .5 14 4 14 7.5L15.5 7.7V5H17.5V8L19.5 8.3V6H21.3V8.6L23.7 9V12.2L14 13L13.3 18.7L18.5 20.5V23H5.5V20.5L10.7 18.7L10 13L.3 12.2V9L2.7 8.6V6H4.5V8.3L6.5 8V5H8.5V7.7L10 7.5C10 4 10.3 .5 12 .5Z',
  ss:'M.8 14.5C3.5 12.2 6.5 12 9 12V8.5H10.5V4.5H12V8.5H14.5V12H18.5C21 12 22.5 13 23.5 14.5C21.5 17.5 17.5 18 12 18S3.5 17.5 .8 14.5Z',
  dd:'M.8 13H4V11H6.5V13H8V9.5H9.5V6.5H11V9.5H13V11.5H16.5V13H23.5L21 18.5H3Z',
  cr:'M.5 12.5H3V10.5H1V9.3H6V12.5H7.5V8.5H9.5V4H11V6.5H13V9H15.5V12.5H17V9.5H22.5V10.7H20V12.5H23.7L21.5 18.5H3Z',
  cv:'M.3 11.5H12.5V7H14V3.5H15.5V7H18V11.5H23.8L22.5 14H20.5L19 18.5H4.5L3 14H1Z',
  bb:'M.3 13H2.5V11H.5V9.7H6.5V12H7.5V7.5H9V3H10.5V1.5H12V5H14V8.5H15.5V12H17V9.2H23.5V10.5H21V13H23.8L21.5 20H3Z'};
ART.b29='M12 .3C13.4 .3 13.8 3.5 13.8 7L15.3 7.2V4.6H17V7.4L19.2 7.7V5.400H20.9V7.9L23.9 8.4V11L13.7 12L13.2 18.6L18.8 20.1V22.6L12.8 22V23.7H11.2V22L5.2 22.6V20.1L10.8 18.6L10.3 12L.1 11V8.4L3.1 7.9V5.4H4.8V7.7L7 7.4V4.6H8.700V7.2L10.2 7C10.2 3.500 10.6 .3 12 .3Z';
Object.assign(ART,{sce:MAN+'L16.6 22H13.6L11.9 17L9.9 22H6.8L8.8 15ZM19 1L20 3.3L22.5 3.5L20.6 5.100L21.200 7.5L19 6.2L16.8 7.5L17.4 5.100L15.5 3.5L18 3.300Z',
  tdk:'M4 8.5L15.5 6.5L17.5 9.200H23.8V11H18L19 12.5H2.500ZM1.5 13H20.5L22 15.3L18.8 20H4.300L.8 15.300Z'+w(6,16.4,1.5)+w(11.300,16.4,1.5)+w(16.600,16.4,1.5),
  gen:'M3 1.500H4.700V22.5H3ZM5.500 2.5H21.5L18.5 7.500L21.5 12.500H5.500ZM12.300 3.900L13.200 6.200L15.700 6.400L13.800 8L14.400 10.400L12.300 9.100L10.200 10.400L10.800 8L8.900 6.400L11.400 6.200Z',
  esc:'M3 13H7V10.500H9V6.500H10.300V10.500H14V13H21.500L19 17.800H5.500Z',shb:'M0 12.500H2.500V10.500H.5V9.300H6V12H7V7H8.500V2.500H10V.8H11.500V4.500H14V8H15.500V12H16.500V10.500H15.800V7.500H23.500V8.800H20.500V10.500H23.8V12.500H24L21.500 20.500H2.500Z'});
ART.tra='M.3 14.300H23.700L21.300 20.500H2.700ZM2 13.300V8.300H7.300V13.300ZM3 7.300V3.300H6V7.300ZM9 13.300V10H12.300V13.300ZM17.300 13.300V10H21.500V13.300ZM13.300 13.300V7.900L9 4.700L9.800 3.600L13.300 6.200V2.300H14.900V6.200L18.600 3.600L19.400 4.700L14.900 7.900V13.300Z';
ART.cf=ART.ftr;
export const NATO={inf:'M2 5H22V19H2ZM2 5L22 19M22 5L2 19',art:'M2 5H22V19H2ZM12 9.2A2.8 2.8 0 1 0 12.01 9.2Z',arm:'M2 5H22V19H2ZM8 8.5H16A3.5 3.5 0 0 1 16 15.5H8A3.5 3.5 0 0 1 8 8.5Z',mec:'M2 5H22V19H2ZM2 5L22 19M22 5L2 19M12 5V19',mar:'M2 5H22V19H2ZM2 5L22 19M22 5L2 19M9 16.5Q12 19 15 16.5',par:'M2 5H22V19H2ZM2 5L22 19M22 5L2 19M9 17.5Q10.5 15 12 17.5Q13.5 15 15 17.5',htk:'M2 5H22V19H2ZM8 8.5H16A3.5 3.5 0 0 1 16 15.5H8A3.5 3.5 0 0 1 8 8.5ZM5 5V19',bun:'M2 5H22V19H2ZM7 15V10H10V12H14V10H17V15',
  ftr:'M12 2L13.5 9L22 13V15L13.5 13.5L13 19L16 21V22H8V21L11 19L10.5 13.5L2 15V13L10.5 9Z',tac:'M12 2L14 9L22 11V14L14 13.5L13 19L16 21V22H8V21L11 19L10 13.5L2 14V11L10 9ZM6 8V12M18 8V12',bmb:'M12 2L14 8L23 11V14L14 13V18L17 21V22H7V21L10 18V13L1 14V11L10 8ZM6 14V17M18 14V17',ss:'M2 14Q12 9 22 14Q12 19 2 14ZM10 11V7H14V11',dd:'M2 13H22L20 17H4ZM9 13V10H13V13',cr:'M2 13H22L19 18H5ZM8 13V9H15V13M11 9V5',cv:'M1 11H23L20 18H4ZM14 11V6H18V11',bb:'M1 13H23L20 19H4ZM7 13V9H17V13M10 9V4H13V9M2 11H6M18 11H22'};
NATO.b29=NATO.bmb+'M9 3H15';
Object.assign(NATO,{sce:NATO.inf+'M12 1V4M9 2.500H15',tdk:NATO.inf.slice(0,13)+'M2 19L12 6L22 19',gen:NATO.inf.slice(0,13)+'M2 5V23M8 12H16M12 8V16',esc:'M4 13H20L18 17H6ZM10 13V9H13V13',shb:NATO.bb+'M2 21H22'});
NATO.tra='M1 12H23L20 19H4ZM6 12V7H10V12M14 12V9H20V12';NATO.cf=NATO.ftr;const nuove=()=>{Object.assign(ART,ICONE);for(const k in BASE)NATO[k]=NATO[BASE[k]]};nuove();quandoEre(nuove);
// icona di un'unità nel teatro in uso
export const vesti=t=>{const v=veste(t);return ART[v]?v:t};
export const style={nato:false};
// L: nazioni a cui appartiene. Se hanno tutte la stessa figura propria si vede quella, altrimenti quella comune
const sua=(t,L)=>{const F=new Set(L.map(n=>NAT[n]?.fig?.[t])),f=[...F][0];return F.size===1&&ART[f]?f:vesti(t)};
export const svg=(t,c='currentColor',L=[])=>style.nato?`<svg class="u" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="${NATO[t]}"/></svg>`:`<svg class="u" viewBox="0 0 24 24" fill="${c}" fill-rule="evenodd" aria-hidden="true"><path d="${ART[sua(t,L)]}"/></svg>`;
// Coccarde: strati [forma, colore] su griglia 24×24
const O=(r,x=12,y=12)=>w(x,y,r);
const star=(R,r,n=5,a0=-Math.PI/2)=>'M'+Array.from({length:n*2},(_,i)=>{const q=i%2?r:R,a=a0+i*Math.PI/n;return(12+q*Math.cos(a)).toFixed(2)+' '+(12+q*Math.sin(a)).toFixed(2)}).join('L')+'Z';
export const ROUND={
  GER:[[O(11),'#e9ebe6'],['M9 2H15V9H22V15H15V22H9V15H2V9H9Z','#e9ebe6'],['M10 3H14V10H21V14H14V21H10V14H3V10H10Z','#15181b']],
  ITA:[[O(11),'#2f7d46'],[O(7.6),'#f4f2ea'],[O(4),'#c0392b']],JAP:[[O(11),'#f6f3ea'],[O(6.5),'#c42d22']],
  USSR:[[O(11),'#f1e3b4'],[star(10.5,4.2),'#c1271c']],UK:[[O(11),'#26437c'],[O(7.6),'#f4f2ea'],[O(4),'#c0392b']],
  USA:[[O(11),'#26437c'],[star(10.3,4),'#f7f6f0']],CHN:[[O(11),'#1f4fa0'],[star(9.5,5.2,12),'#f7f6f0'],[O(4.7),'#1f4fa0'],[O(3.9),'#f7f6f0']],NEU:[[O(11),'#8d938c'],[O(6),'#cdcdc2']]};
{const S='M12 1A11 11 0 0 1 12 23Z',cr='M9.200 4H14.800L13.800 9.800L20 9.200V14.800L13.800 13.800L14.800 20H9.200L10.200 13.800L4 14.800V9.200L10.200 10.200Z',star2=(x,y,k,R=10)=>star(R*k,R*.4*k).replace(/([\d.]+) ([\d.]+)/g,(_,a,b)=>`${(+a-12+x).toFixed(2)} ${(+b-12+y).toFixed(2)}`),TG=[[O(11),'#f6f3ea'],['M4.500 12A7.500 7.500 0 0 1 19.500 12A3.750 3.750 0 0 1 12 12A3.750 3.750 0 0 0 4.500 12Z','#c42d22'],['M4.500 12A7.500 7.500 0 0 0 19.500 12A3.750 3.750 0 0 1 12 12A3.750 3.750 0 0 0 4.500 12Z','#26437c']],CI=[[O(11),'#c1271c'],[star2(9.500,12,.68),'#f2c53d'],[star2(17,6.500,.22),'#f2c53d'],[star2(19,11,.22),'#f2c53d'],[star2(17.500,16,.22),'#f2c53d']],FR=[[O(11),'#c0392b'],[O(7.600),'#f4f2ea'],[O(4),'#26437c']];
Object.assign(ROUND,{VNN:[[O(11),'#c1271c'],[star(9.500,3.800),'#f2c53d']],VNC:[['M1 12A11 11 0 0 1 23 12Z','#c1271c'],['M1 12A11 11 0 0 0 23 12Z','#2f74c0'],[star(9,3.600),'#f2c53d']],VNA:ROUND.USA,VNS:[[O(11),'#e9bd32'],['M2 7H22V9H2ZM1.200 11H22.800V13H1.200ZM2 15H22V17H2Z','#b8271c']],VNK:TG,KRS:TG,
  KRN:[[O(11),'#26437c'],[O(8.600),'#f4f2ea'],[O(7.200),'#c1271c'],[star(6.200,2.500),'#f4f2ea']],KRC:CI,CCN:CI,KRA:ROUND.USA,CUS:ROUND.USA,KRB:ROUND.UK,WUK:ROUND.UK,CUK:ROUND.UK,OGE:ROUND.GER,OUK:ROUND.UK,OUS:ROUND.USA,SGE:ROUND.GER,HGE:ROUND.GER,IGE:ROUND.GER,IIT:ROUND.ITA,IUS:ROUND.USA,IUK:ROUND.UK,HIT:ROUND.ITA,HUK:ROUND.UK,HAN:ROUND.UK,SRO:[[O(11),'#26437c'],[O(7.600),'#f2c53d'],[O(4),'#c1271c']],PGE:[[O(11),'#e9ebe6'],[cr,'#15181b']],PAU:[[O(11),'#b8271c'],['M1.800 8.300H22.200A11 11 0 0 1 22.200 15.700H1.800A11 11 0 0 1 1.800 8.300Z','#f4f2ea']],PIT:[[O(11),'#b8271c'],[O(7.600),'#f4f2ea'],[O(4),'#2f7d46']],PTE:[[O(11),'#b8271c'],[O(7.600),'#f4f2ea'],[O(4),'#2f7d46']],FAR:[[O(11),'#6fb1dc'],[O(7),'#f4f2ea'],[O(3.4),'#e5b93c']],FAV:[[O(11),'#6fb1dc'],[O(7),'#f4f2ea'],[O(3.4),'#6fb1dc']],FFL:ROUND.UK,FBR:ROUND.UK,SVA:ROUND.USSR,SST:[[O(11),'#c1271c'],[star(9.500,3.800),'#f1e3b4']],
  WGE:[[O(11),'#e9ebe6'],[cr,'#15181b']],WAU:[[O(11),'#b8271c'],['M1.800 8.300H22.200A11 11 0 0 1 22.200 15.700H1.800A11 11 0 0 1 1.800 8.300Z','#f4f2ea']],WOT:[[O(11),'#b8271c'],['M14.500 6A6.800 6.800 0 1 0 14.500 18A5.400 5.400 0 1 1 14.500 6Z','#f4f2ea'],[star2(16.300,12,.34),'#f4f2ea']],WFR:FR,CFR:FR,
  WRU:[[O(11),'#b8271c'],[O(8),'#2f5ea8'],[O(4.600),'#f4f2ea']],WIT:[[O(11),'#b8271c'],[O(7.600),'#f4f2ea'],[O(4),'#2f7d46']],CSU:ROUND.USSR,CPW:[[O(11),'#f4f2ea'],['M12 1A11 11 0 0 1 23 12H12ZM12 23A11 11 0 0 1 1 12H12Z','#c1271c']]})}
for(const q of Object.values(PACCHI)){const x=q.insegne;Object.assign(ROUND,typeof x==='function'?x({O,star,ROUND}):x)}
export const roundel=(n,cls='flag')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${O(12)}" fill="${NAT[n].c}"/>${ROUND[n].map(([d,f])=>`<path d="${d}" fill="${f}"/>`).join('')}</svg>`;
// Rilievi: [tipo, lon, lat, lon, lat, quantità, dispersione]
const mil=l=>1.25*Math.log(Math.tan(Math.PI/4+.4*l*Math.PI/180)),K=MAP.w/(2*Math.PI);
const pos=(o,l)=>[(((o+169)%360+360)%360)/360*MAP.w,(mil(79)-mil(l))*K];
const REL=[['m',-150,63,-128,58,8,1.5],['m',-124,54,-106,36,15,2],['m',-105,27,-98,18,4,1],['m',-78,2,-70,-20,9,1],['m',-70,-22,-72,-46,9,.7],['m',6,45,15,47,4,.6],['m',19,44,25,42,3,.6],['m',8,61,17,67,4,1],['m',40,43,48,41,3,.4],['m',59,52,62,66,6,.8],['m',72,36,97,28,14,1.3],['m',70,40,92,48,8,1.5],['m',98,50,116,54,7,2],['m',130,64,148,62,6,2],['m',-7,32,6,35,4,.5],['m',36,12,40,8,4,1],['m',28,-30,30,-28,2,.5],['m',44,38,52,31,5,.7],['m',137,-4,145,-6,4,.4],['m',146,-37,150,-30,3,.6],['m',98,27,104,24,4,1.2],
  ['d',-8,23,30,24,20,4],['d',40,22,52,20,7,2.5],['d',58,41,64,43,4,1.2],['d',84,39,108,42,8,1.2],['d',122,-24,137,-26,8,3],['d',15,-24,20,-22,3,1.2],
  ['f',-125,57,-75,51,22,3],['f',32,61,58,60,10,2.5],['f',66,60,125,60,26,4],['f',-66,-4,-52,-8,14,5],['f',14,2,27,-2,10,3],['f',102,16,106,12,4,1.5],['f',110,1,116,-1,4,1.2],['f',14,59,29,63,5,1.2]];
let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647-.5};
export const relief=REL.flatMap(([t,a,b,c,d,n,s])=>Array.from({length:n},(_,i)=>{const p=n>1?i/(n-1):0;return[t,...pos(a+(c-a)*p+rn()*2*s,b+(d-b)*p+rn()*2*s),.8+rn()*.5]})).sort((a,b)=>a[2]-b[2]);
export const lines=[[-60,-30,0,30,60].map(l=>pos(0,l)[1]),Array.from({length:12},(_,i)=>pos(i*30-150,0)[0])];
