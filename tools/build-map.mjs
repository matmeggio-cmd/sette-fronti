// Genera www/js/mapdata.js dalla geografia di pubblico dominio (Natural Earth via world-atlas).
import fs from 'node:fs'; import {createRequire} from 'node:module';
import CL from 'clipper-lib'; import {feature} from 'topojson-client'; import {contours} from 'd3-contour';
import {T,S,STRAITS,CONVOYS} from './mapdef.mjs';
const req=createRequire(import.meta.url), w=req('world-atlas/countries-50m.json');
const W=2400, L0=-169, LT=79, LB=-56, K=W/360;
const my=l=>{const p=l*Math.PI/180;return 1.25*Math.log(Math.tan(Math.PI/4+.4*p))*180/Math.PI};
const YT=my(LT), H=Math.round((YT-my(LB))*K);
const P=([lo,la])=>[+(((lo<L0?lo+360:lo)-L0)*K).toFixed(1),+((YT-my(Math.max(-85,Math.min(85,la))))*K).toFixed(1)];
const raw=(lo,la,sh)=>[+((lo+(sh?360:0)-L0)*K).toFixed(1),+((YT-my(Math.max(-85,Math.min(85,la))))*K).toFixed(1)];
const area=r=>{let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=(r[j][0]+r[i][0])*(r[j][1]-r[i][1]);return Math.abs(a/2)};
const C={};
for(const f of feature(w,w.objects.countries).features){
  const g=f.geometry, ps=g.type==='Polygon'?[g.coordinates]:g.coordinates, n=f.properties.name;
  C[n]=(C[n]||[]).concat(ps.map(p=>{const m=p[0].reduce((a,c)=>a+c[0],0)/p[0].length,lo=p[0].map(c=>c[0]),span=Math.max(...lo)-Math.min(...lo)>300;return p.map(r=>r.map(([a,b])=>raw(a,b,m<L0||(span&&a<0))))}))
    .filter(p=>area(p[0])>.8);
}
// La Francia moderna include territori d'oltremare: tieni solo l'Europa
const near=(n,lo1,lo2,la1,la2)=>{const a=P([lo1,la2]),b=P([lo2,la1]);C[n]=C[n].filter(p=>p[0].some(c=>c[0]>a[0]&&c[0]<b[0]&&c[1]>a[1]&&c[1]<b[1]))};
near('France',-6,11,40,52);near('Netherlands',2,8,50,54);near('Norway',3,32,57,72);near('Spain',-10,5,35,44);near('Portugal',-10,-6,36,43);near('Ecuador',-82,-74,-6,2);
C['United States of America']=C['United States of America'].filter(p=>{const a=P([-162,24]),b=P([-153,17]),q=p[0][0];return !(q[0]>a[0]&&q[0]<b[0]&&q[1]>a[1]&&q[1]<b[1])});
const CUT=new Set(['slab,sale','sbar,sale'].flatMap(c=>[c,c.split(',').reverse().join()])); // passaggi artici chiusi dai ghiacci
const users={};for(const k in T)for(const c of T[k].c||[]){if(!C[c])throw Error('paese? '+c);(users[c]=users[c]||[]).push(k)}
const clipHalf=(poly,a,b)=>{ // taglia un poligono convesso tenendo i punti più vicini ad a che a b
  const f=p=>(p[0]-a[0])**2+(p[1]-a[1])**2-(p[0]-b[0])**2-(p[1]-b[1])**2,o=[];
  for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],u=f(p),v=f(q);if(u<=0)o.push(p);if((u<0&&v>0)||(u>0&&v<0)){const t=u/(u-v);o.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}
  return o};
// Operazioni booleane a coordinate intere (Clipper); restituiscono [ [esterno, buco...], ... ]
const Z=20,toI=r=>r.map(([x,y])=>({X:Math.round(x*Z),Y:Math.round(y*Z)})),toF=r=>r.map(p=>[p.X/Z,p.Y/Z]);
const clip=(op,subj,cl)=>{const c=new CL.Clipper();c.AddPaths(subj.map(toI),CL.PolyType.ptSubject,true);if(cl)c.AddPaths(cl.map(toI),CL.PolyType.ptClip,true);
  const t=new CL.PolyTree();c.Execute(op,t,CL.PolyFillType[cl?'pftEvenOdd':'pftNonZero'],CL.PolyFillType.pftEvenOdd);
  return CL.JS.PolyTreeToExPolygons(t).map(e=>[toF(e.outer),...e.holes.map(toF)])};
const orient=p=>p.map((r,i)=>{const o=CL.Clipper.Orientation(toI(r));return o===(i===0)?r:[...r].reverse()});
const geo={};
for(const k in T){const t=T[k];
  if(t.isl){const [x,y]=P(t.isl);geo[k]=[[Array.from({length:25},(_,i)=>[+(x+13*Math.cos(i*Math.PI/12)).toFixed(1),+(y+13*Math.sin(i*Math.PI/12)).toFixed(1)])]];continue}
  let parts=[];
  for(const c of t.c){ if(users[c].length===1){parts.push(...C[c]);continue}
    const others=users[c].filter(u=>u!==k).flatMap(u=>T[u].s.map(P));
    for(const s of t.s.map(P)){let cell=[[-100,-300],[W+300,-300],[W+300,H+400],[-100,H+400]];for(const o of others){cell=clipHalf(cell,s,o);if(cell.length<3)break}
      if(cell.length<3)continue; parts.push(...clip(CL.ClipType.ctIntersection,C[c].flat(),[cell]))}}
  geo[k]=clip(CL.ClipType.ctUnion,parts.flatMap(orient)).filter(p=>area(p[0])>1.5).map(p=>p.filter((r,i)=>!i||area(r)>40));
}
const used=new Set(Object.keys(users)), dead=Object.keys(C).filter(c=>!used.has(c)&&c!=='Antarctica').flatMap(c=>C[c]).filter(p=>area(p[0])>12);
const tk=Object.keys(T), sk=Object.keys(S), ids=[...tk,...sk];
const G=new Int16Array(W*H).fill(-1);            // -1 acqua, -2 terra impraticabile
const fill=(poly,v)=>{let y0=1e9,y1=-1e9;for(const r of poly)for(const p of r){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
  for(let y=Math.max(0,Math.floor(y0));y<=Math.min(H-1,y1);y++){const xs=[];for(const r of poly)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[j],b=r[i];if((a[1]>y+.5)!==(b[1]>y+.5))xs.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
    xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)for(let x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)G[y*W+((x%W)+W)%W]=v}};
dead.forEach(p=>fill(p,-2)); tk.forEach((k,i)=>geo[k].forEach(p=>fill(p,i)));
// Dighe artificiali negli stretti, così il riempimento non passa da un mare all'altro
const dam=(a,b)=>{const p=P(a),q=P(b),n=200;for(let i=0;i<=n;i++){const x=Math.round(p[0]+(q[0]-p[0])*i/n),y=Math.round(p[1]+(q[1]-p[1])*i/n);for(const d of[0,1])if(G[y*W+x+d]===-1)G[y*W+x+d]=-3}};
dam([-5.6,36.3],[-5.6,35.6]);dam([9.5,57.3],[12.5,57.3]);dam([25,40.5],[26.5,40]);dam([28.8,41.3],[29.3,41]);dam([43.2,12.9],[43.4,11.4]);
// Dijkstra multi-sorgente
const D=new Float32Array(W*H).fill(1e9);const B=Array.from({length:4000},()=>[]);
sk.forEach((k,i)=>S[k][1].forEach(s=>{const [x,y]=P(s).map(Math.round),p=y*W+x;if(G[p]!==-1&&G[p]<tk.length)throw Error('seme a terra '+k+' '+G[p]);D[p]=0;G[p]=tk.length+i;B[0].push(p)}));
for(let d=0;d<B.length;d++)for(const p of B[d]){if(Math.round(D[p]*2)!==d)continue;const x=p%W,y=(p/W)|0;
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const Y=y+dy;if(Y<0||Y>=H)continue;const q=Y*W+(x+dx+W)%W;if(G[q]!==-1&&G[q]<tk.length)continue;const nd=D[p]+(dx&&dy?1.414:1);if(nd<D[q]-1e-3){D[q]=nd;G[q]=G[p];const b=Math.round(nd*2);if(b<B.length)B[b].push(q)}}}
// Adiacenze
const cnt={};const add=(a,b)=>{const k=a<b?a+','+b:b+','+a;cnt[k]=(cnt[k]||0)+1};
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=G[y*W+x];if(a<0)continue;for(const [dx,dy,m] of[[1,0,1],[0,1,1],[2,0,2],[0,2,2]]){if(y+dy>=H)continue;const b=G[(y+dy)*W+(x+dx)%W];if(b<0||b===a)continue;if(m===2&&(a>=tk.length)===(b>=tk.length))continue;add(a,b)}}
const adj=Object.fromEntries(ids.map(i=>[i,[]]));const st=new Set(STRAITS.flatMap(s=>[s[0]+s[1],s[1]+s[0]]));
for(const k in cnt){const [a,b]=k.split(',').map(Number);const A=ids[a],Bb=ids[b];const ll=a<tk.length&&b<tk.length;if(st.has(A+Bb)||CUT.has(A+','+Bb))continue;if(cnt[k]<(ll?4:6))continue;adj[A].push(Bb);adj[Bb].push(A)}
// Centri: il punto più interno (distanza dal bordo)
const cen={};const dist=new Float32Array(W*H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x;dist[p]=(!y||!x)?1:(G[p-1]===G[p]&&G[p-W]===G[p]?Math.min(dist[p-1],dist[p-W],dist[p-W-1])+1:1)}
for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const p=y*W+x;const e=(y===H-1||x===W-1)?1:(G[p+1]===G[p]&&G[p+W]===G[p]?Math.min(dist[p+1],dist[p+W])+1:1);dist[p]=Math.min(dist[p],e);const g=G[p];if(g<0)continue;const k=ids[g];if(!cen[k]||dist[p]>cen[k][2])cen[k]=[x,y,dist[p]]}
for(const k of tk)if(T[k].at)cen[k]=P(T[k].at);else if(T[k].isl)cen[k]=P(T[k].isl);
// Bordi marini: segmenti tra zone diverse, come contorni lisciati
const path=(polys,f=1)=>polys.map(p=>p.map(r=>{let o='',l=null;for(const c of r){const q=[Math.round(c[0]*2)/2,Math.round(c[1]*2)/2];if(l&&Math.hypot(q[0]-l[0],q[1]-l[1])<f)continue;o+=(l?'L':'M')+q[0]+' '+q[1];l=q}return o+'Z'}).join('')).join('');
const q=3,cw=Math.ceil(W/q),ch=Math.ceil(H/q);const sea={};
sk.forEach((k,i)=>{const v=new Float32Array(cw*ch);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)v[y*cw+x]=G[Math.min(H-1,y*q+1)*W+Math.min(W-1,x*q+1)]===tk.length+i?1:0;
  const c=contours().size([cw,ch]).thresholds([.5])(v)[0];sea[k]=path(c.coordinates.map(p=>p.map(r=>r.map(([x,y])=>[x*q,y*q]))),4)});
const terr={};for(const k of tk){const t=T[k];terr[k]={n:t.n,o:t.o,w:t.w||t.o,sv:t.sv,r:t.r,ind:t.ind||0,cap:t.cap||0,vc:t.vc,mob:t.mob||0,tr:t.tr,g:t.g,isl:t.isl?1:0,p:path(geo[k],1.2),x:Math.round(cen[k][0]),y:Math.round(cen[k][1]),adj:adj[k]}}
for(const k of sk)terr[k]={sea:1,n:S[k][0],p:sea[k],x:cen[k][0],y:cen[k][1],adj:adj[k]};
// Griglia di selezione RLE a metà risoluzione
const hw=W/4,hh=Math.floor(H/4);let rle=[],pv=null,n=0;for(let y=0;y<hh;y++)for(let x=0;x<hw;x++){const v=G[(y*4+2)*W+x*4+2];if(v===pv)n++;else{if(n)rle.push(pv,n);pv=v;n=1}}rle.push(pv,n);
fs.writeFileSync(new URL('../www/js/mapdata.js',import.meta.url),'// Generato da tools/build-map.mjs — non modificare a mano\nexport const MAP='+JSON.stringify({w:W,h:H,ids,hw,hh,rle,dead:path(dead,1.5),reg:terr,straits:STRAITS,convoys:CONVOYS})+';\n');
console.log(W,H,'terr',tk.length,'mari',sk.length,(fs.statSync(new URL('../www/js/mapdata.js',import.meta.url)).size/1e3|0)+'kB');
for(const k of ids)console.log(k.padEnd(5),adj[k].join(' ')||'!!! ISOLATA');
