// La copertina del gioco: sette raggi, uno per fronte, e i sette comandanti davanti all'alba.
// Un solo disegno per introduzione, menu, icona, avvio e materiali del negozio. Si adatta a ogni formato.
import {NAT} from './data.js';import {figure} from './people.js';import {tuta,shapes,paint,box,mix} from './units.js';
export const INK='#0c1f26',CREAM='#f4e9cf';const TAU=Math.PI*2,pre=a=>{const t=Math.sin(a*91.7)*4e4;return t-Math.floor(t)},cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),out=x=>1-(1-cl(x))**3,back=x=>{x=cl(x);const c=1.4;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const RING=['JAP','ITA','GER','UK','USSR','USA','CHN'];
// il comandante scelto sta al centro, gli altri restano al proprio posto
export const cast=lead=>{const L=[...RING],k=L.indexOf(lead);if(k>=0&&k!==3)[L[3],L[k]]=[L[k],L[3]];return L};
const svgs=new Map();
const bustImg=n=>{if(!svgs.has(n))svgs.set(n,new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 0 104 104" width="640" height="640"><path d="M40 60H60L66 100H34Z" fill="#241d18"/><g stroke="#17201f" stroke-width="0">${figure(n)}</g></svg>`)}));return svgs.get(n)};
let pics=null;export const ready=async()=>{pics=pics||Object.fromEntries(await Promise.all(RING.map(async n=>[n,await bustImg(n)])));return pics};
const SP=new Map();
function unit(t,n,k,tint=0){const id=t+n+k.toFixed(2)+tint+tuta(n);let q=SP.get(id);if(q)return q;if(SP.size>90)SP.clear();const [x,y,w,h]=box(t,n),e=document.createElement('canvas');e.width=Math.ceil((w+4)*k);e.height=Math.ceil((h+4)*k);const c=e.getContext('2d');c.scale(k,k);c.translate(2-x,2-y);paint(c,shapes(t,n));if(tint){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=tint;c.fillStyle=INK;c.fillRect(0,0,e.width,e.height)}q={e,x:x-2,y:y-2,w:e.width/k,h:e.height/k};SP.set(id,q);return q}
// figura del comandante con contorno scuro e una velatura del colore del suo raggio
const BU=new Map();
function chief(n,px,shade){px=Math.min(900,Math.ceil(px/40)*40);const id=n+px+shade;let e=BU.get(id);if(e)return e;if(BU.size>24)BU.clear();e=document.createElement('canvas');const m=e.m=Math.ceil(px*.035);e.width=px+m*2;e.height=px+m;const c=e.getContext('2d'),s=document.createElement('canvas');s.width=e.width;s.height=e.height;const q=s.getContext('2d');q.drawImage(pics[n],m,m,px,px);q.globalCompositeOperation='source-in';q.fillStyle=INK;q.fillRect(0,0,s.width,s.height);for(let j=0;j<20;j++)c.drawImage(s,Math.cos(j/20*TAU)*m*.55,Math.sin(j/20*TAU)*m*.55);
  const f=document.createElement('canvas');f.width=s.width;f.height=s.height;const z=f.getContext('2d');z.drawImage(pics[n],m,m,px,px);z.globalCompositeOperation='source-atop';if(shade){z.fillStyle=mix(NAT[n].c,INK,.55);z.globalAlpha=shade;z.fillRect(0,0,f.width,f.height);z.globalAlpha=1}
  // luce calda dal basso alle spalle, ombra verso il petto
  const g=z.createLinearGradient(0,px*.62,0,px);g.addColorStop(0,'#0c1f2600');g.addColorStop(1,'#0c1f26d8');z.fillStyle=g;z.fillRect(0,0,f.width,f.height);c.drawImage(f,0,0);BU.set(id,e);return e}
let grain=null;function dots(){if(grain)return grain;const e=grain=document.createElement('canvas');e.width=e.height=180;const c=e.getContext('2d');for(let k=0;k<1500;k++){c.fillStyle=k%2?'#fff':'#000';c.globalAlpha=.03+pre(k)*.06;c.fillRect(pre(k+.3)*180,pre(k+.7)*180,1.2,1.2)}return e}
const poly=(c,f,P)=>{c.fillStyle=f;c.beginPath();P.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
// stella a sette punte: il marchio
export const star=(r,q=.5,n=7)=>Array.from({length:n*2},(_,k)=>{const a=k*Math.PI/n-Math.PI/2,z=k%2?r*q:r;return[z*Math.cos(a),z*Math.sin(a)]});
// raggi: a sventaglio dall'alba (fan) o tutt'intorno (giro completo, per l'icona)
export function rays(c,x,y,r,L,{fan=true,open=1,t=0,seam=CREAM,dark=.0}={}){const span=fan?Math.PI*1.16:TAU,from=fan?-Math.PI/2-span/2:-Math.PI/2-TAU/14,w=span/7;L.forEach((n,k)=>{const o=out(open*7*.55-Math.abs(k-3)*.42);if(o<=0)return;const m=from+w*(k+.5),a=m-w/2*o,b=m+w/2*o,g=c.createRadialGradient(x,y,0,x,y,r);const col=dark?mix(NAT[n].c,INK,dark):NAT[n].c;g.addColorStop(0,mix(col,'#ffe9b0',.55));g.addColorStop(.28,mix(col,'#ffe2a0',.14));g.addColorStop(.75,col);g.addColorStop(1,mix(col,INK,.45));c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.arc(x,y,r*o,a,b);c.closePath();c.fill();
    // tre raggi chiari dentro ogni spicchio, che respirano piano
    for(let j=0;j<3;j++){const q=a+(b-a)*(.12+j*.3+.02*Math.sin(t*.5+k+j)),z=q+(b-a)*.09;c.fillStyle='#fff4d41c';c.beginPath();c.moveTo(x,y);c.arc(x,y,r*o,q,z);c.closePath();c.fill()}});
  if(seam)for(let k=0;k<=(fan?7:6);k++){const o=out(open*7*.55-Math.abs(k-3.5)*.42);if(o<=0)continue;const a=from+w*k,h=.0052;c.fillStyle=seam;c.beginPath();c.moveTo(x,y);c.arc(x,y,r*o,a-h,a+h);c.closePath();c.fill()}}
const cloud=(c,x,y,q,a)=>{for(const [f,o] of[['#7c5a44',3],[CREAM,0]]){c.globalAlpha=a*(o?.35:1);c.fillStyle=f;c.beginPath();c.ellipse(x,y+o*q,30*q,5*q,0,0,TAU);c.ellipse(x-9*q,y-4*q+o*q,11*q,6.500*q,0,0,TAU);c.ellipse(x+8*q,y-6*q+o*q,14*q,8.500*q,0,0,TAU);c.fill()}c.globalAlpha=1};
// o: t secondi, lead nazione al centro, px/py parallasse -1..1, p avanzamento entrata 0..1, y0 altezza dell'alba (0..1), size grandezza figure, floor colore su cui sfuma, crowd falso per i soli raggi
export function cover(c,w,h,o={}){const {t=0,lead='UK',px=0,py=0,p=1,floor=INK,crowd=true,planes=true,troops=true}=o,L=cast(lead),wide=w/h>1.1,hy=h*(o.y0??(wide?.74:.7)),cx=w/2+px*w*.006,R=Math.hypot(w,h)*1.02;
  c.save();c.beginPath();c.rect(0,0,w,h);c.clip();const g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#0c2a33');g.addColorStop(1,'#3b6a70');c.fillStyle=g;c.fillRect(0,0,w,h);
  rays(c,cx,hy,R,L,{open:p*1.5,t});
  // ombra ai bordi: tiene lo sguardo al centro
  const v=c.createRadialGradient(cx,hy*.72,Math.min(w,h)*.28,cx,hy*.72,Math.max(w,h)*.85);v.addColorStop(0,'#0c1f2600');v.addColorStop(1,'#0c1f26c4');c.fillStyle=v;c.fillRect(0,0,w,h);
  // il sole
  const u=Math.min(w,h*(wide?1.15:.62)),s0=u*.3*out(p*2);const G=c.createRadialGradient(cx,hy,0,cx,hy,s0*2.3);G.addColorStop(0,'#fff6d8');G.addColorStop(.35,'#ffe6a4bb');G.addColorStop(1,'#ffe6a400');c.fillStyle=G;c.fillRect(0,0,w,h);
  const K=u/390;for(let j=0;j<6;j++){const q=(.7+pre(j+3)*.9)*K,sp=(3+pre(j)*5)*K,x=((pre(j+9)*(w+160*K)+t*sp)%(w+160*K))-80*K;cloud(c,x+px*(4+j)*K,hy*(.16+j*.115)+py*3*K,q,.5*out(p*2-.6))}
  if(planes&&p>.35){const fly=(t_,n,x,y,k,f,tint)=>{const q=unit(t_,n,Math.max(.3,k)*2,tint);c.save();c.translate(x,y);c.scale(f*k,k);c.drawImage(q.e,q.x,q.y,q.w,q.h);c.restore()},z=out(p*2-.7);
    // formazione da sinistra, caccia da destra
    for(let j=0;j<5;j++){const x=-160*K+((t*13*K+w*.62*z+j*0)%(w+420*K))-Math.abs(j-2)*34*K,y=hy*(.13+.012*Math.sin(t*.7+j))+(j-2)*17*K;fly('bmb','UK',x,y,.36*K,1,.55)}
    for(let j=0;j<3;j++){const x=w+120*K-((t*24*K+w*.5*z)%(w+500*K))+Math.abs(j-1)*42*K,y=hy*.3+(j-1)*22*K+Math.sin(t*1.1+j)*3*K;fly('ftr','GER',x,y,.42*K,-1,.5)}}
  if(crowd&&pics){// ventaglio: il centro è il più grande e sta davanti
    const B=u*(o.size??(wide?.5:.56)),base=hy+Math.max(B*(wide?.3:.34),u*(wide?.125:.14));for(const d of[3,2,1,0])for(const sd of d?[-1,1]:[1]){const n=L[3+d*sd],k=[1,.8,.68,.6][d],z=B*k,e=out(p*2.6-1.15+(3-d)*-.12),x=cx+sd*[0,.235,.42,.575][d]*u*(wide?1.22:.93)*(.6+.4*e)+px*(3.5-d)*5*K,y=base-[0,.02,.035,.05][d]*B-z+(1-e)*B*.5+Math.sin(t*.8+d*1.7+sd)*1.1*K+py*(3-d)*2*K;if(e<=0)continue;c.globalAlpha=cl(e*1.6);const im=chief(n,z*(o.dpr||2),[0,.16,.32,.46][d]);const m=im.m/(im.width-2*im.m)*z;c.drawImage(im,x-z/2-m,y-m,z+2*m,z+m);c.globalAlpha=1}}
  // crinale e truppe in controluce
  const base=hy+u*(wide?.1:.115),rid=(A,W,ph)=>x=>Math.sin(x/(W*K)+ph)*A*K+Math.sin(x/(W*.37*K)+ph*2)*A*.35*K,line=(y,f,col)=>{const P=[];for(let x=-6;x<=w+6;x+=6)P.push([x,y+f(x)]);poly(c,col,[...P,[w+6,h],[-6,h]])};
  const f1=rid(5,92,1.2),f2=rid(4,60,4);line(base+4*K,f1,'#1b3d45');
  if(troops){const go=out(p*2-.9),n=Math.ceil(w/(74*K))+2,T=['arm','inf','inf','art','inf','htk','inf','inf'],S=w+150*K;for(let j=0;j<n;j++){const ty=T[j%8],k=(ty==='inf'?.42:.5)*K,x=((j*74*K+t*5*K)%S)-75*K,y=base+7*K+f1(x),q=unit(ty,'UK',k*2.500,.86);c.drawImage(q.e,x+q.x*k,y+(1-go)*40*K-(q.h+q.y)*k+q.y*k+2*K+(ty==='inf'?Math.abs(Math.sin(t*3+j))*-1.2*K:0),q.w*k,q.h*k)}}
  line(base+17*K,f2,'#0f2a32');const b=c.createLinearGradient(0,base+12*K,0,Math.min(h,base+u*.2));b.addColorStop(0,floor+'00');b.addColorStop(1,floor);c.fillStyle=b;c.fillRect(0,base+12*K,w,h);
  c.fillStyle=c.createPattern(dots(),'repeat');c.fillRect(0,0,w,h);c.restore()}
// disegna di continuo dentro una tela finché è visibile; un fotogramma ogni 33 ms basta
export function live(cv,get){let on=true,l=0,t0=performance.now(),px=0,py=0,tx=0,ty=0,W=0;const dpr=Math.min(2,devicePixelRatio||1),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||get().still;
  const mv=e=>{if(e.type==='deviceorientation'&&(e.beta==null||e.gamma==null))return;if(e.beta!=null){tx=cl(e.gamma/24,-1,1);ty=cl((e.beta-45)/30,-1,1)}else{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1}};addEventListener('pointermove',mv);addEventListener('deviceorientation',mv);
  const f=n=>{if(!on)return;if(!cv.isConnected||cv.closest('.via')){stop();return}const s=still();if(n-l>31&&!document.hidden){l=n;const w=cv.clientWidth,h=cv.clientHeight;if(w&&h){if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);W=0}px+=(tx-px)*.08;py+=(ty-py)*.08;const o=get();if(!s||!W||o.p<1||o.fa){const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);(o.fa||cover)(c,w,h,{dpr,...o,t:s?6:(n-t0)/1000+20,px:s?0:px,py:s?0:py});W=!o.fa&&(o.p>=1||o.p==null)?1:0}}}requestAnimationFrame(f)};
  const stop=()=>{on=false;removeEventListener('pointermove',mv);removeEventListener('deviceorientation',mv)};ready().then(()=>{W=0;requestAnimationFrame(f)});return stop}
