// Dadi in 3D lanciati con il dito. L'esito lo decide il motore prima del lancio: il gesto sceglie solo direzione e forza.
// Con gli stessi numeri (id, spinta) ogni schermo rivede lo stesso lancio.
import {sfx} from './sound.js';import {agio,segno,vibra} from './agio.js';
const W=360,H=196,TAU=Math.PI*2,still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
// matrici 3x3 per righe
const mul=(a,b)=>{const m=[];for(let i=0;i<9;i+=3)for(let j=0;j<3;j++)m.push(a[i]*b[j]+a[i+1]*b[j+3]+a[i+2]*b[j+6]);return m},tr=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]],app=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
const rot=(u,a)=>{const [x,y,z]=u,c=Math.cos(a),s=Math.sin(a),t=1-c;return[t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]},ID=[1,0,0,0,1,0,0,0,1];
const solid=(N,V,k)=>N.map(n=>{n=unit(n);const q=V.slice().sort((a,b)=>dot(b,n)-dot(a,n)).slice(0,k),c=q.reduce((a,v)=>a.map((x,i)=>x+v[i]/k),[0,0,0]);const v=k===4?unit([q[0][0]+q[1][0]-2*c[0],q[0][1]+q[1][1]-2*c[1],q[0][2]+q[1][2]-2*c[2]]):unit(q[0].map((x,i)=>x-c[i])),u=cross(v,n);const g=a=>Math.atan2(dot(a,v),dot(a,u));return{n,u,v,c,p:q.sort((a,b)=>g(a)-g(b))}});
const f=(1+Math.sqrt(5))/2,sg=[-1,1],z=1/Math.sqrt(3),cube=[];for(const a of sg)for(const b of sg)for(const c of sg)cube.push([a*z,b*z,c*z]);
const S6=(()=>{const V=cube,N=[[1,0,0],[0,1,0],[0,0,1],[0,0,-1],[0,-1,0],[-1,0,0]];return N.map(n=>{const c=n.map(x=>x*z),v=Math.abs(n[2])?[0,1,0]:[0,0,1],u=cross(v,n),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>c.map((x,i)=>x+(u[i]*a+v[i]*b)*z));return{n,u,v,c,p}})})();
const S12=(()=>{const V=[...cube],N=[];for(const a of sg)for(const b of sg){V.push([0,a/f*z,b*f*z],[a/f*z,b*f*z,0],[a*f*z,0,b/f*z]);N.push([0,a*f,b],[a*f,b,0],[a,0,b*f])}return solid(N,V,5)})();
const COL={Y:'#e0ab18',B:'#2f74c0',G:'#2f8a4a',R:'#c42d22',K:'#1b1f1f',W:'#f4f2ea'},SEQ=[...'YBGYRYBWGKBY'],PIP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};
const shade=(h,k)=>{const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>Math.round(Math.max(0,Math.min(255,k<1?v*k:v+(255-v)*(k-1)))));return`rgb(${c})`};
const LIGHT=unit([-.45,.6,.8]),CAM=rot([1,0,0],-.42),CAM2=rot([1,0,0],-.24);
// disegna un dado: x,y a terra, h altezza, r raggio, m orientamento
function die(c,d,x,y,h,r,m,o={}){const R12=d.k===12,M=mul(R12?CAM2:CAM,m),F=R12?S12:S6,R=r*(R12?1.14:1.3);
  c.fillStyle=`rgba(6,20,16,${.42/(1+h/40)})`;c.beginPath();c.ellipse(x+3+h*.25,y+r*.42+h*.2,r*(1.02+h/90),r*(.78+h/120),0,0,TAU);c.fill();y-=h;
  c.lineJoin='round';for(let k=0;k<F.length;k++){const q=F[k],n=app(M,q.n);if(n[2]<=.02)continue;const hit=o.hit,base=d.num?(hit?'#c42d22':'#f7f3e6'):COL[SEQ[k]],up=o.top&&k===d.f,lit=(.62+.5*Math.max(0,dot(n,LIGHT)))*(o.top&&!up&&R12?1-.56*o.top:1);c.beginPath();q.p.forEach((v,j)=>{const a=app(M,v);j?c.lineTo(x+a[0]*R,y-a[1]*R):c.moveTo(x+a[0]*R,y-a[1]*R)});c.closePath();c.fillStyle=shade(base,lit>1?1+(lit-1)*.8:lit);c.fill();c.strokeStyle=d.num&&!hit?'#8d8672':'#0b1614aa';c.lineWidth=Math.max(.7,r*.05);c.stroke();if(up&&R12&&!d.num){c.strokeStyle='#fffdf2';c.lineWidth=r*.09;c.globalAlpha=o.top;c.stroke();c.globalAlpha=1}
    if(n[2]<.18)continue;const u=app(M,q.u),v=app(M,q.v),g=app(M,q.c);c.save();c.transform(u[0]*R,-u[1]*R,-v[0]*R,v[1]*R,x+g[0]*R,y-g[1]*R);const ink=d.num?(hit?'#fff':'#17201f'):'#fff';c.fillStyle=ink;
    if(d.num&&!R12){for(const [a,b] of PIP[k+1]){c.beginPath();c.arc(a*.29,b*.29,k?.105:.15,0,TAU);c.fill()}}
    else if(d.num){c.font='700 .62px BarlowC';c.textAlign='center';c.textBaseline='middle';c.fillText(k+1,0,.04)}
    else if(SEQ[k]==='K'){c.fillStyle='#f3c94a';c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,w=j%2?.13:.32;c.lineTo(Math.cos(a)*w,Math.sin(a)*w)}c.fill()}
    else if(SEQ[k]==='W'){c.strokeStyle='#8f9a94';c.lineWidth=.07;c.beginPath();c.moveTo(-.17,-.17);c.lineTo(.17,.17);c.moveTo(.17,-.17);c.lineTo(-.17,.17);c.stroke()}else if(agio.cb)segno(c,SEQ[k]);
    c.restore()}}
const rng=s=>()=>{s=Math.imul(s^s>>>15,s|1);s^=s+Math.imul(s^s>>>7,s|61);return((s^s>>>14)>>>0)/4294967296};
const seed=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return h|1};
// posizioni raccolte nella mano: spirale attorno al dito
const ring=(j,r)=>{const a=j*2.399963,d=r*1.18*Math.sqrt(j);return[Math.cos(a)*d,Math.sin(a)*d*.8]};
export const radius=n=>Math.min(27,Math.sqrt(W*H*.40/(Math.max(1,n)*Math.PI)));
// tutto il moto è calcolato prima, così ogni dado arriva rotolando proprio sulla faccia estratta
export function simulate(id,faces,v){const n=faces.length,r=radius(n),q=rng(seed(id)),sp=Math.hypot(v[0],v[1])||1,k=Math.max(420,Math.min(1500,sp))/sp,B=faces.map((_,j)=>{const [ox,oy]=ring(j,r),e=.72+q()*.56,t=(q()-.5)*.5;const vx=v[0]*k*e,vy=v[1]*k*e;return{x:Math.max(r,Math.min(W-r,v[2]+ox)),y:Math.max(r,Math.min(H-r,v[3]+oy)),vx:vx*Math.cos(t)-vy*Math.sin(t),vy:vx*Math.sin(t)+vy*Math.cos(t),h:4+q()*10,vh:60+q()*90,m:ID,f:[]}}),dt=1/120,knock=[];
  for(let s=0;s<420;s++){let go=0;for(const b of B){const x0=b.x,y0=b.y;b.x+=b.vx*dt;b.y+=b.vy*dt;const w=Math.hypot(b.vx,b.vy),dr=Math.max(0,1-(1.5*dt+(b.h>.5?20:150)*dt/Math.max(1,w)));b.vx*=dr;b.vy*=dr;b.vh-=620*dt;b.h+=b.vh*dt;if(b.h<0){b.h=0;b.vh=b.vh<-45?-b.vh*.45:0;if(b.vh)knock.push(s)}
      if(b.x<r){b.x=r;b.vx=Math.abs(b.vx)*.62;knock.push(s)}if(b.x>W-r){b.x=W-r;b.vx=-Math.abs(b.vx)*.62;knock.push(s)}if(b.y<r){b.y=r;b.vy=Math.abs(b.vy)*.62;knock.push(s)}if(b.y>H-r){b.y=H-r;b.vy=-Math.abs(b.vy)*.62;knock.push(s)}b.x0=x0;b.y0=y0}
    let ov=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,g=r*2.06-d;if(g>0){ov=Math.max(ov,g);const ux=dx/d,uy=dy/d,p=Math.min(g/2,1.4);a.x-=ux*p;a.y-=uy*p;b.x+=ux*p;b.y+=uy*p;const w=(a.vx-b.vx)*ux+(a.vy-b.vy)*uy;if(w>0){a.vx-=ux*w*.9;a.vy-=uy*w*.9;b.vx+=ux*w*.9;b.vy+=uy*w*.9}}}
    for(const b of B){b.x=Math.max(r,Math.min(W-r,b.x));b.y=Math.max(r,Math.min(H-r,b.y));const dx=b.x-b.x0,dy=-(b.y-b.y0),l=Math.hypot(dx,dy);if(l>.003)b.m=mul(rot([-dy/l,dx/l,0],l/r*1.05),b.m);if(s%2===0)b.f.push([b.x,b.y,b.h,b.m]);go=Math.max(go,Math.hypot(b.vx,b.vy),b.h*8)}if(go<3&&ov<1&&s>70)break}
  return{r,k:[...new Set(knock)],T:B[0].f.length/60,B:B.map((b,j)=>{const F=faces[j].k===12?S12:S6,w=F[faces[j].f],yaw=rot([0,0,1],(q()-.5)*.7),end=mul(yaw,[...w.u,...w.v,...w.n]),X=mul(tr(b.m),end);return{f:b.f,X}})}}
// quale faccia mostrare: r è il colore oppure il numero uscito
export const facesOf=m=>m.dice.map(([r,h],j)=>{const num=typeof r==='number',k=num&&m.d6&&!m.d12?6:12;if(num)return{k,num:1,f:r-1,h};const L=SEQ.map((c,i)=>c===r?i:-1).filter(i=>i>=0);return{k,num:0,f:L[(j*7+3)%L.length],h}});
const live=new Map(); // lanci recenti per identificativo
const DEF=(m,q=Math.random)=>[(m.q==='AL'?-1:1)*(620+q()*380),(q()-.5)*420,m.q==='AL'?W-46:46,60+q()*76];
export const clampV=v=>Array.isArray(v)&&v.length===4&&v.every(Number.isFinite)?[Math.max(-3000,Math.min(3000,v[0])),Math.max(-3000,Math.min(3000,v[1])),Math.max(0,Math.min(W,v[2])),Math.max(0,Math.min(H,v[3]))]:null;
// monta il vassoio di una battaglia; hand: tocca a chi guarda. Ritorna {thrown, done, go()}
export function tray(root,m,{hand=false,hold=false}={}){const cv=root.querySelector('canvas.dc');let s=live.get(m.tid);if(!s){s={m,F:facesOf(m),st:'mano',hand,x:W/2,y:H-52,tx:W/2,ty:H-52,vx:0,mt:0};s.thrown=new Promise(r=>s.rt=r);s.done=new Promise(r=>s.rd=r);s.r=radius(s.F.length);const q=rng(seed(m.tid+'m'));s.o=s.F.map(()=>rot(unit([q()-.5,q()-.5,q()-.5]),q()*6));
    s.go=(v=DEF(m,rng(seed(m.tid+'v'))))=>{if(s.st!=='mano')return;s.v=v=clampV(v)||DEF(m);s.st='volo';s.root?.classList.add('fly');s.rt(v);if(still()||document.hidden&&!s.cv){s.end();return}s.sim=simulate(m.tid,s.F,v);s.t0=performance.now();s.ks=0;setTimeout(s.end,s.sim.T*1000+900);sfx('dice');if(s.hand)vibra('lancio');s.run()};
    s.end=()=>{if(s.st==='fermo')return;s.sim=s.sim||simulate(m.tid,s.F,s.v||(s.v=DEF(m,rng(seed(m.tid+'v')))));s.st='fermo';s.rt(s.v);draw(s);s.rd()};
    s.run=()=>{if(s.on)return;s.on=1;const f=()=>{if(s.st==='fermo'||!s.cv?.isConnected){s.on=0;if(s.st==='volo')s.wd=setTimeout(()=>s.cv?.isConnected?s.run():s.end(),80);return}draw(s);if(s.st==='volo'&&performance.now()-s.t0>s.sim.T*1000+60)s.end();requestAnimationFrame(f)};requestAnimationFrame(f)};
    live.set(m.tid,s);if(live.size>6)live.delete(live.keys().next().value)}
  if(cv){s.cv=cv;s.root=cv.parentNode;const d=Math.min(2.5,devicePixelRatio||1),w=cv.clientWidth||W;cv.width=w*d;cv.height=w*H/W*d;s.k=w*d/W;cv.setAttribute('role','img');cv.setAttribute('aria-label',s.st==='fermo'?'Dadi: '+m.dice.map(r=>r[0]).join(', '):`${m.dice.length} dadi da lanciare`);s.root.classList.toggle('mano',hand&&s.st==='mano');draw(s);if(s.st!=='fermo')s.run();if(hand)grab(s,cv)}
  if(!hand&&!hold&&s.st==='mano'){if(m.v)s.go(m.v);else s.go()}return s}
function draw(s){const cv=s.cv;if(!cv)return;const c=cv.getContext('2d'),k=s.k;c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,W,H);const t=performance.now();
  if(s.st==='mano'){s.x+=(s.tx-s.x)*.34;s.y+=(s.ty-s.y)*.34;const mv=Math.hypot(s.tx-s.x,s.ty-s.y),L=s.F.map((d,j)=>{const [ox,oy]=ring(j,s.r*.92);if(!still())s.o[j]=mul(rot(unit([Math.sin(j*3.1),Math.cos(j*2.3),.3]),.012+Math.min(.3,mv*.006)),s.o[j]);return[d,Math.max(s.r,Math.min(W-s.r,s.x+ox)),Math.max(s.r,Math.min(H-s.r,s.y+oy)),j]}).sort((a,b)=>a[2]-b[2]);for(const [d,x,y,j] of L)die(c,d,x,y,(s.held?13:4)+Math.sin(t/260+j*1.9)*(s.held?3:1.2),s.r,s.o[j]);
    if(s.hand&&!s.held&&!still()){const e=(t/1500)%1,a=Math.sin(Math.min(1,e*1.25)*Math.PI),x=W/2+(e-.5)*150,y=H-58-e*76;c.globalAlpha=.85*a;c.strokeStyle='#ffe9a8';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(W/2-60,H-62);c.quadraticCurveTo(x-24,y+20,x,y);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x,y,9,0,TAU);c.fill();c.globalAlpha=1}return}
  const S=s.sim,i=s.st==='fermo'?1e9:Math.floor((t-s.t0)/1000*60);if(s.st==='volo'&&t-(s.kt||0)>90){const n=S.k.find(q=>q>s.ks&&q<=i*2);if(n){s.ks=i*2;s.kt=t;sfx('knock');if(s.hand)vibra('botta')}}
  s.F.map((d,j)=>{const q=S.B[j],e=q.f[Math.min(q.f.length-1,i)];return[d,e,q.X]}).sort((a,b)=>a[1][1]-b[1][1]).forEach(([d,e,X])=>die(c,d,e[0],e[1],e[2],S.r,mul(e[3],X),{hit:s.st==='fermo'&&d.num&&d.h,top:s.st==='fermo'?1:0}))}
// il gesto: si raccolgono, si agitano, si lanciano
function grab(s,cv){const P=[],at=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H,e.timeStamp]};let id=null;const say=t=>{const e=s.root?.querySelector('.th');if(e)e.textContent=t};
  cv.onpointerdown=e=>{if(s.st!=='mano'||id!==null)return;id=e.pointerId;try{cv.setPointerCapture(id)}catch{}const q=at(e);P.length=0;P.push(q);s.held=1;s.tx=q[0];s.ty=q[1];s.root.classList.add('presa');e.preventDefault()};
  cv.onpointermove=e=>{if(e.pointerId!==id||s.st!=='mano')return;const q=at(e),o=P[P.length-1];P.push(q);while(P.length>2&&q[2]-P[0][2]>90)P.shift();s.tx=q[0];s.ty=q[1];s.mt+=Math.hypot(q[0]-o[0],q[1]-o[1]);if(s.mt>150){s.mt=0;sfx('scuoti')}};
  const up=e=>{if(e.pointerId!==id)return;id=null;s.held=0;s.root?.classList.remove('presa');if(s.st!=='mano')return;const a=P[0],b=P[P.length-1],dt=Math.max(12,b[2]-a[2])/1000,late=e.timeStamp-b[2]>110,vx=(b[0]-a[0])/dt,vy=(b[1]-a[1])/dt;if(!late&&P.length>1&&Math.hypot(vx,vy)>170)s.go([vx,vy,Math.max(0,Math.min(W,s.x)),Math.max(0,Math.min(H,s.y))]);else{s.tx=W/2;s.ty=H-52;say('Fai scorrere il dito più in fretta e lascia andare')}};cv.onpointerup=up;cv.onpointercancel=e=>{if(e.pointerId===id){id=null;s.held=0;s.tx=W/2;s.ty=H-52;s.root?.classList.remove('presa')}}}
export const trayHtml=(n,t='')=>n?`<div class="tray"><canvas class="dc"></canvas><p class="th">${t}</p></div>`:'';
