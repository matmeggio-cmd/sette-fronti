// Traccia i binari una volta sola: per ogni coppia di territori confinanti cerca la strada più comoda sulla terraferma. Uso: npm run rails (mondo) oppure node tools/rails.mjs vn (teatro)
import fs from 'node:fs';const TH=process.argv[2]||'',MAP=TH?(await import(`../www/js/mappe/${TH}.js`)).default:(await import('../www/js/mapdata.js')).MAP;
const R=MAP.reg,ids=MAP.ids,w=MAP.hw,h=MAP.hh,G=new Int16Array(w*h);{let p=0;for(let k=0;k<MAP.rle.length;k+=2){G.fill(MAP.rle[k],p,p+MAP.rle[k+1]);p+=MAP.rle[k+1]}}
const land=v=>v>=0&&!R[ids[v]].sea,noise=(x,y)=>{const f=(a,b)=>{const t=Math.sin(a*12.9+b*78.2)*43758.5;return t-Math.floor(t)};const X=x>>3,Y=y>>3;return f(X,Y)};
// distanza dalla costa, fino a 4 celle
const D=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let d=4;if(!land(G[y*w+x]))d=0;else for(let a=-3;a<4;a++)for(let b=-3;b<4;b++){const X=x+b,Y=y+a;if(X<0||Y<0||X>=w||Y>=h||!land(G[Y*w+X]))d=Math.min(d,Math.max(Math.abs(a),Math.abs(b)))}D[y*w+x]=d}
const near=(i,v)=>{const cx=R[i].x/4|0,cy=R[i].y/4|0;let b=null;for(let r=0;r<14&&!b;r++)for(let a=-r;a<=r;a++)for(let e=-r;e<=r;e++)if(!b&&G[(cy+a)*w+cx+e]===v)b=(cy+a)*w+cx+e;return b};
const used=new Uint8Array(w*h);
function find(a,b){const A=ids.indexOf(a),B=ids.indexOf(b),s=near(a,A),t=near(b,B),dist=new Map([[s,0]]),prev=new Map(),Q=[[0,s]];
  while(Q.length){let m=0;for(let k=1;k<Q.length;k++)if(Q[k][0]<Q[m][0])m=k;const [d,p]=Q.splice(m,1)[0];if(p===t)break;if(d>dist.get(p))continue;const x=p%w,y=p/w|0;for(const [e,f] of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const q=(y+f)*w+x+e;if(x+e<0||x+e>=w||y+f<0||y+f>=h||(G[q]!==A&&G[q]!==B))continue;const c=d+Math.hypot(e,f)*(1+(4-D[q])*.55+noise(x+e,y+f)*1.1)*(used[q]?.55:1);if(c<(dist.get(q)??1e9)){dist.set(q,c);prev.set(q,p);Q.push([c,q])}}}
  if(!prev.has(t))return null;const o=[];for(let p=t;p!==undefined;p=prev.get(p)){o.push([p%w*4+2,(p/w|0)*4+2]);used[p]=1}o.reverse();o[0]=[R[a].x,R[a].y];o[o.length-1]=[R[b].x,R[b].y];return o}
const rdp=(l,e)=>{if(l.length<3)return l;const [a,b]=[l[0],l.at(-1)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let m=0,k=0;for(let j=1;j<l.length-1;j++){const d=Math.abs((b[0]-a[0])*(a[1]-l[j][1])-(a[0]-l[j][0])*(b[1]-a[1]))/L;if(d>m){m=d;k=j}}return m>e?[...rdp(l.slice(0,k+1),e).slice(0,-1),...rdp(l.slice(k),e)]:[a,b]};
const E=[],no=[];for(const a of ids)if(!R[a].sea&&!R[a].isl)for(const b of R[a].adj)if(a<b&&!R[b].sea&&!R[b].isl)E.push([a,b,Math.hypot(R[a].x-R[b].x,R[a].y-R[b].y)]);E.sort((x,y)=>x[2]-y[2]);
const out={};for(const [a,b] of E){const l=find(a,b);if(l)out[a+'-'+b]=rdp(l,3.2).map(p=>p.map(Math.round)).flat();else{no.push(a+"-"+b);out[a+"-"+b]=[R[a].x,R[a].y,R[b].x,R[b].y]}}
if(TH){MAP.ferry=no;MAP.rail=out;fs.writeFileSync(new URL(`../www/js/mappe/${TH}.js`,import.meta.url),'// Generato da tools/mappe.mjs e tools/rails.mjs: non modificare a mano\nexport default '+JSON.stringify(MAP)+';\n')}
else fs.writeFileSync(new URL('../www/js/raildata.js',import.meta.url),'// Generato da tools/rails.mjs: non modificare a mano\nexport const FERRY='+JSON.stringify(no)+',RAIL='+JSON.stringify(out)+';\n');console.log(Object.keys(out).length,"tratte, di cui traghetti:",no.join(" "));
