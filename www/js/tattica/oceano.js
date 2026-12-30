// L'oceano attorno a Midway visto dall'alto: dorsale sommersa, onde lunghe, atolli con laguna e piste, banchi di nubi con la loro ombra
import {B,G,P} from './scena.js';import {rng,ROVINE,INK,blocco,ombra} from './citta.js';import {LATO} from './esagoni.js';
const macchia=(c,x,y,r,f,g=f+'00')=>{const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,f);q.addColorStop(1,g.slice(0,7)+'00');c.fillStyle=q;c.fillRect(x-r,y-r,2*r,2*r)};
export function oceano(Q){const e=document.createElement('canvas');e.width=G.W*Q;e.height=G.H*Q;const c=e.getContext('2d',{alpha:false});c.scale(Q,Q);const r=rng(1942);ROVINE.length=0;c.lineCap=c.lineJoin='round';
  const m=c.createLinearGradient(0,0,G.W*.75,G.H);m.addColorStop(0,'#143f5c');m.addColorStop(.45,'#17506d');m.addColorStop(1,'#1f6580');c.fillStyle=m;c.fillRect(0,0,G.W,G.H);
  // fondali: chiazze scure al largo, dorsale chiara sotto gli atolli
  for(let k=0;k<70;k++)macchia(c,r()*G.W,r()*G.H*.75,90+r()*190,k%2?'#0b2c4538'.slice(0,7)+'':'#0b2c45','#0b2c45');
  c.globalAlpha=1;c.fillStyle='#17506dc8';c.fillRect(0,0,G.W,G.H);
  c.save();c.globalAlpha=.3;for(let k=0;k<46;k++){const t=k/45,[x,y]=P([-183.2+t*10.8,28.75-t*1.25+Math.sin(t*9)*.12]);macchia(c,x+(r()-.5)*70,y+(r()-.5)*60,60+r()*110,k%3?'#3f93a8':'#2a7690')}c.restore();
  c.save();c.globalAlpha=.34;for(let k=0;k<26;k++)macchia(c,r()*G.W,r()*G.H,120+r()*160,'#092338');c.restore();
  // onde lunghe, tutte nella stessa direzione, e qualche cresta bianca
  for(let k=0;k<1500;k++){const x=r()*G.W,y=r()*G.H,w=12+r()*26,a=r();c.strokeStyle=a<.55?'#8fd0dc26':a<.9?'#05203433':'#eafaff5c';c.lineWidth=a<.9?1.7:1.3;const v=a<.9?w:w*.45;c.beginPath();c.moveTo(x-v,y+v*.22);c.quadraticCurveTo(x-v*.4,y-v*.25,x,y);c.quadraticCurveTo(x+v*.4,y+v*.16,x+v,y-v*.2);c.stroke()}
  // meridiani e paralleli come su una carta nautica
  c.save();c.setLineDash([14,10]);c.lineWidth=1.4;c.strokeStyle='#dff3f538';c.fillStyle='#e6f6f790';c.font='600 19px BarlowC,sans-serif';for(let l=-182;l<=-173;l+=2){const [x]=P([l,30]);c.beginPath();c.moveTo(x,0);c.lineTo(x,G.H);c.stroke();c.fillText(l===-180?'180°':l<-180?`${360+l}° E`:`${-l}° W`,x+7,G.H-14)}for(let l=28;l<=32;l+=2){const [,y]=P([-180,l]);c.beginPath();c.moveTo(0,y);c.lineTo(G.W,y);c.stroke();c.fillText(`${l}° N`,12,y-8)}c.restore();
  for(const [o,f] of[[1.2,'#eafcff2b'],[0,'#04192a66']]){c.strokeStyle=f;c.lineWidth=1.25;c.beginPath();for(let i=0;i<G.n;i++)for(let k=0;k<7;k++){const [a,b]=G.ang(i,k%6);c[k?'lineTo':'moveTo'](a,b+o)}c.stroke()}
  for(const a of B.ATOLLI)atollo(c,a,r);rosa(c);
  c.save();c.fillStyle='#e6f6f7';c.textAlign='center';c.globalAlpha=.36;c.font='600 46px BarlowC,sans-serif';try{c.letterSpacing='14px'}catch{}c.translate(G.W*.42,G.H*.905);c.rotate(-.04);c.fillText('OCEANO PACIFICO',0,0);c.restore();
  // banchi di nubi: prima le ombre sul mare, poi il bianco
  const N=B.NUBI.map(p=>{const i=G.presso(...P(p));return[G.X[i],G.Y[i]]}),L=N.flatMap(([x,y])=>Array.from({length:15},()=>{const a=r()*6.283,d=Math.sqrt(r());return[x+Math.cos(a)*d*52,y+Math.sin(a)*d*36,20+r()*22]}));L.sort((a,b)=>a[1]-b[1]);
  for(const [x,y,q] of L)macchia(c,x+34,y+46,q*1.7,'#03141f55'.slice(0,7)+'44','#03141f');
  for(const [x,y,q] of L){macchia(c,x+3,y+7,q*1.45,'#7f97a688','#7f97a6')}for(const [x,y,q] of L)macchia(c,x,y,q*1.25,'#e9f0f2b0','#e9f0f2');for(const [x,y,q] of L)macchia(c,x-q*.25,y-q*.35,q*.75,'#ffffffcc','#ffffff');
  {const n=document.createElement('canvas');n.width=n.height=160;const k=n.getContext('2d'),D=k.createImageData(160,160),R=rng(5);for(let i=0;i<25600;i++){const v=R();D.data[i*4]=D.data[i*4+1]=D.data[i*4+2]=v>.5?255:0;D.data[i*4+3]=R()*11}k.putImageData(D,0,0);c.fillStyle=c.createPattern(n,'repeat');c.fillRect(0,0,G.W,G.H)}
  return e}
// anello di corallo: acque basse, schiuma, laguna turchese, isolotti di sabbia
function atollo(c,{k,p,r:z},r){const i=G.presso(...P(p)),X=G.X[i],Y=G.Y[i]-6,R=46*z,giro=(d,o=0)=>{c.beginPath();for(let j=0;j<=40;j++){const a=j/40*6.283,q=R*d*(1+.07*Math.sin(a*3+z*9)+.04*Math.sin(a*7+z*4));c[j?'lineTo':'moveTo'](X+Math.cos(a)*q*1.08,Y+o+Math.sin(a)*q*.8)}c.closePath()};
  macchia(c,X,Y,R*2.6,'#58b9bcb0','#58b9bc');for(const [d,f] of[[1.35,'#4fb3b8a0'],[1.18,'#7fd3cbb0']]){giro(d);c.fillStyle=f;c.fill()}giro(1);c.fillStyle='#57c4c0';c.fill();giro(.82);c.fillStyle='#35a0ab';c.fill();giro(.55);c.fillStyle='#2b8d9d';c.fill();
  giro(1.02);c.setLineDash([22,5,9,6]);c.strokeStyle='#f6fffb';c.lineWidth=5;c.stroke();c.setLineDash([]);giro(.95);c.strokeStyle='#d9c48e';c.lineWidth=2.2;c.setLineDash([30,16]);c.stroke();c.setLineDash([]);
  const isola=(x,y,a,b,w=0)=>{c.save();c.translate(X+x,Y+y);c.rotate(w);c.fillStyle='#05203455';c.beginPath();c.ellipse(3,5,a+2,b+2,0,0,7);c.fill();c.fillStyle='#fdf6da';c.beginPath();c.ellipse(0,0,a+3,b+3,0,0,7);c.fill();c.fillStyle='#ecd9a0';c.beginPath();c.ellipse(0,0,a,b,0,0,7);c.fill();c.fillStyle='#9fae68';c.beginPath();c.ellipse(0,0,a*.74,b*.7,0,0,7);c.fill();c.restore()};
  if(k==='mid'){isola(-17,17,17,9,-.25);isola(17,18,15,11,.1);c.save();c.translate(X+17,Y+18);c.strokeStyle='#6d6a5e';c.lineWidth=3.4;c.beginPath();c.moveTo(-10,5);c.lineTo(10,-4);c.moveTo(-9,-5);c.lineTo(9,6);c.moveTo(-2,-9);c.lineTo(-3,9);c.stroke();c.strokeStyle='#f4efdf';c.lineWidth=.7;c.setLineDash([2.4,2]);c.beginPath();c.moveTo(-10,5);c.lineTo(10,-4);c.moveTo(-9,-5);c.lineTo(9,6);c.stroke();c.restore();c.strokeStyle=INK;c.lineWidth=.8;for(const [x,y] of[[-24,17],[-14,14],[-18,22]]){ombra(c,X+x,Y+y,9,5,5);blocco(c,X+x,Y+y,9,5,5,'#c3b48c','#e9dfc0')}}
  else{isola(0,R*.52,11*z+3,4*z+2,.1);isola(-R*.6,R*.2,5*z+1,3*z+1);if(k==='per')isola(R*.62,R*.1,6,3,.4)}}
// rosa dei venti
function rosa(c){const [x,y]=[G.W-120,G.H-130];c.save();c.translate(x,y);c.globalAlpha=.62;c.strokeStyle='#e6f6f7';c.lineWidth=1.4;for(const q of[46,40]){c.beginPath();c.arc(0,0,q,0,7);c.stroke()}for(let k=0;k<8;k++){c.save();c.rotate(k*Math.PI/4);const l=k%2?34:58;c.fillStyle='#e6f6f7';c.beginPath();c.moveTo(0,-l);c.lineTo(7,-9);c.lineTo(0,0);c.fill();c.fillStyle='#0b2c45';c.beginPath();c.moveTo(0,-l);c.lineTo(-7,-9);c.lineTo(0,0);c.fill();c.restore()}c.fillStyle='#e6f6f7';c.font='700 22px BarlowC,sans-serif';c.textAlign='center';c.fillText('N',0,-64);c.restore()}
