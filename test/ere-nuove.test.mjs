// Figure delle epoche Fantasy e Futuro: ogni chiave di base ha disegno, riquadro e icona; niente numeri rotti
import './tutto.mjs';
import test from 'node:test';import assert from 'node:assert/strict';
import {ERE} from '../www/js/ere.js';import {FIGURE,shapes,mix} from '../www/js/units.js';import {ICONE,RIQ,BASE} from '../www/js/vesti.js';import {ART,NATO} from '../www/js/art.js';import {NAT} from '../www/js/data.js';import {mimetizza,MIMETICHE} from '../www/js/premi/aspetti.js';
const I='#17201f',c='#7f9d4b',p={n:'ITA',L:mix(c,'#ffffff',.4),M:c,D:mix(c,I,.36),X:mix(c,I,.62),K:'#262b2a',G:'#59605e',H:'#8f9794',W:'#7d5231',w:'#53351f',S:'#e8b48c',s:'#bd7d56',sL:'#c0c8c0',sM:'#8a948a',sD:'#5a645a',sX:'#3a443a'};
// punti di un tracciato: curve campionate, archi come cerchi interi intorno alla corda
export const punti=d=>{const T=d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)/gi)||[],P=[];let i=0,k='',x=0,y=0,sx=0,sy=0;const v=()=>{const n=+T[i++];assert.ok(Number.isFinite(n),'numero rotto in '+d.slice(0,80));return n};
  while(i<T.length){if(/[a-z]/i.test(T[i]))k=T[i++];const K=k.toUpperCase(),r=k!==K,ox=r?x:0,oy=r?y:0;
    if(K==='Z'){x=sx;y=sy;continue}if(K==='M'){x=sx=ox+v();y=sy=oy+v();k=r?'l':'L'}else if(K==='L'){x=ox+v();y=oy+v()}else if(K==='H')x=ox+v();else if(K==='V')y=oy+v();
    else if(K==='C'||K==='Q'||K==='T'){const n=K==='C'?3:K==='Q'?2:1,q=[[x,y]];if(K==='T')q.push([x,y]);for(let j=0;j<n;j++)q.push([ox+v(),oy+v()]);for(let s=1;s<9;s++){const t=s/9;let L=q;while(L.length>1)L=L.slice(1).map((b,j)=>[L[j][0]+(b[0]-L[j][0])*t,L[j][1]+(b[1]-L[j][1])*t]);P.push(L[0])}[x,y]=q.at(-1)}
    else if(K==='A'){const rx=v(),ry=v();v();v();v();const X=ox+v(),Y=oy+v(),mx=(x+X)/2;if(Math.abs(X-x)>rx*1.99)P.push([mx,y-ry],[mx,y+ry]);x=X;y=Y}
    else assert.fail('comando sconosciuto '+k);P.push([x,y])}return P};
export const limiti=L=>{const b=[1e9,1e9,-1e9,-1e9];for(const [d,,m] of L)for(const [u,w] of punti(d)){const x=m?m[0]*u+m[2]*w+m[4]:u,y=m?m[1]*u+m[3]*w+m[5]:w;b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}return b};
for(const e of['fantasy','futuro']){const K=Object.keys(ERE[e].base);
  for(const k of K)test(`${e}: ${k}`,()=>{assert.equal(typeof FIGURE[k],'function','figura');const L=FIGURE[k](p);assert.ok(L.length>6,'pezzi '+L.length);
    for(const q of L){assert.ok(q.length===2||q.length===3);assert.equal(typeof q[0],'string');assert.doesNotMatch(q[0],/NaN|undefined|Infinity|null/);assert.match(q[1],/^#[\da-f]{3,8}$/i);if(q[2])assert.ok(q[2].length===6&&q[2].every(Number.isFinite))}
    const B=RIQ[k];assert.ok(B?.length===4&&B.every(Number.isFinite),'riquadro');const b=limiti(L),[x,y,w,h]=B,T=.6;assert.ok(b[0]>=x-T&&b[1]>=y-T&&b[2]<=x+w+T&&b[3]<=y+h+T,`riquadro ${B} non contiene ${b.map(v=>v.toFixed(1))}`);assert.ok((b[2]-b[0])>w*.8&&(b[3]-b[1])>h*.8,`riquadro ${B} troppo largo per ${b.map(v=>v.toFixed(1))}`);
    const chi=Object.entries({D:p.D,M:p.M,L:p.L}).filter(([,f])=>L.some(q=>q[1]===f));assert.ok(chi.length>=2,'colori della nazione');
    assert.ok(ICONE[k]&&ART[k]===ICONE[k]&&NATO[k],'icona');for(const [u,z] of punti(ICONE[k]))assert.ok(u>-1.5&&u<25.5&&z>-1.5&&z<25.5,`icona fuori: ${u} ${z}`);
    for(const m in MIMETICHE)for(const q of mimetizza(L,m,k))assert.doesNotMatch(q[0],/NaN|undefined/)});
  test(`${e}: icone tutte diverse, figure per ogni nome dell’epoca`,()=>{assert.equal(new Set(K.map(k=>ICONE[k])).size,K.length);for(const t in ERE[e].vesti){const f=ERE[e].vesti[t][4];assert.ok(FIGURE[f]&&RIQ[f]&&ICONE[f],t);assert.ok(BASE[f],f)}})}
test('le figure si dipingono coi colori di ogni nazione',()=>{for(const n of Object.keys(NAT).slice(0,8))assert.ok(shapes('inf',n).length>6)});
