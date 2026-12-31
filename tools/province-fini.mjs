// Province ad alta precisione per le mappe dei pacchetti (campo FINI=1 in tools/teatri/<id>.mjs). Da Natural Earth 10m admin-1, pubblico dominio.
// Uso: node tools/province-fini.mjs ne_10m_admin_1.json
import fs from 'node:fs';import {gzipSync} from 'node:zlib';
const q=v=>+v.toFixed(2);
const j=JSON.parse(fs.readFileSync(process.argv[2]));
const out={};for(const f of j.features){const a=f.properties.admin;if(a==='Antarctica')continue;const g=f.geometry;if(!g)continue;const ps=g.type==='Polygon'?[g.coordinates]:g.coordinates;
  const P=ps.map(P=>P.map(r=>{const o=[];for(const [x,y] of r){const X=q(x),Y=q(y),n=o.length;if(!n||o[n-1][0]!==X||o[n-1][1]!==Y)o.push([X,Y])}return o}).filter(r=>r.length>3)).filter(P=>{if(!P.length)return 0;const X=P[0].map(c=>c[0]),Y=P[0].map(c=>c[1]);return Math.max(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y))>.12});
  if(P.length)(out[a]=out[a]||[]).push([f.properties.name||'?',P.map(P=>P.map(r=>r.flat()))])}
const F=new URL('./teatri/province-fini.json.gz',import.meta.url);fs.writeFileSync(F,gzipSync(JSON.stringify(out),{level:9}));console.log(Object.keys(out).length,'paesi',(fs.statSync(F).size/1e6).toFixed(1)+' MB');
