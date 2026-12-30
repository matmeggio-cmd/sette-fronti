// Il film d'apertura: i fronti si accendono sull'Europa, sette capitali lanciano la loro luce, un colpo di cannone apre l'alba.
// Usa solo le forme della mappa del mondo; dopo il lampo la scena è la copertina, la stessa del menu.
import {MAPPE,R,NAT} from './data.js';import {border} from './war.js';import {mix} from './units.js';import {cover,cast,INK,CREAM} from './copertina.js';
export const DURATA=8.2,LAMPO=5.6,FRASI=[[.25,'Il mondo è in guerra.'],[2.85,'Sette nazioni. Sette comandanti.'],[5.75,'Gli ordini restano segreti, fino all’ultimo.']];
// che cosa si sente e quando: [secondo, suono, opzioni]
export const COLONNA=[[.5,'lontano',{p:.3,v:.9,libero:1}],[1.1,'raf_lont',{p:-.4,v:.7}],[1.7,'lontano',{p:-.2,v:1,libero:1}],[2.4,'lontano',{p:.5,v:.9,libero:1}],...[0,1,2,3,4,5,6].map(k=>[3.1+k*.26,'order',{p:k/3-1,v:.45,r:.85+k*.05}]),[LAMPO,'cannone',{v:1,libero:1,e:.5}],[LAMPO+.04,'boom',{v:.8,e:.4}]];
const TAU=Math.PI*2,W=2400,H=1103,EU=[1000,60,620,640],cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mv=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-(1-cl(x))**3,L=(a,b,t)=>a+(b-a)*t,caso=a=>{const t=Math.sin(a*91.7)*4e4;return t-Math.floor(t)};
const VERSO=['USA','UK','ITA','GER','USSR','CHN','JAP'];
let S=null;
// tele pronte prima di cominciare: mondo spento, mondo a colori, Europa ingrandita; e le linee dei fronti
export function prepara(){if(S)return S;const m=MAPPE.ww,terre=m.ids.filter(i=>!R[i].sea).map(i=>({i,o:R[i].o,p:new Path2D(R[i].p)})),morte=new Path2D(m.dead);
  const tela=(k,[x,y,w,h],q)=>{const e=document.createElement('canvas');e.width=w*k;e.height=h*k;const c=e.getContext('2d');c.setTransform(k,0,0,k,-x*k,-y*k);c.lineJoin='round';
    c.strokeStyle='#8fc3c02e';c.lineWidth=7;for(const t of terre)c.stroke(t.p);c.fillStyle='#1d3a41';c.fill(morte,'evenodd');for(const t of terre){c.fillStyle=mix(NAT[t.o]?.c||'#777',INK,q);c.fill(t.p,'evenodd')}c.strokeStyle='#0a181d';c.lineWidth=1;for(const t of terre)c.stroke(t.p);
    // il bordo in alto della carta sfuma, altrimenti si vede il taglio
    if(!y){const g=c.createLinearGradient(0,0,0,150);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.globalCompositeOperation='destination-out';c.fillStyle=g;c.fillRect(0,0,W,150)}return e};
  const lato=i=>NAT[R[i].o]?.s,F=[];for(const a of m.ids)if(!R[a].sea)for(const b of R[a].adj)if(a<b&&!R[b]?.sea&&lato(a)&&lato(b)&&lato(a)!==lato(b))for(const r of border(a,b)){let l=0;for(let j=1;j<r.length;j++)l+=Math.hypot(r[j][0]-r[j-1][0],r[j][1]-r[j-1][1]);if(l>6)F.push({r,l,q:caso(F.length+2)*.7})}
  return S={buio:tela(1,[0,0,W,H],.72),colori:tela(1,[0,0,W,H],.3),europa:tela(2.2,EU,.72),F}}
const alone=(c,x,y,r,col,a)=>{if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=1};
export function film(c,w,h,o){const T=o.film;
  if(T>=LAMPO){const a=T-LAMPO,d=Math.max(0,1-a/.45)**2*9;c.save();c.translate(Math.sin(a*71)*d,Math.cos(a*57)*d);cover(c,w,h,{...o,p:L(.39,1,cl(a/2.3))});c.restore();if(a<.7){c.globalAlpha=(1-a/.7)**2;c.fillStyle='#fff6dc';c.fillRect(0,0,w,h);c.globalAlpha=1}return}
  const s=prepara(),wide=w/h>1.1,hy=h*(o.y0??.7),cx=w/2,z=mv((T-2.5)/1.5),fine=mv((T-4.95)/.65),K0=Math.max(h/600,w/900)*(1-.1*cl(T/2.6)),K1=Math.min(w/1720,h*.62/1000),K=Math.exp(L(Math.log(K0),Math.log(K1),z)),mx=L(1295,1336,z),my=L(318,430,z),sy=L(h*.44,wide?h*.62:h*.6,z),X=x=>cx+(x-mx)*K,Y=y=>sy+(y-my)*K;
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#08161b');g.addColorStop(.6,'#123640');g.addColorStop(1,INK);c.fillStyle=g;c.fillRect(0,0,w,h);
  const spento=1-fine*.75,qui=(e,x,y,W_,H_,a)=>{c.globalAlpha=a*spento;c.drawImage(e,X(x),Y(y),W_*K,H_*K)};for(const q of[-W,0,W])if(X(q+W)>0&&X(q)<w)qui(s.buio,q,0,W,H,1);if(z<1){c.globalAlpha=1;qui(s.europa,...EU,1-z)}const col=mv((T-3)/1.9);if(col>0)for(const q of[-W,0,W])if(X(q+W)>0&&X(q)<w)qui(s.colori,q,0,W,H,col*.9);c.globalAlpha=1;
  // i fronti prendono fuoco, e scoppi lungo le linee
  c.save();c.globalCompositeOperation='lighter';c.lineJoin=c.lineCap='round';const ff=(1-z*.65)*(1-fine)*cl(T*3);
  for(const f of s.F){const p=mv((T-.15-f.q)/1.1);if(p<=0)continue;const path=()=>{c.beginPath();f.r.forEach(([x,y],j)=>j?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)))};path();c.setLineDash([f.l*K*p+.1,1e5]);for(const [e,q,a] of[['#ff5a14',13,.16],['#ff8a2a',5.5,.5],['#ffe2a0',1.7,1]]){c.strokeStyle=e;c.lineWidth=q*(1-z*.55);c.globalAlpha=a*ff*(.82+.18*Math.sin(T*9+f.q*30));c.stroke()}}c.setLineDash([]);
  if(s.F.length)for(let j=0;j<34;j++){const t0=.4+j*.115,a=(T-t0)/.42;if(a<0||a>1)continue;const f=s.F[caso(j+5)*s.F.length|0],q=f.r[caso(j+50)*f.r.length|0],r=(9+caso(j)*15)*(1-z*.5);alone(c,X(q[0]),Y(q[1]),r*(.5+a*1.2),a<.25?'#fff1c4':'#ff8a2a',(1-a)*ff)}
  c.restore();
  // sette luci: nascono dalle capitali e si raccolgono dove sorgerà il sole
  const A=cast(o.lead||'UK'),sp=Math.PI*1.16,lung=Math.hypot(w,h);
  VERSO.forEach((n,k)=>{const e=T-3.1-k*.26;if(e<=0)return;const r=R[NAT[n].cap],k3=A.indexOf(n),ang=-Math.PI/2-sp/2+sp/7*(k3+.5),bx=L(X(r.x),cx,fine),by=L(Y(r.y),hy,fine),dir=L(-Math.PI/2+(k3-3)*.035,ang,fine),mez=L(.026,sp/14,fine**1.5),l=lung*out(e/.55),G=c.createRadialGradient(bx,by,0,bx,by,Math.max(1,l)),q=mix(NAT[n].c,'#ffe9b0',.35);G.addColorStop(0,'#fff3cf');G.addColorStop(.12,q);G.addColorStop(1,L(0,1,fine)>.5?NAT[n].c:NAT[n].c+'40');
    c.globalAlpha=.92;c.fillStyle=G;c.beginPath();c.moveTo(bx,by);c.arc(bx,by,l,dir-mez,dir+mez);c.closePath();c.fill();c.globalAlpha=1;alone(c,bx,by,(16+22*Math.max(0,1-e/.35))*(1+fine),'#fff3cf',.95);
    if(e<.7){c.globalAlpha=1-e/.7;c.strokeStyle=CREAM;c.lineWidth=2;c.beginPath();c.arc(bx,by,6+e*52,0,TAU);c.stroke();c.globalAlpha=1}});
  alone(c,cx,hy,Math.min(w,h)*.5*fine,'#fff6d8',fine);
  const v=c.createRadialGradient(w/2,h*.45,Math.min(w,h)*.35,w/2,h*.45,Math.max(w,h)*.75);v.addColorStop(0,'#08161b00');v.addColorStop(1,'#08161bd0');c.fillStyle=v;c.fillRect(0,0,w,h);const b=c.createLinearGradient(0,h*.72,0,h);b.addColorStop(0,INK+'00');b.addColorStop(1,INK);c.fillStyle=b;c.fillRect(0,h*.7,w,h*.3);
  if(o.attesa){c.fillStyle='#08161b99';c.fillRect(0,0,w,h)}else if(T<.5){c.globalAlpha=(.5-T)*1.2;c.fillStyle='#08161b';c.fillRect(0,0,w,h);c.globalAlpha=1}}
