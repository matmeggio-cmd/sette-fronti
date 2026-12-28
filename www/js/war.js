// La guerra sulla mappa: tutto ciò che si muove dipende dallo stato della partita, e solo da ciò che è pubblico.
// low: sotto le pedine (mare, fronti, convogli, conquiste). hi: sopra (fumo, aerei, bandiere, meteo).
import {MAP,R,IDS,NAT,U,onMap} from './data.js';import {freddo} from './regole.js';import * as E from './engine.js';import {inPlay} from './modes.js';import * as K from './carta.js';import {Rail,badge} from './rail.js';import {CARTE,gela} from './carte.js';
const S=4;let W,H,cell,SEA,waves,clouds,fog,RUS,memo;const TC={};
// punti campione dentro ogni regione, dalla griglia di tocco
const celle=()=>{const cell={};for(const i of IDS)cell[i]=[];let p=0;for(let k=0;k<MAP.rle.length;k+=2){const v=MAP.rle[k],n=MAP.rle[k+1];if(v>=0)for(let q=p;q<p+n;q+=3)cell[IDS[v]].push([(q%MAP.hw)*S+2,(q/MAP.hw|0)*S+2]);p+=n}return cell};
let sd=11;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const some=(ids,n)=>{const L=ids.flatMap(i=>cell[i]),o=[];for(let k=0;k<n&&L.length;k++)o.push([...L[rn()*L.length|0],rn(),rn()]);return o};
const hash=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
// linea di contatto tra due regioni: i vertici della prima che toccano il bordo della seconda
const rings=i=>R[i].p.split('M').filter(Boolean).map(s=>s.replace('Z','').split('L').map(q=>q.split(' ').map(Number)));
export function border(a,b){const k=a+b;if(memo[k])return memo[k];const B=new Set();for(const r of rings(b))for(let j=0;j<r.length;j++){const [x,y]=r[j],[u,v]=r[(j+1)%r.length],n=Math.max(1,Math.hypot(u-x,v-y)/2|0);for(let q=0;q<n;q++){const X=Math.round((x+(u-x)*q/n)/2),Y=Math.round((y+(v-y)*q/n)/2);for(let e=-1;e<2;e++)for(let f=-1;f<2;f++)B.add((X+e)*4096+Y+f)}}
  const out=[];for(const r of rings(a)){const on=r.map(([x,y])=>B.has(Math.round(x/2)*4096+Math.round(y/2)));let st=on.indexOf(false);if(st<0)st=0;let run=[];for(let j=0;j<=r.length;j++){const q=(st+j)%r.length;if(on[q]&&j<r.length)run.push(r[q]);else{if(run.length>1)out.push(run);run=[]}}}return memo[k]=out}
const line=(c,l)=>{for(const r of l){c.moveTo(r[0][0],r[0][1]);for(let j=1;j<r.length;j++)c.lineTo(r[j][0],r[j][1])}};
const puff=(col,s=64)=>{const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d'),g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,col+'ff');g.addColorStop(.45,col+'8c');g.addColorStop(1,col+'00');x.fillStyle=g;x.fillRect(0,0,s,s);return c};
const DARK=puff('#2a2523');export const PALE=puff('#e9eeec'),FIRE=puff('#ff9a2e'),HOT=puff('#fff3c0'),GLOW=puff('#f3c23c');
const CLOUD=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');for(const [a,b,r] of[[60,78,46],[104,58,54],[150,64,58],[196,80,44],[128,84,50]])x.drawImage(PALE,a-r,b-r*.72,r*2,r*1.44);return c})();
onMap(()=>{W=MAP.w;H=MAP.h;const q=TC[MAP.th]=TC[MAP.th]||(()=>{cell=celle();SEA=IDS.filter(i=>R[i].sea);const A=W*H/2.65e6;return{cell,SEA,memo:{},RUS:IDS.filter(freddo),waves:some(SEA,Math.round(60+90*A)),clouds:Array.from({length:Math.round(3+5*A)},()=>[rn()*W,60+rn()*(H-160),200+rn()*170,4+rn()*5]),fog:Array.from({length:Math.round(10+30*A)},()=>[rn()*W,rn()*H,340+rn()*260,5+rn()*8])}})();({cell,SEA,memo,RUS,waves,clouds,fog}=q)});
const land=(g,i)=>Object.values(g.reg[i].u).reduce((s,u)=>s+E.cnt(u,'L'),0);
const air=u=>E.cnt(u,'A');
export class War{constructor(m){this.m=m;this.rail=new Rail();this.k='';this.F=[];this.hot=[]}
  // ricalcola fronti e punti caldi solo quando cambia qualcosa
  read(){const g=this.m.g;if(!g)return;const k=g.cfg.scen+'|'+g.round+'|'+g.phase+'|'+g.ev+g.sab+JSON.stringify([g.car,g.fab])+'|'+Object.values(g.nat).map(n=>n.zone).join('')+'|'+IDS.map(i=>g.reg[i].own+(g.reg[i].bomb||'')+JSON.stringify(g.reg[i].u)).join();if(k===this.k)return;this.k=k;this.rail.read(g,k+g.cfg.scen);this.scen=g.cfg.scen;
    this.F=[];for(const a of IDS)if(!R[a].sea&&g.reg[a].own!=='NEU'&&inPlay(g,a))for(const b of R[a].adj)if(a<b&&!R[b].sea&&g.reg[b].own!=='NEU'&&inPlay(g,b)&&E.hostile(g,g.reg[a].own,g.reg[b].own)){const l=border(a,b);if(l.length)this.F.push({l,p:l.flat(),n:land(g,a)+land(g,b)})}
    this.hot=IDS.filter(i=>E.embattled(g,i));this.ind=IDS.filter(i=>inPlay(g,i)&&E.ind(g,i));this.caps=IDS.filter(i=>R[i].cap&&inPlay(g,i));this.wing=IDS.filter(i=>Object.values(g.reg[i].u).some(u=>air(u)||u.cv));
    this.conv=MAP.convoys.filter(c=>inPlay(g,c[0])&&inPlay(g,c[1])&&g.reg[c[1]].own!=='NEU').map(c=>({a:c[0],b:c[1],n:g.reg[c[1]].own,bad:Object.keys(g.reg[c[0]].u).some(m=>E.hostile(g,g.reg[c[1]].own,m)&&E.cnt(g.reg[c[0]].u[m],'N'))}))}
  low(c,t,on){const m=this.m,g=m.g,z=m.z;if(!g)return;this.read();
    if((g.ev==='inverno'||gela(g))&&g.phase>1)m.each(c,()=>{c.fillStyle='#f4f8fa66';for(const i of RUS)if(inPlay(g,i))c.fill(m.P[i],'evenodd')});
    // creste d'onda
    if(on){c.lineWidth=1.3;c.lineCap='round';for(const [x,y,a,b] of waves){const f=(t/5200+a)%1,[X,Y]=m.scr(x+f*14,y);if(X<-20||Y<-20||X>m.w+20||Y>m.h+20)continue;c.strokeStyle=`rgba(214,238,236,${(.34*Math.sin(f*Math.PI)).toFixed(2)})`;const s=(5+b*4)*Math.min(1.5,Math.max(.7,z));c.beginPath();c.arc(X-s,Y,s,Math.PI*1.15,Math.PI*1.85);c.arc(X+s,Y,s,Math.PI*1.15,Math.PI*1.85);c.stroke()}}
    // linee del fronte: più truppe a contatto, più la linea brucia
    m.each(c,()=>{c.lineJoin=c.lineCap='round';for(const f of this.F){const h=Math.min(1,f.n/16),p=on?.5+.5*Math.sin(t/650+f.n):.6;c.beginPath();line(c,f.l);c.strokeStyle=`rgba(255,122,48,${(.14+.3*h*p).toFixed(2)})`;c.lineWidth=(9+7*h)*(K.on()?.55:1)/z;c.stroke();c.strokeStyle='#1a0f0c';c.lineWidth=(3.6+h)*(K.on()?.7:1)/z;c.stroke();c.strokeStyle='#ff5a36';c.lineWidth=(1.8+h)*(K.on()?.7:1)/z;c.setLineDash([7/z,5/z]);c.lineDashOffset=on?-t/90/z:0;c.stroke();c.setLineDash([])}});
    if(on)for(let j=0;j<this.F.length;j++){const f=this.F[j],N=Math.min(5,1+f.n/6|0);if(!f.n)continue;for(let q=0;q<N;q++){const T=t/760+hash(j,q)*9,sl=Math.floor(T),e=T-sl;if(hash(sl,j*7+q)>.5||e>.3)continue;const [x,y]=f.p[hash(sl+q,j)*f.p.length|0],[X,Y]=m.scr(x,y),s=(7+9*hash(sl,q))*(1-e*2)*Math.min(1.6,Math.max(.8,z));c.drawImage(HOT,X-s,Y-s,s*2,s*2)}}
    if(on&&m.lens==='pol')m.each(c,()=>this.rail.trains(c,t,z,PALE));
    // convogli
    if(z>.55)for(const v of this.conv){const A=R[v.a],B=R[v.b];let dx=B.x-A.x;if(MAP.wrap){if(dx>W/2)dx-=W;if(dx<-W/2)dx+=W}const L=Math.hypot(dx,B.y-A.y),r=Math.min(.62,70/L),h=hash(A.x,B.y),q=on?(t/(v.bad?26000:15000)+h)%1:h,e=q<.5?q*2:2-q*2,[X,Y]=m.scr(A.x+dx*e*r+16,A.y+(B.y-A.y)*e*r+24),d=(q<.5?1:-1)*Math.sign(dx||1),s=Math.min(1.3,Math.max(.75,z));if(X<-30||Y<-30||X>m.w+30||Y>m.h+30)continue;c.save();c.translate(X,Y);c.scale(d*s,s);c.fillStyle='#e6f3f240';c.beginPath();c.moveTo(-9,3);c.lineTo(-24,0);c.lineTo(-24,7);c.fill();c.strokeStyle=v.bad?'#c42d22':'#13211f';c.lineWidth=2.6;c.lineJoin='round';c.beginPath();c.moveTo(-10,0);c.lineTo(-10,-5);c.lineTo(-5,-5);c.lineTo(-5,-1);c.lineTo(11,-1);c.lineTo(8,4);c.lineTo(-9,4);c.closePath();c.stroke();c.fillStyle=NAT[v.n].c;c.fill();c.fillStyle='#fff';c.fillRect(-3,-3.5,4,2.5);c.fillRect(3,-3.5,4,2.5);c.restore()}
    // conquista: il colore nuovo si allarga dal centro
    if(m.rev.length){const now=performance.now();m.rev=m.rev.filter(r=>now-r.t<1300);m.each(c,()=>{for(const r of m.rev){const p=(now-r.t)/1300,e=p*p*(3-2*p),x=R[r.i].x,y=R[r.i].y;c.save();c.clip(m.P[r.i],'evenodd');c.fillStyle=NAT[r.c].c;c.beginPath();c.rect(x-900,y-900,1800,1800);c.arc(x,y,e*r.d,0,7,true);c.fill('evenodd');c.strokeStyle='#fff';c.lineWidth=5;c.globalAlpha=1-p;c.beginPath();c.arc(x,y,e*r.d,0,7);c.stroke();c.restore()}})}
    // destinazioni e selezione
    const p=on?.5+.5*Math.sin(t/330):.6;m.each(c,()=>{if(m.sel)this.rail.glow(c,t,z,m.sel,m.hl,on);for(const i in m.hl){const tr=m.hl[i]==='ferrovia';c.globalAlpha=tr?.2+.2*p:.24+.3*p;c.fillStyle=tr?'#ffc93c':'#fff';c.fill(m.P[i],'evenodd');c.globalAlpha=1;c.strokeStyle=tr?'#ffc93c':'#fff';c.lineWidth=(2+1.4*p)/z;c.stroke(m.P[i])}
      if(m.prod)for(const {i,u,n} of m.prod.L)if(u<n&&i!==m.sel){c.globalAlpha=.1+.16*p;c.fillStyle='#ffc93c';c.fill(m.P[i],'evenodd');c.globalAlpha=1;c.strokeStyle='#ffc93c';c.lineWidth=(1.8+p)/z;c.stroke(m.P[i])}
      if(m.prod?.sea){c.globalAlpha=.1+.1*p;c.fillStyle='#ffc93c';c.fill(m.P[m.prod.sea],'evenodd');c.globalAlpha=1}
      if(m.sel){c.strokeStyle='#fff';c.lineWidth=6/z;c.stroke(m.P[m.sel]);c.strokeStyle='#c42d22';c.lineWidth=3/z;c.setLineDash([10/z,6/z]);c.lineDashOffset=on?-t/45/z:0;c.stroke(m.P[m.sel]);c.setLineDash([])}});}
  hi(c,t,on){const m=this.m,g=m.g,z=m.z,k=Math.max(.72,Math.min(1.35,z*.85))*(m.big||1);if(!g)return;const inn=(X,Y,q=60)=>X>-q&&Y>-q&&X<m.w+q&&Y<m.h+q;
    for(const i in m.hl)if(m.hl[i]==='ferrovia'){const [X,Y]=m.scr(R[i].x,R[i].y);if(inn(X,Y))badge(c,X-28*k,Y,9.5*k)}
    if(K.on())K.fumo(c,m,t,DARK,PALE);
    if(on){
      // ciminiere: chiare se l'industria lavora, nere se è stata bombardata
      if(z>.7)for(const i of this.ind){const [X,Y]=m.scr(R[i].x,R[i].y),b=g.reg[i].bomb||0;if(!inn(X,Y))continue;for(let q=0;q<(b?5:3);q++){const e=(t/(b?2600:3800)+q/(b?5:3)+hash(R[i].x,q))%1,s=(4+13*e)*k;c.globalAlpha=(b?.6:.3)*Math.sin(e*Math.PI);const fx=K.on()?X-(24+R[i].sv*4.4)*k:m.fpos(i,X,Y,k)[0];c.drawImage(b?DARK:PALE,fx+3*k+e*13*k-s,Y-(K.on()?20:7)*k-e*32*k-s,s*2,s*2)}}
      // regioni contese: incendi, fumo, esplosioni
      for(const i of this.hot){const [X,Y]=m.scr(R[i].x,R[i].y);if(!inn(X,Y,90))continue;for(let q=0;q<7;q++){const e=(t/3000+q/7)%1,a=hash(q,R[i].y),s=(7+22*e)*k;c.globalAlpha=.62*(1-e);c.drawImage(DARK,X+(a-.5)*46*k+e*20*k-s,Y+4*k-e*58*k-s,s*2,s*2)}
        for(let q=0;q<4;q++){const f=.6+.4*Math.sin(t/90+q*2),s=8*k*f;c.globalAlpha=.85;c.drawImage(FIRE,X+(hash(q,R[i].y)-.5)*50*k-s,Y+6*k-s*1.4,s*2,s*2.4)}const sl=Math.floor(t/420),e=t/420-sl;if(e<.4){const s=20*k*(1-e);c.globalAlpha=1;c.drawImage(HOT,X+(hash(sl,R[i].x)-.5)*60*k-s,Y+(hash(R[i].x,sl)-.5)*34*k-s,s*2,s*2)}}
      c.globalAlpha=1;
      // pattuglie aeree attorno alle basi e alle portaerei
      if(z>.62&&g.ev!=='nebbia')for(const i of this.wing){const [X,Y]=m.scr(R[i].x,R[i].y);if(!inn(X,Y))continue;const n=Object.keys(g.reg[i].u).find(n=>air(g.reg[i].u[n])||g.reg[i].u[n].cv),u=g.reg[i].u[n],ty=u.bmb||u.b29||u.tac?'bmb':'ftr',a=t/2300*(hash(R[i].x,1)>.5?1:-1)+hash(R[i].x,2)*6.28,dir=hash(R[i].x,1)>.5?1:-1,rx=38*k,ry=21*k;m.plane(c,ty,X+Math.cos(a)*rx,Y-4*k+Math.sin(a)*ry,Math.atan2(Math.cos(a)*ry*dir,-Math.sin(a)*rx*dir)+Math.PI/2,14*k)}
      for(const q of[g.sab,...Object.values(g.car||{}).filter(x=>CARTE[x.k]?.sab).map(x=>x.t)])if(R[q]){const [X,Y]=m.scr(R[q].x,R[q].y),sl=Math.floor(t/1500),e=t/1500-sl;if(e<.25){const s=26*k*(1-e*2);c.drawImage(FIRE,X-30*k-s,Y+12*k-s,s*2,s*2)}}}
    // bandiere delle capitali: a mezz'asta quando il fronte interno cede
    if(z>.6)for(const i of this.caps){const [X,Y]=m.scr(R[i].x,R[i].y);if(!inn(X,Y))continue;const n=g.reg[i].own,low=(g.nat[n]?.zone||0)>=3,h=(z>.75?26:13)*k,w=25*k,fh=15*k,x0=X+(K.on()?33:-9)*k,y0=Y-h-18*k+(low?8*k:0);c.strokeStyle='#13211f';c.lineWidth=2.6*k;c.lineCap='round';c.beginPath();c.moveTo(x0,Y-h+4*k);c.lineTo(x0,Y-h-20*k);c.stroke();
      const wv=x=>on?Math.sin(t/260-x*3.4)*2.1*k*x:0;c.beginPath();for(let q=0;q<=8;q++)c.lineTo(x0+w*q/8,y0+wv(q/8));for(let q=8;q>=0;q--)c.lineTo(x0+w*q/8,y0+fh+wv(q/8));c.closePath();c.fillStyle=K.nc(n);c.fill();c.lineWidth=1.6*k;c.stroke();m.round(c,n,x0+w*.5,y0+fh/2+wv(.5),5.6*k)}
    if(!on)return;
    // meteo del round
    const ev=g.phase>1?g.ev:'';
    // fiocchi e pioggia cadono sullo schermo, ma solo dove il tempo è brutto
    const A=m.w*m.h,fall=(n,v,sx,ok,f)=>{for(let j=0;j<n;j++){const Y=((t/1000*v*(.7+.6*hash(j,1))+hash(j,2)*m.h)%m.h),X=(((hash(j,3)*m.w+Y*sx-m.x*z*.5)%m.w)+m.w)%m.w,i=m.at(X,Y);if(i&&ok(i))f(X,Y,hash(j,4))}};
    if(ev==='inverno'||g.phase>1&&gela(g)){c.fillStyle='#fff';c.beginPath();fall(Math.min(420,A/900),34,.12,freddo,(X,Y,b)=>{const r=(1.2+b*1.6)*k;c.moveTo(X+r,Y);c.arc(X,Y,r,0,7)});c.fill()}
    else if(ev==='tempesta'){m.each(c,()=>{c.fillStyle='#0a1f2a55';for(const i of SEA)if(inPlay(g,i))c.fill(m.P[i],'evenodd')});c.strokeStyle='#e4f1f5b0';c.lineWidth=1.3;c.beginPath();fall(Math.min(460,A/800),420,-.3,i=>R[i].sea,(X,Y)=>{c.moveTo(X,Y);c.lineTo(X+4,Y-14)});c.stroke();const sl=Math.floor(t/2300),e=t/2300-sl,q=waves[hash(sl,3)*waves.length|0],[X,Y]=m.scr(q[0],q[1]);if(e<.09&&inn(X,Y,0)){c.strokeStyle='#fff';c.lineWidth=2.4;c.beginPath();c.moveTo(X,Y);let x=X,y=Y;for(let j=0;j<5;j++){x+=(hash(sl,j)-.5)*20;y-=20;c.lineTo(x,y)}c.stroke();c.drawImage(HOT,X-30,Y-30,60,60)}}
    const B=ev==='nebbia'?[...fog]:ev==='tempesta'?clouds:clouds;c.globalAlpha=ev==='nebbia'?.62:ev==='tempesta'?.4:.2;for(const [x,y,w,v] of B){const [X,Y]=m.scr((x+t/1000*v)%W,y),s=w*z;if(X>-s&&X<m.w+s&&Y>-s&&Y<m.h+s)c.drawImage(CLOUD,X-s/2,Y-s/4,s,s/2)}c.globalAlpha=1;
    if(g.nuk)for(const i of IDS)if(g.reg[i].rad){const [X,Y]=m.scr(R[i].x,R[i].y),s=(26+5*Math.sin(t/500))*k;if(inn(X,Y)){c.globalAlpha=.35;c.drawImage(GLOW,X-s,Y-s,s*2,s*2);c.globalAlpha=1}}}
  // richieste degli alleati: mirino per l'attacco, scudo per la difesa
  pings(c,t,on){const m=this.m,k=Math.max(.8,Math.min(1.3,m.z*.85));for(const p of m.pings||[]){if(!R[p.r])continue;const [X,Y]=m.scr(R[p.r].x,R[p.r].y),e=on?(t/1500)%1:.3,a=p.k==='att',col=a?'#c42d22':'#1f66b0';c.strokeStyle=col;c.globalAlpha=1-e;c.lineWidth=3;c.beginPath();c.arc(X,Y,(24+e*30)*k,0,7);c.stroke();c.globalAlpha=1;c.save();c.translate(X-25*k,Y+17*k);c.scale(k,k);c.fillStyle='#fff';c.beginPath();c.arc(0,0,13,0,7);c.fill();c.lineWidth=2.6;c.fillStyle=col;if(a){if(on)c.rotate(t/1400);c.beginPath();c.arc(0,0,7,0,7);c.stroke();c.beginPath();for(let q=0;q<4;q++){const b=q*Math.PI/2;c.moveTo(Math.cos(b)*4,Math.sin(b)*4);c.lineTo(Math.cos(b)*11,Math.sin(b)*11)}c.stroke()}else{c.beginPath();c.moveTo(0,-9);c.quadraticCurveTo(4,-6,8,-6);c.quadraticCurveTo(8,5,0,9.5);c.quadraticCurveTo(-8,5,-8,-6);c.quadraticCurveTo(-4,-6,0,-9);c.fill()}c.restore()}}}
