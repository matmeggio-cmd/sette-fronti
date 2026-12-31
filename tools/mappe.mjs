// Genera www/js/mappe/<teatro>.js dalle definizioni in tools/teatri. Uso: node tools/mappe.mjs [vn kr gg gf]
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';import CL from 'clipper-lib';import {contours} from 'd3-contour';
const apri=f=>JSON.parse(gunzipSync(fs.readFileSync(new URL(f,import.meta.url))));let PV=apri('./teatri/province.json.gz');
const area=r=>{let a=0;for(let i=0,j=r.length-1;i<r.length;j=i++)a+=(r[j][0]+r[i][0])*(r[j][1]-r[i][1]);return Math.abs(a/2)};
const Z=20,toI=r=>r.map(([x,y])=>({X:Math.round(x*Z),Y:Math.round(y*Z)})),toF=r=>r.map(p=>[p.X/Z,p.Y/Z]);
const clip=(op,subj,cl)=>{const c=new CL.Clipper();c.AddPaths(subj.map(toI),CL.PolyType.ptSubject,true);if(cl)c.AddPaths(cl.map(toI),CL.PolyType.ptClip,true);const t=new CL.PolyTree();c.Execute(op,t,CL.PolyFillType[cl?'pftEvenOdd':'pftNonZero'],CL.PolyFillType.pftNonZero);return CL.JS.PolyTreeToExPolygons(t).map(e=>[toF(e.outer),...e.holes.map(toF)])};
const orient=p=>p.map((r,i)=>{const o=CL.Clipper.Orientation(toI(r));return o===(i===0)?r:[...r].reverse()});
// allarga e restringe di un pixel: chiude le fessure tra province arrotondate
const grow=(polys,d)=>{const o=new CL.ClipperOffset(2,.5);for(const p of polys)for(const r of p)o.AddPath(toI(r),CL.JoinType.jtMiter,CL.EndType.etClosedPolygon);const t=new CL.PolyTree();o.Execute(t,d*Z);return CL.JS.PolyTreeToExPolygons(t).map(e=>[toF(e.outer),...e.holes.map(toF)])};
export async function build(id){const M=await import(`./teatri/${id}.mjs`),{T,S,W,H,DEAD}=M,P=c=>M.proj(c[0],c[1]).map(v=>+v.toFixed(1)),STR=M.STRAITS||[];if(M.FINI)PV=apri('./teatri/province-fini.json.gz');if(M.PV)Object.assign(PV,M.PV);
  const box=[[-40,-40],[W+40,-40],[W+40,H+40],[-40,H+40]],frame=M.CLIP||box;
  const dens=r=>{const o=[];for(let k=0;k+1<r.length;k+=2){const a=[r[k],r[k+1]],j=k+2<r.length?k+2:0,b=[r[j],r[j+1]];let dx=b[0]-a[0];if(Math.abs(dx)>180)dx=0;const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(b[1]-a[1]))/1.5));for(let q=0;q<n;q++)o.push(P([a[0]+dx*q/n,a[1]+(b[1]-a[1])*q/n]))}return o};
  const inb=p=>p[0].some(([x,y])=>x>-40&&x<W+40&&y>-40&&y<H+40);
  const cen=pv=>{const b=pv[1].reduce((a,p)=>p[0].length>a[0].length?p:a)[0];let x=0,y=0,n=0;const lo=b.filter((_,k)=>!(k%2)),sh=Math.max(...lo)-Math.min(...lo)>180;for(let k=0;k<b.length;k+=2){x+=sh&&b[k]<0?b[k]+360:b[k];y+=b[k+1];n++}return[x/n>180?x/n-360:x/n,y/n]};
  // ogni provincia va al territorio con il seme più vicino, salvo le eccezioni per nome
  const parts={},far=(a,b)=>{let d=Math.abs(a[0]-b[0]);if(d>180)d=360-d;return(d*Math.cos((a[1]+b[1])/2*Math.PI/180))**2+(a[1]-b[1])**2};for(const k in T)parts[k]=[];const dead=[];
  const put=(L,pv)=>{for(const p of pv[1]){const q=p.map(dens).filter(r=>r.length>2);if(q.length&&area(q[0])>1&&inb(q))L.push(orient(q))}};
  const want={};for(const k in T){for(const c of T[k].c)(want[c]=want[c]||[]).push(k);for(const c in T[k].pv||{})want[c]=want[c]||[]}
  for(const c in want){const only=Object.fromEntries(Object.keys(T).filter(k=>T[k].pv?.[c]).flatMap(k=>T[k].pv[c].map(n=>[n,k])));for(const pv of PV[c]||[]){let k=only[pv[0]];if(!k){let b=1e9;for(const q of want[c]){if(T[q].pv?.[c])continue;for(const s of T[q].s){const d=far(cen(pv),s);if(d<b){b=d;k=q}}}if(b>(M.MAXD||22)**2)continue}put(k?parts[k]:dead,pv)}}
  for(const c of DEAD)if(PV[c]&&!want[c])for(const pv of PV[c])put(dead,pv);
  const f1=polys=>{let g=clip(CL.ClipType.ctUnion,polys.flat());g=grow(g,1.1);g=clip(CL.ClipType.ctUnion,g.flatMap(orient));g=grow(g.map(orient),-1.1);return clip(CL.ClipType.ctIntersection,g.flatMap(orient),[frame]).filter(p=>area(p[0])>(M.MIN||9)).map(p=>p.filter((r,i)=>!i||area(r)>40))};
  const geo={};for(const k in T){geo[k]=f1(parts[k]);if(!geo[k].length)throw Error('vuoto '+k)}const dg=f1(dead).filter(p=>area(p[0])>30);
  const tk=Object.keys(T),sk=Object.keys(S),ids=[...tk,...sk],G=new Int16Array(W*H).fill(-1);
  const fill=(poly,v)=>{let y0=1e9,y1=-1e9;for(const r of poly)for(const p of r){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}for(let y=Math.max(0,Math.floor(y0));y<=Math.min(H-1,y1);y++){const xs=[];for(const r of poly)for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[j],b=r[i];if((a[1]>y+.5)!==(b[1]>y+.5))xs.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)for(let x=Math.max(0,Math.round(xs[i]));x<Math.min(W,Math.round(xs[i+1]));x++)G[y*W+x]=v}};
  if(M.CLIP){G.fill(-2);fill([M.CLIP],-1)}dg.forEach(p=>fill(p,-2));tk.forEach((k,i)=>geo[k].forEach(p=>fill(p,i)));
  for(const [a,b] of M.DAMS||[]){const p=P(a),q=P(b),n=260;for(let i=0;i<=n;i++){const x=Math.round(p[0]+(q[0]-p[0])*i/n),y=Math.round(p[1]+(q[1]-p[1])*i/n);for(const d of[0,1])if(G[y*W+x+d]===-1)G[y*W+x+d]=-3}}
  const D=new Float32Array(W*H).fill(1e9),B=Array.from({length:9000},()=>[]);
  sk.forEach((k,i)=>S[k][1].forEach(s=>{const [x,y]=P(s).map(Math.round),p=y*W+x;if(x<0||y<0||x>=W||y>=H||G[p]!==-1&&!(G[p]>=tk.length))throw Error(`seme a terra ${k} ${s} ${ids[G[p]]||G[p]}`);D[p]=0;G[p]=tk.length+i;B[0].push(p)}));
  for(let d=0;d<B.length;d++)for(const p of B[d]){if(Math.round(D[p]*2)!==d)continue;const x=p%W,y=(p/W)|0;for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;const Y=y+dy,X=x+dx;if(Y<0||Y>=H||X<0||X>=W)continue;const q=Y*W+X;if(G[q]!==-1&&G[q]<tk.length)continue;const nd=D[p]+(dx&&dy?1.414:1);if(nd<D[q]-1e-3){D[q]=nd;G[q]=G[p];const b=Math.round(nd*2);if(b<B.length)B[b].push(q)}}}
  const cnt={},add=(a,b)=>{const k=a<b?a+','+b:b+','+a;cnt[k]=(cnt[k]||0)+1};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=G[y*W+x];if(a<0)continue;for(const [dx,dy,m] of[[1,0,1],[0,1,1],[2,0,2],[0,2,2],[3,0,2],[0,3,2]]){if(y+dy>=H||x+dx>=W)continue;const b=G[(y+dy)*W+x+dx];if(b<0||b===a)continue;if(m===2&&(a>=tk.length)===(b>=tk.length))continue;add(a,b)}}
  const adj=Object.fromEntries(ids.map(i=>[i,[]])),st=new Set(STR.flatMap(s=>[s[0]+s[1],s[1]+s[0]]));
  for(const k in cnt){const [a,b]=k.split(',').map(Number),A=ids[a],Bb=ids[b],ll=a<tk.length&&b<tk.length;if(st.has(A+Bb)||cnt[k]<(ll?6:12))continue;adj[A].push(Bb);adj[Bb].push(A)}
  for(const [a,b] of M.LINKS||[])if(!adj[a].includes(b)){adj[a].push(b);adj[b].push(a)}for(const [a,b] of M.NOLINK||[]){adj[a]=adj[a].filter(x=>x!==b);adj[b]=adj[b].filter(x=>x!==a)}
  const cn={},dist=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x;dist[p]=(!y||!x)?1:(G[p-1]===G[p]&&G[p-W]===G[p]?Math.min(dist[p-1],dist[p-W],dist[p-W-1])+1:1)}
  for(let y=H-1;y>=0;y--)for(let x=W-1;x>=0;x--){const p=y*W+x,e=(y===H-1||x===W-1)?1:(G[p+1]===G[p]&&G[p+W]===G[p]?Math.min(dist[p+1],dist[p+W])+1:1);dist[p]=Math.min(dist[p],e);const g=G[p];if(g<0)continue;const k=ids[g];if(!cn[k]||dist[p]>cn[k][2])cn[k]=[x,y,dist[p]]}
  for(const k of tk)if(T[k].at){const [x,y]=P(T[k].at).map(Math.round);if(G[y*W+x]!==tk.indexOf(k))console.log('  centro fuori:',k,'->',ids[G[y*W+x]]||G[y*W+x]);else cn[k]=[x,y,0]}
  const path=(polys,f=1)=>polys.map(p=>p.map(r=>{let o='',l=null;for(const c of r){const q=[Math.round(c[0]*2)/2,Math.round(c[1]*2)/2];if(l&&Math.hypot(q[0]-l[0],q[1]-l[1])<f)continue;o+=(l?'L':'M')+q[0]+' '+q[1];l=q}return o+'Z'}).join('')).join('');
  const q=3,cw=Math.ceil(W/q),ch=Math.ceil(H/q),sea={};sk.forEach((k,i)=>{const v=new Float32Array(cw*ch);for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)v[y*cw+x]=G[Math.min(H-1,y*q+1)*W+Math.min(W-1,x*q+1)]===tk.length+i?1:0;const c=contours().size([cw,ch]).thresholds([.5])(v)[0];sea[k]=path(c.coordinates.map(p=>p.map(r=>r.map(([x,y])=>[x*q,y*q]))),4)});
  const terr={};for(const k of tk){const t=T[k];terr[k]={n:t.n,o:t.o,w:t.w||t.o,sv:t.sv,r:t.r,ind:t.ind||0,cap:t.cap||0,vc:t.vc,mob:t.mob||0,tr:t.tr,g:t.g,cl:t.cl,lm:t.lm,isl:t.isl||0,p:path(geo[k],1.4),x:cn[k][0],y:cn[k][1],adj:adj[k]}}
  for(const k of sk){if(!cn[k])throw Error('mare vuoto '+k);terr[k]={sea:1,n:S[k][0],p:sea[k],x:cn[k][0],y:cn[k][1],adj:adj[k]}}
  const hw=Math.floor(W/4),hh=Math.floor(H/4),rle=[];let pv=null,n=0;for(let y=0;y<hh;y++)for(let x=0;x<hw;x++){const v=G[(y*4+2)*W+x*4+2];if(v===pv)n++;else{if(n)rle.push(pv,n);pv=v;n=1}}rle.push(pv,n);
  let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647-.5};
  const relief=(M.RELIEF||[]).flatMap(([t,a,b,c,d,n,s])=>Array.from({length:n},(_,i)=>{const p=n>1?i/(n-1):0;return[t,...P([a+(c-a)*p+rn()*2*s,b+(d-b)*p+rn()*2*s]).map(Math.round),+(.8+rn()*.5).toFixed(2)]})).filter(([,x,y])=>{const g=G[y*W+x];return g===-2||g>=0&&g<tk.length}).sort((a,b)=>a[2]-b[2]);
  const poly=(L)=>L.map(P).map(p=>p.join(' ')).join('L'),grid=(M.GRID?.[0]||[]).map(l=>'M'+poly(Array.from({length:91},(_,k)=>[M.CLIP?k*4-180:-30+k*2,l]).filter(c=>M.CLIP||inb([[P(c)]])))).concat((M.GRID?.[1]||[]).map(o=>'M'+poly(Array.from({length:40},(_,k)=>[o,M.CLIP?M.CUT+k*(88-M.CUT)/39:4+k*1.8]).filter(c=>M.CLIP||inb([[P(c)]]))))).filter(s=>s.length>8).join('');
  // FIUMI del teatro: [larghezza, [[lon,lat]…]] dalla foce alla sorgente, disegnati come curve morbide
  const fiumi=M.FIUMI?.map(([w,l])=>{const p=l.map(P),f=v=>v.toFixed(1);let d=`M${p[0].map(f).join(' ')}`;for(let k=1;k<p.length-1;k++)d+=`Q${p[k].map(f).join(' ')} ${f((p[k][0]+p[k+1][0])/2)} ${f((p[k][1]+p[k+1][1])/2)}`;return[w,d+`L${p.at(-1).map(f).join(' ')}`]});
  const o={th:id,fiumi,wrap:0,line:M.LINE?'M'+poly(M.LINE):undefined,w:W,h:H,ids,hw,hh,rle,dead:path(dg,1.5),frame:M.CLIP?path([[M.CLIP]],1):undefined,grid,relief,reg:terr,straits:STR,convoys:M.CONVOYS};
  const F=new URL(`../www/js/mappe/${id}.js`,import.meta.url);fs.mkdirSync(new URL('../www/js/mappe/',import.meta.url),{recursive:true});fs.writeFileSync(F,'// Generato da tools/mappe.mjs: non modificare a mano\nexport default '+JSON.stringify(o)+';\n');
  console.log(id,W,H,'terre',tk.length,'mari',sk.length,(fs.statSync(F).size/1e3|0)+'kB');if(process.env.V)for(const k of ids)console.log(k.padEnd(5),adj[k].join(' ')||'!!! ISOLATA');
  for(const k of ids)if(!adj[k].length)console.log('ISOLATA',k);for(const [z,t] of M.CONVOYS)if(!adj[z]?.includes(t))console.log('convoglio impossibile',z,t);return o}
if(process.argv[1]===new URL(import.meta.url).pathname){const L=process.argv.slice(2);for(const id of L.length?L:['vn','kr','gg','gf'])await build(id)}
