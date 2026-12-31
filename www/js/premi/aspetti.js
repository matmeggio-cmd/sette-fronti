// Aspetti sbloccabili: dadi, mimetiche, cornici dei ritratti e sfondi della bacheca. Solo estetica: nessuna regola dipende da qui.
import {NAT} from '../data.js';import {ROUND} from '../art.js';
const TAU=Math.PI*2,hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),out=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),mix=(a,b,k)=>{const x=hx(a),y=hx(b);return out(x.map((v,i)=>v+(y[i]-v)*k))};
const caso=t=>{let h=2166136261;for(const c of t)h=Math.imul(h^c.charCodeAt(0),16777619);h|=1;return()=>{h=Math.imul(h^h>>>15,h|1);h^=h+Math.imul(h^h>>>7,h|61);return((h^h>>>14)>>>0)/4294967296}};
const r1=v=>+v.toFixed(1);
// ---------- dadi ----------
// faccia e segno per il colpo mancato; colpo è il colore della faccia andata a segno, segnoColpo quello del numero e dello scoppio a punte
export const DADI={
  classico:{n:'Classico',faccia:'#f7f3e6',bordo:'#8d8672',segno:'#17201f',colpo:'#c42d22',segnoColpo:'#ffffff',trama:''},
  ottone:{n:'Ottone inciso',faccia:'#e3b645',bordo:'#5f4210',segno:'#2a1a02',colpo:'#c42d22',segnoColpo:'#ffffff',trama:'ottone'},
  pietra:{n:'Pietra',faccia:'#b9bdb6',bordo:'#3f4440',segno:'#14191a',colpo:'#c42d22',segnoColpo:'#ffffff',trama:'pietra'},
  avorio:{n:'Avorio antico',faccia:'#f3dfae',bordo:'#8a6a36',segno:'#3a2108',colpo:'#c42d22',segnoColpo:'#ffffff',trama:'avorio'},
  bachelite:{n:'Bachelite nera',faccia:'#2b211e',bordo:'#0c0807',segno:'#fff0cf',colpo:'#c42d22',segnoColpo:'#ffffff',trama:'bachelite'},
  acciaio:{n:'Acciaio brunito',faccia:'#33475f',bordo:'#0e1317',segno:'#eef4f6',colpo:'#c42d22',segnoColpo:'#ffffff',trama:'acciaio'}};
// trame in un quadrato di lato 1 centrato su 0,0: disegnare dentro un ritaglio già impostato
const TRAME={
  ottone:(c,q,f)=>{for(let k=0;k<46;k++){const y=-.5+q();c.strokeStyle=q()<.5?'#fff3c838':'#5f421030';c.lineWidth=.004+q()*.008;c.beginPath();c.moveTo(-.5,y);c.lineTo(.5,y+.02*(q()-.5));c.stroke()}},
  pietra:(c,q)=>{for(let k=0;k<110;k++){c.fillStyle=k%2?'#ffffff3c':'#2b302e30';c.beginPath();c.arc(q()-.5,q()-.5,.004+q()*.008,0,TAU);c.fill()}},
  avorio:(c,q)=>{c.lineWidth=.007;for(let k=0;k<17;k++){c.strokeStyle=k%2?'#a47a3a3a':'#fffaf055';c.beginPath();c.arc(-.75,.8,.34+k*.075+q()*.02,0,TAU);c.stroke()}const g=c.createRadialGradient(0,0,.3,0,0,.72);g.addColorStop(0,'#8a571a00');g.addColorStop(1,'#8a571a88');c.fillStyle=g;c.fillRect(-.6,-.6,1.2,1.2);},
  bachelite:c=>{c.fillStyle='#ffffff30';c.beginPath();c.moveTo(-.6,-.6);c.lineTo(.6,-.6);c.lineTo(.6,-.44);c.quadraticCurveTo(-.34,-.44,-.46,.2);c.lineTo(-.6,.26);c.fill()},
  acciaio:(c,q)=>{const g=c.createLinearGradient(-.5,-.5,.5,.5);[[0,'#8fb0cc66'],[.3,'#26344a22'],[.52,'#7c6ea844'],[.7,'#1a222900'],[1,'#c08a4a3d']].forEach(([o,k])=>g.addColorStop(o,k));c.fillStyle=g;c.fillRect(-.6,-.6,1.2,1.2);for(let k=0;k<34;k++){const x=-.7+q()*1.3;c.strokeStyle=q()<.5?'#dfeaf01c':'#00000030';c.lineWidth=.005;c.beginPath();c.moveTo(x,-.5);c.lineTo(x+.3,.5);c.stroke()}}};
// solo la materia, per chi ritaglia da sé la faccia (il dado in 3D): origine al centro, lato 1
export const tramaDado=(ctx,set,colpo=false)=>{const d=DADI[set]||DADI.classico,t=TRAME[d.trama];if(!t)return;ctx.save();if(colpo)ctx.globalAlpha*=.45;t(ctx,caso('trama'+set),colpo?d.colpo:d.faccia);ctx.restore()};
const sagoma=(c,l)=>{c.beginPath();if(l===12){for(let k=0;k<5;k++){const a=k*TAU/5-Math.PI/2,b=a+TAU/5,p=.13,x=Math.cos(a)*.52,y=Math.sin(a)*.52+.035,X=Math.cos(b)*.52,Y=Math.sin(b)*.52+.035;c[k?'lineTo':'moveTo'](x+(X-x)*p,y+(Y-y)*p);c.lineTo(X-(X-x)*p,Y-(Y-y)*p);const e=b+TAU/5,U=Math.cos(e)*.52,V=Math.sin(e)*.52+.035;c.quadraticCurveTo(X,Y,X+(U-X)*p,Y+(V-Y)*p)}}
  else{const h=.47,r=.12;c.moveTo(-h+r,-h);c.arcTo(h,-h,h,h,r);c.arcTo(h,h,-h,h,r);c.arcTo(-h,h,-h,-h,r);c.arcTo(-h,-h,h,-h,r)}c.closePath()};
const scoppio=(c,R,q,n=12)=>{c.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n-Math.PI/2,r=k%2?R*q:R;c[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}c.closePath()};
// una faccia in un quadrato size×size dall’origine del contesto. A segno: faccia scura o accesa, scoppio a punte e tacche; a vuoto: numero semplice inciso.
export function pittaDado(ctx,size,{set='classico',valore=1,colpo=false,lati=valore>6?12:6}={}){const d=DADI[set]||DADI.classico,c=ctx,f=colpo?d.colpo:d.faccia,P=lati===12;c.save();c.translate(size/2,size/2);c.scale(size,size);c.lineJoin='round';c.lineCap='butt';
  sagoma(c,lati);c.save();c.clip();const g=c.createLinearGradient(-.4,-.5,.4,.5);g.addColorStop(0,mix(f,'#ffffff',colpo?.14:.24));g.addColorStop(.5,f);g.addColorStop(1,mix(f,'#000000',.2));c.fillStyle=g;c.fillRect(-.6,-.6,1.2,1.2);tramaDado(c,set,colpo);
  // smusso: luce in alto a sinistra, ombra in basso a destra
  c.lineWidth=.07;c.save();c.translate(.022,.026);c.strokeStyle='#ffffff66';sagoma(c,lati);c.stroke();c.restore();c.save();c.translate(-.022,-.026);c.strokeStyle='#00000055';sagoma(c,lati);c.stroke();c.restore();c.restore();
  const y=P?.03:0;c.translate(0,y);
  if(colpo){if(!P){c.fillStyle=d.segnoColpo;for(const a of[-1,1])for(const b of[-1,1]){c.beginPath();c.moveTo(a*.41,b*.41);c.lineTo(a*.41,b*.27);c.lineTo(a*.27,b*.41);c.fill()}}const R=P?.41:.44;c.fillStyle='#00000055';c.save();c.translate(.014,.02);scoppio(c,R,.8);c.fill();c.restore();c.fillStyle=mix(d.colpo,'#ffffff',.13);scoppio(c,R,.8);c.fill();c.strokeStyle=d.segnoColpo;c.lineWidth=.045;c.lineJoin='miter';c.stroke()}
  c.translate(0,-y);sagoma(c,lati);c.strokeStyle=colpo?d.segnoColpo:d.bordo;c.lineWidth=colpo?.05:.035;c.stroke();if(colpo){c.strokeStyle=mix(d.colpo,'#000000',.35);c.lineWidth=.018;c.stroke()}
  c.translate(0,y);const due=valore>9,h=colpo?(due?.46:.54):(due?.52:.6);c.font=`700 ${h}px BarlowC, "Arial Narrow", sans-serif`;c.textAlign='center';c.textBaseline='alphabetic';const b=h*.35,t=String(valore),chiaro=hx(d.segno)[1]>128;
  if(!colpo){c.fillStyle=chiaro?'#000000aa':'#ffffff99';c.fillText(t,.012,b+.016)}c.fillStyle=colpo?d.segnoColpo:d.segno;c.fillText(t,0,b);
  if(P&&(valore===6||valore===9)){c.fillRect(-.09,b+.03,.18,.028)}c.restore()}
// stessa faccia già pronta su una tela, per non ridipingere la trama a ogni fotogramma
const pronte=new Map();
export const facciaPronta=(px,o)=>{const k=[px,o.set,o.valore,!!o.colpo,o.lati].join();let e=pronte.get(k);if(!e){e=document.createElement('canvas');e.width=e.height=px;pittaDado(e.getContext('2d'),px,o);if(pronte.size>160)pronte.clear();pronte.set(k,e)}return e};
// ---------- mimetiche ----------
// ogni tinta ha quattro toni: luce, pieno, ombra, fondo. La macchia segue il tono del pezzo che copre, così il volume resta leggibile.
export const MIMETICHE={
  nessuna:{n:'Nessuna'},
  deserto:{n:'Deserto',base:['#f3e3b6','#d9bb80','#a98853','#695230'],m:[['#c48f5f','#a0693c','#734727','#472a14'],['#aba670','#87814c','#605c33','#3d3b1e']],dir:-.5,al:1.9,pieno:.62},
  inverno:{n:'Inverno',base:['#ffffff','#e4ebee','#aebcc3','#72828b'],m:[['#a9b7be','#7d8d96','#596972','#3c4950'],['#cdd3c9','#a3ab9e','#788073','#50574d']],dir:.12,al:2.7,pieno:.5},
  bosco:{n:'Bosco',base:['#9aac66','#6c7f40','#485728','#2a3518'],m:[['#a67b4d','#7f5830','#54391d','#332211'],['#52613c','#3a4629','#28311b','#181e10']],dir:.6,al:1.35,pieno:.72},
  dazzle:{n:'Dazzle',navi:1,base:['#ffffff','#dfe6e6','#adbabd','#70808a'],m:[['#46545f','#222e38','#161f27','#0d1319'],['#93bdd2','#5d8fae','#416a82','#2a4758']]}};
const NAVI=new Set(['esc','dd','cr','bb','shb','cv','ss','tra','sot','barcone','veliero','galeone','navetta','fantasma','corvettas','incrociatores','portacaccia','corazzatas']),VIVI=new Set(['grifone','viverna','drago','serpente','stormo'])/* creature: niente macchie militari */,INK='#17201f';
// da che tono viene ogni colore: si rifà la tavolozza di units.js per tutte le nazioni
let TONI=null,quante=0;const toni=()=>{const N=Object.keys(NAT);if(TONI&&quante===N.length)return TONI;quante=N.length;TONI=new Map(Object.entries({'#eef0ea':0,'#bcc3c2':1,'#8b9594':2,'#5e6968':3,'#d3d1c0':0,'#c4c2b3':0,'#b9b8aa':1,'#8d8e84':2,'#7f8079':2,'#5c605c':3}));
  for(const n of[...N,'']){const c=NAT[n]?.c||'#8d938c',m=mix(c,'#6f7058',.22),g=mix(c,'#8b969a',.52);[mix(m,'#fff3d2',.42),m,mix(m,INK,.36),mix(m,INK,.62)].forEach((k,i)=>TONI.set(k,i));[mix(g,'#ffffff',.45),g,mix(g,INK,.34),mix(g,INK,.58)].forEach((k,i)=>TONI.set(k,i))}return TONI};
// tracciato -> poligoni (gli archi non servono: ruote e tondi non hanno macchie)
const spezza=d=>{if(/a/i.test(d))return null;const T=d.match(/[a-z]|-?\d*\.?\d+/gi)||[],R=[];let i=0,k='',x=0,y=0,cx=0,cy=0,L=null;const v=()=>+T[i++];while(i<T.length){if(/[a-z]/i.test(T[i]))k=T[i++];const K=k.toUpperCase(),r=k!==K,ox=r?x:0,oy=r?y:0;
    if(K==='Z'){if(L)[x,y]=L[0];continue}if(K==='M'){x=ox+v();y=oy+v();L=[[x,y]];R.push(L);k=r?'l':'L';continue}
    if(K==='L'){x=ox+v();y=oy+v()}else if(K==='H')x=ox+v();else if(K==='V')y=oy+v();
    else if(K==='C'){const p=[x,y,ox+v(),oy+v(),ox+v(),oy+v(),ox+v(),oy+v()];for(let s=1;s<7;s++){const t=s/7,u=1-t,b=[u*u*u,3*u*u*t,3*u*t*t,t*t*t];L.push([0,1].map(e=>b.reduce((a,w,j)=>a+w*p[j*2+e],0)))}x=p[6];y=p[7]}
    else if(K==='Q'||K==='T'){const p=K==='Q'?[ox+v(),oy+v()]:[2*x-cx,2*y-cy],e=[ox+v(),oy+v()];for(let s=1;s<5;s++){const t=s/5,u=1-t;L.push([0,1].map(j=>u*u*[x,y][j]+2*u*t*p[j]+t*t*e[j]))}[cx,cy]=p;[x,y]=e}else return null;L.push([x,y])}return R};
const area=L=>L.reduce((a,p,i)=>{const q=L[(i+1)%L.length];return a+p[0]*q[1]-q[0]*p[1]},0)/2;
// ritaglio di Sutherland-Hodgman: S qualunque, B convesso e in senso orario sullo schermo. Il risultato sta sempre dentro S.
const taglia=(S,B)=>{let R=S;for(let i=0;i<B.length&&R.length;i++){const a=B[i],b=B[(i+1)%B.length],f=p=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]),O=[];R.forEach((p,j)=>{const q=R[(j+1)%R.length],u=f(p),w=f(q);if(u>=0)O.push(p);if(u>=0!==w>=0){const t=u/(u-w);O.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});R=O}return R};
const scrivi=L=>'M'+L.map(p=>r1(p[0])+' '+r1(p[1])).filter((s,i,A)=>s!==A[i-1]).join('L').replace(/ -/g,'-')+'Z';
// macchie convesse sparse sul riquadro, sempre uguali per la stessa figura; [tinta, poligono]
const macchie=(M,t,[x0,y0,x1,y1])=>{const q=caso(M.n+t),w=x1-x0,h=y1-y0,B=[];if(M.navi){let x=x0-8,k=0;while(x<x1+h){const l=w*(.035+q()*.045),v=x<x0+w*.32?.75:x<x0+w*.62?-.85:.55,s=v*h;B.push([k%3===1?1:0,[[x+s,y0],[x+l*(1+q()*.7)+s,y0],[x+l,y1],[x,y1]]]);x+=l*(1.75+q()*.5);k++}return B}
  const g=Math.max(8.5,Math.min(21,Math.sqrt(w*h)/4.4));let r=0;for(let y=y0-g*.2;y<y1+g*.5;y+=g*.78,r++)for(let x=x0+(r%2?g*.65:0);x<x1+g;x+=g*1.3){if(q()>M.pieno)continue;const X=x+(q()-.5)*g*.6,Y=y+(q()-.5)*g*.4,b=g*(.27+q()*.17),a=b*M.al,e=M.dir+(q()-.5)*.5,C=Math.cos(e),S=Math.sin(e),n=9;B.push([q()<.55?0:1,Array.from({length:n},(_,j)=>{const z=j*TAU/n,k=.86+q()*.14,u=Math.cos(z)*a*k,v=Math.sin(z)*b*k;return[X+u*C-v*S,Y+u*S+v*C]})])}return B};
// L: elenco di units.js ([tracciato, colore, matrice?]); id: mimetica; t: tipo dell’unità. Torna un elenco nuovo nello stesso formato.
export function mimetizza(L,id,t){const M=MIMETICHE[id];if(!M?.base||VIVI.has(t)||M.navi&&!NAVI.has(t))return L;const T=toni(),mare=NAVI.has(t)&&!M.navi,tinta=c=>mare?mix(c,'#8b9aa3',.3):c,tondi=new Set(Object.values(ROUND).flatMap(r=>r.map(e=>e[0])));
  const Q=L.map(([d,f,m])=>{const k=tondi.has(d)&&m?undefined:T.get(f);return k===undefined?null:{k,p:m?null:spezza(d)}}),box=[1e9,1e9,-1e9,-1e9];for(const e of Q)if(e?.p)for(const s of e.p)for(const [x,y]of s){box[0]=Math.min(box[0],x);box[1]=Math.min(box[1],y);box[2]=Math.max(box[2],x);box[3]=Math.max(box[3],y)}
  const B=box[2]>box[0]?macchie(M,t,box):[],R=[];L.forEach((e,i)=>{const q=Q[i];if(!q){R.push(e);return}R.push(e[2]?[e[0],tinta(M.base[q.k]),e[2]]:[e[0],tinta(M.base[q.k])]);if(!q.p)return;
    M.m.forEach((c,j)=>{let d='';for(const s of q.p)if(Math.abs(area(s))>5)for(const [n,b]of B)if(n===j){const z=taglia(s,b);if(z.length>2&&Math.abs(area(z))>1.2)d+=scrivi(z)}if(d)R.push([d,tinta(c[q.k])])})});return R}
// ---------- cornici dei ritratti ----------
export const CORNICI={semplice:{n:'Semplice'},ottone:{n:'Ottone'},alloro:{n:'Alloro'},corda:{n:'Corda di mare'},oro:{n:'Oro del maresciallo'}};
let conta=0;const pt=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,ln=(d,w,c,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`,ce=(x,y,r,f,s='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`,qd=(a,r)=>`M${a+r} ${a}H${100-a-r}Q${100-a} ${a} ${100-a} ${a+r}V${100-a-r}Q${100-a} ${100-a} ${100-a-r} ${100-a}H${a+r}Q${a} ${100-a} ${a} ${100-a-r}V${a+r}Q${a} ${a} ${a+r} ${a}Z`;
// quattro listelli a 45°, ognuno con la sua luce
const listelli=(a,b,C)=>['M'+[a,a,100-a,a,100-b,b,b,b],'M'+[100-a,a,100-a,100-a,100-b,100-b,100-b,b],'M'+[100-a,100-a,a,100-a,b,100-b,100-b,100-b],'M'+[a,100-a,a,a,b,b,b,100-b]].map((d,i)=>pt(d+'Z',C[i])).join('');
const stl=(x,y,R)=>'M'+Array.from({length:10},(_,k)=>{const a=k*Math.PI/5-Math.PI/2,r=k%2?R*.45:R;return r1(x+Math.cos(a)*r)+' '+r1(y+Math.sin(a)*r)}).join('L')+'Z';
// punti lungo un quadrato arrotondato: [x, y, tangente]
const giro=(a,r,p)=>{const l=100-2*a-2*r,arc=r*Math.PI/2,per=4*(l+arc),n=Math.round(per/p);return Array.from({length:n},(_,k)=>{let s=k*per/n,q=0;while(s>=l+arc){s-=l+arc;q++}let x,y,t;if(s<l){x=a+r+s;y=a;t=0}else{t=(s-l)/r;x=100-a-r+Math.sin(t)*r;y=a+r-Math.cos(t)*r}for(let j=0;j<q;j++)[x,y]=[100-y,x];return[x,y,t+q*Math.PI/2]})};
const fogl=(x,y,a,l,w)=>{const c=Math.cos(a),s=Math.sin(a),q=(u,v)=>`${r1(x+u*c-v*s)} ${r1(y+u*s+v*c)}`;return[`M${q(0,0)}Q${q(l*.45,w)} ${q(l,0)}Q${q(l*.45,-w)} ${q(0,0)}Z`,`M${q(0,0)}Q${q(l*.45,w)} ${q(l,0)}Z`]};
const DIS={
  semplice:()=>ln(qd(2.2,7),4.4,'#0c1f26')+ln(qd(2.6,6.6),2,'#c9a24e')+ln(qd(5.6,4.4),.8,'#f0d48a'),
  ottone:()=>pt(qd(0,3)+qd(9.6,1.500),'#3d2907','fill-rule="evenodd"')+listelli(.8,3.4,['#fff0b8','#a87a28','#6e4b12','#e0b85a'])+listelli(3.4,7,['#d9ae4c','#c2943a','#b98b33','#cfa345'])+listelli(7,9.2,['#7d5718','#e3bd62','#fbe3a0','#8f6720'])+ln('M14 5.200H86M14 94.800H86M5.200 14V86M94.800 14V86',.8,'#6b4a12','stroke-dasharray="3 1.500 1 1.500"')+[[5.2,5.2,35],[94.8,5.2,-20],[94.8,94.8,60],[5.2,94.8,10]].map(([x,y,a])=>ce(x,y,4.200,'#4a3208')+ce(x,y,3.500,'#d6a944')+`<path d="M${r1(x-2.6)} ${r1(y-1.4)}A3 3 0 0 1 ${r1(x+1)} ${r1(y-2.8)}" fill="none" stroke="#fff3c4" stroke-width=".9"/><path d="M${x-2.8} ${y}h5.600" stroke="#2f1f04" stroke-width="1.300" transform="rotate(${a} ${x} ${y})"/>`).join(''),
  alloro:()=>{let f='',o='',b='';for(const m of[0,1])for(const [x,y,t]of giro(5,5,7.6)){if(x>50.5||y>96&&x>45)continue;const X=m?100-x:x,a=m?Math.PI-t:t;for(const v of[-.5,.5]){const q=fogl(X,y,a+v,7.6,2.7);f+=q[0];o+=q[1]}b+=ce(r1(X-(m?-1:1)*Math.cos(t)*1),r1(y),.9,'#fff0b0')}
    return pt(qd(0,6)+qd(9.6,3),'#10301f','fill-rule="evenodd"')+ln(qd(.7,5.5),1.3,'#c9a24e')+ln(qd(9.2,3.2),.9,'#c9a24e')+pt(f,'#e2b84a','stroke="#3d2907" stroke-width=".5"')+pt(o,'#8a5f14','opacity=".6"')+b+pt('M50 95L41 91.500V98.500ZM50 95L59 91.500V98.500Z','#a8342a','stroke="#3d0f0a" stroke-width=".7"')+ce(50,95,2.700,'#f0d48a','stroke="#3d2907" stroke-width=".7"')+pt(stl(50,5,4.4),'#ffe9a0','stroke="#3d2907" stroke-width=".7"')},
  corda:()=>{const G=giro(5,7,3.7),s=(k,w)=>G.map(([x,y,t])=>{const c=Math.cos(t),n=Math.sin(t),q=(u,v)=>`${r1(x+u*c-v*n)} ${r1(y+u*n+v*c)}`;return`M${q(-2.300+k,3.300)}C${q(.8+k,2.600)} ${q(-.8+k,-2.600)} ${q(2.300+k,-3.300)}`}).join('');return ln(qd(5,7),8.6,'#2b1c0c')+ln(qd(5,7),7,'#c79a5b')+ln(qd(4.2,7.8),2.400,'#ecd09a')+ln(s(0),1.200,'#5a3a18')+ln(s(1.100),.7,'#fbe9c2','opacity=".75"')
    +[[50,5,0],[50,95,0],[5,50,90],[95,50,90]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${pt('M-5-4.400H5V4.400H-5Z','#5a3a0c')+pt('M-4.400-3.800H4.400V3.800H-4.400Z','#cfa045')+pt('M-4.400-3.800H4.400V-1.600H-4.400Z','#ffe9a8')+ln('M-2.200-4V4M2.200-4V4',.7,'#6e4b12')}</g>`).join('')},
  oro:()=>pt(qd(0,2)+qd(9.7,1),'#3a2304','fill-rule="evenodd"')+listelli(.6,3,['#fff6cc','#c08c2a','#8a5c14','#f0cc68'])+listelli(3,7.2,['#8f1c22','#76141a','#5e0f14','#83181e'])+listelli(7.2,9.4,['#9a6a1a','#f3d47c','#fff0b4','#b3842c'])+ln(qd(5.1,1),1.900,'#4a2c05','stroke-linecap="round" stroke-dasharray="0 3.330"')+ln(qd(5.1,1),1.400,'#ffe28a','stroke-linecap="round" stroke-dasharray="0 3.330"')
    +[[5,5],[95,5],[95,95],[5,95]].map(([x,y])=>pt(`M${x-4.8} ${y-4.8}h9.600v9.600h-9.600Z`,'#c8962f','stroke="#3a2304" stroke-width=".7"')+pt(`M${x-4.4} ${y-4.4}h8.800l-8.800 8.800Z`,'#fff0b4','opacity=".7"')+ce(x,y,3.900,'#7a151b','stroke="#3a2304" stroke-width=".5"')+pt(stl(x,y,3.5),'#ffe9a0')).join('')
    // bastone di comando in basso e fronda in alto
    +pt('M29 91H71V99H29Z','#3a2304')+pt('M30 92H70V98H30Z','#8f1c22')+pt('M30 92H70V94H30Z','#d0444a')+pt('M28 90.600H34V99.400H28ZM66 90.600H72V99.400H66Z','#e2b440','stroke="#3a2304" stroke-width=".7"')+pt('M28.500 91H33.500V93.500H28.500ZM66.500 91H71.500V93.500H66.500Z','#fff3c0')+[40,50,60].map(x=>pt(stl(x,95.2,2.4),'#ffe28a')).join('')
    +[1,-1].map(s=>[0,1,2,3].map(k=>fogl(50+s*(4+k*4.6),5,s>0?-.25:Math.PI+.25,6.5,2.6)[0]+fogl(50+s*(4+k*4.6),5,s>0?.3:Math.PI-.3,6.5,2.6)[0]).join('')).map(d=>pt(d,'#f6d272','stroke="#3a2304" stroke-width=".5"')).join('')+ce(50,5,4.200,'#ffe28a','stroke="#3a2304" stroke-width=".7"')+pt(stl(50,5,3.4),'#8f1c22')};
// svg da sovrapporre al ritratto (viewBox 0 0 100 100): il centro, da 10 a 90, resta libero
export const cornice=(id,c='')=>`<svg class="bk-cor ${c}" viewBox="0 0 100 100" aria-hidden="true">${(DIS[id]||DIS.semplice)()}</svg>`;
// ---------- sfondi della bacheca: css è il piano, cassa il bordo, luce il filo ----------
const uri=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`,vena=`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="90"><g fill="none" stroke="#1c0b03">${Array.from({length:15},(_,k)=>{const y=3+k*6;return`<path d="M0 ${y}C40 ${y+(k%4)*2-3} 70 ${y-(k%3)*3+2} 120 ${y+(k%5)-2}S200 ${y+(k%3)*2} 240 ${y}" stroke-opacity="${.14+(k*7%5)*.07}" stroke-width="${.6+k*3%4*.5}"/>`}).join('')}<path d="M150 46Q165 38 182 46Q166 54 150 46ZM158 46Q166 42.500 174 46Q166 49.500 158 46Z" stroke-opacity=".4"/></g></svg>`;
export const SFONDI={
  legno:{n:'Legno e velluto',css:'repeating-linear-gradient(64deg,#ffffff08 0 1px,#0000 1px 3px),repeating-linear-gradient(-58deg,#0000001f 0 1px,#0000 1px 4px),radial-gradient(120% 90% at 30% 8%,#8a2a39 0,#5c1523 46%,#2f0912 100%)',cassa:`${uri(vena)},linear-gradient(180deg,#8a4f26,#5f3216 45%,#3f1f0c)`,luce:'#d6ab55'},
  ottone:{n:'Lastra d’ottone',css:'repeating-linear-gradient(90deg,#fff3c80f 0 1px,#0000 1px 3px,#0000001a 3px 4px,#0000 4px 7px),linear-gradient(115deg,#6d5120 0,#9a7734 22%,#5a4118 48%,#8a6a2d 72%,#4a3512 100%)',cassa:'linear-gradient(160deg,#f3d88c,#a87c2c 40%,#6e4c14 75%,#c79a45)',luce:'#ffe9ae'},
  tenda:{n:'Tenda da campo',css:'linear-gradient(90deg,#0000 calc(50% - 5px),#0003 calc(50% - 5px) calc(50% - 4px),#ffffff12 calc(50% - 4px) calc(50% + 4px),#0004 calc(50% + 4px) calc(50% + 5px),#0000 calc(50% + 5px)),repeating-linear-gradient(0deg,#ffffff0d 0 1px,#0000 1px 3px),repeating-linear-gradient(90deg,#00000026 0 1px,#0000 1px 3px),radial-gradient(130% 100% at 50% 0,#737a4c,#4a5131 55%,#2a2f1b)',cassa:'repeating-linear-gradient(90deg,#d8c795 0 7px,#0000 7px 13px) 0 5px/100% 2px no-repeat,repeating-linear-gradient(90deg,#d8c795 0 7px,#0000 7px 13px) 0 calc(100% - 5px)/100% 2px no-repeat,linear-gradient(180deg,#5b6239,#3a4024)',luce:'#d8c795'},
  plancia:{n:'Plancia di comando',css:'radial-gradient(circle,#c4d2d6 0 1.500px,#0b161b 2px 3px,#0000 3.500px) 0 5px/30px 8px repeat-x,radial-gradient(circle,#c4d2d6 0 1.500px,#0b161b 2px 3px,#0000 3.500px) 0 calc(100% - 5px)/30px 8px repeat-x,repeating-linear-gradient(90deg,#0000 0 178px,#0a151a88 178px 180px,#ffffff14 180px 181px),linear-gradient(170deg,#51707d,#2f4a56 45%,#182a33)',cassa:'linear-gradient(180deg,#8fa3ab,#4d626b 30%,#2a3b43 80%,#5f747d)',luce:'#a9c4cc'}};
