// Ferrovie: dove passano, quali tratte sono aperte (lo decide il motore di regole) e come si disegnano binari e treni.
import {R,IDS,NAT,MAP,onMap,strade} from './data.js';import * as E from './engine.js';import {inPlay} from './modes.js';import * as K from './carta.js';import {sabotato} from './carte.js';
let T;const TC={},memo=new Map();
const rete=()=>{const T={},RAIL=MAP.rail,FERRY=MAP.ferry;for(const k in RAIL){const [a,b]=k.split('-'),q=RAIL[k],c=[];for(let j=0;j<q.length;j+=2)c.push([q[j],q[j+1]]);
  // curva morbida: archi tra i punti medi
  const l=[c[0]];for(let j=1;j<c.length-1;j++){const s=j===1?c[0]:[(c[j-1][0]+c[j][0])/2,(c[j-1][1]+c[j][1])/2],e=j===c.length-2?c[j+1]:[(c[j][0]+c[j+1][0])/2,(c[j][1]+c[j+1][1])/2];for(let u=1;u<=7;u++){const f=u/7,g=1-f;l.push([0,1].map(d=>g*g*s[d]+2*g*f*c[j][d]+f*f*e[d]))}}if(c.length===2)l.push(c[1]);T[k]={k,a,b,l,f:FERRY.includes(k),...meas(l)}}return T};
onMap(()=>{T=TC[MAP.th]=TC[MAP.th]||rete();memo.clear()});
function meas(l){const d=[0];const p=new Path2D();p.moveTo(...l[0]);for(let j=1;j<l.length;j++){d.push(d[j-1]+Math.hypot(l[j][0]-l[j-1][0],l[j][1]-l[j-1][1]));p.lineTo(...l[j])}return{d,p,n:d.at(-1)}}
const pt=(t,s)=>{s=Math.max(0,Math.min(t.n,s));let j=1;while(j<t.d.length-1&&t.d[j]<s)j++;const f=(s-t.d[j-1])/((t.d[j]-t.d[j-1])||1);return[t.l[j-1][0]+(t.l[j][0]-t.l[j-1][0])*f,t.l[j-1][1]+(t.l[j][1]-t.l[j-1][1])*f]};
const leg=(a,b)=>T[a+'-'+b]||T[b+'-'+a];
// percorso più breve in treno, con le stesse regole del motore; null se si va a piedi
export function via(g,n,a,b){if(R[a].sea||R[b].sea||R[a].adj.includes(b))return null;const ok=E.railReach(g,n,a);if(!ok.has(b))return null;const P={[a]:null},D={[a]:0},Q=[a];while(Q.length){Q.sort((x,y)=>D[x]-D[y]);const x=Q.shift();if(x===b)break;for(const y of R[x].adj)if(ok.has(y)&&leg(x,y)){const d=D[x]+leg(x,y).n;if(d<(D[y]??1e9)){D[y]=d;P[y]=x;Q.push(y)}}}if(!(b in P))return null;const o=[];for(let x=b;x;x=P[x])o.unshift(x);return o}
// linea unica lungo più territori
export function track(v){const k=v.join();if(memo.has(k))return memo.get(k);const l=[];for(let j=1;j<v.length;j++){const t=leg(v[j-1],v[j]);if(!t)return null;l.push(...(t.a===v[j-1]?t.l:t.l.slice().reverse()))}const o={l,...meas(l)};if(memo.size>80)memo.clear();memo.set(k,o);return o}
export const linked=v=>Array.isArray(v)&&v.length>1&&v.every(i=>R[i])&&!!track(v);
// stato della rete: ok aperta, cut interrotta (e perché), off non collegata
export function net(g){const reach={},rr=i=>reach[i]=reach[i]||(g.reg[i].own==='NEU'||!inPlay(g,i)?new Set():E.railReach(g,g.reg[i].own,i));return Object.values(T).map(t=>{const x=g.reg[t.a].own,y=g.reg[t.b].own;let s='off',w=null;if(inPlay(g,t.a)&&inPlay(g,t.b)&&x!=='NEU'&&y!=='NEU'&&E.side(x)===E.side(y)){if(rr(t.a).has(t.b)&&rr(t.b).has(t.a))s='ok';else{s='cut';w=[t.a,t.b].find(i=>why(g,i))}}return{t,s,w,n:x}})}
// perché il treno non passa da un territorio
export function why(g,i){const r=g.reg[i];if(R[i].sea||r.own==='NEU')return'';if(R[i].isl===2)return'qui non passano strade';if(R[i].isl)return'isola senza ferrovia';if(sabotato(g,i))return'binari sabotati dai partigiani, solo per questo round';if(r.bomb)return'ferma finché non ripari i danni delle bombe';if(g.nat[r.own].zone>=2)return`ferma: morale in zona ${['','','gialla','arancione','rossa','grigia'][g.nat[r.own].zone]}`;if(E.embattled(g,i))return'ferma: si combatte nel territorio';return''}
export const status=(g,i)=>{const r=g.reg[i];if(R[i].sea||r.own==='NEU'||!Object.keys(T).length)return null;const w=why(g,i);if(w)return{ok:0,t:w};const n=E.railReach(g,r.own,i).size;return n?{ok:1,t:`attiva, collega ${n===1?'un altro territorio':n+' territori'}`}:{ok:0,t:'nessun territorio amico collegato'}};
export const LOCO='M4 17V8H11V5H15V8H17V4H20V8H21V17H19.500A2.500 2.500 0 0 1 14.500 17H9.500A2.500 2.500 0 0 1 4.500 17Z';const LP=new Path2D(LOCO);
// carro con il telo, per le guerre senza treni
export const CARRO='M3 13C2 5 8 3 13 4C18 4 20 8 19 13L22 14V16H20A3.200 3.200 0 0 1 13.700 17H10.300A3.200 3.200 0 0 1 4 16H2V13ZM7 15.300A1.700 1.700 0 1 0 7.010 15.300ZM17 15.300A1.700 1.700 0 1 0 17.010 15.300Z';const CP=new Path2D(CARRO);
// carri in fila sulla strada: ruote scure, pianale di legno, telo del colore della nazione; il primo ha il telo chiaro
function carri(c,t,s,u,col,dir,t0){for(let j=3;j>=0;j--){const e=s-dir*j*u*1.75,f=e-dir*u;if(Math.max(e,f)<0||Math.min(e,f)>t.n)continue;const [x,y]=pt(t,e),[X,Y]=pt(t,f),d=Math.hypot(x-X,y-Y);if(d<u*.3)continue;c.save();c.translate((x+X)/2,(y+Y)/2+Math.sin(t0/160+j*2)*u*.04);c.rotate(Math.atan2(y-Y,x-X));c.fillStyle='#1d1510';for(const a of[-.34,.34])for(const b of[-.36,.36])c.fillRect((a-.13)*u,(b-.07)*u,u*.26,u*.14);c.fillStyle='#7a5230';c.fillRect(-u*.56,-u*.3,u*1.12,u*.6);c.fillStyle='#0c1a18';c.fillRect(-u*.48,-u*.36,u*.86,u*.72);c.fillStyle=j?col:'#f3efe0';c.fillRect(-u*.42,-u*.3,u*.74,u*.6);c.fillStyle='#ffffff40';c.fillRect(-u*.42,-u*.08,u*.74,u*.13);c.restore()}}
// convoglio lungo una linea: s = posizione della locomotiva, u = lunghezza di un vagone in unità mappa, dir = verso
export function train(c,t,s,u,col,dir=1,t0=0,puffs=null){if(strade())return carri(c,t,s,u,col,dir,t0);const n=4;c.lineCap='butt';for(let j=n;j>=0;j--){const e=s-dir*j*u*1.18,f=e-dir*u;if(Math.max(e,f)<0||Math.min(e,f)>t.n)continue;const [x,y]=pt(t,e),[X,Y]=pt(t,f);if(Math.hypot(x-X,y-Y)<u*.3)continue;c.beginPath();c.moveTo(X,Y);c.lineTo(x,y);c.strokeStyle='#0c1a18';c.lineWidth=u*.78;c.stroke();const dx=(x-X)*.12,dy=(y-Y)*.12;c.beginPath();c.moveTo(X+dx,Y+dy);c.lineTo(x-dx,y-dy);c.strokeStyle=j?col:'#f3f5f1';c.lineWidth=u*.5;c.stroke()}
  if(puffs)for(let j=0;j<4;j++){const e=(t0/900+j/4)%1,p=s-dir*e*u*4;if(p<0||p>t.n)continue;const [x,y]=pt(t,p),r=u*(.5+1.3*e);c.globalAlpha=.75*(1-e);c.drawImage(puffs,x-r,y-e*u*1.6-r,r*2,r*2)}c.globalAlpha=1}
export class Rail{constructor(){this.k='';this.N=[]}
  read(g,k){if(k!==this.k){this.k=k;this.N=net(g);this.run=this.N.filter(e=>e.s==='ok'&&!e.t.f&&e.t.n>44).sort((a,b)=>b.t.n-a.t.n).slice(0,22)}return this.N}
  // binari: massicciata scura e traversine chiare; spenti se non collegati; croce dove sono interrotti
  tracks(c,z,big=1){if(K.on())return K.binari(c,this.N,z);const a=Math.min(1,(z-.45)/.25);if(a<=0)return;const w=Math.max(1.5,Math.min(2.6,3.1/Math.sqrt(z)))*big;c.lineCap='butt';c.lineJoin='round';for(const {t,s} of this.N){c.globalAlpha=a*(s==='ok'?1:s==='cut'?.8:.28);if(t.f){c.strokeStyle='#f3f5f1';c.lineWidth=w*.5;c.setLineDash([1.2,3.4]);c.stroke(t.p);c.setLineDash([]);continue}
      if(s==='off'){c.strokeStyle='#13211f';c.lineWidth=w*.5;c.setLineDash([2.2,2.6]);c.stroke(t.p);c.setLineDash([]);continue}
      c.strokeStyle='#1b2422';c.lineWidth=w;c.stroke(t.p);c.strokeStyle=s==='ok'?'#f6f3e6':'#8d6a5c';c.lineWidth=w*.56;c.setLineDash([3.4,3.4]);c.stroke(t.p);c.setLineDash([])}
    for(const {t,s,w:i} of this.N)if(s==='cut'&&!t.f&&i){const [x,y]=pt(t,t.n*(i===t.a?.36:.64)),q=4.2*big;c.globalAlpha=a;for(const [f,l] of[['#fffdf2',3.8],['#b3261b',2]]){c.strokeStyle=f;c.lineWidth=l*big;c.lineCap='round';c.beginPath();c.moveTo(x-q,y-q);c.lineTo(x+q,y+q);c.moveTo(x+q,y-q);c.lineTo(x-q,y+q);c.stroke()}}c.globalAlpha=1}
  // treni in servizio sulle tratte aperte
  trains(c,t,z,puffs){if(z<.72)return;const u=Math.min(5.4,5.6/Math.sqrt(z));this.run.filter(e=>!K.on()||K.LINEE.has(e.t.k)).forEach((e,j)=>{const L=e.t.n,P=L*2+150,q=((t/1000*13+j*97)%P),go=q<L+30?q:q>L+75&&q<2*L+105?2*L+105-q:-1;if(go<0)return;train(c,e.t,go,u,NAT[e.n].c,q<L+30?1:-1,t+j*300,puffs)})}
  // linee raggiungibili dalle truppe scelte
  glow(c,t,z,sel,hl,on){const ok=new Set(Object.keys(hl).filter(i=>hl[i]==='ferrovia'||hl[i]==='terra'));if(![...ok].some(i=>hl[i]==='ferrovia'))return;ok.add(sel);c.lineJoin=c.lineCap='round';for(const {t:e,s} of this.N)if(s==='ok'&&ok.has(e.a)&&ok.has(e.b)){c.strokeStyle='#1b2422';c.lineWidth=5.4/z;c.stroke(e.p);c.strokeStyle='#ffc93c';c.lineWidth=3.2/z;c.setLineDash([9/z,5/z]);c.lineDashOffset=on?-t/60/z:0;c.stroke(e.p);c.setLineDash([])}}
}
export const badge=(c,x,y,r)=>{c.fillStyle='#1b2422';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='#ffc93c';c.beginPath();c.arc(x,y,r*.86,0,7);c.fill();c.save();c.translate(x-r*.62,y-r*.62);c.scale(r*1.24/24,r*1.24/24);c.fillStyle='#1b2422';c.fill(strade()?CP:LP,'evenodd');c.restore()};
export {pt};
