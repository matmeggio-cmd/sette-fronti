// Effetti dell'azione sulle mappe standard: spari secondo l'arma, aerei, scoppi, perdite, conquiste, crateri.
// Solo grafica: leggono ciò che tutti vedono. Misure in punti dello schermo, moltiplicate per s (più piccole da lontano).
<<<<<<< HEAD
import {R,U,NAT} from './data.js';import {pedina} from './mapview.js';import {stile,arma} from './epoca.js';import * as X from './armi.js';
=======
import {R,U,NAT,veste} from './data.js';import {pedina} from './mapview.js';
>>>>>>> catalogo
const TAU=Math.PI*2,mix=(a,b,k)=>a+(b-a)*k,lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const rng=q=>()=>{q=(q*1664525+1013904223)|0;return(q>>>8)/16777216};
const tondo=(...st)=>{const e=document.createElement('canvas');e.width=e.height=64;const c=e.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);st.forEach(([k,f])=>g.addColorStop(k,f));c.fillStyle=g;c.fillRect(0,0,64,64);return e};
const SCU=tondo([0,'#3a332dd0'],[.6,'#3a332d70'],[1,'#3a332d00']),CHI=tondo([0,'#d8d2c4c0'],[.6,'#d8d2c460'],[1,'#d8d2c400']),FUO=tondo([0,'#fff6c8ff'],[.3,'#ffc04ae0'],[.65,'#ff6a2090'],[1,'#ff4a1000']),SPR=tondo([0,'#ffffffe0'],[.5,'#e4f4f490'],[1,'#e4f4f400']);
const mette=(c,q,x,y,r,a=1)=>{if(r<=0||a<=0)return;c.globalAlpha=Math.min(1,a);c.drawImage(q,x-r,y-r,r*2,r*2);c.globalAlpha=1};
// le armi in campo: f fucili, c cannoni, a artiglieria, v caccia, b bombardieri, n navi, s siluri
const ARMA=t=>{const u=U[t];if(!u||u.k==='T'||t==='bun')return'';if(u.k==='A')return t==='bmb'||t==='b29'||t==='tac'?'b':'v';if(u.k==='N')return t==='ss'?'s':'n';return t==='art'?'a':['arm','htk','tdk','gen'].includes(t)?'c':'f'};
// nelle altre epoche: l lame, r frecce, p pietre, m moschetti, k cannoni ad avancarica, g magia, d fuoco di drago, x raggi, y plasma, z zanne
const LET={lancia:'l',spada:'l',mazza:'l',freccia:'r',dardo:'r',pietra:'p',moschetto:'m',archibugio:'m',mitraglia:'m',cannone:'k',bombarda:'k',magia:'g',fuoco:'d',raggio:'x',plasma:'y',acido:'z',zanne:'z'},DIS={l:'spada',r:'freccia',p:'pietra',m:'moschetto',k:'cannone',g:'magia',d:'fuoco',x:'raggio',y:'plasma',z:'zanne'};
// prima le armi che si vedono di più: sulla mappa se ne disegnano tre
export const armi=(u,n)=>{const S=stile();return[...new Set(Object.keys(u||{}).filter(t=>u[t]>0).map(t=>{const a=ARMA(t);return S&&a&&!'vb'.includes(a)?LET[arma(t,NAT[n]?n:undefined)]||a:a}))].sort((a,b)=>S?'ydgpkxmrzl'.indexOf(a)-'ydgpkxmrzl'.indexOf(b):0).join('')};
// ciò che arriva da un altro dispositivo si ripulisce prima di disegnarlo
export function pulito(f){const a=v=>typeof v==='string'?v.replace(/[^fcavbnslrpmkgdxyz]/g,'').slice(0,6):'',l=v=>Array.isArray(v)&&NAT[v[0]]&&U[v[1]]&&v[2]>0?[v[0],v[1],Math.min(99,v[2]|0)]:null;f.A=a(f.A);f.D=a(f.D);f.da=R[f.da]?f.da:null;f.pa=l(f.pa);f.pd=l(f.pd);f.nA=NAT[f.nA]?f.nA:null;f.nD=NAT[f.nD]?f.nD:null;f.gh=!!f.gh;return f}
export const scala=m=>lim(m.z*.62,.5,1.15)*(m.big||1);
const vampa=(c,x,y,ex,ey,k,r)=>{if(k<0||k>1)return;mette(c,FUO,x,y,r*(1.2-k*.4),1-k);mette(c,CHI,x+ex*r*.7*k,y+ey*r*.7*k-r*.4*k,r*(.5+k),.7*(1-k))};
// un colpo da (x,y) a (u,v), con k da 0 a 1
function sparo(c,t,k,x,y,u,v,s){if(k<=0||k>=1)return;const l=Math.hypot(u-x,v-y)||1,ex=(u-x)/l,ey=(v-y)/l;c.lineCap='round';
  if(t==='f'){for(let j=0;j<9;j++){const q=k*2.3-j*.15;if(q<=0||q>=1)continue;if(q<.3)mette(c,FUO,x+Math.sin(j*7)*5*s,y+Math.cos(j*5)*5*s,9*s);const w=Math.sin(j*4.7)*12*s,X=mix(x,u,q)-ey*w*q,Y=mix(y,v,q)+ex*w*q;for(const [f,h] of[['#5a2a0c88',4],['#fff0ae',2]]){c.strokeStyle=f;c.lineWidth=h*s;c.beginPath();c.moveTo(X,Y);c.lineTo(X-ex*14*s,Y-ey*14*s);c.stroke()}}}
  else if(t==='a'){for(let j=0;j<3;j++){const q=(k-j*.13)/.72;vampa(c,x,y,ex,ey,q*2.6,20*s);if(q<=0||q>=1)continue;const X=mix(x,u+(j-1)*16*s,q),Y=mix(y,v,q),h=Math.sin(q*Math.PI)*(34*s+l*.3);c.fillStyle='#0e151266';c.beginPath();c.ellipse(X,Y+4*s,5*s,2.5*s,0,0,TAU);c.fill();for(let m=1;m<5;m++){const w=q-m*.035;if(w>0)mette(c,CHI,mix(x,u+(j-1)*16*s,w),mix(y,v,w)-Math.sin(w*Math.PI)*(34*s+l*.3),(2+m)*s,.5*(1-m/5))}c.fillStyle='#241f1a';c.beginPath();c.arc(X,Y-h,4*s,0,TAU);c.fill();c.fillStyle='#ffcf70';c.beginPath();c.arc(X-s,Y-h-s,1.6*s,0,TAU);c.fill()}}
  else if(t==='s'){const q=Math.min(1,k*1.15);for(let m=0;m<12;m++){const w=q-m*.035;if(w>0)mette(c,SPR,mix(x,u,w),mix(y,v,w),(3+m*.7)*s,.75*(1-m/12)*(1-Math.max(0,k*1.15-1)*6))}}
  else{const N=t==='n'?3:2,r=(t==='n'?26:21)*s;for(let j=0;j<N;j++){const o=(j-(N-1)/2)*11*s,q=(k-j*.16)*2.4,X=x-ey*o,Y=y+ex*o;vampa(c,X,Y,ex,ey,q*.7,r);if(q<=0||q>=1)continue;const w=Math.max(0,q-.24);for(const [f,h] of[['#ff8a2a66',9],['#ffe9a0',3.6]]){c.strokeStyle=f;c.lineWidth=h*s;c.beginPath();c.moveTo(mix(X,u,q),mix(Y,v,q));c.lineTo(mix(X,u,w),mix(Y,v,w));c.stroke()}}}}
// aerei visti dall'alto, nel colore della nazione. a: verso di volo
const ALA=new Path2D('M11-5L1-41H-9L-11-5V5L-9 41H1L11 5Z'),CODA=new Path2D('M-23-3L-28-15H-34L-33 15H-28L-23 3Z'),ALAC=new Path2D('M12-5L6-27H-3L-5-4V4L-3 27H6L12 5Z'),CODAC=new Path2D('M-18-2L-22-10H-27L-26 10H-22L-18 2Z');
// nelle epoche senza eliche: bestie alate e navicelle viste dall'alto, [ali, corpo, luce]
const BESTIA=[new Path2D('M12-4L16-20L8-42L4-32L-3-38L-5-26L-13-30L-11-14L-9-4V4L-11 14L-13 30L-5 26L-3 38L4 32L8 42L16 20L12 4Z'),new Path2D('M36 0L31-4L22-3L10-5L-12-4L-32-1.500L-44-5L-40 0L-44 5L-32 1.500L-12 4L10 5L22 3L31 4Z'),new Path2D('M12-6L15-20L8-38L10-20ZM12 6L15 20L8 38L10 20ZM28-1H-30V1H28Z')],NAVICELLA=[new Path2D('M10-5L-14-30H-24L-18-5V5L-24 30H-14L10 5Z'),new Path2D('M36 0L14-6H-22L-26-3V3L-22 6H14Z'),new Path2D('M20 0L10-3H2V3H10ZM-6-10L-18-26H-20L-12-8ZM-6 10L-18 26H-20L-12 8Z')],ALATE=/^(grifone|viverna|drago|stormo)$/,ASTRI=/^(stellare|stellarebis|orbitale)$/;
const altra=b=>{const v=veste(b?'bmb':'ftr');return ALATE.test(v)?BESTIA:ASTRI.test(v)?NAVICELLA:0};
function aereo(c,x,y,a,s,col,b){const z=altra(b);if(z){c.save();c.translate(x,y);c.rotate(a);c.scale(s*(b?1:.7),s*(b?1:.7));c.lineJoin='round';c.strokeStyle='#13211f';c.lineWidth=3;c.stroke(z[0]);c.stroke(z[1]);c.fillStyle=col;c.fill(z[0]);c.fillStyle='#00000030';c.fill(z[0]);c.fillStyle=col;c.fill(z[1]);c.fillStyle='#ffffff55';c.fill(z[2]);c.restore();return}
  c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.lineJoin='round';c.strokeStyle='#13211f';c.lineWidth=3;const P=b?[ALA,CODA]:[ALAC,CODAC];for(const p of P)c.stroke(p);c.beginPath();c.ellipse(b?-2:-3,0,b?34:24,b?6.5:5,0,0,TAU);c.stroke();c.fillStyle=col;for(const p of P)c.fill(p);c.fill();c.fillStyle='#ffffff45';c.fillRect(b?-5:-1,b?-37:-24,4,b?74:48);c.beginPath();c.ellipse(0,-1.8,b?26:18,1.9,0,0,TAU);c.fill();c.fillStyle='#d9eef2';c.beginPath();c.ellipse(b?14:3,0,b?6:5,3,0,0,TAU);c.fill();if(b){c.fillStyle='#13211f';for(const q of[-24,-13,13,24])c.fillRect(6,q-2,8,4)}c.fillStyle='#f6f2dc77';for(const q of b?[-24,-13,13,24]:[0]){c.beginPath();c.ellipse(b?16:22,q,1.6,b?6:9,0,0,TAU);c.fill()}c.restore()}
function stormo(c,k,x,y,ex,ey,s,col,b,W){if(k<=0||k>=1)return;const a=Math.atan2(ey,ex),D=W*.55+160*s,L=b?[[0,0],[-44,-58],[-44,58]]:[[0,-26],[-34,26]],e=mix(-1,1,k),pos=(o,w)=>[x+ex*D*e+ex*o*s-ey*w*s,y+ey*D*e+ey*o*s+ex*w*s-(b?16:26)*s],z=(b?.7:.74)*s;
  c.fillStyle='#0b131040';for(const [o,w] of L){const [X,Y]=pos(o,w);c.save();c.translate(X+16*s,Y+46*s);c.rotate(a);c.scale(z*.9,z*.8);c.fill((altra(b)||[b?ALA:ALAC])[0]);c.beginPath();c.ellipse(-2,0,b?34:24,6,0,0,TAU);c.fill();c.restore()}
  if(b)for(let j=0;j<5;j++){const q=(k-.4-j*.02)/.14;if(q<=0||q>=1)continue;const X=x+(j-2)*15*s-ex*(1-q)*42*s,Y=mix(y-20*s,y+(j%2)*10*s,q*q)-ey*(1-q)*42*s;c.save();c.translate(X,Y);c.rotate(mix(a,Math.PI/2,q*.7));c.fillStyle='#262a22';c.beginPath();c.ellipse(0,0,6*s,2.6*s,0,0,TAU);c.fill();c.fillRect(-8*s,-3*s,3*s,6*s);c.restore()}
  else for(let j=0;j<6;j++){const q=(k-.3-j*.025)/.16;if(q<=0||q>=1)continue;const [X,Y]=pos(20,j%2?26:-26);c.strokeStyle='#fff0ae';c.lineWidth=2*s;c.lineCap='round';c.beginPath();const u=mix(X,x,q),v=mix(Y,y,q);c.moveTo(u,v);c.lineTo(u-ex*12*s,v-ey*12*s);c.stroke()}
  for(const [o,w] of L){const [X,Y]=pos(o,w);aereo(c,X,Y,a+Math.sin(k*18+w)*.02,z,col,b)}}
// lampo, onda d'urto, schegge e fumo; sull'acqua colonne di spruzzi
function scoppio(c,k,x,y,s,seme,n,mare){if(k<=0||k>=1)return;const r=rng(seme*7919+13);
  if(k<.35){const q=k/.35;c.strokeStyle=`rgba(255,240,200,${.8*(1-q)})`;c.lineWidth=(5*(1-q)+1)*s;c.beginPath();c.ellipse(x,y+4*s,(16+q*62)*s,(10+q*40)*s,0,0,TAU);c.stroke()}
  for(let j=0;j<n;j++){const X=x+(r()-.5)*62*s,Y=y+(r()-.5)*36*s,d=j*.045,g=(11+r()*11)*s,q=(k-d)/(1-d);if(q<=0)continue;
    if(mare){const h=Math.sin(Math.min(1,q*1.25)*Math.PI)*g*3.2;for(let m=0;m<5;m++)mette(c,SPR,X+(m%2?1:-1)*m*.8*s,Y-h*m/4,g*(.75-m*.09)*(1+q*.5),.95*(1-q));if(j%2&&q<.7)mette(c,SCU,X+q*10*s,Y-q*40*s,g*(.6+q),.6*(1-q/.7))}
    else{mette(c,SCU,X+q*12*s,Y-q*42*s,g*(.8+q*1.4),.85*(1-q));mette(c,CHI,X+q*18*s-4,Y-q*56*s,g*(.4+q*1.2),.4*(1-q))}
    if(q<.45)mette(c,FUO,X,Y-q*12*s,g*(1.8-q*2.2),1-q*1.6)}
  if(k<.7)for(let j=0;j<12+n*3;j++){const a=r()*TAU,v=(20+r()*52)*s,h=(18+r()*38)*s,m=(1.3+r()*1.9)*s,q=k/.7;c.globalAlpha=1-q*q;c.fillStyle=mare?'#f2fbfb':r()<.35?'#ffb648':'#3b3128';c.fillRect(x+Math.cos(a)*v*q-m,y+Math.sin(a)*v*.6*q-h*4*q*(1-q)-m,m*2,m*2)}c.globalAlpha=1}
// perdite: sagoma e numero, nel colore di chi le ha subite
function perdita(c,k,[n,t,q],x,y,s,px){if(k<=0||k>=1)return;const z=(k<.14?.4+k/.14*.8:k<.24?1.2-(k-.14)*2:1)*Math.max(.8,s);c.save();c.translate(x,y-k*20*s);c.scale(z,z);c.globalAlpha=k<.72?1:(1-k)/.28;c.font='700 20px BarlowC,sans-serif';c.textAlign='left';c.textBaseline='middle';const T='−'+q,w=c.measureText(T).width+40;c.fillStyle='#0c1a18e8';c.beginPath();c.roundRect(-w/2,-14,w,28,9);c.fill();pedina(c,t,n,-w/2+16,-1,23,px*z);c.lineWidth=4;c.lineJoin='round';c.strokeStyle='#13211f';c.strokeText(T,-w/2+34,1);c.fillStyle='#fff';c.fillText(T,-w/2+34,1);c.restore()}
// ---------- le stesse cose nelle altre epoche ----------
// bestie alate e astronavi viste dall'alto. f: battito d'ali
export function alato(c,x,y,a,s,col,b,f,st){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.lineJoin='round';c.strokeStyle='#13211f';c.lineWidth=3;
  if(st){const P=new Path2D(b?'M36 0C28-9 12-11 0-11L-12-34H-24L-20-11L-30-7V7L-20 11L-24 34H-12L0 11C12 11 28 9 36 0Z':'M30 0L2-6L-14-24H-22L-17-5V5L-22 24H-14L2 6Z');for(const w of b?[-7,7]:[0]){X.met(c,X.FREDDO,-28,w,b?13:10,.9,.6)}c.stroke(P);c.fillStyle=col;c.fill(P);c.fillStyle='#ffffff48';c.fillRect(b?-18:-12,-2,b?42:30,2.400);c.fillStyle='#a8f4ff';c.beginPath();c.ellipse(b?18:9,0,b?7:6,3.200,0,0,TAU);c.fill();c.restore();return}
  const k=b?1.25:.85,A=.62+.38*Math.abs(f);for(const q of[-1,1]){const P=new Path2D(`M${10*k} ${q*3*k}C${14*k} ${q*20*k*A} ${6*k} ${q*36*k*A} ${-6*k} ${q*44*k*A}C${-7*k} ${q*34*k*A} ${-9*k} ${q*32*k*A} ${-16*k} ${q*30*k*A}C${-11*k} ${q*22*k*A} ${-14*k} ${q*18*k*A} ${-20*k} ${q*15*k*A}C${-12*k} ${q*10*k} ${-10*k} ${q*6*k} ${-8*k} ${q*3*k}Z`);c.stroke(P);c.fillStyle=col;c.fill(P);c.strokeStyle='#13211f70';c.lineWidth=1.600;c.beginPath();c.moveTo(6*k,q*5*k);c.lineTo(-6*k,q*42*k*A);c.moveTo(3*k,q*5*k);c.lineTo(-15*k,q*29*k*A);c.stroke();c.strokeStyle='#13211f';c.lineWidth=3}
  const T=new Path2D(`M${30*k} 0L${22*k} ${-4*k}L${14*k} ${-3*k}C${4*k} ${-7*k} ${-8*k} ${-6*k} ${-20*k} ${-2*k}L${-40*k} ${f*5*k}L${-20*k} ${2*k}C${-8*k} ${6*k} ${4*k} ${7*k} ${14*k} ${3*k}L${22*k} ${4*k}Z`);c.stroke(T);c.fillStyle=b?'#4a5a48':'#8a6a3c';c.fill(T);c.fillStyle='#ffffff30';c.fillRect(-18*k,-1.500*k,36*k,1.600*k);c.restore()}
// uno scoppio semplice: dove non c'è polvere da sparo è solo polvere e sassi
export const senzaBotto=(c,x,y,p)=>{const S=stile();if(!S||!/antica|medio|fantasy/.test(S.armi))return false;X.polvere(c,x,y+6,1.6,p,.4,8,9);X.zolle(c,x,y,1.4,p,.3,12);X.urto(c,x,y,16,p*2,.2);return true};
function volata(c,k,x,y,ex,ey,s,col,b,W,st){if(k<=0||k>=1)return;const a=Math.atan2(ey,ex),D=W*.55+160*s,L=b?[[0,0]]:[[0,-28],[-34,28]],e=mix(-1,1,k),pos=(o,w)=>[x+ex*D*e+ex*o*s-ey*w*s,y+ey*D*e+ey*o*s+ex*w*s-(b?20:28)*s];
  for(const [o,w] of L){const [u,v]=pos(o,w);mette(c,SCU,u+16*s,v+46*s,(b?34:22)*s,.5)}
  if(k>.26&&k<.62){const [u,v]=pos(b?34:22,0);if(st)for(let j=0;j<(b?3:2);j++)X.tiro(c,b?'plasma':'raggio',(k-.28-j*.05)/.12,u,v,x+(j-1)*16*s,y+(j%2)*8*s,s*1.2,.3+j*.2,{caldo:1});else if(b)X.tiro(c,'fuoco',(k-.28)/.14,u,v,x,y,s*1.500,.4,{})}
  for(const [o,w] of L){const [u,v]=pos(o,w);alato(c,u,v,a,(b?.95:.8)*s,col,b,Math.sin(k*(b?26:44)+w),st)}}
// l'urto: polvere e scintille dove si combatte a lame, fumo e terra coi cannoni, lampi e onde nel futuro
function urtoEra(c,k,x,y,s,seme,A,mare,st){if(k<=0||k>=1)return;const r=rng(seme*7919+13),forte=/[pkdy]/.test(A),q0=s*1.300;
  if(st)X.tiro(c,/y/.test(A)?'plasma':'raggio',1+k*1.2,x-9,y,x,y,q0*1.500,.3,{spazio:mare,caldo:1});
  for(let j=0;j<(forte?6:5);j++){const u=x+(r()-.5)*66*s,v=y+(r()-.5)*36*s,d=j*.09,q=(k-d)/(1-d),h=r();if(q<=0)continue;if(st){if(mare||j%2)X.urto(c,u,v,13*q0,q*1.700,h);else X.polvere(c,u,v,q0*1.1,q,h,4,8)}else if(mare)X.spruzzo(c,u,v,q0,q*1.200,h,forte?1:.6);else{X.polvere(c,u,v+4*s,q0*1.250,q,h,5,forte?11:9);if(forte)X.zolle(c,u,v,q0,q*1.300,h,8)}if(/[lz]/.test(A)&&!mare||j%2)X.urto(c,u,v-5*s,11*q0,(k-d*.8)*2.600,h)}
  if(/[kd]/.test(A)&&k<.3)mette(c,FUO,x,y,30*s*(1-k*2.500),1-k*3)}
function scontroEra(c,m,f,p,{x,y,s,mare,ex,ey,L,ax,ay,dx,dy}){const S=stile(),st=S.mare==='stelle',W=Math.min(m.w,520),z=s*1.450,o={mare:mare&&!st,spazio:mare&&st},fil=t=>!'vb'.includes(t),A=[...f.A].filter(fil).slice(0,3),D=[...f.D].filter(fil).slice(0,2),v=f.d||1500;
  const fuoco=(T,x0,y0,u,w,t0,cal)=>T.forEach((t,j)=>{const n=DIS[t],g=(j-(T.length-1)/2)*24*s;if(!n){sparo(c,t,(p-t0-j*.05)/.42,x0-ey*g,y0+ex*g,u,w,s);return}for(let i=0;i<(/[rmx]/.test(t)?3:1);i++){const e=(i-1)*11*s*(/[rmx]/.test(t)?1:0),h=((f.q||7)*.137+j*.31+i*.23)%1,vic=/[lz]/.test(t);X.tiro(c,n,(p-t0-j*.03-i*.035)/(t==='l'||t==='z'?.24:.27),vic?u-(u-x0)*.25:x0-ey*(g+e),vic?w-(w-y0)*.25:y0+ex*(g+e),u+(h-.5)*22*s,w+(h-.5)*14*s,z*(vic?1.150:1),h*.4,{...o,caldo:cal})}});
  fuoco(A,ax,ay,x,y,0,1);fuoco(D,dx,dy,ax,ay,.1,0);
  if(f.gh&&f.pd&&p>.3){const k=(p-.3)/.55;if(k<1){c.save();c.globalAlpha=1-k;c.translate(x,y+k*8);c.rotate(k*k*.5);pedina(c,f.pd[1],f.pd[0],0,0,31*s,m.dpr);c.restore()}}
  urtoEra(c,(p-.27)/.7,x,y,s,f.q||7,f.A||'',mare,st);if(D.length)urtoEra(c,(p-.4)/.5,ax,ay,s*.6,(f.q||7)+3,D.join(''),mare,st);
  const V=t=>f.A.includes(t),Q=t=>f.D.includes(t),c1=NAT[f.nA]?.c||'#6d7a5a',c2=NAT[f.nD]?.c||'#7a6d5a';
  if(V('b'))volata(c,p/.78,x,y,ex,ey,s,c1,1,W,st);else if(V('v'))volata(c,p/.68,x,y,ex,ey,s,c1,0,W,st);if(Q('v')&&(V('b')||V('v')))volata(c,(p-.06)/.68,x,y-10*s,-ex*.8-ey*.6,-ey*.8+ex*.6,s*.95,c2,0,W,st);
  const h=Math.abs(ex)>.35?(ex>0?1:-1):1;if(f.pa)perdita(c,(p-.48)/.52,f.pa,x-h*36*s,y-(f.pd?26:30)*s,s,m.dpr);if(f.pd)perdita(c,(p-.42)/.58,f.pd,x+h*36*s,y-(f.pa?44:30)*s,s,m.dpr)}
// uno scontro intero: spari, aerei, scoppio, perdite
export function scontro(c,m,f,p){const [x,y]=m.scr(R[f.a].x,R[f.a].y),s=scala(m),mare=R[f.a].sea;if(x<-200||y<-200||x>m.w+200||y>m.h+200)return;let ex=.92,ey=-.38;if(f.da&&f.da!==f.a){const [dx,dy]=m.vers(f.da,f.a),l=Math.hypot(dx,dy)||1;ex=dx/l;ey=dy/l;
    var lung=l*m.z}
  const L=lim((lung||110*s)*.8,58*s,120*s),ax=x-ex*L,ay=y-ey*L*.85,dx=x+ex*12*s,dy=y+ey*12*s;
  if(stile())return scontroEra(c,m,f,p,{x,y,s,mare,ex,ey,L,ax,ay,dx,dy});
  const A=[...f.A].filter(t=>!'vb'.includes(t)),D=[...f.D].filter(t=>!'vb'.includes(t));
  A.slice(0,3).forEach((t,j)=>{const o=(j-(Math.min(3,A.length)-1)/2)*24*s;sparo(c,t,(p-j*.05)/.42,ax-ey*o,ay+ex*o,x,y,s)});
  D.slice(0,2).forEach((t,j)=>{const o=(j-(Math.min(2,D.length)-1)/2)*20*s;sparo(c,t,(p-.1-j*.05)/.4,dx-ey*o,dy+ex*o,ax,ay,s)});
  if(f.gh&&f.pd&&p>.3){const k=(p-.3)/.55;if(k<1){c.save();c.globalAlpha=1-k;c.translate(x,y+k*8);c.rotate(k*k*.5);pedina(c,f.pd[1],f.pd[0],0,0,31*s,m.dpr);c.restore()}}
  scoppio(c,(p-.3)/.7,x,y,s,f.q||7,mare?5:6,mare);
  if(p>.3&&p<.6&&A.length)scoppio(c,(p-.32)/.5,ax,ay,s*.5,(f.q||7)+3,2,mare);
  const V=t=>f.A.includes(t),W=t=>f.D.includes(t),c1=NAT[f.nA]?.c||'#6d7a5a',c2=NAT[f.nD]?.c||'#7a6d5a';
  if(V('b'))stormo(c,p/.72,x,y,ex,ey,s,c1,1,Math.min(m.w,520));else if(V('v'))stormo(c,p/.62,x,y,ex,ey,s,c1,0,Math.min(m.w,520));
  if(W('v')&&(V('b')||V('v')))stormo(c,(p-.06)/.62,x,y-10*s,-ex*.8-ey*.6,-ey*.8+ex*.6,s*.95,c2,0,Math.min(m.w,520));
  const h=Math.abs(ex)>.35?(ex>0?1:-1):1;if(f.pa)perdita(c,(p-.48)/.52,f.pa,x-h*36*s,y-(f.pd?26:30)*s,s,m.dpr);if(f.pd)perdita(c,(p-.42)/.58,f.pd,x+h*36*s,y-(f.pa?44:30)*s,s,m.dpr)}
// conquista: il territorio si accende, due onde e coriandoli nel colore di chi vince
export function presa(c,m,f,p){const [x,y]=m.scr(R[f.a].x,R[f.a].y),s=scala(m),col=NAT[f.n].c;m.each(c,()=>{c.globalAlpha=.55*(1-p)*(p<.12?p/.12:1);c.fillStyle='#fff';c.fill(m.P[f.a],'evenodd');c.globalAlpha=1-p;c.strokeStyle='#fff';c.lineWidth=4.5/m.z;c.stroke(m.P[f.a]);c.strokeStyle=col;c.lineWidth=2.4/m.z;c.stroke(m.P[f.a])});
  for(const o of[0,.2]){const k=(p-o)/(1-o);if(k<=0)continue;c.globalAlpha=1-k;for(const [q,w] of[['#13211f66',4],[o?'#fff':col,0]]){c.strokeStyle=q;c.lineWidth=(8*(1-k)+1.5)*s+w;c.beginPath();c.ellipse(x,y,(20+k*92)*s,(14+k*62)*s,0,0,TAU);c.stroke()}}
  const r=rng((f.q||5)*31+9);for(let j=0;j<24;j++){const a=r()*TAU,v=(30+r()*62)*s,h=(38+r()*40)*s;c.save();c.globalAlpha=1-p*p;c.translate(x+Math.cos(a)*v*p,y+Math.sin(a)*v*.5*p-h*3.6*p*(1-p));c.rotate(p*9+j);c.fillStyle=['#f0c24a',col,'#fffdf2'][j%3];c.fillRect(-4*s,-2*s,8*s,4*s);c.restore()}c.globalAlpha=1}
// scia di chi si muove: polvere a terra, schiuma in mare, vapore in cielo. pos(k) dà il punto del viaggio
export function scia(c,m,t,p,pos){const S=stile();if(S?.mare==='stelle'&&(U[t]?.k==='N'||U[t]?.k==='A'||U[t]?.k==='T')){const s=Math.min(1.1,scala(m));for(let j=1;j<13;j++){const e=p-j*.024;if(e<=0)break;const [x,y]=pos(e);X.met(c,X.FREDDO,x,y+4*s,(11-j*.7)*s,.7*(1-j/13))}return}const k=U[t]?.k,s=Math.min(1.1,scala(m)),q=k==='N'||k==='T'?SPR:CHI,mez=ARMA(t)==='c'||t==='mec'||t==='art';for(let j=1;j<11;j++){const e=p-j*.032;if(e<=0)break;const [x,y]=pos(e);if(k==='A'){for(const w of[-9,9])mette(c,SPR,x+w*s,y-2*s,(2+j*.5)*s,.6*(1-j/11));continue}mette(c,q,x+Math.sin(j*9)*(k==='L'?4:2+j)*s,y+(15-j*.6)*s,((mez?6:4)+j*1.3)*s,(k==='L'?mez?.7:.45:.8)*(1-j/11)*(1-p*.4))}}
// la mappa trema: spostamento in punti
export const tremito=(p,a,t)=>{const k=1-p;return[Math.sin(t*.09)*a*k,Math.cos(t*.11)*a*.7*k]};
// segni di una battaglia senza artiglieria moderna: terra calpestata, frecce piantate, scudi; buche piccole coi cannoni; terreno fuso dai raggi
function tracce(c,L,a,S){const k=S.armi;L.forEach(([x,y,z],j)=>{c.globalAlpha=.55*a;if(k==='futuro'){X.met(c,X.CALDO,x,y,z*2.600,.45*a,.7);c.globalAlpha=.8*a;c.fillStyle='#2a1a20';c.beginPath();c.ellipse(x,y,z*1.050,z*.7,0,0,TAU);c.fill();c.strokeStyle='#ff9a5a';c.lineWidth=.45;c.stroke();return}
  c.fillStyle='#6b5a3c';c.beginPath();c.ellipse(x,y,z*1.900,z*1.050,j*.7,0,TAU);c.fill();c.strokeStyle='#3f3424';c.lineWidth=.5;c.beginPath();for(let q=0;q<4;q++){const u=x+(q-1.500)*z*.8,v=y+((q*7+j)%3-1)*z*.4;c.moveTo(u,v);c.lineTo(u+z*.55,v-z*.18)}c.stroke();
  if(k==='imperi'){if(j%3===0){c.globalAlpha=.8*a;c.fillStyle='#2b241e';c.beginPath();c.ellipse(x,y,z*.7,z*.45,0,0,TAU);c.fill()}return}
  c.globalAlpha=a;if(j%4===3){c.fillStyle='#17201f';c.beginPath();c.ellipse(x,y,z*1.050,z*.8,0,0,TAU);c.fill();c.fillStyle=['#a8443b','#3f6f8a','#c9a04a'][j%3];c.beginPath();c.ellipse(x,y,z*.82,z*.6,0,0,TAU);c.fill();c.fillStyle='#e6e2d2';c.beginPath();c.arc(x,y-.1*z,z*.24,0,TAU);c.fill()}
  else if(j%2===0){const w=.35+(j%5)*.08,l=z*3,u=x+Math.sin(w)*l,v=y-Math.cos(w)*l;c.lineCap='round';c.strokeStyle='#17201f';c.lineWidth=1.100;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();c.strokeStyle='#e2c48c';c.lineWidth=.5;c.stroke();c.strokeStyle='#fbf6e6';c.lineWidth=1.200;c.beginPath();c.moveTo(u,v);c.lineTo(u-Math.sin(w)*z*.8,v+Math.cos(w)*z*.8);c.stroke()}});c.globalAlpha=1}
// crateri: restano due round dove si è combattuto a terra
const prova=document.createElement('canvas').getContext('2d'),BU={};
export function crateri(c,m,i,n,a){const K=i+'|'+n,L=BU[K]=BU[K]||(()=>{const r=rng([...i].reduce((x,y)=>x*31+y.charCodeAt(0),7)),o=[];for(let j=0;j<160&&o.length<Math.min(15,4+n*3);j++){const w=r()*TAU,d=13+r()*26,x=R[i].x+Math.cos(w)*d,y=R[i].y+Math.sin(w)*d*.8;if(prova.isPointInPath(m.P[i],x,y,'evenodd'))o.push([x,y,1.5+r()*1.9])}return o})();
  const S=stile();if(S&&S.armi!=='zombi')return tracce(c,L,a,S);
  for(const [x,y,z] of L){mette(c,SCU,x,y,z*2.5,.6*a);c.globalAlpha=.75*a;c.fillStyle='#8a775d';c.beginPath();c.ellipse(x,y,z*1.15,z*.8,0,0,TAU);c.fill();c.fillStyle='#2b241e';c.beginPath();c.ellipse(x+z*.12,y+z*.12,z*.85,z*.55,0,0,TAU);c.fill();c.globalAlpha=1}}
