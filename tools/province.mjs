// Estrae da Natural Earth 10m admin-1 (pubblico dominio) solo le province usate dai teatri. Uso: node tools/province.mjs ne_10m_admin_1.json
import fs from 'node:fs';import {gzipSync} from 'node:zlib';
const L=[];for(const t of['vn','kr','gg','gf'])L.push(await import(`./teatri/${t}.mjs`));
const want={};for(const m of L){const add=c=>{want[c]=Math.min(want[c]||1,m.PREC)};m.DEAD.forEach(add);for(const k in m.T){m.T[k].c.forEach(add);Object.keys(m.T[k].pv||{}).forEach(add)}}
const j=JSON.parse(fs.readFileSync(process.argv[2])),out={};
for(const f of j.features){const a=f.properties.admin,p=want[a]>.02?.05:want[a];if(!p)continue;const g=f.geometry,ps=g.type==='Polygon'?[g.coordinates]:g.coordinates,q=v=>+(Math.round(v/p)*p).toFixed(2);
  const P=ps.map(P=>P.map(r=>{const o=[];for(const [x,y] of r){const X=q(x),Y=q(y),n=o.length;if(!n||o[n-1][0]!==X||o[n-1][1]!==Y)o.push([X,Y])}return o}).filter(r=>r.length>3)).filter(P=>P.length);
  if(p>.02)for(let k=P.length;k--;){const r=P[k][0],X=r.map(c=>c[0]),Y=r.map(c=>c[1]);if(Math.max(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y))<.25)P.splice(k,1)}
  if(P.length)(out[a]=out[a]||[]).push([f.properties.name||'?',P.map(P=>P.map(r=>r.flat()))])}
for(const c in want)if(!out[c])console.log('manca',c);
const F=new URL('./teatri/province.json.gz',import.meta.url);fs.writeFileSync(F,gzipSync(JSON.stringify(out),{level:9}));console.log(Object.keys(out).length,'paesi',(fs.statSync(F).size/1e6).toFixed(1)+' MB');
